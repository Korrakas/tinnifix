/**
 * Created by Adrien Chao on 28/07/2017.
 */

mainApp.controller('SoundpageController', function ($scope, $http, AccountService, $state, TherapeuticalSoundService) {
    // define variables

    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var source;

    var play = document.querySelector('.play');
    var stop = document.querySelector('.stop');

    var playbackControl = document.querySelector('.playback-rate-control');
    var playbackValue = document.querySelector('.playback-rate-value');
    playbackControl.setAttribute('disabled', 'disabled');


// use XHR to load an audio track, and
// decodeAudioData to decode it and stick it in a buffer.
// Then we put the buffer into the source

    function getData() {
        source = audioCtx.createBufferSource();
        var request = new XMLHttpRequest();
        request.open('GET', '/static/audio/User1.mp3', true);
        request.responseType = 'arraybuffer';

        request.onload = function () {
            var audioData = request.response;

            audioCtx.decodeAudioData(audioData, function (buffer) {
                    source.buffer = buffer;
                    source.connect(audioCtx.destination);
                },
                function (e) {
                    return "Error with decoding audio data" + e.err;
                });

        };
        request.send();
    }

    getData()

        source.start(0);
    play.onclick = function () {
        source.connect(audioCtx.destination);
        play.setAttribute('disabled', 'disabled');
        playbackControl.removeAttribute('disabled');
    }

    stop.onclick = function () {
        source.disconnect()
        play.removeAttribute('disabled');
        playbackControl.setAttribute('disabled', 'disabled');
    }

    playbackControl.oninput = function () {
        source.volume = playbackControl.value;
        playbackValue.innerHTML = playbackControl.value;
    };

});

/* OLD ONE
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

    function getData() {
        var source = audioContext.createBufferSource();
        request = new XMLHttpRequest();

        request.open('GET', 'viper.ogg', true);

        request.responseType = 'arraybuffer';


        request.onload = function () {
            var audioData = request.response;

            audioCtx.decodeAudioData(audioData, function (buffer) {
                    myBuffer = buffer;
                    songLength = buffer.duration;
                    source.buffer = myBuffer;
                    source.playbackRate.value = playbackControl.value;
                    source.connect(audioCtx.destination);
                    //source.loop = true;

                    loopstartControl.setAttribute('max', Math.floor(songLength));
                    loopendControl.setAttribute('max', Math.floor(songLength));
                },

                function (e) {
                    "Error with decoding audio data" + e.err
                });

        }

        request.send();
    }
});
    */