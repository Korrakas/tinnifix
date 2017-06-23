mainApp.controller('LogController', function ($scope, $http, AuthService, RegisterService, $state) {

    $scope.submitFormLogin = function() {
        AuthService.login($scope.username, $scope.password);
        console.log('logged');
    };
    
    $scope.submitFormRegister = function () {
        var reg_data = {
            username: $scope.username,
            password: $scope.password,
            first_name: $scope.first_name,
            last_name: $scope.last_name
        };
        RegisterService.register(reg_data);
    };
});
