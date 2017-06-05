var mainApp = angular.module('mainApp', ['ui.router', 'unsavedChanges']);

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
        });;
});

