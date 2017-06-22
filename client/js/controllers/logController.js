mainApp.controller('LogController', function ($scope, $http, AuthService, RegisterService, $state) {

    $scope.submitForm = function() {
        AuthService.login($scope.username, $scope.password);
        console.log('logged');
    };
});
