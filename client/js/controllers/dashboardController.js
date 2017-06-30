/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state) {
    if (!AccountService.isAuthenticated()) {
        return $state.go('error');
    }

    AccountService.reloadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    ScoreService.reloadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        console.log($scope.scores);
    });

    $scope.endTime = 1451628000000;
});