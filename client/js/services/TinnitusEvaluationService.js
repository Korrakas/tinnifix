/**
 * Created by liliandelaveau on 19/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('TinnitusEvaluationService', function ($http) {
    var Service = {};
    var local_eval_data = {};
    var ongoing_eval = false;

    Service.sendTinnitusEval = function(){
        ongoing_eval = false;
        console.log("SEnding DATA");
        $http({
            method: 'POST',
            url: '/data-api/tinnitus-eval/',
            data: local_eval_data,
            contentType: 'application/json'
        }).then(function (response) {
            console.log(response);
        }, function(response){
            console.log("Erreur");
            console.log(response);
        });
    };



    Service.pushEvalData = function (ext_data) {
        ongoing_eval = true;
        Object.assign(local_eval_data, ext_data);
    };

    Service.revealFrequency = function () {
        return local_eval_data.frequence;
    };

    Service.isOngoingEval = function () {
        return ongoing_eval;
    };

    return Service;

});