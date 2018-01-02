<!doctype html>
<html class="no-js" lang="">
<head>
    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title></title>
    <meta name="description" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link rel="manifest" href="site.webmanifest">
    <link rel="apple-touch-icon" href="icon.png">
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,100i,300,300i,400,400i,500,500i,700"
          rel="stylesheet">
    <link href="https://fonts.googleapis.com/css?family=Teko:500" rel="stylesheet">

    <!-- Place favicon.ico in the root directory -->

    <link rel="stylesheet" href="css/normalize.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css">

    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
    <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js"></script>

</head>
<body>

<nav class="navbar navbar-default navbar-stb navbar-fixed-top">
    <div class="container-fluid">

        <div class="navbar-header">
            <a class="navbar-brand" href="#" style="padding-top: 18px;">
                <img alt="Brand" src="logo.png">
                <span style="color: #000">SMART TEXTBOOK</span>
            </a>
            <button type="button" class="navbar-toggle collapsed" data-toggle="collapse"
                    data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
                <span class="sr-only">Toggle navigation</span>
                <span class="icon-bar"></span>
                <span class="icon-bar"></span>
                <span class="icon-bar"></span>
            </button>
        </div>

        <!-- Collect the nav links, forms, and other content for toggling -->
        <div class="collapse navbar-collapse " id="bs-example-navbar-collapse-1">
            <ul class="nav navbar-nav">
                <li><a style="color: #000" href="#messages">Messeges</a></li>
                <li><a style="color: #000" href="#leaderboard">Leaderboard</a></li>
                <li><a style="color: #000" href="http://test.headstart.lk/stb/forum/" target="_blank">Forum</a></li>
            </ul>
        </div><!-- /.navbar-collapse -->
    </div>
</nav>


<div class="header-div" style="margin-top: 50px;">

    <div class="row">
        <div class="col-md-6 col-sm-6 col-xs-12">
            <h1 class="header-topic">SMART TEXT BOOK</h1>

            <div class="btn-div">
                <button type="button" class="btn btn-stb" data-toggle="modal" data-target="#onlineapp" style="margin-top: 0px;">
                    <img class="icon" src="img/app.svg"> Launch Online App
                </button>

                <button type="button" class="btn btn-stb" data-toggle="modal" data-target="#windapp">
                    <img class="icon" src="img/windows.svg"> Download for Windows
                </button>

                <button type="button" class="btn btn-stb" data-toggle="modal" data-target="#androidapp">
                    <img class="icon" src="img/android.svg"> Download for Android
                </button>
            </div>

        </div>


        <!-- Modal -->
        <div class="modal fade" id="onlineapp" role="dialog">
            <div class="modal-dialog modal-sm" style="top: 20%; width: 50%; text-align: center;">
                <div class="modal-content" style="border-radius: 0px">
                    <div class="modal-header">
<!--                        <button type="button" class="close" data-dismiss="modal">&times;</button>-->
                        <h4 class="modal-title" style="    font-size: 14px;     margin-bottom: 10px;">ඉදිරියට යාමට භාෂාව තෝරන්න</h4>
                        <h4 class="modal-title" style="    margin-bottom: 10px;">தொடர்வதற்கு மொழியைத் தேர்ந்தெடுங்கள்</h4>
                        <h4 class="modal-title" style="font-weight: 300">Select Language to continue</h4>
                    </div>
                    <div class="modal-body">

                        <div class="btn-group" style="    padding-bottom: 20px;">
                            <button type="button" class="btn sinhala-btn" onclick="document.location = 'http://si.stb.headstart.lk/';">සිංහල</button>
                            <button type="button" class="btn tamil-btn" onclick="document.location = 'http://ti.stb.headstart.lk/';">தமிழ்</button>
                            <button type="button" class="btn english-btn" onclick="document.location = 'http://en.stb.headstart.lk/';">English</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <div class="modal fade" id="windapp" role="dialog">
            <div class="modal-dialog modal-sm" style="top: 20%; width: 50%; text-align: center;">
                <div class="modal-content" style="border-radius: 0px">
                    <div class="modal-header">
                        <!--                        <button type="button" class="close" data-dismiss="modal">&times;</button>-->
                        <h4 class="modal-title" style="    font-size: 14px;     margin-bottom: 10px;">ඉදිරියට යාමට භාෂාව තෝරන්න</h4>
                        <h4 class="modal-title" style="    margin-bottom: 10px;">தொடர்வதற்கு மொழியைத் தேர்ந்தெடுங்கள்</h4>
                        <h4 class="modal-title" style="font-weight: 300">Select Language to continue</h4>
                    </div>
                    <div class="modal-body">

                        <div class="btn-group" style="    padding-bottom: 20px;">
                            <button type="button" class="btn sinhala-btn" onclick="document.location = 'https://headstartltd-my.sharepoint.com/personal/dananjayap_headstart_lk/Documents/Smart%20textbook/stb-win-si.zip?csf=1&e=918cad0117a4400e82eb49c485535b83'">සිංහල</button>
                            <button type="button" class="btn tamil-btn" onclick="document.location = ''">தமிழ்</button>
                            <button type="button" class="btn english-btn" onclick="document.location = 'https://headstartltd-my.sharepoint.com/personal/dananjayap_headstart_lk/Documents/Smart%20textbook/stb-win-en.zip?csf=1&e=0213b9144a4f4567bc044ae4b7ecebea'">English</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <div class="modal fade" id="androidapp" role="dialog">
            <div class="modal-dialog modal-sm" style="top: 20%; width: 50%; text-align: center;">
                <div class="modal-content" style="border-radius: 0px">
                    <div class="modal-header">
                        <!--                        <button type="button" class="close" data-dismiss="modal">&times;</button>-->
                        <h4 class="modal-title" style="    font-size: 14px;     margin-bottom: 10px;">ඉදිරියට යාමට භාෂාව තෝරන්න</h4>
                        <h4 class="modal-title" style="    margin-bottom: 10px;">தொடர்வதற்கு மொழியைத் தேர்ந்தெடுங்கள்</h4>
                        <h4 class="modal-title" style="font-weight: 300">Select Language to continue</h4>
                    </div>
                    <div class="modal-body">

                        <div class="btn-group" style="    padding-bottom: 20px;">
                            <button type="button" class="btn sinhala-btn" onclick="document.location = 'https://headstartltd-my.sharepoint.com/personal/dananjayap_headstart_lk/Documents/Smart%20textbook/android-si.apk?csf=1&e=e01a594329e84cb38e14ab7060b7cc55'">සිංහල</button>
                            <button type="button" class="btn tamil-btn" onclick="document.location = ''">தமிழ்</button>
                            <button type="button" class="btn english-btn" onclick="document.location = 'https://headstartltd-my.sharepoint.com/personal/dananjayap_headstart_lk/Documents/Smart%20textbook/android-en.apk?csf=1&e=5bed237a78964a368533fbc390a4ab79'">English</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <div class="col-xs-6 hidden-xs">
            <img class="device-img" src="img/devices.png">
        </div>

    </div>
</div>


<div class="testimonial ">

    <div class='row' style="padding: 50px 0px; margin-right: 0px;  margin-left: 0px; min-height: 363px;" id="messages">

        <div class='col-md-offset-2 col-md-8'>

            <h2>MESSAGE</h2>

            <div class="carousel slide" data-ride="carousel" id="quote-carousel">
                <!-- Bottom Carousel Indicators -->
                <!--<ol class="carousel-indicators">-->
                <!--<li data-target="#quote-carousel" data-slide-to="0" class="active"></li>-->
                <!--<li data-target="#quote-carousel" data-slide-to="1"></li>-->
                <!--<li data-target="#quote-carousel" data-slide-to="2"></li>-->
                <!--</ol>-->

                <!-- Carousel Slides / Quotes -->
                <div class="carousel-inner">

                    <!-- Quote 1 -->
                    <div class="item active">
                        <blockquote>
                            <div class="row">
                                <div class="col-sm-3 text-center">
                                    <img class="img-circle" src="img/mesgpropic@3x.png">
                                    <!--<img class="img-circle" src="https://s3.amazonaws.com/uifaces/faces/twitter/kolage/128.jpg" style="width: 100px;height:100px;">-->
                                </div>
                                <div class="col-sm-9 testimonial-para">
                                    <p>AIA has worked closely with ‘Headstart’ on IT solutions that they provided with a
                                        great deal of enthusiasm, efficiency and effectiveness. We found their ability
                                        to think through the assigned project, add value wherever possible and be
                                        resourceful in multiple ways were admirable qualities of their service.
                                        Therefore, we would not hesitate to recommend their services and would readily
                                        seek them again if we are in need of similar IT solutions as we are confident
                                        they would deliver quality with speed and a positive attitude at all times.</p>
                                    <span class="name">Andrew Russell</span>
                                    <span class="dep">Department Head - Department Head</span>
                                </div>
                            </div>
                        </blockquote>
                    </div>
                    <!-- Quote 2 -->
                    <div class="item">
                        <blockquote>
                            <div class="row">
                                <div class="col-sm-3 text-center">
                                    <img class="img-circle" src="img/mesgpropic@3x.png">
                                    <!--<img class="img-circle" src="https://s3.amazonaws.com/uifaces/faces/twitter/kolage/128.jpg" style="width: 100px;height:100px;">-->
                                </div>
                                <div class="col-sm-9 testimonial-para">
                                    <p>AIA has worked closely with ‘Headstart’ on IT solutions that they provided with a
                                        great deal of enthusiasm, efficiency and effectiveness. We found their ability
                                        to think through the assigned project, add value wherever possible and be
                                        resourceful in multiple ways were admirable qualities of their service.
                                        Therefore, we would not hesitate to recommend their services and would readily
                                        seek them again if we are in need of similar IT solutions as we are confident
                                        they would deliver quality with speed and a positive attitude at all times.</p>
                                    <span class="name">Andrew Russell</span>
                                    <span class="dep">Department Head - Department Head</span>
                                </div>
                            </div>
                        </blockquote>
                    </div>
                </div>

                <!-- Carousel Buttons Next/Prev -->
                <a data-slide="prev" href="#quote-carousel" class="left carousel-control"> <img src="img/navleft.svg">
                </a>
                <a data-slide="next" href="#quote-carousel" class="right carousel-control"> <img
                    src="img/naveright.svg"> </a>
            </div>
        </div>
    </div>
</div>


<div class="leaderboard">

    <div class="container" id="leaderboard">
        <div class="row">
            <div class="leaderboard-input-box col-sm-8 col-sm-offset-2 col-xs-10 col-xs-offset-1">
                <h2>LEADERBOARD</h2>
                <div id="imaginary_container">
                    <div class="input-group stylish-input-group">
                        <input id="search" type="text" class="form-control search-input" placeholder="Search you">
                        <span class="input-group-addon">
                        <button type="submit" class="submit-btn">
                            <span class="glyphicon glyphicon-search" style="color: #78909C"></span>
                        </button>
                    </span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="col-sm-10 col-sm-offset-1 col-xs-10 col-xs-offset-1">
        <div id="leading_users" class="row">
            <?php

require('config.db.php');

$ranked_users = $DB->fetchAll("SELECT * FROM student ORDER BY rank ASC limit 6");

                foreach($ranked_users as $rank_user){
            ?>      
            <div class="col-xs-4 div-box panel panel-default">
                <?php if($rank_user['rank'] <=3 ){ ?>
                    <img class="rank-icon" src="<?php if($rank_user['rank'] == 1){ echo 'img/1st.svg'; }else if($rank_user['rank'] == 2){ echo 'img/2nd.svg'; }else if($rank_user['rank'] == 3){ echo 'img/3rd.svg'; } ?>">
                <?php }else{ ?>
                    <div class="rank-lable">#<?php echo $rank_user['rank'] ?></div>
                <?php } ?>
                <div class="panel-body">
                    <img class="user-img" src="<?php echo $rank_user['image']; ?>">
                    <div class="info">
                        <p class="div-box-name"><?php echo $rank_user['name']; ?></p>
                        <p class="div-box-point">Points : <?php echo $rank_user['points'];  ?></p>
                    </div>
                </div>
                <div class="panel-footer">
                    <small class="school-name"><?php echo $rank_user['school']; ?></small>
                </div>
            </div>
            <?php
                }
            ?>
            

        </div>

        <a href="#" style="text-decoration: none; display: none"><p class="link">Load more</p></a>
    </div>

</div>


<script src="js/vendor/modernizr-3.5.0.min.js"></script>
<!--<script src="https://code.jquery.com/jquery-3.2.1.min.js"-->
<!--integrity="sha256-hwg4gsxgFZhOsEEamdOYGBf13FyQuiTwlAQgxVSNgt4=" crossorigin="anonymous"></script>-->
<script>window.jQuery || document.write('<script src="js/vendor/jquery-3.2.1.min.js"><\/script>')</script>
<script src="js/plugins.js"></script>
<script src="js/main.js"></script>


<!-- Google Analytics: change UA-XXXXX-Y to be your site's ID. -->
<script>
    window.ga = function () {
        ga.q.push(arguments)
    };
    ga.q = [];
    ga.l = +new Date;
    ga('create', 'UA-XXXXX-Y', 'auto');
    ga('send', 'pageview')
</script>

<script>

    var searchRequest = null;

    $(document).ready(function() {
        $('#search').keyup(function(e) {
            var key_word = document.getElementById("search").value;
            if(searchRequest != null){
                searchRequest.abort();
                searchRequest = null;
            }
            searchRequest = $.ajax({
                    type: "POST",
                    url: "search.php",
                    data: {
                        'search_keyword' : key_word
                    },
                    dataType: "text",
                    success: function(msg){
                        document.getElementById("leading_users").innerHTML = '';
                        //we need to check if the value is the same
                        console.log(msg);
                        var obj = JSON.parse(msg);
                        console.log(obj.length);
                        for(i=0 ; i<obj.length ; i++){
                            console.log("Users : " + obj[i]['_id']);
                            var user_rank_logo = '';
                            if(obj[i]['rank'] == 1){
                                user_rank_logo = '<img class="rank-icon" src="img/1st.svg">';
                            }
                            else if(obj[i]['rank'] == 2){
                                user_rank_logo = '<img class="rank-icon" src="img/2nd.svg">';
                            }
                            else if(obj[i]['rank'] == 3){
                                user_rank_logo = '<img class="rank-icon" src="img/3rd.svg">';
                            }else{
                                user_rank_logo = '<div class="rank-lable">#' + obj[i]['rank'] + '</div>'
                            }
                            document.getElementById("leading_users").innerHTML += '<div class="col-xs-4 div-box panel panel-default">' + user_rank_logo + '<div class="panel-body"><img class="user-img" src="' + obj[i]['image'] + '"><div class="info"><p class="div-box-name">' + obj[i]['name'] + '</p><p class="div-box-point">Points : ' + obj[i]['points'] + '</p></div></div><div class="panel-footer"><small class="school-name">' + obj[i]['school'] + '</small></div></div>';
                        }
                    }
                });
        });

    });
</script>

</body>
</html>
