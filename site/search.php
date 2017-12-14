<?php



require('vendor/autoload.php');

require_once('config.db.php');

$key = $_POST['search_keyword'];

if($key == ''){
    $ranked_users = $DB->fetchAll("SELECT * FROM student ORDER BY rank ASC limit 6");
    echo json_encode($ranked_users);
}else{
    $search_users = $DB->fetchAll("SELECT * FROM student WHERE name like '%$key%' OR points like '%$key%' OR rank like '%$key%' ORDER BY rank ASC");
    echo json_encode($search_users);
}

?>
