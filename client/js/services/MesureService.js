var mainApp = angular.module('mainApp');

mainApp.factory('MesureService', function ($http, $cookies, $q) {
    var Service = {};
    var mesures = {};
    var last_mesure = {};


    Service.sendPendingData = function () {
        var to_send_mesure = $cookies.get('delayedMesure');
        if (to_send_mesure) {
            Service.sendMesure(to_send_mesure).then(function () {
                $cookies.remove('delayedMesure');
            });
        }

    };


    Service.sendMesure = function (mesure) {
        console.log(mesure);
        return $http({
            method: 'POST',
            url: '/data-api/mesure/',
            data: mesure,
            contentType: 'application/json'
        }).then(function (response) {
            console.log('Mesure envoyée au serveur avec succès.');
        }, function (response) {
            console.log("Erreur lors de l'envoi d'une mesure.");
            console.log(response);
        });
    };

    Service.loadMesures = function () {
        return $http({
            method: 'GET',
            url: '/data-api/mesure/'
        }).then(function (response) {
            console.log('Mesures récupérées avec succès du serveur.');
            console.log(response);
            mesures = response.data;
            last_mesure = response.data[0];
            console.log('last_mesure freq : ');
            console.log(last_mesure);
        }, function (response) {
            console.log("Erreur lors de la récupération des mesures sur le serveur.");
            console.log(response);
        });
    };

    Service.getLocalMesures = function () {
        return mesures;
    };

    Service.getLocalLastMesure = function () {
        console.log("last_mesure : " + last_mesure);
        return last_mesure;
    };

    Service.delayMesure = function (mesure) {
        $cookies.put('delayedMesure', mesure);
    };

    return Service;

});