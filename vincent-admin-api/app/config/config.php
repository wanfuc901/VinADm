<?php
declare(strict_types=1);

return [
  'app' => [
    'allowed_origins' => [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ],
    'timezone' => 'Asia/Ho_Chi_Minh',
    'env' => 'local',
  ],

  'db' => [
    'host' => 'localhost',
    'name' => 'vincine',
    'user' => 'root',
    'pass' => '',
    'charset' => 'utf8mb4',
  ],
];
