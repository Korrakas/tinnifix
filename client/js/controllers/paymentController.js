mainApp.controller('paymentController', function ($scope, $state, AuthService) {
   $scope.ToConnect = function () {
       $state.go('identification');
   };
   $scope.ToPayment = function () {
       $state.go('register');
   };

   $scope.clickC0 = function () {
        $scope.activeC0 = true;
        $scope.activeC1 = false;
        $scope.activeC2 = false;
   };
   $scope.clickC1 = function () {
        $scope.activeC0 = false;
        $scope.activeC1 = true;
        $scope.activeC2 = false;
   };
   $scope.clickC2 = function () {
        $scope.activeC0 = false;
        $scope.activeC2 = true;
        $scope.activeC1 = false;
   };

   $scope.ContinuePayment = function () {
        if ($scope.activeC0)
            $state.go('dashboard');
        else {
            AuthService.pay();
            $state.go('infoPayment');
        }
   };
});