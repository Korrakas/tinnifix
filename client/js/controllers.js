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

mainApp.controller('assessmentController', function ($scope, DataService) {
   $scope.submitForm = function () {
       DataService.enregistreAssessment($scope.assessment_data);
   }
});