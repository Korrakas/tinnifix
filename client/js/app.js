var mainApp = angular.module('mainApp', ['ui.router', 'unsavedChanges', 'rzModule', 'widgetGrid', 'timer', 'ngSanitize', 'ngCookies']);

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
        .state('error', {
            url: '/error',
            templateUrl: prefixURL + 'error.html',
            controller: 'HomeController'
        })
        .state('dashboard', {
            url: '/dashboard',
            templateUrl: prefixURL + 'dashboard.html',
            controller: 'DashboardController'
        })
        .state('settings', {
            url: '/settings',
            templateUrl: prefixURL + 'settings.html',
            controller: 'AccountController'
        })
        .state('settings.sum', {
            url: '/settings',
            templateUrl: prefixURL + 'settings.sum.html'
        })
        .state('settings.edit', {
            url: '/settings',
            templateUrl: prefixURL + 'settings.edit.html'
        })
        .state('login', {
            url: '/login',
            templateUrl: prefixURL + 'login.html',
            controller: 'LogController'
        })
        .state('register', {
            url: '/register',
            templateUrl: prefixURL + 'register.html',
            controller: 'LogController'
        })
        .state('assessment', {
            url: '/diag',
            templateUrl: prefixURL + 'assessment.html',
            controller: 'AssessmentController'
        })
        .state('assessment.eval1', {
            url: '/eval1',
            templateUrl: prefixURL + 'evaluation1.html'
        })
        .state('assessment.eval2', {
            url: '/eval2',
            templateUrl: prefixURL + 'evaluation2.html'
        })
        .state('scoring', {
            url: '/scoring',
            templateUrl: prefixURL + 'scoring.html',
            controller: 'ScoringController'
        })
        .state('scoring.scoring1', {
            url: '/sc1',
            templateUrl: prefixURL + 'scoring1.html'
        })
        .state('scoring.scoring2', {
            url: '/sc2',
            templateUrl: prefixURL + 'scoring2.html'
        })
        .state('scoring.scoring3', {
            url: '/sc3',
            templateUrl: prefixURL + 'scoring3.html'
        })
        .state('scoring.scoring4', {
            url: '/sc4',
            templateUrl: prefixURL + 'scoring4.html'
        })
        .state('scoringEnd', {
            url: '/score',
            templateUrl: prefixURL + 'scoringEnd.html',
            controller: 'ResultController',
            params: {
                score: null
            }
        })
    ;
});

mainApp.run(function ($rootScope) {
    $rootScope.$on('$stateChangeSuccess', function (event, toState, toParams, fromState, fromParams) {
        document.body.scrollTop = 0;
    });
});

