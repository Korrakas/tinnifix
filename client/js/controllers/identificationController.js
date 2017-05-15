/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('identificationController', function ($scope, $http, $state, AuthService) {

    $scope.submitForm = function() {
        AuthService.login($scope.username, $scope.password);
        $state.go('dashboard');
    };
});