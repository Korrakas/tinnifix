mainApp.controller('ResultController', function ($scope, $http, ScoreService, AccountService, $state, $stateParams, TinnitusEvaluationService) {
    $scope.score = $stateParams.score;
    $scope.lastFreq = $stateParams.lastfreq;
    $scope.data = TinnitusEvaluationService.getLatestEval();
    $scope.histFreq = $.map($scope.data, function(value, index) {
        return value.frequence;
    });
    $scope.histFreq.reverse();

    // Valeur par défaut d'objectif pour éviter d'avoir une ligne vide
    if ($scope.score >= 90)
        $scope.choice_obj = 100;
    else
        $scope.choice_obj = $scope.score + 10;

    window.onbeforeunload = function(event) {
        return ' ';
    };

    $scope.slstat = {
        value: $scope.lastFreq,
        options: {
            floor: 1000,
            ceil: 18000,
            logScale: true,
            readOnly: true,
            ticksArray: [$scope.histFreq[0], $scope.histFreq[1], $scope.histFreq[2]],
            translate: function (value) {
                if (value === 1000)
                    return ' ';
                else if (value === 18000)
                    return ' ';
                else
                    return value;
            },
            ticksTooltip: function(value) {
                return value;
            }
         }
    };

      var g = new JustGage({
          id: "gauge",
          value: $scope.score,
          min: 0,
          max: 100,
          startAnimationTime: 2000,
          startAnimationType: ">",
          pointer: true,
          pointerOptions: {
              toplength: -15,
              bottomlength: 10,
              bottomwidth: 12,
              color: '#8e8e93',
              stroke: '#ffffff',
              stroke_width: 3,
              stroke_linecap: 'round'
            },
          customSectors: [{
            color : "#C21100",
            lo : 0,
            hi : 22
          },{
            color : "#CA8000",
            lo : 22,
            hi : 42
          },{
            color : "#CEBA00",
            lo : 42,
            hi : 62
          },{
              color : "#ACD200",
            lo : 62,
            hi : 82
          },{
              color : "#75D500",
            lo : 82,
            hi : 100
          }]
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