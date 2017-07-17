/*jshint strict:false, devel:true */

mainApp.controller('DashboardController', function ($scope, $http, AccountService, SoundGeneratorService, ScoreService, $state, $sce, TinnitusEvaluationService) {
    AccountService.mustBeConnected();

    $scope.my_score = $scope.my_objective = '<img src="static/images/ring.svg" width="45px" />';
    $scope.my_score_two = $scope.my_objective_two = '<img src="static/images/ring_purple.svg" width="45px" />';

    $scope.data = TinnitusEvaluationService.getLatestEval();
    $scope.histFreq = $.map($scope.data, function(value, index) {
        return value.frequence;
    });
    $scope.histFreq.reverse();
    console.log('DATA : ');
    console.log($scope.data);

    $scope.initGauge = function (score) {
        $scope.g = new JustGage({
        id: "gauge",
        value: score,
        min: 0,
        max: 100,
        startAnimationTime: 2000,
        startAnimationType: ">",
        pointer: true,
        pointerOptions: {
            toplength: -15,
            bottomlength: 10,
            bottomwidth: 12,
            color: '#8e8e93',
            stroke: '#ffffff',
            stroke_width: 3,
            stroke_linecap: 'round'
        },
        customSectors: [
            {color : "#C21100",
            lo : 0,
            hi : 22
          },{
            color : "#CA8000",
            lo : 22,
            hi : 42
          },{
            color : "#CEBA00",
            lo : 42,
            hi : 62
          },{
              color : "#ACD200",
            lo : 62,
            hi : 82
          },{
              color : "#75D500",
            lo : 82,
            hi : 100
          }]
      });
    }


    AccountService.loadUser().then(function () {
            $scope.user = AccountService.getLocalUser();
        }
    );

    $scope.convertDate = function (date) {
        var shortTimestamp = date.substring(0, 10);
        var shortHour = date.substring(11, 16);
        var dateParts = shortTimestamp.split("-");
        var months = {'01': 'Janvier', '02': 'Février', '03': 'Mars', '04': 'Avril',
             '06': 'Juin', '07': 'Juillet', 08: 'Aout',
            '09': 'Septembre', '10': 'Octobre', '11': 'Novembre', '12': 'Décembre'};
        var fdate = dateParts[2] + '/' + dateParts[1] + '/' + dateParts[0];
        return fdate;
    }

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
        $scope.score = ScoreService.getLocalLastScore();
        $scope.last_date = $scope.convertDate($scope.scores[0].created_at);
        $scope.labels = $.map($scope.scores, function(value, index) {
            return $scope.convertDate(value.created_at);
        });
        $scope.data = $.map($scope.scores, function(value, index) {
            return value.score;
        });
        $scope.labels.reverse();
        $scope.data.reverse();
        $scope.initGauge($scope.score);
    });

    ScoreService.loadObjectives().then(function () {
        $scope.objectives = ScoreService.getLocalObjectives();
        $scope.my_objective = ScoreService.getLocalLastObjective();
        $scope.obj = ScoreService.getLocalLastObjective();
    });

    $scope.endTime = 1451628000000;

    $scope.colors = ['#5f2262', '#ff6384', '#ff8e72'];
});

moment.locale('fr', {
    months : 'janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre'.split('_'),
    monthsShort : 'janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.'.split('_'),
    monthsParseExact : true,
    weekdays : 'dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi'.split('_'),
    weekdaysShort : 'dim._lun._mar._mer._jeu._ven._sam.'.split('_'),
    weekdaysMin : 'Di_Lu_Ma_Me_Je_Ve_Sa'.split('_'),
    weekdaysParseExact : true,
    longDateFormat : {
        LT : 'HH:mm',
        LTS : 'HH:mm:ss',
        L : 'DD/MM/YYYY',
        LL : 'D MMMM YYYY',
        LLL : 'D MMMM YYYY HH:mm',
        LLLL : 'dddd D MMMM YYYY HH:mm'
    },
    calendar : {
        sameDay : '[Aujourd’hui à] LT',
        nextDay : '[Demain à] LT',
        nextWeek : 'dddd [à] LT',
        lastDay : '[Hier à] LT',
        lastWeek : 'dddd [dernier à] LT',
        sameElse : 'L'
    },
    relativeTime : {
        future : 'dans %s',
        past : 'il y a %s',
        s : 'quelques secondes',
        m : 'une minute',
        mm : '%d minutes',
        h : 'une heure',
        hh : '%d heures',
        d : 'un jour',
        dd : '%d jours',
        M : 'un mois',
        MM : '%d mois',
        y : 'un an',
        yy : '%d ans'
    },
    dayOfMonthOrdinalParse : /\d{1,2}(er|e)/,
    ordinal : function (number) {
        return number + (number === 1 ? 'er' : 'e');
    },
    meridiemParse : /PD|MD/,
    isPM : function (input) {
        return input.charAt(0) === 'M';
    },
    // In case the meridiem units are not separated around 12, then implement
    // this function (look at locale/id.js for an example).
    // meridiemHour : function (hour, meridiem) {
    //     return /* 0-23 hour, given meridiem token and hour 1-12 */ ;
    // },
    meridiem : function (hours, minutes, isLower) {
        return hours < 12 ? 'PD' : 'MD';
    },
    week : {
        dow : 1, // Monday is the first day of the week.
        doy : 4  // The week that contains Jan 4th is the first week of the year.
    }
});