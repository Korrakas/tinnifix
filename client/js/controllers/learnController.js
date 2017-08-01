mainApp.controller('LearningController', function ($scope, $http, AccountService, $state) {
    AccountService.mustBeConnected();
});
