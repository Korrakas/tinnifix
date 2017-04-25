/**
 * Created by liliandelaveau on 14/03/2017.
 */

var mainApp = angular.module('mainApp');

mainApp.factory('DataService', function ($http) {
    var Service = {};
    var user = {};

    firstConnexion = function () {
        user.connexion = {};
        var json_ip = 'http://ipv4.myexternalip.com/json';
        $http.get(json_ip).then(function (result) {
            user.connexion.ip = result.data.ip;
            postAPIConnexion();
        }, function (e) {
            user.connexion.ip = 'anonymous';
            postAPIConnexion();
        });
    };

    postAPIConnexion = function () {
        $http({
            method: 'POST',
            url: '/data-api/connexion/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.connexion = result.data;
        }, function (e) {
            user.connexion = 'error';

        });
    };

    postAPIAssessment = function () {
        $http({
            method: 'POST',
            url: '/data-api/tinnitusassessment/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.assessment = result.data;
        }, function (e) {
            user.assessment = 'error';

        });
    };

    postAPIPatient = function () {
        $http({
            method: 'POST',
            url: '/data-api/patient/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.patient = result.data;
        }, function (e) {
            user.patient = 'error';

        });
    };

    postAPIEvent = function () {
        $http({
            method: 'POST',
            url: '/data-api/event/',
            data: user,
            contentType: 'application/json'
        }).then(function (result) {
            user.event = result.data;
        }, function (e) {
            user.event = 'error';

        });
    };

    Service.checkConnexion = function () {
        if (user.connexion == null) {
            firstConnexion();
        }
    };

    Service.connectePatient = function (data) {
        user.patient = {"email": data.email};
        console.log(user);
        postAPIPatient();
    };

    Service.enregistreAssessment = function (assessment_data) {
        console.log("Service envoi");
        console.log(assessment_data);
        user.assessment = assessment_data;
        postAPIAssessment();

    };

    Service.ajouteEvent = function (event_data) {
        user.event = event_data;
        postAPIEvent();

    };

    Service.getUser = function () {
        return user;
    };


    Service.isIdentified = function () {
        return !(user.patient == null)
    };

    return Service;

});

mainApp.factory('ExtendedFormService', function () {
    var Service = {};
    var local_data = {};

    Service.push_data = function (data) {
        for (var key in data) {
            local_data[key] = data[key];
        }
        console.log(local_data);
    };

    Service.get_data = function () {
        return local_data;
    };

    return Service;
});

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
        gainNode.gain.value = gain * gain_correction;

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