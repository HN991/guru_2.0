<?php
/**
 * Created by prabath.
 * Date: 12/12/17
 * Time: 13:55
 */

require_once('vendor/autoload.php');

$config = new \Doctrine\DBAL\Configuration();
//..
$connectionParams = array(
    'dbname' => 'stb',
    'user' => 'root',
    'password' => 'adrTHbnm',
    'host' => '127.0.0.1',
    'driver' => 'pdo_mysql',
);
$DB = \Doctrine\DBAL\DriverManager::getConnection($connectionParams, $config);
$DB->connect();