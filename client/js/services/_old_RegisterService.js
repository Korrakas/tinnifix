/**
 * Created by liliandelaveau on 19/05/2017.
 */

var mainApp = angular.module('mainApp');


mainApp.factory('_old_RegisterService', function ($http, AuthService, $state, TinnitusEvaluationService) {
    var Service = {};

    Service.register = function (reg_data) {
        var promesse_register = $http({
            method: 'POST',
            url: '/data-api/register/',
            data: reg_data,
            contentType: 'application/json'
        });

        promesse_register.then(function (response) {
            AuthService.login(reg_data.username, reg_data.password);
        }, function (response) {
            console.log(response);
            window.alert(response.data.username);
        });

        return promesse_register;
    };

    Service.update = function (modified_data) {

        var promesse_update = $http({
            method: 'POST',
            url: '/data-api/users/',
            data: modified_data,
            contentType: 'application/json'
        });


        promesse_update.then(function (response) {
            console.log('Données de l\'utilisateur modifiée.');
        }, function (response) {
            console.log('Erreur en enregistrant les données de l\'utilisateur.');
            console.log(response);
        });

        return promesse_update;
    };

    Service.getData = function () {
        return $http({
            method: 'GET',
            url: '/data-api/users/'
        });
    };

    return Service;
});