from rest_framework import serializers
from .models import Connexion

class ConnexionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Connexion
        fields = ("id", "ip", "datetime")