/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('settingsController', function ($scope, AuthService, $state, RegisterService) {
    if (!AuthService.isAuthenticated()) {
        return $state.go('error');
    }

    $scope.user = AuthService.getData();

    $scope.edit = function () {
        RegisterService.getData().then(
            function(response) {
                console.log(response.data);}
        );
    };
});