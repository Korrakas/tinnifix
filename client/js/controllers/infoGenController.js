mainApp.controller('InfoGenController', function ($scope, $http, AccountService, $state) {
        AccountService.mustBeConnected();

});
