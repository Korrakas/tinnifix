/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('RegisterService', function ($http, AuthService, $state) {
    var Service = {};

    Service.register = function (email, password) {
        $http({
            method: 'POST',
            url: '/data-api/register/',
            data: {'username': email, 'password': password},
            contentType: 'application/json'
        }).then(function (response) {
            console.log(response);
            AuthService.login(email, password);
        }, function (response) {
            console.log(response);
        });
    };

    Service.update = function (modified_data) {
        $http({
            method: 'POST',
            url: '/data-api/users/',
            data: modified_data,
            contentType: 'application/json'
        }).then(function (response) {
            console.log('modif ok');
        }, function (response) {
            console.log(response);
        });
    };

    Service.getData = function () {
        $http({
            method: 'GET',
            url: '/data-api/users/'
        }).then(function (response) {
            return response.data;
        }, function (response) {
            return response.data.errors;
        });
    };

    return Service;
});

mainApp.factory('AuthService', function ($http, $state) {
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

    return Service;
});