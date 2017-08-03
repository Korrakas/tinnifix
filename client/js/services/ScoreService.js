/**
 * Created by liliandelaveau on 28/06/2017.
 */
/*jshint strict:false, devel:true */

var mainApp = angular.module('mainApp');

mainApp.factory('ScoreService', function ($http, $cookies, $q) {
    var Service = {};
    var scores = {};
    var last_score;
    var objectives = {};
    var last_objective;

    Service.sendPendingData = function () {
        var to_send_score = $cookies.get('delayedScore');
        var to_send_objective = $cookies.get('delayedObjective');
        if (to_send_score) {
            Service.sendScore(to_send_score).then(function () {
                $cookies.remove('delayedScore');
            });
        }
        if (to_send_objective) {
            Service.sendObjective(to_send_objective).then(function () {
                $cookies.remove('delayedObjective');
            });
        }
    };

    Service.sendScore = function (score) {
        return $http({
            method: 'POST',
            url: '/data-api/score/',
            data: {'score': score},
            contentType: 'application/json'
        }).then(function (response) {
            console.log('Score envoyé au serveur avec succès.');
        }, function (response) {
            console.log("Erreur lors de l'envoi du score.");
            console.log(response);
            return $q.reject();
        });
    };

    Service.loadScores = function () {
        return $http({
            method: 'GET',
            url: '/data-api/score/'
        }).then(function (response) {
            console.log('Scores récupérés avec succès du serveur.');
            console.log(response);
            scores = response.data;
            last_score = response.data[0].score;
        }, function (response) {
            switch(response.status) {
                case 401:
                    console.log('Erreur lors du reload des données utlisateurs.');
                    break;
                default:
                    console.log("Erreur lors de la récupération des scores sur le serveur.");
                    console.log(response);
            }
            return $q.reject();
        });
    };

    Service.getLocalScores = function () {
        return scores;
    };

    Service.getLocalLastScore = function () {
        return last_score;
    };

    Service.delayScore = function (score) {
        $cookies.put('delayedScore', score);
    };

    Service.sendObjective = function (objective) {
        return $http({
            method: 'POST',
            url: '/data-api/objective/',
            data: {'objective': objective},
            contentType: 'application/json'
        }).then(function (response) {
            console.log('Objectif envoyé au serveur avec succès.');
        }, function (response) {
            console.log("Erreur lors de l'envoi de l'objectif.");
            console.log(response);
        });
    };

    Service.loadObjectives = function () {
        return $http({
            method: 'GET',
            url: '/data-api/objective/'
        }).then(function (response) {
            console.log('Objectifs récupérés avec succès du serveur.');
            console.log(response);
            objectives = response.data;
            last_objective = response.data[0].objective;
        }, function (response) {
            console.log("Erreur lors de la récupération des objectifs sur le serveur.");
            console.log(response);
        });
    };

    Service.getLocalObjectives = function () {
        return objectives;
    };

    Service.getLocalLastObjective = function () {
        return last_objective;
    };

    Service.delayObjective = function (objective) {
        $cookies.put('delayedObjective', objective);
    };

    return Service;

});