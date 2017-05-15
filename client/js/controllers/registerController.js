/**
 * Created by liliandelaveau on 09/05/2017.
 */
mainApp.controller('registerController', function ($scope, RegisterService, $state) {
    $scope.submitForm = function () {
        RegisterService.register($scope.username, $scope.password);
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