/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, $state) {
    if (!AccountService.isAuthenticated()) {
        return $state.go('error');
    }

    AccountService.reloadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    $scope.endTime = 1451628000000;
});