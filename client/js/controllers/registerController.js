/**
 * Created by liliandelaveau on 09/05/2017.
 */
mainApp.controller('registerController', function ($scope, RegisterService) {
    $scope.submitForm = function () {
        RegisterService.register($scope.username, $scope.password);
    };
});
