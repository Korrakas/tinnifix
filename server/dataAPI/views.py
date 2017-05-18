from django.contrib.auth import login, logout
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.authentication import SessionAuthentication
from rest_framework.response import Response
from rest_framework.views import APIView

from . import authentication
from . import serializers


class RegisterView(APIView):
    def post(self, request):
        # print(request.data)
        user_data = request.data
        user_data['email'] = user_data['username']
        password = user_data['password']
        user_serializer = serializers.UserSerializer(data=user_data)
        if user_serializer.is_valid():
            user = user_serializer.save()
            profile_serializer = serializers.ProfileSerializer(data=user_data, instance=user.profile)
            if profile_serializer.is_valid():
                profile_serializer.save()
            user.set_password(password)
            user.save()
            return Response(data=(user_serializer.data))
        else:
            return Response(data=user_serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChangePasswordView(APIView):
    authentication_classes = (SessionAuthentication,)

    def post(self, request):
        if request.user.is_authenticated():
            if request.user.check_password(request.data['old_password']):
                pass
                # TODO !!!


class UserView(APIView):
    authentication_classes = (SessionAuthentication,)

    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            daten = serializers.UserSerializer(request.user).data
            daten.update(serializers.ProfileSerializer(request.user.profile).data)
            return Response(data=daten)

    def post(self, request):
        if request.user.is_authenticated():
            print(request.data)
            user = User.objects.get(username=request.user)
            user_seri = serializers.UserSerializer(user, data=request.data, partial=True)
            profil_seri = serializers.ProfileSerializer(user.profile, data=request.data, partial=True)
            if user_seri.is_valid() & profil_seri.is_valid():
                profil_seri.save()
                user_seri.save()
                return Response()
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)
        else:
            return Response(status=status.HTTP_401_UNAUTHORIZED)


class AuthView(APIView):
    authentication_classes = (authentication.QuietBasicAuthentication,)

    def post(self, request, *args, **kwargs):
        if not request.user.is_anonymous():
            login(request, request.user)
            return Response(serializers.UserSerializer(request.user).data)
        else:
            Response(status=status.HTTP_401_UNAUTHORIZED)

    def delete(self, request, *args, **kwargs):
        logout(request)
        return Response({})


class TinnitusAssessmentView(APIView):  # TODO BROKEN
    def post(self, request):
        # extraction de la requête
        assessment_data = request.data['assessment']
        patient_data = request.data['patient']

        # on récupère le patient qui vient de faire l'assessment
        user = User.objects.get(**patient_data)

        # on crée l'assessment en BDD, en incluant le lien vers le patient.
        # assessment = TinnitusAssessment.objects.create(patient=patient, **assessment_data)

        # Ajout de l'évenement "assessment"
        # Event.objects.create(patient=patient, action="a realisé un assessment")

        # on retourne l'objet sérialisé
        # assessment_serialized = TinnitusAssessmentSerializer(assessment).data
        # return Response(assessment_serialized)
        return Response(status=status.HTTP_503_SERVICE_UNAVAILABLE)
