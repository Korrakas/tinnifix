from rest_framework import serializers

from .models import *


class TinnitusEvaluationSerializer(serializers.ModelSerializer):  # TODO : à finir
    class Meta:
        model = TinnitusEvaluation
        fields = ('type', 'side', 'temp',
                  'hypac', 'frequence', 'volume', 'qualFocus',
                  'qualSleep', 'qualSlack', 'qualWork', 'qualSport',
                  'qualEat', 'qualSocial', 'cons', 'gene', 'evalVol',
                  'evalImpact', 'created_at')


class ScoreEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ScoreEntry
        fields = ('score', 'created_at')


class ObjectiveEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ObjectiveEntry
        fields = ('objective', 'created_at')


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'first_name', 'last_name', 'email',)
        write_only_fields = ('password',)
        read_only_fields = ('is_staff', 'is_superuser', 'is_active', 'date_joined',)


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ('gender', 'birthdate', 'phone', 'country', 'hasPayed')
