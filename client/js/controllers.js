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
        $state.go('home'); // Pour l'instant.
    };

    $state.go('assessment.Step1');

    $scope.showOther = false;

});

mainApp.controller('StepsAssessmentController', function ($scope, $state, ExtendedFormService, $rootScope) {
    var contexteAudio = new (window.AudioContext || window.webkitAudioContext)();

    // Définition de l'oscillateur
    var oscillator = contexteAudio.createOscillator();

    oscillator.start();
    oscillator.type = 'sine';
    oscillator.paused = true; // paramètre personnalisé qu'on crée à la volée.

    // Définition du gain + sortie de ligne.
    var gainNode = contexteAudio.createGain();

    gainNode.gain.value = 0.1;
    gainNode.connect(contexteAudio.destination);

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = 200;
        $scope.assessment_data.volume = 20;
        $scope.assessment_data.cons = 0;
        $scope.assessment_data.gene = 0;
    }

    $scope.initValues();

    $scope.changeFreq = function () {
        var min = 200;
        var max = 20000;
        var minv = Math.log(200);
        var maxv = Math.log(20000);
        var scale = (maxv - minv) / (max - min);
        var res = Math.exp(minv + scale * ($scope.assessment_data.frequence - min));
        oscillator.frequency.value = $scope.assessment_data.frequence;
    };

    $scope.logFreq = function () {
        return Math.round(Math.exp(Math.log(200) + ((Math.log(20000) - Math.log(200)) / (20000 - 200)) * ($scope.assessment_data.frequence - 200)));
    }

    $scope.changeVolume = function () {
        gainNode.gain.value = $scope.assessment_data.volume / 10;
    }

    $scope.playPause = function () {
        if (oscillator.paused) {
            oscillator.connect(gainNode);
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
    var audio = new Audio('static/audio/User' + DataService.getUser().patient.id.toString() + '.mp3');
    $scope.audioFile = 'static/audio/User' + DataService.getUser().patient.id.toString() + '.mp3';

    $scope.playAudio = function () {
        audio.play();
    };

    $rootScope.$on('$stateChangeStart', function () {
        audio.stop();
    });
});
