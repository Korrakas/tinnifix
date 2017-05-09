mainApp.controller('paymentController', function ($scope, DataService, $state) {
   $scope.ToConnect = function () {
       $state.go('identification');
   }
   $scope.ToRegister = function () {
       $state.go('register');
   }
});