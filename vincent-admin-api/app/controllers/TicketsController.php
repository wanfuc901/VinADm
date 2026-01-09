<?php
declare(strict_types=1);
require_once __DIR__ . '/../helpers/realtime.php';
final class TicketsController
{
  public static function list(PDO $pdo): void
  {
    Auth::requireAdmin();

    $status = trim((string)Request::query('status', ''));
    $channel = trim((string)Request::query('channel', ''));
    $q = trim((string)Request::query('q', ''));

    $sql = "SELECT t.ticket_id, t.status, t.channel, t.paid, t.price, t.booked_at,
                   t.customer_id, c.fullname AS customer_name, c.email AS customer_email,
                   t.showtime_id, s.start_time, s.end_time,
                   m.title AS movie_title,
                   t.payment_id
            FROM tickets t
            JOIN showtimes s ON s.showtime_id = t.showtime_id
            JOIN movies m ON m.movie_id = s.movie_id
            LEFT JOIN customers c ON c.customer_id = t.customer_id
            WHERE 1";
    $params = [];

    if ($status !== '') { $sql .= " AND t.status = ?"; $params[] = $status; }
    if ($channel !== '') { $sql .= " AND t.channel = ?"; $params[] = $channel; }

    if ($q !== '') {
      $sql .= " AND (c.email LIKE ? OR c.fullname LIKE ? OR m.title LIKE ?)";
      $params[] = "%{$q}%";
      $params[] = "%{$q}%";
      $params[] = "%{$q}%";
    }

    $sql .= " ORDER BY t.ticket_id DESC LIMIT 300";

    $st = $pdo->prepare($sql);
    $st->execute($params);
    Response::ok($st->fetchAll());
  }

  public static function confirm(PDO $pdo, int $id): void
  {
      Auth::requireAdmin();
      $u = Auth::user();
      $by = $u['email'] ?: ($u['name'] ?? 'admin');

      $st = $pdo->prepare("
        UPDATE tickets
        SET status = 'confirmed', paid = 1, confirmed_by = ?, confirmed_at = NOW()
        WHERE ticket_id = ?
        LIMIT 1
      ");
      $st->execute([$by, $id]);

      // 🔥 PUSH REALTIME
      pushRealtime("ticket_confirmed", [
          "ticket_id" => $id
      ]);

      Response::ok(true);
  }


  public static function cancel(PDO $pdo, int $id): void
  {
      Auth::requireAdmin();

      $st = $pdo->prepare("
        UPDATE tickets
        SET status = 'cancelled', paid = 0
        WHERE ticket_id = ?
        LIMIT 1
      ");
      $st->execute([$id]);

      // 🔥 PUSH REALTIME
      pushRealtime("ticket_cancelled", [
          "ticket_id" => $id
      ]);

      Response::ok(true);
  }

}
