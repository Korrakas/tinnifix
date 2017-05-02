/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('ExtendedFormService', function () {
    "use strict";
    var Service = {};
    var local_data = {};

    Service.push_data = function (data) {
        for (var key in data) {
            local_data[key] = data[key];
        }
        console.log(local_data);
    };

    Service.get_data = function () {
        return local_data;
    };

    return Service;
});
