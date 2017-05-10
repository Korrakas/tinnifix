/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('settingsController', function ($scope, AuthService, $state) {
    if (!AuthService.isAuthenticated()) {
        return $state.go('error');
    }
    $scope.user = AuthService.getUser();

    $scope.edit = function () {
        return;
    }
});