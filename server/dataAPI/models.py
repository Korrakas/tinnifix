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
    hasPayed = models.BooleanField(default=False)


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        p = Profile.objects.create(user=instance)
        p.save()


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    instance.profile.save()


class TinnitusEvaluation(models.Model):
    user = models.ForeignKey(User)

    type = models.CharField(max_length=20, default='undefined')
    side = models.CharField(max_length=20, blank=True, null=True)
    temp = models.CharField(max_length=20, blank=True, null=True)
    hypac = models.CharField(max_length=20, blank=True, null=True)
    frequence = models.IntegerField(blank=True, null=True)
    volume = models.IntegerField(blank=True, null=True)
    qualFocus = models.CharField(max_length=20, blank=True, null=True)
    qualSleep = models.CharField(max_length=20, blank=True, null=True)
    qualSlack = models.CharField(max_length=20, blank=True, null=True)
    qualWork = models.CharField(max_length=20, blank=True, null=True)
    qualSport = models.CharField(max_length=20, blank=True, null=True)
    qualEat = models.CharField(max_length=20, blank=True, null=True)
    qualSocial = models.CharField(max_length=20, blank=True, null=True)

    cons = models.IntegerField(blank=True, null=True)
    gene = models.IntegerField(blank=True, null=True)
    evalVol = models.IntegerField(blank=True, null=True)
    evalImpact = models.IntegerField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

class ScoreEntry(models.Model):
    user = models.ForeignKey(User)

    score = models.IntegerField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.score)

class ObjectiveEntry(models.Model):
    user = models.ForeignKey(User)

    objective = models.IntegerField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.objective)
