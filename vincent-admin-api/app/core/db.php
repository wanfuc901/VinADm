<?php
declare(strict_types=1);

final class DB {
  public static function pdo(array $c): PDO {
    return new PDO(
      "mysql:host={$c['host']};dbname={$c['name']};charset=utf8mb4",
      $c['user'],
      $c['pass'],
      [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
  }
}
