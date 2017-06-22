var mainApp = angular.module('mainApp', ['ui.router', 'unsavedChanges', 'rzModule']);

mainApp.config(function ($stateProvider, $urlRouterProvider) {
    var STATIC_URL = '/static/';
    var VIEWS_FOLDER = 'views/';
    var prefixURL = STATIC_URL + VIEWS_FOLDER;
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('home', {
            url: '/',
            templateUrl: prefixURL + 'home.html',
            controller: 'HomeController'
        })
        /*.state('assessment', {
            url: '/diag',
            templateUrl: prefixURL + 'assessment.html',
            controller: 'DiagController'
        })
        .state('assessment.step11', {
            url: '/diag11',
            templateUrl: prefixURL + 'assessment1.step1.html',
            controller: 'DiagController'
        })
        .state('assessment.step12', {
            url: '/diag12',
            templateUrl: prefixURL + 'assessment1.step2.html',
            controller: 'DiagController'
        })
        .state('assessment.step21', {
            url: '/diag21',
            templateUrl: prefixURL + 'assessment2.step1.html',
            controller: 'DiagController'
        })
        .state('assessment.step22', {
            url: '/diag22',
            templateUrl: prefixURL + 'assessment2.step2.html',
            controller: 'DiagController'
        })*/
        ;
});

