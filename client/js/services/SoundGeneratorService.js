/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('SoundGeneratorService', function () {
    var Service = {};

    var audioContext = new (window.AudioContext || window.webkitAudioContext)();

    var oscillatorNode;

    var bufferSize;
    var whiteNoiseNode;
    var biquadFilterNode;

    var gain_correction = 1;
    var gainNode;

    var isUsed = '';

    var isPaused = true;

    Service.initChaineAudio = function (gain_defaut) {
        gainNode = audioContext.createGain();
        gainNode.gain.value = gain_defaut * gain_correction;
        gainNode.connect(audioContext.destination);

        console.log('init ok');
    };

    Service.utiliseOscillateurSource = function () {
        oscillatorNode = audioContext.createOscillator();
        oscillatorNode.start();
        //oscillatorNode.connect(gainNode);
        isUsed = 'oscillator';
    };

    Service.utiliseBandeSource = function () {
        bufferSize = 4096;
        whiteNoiseNode = audioContext.createScriptProcessor(bufferSize, 1, 1);
        whiteNoiseNode.onaudioprocess = function (e) {
            var output = e.outputBuffer.getChannelData(0);
            for (var i = 0; i < bufferSize; i++) {
                output[i] = Math.random() * 2 - 1;
            }
        };
        biquadFilterNode = audioContext.createBiquadFilter();

        biquadFilterNode.type = "bandpass";
        biquadFilterNode.frequency.value = 440;
        biquadFilterNode.Q.value = 20;

        whiteNoiseNode.connect(biquadFilterNode);
        //biquadFilterNode.connect(gainNode);

        isUsed = 'bande';
    };

    Service.playPause = function () {
        if (isUsed === 'oscillator') {
            if (isPaused) {
                oscillatorNode.connect(gainNode);
                isPaused = false;
            }
            else {
                oscillatorNode.disconnect();
                isPaused = true;
            }
        }
        else {
            if (isPaused) {
                biquadFilterNode.connect(gainNode);
                isPaused = false;
            }
            else {
                biquadFilterNode.disconnect();
                isPaused = true;
            }
        }
    };

    Service.setQBand = function (qvalue) {
        biquadFilterNode.Q.value = qvalue;
        gain_correction = Math.sqrt(qvalue);
        // Ajouter la correction de gain
    };

    Service.setCentralFrequency = function (frequency) {
        if (isUsed === 'oscillator') {
            oscillatorNode.frequency.value = frequency;
        }
        else {
            biquadFilterNode.frequency.value = frequency;
        }
    };

    Service.setGain = function (gain) {
        gainNode.gain.value = gain * gain_correction;
    };

    Service.stopItAll = function () {
        try {
            oscillatorNode.disconnect();
        }
        catch (e) {
            console.log(e.message);
        }
        try {
            biquadFilterNode.disconnect();
        }
        catch (e) {
            console.log(e.message);
        }
    };

    return Service;


});