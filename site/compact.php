<?php
/**
 * Created by prabath.
 * Date: 12/19/17
 * Time: 20:06
 */

use Doctrine\CouchDB\CouchDBClient;


require('vendor/autoload.php');

$client = CouchDBClient::create([
    'host' => '52.187.24.214',
    'port' => '5984',
    'dbname' => '_users',
    'user' => 'admin',
    'password' => 'admin',
]);

$dbs = $client->getAllDatabases();
foreach ($dbs as $db){

    echo "Compacting: {$db}\n";
    $dbclient = CouchDBClient::create([
        'host' => '52.187.24.214',
        'port' => '5984',
        'dbname' => $db,
        'user' => 'admin',
        'password' => 'admin',
    ]);
    $dbclient->compactDatabase();
}