var mainApp = angular.module('mainApp', ['ui.router', 'rzModule', 'fui', 'ui.toggle', 'ngResource', 'unsavedChanges']);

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
        .state('dashboard', {
            url: '/dashboard',
            templateUrl: prefixURL + 'dashboard.html',
            controller: 'boardController'
        })
        .state('error', {
            url: '/error',
            templateUrl: prefixURL + 'notfound.html',
            controller: 'errorController'
        })
        .state('payment', {
            url: '/payment',
            templateUrl: prefixURL + 'payment.html',
            controller: 'paymentController'
        })
        .state('infoPayment', {
            url: '/tmp',
            templateUrl: prefixURL + 'infoPayment.html',
            controller: 'paymentController'
        })
        .state('subscribe', {
            url: '/subscribe',
            templateUrl: prefixURL + 'subscribe.html',
            controller: 'paymentController'
        })
        .state('identification', {
            url: '/identification',
            templateUrl: prefixURL + 'identification.html',
            controller: 'identificationController'
        })
        .state('register', {
            url: '/register',
            templateUrl: prefixURL + 'registering.html',
            controller: 'registerController'
        })
        .state('settings', {
            url: '/settings',
            templateUrl: prefixURL + 'settings.html',
            controller: 'settingsController'
        })
        .state('settings.Personnal', {
            templateUrl: prefixURL + 'settings.Personnal.html',
            //controller: 'settingsController'
        })
        .state('settings.Account', {
            templateUrl: prefixURL + 'settings.Account.html',
            //controller: 'settingsController'
        })
        .state('settings.Assessment', {
            templateUrl: prefixURL + 'settings.Assessment.html',
            //controller: 'settingsController'
        })
        .state('settings.Edit', {
            templateUrl: prefixURL + 'settings.Edit.html',
            //controller: 'settingsController'
        })
        .state('settings.Validate', {
            templateUrl: prefixURL + 'settings.Validate.html',
            //controller: 'settingsController'
        })
        .state('about', {
            url: '/about',
            templateUrl: prefixURL + 'about.html',
            controller: 'aboutController'
        })
        .state('assessment', {
            url: '/assessment',
            templateUrl: prefixURL + 'assessment.html',
            controller: 'StepsAssessmentController'
        })
        .state('assessment.Step1', {
            url: '/step1',
            templateUrl: prefixURL + 'assessment.Step1.html',
            //controller: 'StepsAssessmentController'
        })
        .state('assessment.Step2', {
            url: '/step2',
            templateUrl: prefixURL + 'assessment.Step2.html',
            //controller: 'StepsAssessmentController'
        })
        .state('assessment.Step3', {
            url: '/step3',
            templateUrl: prefixURL + 'assessment.Step3.html',
            //controller: 'StepsAssessmentController'
        })
        .state('assessment.Step4', {
            url: '/step4',
            templateUrl: prefixURL + 'assessment.Step4.html',
            //controller: 'StepsAssessmentController'
        })
        .state('SoundPage', {
            url:'/sound',
            templateUrl: prefixURL + 'SoundPage.html',
            controller: 'SoundController'
        })
        .state('SoundPage.DefaultState', {
            templateUrl: prefixURL + 'games/DefaultState.html',
            //controller: 'SoundController'
        })
        .state('SoundPage.Snake', {
            templateUrl: prefixURL + 'games/Snake.html',
            //controller: 'SoundController'
        })
        .state('SoundPage.Tetris', {
            templateUrl: prefixURL + 'games/Tetris.html',
            //controller: 'SoundController'
        })
        .state('AuthTest', {
            url:'/auth-test',
            templateUrl:prefixURL + 'auth_test.html',
            controller: 'AuthTestController'
        });
});

