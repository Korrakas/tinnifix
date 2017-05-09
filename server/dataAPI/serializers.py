from rest_framework import serializers
from django.contrib.auth.models import User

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


from django.contrib.auth.models import User
from rest_framework import serializers


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('password', 'first_name', 'last_name', 'email',)
        write_only_fields = ('password',)
        read_only_fields = ('is_staff', 'is_superuser', 'is_active', 'date_joined',)

    def restore_object(self, attrs, instance=None):
        # call set_password on user object. Without this
        # the password will be stored in plain text.
        user = super(UserSerializer, self).restore_object(attrs, instance)
        user.set_password(attrs['password'])
        return user