from config import settings
from django.shortcuts import render


# Create your views here.

def index(request):
    external_js = ["jquery/dist/jquery.js",
                   "angular/angular.min.js",
                   "angular-resource/angular-resource.min.js",
                   "angular-ui-router/release/angular-ui-router.min.js",
                   "bootstrap/dist/js/bootstrap.min.js",
                   "angularjs-slider/dist/rzslider.js",
                   "bootstrap-toggle/js/bootstrap2-toggle.js"
                   ]
    external_css = ["bootstrap/dist/css/bootstrap.min.css",
                    "bootstrap/dist/css/bootstrap-theme.min.css",
                    "bootstrap-toggle/css/bootstrap2-toggle.css"
                    ]
    custom_js = ["js/app.js",
                 "js/unsavedChanges.js"
                 ]
    custom_css = ["css/style.css",
                  "css/buttons.css",
                  "css/links.css",
                  "css/responsive.css",
                  "css/radiobutton.css",
                  "css/rzslider.css"
                  ]
    import os
    controllers_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'controllers'))
    services_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'services'))
    for p in controllers_js:
        custom_js.append(str("js/controllers/"+p))
    for p in services_js:
        custom_js.append(str("js/services/"+p))

    return render(request, 'deliver/index.html', locals())
