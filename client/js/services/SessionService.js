var mainApp = angular.module('mainApp');

mainApp.factory('SessionService', function ($http, $cookies, $q) {
    var Service = {};
    var session = {};

    Service.createSession = function () {
        session.origin = "Web";
        console.log(session);
        return $http({
            method: 'POST',
            url: '/data-api/session/',
            data: session,
            contentType: 'application/json'
        }).then(function (response) {
            console.log('Session créée avec succès.');
        }, function (response) {
            console.log("Erreur lors de la création de la session.");
            console.log(response);
        });
    };


    return Service;

});