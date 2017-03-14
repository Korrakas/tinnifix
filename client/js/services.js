/**
 * Created by liliandelaveau on 14/03/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('DataService', function ($http) {
    var Service = {};
    var user = {"connexion": null, "patient":null};

    firstConnexion = function () {
        var json_ip = 'http://ipv4.myexternalip.com/json';
        $http.get(json_ip).then(function (result) {
            user.connexion = {};
            user.connexion.ip = result.data.ip;
            console.log(user);
            $http({
                method: 'POST',
                url: '/data-api/connexion/',
                data: user,
                contentType: 'application/json'
            }).then(function (result) {
                user.connexion = result.data;
            });
        }, function (e) {
            $http({
                method: 'POST',
                url: '/data-api/connexion/',
                data: {'ip': 'anonymous'},
                contentType: 'application/json'
            });
        });
    };

    Service.checkConnexion = function () {
        if (user.connexion == null) {
            firstConnexion();
        }
    };

    Service.connectePatient = function (data) {
        user.patient = {};
        user.patient.email = data.email;
    };

    Service.isIdentified = function () {
        return !(user.patient == null)
    };

    return Service;

});