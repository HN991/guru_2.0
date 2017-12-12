<?php

use Doctrine\CouchDB\CouchDBClient;

require('vendor/autoload.php');


$config = new \Doctrine\DBAL\Configuration();
//..
$connectionParams = array(
    'dbname' => 'stb',
    'user' => 'root',
    'password' => 'learn123',
    'host' => '127.0.0.1',
    'driver' => 'pdo_mysql',
);
$reportDB = \Doctrine\DBAL\DriverManager::getConnection($connectionParams, $config);
$reportDB->connect();

$key = $_POST['search_keyword'];

$search_users = $reportDB->fetchAll("SELECT * FROM users WHERE name like '%$key%' OR points like '%$key%' OR rank like '%$key%' ORDER BY rank ASC");
if($key == ''){
    echo json_encode($ranked_users);
}else{
    echo json_encode($search_users);
}

?>
