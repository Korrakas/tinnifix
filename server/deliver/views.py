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
                   "jquery-ui/jquery-ui.js",
                   "angular-widget-grid/angular-widget-grid.min.js",
                   "humanize-duration/humanize-duration.js",
                   "moment/moment.js",
                   "angular-timer/dist/angular-timer.js",
                   "angular-sanitize/angular-sanitize.min.js",
                   "angular-cookies/angular-cookies.min.js",
                   "chart.js/dist/Chart.js",
                   "angular-chart.js/dist/angular-chart.js",
                   "angular-bootstrap/ui-bootstrap.js",
                   "angular-bootstrap/ui-bootstrap-tpls.js",
                   "easeljs/lib/easeljs-0.8.2.min.js",
                   "TweenJS/lib/tweenjs-0.6.2.min.js"
                   ]
    external_css = ["bootstrap/dist/css/bootstrap.min.css",
                    "bootstrap/dist/css/bootstrap-theme.min.css",
                    "angular-widget-grid/angular-widget-grid.css",
                    "font-awesome/css/font-awesome.min.css"
                    ]
    custom_js = ["js/app.js",
                 "js/unsavedChanges.js",
                 "js/raphael-2.1.4.min.js",
                 "js/justgage.js",
                 ]
    custom_css = ["css/latofonts.css",
                  "css/style.css",
                  "css/buttons.css",
                  "css/links.css",
                  "css/responsive.css",
                  "css/radiobutton.css",
                  "css/rzslider.css",
                  "css/dashboard.css",
                  "css/navbar.css",
                  "css/gauge.css"
                  ]
    import os
    controllers_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'controllers'))
    games_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'games', 'connectionrewrite'))
    services_js = os.listdir(os.path.join(settings.BASE_DIR, 'client', 'js', 'services'))
    for p in controllers_js:
        custom_js.append(str("js/controllers/" + p))
    for p in games_js:
        custom_js.append(str("js/games/connectionrewrite/" + p))
    for p in services_js:
        custom_js.append(str("js/services/" + p))

    return render(request, 'deliver/index.html', locals())
