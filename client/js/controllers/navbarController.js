/**
 * Created by liliandelaveau on 09/05/2017.
 */


mainApp.controller('NavbarController', function ($scope, AuthService) {
    $scope.items = [
        {'name': 'home', "needAuthentication": false, 'display': 'Accueil'},
        {'name': 'dashboard', "needAuthentication": true, 'display': 'Dashboard'},
        {'name': 'SoundPage.DefaultState', "needAuthentication": true, 'display': 'Ecoute'},
        //{'name': 'about', "needAuthentication": false, 'display' : 'A propos'},
        {'name': 'identification', "needAuthentication": false, 'display': 'Se connecter'},
        //{'name': 'settings', "needAuthentication": true, 'display' : 'Réglages'},
        //{'name': 'logout', "needAuthentication": true, 'display' : 'Se déconnecter'},
        {'name': 'register', "needAuthentication": false, 'display': "S'enregistrer"}
    ];

    $scope.condition = function (item) {
        if ((item.name == 'identification' && AuthService.isAuthenticated()) || (item.name == 'register' && AuthService.isAuthenticated()))
            return false;
        else
            return item.needAuthentication == false || (item.needAuthentication == true && AuthService.isAuthenticated());
    };

    $scope.isConnected = function () {
        return AuthService.isAuthenticated();
    };

    $scope.logout = function () {
        AuthService.logout();
    }
});
