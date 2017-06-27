mainApp.controller('AccountController', function ($scope, $http, AccountService, SoundGeneratorService, $state, $log) {
    /*if (!AuthService.isAuthenticated()) {
     return $state.go('error');
     }*/

    AccountService.reloadUser().then(function (response) {
        $scope.user = AccountService.getLocalUser();
    });

    $scope.submitForm = function () {
        AccountService.update($scope.user).then(function () {
            $state.go('settings.sum');
        }, function (response) {
            window.alert('Erreur dans l\'enregistrement de vos modifications');
        });
    };

    $scope.isDisabled = false;
    $scope.disableButton = function () {
        $scope.isDisabled = true;
    };
});
