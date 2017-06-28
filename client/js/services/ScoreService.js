/**
 * Created by liliandelaveau on 28/06/2017.
 */
/*jshint strict:false, devel:true */

var mainApp = angular.module('mainApp');

mainApp.factory('ScoreService', function ($http) { // TODO OOOOOO !!!!!
    var Service = {};
    var scores = {};

    Service.sendScore = function(){
        return $http({
            method: 'POST',
            url: '/data-api/scores/',
            data: {'score':45},
            contentType: 'application/json'
        }).then(function (response) {
            console.log('Score envoyé au serveur avec succès.');
        }, function(response){
            console.log("Erreur lors de l'envoi du score.");
            console.log(response);
        });
    };

    Service.reloadScores = function () {
        return $http({
            method: 'GET',
            url: '/data-api/scores/'
        }).then(function (response) {
            console.log('Scores récupérés avec succès du serveur.');
            console.log(response);
            scores = response.data;
        }, function(response){
            console.log("Erreur lors de la récupération des scores sur le serveur.");
            console.log(response);
        });
    };

    Service.getLocalScores = function () {
        return scores;
    };

    return Service;

});