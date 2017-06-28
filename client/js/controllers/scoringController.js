/*jshint strict:false, devel:true */

mainApp.controller('ScoringController', function ($scope, $http, ScoreService, AccountService, $state) {

    $scope.curr_page = 1;
    $scope.score = 1337;

    $scope.initialiseValeurs = function () {
        $scope.scoring_data = {};
    };

    $scope.nextPage = function () {
        if ($state.current.name === 'scoring.scoring4') {
            $scope.validation();
        }
        else {
            $state.go('scoring.scoring' + ($scope.curr_page + 1));
            $scope.curr_page = $scope.curr_page + 1;
        }

    };
    $scope.prevPage = function () {
        $state.go('scoring.scoring' + ($scope.curr_page - 1));
        $scope.curr_page -= 1;
    };

    $scope.validation = function () {
        if (AccountService.isAuthenticated()) {
            ScoreService.sendScore().then(function () {
                console.log("data sent");
            });
        }
        $state.go('scoringEnd');
    };

    $scope.slTC = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 10,
            onChange: function () {
                $scope.scoring_data.cons = $scope.slTC.value;
            }
        }
    };
    $scope.slTG = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 10,
            onChange: function () {
                $scope.scoring_data.gene = $scope.slTG.value;
            }
        }
    };
    $scope.slEG = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1,
            translate: function (value) {
                if (value === 0)
                    return 'Sommeil agité';
                else if (value === 10)
                    return 'Sommeil relaxant';
                else
                    return value;
            },
            onChange: function () {
                $scope.scoring_data.evalVol = $scope.slEG.value;
            }
        }
    };
    $scope.slEV = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1,
            onChange: function () {
                $scope.scoring_data.evalImpact = $scope.slEV.value;
            }
        }
    };
    $scope.slCTRL = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1,
            translate: function (value) {
                if (value === 0)
                    return 'En perte de contrôle';
                else if (value === 10)
                    return 'En contrôle total';
                else
                    return value;
            },
            onChange: function () {
                $scope.scoring_data.evalVol = $scope.slEG.value;
            }
        }
    };
    $scope.slIGN = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1,
            translate: function (value) {
                if (value === 0)
                    return 'Très difficile';
                else if (value === 10)
                    return 'Très facile';
                else
                    return value;
            },
            onChange: function () {
                $scope.scoring_data.evalVol = $scope.slEG.value;
            }
        }
    };
    $scope.slANX = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1,
            translate: function (value) {
                if (value === 0)
                    return 'Très anxieux';
                else if (value === 10)
                    return 'Parfaitement relaxé';
                else
                    return value;
            },
            onChange: function () {
                $scope.scoring_data.evalVol = $scope.slEG.value;
            }
        }
    };

    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };

});