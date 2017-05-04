/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('AuthService', function ($resource, $http) {
    function add_auth_header(data, headersGetter) {
        var headers = headersGetter();
        headers.authorization = ('Basic ' + btoa(data.username + ':' + data.password));
        console.log('-------------');
        console.log(headers);

    }

    return {
        auth: $resource('/auth\\/', {},{
            login: {method: 'POST', transformRequest: add_auth_header},
            logout: {method: 'DELETE'}
        }),
        users: $resource('/register\\/', {},{
            register: {method: 'POST'}
        })
    };
});