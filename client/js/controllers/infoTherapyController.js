mainApp.controller('InfoTherapyController', function ($scope, $http, AccountService, $state) {
        AccountService.mustBeConnected();

});
