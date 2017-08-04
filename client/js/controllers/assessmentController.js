/*jshint strict:false, devel:true */

mainApp.controller('AssessmentController', function ($scope, $http, AccountService, SoundGeneratorService, TinnitusEvaluationService, $state, $stateParams) {
    AccountService.mustBeConnected();

    $scope.showOther = false;
    $scope.curr_page = 0;

    var freq_defaultvalue = 1000;
    var vol_defaultvalue = 5;
    var noise_defaultvalue = 1/2;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = freq_defaultvalue;
        $scope.assessment_data.volume = vol_defaultvalue;
        $scope.assessment_data.noise = noise_defaultvalue;
        $scope.savefreq = freq_defaultvalue;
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
            floor: (1000/Math.pow(2,1/4)),
            ceil: 4000,
            translate: function (value) {
                if (value === 500)
                    return 'Très bruité';
                else if (value === 4000)
                    return 'Peu bruité';
                else
                    return ' ';
            },
            onChange: function () {
                $scope.assessment_data.noise = Math.pow($scope.slnoise.value/1000,4);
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
                SoundGeneratorService.setGain($scope.assessment_data.volume / 20);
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

       /* if ($scope.showBand == true) {*/
            SoundGeneratorService.setQBand($scope.assessment_data.noise);
            SoundGeneratorService.setGain($scope.assessment_data.volume / 20);
        //}*/
        switch (value) {
            case 1:
                var temp = Math.max($scope.savefreq / 2, 1000);
                SoundGeneratorService.setCentralFrequency(temp);
                $scope.assessment_data.frequence = temp;
                $scope.playSound();
                break;
            case 2:
                SoundGeneratorService.setCentralFrequency($scope.savefreq);
                $scope.assessment_data.frequence = $scope.savefreq;
                $scope.playSound();
                break;
            case 3:
                var temp = Math.min(18000, $scope.savefreq * 2);
                SoundGeneratorService.setCentralFrequency(temp);
                $scope.assessment_data.frequence = temp;
                $scope.playSound();
                break;
            default:
                SoundGeneratorService.setCentralFrequency($scope.savefreq);
                $scope.playSound();
        }
    }

    $scope.$on('$stateChangeStart', function (event, next, current) {
        $scope.stopSound();
    });
});