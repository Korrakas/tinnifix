/*jshint strict:false, devel:true */

mainApp.controller('ScoringController', function ($scope, $http, AccountService, SoundGeneratorService, TinnitusEvaluationService, $state) {


    $scope.nextPage = function () {
        if ($state.current.name === 'assessment.eval1') {
            $state.go('assessment.eval2');
            $scope.curr_page = 2;
        }
        else if ($state.current.name === 'assessment.scoring1') {
            $state.go('assessment.scoring2');
            $scope.curr_page = 2;
        }
        else if ($state.current.name === 'assessment.scoring2' || $state.current.name === 'assessment.eval2') {
            $state.go('dashboard');
        }
    };
    $scope.prevPage = function () {
        if ($state.current.name === 'assessment.eval2') {
            $state.go('assessment.eval1');
            $scope.curr_page = 1;
        }
        else if ($state.current.name === 'assessment.scoring2') {
            $state.go('assessment.scoring1');
            $scope.curr_page = 1;
        }
    };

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

    $scope.slTC = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
            onChange: function () {
                $scope.assessment_data.cons = $scope.slTC.value;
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
                $scope.assessment_data.gene = $scope.slTG.value;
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
                $scope.assessment_data.evalVol = $scope.slEG.value;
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
                $scope.assessment_data.evalImpact = $scope.slEV.value;
            }
        }
    };

});