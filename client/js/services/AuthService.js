/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('RegisterService', function ($http) {
    var Service = {};

    Service.register = function (email, password) {
        $http({
            method: 'POST',
            url: '/data-api/users/create/',
            data: {'username': email, 'password': password},
            contentType: 'application/json'
        }).then(function (response) {
            console.log(response);
        }, function (response) {
            console.log(response);
        });
    };

    return Service;
});
mainApp.factory('AuthService', function ($http) {
    var Service = {};


    Service.login = function (email, password) {
        var auth_header = 'Basic ' + btoa(email + ':' + password);
        $http({
            method: 'POST',
            url: '/auth/',
            headers: {'Authorization': auth_header}
        }).then(function (response) {
            console.log(response);
        }, function (response) {
            console.log(response);
        });
    };

    Service.logout = function () {
        $http({
            method: 'DELETE',
            url: '/auth/'
        });
    };

    return Service;
});