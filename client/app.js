var mainApp = angular.module('mainApp', ['ui.router']);

mainApp.factory('DataService', function ($http) {
    var Service = {};
    var user = {"connexion": null, "patient":null};

    firstConnexion = function () {
        var json_ip = 'http://ipv4.myexternalip.com/json';
        $http.get(json_ip).then(function (result) {
            user.connexion = {};
            user.connexion.ip = result.data.ip;
            console.log(user);
            $http({
                method: 'POST',
                url: '/data-api/connexion/',
                data: user,
                contentType: 'application/json'
            }).then(function (result) {
                user.connexion = result.data;
            });
        }, function (e) {
            $http({
                method: 'POST',
                url: '/data-api/connexion/',
                data: {'ip': 'anonymous'},
                contentType: 'application/json'
            });
        });
    };

    Service.checkConnexion = function () {
        if (user.connexion == null) {
            firstConnexion();
        }
    };

    Service.connectePatient = function (data) {
        user.patient = {};
        user.patient.email = data.email;
    };

    Service.isIdentified = function () {
        return !(user.patient == null)
    };

    return Service;

});

mainApp.config(function ($stateProvider, $urlRouterProvider) {
    var STATIC_URL = '/static/';
    var VIEWS_FOLDER = 'views/';
    var prefixURL = STATIC_URL + VIEWS_FOLDER;
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('home', {
            url: '/',
            templateUrl: prefixURL + 'home.html',
            controller: 'testController'
        })
        .state('identification', {
            url: '/identification',
            templateUrl: prefixURL + 'identification.html',
            controller: 'identificationController'
        });
});

mainApp.controller('testController', function ($scope, $http, DataService) {
    DataService.checkConnexion();
});

mainApp.controller('identificationController', function ($scope, $http, $state, DataService) {

    if(DataService.isIdentified()){
        $state.go('home');
    }

    $scope.submitForm = function () {
        DataService.connectePatient($scope.patient);
        $state.go('home');
    }


});