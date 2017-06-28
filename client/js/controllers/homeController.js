mainApp.controller('HomeController', function ($scope, $http, $state, AccountService) {
    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };

    $scope.logout = function () {
        AccountService.logout();
    }
});