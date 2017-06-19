var mainApp = angular.module('mainApp', ['ui.router', 'unsavedChanges', 'rzModule']);

mainApp.config(function ($stateProvider, $urlRouterProvider) {
    var STATIC_URL = '/static/';
    var VIEWS_FOLDER = 'views/';
    var prefixURL = STATIC_URL + VIEWS_FOLDER;
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('meme', {
            url: '/',
            templateUrl: prefixURL + 'thegame.html',
        })
        .state('home', {
            url: '/home',
            templateUrl: prefixURL + 'home.html',
            controller: 'HomeController'
        })
        .state('assessment', {
            url: '/diag',
            templateUrl: prefixURL + 'assessment.html',
            controller: 'DiagController'
        })
        .state('assessment.step1', {
            url: '/diag1',
            templateUrl: prefixURL + 'assessment.step1.html',
            controller: 'DiagController'
        })
        .state('assessment.step2', {
            url: '/diag2',
            templateUrl: prefixURL + 'assessment.step2.html',
            controller: 'DiagController'
        })
        ;
});

