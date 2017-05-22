/**
 * Created by liliandelaveau on 19/05/2017.
 */

var mainApp = angular.module('mainApp');


mainApp.factory('RegisterService', function ($http, AuthService, $state, TinnitusEvaluationService) {
    var Service = {};

    Service.register = function (reg_data) {
        $http({
            method: 'POST',
            url: '/data-api/register/',
            data: reg_data,
            contentType: 'application/json'
        }).then(function (response) {
            AuthService.login(reg_data.username, reg_data.password);
            soundData = {id: response.data.id, frequence: TinnitusEvaluationService.revealFrequency()};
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