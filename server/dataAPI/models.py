import time

from django.contrib.auth.models import User
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver


class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    birthdate = models.CharField(max_length=10, blank=True)
    phone = models.CharField(max_length=16, blank=True)
    country = models.CharField(max_length=50, blank=True)
    gender = models.CharField(max_length=30, blank=True)


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        p = Profile.objects.create(user=instance)
        p.save()


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    instance.profile.save()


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
