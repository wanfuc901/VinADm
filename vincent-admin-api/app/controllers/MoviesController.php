<?php
declare(strict_types=1);

final class MoviesController
{
  public static function list(PDO $pdo): void
  {
    Auth::requireAdmin();

    $q = trim((string)Request::query('q', ''));
    $status = trim((string)Request::query('status', ''));

    $sql = "SELECT movie_id, title, duration, status, release_date, poster_url, ticket_price, avg_rating, genre_id
            FROM movies WHERE 1";
    $params = [];

    if ($q !== '') {
      $sql .= " AND title LIKE ?";
      $params[] = "%{$q}%";
    }
    if ($status !== '') {
      $sql .= " AND status = ?";
      $params[] = $status;
    }

    $sql .= " ORDER BY movie_id DESC LIMIT 200";

    $st = $pdo->prepare($sql);
    $st->execute($params);
    Response::ok($st->fetchAll());
  }

  public static function get(PDO $pdo, int $id): void
  {
    Auth::requireAdmin();

    $st = $pdo->prepare("SELECT * FROM movies WHERE movie_id = ? LIMIT 1");
    $st->execute([$id]);
    $row = $st->fetch();
    if (!$row) Response::error('Movie not found', 404);
    Response::ok($row);
  }

  public static function create(PDO $pdo): void
  {
    Auth::requireAdmin();

    $b = Request::json();
    $title = trim((string)($b['title'] ?? ''));
    if ($title === '') Response::error('Title required', 422);

    $st = $pdo->prepare("
      INSERT INTO movies (title, description, duration, genre, start_date, end_date, status, release_date, poster_url, ticket_price, avg_rating, genre_id, revenue)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $st->execute([
      $title,
      $b['description'] ?? null,
      $b['duration'] ?? null,
      $b['genre'] ?? null,
      $b['start_date'] ?? null,
      $b['end_date'] ?? null,
      $b['status'] ?? 'upcoming',
      $b['release_date'] ?? null,
      $b['poster_url'] ?? null,
      $b['ticket_price'] ?? 80000,
      $b['avg_rating'] ?? 0,
      $b['genre_id'] ?? null,
      0
    ]);

    Response::ok(['movie_id' => (int)$pdo->lastInsertId()]);
  }

  public static function update(PDO $pdo, int $id): void
  {
    Auth::requireAdmin();

    $b = Request::json();

    $st = $pdo->prepare("
      UPDATE movies SET
        title = ?,
        description = ?,
        duration = ?,
        genre = ?,
        start_date = ?,
        end_date = ?,
        status = ?,
        release_date = ?,
        poster_url = ?,
        ticket_price = ?,
        avg_rating = ?,
        genre_id = ?
      WHERE movie_id = ?
      LIMIT 1
    ");

    $st->execute([
      $b['title'] ?? '',
      $b['description'] ?? null,
      $b['duration'] ?? null,
      $b['genre'] ?? null,
      $b['start_date'] ?? null,
      $b['end_date'] ?? null,
      $b['status'] ?? 'upcoming',
      $b['release_date'] ?? null,
      $b['poster_url'] ?? null,
      $b['ticket_price'] ?? 80000,
      $b['avg_rating'] ?? 0,
      $b['genre_id'] ?? null,
      $id
    ]);

    Response::ok(true);
  }

  public static function delete(PDO $pdo, int $id): void
  {
    Auth::requireAdmin();

    // cascade showtimes -> tickets theo FK trong dump
    $st = $pdo->prepare("DELETE FROM movies WHERE movie_id = ? LIMIT 1");
    $st->execute([$id]);

    Response::ok(true);
  }
}
