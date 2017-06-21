mainApp.controller('DiagController', function ($scope, $http, AuthService, RegisterService, $state) {
    $scope.nextPage = function () {
        if ($state.current.name === 'assessment.step11') {
            $state.go('assessment.step12');
        }
        else if ($state.current.name === 'assessment.step21') {
            $state.go('assessment.step22');
        }
        else if ($state.current.name === 'assessment.step22' || $state.current.name === 'assessment.step12') {
            $state.go('home')
        }
    };
    $scope.prevPage = function () {
        if ($state.current.name === 'assessment.step12') {
            $state.go('assessment.step11');
        }
        else if ($state.current.name === 'assessment.step22') {
            $state.go('assessment.step21');
        }
    };
    $scope.validation = function () {
        $scope.submitForm();
        if (AuthService.isAuthenticated()) {
            TinnitusEvaluationService.sendTinnitusEval();
            $state.go('dashboard');
        }
        else {
            $state.go('subscribe');
        }
    };

    $scope.slfreq = {
        value: 1000,
        options: {
            floor: 1000,
            logScale: true,
            ceil: 18000
        }
    };
    $scope.slnoise = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100
        }
    };
    $scope.slvol = {
        value: 5,
        options: {
            floor: 0,
            ceil: 20
        }
    };
    $scope.slTC = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5
        }
    };
    $scope.slTG = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5
        }
    };
    $scope.slEG = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1
        }
    };
    $scope.slEV = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            step: 1
        }
    };
});