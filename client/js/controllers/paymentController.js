mainApp.controller('paymentController', function ($scope, $state) {
   $scope.ToConnect = function () {
       $state.go('identification');
   };
   $scope.ToRegister = function () {
       $state.go('register');
   };
   $scope.ToPayment = function () {
       $state.go('payment');
   }
});