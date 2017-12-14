<?php

use Doctrine\CouchDB\CouchDBClient;

function exitProcess(){
    if(file_get_contents('cli.run')!='0'){
        file_put_contents('cli.run','0');
    }
}

if(file_get_contents('cli.run')=='1'){
    exit();
}

file_put_contents('cli.run','1');
register_shutdown_function('exitProcess');



require('vendor/autoload.php');

require_once('config.db.php');

$last_seq = 0;
if(file_exists('seq.last')){
    $last_seq = intval(file_get_contents('seq.last'));
}

$client = CouchDBClient::create([
    'host' => '52.187.24.214',
    'port' => '5984',
    'dbname' => '_users',
    'user' => 'admin',
    'password' => 'admin',
]);

//$changes = $client->getChanges();
//if()

$allUsers = $client->allDocs()->body;

foreach ($allUsers['rows'] as $db){

    echo "Processing {$db['id']} {$db['name']}\n";
    $_id = $db['id'];
    if(preg_match("/user:/i" , $_id)){

        $db= $db['doc'];
        $ref= String2Hex($db['name']);
        $dbclient = CouchDBClient::create([
            'host' => '52.187.24.214',
            'port' => '5984',
            'dbname' => 'userdb-' . $ref,
            'user' => 'admin',
            'password' => 'admin',
        ]);
        $dbclient->compactDatabase();

        //get points
        $pointsDoc = $dbclient->findDocument('points')->body;
        $points = 0;
        if($pointsDoc && isset($pointsDoc['points'])){
            $points = $pointsDoc['points'];
        }

        $user = $DB->fetchAssoc("SELECT * FROM student WHERE _id LIKE :id",['id'=>$_id]);
        if(!$user){

            $epoch = floor(intval($db['created'])/1000);
            $dt = new DateTime("@$epoch");  // convert UNIX timestamp to PHP DateTime
            $user = [
                'name'  => $db['fullName'],
                '_id'       => $_id,
                'image'       => empty($db['image']) ? 'data:image/png;base64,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' : $db['image'],
                'points'    => $points,
                'school' => $db['school'],
                'grade' => intval($db['grade']),
                'email' => $db['email'],
                'ref'   => $ref,
                'created' => $dt->format('Y-m-d H:i:s'),
                'rev'   => ''
            ];
            $DB->insert('student', $user);
            echo "Created {$_id}\n";
        }else{
            if( $db['_rev'] != $user['rev']){

                $data = [
                    'id' => $user['id'],
                    'points'=>$points,
                    'image' => empty($db['image']) ? 'assets/profile/default_profile.png' : $db['image'],
                    'school' => $db['school'],
                    'grade' => intval($db['grade']),
                    'email' => $db['email'],
                    'uname'  => $db['fullName'],
                    'rev'   => $db['_rev']
                ];

                $chapterGrades = $dbclient->findDocument('chapterGrades')->body;
                if(!isset($chapterGrades['error'])) {
                    foreach ($chapterGrades['chapterknowledgeMap'] as $i => $val) {
                        if (isset($val['grade'])) {
                            $data["c{$i}"] = intval(end($val['grade']));
                        }
                    }
                }
                for ($i=1; $i<16; $i++){
                    if(!isset($data["c{$i}"])) {
                        $data["c{$i}"] = 0;
                    }
                }

                $DB->executeQuery("UPDATE student SET 
                                              rev=:rev,
                                              points=:points, image=:image, 
                                              school=:school, grade=:grade, 
                                              email=:email, `name`=:uname,
                                              c1=:c1, c2=:c2,c3=:c3,c4=:c4,c5=:c5,c6=:c6,c7=:c7,c8=:c8,
                                              c9=:c9,c10=:c10,c11=:c11,c12=:c12,c13=:c13,c14=:c14, c15=:c15
                                      WHERE id=:id", $data);


            }else if($user['points'] != $points){
                $DB->executeQuery("UPDATE student SET 
                                              points=:points 
                                      WHERE id=:id",[
                    'id' => $user['id'],
                    'points'=>$points,
                ]);
            }
        }
    }

}


//update leader board
$rank = 1;
$users = $DB->fetchAll("SELECT id,points FROM student ORDER BY points DESC");
$last = null;
foreach ($users as $user){
    if($last != null){
        if($last['points'] > $user['points']){
            $rank++;
        }
    }
    $DB->executeQuery("UPDATE student SET rank=:rank WHERE id=:id",[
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

