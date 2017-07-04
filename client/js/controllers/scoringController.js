/*jshint strict:false, devel:true */

mainApp.controller('ScoringController', function ($scope, $http, ScoreService, AccountService, $state) {

    $scope.curr_page = 1;
    $scope.score = -1;
    $scope.choice_obj = 0;

    $scope.initialiseValeurs = function () {
        $scope.scoring_data = {};
        $scope.scoring_data.p1q1 = 0;
        $scope.scoring_data.p1q2 = 0;
        $scope.scoring_data.p1q3 = 0;
        $scope.scoring_data.p1q4 = 0;
        $scope.scoring_data.p1q5 = 0;
        $scope.scoring_data.p1q6 = 0;
        $scope.scoring_data.p1q7 = 0;

        $scope.scoring_data.p2q1 = 0;
        $scope.scoring_data.p2q2 = 0;
        $scope.scoring_data.p2q3 = 0;
        $scope.scoring_data.p2q4 = 0;

        $scope.scoring_data.p3q1 = 0;
        $scope.scoring_data.p3q2 = 0;
        $scope.scoring_data.p3q3 = 0;
        $scope.scoring_data.p3q4 = 0;
        $scope.scoring_data.p3q5 = 0;
        $scope.scoring_data.p3q6 = 0;
        $scope.scoring_data.p3q7 = 0;

        $scope.scoring_data.p4q1 = 0;
        $scope.scoring_data.p4q2 = 0;
        $scope.scoring_data.p4q3 = 0;
    };

    $scope.initialiseValeurs();

    $scope.nextPage = function () {
        console.log($state.current.name);
        if ($state.current.name === 'scoring.scoring4') {
            $scope.validation();
        }
        else {
            $scope.curr_page = $scope.curr_page + 1;
            $state.go('scoring.scoring' + ($scope.curr_page));
        }

    };
    $scope.prevPage = function () {
        $state.go('scoring.scoring' + ($scope.curr_page - 1));
        $scope.curr_page -= 1;
    };

    $scope.validation = function () {
        var a,b;
        $scope.score = $scope.scoring_data.p1q1 + $scope.scoring_data.p1q2 + $scope.scoring_data.p1q3 + $scope.scoring_data.p1q4 + $scope.scoring_data.p1q5 + $scope.scoring_data.p1q6 + $scope.scoring_data.p1q7;
        $scope.score += ($scope.scoring_data.p2q1 / 10) + $scope.scoring_data.p2q2 + ($scope.scoring_data.p2q3 / 10) + ( 10 - $scope.scoring_data.p2q4);
        $scope.score += $scope.scoring_data.p3q1 + $scope.scoring_data.p3q2 + $scope.scoring_data.p3q3 + $scope.scoring_data.p3q4 + $scope.scoring_data.p3q5 + $scope.scoring_data.p3q6 + $scope.scoring_data.p3q7;
        $scope.score += 30 - ($scope.scoring_data.p4q1 + $scope.scoring_data.p4q2 + $scope.scoring_data.p4q3);
        $scope.score = 100 - (Math.round(($scope.score * 100) / 126));
        //$scope.score = Math.round((70*a+56*b)/(70*56)*100);
        if (AccountService.isAuthenticated()) {
            ScoreService.sendScore($scope.score).then(function () {
                console.log("Score envoyé sur le serveur.");
            });
        }
        else {
            ScoreService.delayScore($scope.score);
            console.log("Score placé en attente (cookie) jusqu'à connexion.");
        }
        $state.go('scoringEnd', {score: $scope.score});
    };

    $scope.slTC = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 10,
            onChange: function () {
                $scope.scoring_data.p2q1 = $scope.slTC.value;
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
                $scope.scoring_data.p2q2 = $scope.slEV.value;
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
                $scope.scoring_data.p2q3 = $scope.slTG.value;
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
                $scope.scoring_data.p2q4 = $scope.slEG.value;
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
                $scope.scoring_data.p4q1 = $scope.slEG.value;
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
                $scope.scoring_data.p4q2 = $scope.slEG.value;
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
                $scope.scoring_data.p4q3 = $scope.slEG.value;
            }
        }
    };
    /*$scope.slANX = {
     //value: 0,
     options: {
     //showTicksValues: true,
     stepsArray: [
     {value: 0, legend: 'Très anxieux'},
     {value: 2},
     {value: 3},
     {value: 4},
     {value: 5},
     {value: 6},
     {value: 7},
     {value: 8},
     {value: 9},
     {value: 10, legend: 'Parfaitement relaxé'}
     ],
     onChange: function () {
     $scope.scoring_data.p4q3 = $scope.slEG.value;
     }
     }
     };*/
});