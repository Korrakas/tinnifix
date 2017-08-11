/**
 * Created by liliandelaveau on 28/06/2017.
 */
/*jshint strict:false, devel:true */

var mainApp = angular.module('mainApp');


mainApp.factory('AccountService', function ($http, $q, $state, ScoreService, SessionService) {

    var Service = {};
    var isAuthBool = false;
    var user = {};

    Service.register = function (reg_data) {
        var promesse_register = $http({
            method: 'POST',
            url: '/data-api/register/',
            data: reg_data,
            contentType: 'application/json'
        });

        return promesse_register.then(function (response) {
            return Service.login(reg_data.username, reg_data.password);
        }, function (response) {
            console.log(response);
            return $q.reject();
        });

    };

    Service.update = function (modified_data) {

        var promesse_update = $http({
            method: 'POST',
            url: '/data-api/users/',
            data: modified_data,
            contentType: 'application/json'
        });


        return promesse_update.then(function (response) {
            console.log('Données de l\'utilisateur modifiée.');
        }, function (response) {
            console.log('Erreur en enregistrant les données de l\'utilisateur.');
            console.log(response);
            return $q.reject();
        });

    };

    Service.login = function (email, password) {

        var auth_header = "Basic " + btoa(email + ':' + password);

        var promesse_login = $http({
            method: 'POST',
            url: '/auth/',
            headers: {'Authorization': auth_header}
        });

        return promesse_login.then(function (response) {
            console.log('Utilisateur authentifié avec succès.');
            isAuthBool = true;
            user = response.data;
            console.log("Trouve le cookie là-dedans");
            console.log(response);
            SessionService.createSession();
            ScoreService.sendPendingData();
        }, function (response) {
            console.log('Erreur dans l\'authentification');
            console.log(response);
            return $q.reject();
        });

    };

    Service.logout = function () {
        var promesse_logout = $http({
            method: 'DELETE',
            url: '/auth/'
        });

        return promesse_logout.then(function (response) {
            console.log('Utilisateur déconnecté avec succès.');
            isAuthBool = false;
        }, function (response) {
            console.log('Une erreur est survenue durant la déconnexion.');
            console.log(response);
            return $q.reject();
        });
    };

    Service.isAuthenticated = function () {
        return isAuthBool;
    };

    Service.loadUser = function () {
        var promesse_reload = $http({
            method: 'GET',
            url: '/data-api/users/'
        });

        return promesse_reload.then(function (response) {
            console.log('Reload des données utilisateurs réussi.');
            user = response.data;
        }, function (response) {
            switch(response.status){
                case 401:
                    console.log("Utilisateur non authentifié.");
                    break;
                default:
                    console.log('Erreur lors du reload des données utlisateurs.');
                    console.log(response);
            }
            return $q.reject();
        });

    };

    Service.getLocalUser = function () {
        return user;
    };

    Service.mustBeConnected = function () {
        if (isAuthBool) {
            return 0; // User déjà connecté par ailleurs
        }
        else {
            return $http({ // On teste si on est sur une session authentifiée.
                method: 'POST',
                url: '/auth/'
            }).then(function (response) { // Si oui, on le marque comme tel et on continue.
                isAuthBool = true;
                return 0;
            }, function () { // Sinon, légitime de demander à l'utilisateur de se connecter.
                return $state.go('error');
            });
        }
    };

    return Service;

});