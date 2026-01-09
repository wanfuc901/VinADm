<?php
declare(strict_types=1);

final class AuthController
{
  public static function login(PDO $pdo): void
  {
    Auth::startSession();
    $body = Request::json();

    $email = trim((string)($body['email'] ?? ''));
    $password = (string)($body['password'] ?? '');

    if ($email === '' || $password === '') {
      Response::error('Email/password required', 422);
    }

    $st = $pdo->prepare("SELECT user_id, name, email, password, role FROM users WHERE email = ? LIMIT 1");
    $st->execute([$email]);
    $u = $st->fetch();

    if (!$u) Response::error('Invalid credentials', 401);

    // dữ liệu dump có vài password rỗng, nên chặn
    if (empty($u['password'])) Response::error('Account password not set', 403);

    if (!password_verify($password, $u['password'])) {
      Response::error('Invalid credentials', 401);
    }

    $_SESSION['user_id'] = (int)$u['user_id'];
    $_SESSION['name'] = $u['name'];
    $_SESSION['email'] = $u['email'];
    $_SESSION['role'] = $u['role'];

    Response::ok(['user' => Auth::user()]);
  }

  public static function me(): void
  {
    Auth::startSession();
    $u = Auth::user();
    if (!$u['user_id']) Response::error('Unauthorized', 401);
    Response::ok(['user' => $u]);
  }

  public static function logout(): void
  {
    Auth::startSession();
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
      $params = session_get_cookie_params();
      setcookie(session_name(), '', time() - 42000, $params['path'], '', $params['secure'], $params['httponly']);
    }
    session_destroy();
    Response::ok(true);
  }
}
