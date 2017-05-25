from django.conf.urls import url, include
from .views import *

urlpatterns = [
    url(r'^gen/$', SoundGenerationView.as_view()),
    url(r'^demo/$', DemoView.as_view())
]