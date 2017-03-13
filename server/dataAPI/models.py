from django.db import models


class Connexion(models.Model):
    ip = models.GenericIPAddressField()
    datetime = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.ip)


class Patient(models.Model):
    email = models.EmailField()
    connexions = models.ManyToManyField(Connexion)
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.email)


class TinnitusAssessment(models.Model):
    patient = models.ForeignKey(Patient)

    type = models.CharField(max_length=20)  # TODO : un choices avec tonal/hissing
    frequence = models.IntegerField()
    loudness = models.IntegerField()
    annoyance = models.IntegerField()

class Event(models.Model):
    patient = models.ForeignKey(Patient)

    action = models.CharField(max_length=100)
    created = models.DateTimeField(auto_now_add=True)



