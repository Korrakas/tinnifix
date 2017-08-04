/*jshint strict:false, devel:true */

mainApp.controller('AssessmentController', function ($scope, $http, AccountService, SoundGeneratorService, TinnitusEvaluationService, $state, $stateParams) {
    AccountService.mustBeConnected();

    $scope.showOther = false;
    $scope.curr_page = 0;

    var freq_defaultvalue = 1000;
    var vol_defaultvalue = 5;
    var noise_defaultvalue = 1;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = freq_defaultvalue;
        $scope.assessment_data.volume = vol_defaultvalue;
        $scope.assessment_data.noise = noise_defaultvalue;
    };

    $scope.initValues();

    // Gestion du son
    SoundGeneratorService.initChaineAudio(gain_defaut = 0.25);
    SoundGeneratorService.utiliseBandeSource();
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
    /*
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
    };*/

    $scope.nextPage = function () {
        $scope.curr_page += 1;
        if ($state.current.name === 'assessment.eval3') {
            $scope.validation();
        }
        else {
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
            $state.go('evalEnd', {lastfreq : $scope.assessment_data.frequence});
        }
        else {
            $state.go('subscribe');
        }
    };

    $scope.slfreq = {
        value: freq_defaultvalue,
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
        value: noise_defaultvalue,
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
                $scope.assessment_data.noise = $scope.slnoise.value;
                SoundGeneratorService.setQBand($scope.slnoise.value);
                SoundGeneratorService.setGain($scope.slvol.value / 20);
            }
        }
    };
    $scope.slvol = {
        value: vol_defaultvalue,
        options: {
            floor: 0,
            ceil: 20,
            onChange: function () {
                $scope.assessment_data.volume = $scope.slvol.value;
                SoundGeneratorService.setGain($scope.slvol.value / 20);
            }
        }
    };
  /*  $scope.slTC = {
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
    };*/

    $scope.isplaying = false;
    $scope.save = $scope.assessment_data.frequence;
    $scope.playSound = function () {
        $scope.isplaying = true;
        SoundGeneratorService.playSound();
    };
    $scope.stopSound = function () {
            $scope.isplaying = false;
        SoundGeneratorService.stopItAll();
    };
    $scope.toggleSound = function () {
        if ($scope.isplaying == true)
            $scope.stopSound();
        else
            $scope.playSound();
    };


    $scope.playSoundModified = function (value) {
       /* if ($scope.showBand == true) {
            SoundGeneratorService.setQBand($scope.slnoise.value);
            SoundGeneratorService.setGain($scope.slvol.value / 20);
        }*/
        switch (value) {
            case 1:
                SoundGeneratorService.setCentralFrequency($scope.save / 2);
                $scope.assessment_data.frequence = $scope.save / 2;
                $scope.playSound();
                break;
            case 2:
                SoundGeneratorService.setCentralFrequency($scope.save);
                $scope.assessment_data.frequence = $scope.save;
                $scope.playSound();
                break;
            case 3:
                SoundGeneratorService.setCentralFrequency($scope.save * 2);
                $scope.assessment_data.frequence = $scope.save * 2;
                $scope.playSound();
                break;
            default:
                SoundGeneratorService.setCentralFrequency($scope.save);
                $scope.playSound();
        }
    }

    $scope.$on('$stateChangeStart', function (event, next, current) {
        $scope.stopSound();
    });
});