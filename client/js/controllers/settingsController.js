/**
 * Created by liliandelaveau on 09/05/2017.
 */

mainApp.controller('settingsController', function ($scope, AuthService, $state, RegisterService, TinnitusEvaluationService) {
    if (!AuthService.isAuthenticated()) {
        return $state.go('error');
    }

    RegisterService.getData().then(
        function(response) {
            console.log(response.data);
            $scope.user = response.data;
        }
    );

    console.log($state.current.name);

    $scope.last_eval = TinnitusEvaluationService.getLatestEval();
    console.log('Here should be last eval v');
    console.log($scope.last_eval);


    $scope.submitForm = function () {
        console.log($scope.user.birthdate);
        console.log($scope.user);
        RegisterService.update($scope.user);
        $state.go('settings.Validate');
    };

    $scope.edit = function () {
        $state.go('settings.Edit');
    };

});

mainApp.directive('capitalizeFirst', function(uppercaseFilter, $parse) {
      return {
        require: 'ngModel',
        link: function(scope, element, attrs, modelCtrl) {
            var capitalize = function(inputValue) {
              if (inputValue != null) {
              var capitalized = inputValue.charAt(0).toUpperCase() +
                inputValue.substring(1);
              if (capitalized !== inputValue) {
                 modelCtrl.$setViewValue(capitalized);
                 modelCtrl.$render();
              }
              return capitalized;
            }
          };
          var model = $parse(attrs.ngModel);
          modelCtrl.$parsers.push(capitalize);
          capitalize(model(scope));
        }
       };
    });