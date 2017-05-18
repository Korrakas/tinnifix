/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('RegisterService', function ($http, AuthService, $state, ExtendedFormService) {
    var Service = {};

    Service.register = function (reg_data) {
        $http({
            method: 'POST',
            url: '/data-api/register/',
            data: reg_data,
            contentType: 'application/json'
        }).then(function (response) {
            AuthService.login(reg_data.username, reg_data.password);
            soundData = {id: response.data.id, frequence: ExtendedFormService.get_data().frequence};
            $http({
                method: 'POST',
                url: '/sound-api/gen/',
                data: soundData,
                contentType: 'application/json'
            }).then(function (result) {
                console.log('gene OK');
            }, function (e) {
                console.log('gene NKO');
            });
            $state.go('payment');
        }, function (response) {
            console.log(response);
            window.alert(response.data.username);
        });
    };

    Service.update = function (modified_data) {
        console.log(modified_data);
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
        return $http({
            method: 'GET',
            url: '/data-api/users/'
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