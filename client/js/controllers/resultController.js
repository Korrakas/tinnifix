mainApp.controller('ResultController', function ($scope, $http, ScoreService, AccountService, $state, $stateParams) {
    console.log($stateParams);
    $scope.score = $stateParams.score;

    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };


});