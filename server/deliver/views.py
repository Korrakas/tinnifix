from django.shortcuts import render


# Create your views here.

def index(request):
    external_js = ["angular/angular.min.js",
                   "angular-resource/angular-resource.min.js",
                   "angular-ui-router/release/angular-ui-router.min.js",
                   "angular-soundmanager2/dist/angular-soundmanager2.js"
                   ]
    external_css = ["bootstrap/dist/css/bootstrap.min.css",
                    "components-font-awesome/css/font-awesome.min.css"
                    ]
    custom_js = ["app.js",

                 ]
    custom_css = ["css/style.css",
                  "css/fonts.css",
                  "css/navbar.css"
                  ]
    return render(request, 'deliver/index.html', locals())
