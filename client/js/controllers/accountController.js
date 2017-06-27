mainApp.controller('AccountController', function ($scope, $http, AuthService, RegisterService, SoundGeneratorService, $state, $log) {
    /*if (!AuthService.isAuthenticated()) {
        return $state.go('error');
    }*/

    RegisterService.getData().then(
        function(response) {
            console.log(response.data);
            $scope.user = response.data;
        }
    );

    $scope.submitForm = function () {
        RegisterService.update($scope.user);
        $state.go('settings.sum');
    };

    $scope.isDisabled = false;
    $scope.disableButton = function() {
        $scope.isDisabled = true;
    }
});
