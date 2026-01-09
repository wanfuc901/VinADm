<?php
declare(strict_types=1);

final class Request {
  public static function method(): string {
    return strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
  }
  public static function json(): array {
    $raw = file_get_contents('php://input');
    return $raw ? (json_decode($raw, true) ?? []) : [];
  }
  public static function query(string $k, $d=null) {
    return $_GET[$k] ?? $d;
  }
  public static function path(): string {
    $path = $_GET['path'] ?? '/';
    if ($path !== '/' && !str_starts_with($path, '/')) {
      $path = '/' . $path;
    }
    return rtrim($path, '/');
  }
}
