/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('SoundGeneratorService', function () {
    var Service = {};

    var audioContext = new (window.AudioContext || window.webkitAudioContext)();

    //   var oscillatorNode;

    var bufferSize;
    var whiteNoiseNode;
    var biquadFilterNode;

    var gain_correction = 1;
    var gain_vise = 1;
    var gainNode;

    //  var isUsed = '';

    Service.initChaineAudio = function (gain_defaut) {
        gainNode = audioContext.createGain();
        gainNode.gain.value = gain_defaut * gain_correction;
        gainNode.connect(audioContext.destination);

        console.log('init ok');
    };
    /*
     Service.utiliseOscillateurSource = function () {
     oscillatorNode = audioContext.createOscillator();
     oscillatorNode.start();
     //oscillatorNode.connect(gainNode);
     isUsed = 'oscillator';
     };
     */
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

        // isUsed = 'bande';
    };

    Service.playSound = function () {
        /*   if (isUsed === 'oscillator') {
         oscillatorNode.connect(gainNode);
         }
         else {*/
        biquadFilterNode.connect(gainNode);
        // }
    };

    Service.setQBand = function (qvalue) {
        biquadFilterNode.Q.value = qvalue;
        gain_correction = Math.sqrt(1/2+qvalue);
        gainNode.gain.value = gain_vise * gain_correction;
    };

    Service.setCentralFrequency = function (frequency) {
        /*   if (isUsed === 'oscillator') {
         oscillatorNode.frequency.value = frequency;
         }
         else {*/
        biquadFilterNode.frequency.value = frequency;
        // }
    };

    Service.setGain = function (gain_input) {
        gain_vise = gain_input;
        gainNode.gain.value = gain_vise * gain_correction;
    };

    Service.stopItAll = function () {
        /*  try {
         oscillatorNode.disconnect();
         }
         catch (e) {
         console.log(e.message);
         }
         */
        try {
            biquadFilterNode.disconnect();
            console.log('disconnected');
        }
        catch (e) {
            console.log(e.message);
        }
    };

    return Service;


});