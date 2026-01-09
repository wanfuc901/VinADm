<?php
declare(strict_types=1);

final class ShowtimesController
{
  public static function list(PDO $pdo): void
  {
    Auth::requireAdmin();

    $from = (string)Request::query('from', '');
    $to   = (string)Request::query('to', '');

    $sql = "SELECT s.showtime_id, s.movie_id, m.title AS movie_title,
                   s.room_id, s.start_time, s.end_time, s.price, s.status
            FROM showtimes s
            JOIN movies m ON m.movie_id = s.movie_id
            WHERE 1";
    $params = [];

    if ($from !== '') { $sql .= " AND s.start_time >= ?"; $params[] = $from; }
    if ($to !== '')   { $sql .= " AND s.start_time <= ?"; $params[] = $to; }

    $sql .= " ORDER BY s.start_time DESC LIMIT 300";

    $st = $pdo->prepare($sql);
    $st->execute($params);
    Response::ok($st->fetchAll());
  }

  public static function create(PDO $pdo): void
  {
    Auth::requireAdmin();

    $b = Request::json();
    $movieId = (int)($b['movie_id'] ?? 0);
    $roomId  = (int)($b['room_id'] ?? 0);
    $start   = (string)($b['start_time'] ?? '');
    $end     = (string)($b['end_time'] ?? '');

    if (!$movieId || !$roomId || $start === '' || $end === '') {
      Response::error('movie_id, room_id, start_time, end_time required', 422);
    }

    $price = $b['price'] ?? 0;
    $status = $b['status'] ?? 'active';

    $st = $pdo->prepare("INSERT INTO showtimes (movie_id, room_id, start_time, end_time, price, status) VALUES (?, ?, ?, ?, ?, ?)");
    $st->execute([$movieId, $roomId, $start, $end, $price, $status]);

    Response::ok(['showtime_id' => (int)$pdo->lastInsertId()]);
  }

  public static function update(PDO $pdo, int $id): void
  {
    Auth::requireAdmin();

    $b = Request::json();
    $st = $pdo->prepare("
      UPDATE showtimes SET
        movie_id = ?, room_id = ?, start_time = ?, end_time = ?, price = ?, status = ?
      WHERE showtime_id = ? LIMIT 1
    ");
    $st->execute([
      (int)($b['movie_id'] ?? 0),
      (int)($b['room_id'] ?? 0),
      $b['start_time'] ?? '',
      $b['end_time'] ?? '',
      $b['price'] ?? 0,
      $b['status'] ?? 'active',
      $id
    ]);

    Response::ok(true);
  }
}
