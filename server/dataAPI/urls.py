from django.conf.urls import url

from .views import *

urlpatterns = [
    url(r'^tinnitusassessment/$', TinnitusEvaluationView.as_view()),
    url(r'^register/$', RegisterView.as_view()),
    url(r'^users/', UserView.as_view())
]
