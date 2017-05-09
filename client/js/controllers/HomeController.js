mainApp.controller('HomeController', function ($scope, $http, DataService, RegisterService, $state) {
    DataService.checkConnexion();
});