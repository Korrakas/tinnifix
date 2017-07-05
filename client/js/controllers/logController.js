/*jshint strict:false, devel:true */

mainApp.controller('LogController', function ($scope, $http, AccountService, $state) {

    $scope.password = '';
    $scope.verify_password = '';

    if (AccountService.isAuthenticated()) {
        return $state.go('dashboard');
    }

    $scope.submitFormLogin = function () {
        AccountService.login($scope.username, $scope.password).then(function () {
            console.log('Logged in.');
            $state.go('dashboard');
        }, function () {
            window.alert('Erreur de connexion. Vérifiez votre identifiant/mot de passe.');
        });
    };

    $scope.submitFormRegister = function () {
        if ($scope.password !== $scope.verify_password) {
            return
        }
        var reg_data = {
            username: $scope.username,
            password: $scope.password,
            first_name: $scope.first_name,
            last_name: $scope.last_name
        };
        AccountService.register(reg_data).then(function () {
            $state.go('dashboard');
        }, function () {
            window.alert('Problème d\'enregistrement');
        });
        //RegisterService.register(reg_data);
    };
});
