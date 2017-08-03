mainApp.controller('AudiometrieController', function ($scope, $http, MesureService, $state, $stateParams) {


    $scope.initValues = function () {
        $scope.mesure_data = {};
        $scope.mesure_data.frequency = 900;
        $scope.mesure_data.side = 0;
        $scope.mesure_data.result = 0;
        $scope.mesure_data.volume = 5;
    };

    $scope.initValues();


    MesureService.loadMesures().then(function () {
        $scope.last_mesure = MesureService.getLocalLastMesure();
        console.log($scope.last_mesure);
    });


    $scope.validateMesure = function (mes) {
        console.log(mes);
        $scope.mesure_data = mes;
        MesureService.sendMesure($scope.mesure_data).then(function () {
            console.log("Mesure envoyée au serveur.");
        });
    };

});