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

$client = CouchDBClient::create([
    'host' => '52.187.24.214',
    'port' => '5984',
    'dbname' => '_users'
]);

$allUsers = $client->allDocs()->body;

foreach ($allUsers['rows'] as $db){

    echo "Processing {$db['id']} {$db['name']}\n";
    $_id = $db['id'];
    if(preg_match("/user:/i" , $_id)){

        $db= $db['doc'];
        $dbclient = CouchDBClient::create([
            'host' => '52.187.24.214',
            'port' => '5984',
            'dbname' => 'userdb-' . String2Hex($db['name'])
        ]);
        $dbclient->compactDatabase();

        //get points
        $pointsDoc = $dbclient->findDocument('points')->body;
        $points = 0;
        if($pointsDoc && isset($pointsDoc['points'])){
            $points = $pointsDoc['points'];
        }

        $user = $reportDB->fetchAssoc("SELECT * FROM users WHERE _id LIKE :id",['id'=>$_id]);
        if(!$user){
            $user = [
                'name'  => $db['fullName'],
                '_id'       => $_id,
                'image'       => $db['image'],
                'points'    => $points,
		'school' => $db['school']
            ];
            $reportDB->insert('users', $user);
            echo "Created {$_id}\n";
        }else{
            $reportDB->executeQuery("UPDATE users SET points=:points WHERE id=:id",[
                'points'=>$points,
                'id' => $user['id']
            ]);
        }
    }

}


//update leader board
$rank = 1;
$users = $reportDB->fetchAll("SELECT id,points FROM users ORDER BY points DESC");
$last = null;
foreach ($users as $user){
    if($last != null){
        if($last['points'] > $user['points']){
            $rank++;
        }
    }
    $reportDB->executeQuery("UPDATE users SET rank=:rank WHERE id=:id",[
        'rank' => $rank,
        'id'    => $user['id']
    ]);
    $last = $user;
}

exit;


function String2Hex($string){
    $hex='';
    for ($i=0; $i < strlen($string); $i++){
        $hex .= dechex(ord($string[$i]));
    }
    return $hex;
}

