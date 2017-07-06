/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state, $sce) {
    AccountService.mustBeConnected();

    $scope.my_score = $scope.my_objective = '<img src="static/images/ring.svg" width="45px" />';
    $scope.my_score_two = $scope.my_objective_two = '<img src="static/images/ring_purple.svg" width="45px" />';


    AccountService.loadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
        $scope.score = ScoreService.getLocalLastScore();
        $scope.labels = $.map($scope.scores, function(value, index) {
            return value.created_at;
        });
        $scope.data = $.map($scope.scores, function(value, index) {
            return value.score;
        });
        $scope.labels.reverse();
        $scope.data.reverse();
    });

    ScoreService.loadObjectives().then(function () {
        $scope.objectives = ScoreService.getLocalObjectives();
        $scope.my_objective = ScoreService.getLocalLastObjective();
        $scope.obj = ScoreService.getLocalLastObjective();
    });

    $scope.endTime = 1451628000000;


    $scope.series = ['Series A', 'Series B'];
    $scope.onClick = function (points, evt) {
        console.log(points, evt);
    };
    $scope.datasetOverride = [{ yAxisID: 'y-axis-1' }];
    $scope.options = {
    scales: {
      yAxes: [
        {
          id: 'y-axis-1',
          type: 'linear',
          display: true,
          position: 'left'
        }
      ]
    }
  };
});