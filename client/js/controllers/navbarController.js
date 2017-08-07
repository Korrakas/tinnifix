/**
 * Created by liliandelaveau on 02/07/2017.
 */

mainApp.controller('NavbarController', function ($scope, $http, $state, AccountService, ScoreService) {

    $scope.isConnected = function () {
        return AccountService.isAuthenticated();
    };
    $scope.logout = function () {
        //if (confirm("Êtes vous sûr de vouloir vous déconnecter ?")) {
        AccountService.logout();
        $state.go('home');
        //}
    };

    $scope.navtoggle = true;

    $scope.openNav = function () {
        document.getElementById("menuToggle").style.transition = '0.3s';
        document.getElementById("menuToggle").style.transitionDelay = '0s';
        document.getElementById("mySidenav").style.width = "320px";
        document.getElementById("menuToggle").style.opacity = 0;
        $scope.navtoggle = false;
    };

    $scope.closeNav = function () {
        document.getElementById("menuToggle").style.transition = '1s';
        document.getElementById("menuToggle").style.transitionDelay = '0.3s';
        document.getElementById("mySidenav").style.width = "0";
        document.getElementById("menuToggle").style.opacity = 1;
        $scope.navtoggle = true;
    };

    AccountService.loadUser().then(function () {
        $scope.user = AccountService.getLocalUser();
    });

    ScoreService.loadScores().then(function () {
        $scope.scores = ScoreService.getLocalScores();
        $scope.my_score = ScoreService.getLocalLastScore();
    });
});