/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('RegisterService', function ($resource) {
    var Service = {};

    Service.register = function(data) {

    }
});
/*mainApp.factory('AuthService', function ($resource, $http) {

    return {
        auth: $resource('/auth\\/', {}, {
            login: {
                method: 'POST',
                headers: {'Authorization': 'Basic bGlsaWFuZGVsYXZlYXU6TDFsMXRoQzRtMw=='}
            },
            logout: {method: 'DELETE'}
        }),
        users: $resource('/register\\/', {}, {
            register: {method: 'POST'}
        })
    };
});*/

mainApp.factory('AuthService', function ($resource) {
    var Service = {};


    Service.auth = function(email,password) {
        var auth_header = 'Basic '+btoa(email+':'+password);
        console.log(email);
        console.log(password);
        console.log(auth_header);
        return $resource('/auth\\/',{},{
            login: {
                method: 'POST',
                headers: {'Authorization': auth_header}
            },
            logout: {
                method:'DELETE'
            }
        });
    };

    return Service;
});