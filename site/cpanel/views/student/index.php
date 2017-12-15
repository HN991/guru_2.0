<?php

use yii\helpers\Html;
use yii\grid\GridView;

/* @var $this yii\web\View */
/* @var $searchModel app\models\StudentSearch */
/* @var $dataProvider yii\data\ActiveDataProvider */

$this->title = 'Students';
$this->params['breadcrumbs'][] = $this->title;
?>
<div class="student-index">

    <h1><?= Html::encode($this->title) ?></h1>

    <?= GridView::widget([
        'dataProvider' => $dataProvider,
        'filterModel' => $searchModel,
//        'rowOptions' => function ($model, $key, $index, $grid) {
//            return ['id' => $model['id'], 'onclick' => 'alert(this.id);'];
//        },
        'columns' => [

            'id',
           // '_id',
            'name',
            //'image:ntext',
            'points',
            'rank',
            'school',
            'grade',
            'email:email',
            'created',
            // 'rev',
            // 'ref',
            // 'c1',
            // 'c2',
            // 'c3',
            // 'c4',
            // 'c5',
            // 'c6',
            // 'c7',
            // 'c8',
            // 'c9',
            // 'c10',
            // 'c11',
            // 'c12',
            // 'c13',
            // 'c14',
            // 'c15',

            ['class' => 'yii\grid\ActionColumn', 'template' => '{view}'],
        ],
    ]); ?>
</div>
