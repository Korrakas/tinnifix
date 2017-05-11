from config import settings
from django.shortcuts import render


# Create your views here.

def index(request):
    external_js = ["jquery/jquery.js",
                   "angular/angular.min.js",
                   "angular-resource/angular-resource.min.js",
                   "angular-ui-router/release/angular-ui-router.min.js",
                   "bootstrap/dist/js/bootstrap.min.js",
                   "bootstrap-switch/dist/js/bootstrap-switch.js",
                   "seiyria-bootstrap-slider/dist/bootstrap-slider.js",
                   "flat-ui/dist/js/flat-ui.js",
                   "angularjs-slider/dist/rzslider.min.js",
                   "fui-angular/fui-checkbox.js",
                   "fui-angular/fui-radio.js",
                   "fui-angular/fui-template.js",
                   "fui-angular/fui-switch.js",
                   "fui-angular/fui-tpls.js",
                   "angular-bootstrap-switch/dist/angular-bootstrap-switch.js",
                   "angular-bootstrap-switch/src/directives/bsSwitch.js",
                   "angular-bootstrap-switch/common/module.js",
                   "angular-bootstrap-toggle/dist/angular-bootstrap-toggle.js",
                   "moment/min/moment.min.js"
                   ]
    external_css = ["bootstrap/dist/css/bootstrap.min.css",
                    "bootstrap/dist/css/bootstrap-theme.min.css",
                    "bootstrap-switch/dist/css/bootstrap3/bootstrap-switch.css",
                    "components-font-awesome/css/font-awesome.min.css",
                    "seiyria-bootstrap-slider/dist/css/bootstrap-slider.css",
                    "flat-ui/dist/css/flat-ui.css",
                    "angularjs-slider/dist/rzslider.css",
                    "angular-bootstrap-toggle/dist/angular-bootstrap-toggle.css"
                    ]
    custom_js = ["js/app.js",
                 "js/Chart.js",
                 "bootflat/js/icheck.min.js",
                 "bootflat/js/jquery.fs.selecter.min.js",
                 "bootflat/js/jquery.fs.stepper.min.js",
                 "js/unsavedChanges.js"
                 ]
    custom_css = ["css/style.css",
                  "css/fonts.css",
                  "css/navbar.css",
                  "css/uikit.css",
                  "css/graph.css",
                  "bootflat/css/bootflat.css",
                  "css/calendar.css"
                  ]
    import os
    controllers_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'controllers'))
    services_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'services'))
    for p in controllers_js:
        custom_js.append(str("js/controllers/"+p))
    for p in services_js:
        custom_js.append(str("js/services/"+p))

    return render(request, 'deliver/index.html', locals())
