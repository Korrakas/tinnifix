/**
 * Created by Adrien Chao on 28/07/2017.
 */

mainApp.controller('SoundpageController', function ($scope, $http, AccountService, $state, TherapeuticalSoundService) {
    AccountService.mustBeConnected();
    $scope.audioFile = 'static/audio/User' + '1' + '.mp3';
    TherapeuticalSoundService.getSoundLocation().then(function (response) {
        console.log(response);
        $scope.audioFile = 'static/audio/' + response;
    });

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