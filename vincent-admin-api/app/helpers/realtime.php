<?php
function pushRealtime(string $type, array $data = []): void {
    $url = "https://vincent-realtime-node.onrender.com/push";

    $payload = json_encode([
        "type" => $type,
        "data" => $data
    ]);

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_TIMEOUT => 2,
    ]);

    curl_exec($ch);
    curl_close($ch);
}
