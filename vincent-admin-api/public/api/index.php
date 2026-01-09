<?php
declare(strict_types=1);

$config = require __DIR__ . '/../../app/config/config.php';

date_default_timezone_set($config['app']['timezone'] ?? 'Asia/Ho_Chi_Minh');

require_once __DIR__ . '/../../app/core/response.php';
require_once __DIR__ . '/../../app/core/request.php';
require_once __DIR__ . '/../../app/core/router.php';
require_once __DIR__ . '/../../app/core/db.php';
require_once __DIR__ . '/../../app/middleware/cors.php';
require_once __DIR__ . '/../../app/middleware/auth.php';

require_once __DIR__ . '/../../app/controllers/AuthController.php';
require_once __DIR__ . '/../../app/controllers/MoviesController.php';
require_once __DIR__ . '/../../app/controllers/ShowtimesController.php';
require_once __DIR__ . '/../../app/controllers/TicketsController.php';
require_once __DIR__ . '/../../app/controllers/RevenueController.php';

Cors::handle($config['app']['allowed_origins'] ?? []);

$pdo = DB::pdo($config['db']);

$router = new Router();

$router->add('GET', '/', function () {
  Response::ok(['name' => 'Vincent Admin API', 'time' => date('c')]);
});

/* AUTH */
$router->add('POST', '/auth/login', fn() => AuthController::login($pdo));
$router->add('GET',  '/auth/me',    fn() => AuthController::me());
$router->add('POST', '/auth/logout',fn() => AuthController::logout());

/* MOVIES */
$router->add('GET',  '/admin/movies',        fn() => MoviesController::list($pdo));
$router->add('GET',  '/admin/movies/get',    function () use ($pdo) {
  $id = (int)Request::query('id', 0);
  MoviesController::get($pdo, $id);
});
$router->add('POST', '/admin/movies',        fn() => MoviesController::create($pdo));
$router->add('PUT',  '/admin/movies',        function () use ($pdo) {
  $b = Request::json();
  $id = (int)($b['movie_id'] ?? 0);
  MoviesController::update($pdo, $id);
});
$router->add('DELETE','/admin/movies',       function () use ($pdo) {
  $b = Request::json();
  $id = (int)($b['movie_id'] ?? 0);
  MoviesController::delete($pdo, $id);
});

/* SHOWTIMES */
$router->add('GET',  '/admin/showtimes', fn() => ShowtimesController::list($pdo));
$router->add('POST', '/admin/showtimes', fn() => ShowtimesController::create($pdo));
$router->add('PUT',  '/admin/showtimes', function () use ($pdo) {
  $b = Request::json();
  $id = (int)($b['showtime_id'] ?? 0);
  ShowtimesController::update($pdo, $id);
});

/* TICKETS */
$router->add('GET',  '/admin/tickets', fn() => TicketsController::list($pdo));
$router->add('POST', '/admin/tickets/confirm', function () use ($pdo) {
  $b = Request::json();
  TicketsController::confirm($pdo, (int)($b['ticket_id'] ?? 0));
});
$router->add('POST', '/admin/tickets/cancel', function () use ($pdo) {
  $b = Request::json();
  TicketsController::cancel($pdo, (int)($b['ticket_id'] ?? 0));
});

require_once __DIR__ . '/../../app/controllers/DashboardController.php';

/* DASHBOARD */
$router->add('GET', '/admin/dashboard/stats', fn() =>
  DashboardController::stats($pdo)
);

$router->add('GET', '/admin/dashboard/recent-tickets', fn() =>
  DashboardController::recentTickets($pdo)
);


/* REVENUE */
$router->add('GET', '/admin/revenue', fn() => RevenueController::overview($pdo));

$method = Request::method();
$path = Request::path();

// Normal hóa path: /api/index.php?path=/admin/movies
$router->dispatch($method, $path);


