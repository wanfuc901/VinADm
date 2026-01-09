<?php
declare(strict_types=1);

final class Router {
  private array $r = [];
  public function add($m,$p,$h){ $this->r[$m][$p]=$h; }
  public function dispatch($m,$p){
    $h = $this->r[$m][$p] ?? null;
    if(!$h) Response::error('Not Found',404);
    $h();
  }
}
