@echo off
chcp 65001 > nul
title Vincent Cinemas - Admin API Backend

echo ===============================
echo  Vincent Cinemas Admin API
echo ===============================

set ROOT=vincent-admin-api

if exist %ROOT% (
  echo Folder "%ROOT%" already exists.
  echo Delete it or choose another name.
  pause
  exit /b 1
)

mkdir %ROOT%
cd %ROOT%

mkdir public
mkdir public\api

mkdir app
mkdir app\config
mkdir app\core
mkdir app\middleware
mkdir app\controllers

mkdir storage
mkdir storage\logs

type nul > public\api\index.php
type nul > app\config\config.php
type nul > app\config\config.sample.php
type nul > app\core\db.php
type nul > app\core\response.php
type nul > app\core\request.php
type nul > app\core\router.php
type nul > app\middleware\cors.php
type nul > app\middleware\auth.php

type nul > app\controllers\AuthController.php
type nul > app\controllers\MoviesController.php
type nul > app\controllers\ShowtimesController.php
type nul > app\controllers\TicketsController.php
type nul > app\controllers\RevenueController.php

type nul > .htaccess
type nul > public\.htaccess

echo ===============================
echo DONE! Backend skeleton created
echo ===============================
echo Next: open folder and paste code into each file as provided.
pause
