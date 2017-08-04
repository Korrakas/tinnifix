from rest_framework import serializers

from .models import *


class TinnitusEvaluationSerializer(serializers.ModelSerializer):
    class Meta:
        model = TinnitusEvaluation
        fields = ('side', 'temp',
                  'hypac', 'frequence', 'noise', 'volume', 'created_at',)


class ScoreEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ScoreEntry
        fields = ('score', 'created_at',)

class SessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Session
        fields = ('origin', 'created_at',)

class ObjectiveEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ObjectiveEntry
        fields = ('objective', 'created_at',)


class MesureEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = MesureEntry
        fields = ('frequency', 'volume', 'side',
                  'result', 'created_at',)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'first_name', 'last_name', 'email',)
        write_only_fields = ('password',)
        read_only_fields = ('is_staff', 'is_superuser', 'is_active', 'date_joined',)


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ('gender', 'birthdate', 'phone', 'country', 'hasPayed',)
