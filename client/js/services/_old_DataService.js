/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('_old_DataService', function ($http) {
    var Service = {};
    var user = {};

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


    Service.enregistreAssessment = function (assessment_data) {
        console.log("Service envoi");
        console.log(assessment_data);
        user.assessment = assessment_data;
        postAPIAssessment();

    };

    return Service;

});