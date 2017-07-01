/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state, $sce) {
    if (!AccountService.isAuthenticated()) {
        return $state.go('error');
    }

    $scope.my_score =
        $scope.my_objective =
            $sce.trustAsHtml('<img src = "static/images/spin.svg" / >');


    AccountService.loadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
    });

    $scope.endTime = 1451628000000;
});