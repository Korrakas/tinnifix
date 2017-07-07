/*jshint strict:false, devel:true */

mainApp.controller('AssessmentController', function ($scope, $http, AccountService, SoundGeneratorService, TinnitusEvaluationService, $state) {

    $scope.showOther = false;
    $scope.showBand = false;
    $scope.curr_page = 1;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = 200;
        $scope.assessment_data.evalVol = 5;
        $scope.assessment_data.evalImpact = 5;
        $scope.assessment_data.volume = 20;
        $scope.assessment_data.cons = 0;
        $scope.assessment_data.gene = 0;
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

    $scope.nextPage = function () {
        if ($state.current.name === 'assessment.eval3') {
            $state.go('dashboard');
        }
        else {
            $scope.curr_page += 1;
            $state.go('assessment.eval' + $scope.curr_page);
        }
    };

    $scope.prevPage = function () {
        if ($state.current.name === 'assessment.eval3') {
            $state.go('assessment.eval2');
        }
        else if ($state.current.name === 'assessment.eval2') {
            $state.go('assessment.eval1');
        }

    };

    $scope.validation = function () {
        if (AccountService.isAuthenticated()) {
            TinnitusEvaluationService.sendTinnitusEval();
            $state.go('dashboard');
        }
        else {
            $state.go('subscribe');
        }
    };

    $scope.slstat = {
        value: 14548,
        options: {
            floor: 1000,
            ceil: 18000,
            logScale: true,
            readOnly: true,
            ticksArray: [1050, 9584, 10220],
            translate: function (value) {
                if (value === 1000)
                    return ' ';
                else if (value === 18000)
                    return ' ';
                else
                    return value;
            },
            ticksTooltip: function(value) {
                return 'Date ' + value;
            }
         }
    };

    $scope.slfreq = {
        value: 1000,
        options: {
            floor: 1000,
            logScale: true,
            ceil: 18000,
            onChange: function () {
                $scope.assessment_data.frequence = $scope.slfreq.value;
                SoundGeneratorService.setCentralFrequency($scope.assessment_data.frequence);
            }
        }
    };
    $scope.slnoise = {
        value: 1,
        options: {
            floor: 1,
            ceil: 2000,
            translate: function (value) {
                if (value === 1)
                    return 'Très bruité';
                else if (value === 2000)
                    return 'Peu bruité';
                else
                    return ' ';
            },
            onChange: function () {
                SoundGeneratorService.setQBand($scope.slnoise.value);
                SoundGeneratorService.setGain($scope.slvol.value / 20);
            }
        }
    };
    $scope.slvol = {
        value: 5,
        options: {
            floor: 0,
            ceil: 20,
            onChange: function () {
                SoundGeneratorService.setGain($scope.slvol.value / 20);
            }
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

    $scope.playPause = SoundGeneratorService.playPause;

});