/**
 * Created by liliandelaveau on 14/03/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.controller('HomeController', function ($scope, $http, DataService, $state) {
    DataService.checkConnexion();

    $scope.goToAssessment = function () {
        if (DataService.isIdentified()) {
            $state.go('assessment.Step1');
        }
        else
            $state.go('identification');
    }
});

mainApp.controller('boardController', function ($scope, $http, DataService, $state) {
    //$scope.user_email = DataService.getUser().patient.email;
    $scope.day = moment();
});

mainApp.directive("calendar", function() {
    return {
        restrict: "E",
        templateUrl: "static/views/calendar.html",
        scope: {
            selected: "="
        },
        link: function(scope) {
            scope.selected = _removeTime(scope.selected || moment());
            scope.month = scope.selected.clone();

            var start = scope.selected.clone();
            start.date(1);
            _removeTime(start.day(0));

            _buildMonth(scope, start, scope.month);

            scope.select = function(day) {
                scope.selected = day.date;
            };

            scope.next = function() {
                var next = scope.month.clone();
                _removeTime(next.month(next.month()+1)).date(1);
                scope.month.month(scope.month.month()+1);
                _buildMonth(scope, next, scope.month);
            };

            scope.previous = function() {
                var previous = scope.month.clone();
                _removeTime(previous.month(previous.month()-1).date(1));
                scope.month.month(scope.month.month()-1);
                _buildMonth(scope, previous, scope.month);
            };
        }
    };

    function _removeTime(date) {
        return date.day(0).hour(0).minute(0).second(0).millisecond(0);
    }

    function _buildMonth(scope, start, month) {
        scope.weeks = [];
        var done = false, date = start.clone(), monthIndex = date.month(), count = 0;
        while (!done) {
            scope.weeks.push({ days: _buildWeek(date.clone(), month) });
            date.add(1, "w");
            done = count++ > 2 && monthIndex !== date.month();
            monthIndex = date.month();
        }
    }

    function _buildWeek(date, month) {
        var days = [];
        for (var i = 0; i < 7; i++) {
            days.push({
                name: date.format("dd").substring(0, 1),
                number: date.date(),
                isCurrentMonth: date.month() === month.month(),
                isToday: date.isSame(new Date(), "day"),
                date: date
            });
            date = date.clone();
            date.add(1, "d");
        }
        return days;
    }
});

mainApp.controller('settingsController', function ($scope, DataService, $state) {
    if (!DataService.isIdentified()) {
        return $state.go('error');
    }
    $scope.dump = DataService.getUser();
});

mainApp.controller('errorController', function () {

});

mainApp.controller('aboutController', function () {

});

mainApp.controller('NavbarController', function ($scope, DataService) {
    $scope.items = [
        {'name': 'home', "needAuthentication": false, 'display': 'Accueil'},
        {'name': 'dashboard', "needAuthentication": true, 'display': 'Dashboard'},
        {'name': 'SoundPage.DefaultState', "needAuthentication": true, 'display': 'Ecoute'},
        //{'name': 'about', "needAuthentication": false, 'display' : 'A propos'},
        {'name': 'identification', "needAuthentication": false, 'display': 'Se connecter'},
        //{'name': 'settings', "needAuthentication": true, 'display' : 'Réglages'},
        //{'name': 'logout', "needAuthentication": true, 'display' : 'Se déconnecter'},
        {'name': 'register', "needAuthentication": false, 'display': "S'enregistrer"}
    ];

    $scope.condition = function (item) {
        if ((item.name == 'identification' && DataService.isIdentified()) || (item.name == 'register' && DataService.isIdentified()))
            return false;
        else
            return item.needAuthentication == false || (item.needAuthentication == true && DataService.isIdentified());
    }

    $scope.isConnected = function () {
        return DataService.isIdentified();
    }
});

mainApp.controller('registerController', function ($scope) {

});

mainApp.controller('identificationController', function ($scope, $http, $state, DataService) {

    if (DataService.isIdentified()) {
        window.alert('Vous êtes déjà identifié, ' + DataService.getUser().patient.email);
        $state.go('home');
    }

    $scope.submitForm = function () {
        DataService.connectePatient($scope.patient);
        $state.go('assessment.Step1');
    }
});

mainApp.controller('StepsAssessmentController', function ($scope, $state, DataService, ExtendedFormService, $rootScope, SoundGeneratorService, $http) {

    if (!DataService.isIdentified()) {
        return $state.go('error');
    }

    $scope.submitForm = function () {
        assessment_data = ExtendedFormService.get_data();
        DataService.enregistreAssessment(assessment_data);
    };

    $scope.showOther = false;
    $scope.showBand = false;

    $scope.initValues = function () {
        $scope.assessment_data = {};
        $scope.assessment_data.frequence = 200;
        $scope.assessment_data.evalVol = 5;
        $scope.assessment_data.evalImpact = 5;
        $scope.assessment_data.volume = 20;
        $scope.assessment_data.cons = 0;
        $scope.assessment_data.gene = 0;
        $scope.currentAssessmentPage = 1;
        $scope.classPrev = "previous disabled";
        $scope.nextbutton = "Suivante";
    };

    $scope.initValues();

    // Gestion du son
    SoundGeneratorService.initChaineAudio(gain_defaut = 0.25);
    SoundGeneratorService.utiliseOscillateurSource(); // Par défaut, si l'utilisateur n'a pas fait son choix !
    $scope.toggleSource = function (v) {
        SoundGeneratorService.stopItAll();
        if (v === 0) {
            SoundGeneratorService.utiliseOscillateurSource();
        }
        else {
            SoundGeneratorService.utiliseBandeSource();
        }
    };


    $scope.freqslider = {
        value: 1000,
        options: {
            floor: 1000,
            ceil: 18000,
            logScale: true,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.frequence = $scope.freqslider.value;
                SoundGeneratorService.setCentralFrequency($scope.assessment_data.frequence);
            }
        }
    };

    $scope.bandeslider = {
        value: 1,
        options: {
            floor: 1,
            ceil: 2000,
            showSelectionBar: true,
            translate: function (value) {
                if (value == 1)
                    return 'Très bruité';
                else if (value == 2000)
                    return 'Peu bruité';
                else
                    return ' ';
            },
            onChange: function () {
                SoundGeneratorService.setQBand($scope.bandeslider.value);
                SoundGeneratorService.setGain($scope.volslider.value / 20);
            }
        }
    };

    $scope.volslider = {
        value: 5,
        options: {
            floor: 0,
            ceil: 20,
            showTicks: true,
            showTicksValues: 1,
            onChange: function () {
                SoundGeneratorService.setGain($scope.volslider.value / 20);
            }
        }
    };

    $scope.conslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.cons = $scope.conslider.value;
            }
        }
    };

    $scope.geneslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 100,
            step: 5,
            showSelectionBar: true,
            onChange: function () {
                $scope.assessment_data.gene = $scope.geneslider.value;
            }
        }
    };

    $scope.evalvolslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            showTicks: true,
            onChange: function () {
                $scope.assessment_data.evalVol = $scope.evalvolslider.value;
            }
        }
    };

    $scope.evalimpactslider = {
        value: 0,
        options: {
            floor: 0,
            ceil: 10,
            showTicks: true,
            onChange: function () {
                $scope.assessment_data.evalImpact = $scope.evalimpactslider.value;
            }
        }
    };

    $scope.playPause = SoundGeneratorService.playPause;

    $scope.nextPage = function () {
        ExtendedFormService.push_data($scope.assessment_data);
        if ($state.current.name == 'assessment.Step1') {
            $scope.currentAssessmentPage = 2;
            $scope.classPrev = "previous";
            $state.transitionTo('assessment.Step2');
        }
        else if ($state.current.name == 'assessment.Step2') {
            local_user = DataService.getUser();
            soundData = {id: DataService.getUser().patient.id, frequence: $scope.freqslider.value};
            $http({
                method: 'POST',
                url: '/sound-api/gen/',
                data: soundData,
                contentType: 'application/json'
            }).then(function (result) {
                console.log('gene ok')
            }, function (e) {
                console.log('gene NKO');
            });
            $scope.currentAssessmentPage = 3;
            $state.transitionTo('assessment.Step3');
        }
        else if ($state.current.name == 'assessment.Step3') {
            $scope.currentAssessmentPage = 4;
            $scope.nextbutton = "Validation";
            $state.transitionTo('assessment.Step4');
        }
        else if ($state.current.name == 'assessment.Step4') {
            $scope.validation();
        }
    };

    $scope.prevPage = function () {
        if ($state.current.name == 'assessment.Step2') {
            $scope.currentAssessmentPage = 1;
            $scope.classPrev = "previous disabled";
            $state.transitionTo('assessment.Step1');
        }
        else if ($state.current.name == 'assessment.Step3') {
            $scope.currentAssessmentPage = 2;
            $state.transitionTo('assessment.Step2');
        }
        else if ($state.current.name == 'assessment.Step4') {
            $scope.currentAssessmentPage = 3;
            $scope.nextbutton = "Suivante";
            $state.transitionTo('assessment.Step3');
        }
    };

    $scope.validation = function () {
        ExtendedFormService.push_data($scope.assessment_data);
        $scope.submitForm();
        $state.transitionTo('SoundPage.DefaultState');
    };

    $rootScope.$on('$stateChangeStart', // Quelle que soit la méthode de sortie de cet écran, on coupe l'oscillo.
        function () {
            SoundGeneratorService.stopItAll();
        });

});

mainApp.controller('SoundController', function ($rootScope, $scope, DataService, $state) {

    if (!DataService.isIdentified()) {
        return $state.go('error');
    }

    // La première ligne va chercher l'ID du patient, donc requiert d'être connecté et d'avoir un fichier à son ID
    // La deuxième va chercher le fichier par défaut

    $scope.audioFile = 'static/audio/user' + DataService.getUser().patient.id.toString() + '.mp3';
    //$scope.audioFile = 'static/audio/User' + '1' + '.mp3';

    $scope.slider = {
        value: 50,
        options: {
            floor: 0,
            ceil: 100,
            onChange: function () {
                document.getElementById('player').volume = $scope.slider.value / 100;
            }
        }
    };
    document.getElementById('player').volume = 0.5;

});

mainApp.controller('AuthTestController', function ($scope, AuthService) {

    $scope.patient = {};

    $scope.getCred = function () {
        return {username: $scope.patient.email, password: $scope.patient.pwd};
    };

    $scope.submitForm = function () {
        console.log($scope.getCred());
        AuthService.auth($scope.patient.email,$scope.patient.pwd).login().$promise.
            then(function (data) {
                console.log(data);
            }).
            catch(function (data) {
                console.log(data);
            });
    };
});