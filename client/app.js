var mainApp = angular.module('mainApp', ['ui.router']);

mainApp.factory('DataG', function ($http) {
    var user_email = '';
    var Service = {};

    Service.unregisteredConnexion = function () {
        var json = 'http://ipv4.myexternalip.com/json';
        $http.get(json).then(function (result) {
            console.log(result.data.ip)
        }, function (e) {
            alert("error");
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
            templateUrl: prefixURL + 'home.html'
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