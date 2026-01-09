<?php

class DashboardController
{
    // ===============================
    // DASHBOARD STATS
    // ===============================
    public static function stats(PDO $db)
    {
        // Tổng doanh thu
        $revenue = $db->query("
            SELECT COALESCE(SUM(amount), 0)
            FROM payments
            WHERE status = 'success'
        ")->fetchColumn();

        // Tổng số phim
        $movies = $db->query("
            SELECT COUNT(*)
            FROM movies
        ")->fetchColumn();

        // Tổng số suất chiếu
        $showtimes = $db->query("
            SELECT COUNT(*)
            FROM showtimes
        ")->fetchColumn();

        // Tổng số vé
        $tickets = $db->query("
            SELECT COUNT(*)
            FROM tickets
        ")->fetchColumn();

        // Tổng khách hàng
        $users = $db->query("
            SELECT COUNT(*)
            FROM customers
        ")->fetchColumn();

        echo json_encode([
            "revenue"   => (float)$revenue,
            "movies"    => (int)$movies,
            "showtimes" => (int)$showtimes,
            "tickets"   => (int)$tickets,
            "users"     => (int)$users
        ]);
    }

    // ===============================
    // RECENT PAYMENTS (RECENT TICKETS)
    // ===============================
    public static function recentTickets(PDO $db)
    {
        $stmt = $db->query("
            SELECT
                p.payment_id AS id,
                p.amount,
                p.status,
                p.created_at,
                c.fullname AS customer
            FROM payments p
            LEFT JOIN customers c ON c.customer_id = p.customer_id
            ORDER BY p.created_at DESC
            LIMIT 10
        ");

        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
}
