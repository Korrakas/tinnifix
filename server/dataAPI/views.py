from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Patient, Event, Connexion, TinnitusAssessment
from .serializers import ConnexionSerializer, PatientSerializer, TinnitusAssessmentSerializer, EventSerializer


class ConnexionView(APIView):
    def post(self, request):
        connexion_data = request.data['connexion']
        connexion = Connexion.objects.create(ip=connexion_data['ip'])
        connexion_serialized = ConnexionSerializer(connexion).data
        return Response(connexion_serialized)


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

        # Données du modèle
        type = assessment_data['type']
        loudness = assessment_data['loudness']
        frequence = assessment_data['frequence']
        annoyance = assessment_data['annoyance']

        # on récupère le patient qui vient de faire l'assessment
        patient = Patient.objects.get(id=patient_data['id'])

        # on crée l'assessment en BDD, en incluant le lien vers le patient.
        assessment = TinnitusAssessment.objects.create(type=type, loudness=loudness, frequence=frequence, annoyance=annoyance,
                                                       patient=patient)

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
