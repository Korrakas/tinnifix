/**
 * Created by Adrien Chao on 28/07/2017.
 */

mainApp.controller('SoundpageController', function ($scope, $http, AccountService, $state) {
    AccountService.mustBeConnected();
    //TODO get actual sound from server
    /*if (!AuthService.isAuthenticated()) {
        return $state.go('error');
    }*/
    // La première ligne va chercher l'ID du patient, donc requiert d'être connecté et d'avoir un fichier à son ID
    // La deuxième va chercher le fichier par défaut
    //$scope.audioFile = 'static/audio/user' + AuthService.getUser().id.toString() + '.mp3';
    $scope.audioFile = 'static/audio/User' + '1' + '.mp3';
    $scope.slider = {
        value: 50,
        options: {
            floor: 0,
            ceil: 100,
            onChange: function () {
                document.getElementById('player').volume = $scope.slider.value / 100;
            }
        }
    };
    document.getElementById('player').volume = 0.5;
});