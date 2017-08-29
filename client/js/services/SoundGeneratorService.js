/**
 * Created by liliandelaveau on 02/05/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('SoundGeneratorService', function () {
    var Service = {};

    var audioContext = new (window.AudioContext || window.webkitAudioContext)();

    //   var oscillatorNode;

    var bufferSize;
    var rawOscillatorNode, rawWhiteNoiseNode;
    var whiteNoiseNode, oscillatorNode;
    var biquadFilterNode;

    var gain_correction = 1;
    var gain_vise = 1;
    var gainNode;
    var isUsed = null;

    Service.initChaineAudio = function (gain_defaut) {
        gainNode = audioContext.createGain();
        gainNode.gain.value = gain_defaut;
        gainNode.connect(audioContext.destination);

        initOscillateurSource();
        initBandeSource();
    };

    var initOscillateurSource = function () {

        rawOscillatorNode = audioContext.createOscillator();
        oscillatorNode = audioContext.createGain();
        rawOscillatorNode.connect(oscillatorNode);
        rawOscillatorNode.start();
        oscillatorNode.connect(gainNode);
    };

    var initBandeSource = function () {
        bufferSize = 4096;
        rawWhiteNoiseNode = audioContext.createScriptProcessor(bufferSize, 1, 1);
        rawWhiteNoiseNode.onaudioprocess = function (e) {
            var output = e.outputBuffer.getChannelData(0);
            for (var i = 0; i < bufferSize; i++) {
                output[i] = Math.random() * 2 - 1;
            }
        };
        biquadFilterNode = audioContext.createBiquadFilter();

        biquadFilterNode.type = "bandpass";
        biquadFilterNode.frequency.value = 440;
        biquadFilterNode.Q.value = 20;
        rawWhiteNoiseNode.connect(biquadFilterNode);

        whiteNoiseNode = audioContext.createGain();
        biquadFilterNode.connect(whiteNoiseNode);
        whiteNoiseNode.connect(gainNode);


    };

    Service.utiliseOscillateurSource = function () {

        if (isUsed !== 'oscillator') {

            whiteNoiseNode.gain.setTargetAtTime(0, audioContext.currentTime, 0.015);
            oscillatorNode.gain.setTargetAtTime(0.22, audioContext.currentTime, 0.015); // coeff de gain final tatonné
            //oscillatorNode.gain.value = 1;
            isUsed = 'oscillator';
            console.log(audioContext);
        }
    };

    Service.utiliseBandeSource = function () {
        if (isUsed !== 'bande') {
            oscillatorNode.gain.setTargetAtTime(0, audioContext.currentTime, 0.015); // fonctionne
            whiteNoiseNode.gain.setTargetAtTime(gain_correction, audioContext.currentTime, 0.015);
            isUsed = 'bande';
        }
    };

    Service.playSound = function () {
        if (isUsed === 'oscillator') {
            oscillatorNode.connect(gainNode);
        }
        else {
            whiteNoiseNode.connect(gainNode);
        }
    };

    Service.setQBand = function (qvalue) {
        biquadFilterNode.Q.value = qvalue;
        gain_correction = Math.sqrt(1 / 2 + qvalue); // pas de correction sur l'oscillateur pur

        whiteNoiseNode.gain.setTargetAtTime((isUsed==='bande') ? gain_correction : 0, audioContext.currentTime, 0.015);
        console.log(oscillatorNode.gain.value);
    };

    Service.setCentralFrequency = function (frequency) {
        rawOscillatorNode.frequency.value = frequency;
        biquadFilterNode.frequency.value = frequency;
    };

    Service.setGain = function (gain_input) {
        gain_vise = gain_input;
        gainNode.gain.value = gain_vise;
    };

    Service.stopItAll = function () {
        try {
            oscillatorNode.disconnect();
        }
        catch (e) {
            console.log(e.message);
        }
        try {
            whiteNoiseNode.disconnect();
        }
        catch (e) {
            console.log(e.message);
        }
    };

    return Service;


});