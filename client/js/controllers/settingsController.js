/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('settingsController', function ($scope, DataService, $state) {
    if (!DataService.isIdentified()) {
        return $state.go('error');
    }
    $scope.dump = DataService.getUser();
});