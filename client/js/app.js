var mainApp = angular.module('mainApp', ['ui.router']);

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
        })
        .state('assessment', {
            url: '/assessment',
            templateUrl: prefixURL + 'assessment.html',
            controller: 'assessmentController'
        });
});