/*jshint strict:false, devel:true */

mainApp.controller('ScoringController', function ($scope, $http, ScoreService, AccountService, $state) {

    $scope.curr_page = 1;

    $scope.initialiseValeurs = function () {
        $scope.scoring_data = {};

    };

    $scope.nextPage = function () {
        if ($state.current.name === 'scoring.scoring1') {
            $state.go('scoring.scoring2');
            $scope.curr_page = 2;
        }
        else if ($state.current.name === 'scoring.scoring2') {
            $scope.validation();
            $state.go('dashboard');
        }
    };
    $scope.prevPage = function () {

        if ($state.current.name === 'scoring.scoring2') {
            $state.go('scoring.scoring1');
            $scope.curr_page = 1;
        }
    };

    /*
    $scope.validation = function () {
        $scope.submitForm();
        if (AccountService.isAuthenticated()) {
            TinnitusEvaluationService.sendTinnitusEval();
            $state.go('dashboard');
        }
        else {
            $state.go('subscribe');
        }
    };
    */

    $scope.validation = function () {
        if (AccountService.isAuthenticated()) {
            ScoreService.sendScore().then(function () {
                $state.go('dashboard');
            });
        }
    };

    $scope.slTC = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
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
            step: 5,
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

});