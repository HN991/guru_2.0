<?php
/* @var $this yii\web\View */

use dosamigos\chartjs\ChartJs;

$this->title = 'Dashboard';
?>
<div class="site-index">

    <div class="jumbotron">
        <h1>Smart Textbook Dashboard!</h1>

    </div>

    <div class="body-content">

        <p><?=$total?> Registered Users</p>

        <?= ChartJs::widget([
            'type' => 'line',
            'options' => [
                'height' => 100,
                'width' => 400
            ],
            'data' => [
                'labels' => $registrations[0],
                'datasets' => [
                    [
                        'label' => "Registration",
                        'backgroundColor' => "rgba(179,181,198,0.2)",
                        'borderColor' => "rgba(179,181,198,1)",
                        'pointBackgroundColor' => "rgba(179,181,198,1)",
                        'pointBorderColor' => "#fff",
                        'pointHoverBackgroundColor' => "#fff",
                        'pointHoverBorderColor' => "rgba(179,181,198,1)",
                        'data' => $registrations[1]
                    ]
                ]
            ]
        ]);
        ?>
    </div>
</div>
