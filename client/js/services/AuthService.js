/**
 * Created by liliandelaveau on 03/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('AuthService', function ($resource) {
    function add_auth_header(data, headersGetter) {
        var headers = headersGetter();

        headers.Authorization = ('Basic ' + btoa(data.username + ':' + data.password));
        console.log(headers);
        console.log(data.username);
        console.log(data.password);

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