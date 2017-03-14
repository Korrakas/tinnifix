from rest_framework import serializers

from .models import *


class ConnexionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Connexion
        fields = ("id", "ip", "datetime")


class PatientSerializer(serializers.ModelSerializer):  # TODO : à finir
    class Meta:
        model = Patient
        fields = ("email", "id", "created")


class TinnitusAssessmentSerializer(serializers.ModelSerializer):  # TODO : à finir
    class Meta:
        model = TinnitusAssessment
        fields = ("type",)


class EventSerializer(serializers.ModelSerializer):  # TODO : à finir
    class Meta:
        model = Event
        fields = ("action",)
