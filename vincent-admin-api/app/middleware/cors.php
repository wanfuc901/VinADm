<?php
declare(strict_types=1);

final class Cors {
  public static function handle(array $o): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (in_array($origin,$o,true)) {
      header("Access-Control-Allow-Origin: $origin");
      header("Access-Control-Allow-Credentials: true");
      header("Access-Control-Allow-Headers: Content-Type");
      header("Access-Control-Allow-Methods: GET,POST,PUT,DELETE,OPTIONS");
    }
    if ($_SERVER['REQUEST_METHOD']==='OPTIONS') exit;
  }
}
