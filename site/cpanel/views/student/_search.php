<?php

use yii\helpers\Html;
use yii\widgets\ActiveForm;

/* @var $this yii\web\View */
/* @var $model app\models\StudentSearch */
/* @var $form yii\widgets\ActiveForm */
?>

<div class="student-search">

    <?php $form = ActiveForm::begin([
        'action' => ['index'],
        'method' => 'get',
    ]); ?>

    <?= $form->field($model, 'id') ?>

    <?= $form->field($model, '_id') ?>

    <?= $form->field($model, 'name') ?>

    <?= $form->field($model, 'image') ?>

    <?= $form->field($model, 'created') ?>

    <?php // echo $form->field($model, 'points') ?>

    <?php // echo $form->field($model, 'rank') ?>

    <?php // echo $form->field($model, 'school') ?>

    <?php // echo $form->field($model, 'grade') ?>

    <?php // echo $form->field($model, 'email') ?>

    <?php // echo $form->field($model, 'rev') ?>

    <?php // echo $form->field($model, 'ref') ?>

    <?php // echo $form->field($model, 'c1') ?>

    <?php // echo $form->field($model, 'c2') ?>

    <?php // echo $form->field($model, 'c3') ?>

    <?php // echo $form->field($model, 'c4') ?>

    <?php // echo $form->field($model, 'c5') ?>

    <?php // echo $form->field($model, 'c6') ?>

    <?php // echo $form->field($model, 'c7') ?>

    <?php // echo $form->field($model, 'c8') ?>

    <?php // echo $form->field($model, 'c9') ?>

    <?php // echo $form->field($model, 'c10') ?>

    <?php // echo $form->field($model, 'c11') ?>

    <?php // echo $form->field($model, 'c12') ?>

    <?php // echo $form->field($model, 'c13') ?>

    <?php // echo $form->field($model, 'c14') ?>

    <?php // echo $form->field($model, 'c15') ?>

    <?php // echo $form->field($model, 'last_access') ?>

    <?php // echo $form->field($model, 'progress') ?>

    <div class="form-group">
        <?= Html::submitButton('Search', ['class' => 'btn btn-primary']) ?>
        <?= Html::resetButton('Reset', ['class' => 'btn btn-default']) ?>
    </div>

    <?php ActiveForm::end(); ?>

</div>
