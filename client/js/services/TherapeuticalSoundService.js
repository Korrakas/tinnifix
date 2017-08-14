/**
 * Created by liliandelaveau on 19/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('TherapeuticalSoundService', function ($http, $q) {
    var Service = {};

    Service.getSoundLocation = function(){
        return $http({
            method: 'GET',
            url: '/sound-api/gen/',
            contentType: 'application/json'
        }).then(function (response) {
            console.log(response);
            return response.data.filename;
        }, function(response){
            console.log("Erreur");
            console.log(response);
            return $q.reject();
        });
    };
    return Service;

});