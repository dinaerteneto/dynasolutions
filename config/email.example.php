<?php

return [
    'host'       => 'smtp.resend.com',
    'port'       => 465,
    'encryption' => 'ssl',
    'username'   => 'resend',
    'password'   => 'YOUR_RESEND_API_KEY',
    'from'       => 'no-reply@dynasolutions.com.br',
    'from_name'  => 'Dyna Solutions',
    'to'         => 'contato@dynasolutions.com.br',
    'to_name'    => 'Dyna Solutions - Contato',
    'recaptcha_secret' => 'YOUR_RECAPTCHA_V3_SECRET_KEY',
];
