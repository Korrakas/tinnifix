/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');


mainApp.factory('_old_AuthService', function ($http, $state, TinnitusEvaluationService) {
    var Service = {};
    var isAuth = false;
    var user = {};

    Service.login = function (email, password) {
        var auth_header = 'Basic ' + btoa(email + ':' + password);
        $http({
            method: 'POST',
            url: '/auth/',
            headers: {'Authorization': auth_header}
        }).then(function (response) {
            isAuth = true;
            user = response.data;

            if (TinnitusEvaluationService.isOngoingEval()) { // Check if an Eval was waiting approval
                TinnitusEvaluationService.sendTinnitusEval(); // launch it if it's the case.
            }

            TinnitusEvaluationService.getLatestEval(); // On force l'acquisition de la dernière évaluation.

            $state.go('dashboard');
            console.log(response);
        }, function (response) {
            console.log(response);
            if (response.data.detail == "Invalid username/password") {
                console.log('Wrong username/password');
            }
        });
    };

    Service.logout = function () {
        $http({
            method: 'DELETE',
            url: '/auth/'
        }).then(function (response) {
            isAuth = false;
        });
        $state.go('home');
    };

    Service.isAuthenticated = function () {
        return isAuth;
    };

    Service.getUser = function () {
        return user;
    };

    Service.pay = function () {
        $http({
            method: 'POST',
            url: '/data-api/users/pay/',
            data: ''
        }).then(function (response) {
            console.log("Hello from payservice");
            console.log(response.data);
        }, function (response) {
            console.log(response);
        });
    };

    return Service;
});