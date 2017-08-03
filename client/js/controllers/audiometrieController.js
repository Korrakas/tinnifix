mainApp.controller('AudiometrieController', function ($scope, $http, MesureService, $state, $stateParams) {


    MesureService.loadMesures().then(function () {
        $scope.last_mesure = MesureService.getLocalLastMesure();
        console.log($scope.last_mesure);
    });




    $scope.validateMesure = function (mesure_data) {
        $scope.mes = {};
        $scope.mes.frequency = mesure_data.frequency;
        $scope.mes.volume = 5;
        $scope.mes.side = 0;
        $scope.mes.result = 0;
        MesureService.sendMesure($scope.mes).then(function () {
            console.log($scope.mes);
            console.log("Mesure envoyée au serveur.");
        });
    };

});