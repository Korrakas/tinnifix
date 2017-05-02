/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('DataService', function ($http) {
    var Service = {};
    var user = {};

    firstConnexion = function () {
        user.connexion = {};
        var json_ip = 'https://ipv4.myexternalip.com/json';
        $http.get(json_ip).then(function (result) {
            user.connexion.ip = result.data.ip;
            postAPIConnexion();
        }, function (e) {
            user.connexion.ip = 'anonymous';
            postAPIConnexion();
        });
    };

    postAPIConnexion = function () {
        $http({
            method: 'POST',
            url: '/data-api/connexion/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.connexion = result.data;
        }, function (e) {
            user.connexion = 'error';

        });
    };

    postAPIAssessment = function () {
        $http({
            method: 'POST',
            url: '/data-api/tinnitusassessment/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.assessment = result.data;
        }, function (e) {
            user.assessment = 'error';

        });
    };

    postAPIPatient = function () {
        $http({
            method: 'POST',
            url: '/data-api/patient/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.patient = result.data;
        }, function (e) {
            user.patient = 'error';

        });
    };

    postAPIEvent = function () {
        $http({
            method: 'POST',
            url: '/data-api/event/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.event = result.data;
        }, function (e) {
            user.event = 'error';

        });
    };

    Service.checkConnexion = function () {
        if (user.connexion == null) {
            firstConnexion();
        }
    };

    Service.connectePatient = function (data) {
        user.patient = {"email": data.email};
        console.log(user);
        postAPIPatient();
    };

    Service.enregistreAssessment = function (assessment_data) {
        console.log("Service envoi");
        console.log(assessment_data);
        user.assessment = assessment_data;
        postAPIAssessment();

    };

    Service.ajouteEvent = function (event_data) {
        user.event = event_data;
        postAPIEvent();

    };

    Service.getUser = function () {
        return user;
    };


    Service.isIdentified = function () {
        return !(user.patient == null)
    };

    return Service;

});