var mainApp = angular.module('mainApp', ['ui.router', 'unsavedChanges', 'rzModule', 'widgetGrid', 'timer', 'ngSanitize', 'ngCookies', 'chart.js', 'ui.bootstrap']);

mainApp.config(function ($stateProvider, $urlRouterProvider) {
    var STATIC_URL = '/static/';
    var VIEWS_FOLDER = 'views/';
    var prefixURL = STATIC_URL + VIEWS_FOLDER;
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('home', {
            url: '/',
            views: {
                'content': {
                    templateUrl: prefixURL + 'home.html',
                    controller: 'HomeController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('error', {
            url: '/error',
            views: {
                'content': {
                    templateUrl: prefixURL + 'error.html',
                    controller: 'HomeController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('dashboard', {
            url: '/dashboard',
            views: {
                'content': {
                    templateUrl: prefixURL + 'dashboard.html',
                    controller: 'DashboardController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('settings', {
            url: '/settings',
            views: {
                'content': {
                    templateUrl: prefixURL + 'settings.html',
                    controller: 'AccountController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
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
            views: {
                'content': {
                    templateUrl: prefixURL + 'login.html',
                    controller: 'LogController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('register', {
            url: '/register',
            views: {
                'content': {
                    templateUrl: prefixURL + 'register.html',
                    controller: 'LogController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('assessment', {
            url: '/diag',
            views: {
                'content': {
                    templateUrl: prefixURL + 'assessment.html',
                    controller: 'AssessmentController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('assessment.eval0', {
            url: '/eval0',
            templateUrl: prefixURL + 'evaluation0.html'
        })
        .state('assessment.eval1', {
            url: '/eval1',
            templateUrl: prefixURL + 'evaluation1.html'
        })
        .state('assessment.eval2', {
            url: '/eval2',
            templateUrl: prefixURL + 'evaluation2.html'
        })
        .state('assessment.eval3', {
            url: '/eval3',
            templateUrl: prefixURL + 'evaluation3.html'
        })
        .state('evalEnd', {
            url: '/eval',
            views: {
                'content': {
                    templateUrl: prefixURL + 'evaluationEnd.html',
                    controller: 'ResultController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            },
            params: {lastfreq: null}
        })
        .state('scoring', {
            url: '/scoring',
            views: {
                'content': {
                    templateUrl: prefixURL + 'scoring.html',
                    controller: 'ScoringController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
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
            views: {
                'content': {
                    templateUrl: prefixURL + 'scoringEnd.html',
                    controller: 'ResultController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            },
            params: {score: null}
        })
        .state('credits', {
            url: '/ccu',
            views: {
                'content': {
                    templateUrl: prefixURL + 'credits.html',
                    controller: 'HomeController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('about', {
            url: '/about',
            views: {
                'content': {
                    templateUrl: prefixURL + 'about.html',
                    controller: 'HomeController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('relaxSounds', {
            url: '/relaxSounds',
            views: {
                'content': {
                    templateUrl: prefixURL + 'relaxSounds.html',
                    controller: 'RelaxSoundsController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('infoGen', {
            url: '/infoGen',
            views: {
                'content': {
                    templateUrl: prefixURL + 'infoGen.html',
                    controller: 'InfoGenController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('infoGen.info1', {
            url: '/page1',
            templateUrl: prefixURL + 'infoGen1.html'
        })
        .state('infoGen.info2', {
            url: '/page2',
            templateUrl: prefixURL + 'infoGen2.html'
        })
        .state('infoGen.info3', {
            url: '/page3',
            templateUrl: prefixURL + 'infoGen3.html'
        })
        .state('infoGen.info4', {
            url: '/page4',
            templateUrl: prefixURL + 'infoGen4.html'
        })
        .state('infoGen.info5', {
            url: '/page5',
            templateUrl: prefixURL + 'infoGen5.html'
        })
        .state('learn', {
            url: '/learn',
            views: {
                'content': {
                    templateUrl: prefixURL + 'learn.html',
                    controller: 'LearningController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('learn.learn1', {
            url: '/page1',
            templateUrl: prefixURL + 'learn1.html'
        })
        .state('learn.learn2', {
            url: '/page2',
            templateUrl: prefixURL + 'learn2.html'
        })
        .state('infoTherapy', {
            url: '/infoTherapy',
            views: {
                'content': {
                    templateUrl: prefixURL + 'infoTherapy.html',
                    controller: 'InfoTherapyController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('infoTherapy.info1', {
            url: '/infoTherapy1',
            templateUrl: prefixURL + 'infoTherapy1.html'
        })
        .state('infoTherapy.info2', {
            url: '/infoTherapy2',
            templateUrl: prefixURL + 'infoTherapy2.html'
        })
        .state('audiometrie', {
            url: '/audiometrie',
            views: {
                'content': {
                    templateUrl: prefixURL + 'audiometrie.html',
                    controller: 'AudiometrieController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('games', {
            url: '/games',
            views: {
                'content': {
                    templateUrl: prefixURL + 'games.html',
                    controller: 'GamesController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('games.game1', {
            url: '/game1',
            templateUrl: prefixURL + 'game1.html',
            controller: 'Game1Controller'
        })
        .state('games.game2', {
            url: '/game2',
            templateUrl: prefixURL + 'game2.html',
            controller: 'Game2Controller'
        })
        .state('stats', {
            url: '/stats',
            views: {
                'content': {
                    templateUrl: prefixURL + 'stats.html',
                    controller: 'DashboardController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('stats.scoring', {
            url: '/stats-score',
            templateUrl: prefixURL + 'stats.scoring.html'
        })
        .state('stats.eval', {
            url: '/stats-eval',
            templateUrl: prefixURL + 'stats.eval.html'
        })
        .state('soundpage', {
            url: '/soundpage',
            views: {
                'content': {
                    templateUrl: prefixURL + 'soundpage.html',
                    controller: 'SoundpageController'
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
        .state('comingsoon', {
            url: '/comingsoon',
            views: {
                'content': {
                    templateUrl: prefixURL + 'comingsoon.html',
                    controller: ''
                },
                'navbar': {
                    templateUrl: prefixURL + 'navbar.html',
                    controller: 'NavbarController'
                }
            }
        })
    ;
});

mainApp.run(function ($rootScope) {
    $rootScope.$on('$stateChangeSuccess', function (event, toState, toParams, fromState, fromParams) {
        document.body.scrollTop = 0;
    });
});

