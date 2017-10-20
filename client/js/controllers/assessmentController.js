/*jshint strict:false, devel:true */

mainApp.controller('AssessmentController', function ($scope, $http, AccountService, SoundGeneratorService, TinnitusEvaluationService, $state, $stateParams) {
    AccountService.mustBeConnected();

    $scope.showOther = false;
    $scope.curr_page = 0;

    var freq_defaultvalue = 1000;
    var vol_defaultvalue = 0;
    var noise_defaultvalue = 1 / 2;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = freq_defaultvalue;
        $scope.assessment_data.volume = vol_defaultvalue;
        $scope.assessment_data.noise = noise_defaultvalue;
        $scope.savefreq = freq_defaultvalue;
        $scope.volmod = 1;
    };

    $scope.initValues();

    // Gestion du son
    SoundGeneratorService.initChaineAudio($scope.assessment_data.volume / 20);
    SoundGeneratorService.utiliseBandeSource();

    // Init du son par defaut
    SoundGeneratorService.setQBand($scope.assessment_data.noise);
    SoundGeneratorService.setGain($scope.assessment_data.volume / 20);
    SoundGeneratorService.setCentralFrequency($scope.assessment_data.frequence);

    /* SoundGeneratorService.utiliseOscillateurSource(); // Par défaut, si l'utilisateur n'a pas fait son choix !
     $scope.toggleSource = function (v) {
     SoundGeneratorService.stopItAll();
     if (v === 0) {
     SoundGeneratorService.utiliseOscillateurSource();
     }
     else {
     SoundGeneratorService.utiliseBandeSource();
     }
     };*/

    // Utilisé pour l'affichage du choix de l'utilisateur
    $scope.selectChoice = function (choice) {
        if (choice == 1) {
            $scope.selected1 = true;
            $scope.selected2 = false;
            $scope.selected3 = false;
        }
        else if (choice == 2) {
            $scope.selected1 = false;
            $scope.selected2 = true;
            $scope.selected3 = false;
        }
        else if (choice == 3) {
            $scope.selected1 = false;
            $scope.selected2 = false;
            $scope.selected3 = true;
        }
    };

    $scope.nextPage = function () {
        $scope.curr_page += 1;
        if ($state.current.name === 'assessment.eval3') {
            $scope.validation();
        }
        else {
            $scope.stopSound();
            $state.go('assessment.eval' + $scope.curr_page);
        }
    };

    $scope.prevPage = function () {
        $scope.curr_page -= 1;
        $state.go('assessment.eval' + $scope.curr_page);
    };

    $scope.validation = function () {
        if (AccountService.isAuthenticated()) {
            TinnitusEvaluationService.sendTinnitusEval($scope.assessment_data);
            $state.go('evalEnd', {lastfreq: $scope.assessment_data.frequence});
        }
        else {
            $state.go('subscribe');
        }
    };

    $scope.slfreq = {
        value: $scope.assessment_data.frequence,
        options: {
            floor: 1000,
            logScale: true,
            ceil: 18000,
            onChange: function () {
                $scope.savefreq = $scope.slfreq.value;
                $scope.assessment_data.frequence = $scope.slfreq.value;
                SoundGeneratorService.setCentralFrequency($scope.assessment_data.frequence);
            }
        }
    };
    $scope.slnoise = {
        value: $scope.assessment_data.noise,
        options: {
            floor: (1000 / Math.pow(2, 1 / 4)),
            ceil: 4000,
            translate: function (value) {
                if (value === (1000 / Math.pow(2, 1 / 4)))
                    return 'Très bruité';
                else if (value === 4000)
                    return 'Peu bruité';
                else
                    return ' ';
            },
            onChange: function () {
                if ($scope.slnoise.value === 4000) {
                    SoundGeneratorService.utiliseOscillateurSource();
                }
                else {
                    SoundGeneratorService.utiliseBandeSource();
                }

                $scope.assessment_data.noise = Math.pow($scope.slnoise.value / 1000, 4);
                SoundGeneratorService.setQBand($scope.assessment_data.noise);
            }
        }
    };
    $scope.slvol = {
        value: $scope.assessment_data.volume,
        options: {
            floor: 0,
            ceil: 20,
            onChange: function () {
                $scope.assessment_data.volume = $scope.slvol.value;
                SoundGeneratorService.setGain($scope.volmod * $scope.assessment_data.volume / 20);
            }
        }
    };

    $scope.playSoundHere = function () {
        $scope.isPlaying = true;
        SoundGeneratorService.playSound();
    };
    $scope.stopSound = function () {
        $scope.isPlaying = false;
        console.log($scope.isPlaying);

        SoundGeneratorService.stopItAll();
    };

    $scope.toggleSound = function () {
        $scope.volmod = ($scope.volmod + 1) % 2;
        SoundGeneratorService.setGain($scope.volmod * $scope.assessment_data.volume / 20);

    };


    $scope.playSoundModified = function (value) {

        /* if ($scope.showBand == true) {*/
        SoundGeneratorService.setQBand($scope.assessment_data.noise);
        SoundGeneratorService.setGain($scope.volmod * $scope.assessment_data.volume / 20);
        //}*/
        switch (value) {
            case 1:
                var temp = Math.max($scope.savefreq / 2, 1000);
                SoundGeneratorService.setCentralFrequency(temp);
                $scope.assessment_data.frequence = temp;
                $scope.playSoundHere();
                break;
            case 2:
                SoundGeneratorService.setCentralFrequency($scope.savefreq);
                $scope.assessment_data.frequence = $scope.savefreq;
                $scope.playSoundHere();
                break;
            case 3:
                var temp = Math.min(18000, $scope.savefreq * 2);
                SoundGeneratorService.setCentralFrequency(temp);
                $scope.assessment_data.frequence = temp;
                $scope.playSoundHere();
                break;
            default:
                SoundGeneratorService.setCentralFrequency($scope.savefreq);
                $scope.playSoundHere();
        }
    };

    $scope.$on('$stateChangeStart', function (event, next, current) {
        SoundGeneratorService.stopItAll();
        console.log("stateChangeStopSound");
    });
});