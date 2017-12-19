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

$IMG_PLACEHOLDER = file_get_contents('img.placeholder');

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

        //get last access
        $lastAccess = $dbclient->findDocument('lastaccess')->body;
        $access = 0;
        if($lastAccess && isset($lastAccess['time'])){
            $access = $lastAccess['time'];
        }

        $epoch = floor(intval($db['created'])/1000);
        $dt = new DateTime("@$epoch");  // convert UNIX timestamp to PHP DateTime
        
        $at = $dt;
        if($access > 0){
            $epoch = floor(intval($access)/1000);
            $at = new DateTime("@$epoch");
        }

        $user = $DB->fetchAssoc("SELECT * FROM student WHERE _id LIKE :id",['id'=>$_id]);
        if(!$user){

            $user = [
                'name'  => $db['fullName'],
                '_id'       => $_id,
                'image'       => empty($db['image']) ? $IMG_PLACEHOLDER : $db['image'],
                'points'    => $points,
                'school' => $db['school'],
                'grade' => intval($db['grade']),
                'email' => $db['email'],
                'ref'   => $ref,
                'created' => $dt->format('Y-m-d H:i:s'),
                'rev'   => '',
                'last_access' => $at->format('Y-m-d H:i:s'),
                'progress' => 0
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
                    'rev'   => $db['_rev'],
                    'last_access' => $at->format('Y-m-d H:i:s'),
                    'progress' => 0
                ];


		$total = 0;
               $count = 0;
               $chapterGrades = $dbclient->findDocument('chapterGrades')->body;
               if(!isset($chapterGrades['error'])) {
                   foreach ($chapterGrades['chapterknowledgeMap'] as $i => $val) {
                       if (isset($val['grade'])) {
                           $data["c{$i}"] = intval(end($val['grade']));
                           $total += $data["c{$i}"];
                           $count++;
                       }
                   }
               }
               if($count>0) {
                   $data['progress'] = round($total / $count);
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
                                              c9=:c9,c10=:c10,c11=:c11,c12=:c12,c13=:c13,c14=:c14, c15=:c15,last_access=:last_access,progress=:progress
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

