/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state, $sce) {
    AccountService.mustBeConnected();

    $scope.my_score = $scope.my_objective = '<img src="static/images/ring.svg" width="45px" />';
    $scope.my_score_two = $scope.my_objective_two = '<img src="static/images/ring_purple.svg" width="45px" />';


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
        var fdate = dateParts[2] + ' ' + months[dateParts[1]] + ' ' + dateParts[0] + ' à ' + shortHour;
        return fdate;
    }

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
        $scope.score = ScoreService.getLocalLastScore();
        $scope.last_date = $scope.convertDate($scope.scores[0].created_at);
        $scope.labels = $.map($scope.scores, function(value, index) {
            return $scope.convertDate(value.created_at);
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

});