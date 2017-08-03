from django.conf.urls import url

from .views import *

urlpatterns = [
    url(r'^tinnitus-eval/$', TinnitusEvaluationView.as_view()),
    url(r'^register/$', RegisterView.as_view()),
    url(r'^users/$', UserView.as_view()),
    url(r'^users/pay/$', PaymentView.as_view()),
    url(r'^score/$', ScoreView.as_view()),
    url(r'objective/$', ObjectiveView.as_view()),
    url(r'session/$', SessionView.as_view()),
    url(r'mesure/$', MesureView.as_view())
]
