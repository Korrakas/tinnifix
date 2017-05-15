from django.contrib.auth import login, logout
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.authentication import SessionAuthentication
from rest_framework.response import Response
from rest_framework.views import APIView

from . import authentication
from . import serializers
from .models import Patient, Event, Connexion, TinnitusAssessment
from .serializers import ConnexionSerializer, PatientSerializer, TinnitusAssessmentSerializer, EventSerializer


class ConnexionView(APIView):
    authentication_classes = (SessionAuthentication,)

    def post(self, request):
        print(request.user)
        connexion_data = request.data['connexion']
        connexion = Connexion.objects.create(ip=connexion_data['ip'])
        connexion_serialized = ConnexionSerializer(connexion).data
        return Response(connexion_serialized)


class RegisterView(APIView):
    def post(self, request):
        user_data = request.data
        user_data['email'] = user_data['username']
        password = user_data['password']
        serialized_data = serializers.UserSerializer(data=user_data)
        if serialized_data.is_valid():
            if not request.user.is_anonymous():
                user = request.user
                # user.update(serialized_data.data)
            else:
                user = serialized_data.save()
            user.set_password(password)
            user.save()
            return Response(data=serialized_data.data)
        else:
            return Response(data=serialized_data.errors, status=status.HTTP_400_BAD_REQUEST)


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
            return Response(data=serializers.UserSerializer(request.user).data)

    def post(self, request):
        if request.user.is_authenticated():
            user = User.objects.get(username=request.user)
            user_seri = serializers.UserSerializer(user, data=request.data, partial=True)
            if user_seri.is_valid():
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


class PatientView(APIView):
    def post(self, request):
        # Extraction de la requete
        patient_data = request.data['patient']
        connexion_data = request.data['connexion']

        # Données du modèle
        email = patient_data['email']

        # get or create Patient
        try:
            patient = Patient.objects.get(email=email)
        except:
            patient = Patient.objects.create(email=email)

        # on relie la connexion du patient au patient
        connexion = Connexion.objects.get(id=connexion_data['id'])
        patient.connexions.add(connexion)

        # ajout de l'évenement "connexion"
        Event.objects.create(patient=patient, action="se connecte")

        # on retourne l'objet sérialisé
        patient_serialized = PatientSerializer(patient).data
        return Response(patient_serialized)


class TinnitusAssessmentView(APIView):
    def post(self, request):
        # extraction de la requête
        assessment_data = request.data['assessment']
        patient_data = request.data['patient']

        # on récupère le patient qui vient de faire l'assessment
        patient = Patient.objects.get(**patient_data)

        # on crée l'assessment en BDD, en incluant le lien vers le patient.
        assessment = TinnitusAssessment.objects.create(patient=patient, **assessment_data)

        # Ajout de l'évenement "assessment"
        Event.objects.create(patient=patient, action="a realisé un assessment")

        # on retourne l'objet sérialisé
        assessment_serialized = TinnitusAssessmentSerializer(assessment).data
        return Response(assessment_serialized)


class EventView(APIView):
    def post(self, request):
        # extraction de la requête
        patient_data = request.data['patient']
        event_data = request.data['event']

        # Données du modèle
        action = event_data['action']

        # récup patient
        patient = Patient.objects.get(patient_data['id'])

        # création de l'event
        event = Event.objects.create(patient=patient, action=action)

        # on retourne l'objet serialisé
        event_serialized = EventSerializer(event).data
        return Response(event_serialized)
