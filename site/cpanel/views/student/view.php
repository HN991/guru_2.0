<?php

use Doctrine\CouchDB\CouchDBClient;
use dosamigos\chartjs\ChartJs;
use yii\helpers\Html;
use yii\widgets\DetailView;

/* @var $this yii\web\View */
/* @var $model app\models\Student */

$this->title = $model->name;
$this->params['breadcrumbs'][] = ['label' => 'Students', 'url' => ['index']];
$this->params['breadcrumbs'][] = $this->title;
?>
<div class="student-view">

    <h1><?= Html::encode($this->title) ?></h1>

    <?php
    
    $dbclient = CouchDBClient::create([
        'host' => '52.187.24.214',
        'port' => '5984',
        'dbname' => 'userdb-' . $model['ref'],
        'user' => 'admin',
        'password' => 'admin',
    ]);
    $dbclient->compactDatabase();
    $chapterGrades = $dbclient->findDocument('chapterGrades')->body;

    $colors = [
        '255, 99, 132',
        '54, 162, 235',
        '255, 206, 86',
        '75, 192, 192',
        '153, 102, 255',
        '255, 159, 64'
    ];

    $dataset = [];
    $lable = [];
    $max = 0;
    if(isset($chapterGrades['chapterknowledgeMap'])){
        $k = 0;
        // echo json_encode($chapterGrades['chapterknowledgeMap']);
        foreach ($chapterGrades['chapterknowledgeMap'] as $i => $g){
            if($i==0) continue;
            $dataset[] = [
                'label' => 'Chapter '. $i,
                'backgroundColor' => "rgba({$colors[$i]},0.2)",
                'borderColor' => "rgba({$colors[$i]},1)",
//                'pointBackgroundColor' => "rgba(179,181,198,1)",
//                'pointBorderColor' => "#fff",
//                'pointHoverBackgroundColor' => "#fff",
//                'pointHoverBorderColor' => "rgba(179,181,198,1)",
                'data' => $g['grade']
            ];
            if(count($g['grade'])> $max){
                $max= count($g['grade']);
            }
        }

    }

    ?>

    <?= DetailView::widget([
        'model' => $model,
        'attributes' => [
            'id',
            'name',
            'email:email',
            'points',
            'rank',
            'progress',
            'school',
            'grade',
            'last_access',
            'created',
        ],
    ]) ?>


    <?= ChartJs::widget([
        'type' => 'line',
        'options' => [
            'height' => 100,
            'width' => 400
        ],
        'data' => [
            'labels' => range(0,$max),
            'datasets' => $dataset
        ]
    ]);
    ?>

</div>
