from django.contrib.auth.models import User
from django.db import models


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    birthdate = models.CharField(max_length=10, blank=True)
    phone = models.CharField(max_length=16, blank=True)


class TinnitusAssessment(models.Model):
    user = models.ForeignKey(User)

    type = models.CharField(max_length=20, default='undefined')  # TODO : un choices avec tonal/hissing
    typeOther = models.CharField(max_length=20)
    side = models.CharField(max_length=20)
    temp = models.CharField(max_length=20)
    hypac = models.CharField(max_length=20)
    frequence = models.IntegerField()
    volume = models.IntegerField()
    qualFocus = models.CharField(max_length=20)
    qualSleep = models.CharField(max_length=20)
    qualSlack = models.CharField(max_length=20)
    qualWork = models.CharField(max_length=20)
    qualSport = models.CharField(max_length=20)
    qualEat = models.CharField(max_length=20)
    qualSocial = models.CharField(max_length=20)
    qualOther = models.CharField(max_length=20)
    qualOtherArea = models.CharField(max_length=20)

    cons = models.IntegerField()
    gene = models.IntegerField()
    evalVol = models.IntegerField()
    evalImpact = models.IntegerField()
