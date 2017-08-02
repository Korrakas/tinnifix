from django.contrib import admin

# Register your models here.
from .models import *

admin.site.register(Profile)
admin.site.register(TinnitusEvaluation)
admin.site.register(ScoreEntry)
admin.site.register(ObjectiveEntry)
admin.site.register(MesureEntry)