from django.conf.urls import url, include
from .views import *

urlpatterns = [
    url(r'^connexion/$', ConnexionView.as_view()),
    url(r'^patient/$', PatientView.as_view()),
    url(r'^tinnitusassessment/$', TinnitusAssessmentView.as_view()),
    url(r'^event/$', EventView.as_view()),
    url(r'^users/create/$', UserView.as_view())
]