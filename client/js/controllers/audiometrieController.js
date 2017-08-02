mainApp.controller('AudiometrieController', function ($scope, $http, MesureService, $state, $stateParams) {


    MesureService.loadMesures();
    $scope.mesure = MesureService.getLocalLastMesure();

    $mes = 100;

    $scope.validateMesure = function (mes) {
        $scope.mesure = mes;
        MesureService.sendMesure(mes).then(function () {
            console.log("Mesure envoyée au serveur.");
        });
    };

});