mainApp.controller('ResultController', function ($scope, $http, ScoreService, AccountService, $state, $stateParams) {
    $scope.score = $stateParams.score;

    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };

    $scope.validateObjective = function (obj) {
        $scope.objective = obj;

        if (AccountService.isAuthenticated()) {
            ScoreService.sendObjective(obj).then(function () {
                console.log("Objectif envoyé au serveur.");
            });
        }
        else {
            ScoreService.delayObjective(obj);
            console.log("Objectif placé en attente (cookie) jusqu'à connexion.");
        }
    };

});