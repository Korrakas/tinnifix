var mainApp = angular.module('mainApp', ['ui.router']);

mainApp.factory('DataService', function ($http) {
    var user_email = '';
    var Service = {};

    Service.firstConnexion = function () {
        var json_ip = 'http://ipv4.myexternalip.com/json';
        $http.get(json_ip).then(function (result) {
            ip = result.data.ip;
            $http({
                method: 'POST',
                url: '/data-api/connexion/',
                data: {'ip': ip},
                contentType: 'application/json'
            }).then(function(result){
                console.log(result.data);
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
        .state('ecoute', {
            url: '/ecoute',
            templateUrl: prefixURL + 'ecoute.html',
            controller: 'ecouteController'
        })
        .state('identification', {
            url: '/identification',
            templateUrl: prefixURL + 'identification.html',
            controller: 'identificationController'
        });
});

mainApp.controller('testController', function ($scope, $http, DataService) {
    DataService.firstConnexion();
});