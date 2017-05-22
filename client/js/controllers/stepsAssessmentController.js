/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('StepsAssessmentController', function ($scope, $state, DataService, AuthService, $rootScope, TinnitusEvaluationService, SoundGeneratorService, $http) {


    $scope.submitForm = function () {

        if (AuthService.isAuthenticated()) {
            var local_user = AuthService.getUser();
            var soundData = {id: local_user.id, frequence: TinnitusEvaluationService.revealFrequency()};
            $http({
                method: 'POST',
                url: '/sound-api/gen/',
                data: soundData,
                contentType: 'application/json'
            }).then(function (result) {
                console.log('gene ok');
            }, function (e) {
                console.log('gene NKO');
            });
        }
    };

    $scope.showOther = false;
    $scope.showBand = false;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = 200;
        $scope.assessment_data.evalVol = 5;
        $scope.assessment_data.evalImpact = 5;
        $scope.assessment_data.volume = 20;
        $scope.assessment_data.cons = 0;
        $scope.assessment_data.gene = 0;
        $scope.currentAssessmentPage = 1;
        $scope.classPrev = "previous disabled";
        $scope.nextbutton = "Suivante";
    };

    $scope.initValues();

    // Gestion du son
    SoundGeneratorService.initChaineAudio(gain_defaut = 0.25);
    SoundGeneratorService.utiliseOscillateurSource(); // Par défaut, si l'utilisateur n'a pas fait son choix !
    $scope.toggleSource = function (v) {
        SoundGeneratorService.stopItAll();
        if (v === 0) {
            SoundGeneratorService.utiliseOscillateurSource();
        }
        else {
            SoundGeneratorService.utiliseBandeSource();
        }
    };


    $scope.freqslider = {
        value: 1000,
        options: {
            floor: 1000,
            ceil: 18000,
            logScale: true,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.frequence = $scope.freqslider.value;
                SoundGeneratorService.setCentralFrequency($scope.assessment_data.frequence);
            }
        }
    };

    $scope.bandeslider = {
        value: 1,
        options: {
            floor: 1,
            ceil: 2000,
            showSelectionBar: true,
            translate: function (value) {
                if (value === 1)
                    return 'Très bruité';
                else if (value === 2000)
                    return 'Peu bruité';
                else
                    return ' ';
            },
            onChange: function () {
                SoundGeneratorService.setQBand($scope.bandeslider.value);
                SoundGeneratorService.setGain($scope.volslider.value / 20);
            }
        }
    };

    $scope.volslider = {
        value: 5,
        options: {
            floor: 0,
            ceil: 20,
            showTicks: true,
            showTicksValues: 1,
            onChange: function () {
                SoundGeneratorService.setGain($scope.volslider.value / 20);
            }
        }
    };

    $scope.conslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.cons = $scope.conslider.value;
            }
        }
    };

    $scope.geneslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.gene = $scope.geneslider.value;
            }
        }
    };

    $scope.evalvolslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            showTicks: true,
            onChange: function () {
                $scope.assessment_data.evalVol = $scope.evalvolslider.value;
            }
        }
    };

    $scope.evalimpactslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            showTicks: true,
            onChange: function () {
                $scope.assessment_data.evalImpact = $scope.evalimpactslider.value;
            }
        }
    };

    $scope.playPause = SoundGeneratorService.playPause;

    $scope.nextPage = function () {
        TinnitusEvaluationService.pushEvalData($scope.assessment_data);
        console.log($scope.assessment_data);
        if ($state.current.name === 'assessment.Step1') {
            $scope.currentAssessmentPage = 2;
            $scope.classPrev = "previous";
            $state.go('assessment.Step2');
        }
        else if ($state.current.name === 'assessment.Step2') {
            $scope.currentAssessmentPage = 3;
            $state.go('assessment.Step3');
        }
        else if ($state.current.name === 'assessment.Step3') {
            $scope.currentAssessmentPage = 4;
            $scope.nextbutton = "Validation";
            $state.go('assessment.Step4');
        }
        else if ($state.current.name === 'assessment.Step4') {
            $scope.validation();
        }
    };

    $scope.prevPage = function () {
        if ($state.current.name === 'assessment.Step2') {
            $scope.currentAssessmentPage = 1;
            $scope.classPrev = "previous disabled";
            $state.go('assessment.Step1');
        }
        else if ($state.current.name === 'assessment.Step3') {
            $scope.currentAssessmentPage = 2;
            $state.go('assessment.Step2');
        }
        else if ($state.current.name === 'assessment.Step4') {
            $scope.currentAssessmentPage = 3;
            $scope.nextbutton = "Suivante";
            $state.go('assessment.Step3');
        }
    };

    $scope.validation = function () {
        TinnitusEvaluationService.pushEvalData($scope.assessment_data);
        $scope.submitForm();
        if (!AuthService.isAuthenticated()) {
            $state.go('subscribe');
        }
        else
            $state.go('SoundPage.DefaultState');
    };

    $rootScope.$on('$stateChangeStart', // Quelle que soit la méthode de sortie de cet écran, on coupe l'oscillo.
        function () {
            SoundGeneratorService.stopItAll();
        });

});