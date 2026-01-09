<?php
declare(strict_types=1);

final class Response {
  public static function json($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
  }
  public static function ok($data = null): void {
    self::json(['ok'=>true,'data'=>$data]);
  }
  public static function error(string $msg, int $code = 400): void {
    self::json(['ok'=>false,'message'=>$msg], $code);
  }
}
