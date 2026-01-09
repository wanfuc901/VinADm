<?php
declare(strict_types=1);

final class Auth
{
  public static function startSession(): void
  {
    if (session_status() === PHP_SESSION_ACTIVE) return;

    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');

    session_set_cookie_params([
      'lifetime' => 0,
      'path' => '/',
      'secure' => $isHttps,                 // cross-site cookie bắt buộc HTTPS
      'httponly' => true,
      'samesite' => $isHttps ? 'None' : 'Lax',
    ]);

    session_start();
  }

  public static function requireAdmin(): void
  {
    self::startSession();

    $role = $_SESSION['role'] ?? '';
    if (!in_array($role, ['admin','staff'], true)) {
      Response::error('Unauthorized', 401);
    }
  }

  public static function user(): array
  {
    self::startSession();
    return [
      'user_id' => $_SESSION['user_id'] ?? null,
      'name' => $_SESSION['name'] ?? null,
      'email' => $_SESSION['email'] ?? null,
      'role' => $_SESSION['role'] ?? null,
    ];
  }
}
