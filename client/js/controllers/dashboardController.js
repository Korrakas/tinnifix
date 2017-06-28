/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, $state, $log) {

    AccountService.reloadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );
});