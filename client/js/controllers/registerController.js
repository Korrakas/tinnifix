/**
 * Created by liliandelaveau on 09/05/2017.
 */
mainApp.controller('registerController', function ($scope, RegisterService, TinnitusEvaluationService) {
    $scope.submitForm = function () {
        var reg_data = {
            username: $scope.username,
            password: $scope.password,
            first_name: $scope.first_name,
            last_name: $scope.last_name,
            birthdate: $scope.birthdate,
            phone: $scope.phone,
            country: $scope.country
        };
        RegisterService.register(reg_data);
    };
});

mainApp.directive('numbersOnly', function () {
    return {
        require: 'ngModel',
        link: function (scope, element, attr, ngModelCtrl) {
            function fromUser(text) {
                if (text) {
                    var transformedInput = text.replace(/[^0-9]/g, '');

                    if (transformedInput !== text) {
                        ngModelCtrl.$setViewValue(transformedInput);
                        ngModelCtrl.$render();
                    }
                    return transformedInput;
                }
                return undefined;
            }
            ngModelCtrl.$parsers.push(fromUser);
        }
    };
});