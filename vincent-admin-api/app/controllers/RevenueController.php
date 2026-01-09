<?php
declare(strict_types=1);

final class RevenueController
{
  public static function overview(PDO $pdo): void
  {
    Auth::requireAdmin();

    // Tổng quan: 30 ngày gần nhất
    $sqlDaily = "
      SELECT DATE(t.booked_at) AS day,
             SUM(CASE WHEN t.status = 'confirmed' AND t.paid = 1 THEN t.price ELSE 0 END) AS revenue,
             COUNT(*) AS tickets
      FROM tickets t
      WHERE t.booked_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(t.booked_at)
      ORDER BY day ASC
    ";
    $daily = $pdo->query($sqlDaily)->fetchAll();

    // Top phim theo doanh thu (30 ngày)
    $sqlTop = "
      SELECT m.movie_id, m.title,
             SUM(CASE WHEN t.status = 'confirmed' AND t.paid = 1 THEN t.price ELSE 0 END) AS revenue,
             COUNT(*) AS tickets
      FROM tickets t
      JOIN showtimes s ON s.showtime_id = t.showtime_id
      JOIN movies m ON m.movie_id = s.movie_id
      WHERE t.booked_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY m.movie_id, m.title
      ORDER BY revenue DESC
      LIMIT 10
    ";
    $top = $pdo->query($sqlTop)->fetchAll();

    Response::ok([
      'daily' => $daily,
      'topMovies' => $top,
    ]);
  }
}
