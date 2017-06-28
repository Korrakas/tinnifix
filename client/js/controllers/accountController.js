/*jshint strict:false, devel:true */

var mainApp = angular.module('mainApp');

mainApp.controller('AccountController', function ($scope, $http, AccountService, SoundGeneratorService, $state, $log) {

    if (!AccountService.isAuthenticated()) {
        return $state.go('error');
    }

    AccountService.reloadUser().then(function () {
        $scope.user = AccountService.getLocalUser();
    });

    $scope.submitForm = function () {
        AccountService.update($scope.user).then(function () {
            $state.go('settings.sum');
        }, function () {
            window.alert('Erreur dans l\'enregistrement de vos modifications');
        });
    };

    $scope.isDisabled = false;
    $scope.disableButton = function () {
        $scope.isDisabled = true;
    };
});
