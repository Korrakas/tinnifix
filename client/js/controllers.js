/**
 * Created by liliandelaveau on 14/03/2017.
 */

var mainApp = angular.module('mainApp');


mainApp.controller('testController', function ($scope, $http, DataService) {
    DataService.checkConnexion();
    $scope.dump = DataService.getUser();
});

mainApp.controller('identificationController', function ($scope, $http, $state, DataService) {

    if (DataService.isIdentified()) {
        $state.go('home');
    }

    $scope.submitForm = function () {
        DataService.connectePatient($scope.patient);
        $state.go('home');
    }


});

mainApp.controller('assessmentController', function ($state, $scope, DataService, ExtendedFormService) {
    $scope.submitForm = function () {
        console.log("Soumission");
        assessment_data = ExtendedFormService.get_data();
        DataService.enregistreAssessment(assessment_data);
    };

    $state.go('assessment.tinnitus');

});

mainApp.controller('tinnitusAssessmentController', function ($scope, $state, ExtendedFormService) {
    var contexteAudio = new (window.AudioContext || window.webkitAudioContext)();

// create Oscillator node
    var oscillator = contexteAudio.createOscillator();
    var gainNode = contexteAudio.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(contexteAudio.destination);
    gainNode.gain.value = 0.05;
    oscillator.type = 'sine';
    oscillator.frequency.value = 440;
    //$scope.assessment_data.frequence;
    // valeur en hertz

    //oscillator.start();
    $scope.changeFreq = function () {
        oscillator.frequency.value = $scope.assessment_data.frequence;
    };

    $scope.nextPage = function () {
        ExtendedFormService.push_data($scope.assessment_data);
        $state.transitionTo('assessment.2');
    }

});