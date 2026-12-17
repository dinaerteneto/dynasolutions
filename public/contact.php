<?php

$autoload = __DIR__ . '/../vendor/autoload.php';
if (!file_exists($autoload)) {
    error_log('[contact.php] vendor/autoload.php not found at: ' . $autoload);
    header('Location: /contato?status=error&msg=' . urlencode('Erro de config. Contate o admin.'));
    exit;
}

require_once $autoload;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

const ALLOWED_HOSTS = ['dynasolutions.com.br', 'www.dynasolutions.com.br'];
const MIN_FILL_SECONDS = 3;          // humano não preenche o formulário em menos de 3s
const MAX_FORM_AGE_SECONDS = 7200;   // página aberta há mais de 2h: pede para recarregar
const IP_LIMIT = 3;                  // envios por IP
const IP_WINDOW = 600;               // em 10 minutos
const GLOBAL_LIMIT = 20;             // envios no total
const GLOBAL_WINDOW = 3600;          // em 1 hora
const EMAIL_LIMIT = 1;               // envios por e-mail de remetente
const EMAIL_WINDOW = 600;            // em 10 minutos
const DUPLICATE_WINDOW = 86400;      // mesma mensagem do mesmo e-mail em 24h não é reenviada
const MAX_LINKS = 2;
const MAX_MESSAGE_LENGTH = 5000;

function back(string $msg = '', string $status = 'error'): void
{
    $qs = $status === 'success' ? '?status=success#form' : '?status=error&msg=' . urlencode($msg);
    header('Location: /contato' . $qs);
    exit;
}

function client_ip(): string
{
    // O site fica atrás do Cloudflare; REMOTE_ADDR é o proxy, não o visitante.
    $ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '';
    if ($ip === '' && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $ip = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
    }
    if ($ip === '') {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    }
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : 'unknown';
}

function request_host_allowed(array $allowed): bool
{
    $source = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
    if ($source === '') {
        return false;
    }
    $host = strtolower((string) parse_url($source, PHP_URL_HOST));
    return in_array($host, $allowed, true);
}

/**
 * Janela deslizante guardada num arquivo. Retorna false se o limite estourou.
 */
function rate_limit_hit(string $key, int $limit, int $window, bool $record = true): bool
{
    $dir = sys_get_temp_dir() . '/dyna-contact-rl';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    $file = $dir . '/' . hash('sha256', $key);
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        error_log('[contact.php] rate limit storage unavailable');
        return true; // não derruba o formulário se o disco falhar
    }
    flock($fh, LOCK_EX);
    $now = time();
    $hits = json_decode(stream_get_contents($fh) ?: '[]', true) ?: [];
    $hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - $window));
    $ok = count($hits) < $limit;
    if ($ok && $record) {
        $hits[] = $now;
    }
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    flock($fh, LOCK_UN);
    fclose($fh);
    return $ok;
}

function verify_turnstile(string $token, string $secret, string $ip, array $allowedHosts): bool
{
    if ($token === '' || strlen($token) > 2048) {
        return false;
    }
    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret'   => $secret,
            'response' => $token,
            'remoteip' => $ip === 'unknown' ? '' : $ip,
        ]),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 10,
    ]);
    $raw = curl_exec($ch);
    $err = curl_error($ch);
    curl_close($ch);
    if ($raw === false || $err !== '') {
        error_log('[contact.php] Turnstile request failed: ' . $err);
        return false;
    }
    $result = json_decode($raw, true) ?: [];
    $ok = ($result['success'] ?? false) === true
        && ($result['action'] ?? '') === 'contact'
        && in_array($result['hostname'] ?? '', $allowedHosts, true);
    if (!$ok) {
        error_log('[contact.php] Turnstile rejected: ' . json_encode([
            'codes'    => $result['error-codes'] ?? [],
            'action'   => $result['action'] ?? null,
            'hostname' => $result['hostname'] ?? null,
        ]));
    }
    return $ok;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /contato');
    exit;
}

$ip = client_ip();
$reject = function (string $reason, string $msg) use ($ip): void {
    error_log("[contact.php] blocked ip=$ip reason=$reason");
    back($msg);
};

// Honeypot: robô que preenche o campo escondido recebe "sucesso" e nada é enviado.
if (!empty($_POST['_website'])) {
    error_log("[contact.php] blocked ip=$ip reason=honeypot");
    back('', 'success');
}

if (!request_host_allowed(ALLOWED_HOSTS)) {
    $reject('origin', 'Envie pelo formulário do site.');
}

$ts = (int) ($_POST['_ts'] ?? 0);
$elapsed = time() - intdiv($ts, 1000);
if ($ts <= 0 || $elapsed < MIN_FILL_SECONDS) {
    $reject('too-fast', 'Verificação de segurança falhou. Tente novamente.');
}
if ($elapsed > MAX_FORM_AGE_SECONDS) {
    $reject('stale-form', 'A página ficou aberta muito tempo. Recarregue e envie de novo.');
}

$configPath = __DIR__ . '/../config/email.php';
if (!file_exists($configPath)) {
    error_log('[contact.php] config/email.php not found');
    back('Erro de config. Contate o admin.');
}
$config = require $configPath;

if (empty($config['password'])) {
    error_log('[contact.php] SMTP password is empty');
    back('Erro de config. Contate o admin.');
}

$turnstileSecret = $config['turnstile_secret'] ?? '';
if ($turnstileSecret !== '') {
    $token = trim($_POST['cf-turnstile-response'] ?? '');
    if (!verify_turnstile($token, $turnstileSecret, $ip, ALLOWED_HOSTS)) {
        $reject('turnstile', 'Verificação de segurança falhou. Tente novamente.');
    }
} else {
    error_log('[contact.php] turnstile_secret not configured: captcha check skipped');
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

$errors = [];
if ($name === '' || mb_strlen($name) > 120) $errors[] = 'Nome é obrigatório.';
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'E-mail inválido.';
if ($message === '') $errors[] = 'Mensagem é obrigatória.';
if (mb_strlen($message) > MAX_MESSAGE_LENGTH) $errors[] = 'Mensagem muito longa.';

if (!empty($errors)) {
    back(implode(' ', $errors));
}

if (preg_match_all('~https?://|www\.~i', $message) > MAX_LINKS) {
    $reject('links', 'Mensagem com links demais. Remova alguns e envie de novo.');
}

// Mesma mensagem do mesmo remetente: responde "enviado" sem mandar outro e-mail.
$senderKey = 'email:' . strtolower($email);
$duplicateKey = 'dup:' . strtolower($email) . "\n" . preg_replace('/\s+/u', ' ', mb_strtolower($message));
if (!rate_limit_hit($duplicateKey, 1, DUPLICATE_WINDOW, false)) {
    error_log("[contact.php] blocked ip=$ip reason=duplicate");
    back('', 'success');
}
if (!rate_limit_hit($senderKey, EMAIL_LIMIT, EMAIL_WINDOW, false)) {
    $reject('rate-email', 'Você enviou uma mensagem há pouco. Aguarde alguns minutos ou fale pelo WhatsApp.');
}

// Conta o envio só depois de passar pelas checagens, para não punir quem errou um campo.
if (!rate_limit_hit('ip:' . $ip, IP_LIMIT, IP_WINDOW)) {
    $reject('rate-ip', 'Muitos envios seguidos. Tente de novo em alguns minutos.');
}
if (!rate_limit_hit('global', GLOBAL_LIMIT, GLOBAL_WINDOW)) {
    $reject('rate-global', 'Formulário temporariamente indisponível. Fale pelo WhatsApp.');
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = $config['host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['username'];
    $mail->Password = $config['password'];
    $mail->SMTPSecure = $config['encryption'];
    $mail->Port = $config['port'];
    $mail->Timeout = 15; // falha rápido em vez de pendurar até 300s
    $mail->CharSet = 'UTF-8';

    $mail->setFrom($config['from'], $config['from_name']);
    $mail->addAddress($config['to'], $config['to_name']);
    $mail->addReplyTo($email, $name);

    $mail->Subject = 'Novo contato pelo site Dyna Solutions';
    $mail->Body = "Nome: $name\nE-mail: $email\nIP: $ip\n\nMensagem:\n$message\n";

    $mail->send();
    // Registra só depois do envio, para uma falha de SMTP não travar a nova tentativa.
    rate_limit_hit($senderKey, EMAIL_LIMIT, EMAIL_WINDOW);
    rate_limit_hit($duplicateKey, 1, DUPLICATE_WINDOW);
    error_log("[contact.php] sent ip=$ip");
    back('', 'success');
} catch (Exception $e) {
    error_log('[contact.php] PHPMailer error: ' . $e->getMessage());
    back('Erro ao enviar. Tente novamente mais tarde.');
} catch (\Throwable $e) {
    error_log('[contact.php] Unexpected error: ' . $e->getMessage());
    back('Erro ao enviar. Tente novamente mais tarde.');
}
