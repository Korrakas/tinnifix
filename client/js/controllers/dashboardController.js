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
    });

    ScoreService.loadObjectives().then(function () {
        $scope.objectives = ScoreService.getLocalObjectives();
        $scope.my_objective = ScoreService.getLocalLastObjective();
        $scope.obj = ScoreService.getLocalLastObjective();
    });

    $scope.endTime = 1451628000000;
});