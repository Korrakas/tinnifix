from django.db import models
from django.contrib.auth.models import User

class Connexion(models.Model):
    ip = models.GenericIPAddressField()
    datetime = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.ip)

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    birthdate = models.CharField(max_length=10, blank=True)
    phone = models.CharField(max_length=16, blank=True)

# class Patient(models.Model):
#     email = models.EmailField()
#     connexions = models.ManyToManyField(Connexion)
#     created = models.DateTimeField(auto_now_add=True)
#
#     def __str__(self):
#         return str(self.email)


class TinnitusAssessment(models.Model):
    patient = models.ForeignKey(Patient)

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

class Event(models.Model):
    patient = models.ForeignKey(Patient)

    action = models.CharField(max_length=100)
    created = models.DateTimeField(auto_now_add=True)



