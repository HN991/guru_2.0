<?php

use yii\helpers\Html;
use yii\widgets\ActiveForm;

/* @var $this yii\web\View */
/* @var $model app\models\Student */
/* @var $form yii\widgets\ActiveForm */
?>

<div class="student-form">

    <?php $form = ActiveForm::begin(); ?>

    <?= $form->field($model, '_id')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'name')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'image')->textarea(['rows' => 6]) ?>

    <?= $form->field($model, 'created')->textInput() ?>

    <?= $form->field($model, 'points')->textInput() ?>

    <?= $form->field($model, 'rank')->textInput() ?>

    <?= $form->field($model, 'school')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'grade')->textInput() ?>

    <?= $form->field($model, 'email')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'rev')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'ref')->textInput(['maxlength' => true]) ?>

    <?= $form->field($model, 'c1')->textInput() ?>

    <?= $form->field($model, 'c2')->textInput() ?>

    <?= $form->field($model, 'c3')->textInput() ?>

    <?= $form->field($model, 'c4')->textInput() ?>

    <?= $form->field($model, 'c5')->textInput() ?>

    <?= $form->field($model, 'c6')->textInput() ?>

    <?= $form->field($model, 'c7')->textInput() ?>

    <?= $form->field($model, 'c8')->textInput() ?>

    <?= $form->field($model, 'c9')->textInput() ?>

    <?= $form->field($model, 'c10')->textInput() ?>

    <?= $form->field($model, 'c11')->textInput() ?>

    <?= $form->field($model, 'c12')->textInput() ?>

    <?= $form->field($model, 'c13')->textInput() ?>

    <?= $form->field($model, 'c14')->textInput() ?>

    <?= $form->field($model, 'c15')->textInput() ?>

    <div class="form-group">
        <?= Html::submitButton($model->isNewRecord ? 'Create' : 'Update', ['class' => $model->isNewRecord ? 'btn btn-success' : 'btn btn-primary']) ?>
    </div>

    <?php ActiveForm::end(); ?>

</div>
