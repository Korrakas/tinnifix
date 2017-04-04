var mainApp = angular.module('mainApp', ['ui.router']);

mainApp.config(function ($stateProvider, $urlRouterProvider, $locationProvider) {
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
        })
        .state('assessment.tinnitus', {
            url: '/test',
            templateUrl: prefixURL + 'assessment.tinnitus.html',
            controller: 'tinnitusAssessmentController'
        })
        .state('assessment.2', {
            url:'/2',
            templateUrl: prefixURL + 'assessment.2.html'//,
            //controller:
        });
    $locationProvider.html5Mode(true);
});
