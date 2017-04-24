/**
 * Created by liliandelaveau on 14/03/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.controller('HomeController', function ($scope, $http, DataService) {
    DataService.checkConnexion();
    $scope.dump = DataService.getUser();
});

mainApp.controller('identificationController', function ($scope, $http, $state, DataService) {

    if (DataService.isIdentified()) {
        window.alert('Vous êtes déjà identifié, ' + DataService.getUser().patient.email);
        $state.go('home');
    }

    $scope.submitForm = function () {
        DataService.connectePatient($scope.patient);
        $state.go('home');
    }


});

mainApp.controller('assessmentController', function ($state, $scope, DataService, ExtendedFormService) {
    $scope.submitForm = function () {
        assessment_data = ExtendedFormService.get_data();
        DataService.enregistreAssessment(assessment_data);
    };

    $state.go('assessment.Step1');

    $scope.showOther = false;

});

mainApp.controller('StepsAssessmentController', function ($scope, $state, ExtendedFormService, $rootScope) {
    var contexteAudio = new (window.AudioContext || window.webkitAudioContext)();

    // Définition de l'oscillateur
    var oscillator = contexteAudio.createOscillator();

    // Définition du BB
    var bufferSize = 4096;
    var whiteNoise = contexteAudio.createScriptProcessor(bufferSize, 1, 1);
    whiteNoise.onaudioprocess = function (e) {
        var output = e.outputBuffer.getChannelData(0);
        for (var i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
    };
    oscillator = whiteNoise; // on écrase pour test.


    //oscillator.start();
    oscillator.type = 'sine';
    oscillator.paused = true; // paramètre personnalisé qu'on crée à la volée.

    // Définition du gain + sortie de ligne.
    var gainNode = contexteAudio.createGain();

    gainNode.gain.value = 0.1;
    gainNode.connect(contexteAudio.destination);

    // Définition du filtre + sortie de ligne
    var biquadFilter = contexteAudio.createBiquadFilter();

    biquadFilter.connect(gainNode);
    biquadFilter.type = "bandpass";
    biquadFilter.frequency.value = 440;
    biquadFilter.Q.value = 20;


    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = 200;
        $scope.assessment_data.volume = 20;
        $scope.assessment_data.cons = 0;
        $scope.assessment_data.gene = 0;

        gainNode.gain.value = 0.5;
        //oscillator.frequency.value = 200;
    };

    $scope.initValues();

    $scope.freqslider = {
        value: 200,
        options: {
            floor: 200,
            ceil: 20000,
            logScale: true,
            showSelectionBar: true,
            selectionBarGradient: {
                from: 'white',
                to: '#FC0'
            },
            onChange: function () {
                $scope.assessment_data.frequence = $scope.freqslider.value;
                biquadFilter.frequency.value = $scope.assessment_data.frequence;
            }
        }
    };

    $scope.bandeslider = {
        value: 10,
        options: {
            floor: 1,
            ceil: 2000,
            logScale: true,
            showSelectionBar: true,
            onChange: function () {
                biquadFilter.Q.value = $scope.bandeslider.value;
            }
        }
    };

    /*$scope.bandeslider = {
        value: 10,
        options: {
            floor: 10,
            ceil: 2000,
            onChange: function () {
                biquadFilter.Q.value = $scope.bandeslider.value;
            }

        }
    };*/

    $scope.volslider = {
        value: 5,
        options: {
            floor: 0,
            ceil: 20,
            showTicks: true,
            showTicksValues: 1,
            onChange: function () {
                gainNode.gain.value = $scope.volslider.value / 20;
                console.log(gainNode.gain.value);
            }
        }
    };

    $scope.conslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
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

    $scope.playPause = function () {
        if (oscillator.paused) {
            oscillator.connect(biquadFilter);
            oscillator.paused = false;
        }
        else {
            oscillator.paused = true;
            oscillator.disconnect();
        }
    };

    $scope.nextPage = function () {
        ExtendedFormService.push_data($scope.assessment_data);
        $state.transitionTo('assessment.Step2');
    };

    $scope.validation = function () {
        ExtendedFormService.push_data($scope.assessment_data);
        $scope.submitForm();
        $state.transitionTo('SoundPage');
    };

    $rootScope.$on('$stateChangeStart', // Quelle que soit la méthode de sortie de cet écran, on coupe l'oscillo.
        function () {
            oscillator.stop(); // Le stop est définitif.
        });

});

mainApp.controller('SoundController', function ($rootScope, $scope, DataService) {

    // La première ligne va chercher l'ID du patient, donc requiert d'être connecté et d'avoir un fichier à son ID
    // La deuxième va chercher le fichier par défaut

    //$scope.audioFile = 'static/audio/User' + DataService.getUser().patient.id.toString() + '.mp3';
    $scope.audioFile = 'static/audio/User' + '1' + '.mp3';

    $scope.slider = {
        value: 50,
        options: {
            floor: 0,
            ceil: 100,
            onChange: function () {
                document.getElementById('player').volume = $scope.slider.value / 100;
            }
        }
    };
    document.getElementById('player').volume = 0.5;
});
