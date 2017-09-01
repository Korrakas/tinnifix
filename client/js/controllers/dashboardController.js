/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state, $sce, TinnitusEvaluationService) {
    AccountService.mustBeConnected();

    $scope.my_score = $scope.my_objective = "À définir."//'<img src="static/images/ring.svg" width="45px" />';
    $scope.my_score_two = $scope.my_objective_two = '<img src="static/images/ring_purple.svg" width="45px" />';

    $scope.initStats = function () {
        $scope.dataEval = TinnitusEvaluationService.getLatestEval();
        $scope.histFreq = $.map($scope.dataEval, function(value, index) {
            return value.frequence;
        });
        $scope.histFreq.reverse();
        $scope.slstat = {
            value: $scope.histFreq[0],
            options: {
                floor: 1000,
                ceil: 18000,
                logScale: true,
                readOnly: true,
                ticksArray: [$scope.histFreq[1], $scope.histFreq[2]],
                translate: function (value) {
                    if (value === 1000)
                        return ' ';
                    else if (value === 18000)
                        return ' ';
                    else
                        return value;
                },
                ticksTooltip: function(value) {
                    return value;
                }
             }
        }
    };

    $scope.initGauge = function (score) {
        $scope.g = new JustGage({
        id: "gauge",
        value: score,
        min: 0,
        max: 100,
        startAnimationTime: 2000,
        startAnimationType: ">",
        pointer: true,
        pointerOptions: {
            toplength: -15,
            bottomlength: 10,
            bottomwidth: 12,
            color: '#8e8e93',
            stroke: '#ffffff',
            stroke_width: 3,
            stroke_linecap: 'round'
        },
        customSectors: [
            {color : "#C21100",
            lo : 0,
            hi : 22
          },{
            color : "#CA8000",
            lo : 22,
            hi : 42
          },{
            color : "#CEBA00",
            lo : 42,
            hi : 62
          },{
              color : "#ACD200",
            lo : 62,
            hi : 82
          },{
              color : "#75D500",
            lo : 82,
            hi : 100
          }]
      });
    }


    AccountService.loadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    $scope.convertDate = function (date) {
        var shortTimestamp = date.substring(0, 10);
        var shortHour = date.substring(11, 16);
        var dateParts = shortTimestamp.split("-");
        var months = {'01': 'Janvier', '02': 'Février', '03': 'Mars', '04': 'Avril',
             '06': 'Juin', '07': 'Juillet', 08: 'Aout',
            '09': 'Septembre', '10': 'Octobre', '11': 'Novembre', '12': 'Décembre'};
        var fdate = dateParts[2] + '/' + dateParts[1] + '/' + dateParts[0];
        return fdate;
    }

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
        //$scope.score = ScoreService.getLocalLastScore();
        $scope.last_date = $scope.convertDate($scope.scores[0].created_at);
        $scope.labels = $.map($scope.scores, function(value, index) {
            return $scope.convertDate(value.created_at);
        });
        $scope.data = $.map($scope.scores, function(value, index) {
            return value.score;
        });
        $scope.labels.reverse();
        $scope.data.reverse();
        $scope.initGauge($scope.score);
        $scope.initStats();
    });

    ScoreService.loadObjectives().then(function () {
        $scope.objectives = ScoreService.getLocalObjectives();
        $scope.my_objective = ScoreService.getLocalLastObjective() || $scope.my_objective;
        $scope.obj = ScoreService.getLocalLastObjective();
        console.log($scope.obj);
    });

    $scope.endTime = 1451628000000;

    $scope.colors = ['#5f2262', '#ff6384', '#ff8e72'];
});