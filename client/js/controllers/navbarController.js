/**
 * Created by liliandelaveau on 02/07/2017.
 */

mainApp.controller('NavbarController', function ($scope, $http, $state, AccountService, AccountService, ScoreService) {

    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };
    $scope.logout = function () {
        if (confirm("Êtes vous sûr de vouloir vous déconnecter ?")) {
            AccountService.logout();
            $state.go('home');
        }
    };

    $scope.showFade = false;

    $scope.openNav = function() {
        document.getElementById("mySidenav").style.width = "320px";
    };

    $scope.closeNav = function() {
        document.getElementById("mySidenav").style.width = "0";
    };

    AccountService.loadUser().then(function () {
        $scope.user = AccountService.getLocalUser();
    });

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore()+'%';
    });
});