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
    <?php // echo $this->render('_search', ['model' => $searchModel]); ?>

    <?= GridView::widget([
        'dataProvider' => $dataProvider,
        'filterModel' => $searchModel,
        'columns' => [
            'id',
            'name',
            'created',
             'school',
             'grade',
             'email:email',
             [
                 'label'=>'progress',
                 'format' => 'html',
                 'value' => function($model){
                    if($model->progress>0){
                        return "<div class=\"w3-light-grey\">
                              <div class=\"w3-container w3-green w3-center\" style=\"width:25%\">{$model->progress}%</div>
                            </div>";
                    }else{
                        return "<span>0%</span>";
                    }
                 }
             ],
             'points',
             'rank',
             'last_access',

            ['class' => 'yii\grid\ActionColumn', 'template' => '{view}'],
        ],
    ]); ?>
</div>
