from django.shortcuts import render


# Create your views here.

def index(request):
    external_js = ["angular/angular.min.js",
                   "angular-resource/angular-resource.min.js",
                   "angular-ui-router/release/angular-ui-router.min.js",
                   "jquery/dist/jquery.js",
                   "bootstrap/dist/js/bootstrap.js",
                   "seiyria-bootstrap-slider/dist/bootstrap-slider.js"
                   ]
    external_css = ["bootstrap/dist/css/bootstrap.min.css",
                    "components-font-awesome/css/font-awesome.min.css",
                    "seiyria-bootstrap-slider/dist/css/bootstrap-slider.css"
                    ]
    custom_js = ["js/app.js",
                 "js/controllers.js",
                 "js/services.js"

                 ]
    custom_css = ["css/style.css",
                  "css/fonts.css",
                  "css/navbar.css"
                  ]
    return render(request, 'deliver/index.html', locals())
