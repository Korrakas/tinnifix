mainApp.controller('ResultController', function ($scope, $http, ScoreService, AccountService, $state, $stateParams) {
    $scope.score = $stateParams.score;

      var g = new JustGage({
          id: "gauge",
          value: $scope.score,
          min: 0,
          max: 100,
          title: "Score",
          customSectors: [{
            color : "#75D500",
            lo : 0,
            hi : 22
          },{
            color : "#ACD200",
            lo : 22,
            hi : 42
          },{
            color : "#CEBA00",
            lo : 42,
            hi : 62
          },{
              color : "#CA8000",
            lo : 62,
            hi : 82
          },{
              color : "#C21100",
            lo : 82,
            hi : 100
          }],
      });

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