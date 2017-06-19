mainApp.controller('DiagController', function ($scope, $http, AuthService, RegisterService, $state) {
    $scope.nextPage = function () {
        if ($state.current.name === 'assessment.step1') {
            $scope.currentAssessmentPage = 2;
            $state.go('assessment.step2');
        }
        else if ($state.current.name === 'assessment.step2') {
            $scope.currentAssessmentPage = 3;
            $state.go('assessment.step3');
        }
        else if ($state.current.name === 'assessment.step3') {
            $scope.currentAssessmentPage = 4;
            $state.go('assessment.step4');
        }
        else if ($state.current.name === 'assessment.step4') {
            $scope.validation();
        }
    };
    $scope.prevPage = function () {
        if ($state.current.name === 'assessment.step2') {
            $scope.currentAssessmentPage = 1;
            $state.go('assessment.step1');
        }
        else if ($state.current.name === 'assessment.step3') {
            $scope.currentAssessmentPage = 2;
            $state.go('assessment.step2');
        }
        else if ($state.current.name === 'assessment.step4') {
            $scope.currentAssessmentPage = 3;
            $state.go('assessment.step3');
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
    $scope.slvol = {
      value: 5,
      options: {
          floor: 0,
          ceil: 20,
          showTicksValues: true,
        }
    };
});