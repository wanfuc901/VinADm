<?php
declare(strict_types=1);

/**
 * Copy file này thành config.php và sửa thông tin thật.
 * Không commit config.php lên repo public.
 */

return [
  'app' => [
    // Frontend URL được phép gọi API (React dev + prod)
    'allowed_origins' => [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      // 'https://your-admin-frontend.vercel.app',
      // 'https://your-domain.com',
    ],
    'timezone' => 'Asia/Ho_Chi_Minh',
    'env' => 'prod', // dev|prod
  ],

  'db' => [
    'host' => 'sql307.infinityfree.com',
    'port' => 3306,
    'name' => 'if0_40205234_vincine', // DB online của bạn
    'user' => 'if0_40205234',
    'pass' => 'hoangphuc901',
    'charset' => 'utf8mb4',
  ],
];
