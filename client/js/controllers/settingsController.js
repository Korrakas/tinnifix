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

    $scope.last_eval = TinnitusEvaluationService.getLatestEval();
    console.log($scope.last_eval.created_at);

    $scope.formDate = function () {
      var shortTimestamp = $scope.last_eval.created_at.substring(0, 10);
      var shortHour = $scope.last_eval.created_at.substring(11, 16);
      var dateParts = shortTimestamp.split("-");
      var months = {'01': 'Janvier', '02': 'Février', '03': 'Mars', '04': 'Avril',
                    '05' : 'Mai', '06': 'Juin', '07': 'Juillet', 08: 'Aout',
                    '09': 'Septembre', '10': 'Octobre', '11': 'Novembre', '12': 'Décembre'};

      $scope.fdate = dateParts[2] + ' ' + months[dateParts[1]] + ' ' + dateParts[0] + ' à ' + shortHour;
    };

    $scope.formDate();

    $scope.submitForm = function () {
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