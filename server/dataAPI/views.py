from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Patient, Event, Connexion, TinnitusAssessment
from .serializers import ConnexionSerializer, PatientSerializer


class ConnexionView(APIView):
    def post(self, request):
        connexion_data = request.data['connexion']
        connexion = Connexion.objects.create(ip=connexion_data['ip'])
        connexion_serialized = ConnexionSerializer(connexion).data
        return Response(connexion_serialized)


class PatientView(APIView):
    def post(self, request):
        patient = request.data['patient']
        email = patient['email']

        connexion_data = request.data['connexion']
        connexion = Connexion.objects.get(id=connexion_data['id'])

        try:  # TODO : linker le patient à sa connexion.
            patient = Patient.objects.get(email=email)
        except:
            patient = Patient.objects.create(email=email)

        patient.connexions.add(connexion)
        Event.objects.create(patient=patient, action="se connecte")

        patient_serialized = PatientSerializer(patient).data

        return Response(patient_serialized)  # utile si on cleane les données, etc. Ou pour transmettre le dernier résultat ?


class TinnitusAssessmentView(APIView):
    def post(self, request):
        loudness = request.data['loudness']
        frequence = request.data['frequence']
        annoyance = request.data['annoyance']
        patient = Patient.objects.get(email=request.data['email'])

        assessment = TinnitusAssessment.objects.create(loudness=loudness, frequence=frequence, annoyance=annoyance,
                                                       patient=patient)

        Event.objects.create(patient=patient, action="a realisé un assessment")

        return Response()


class EventView(APIView):
    def post(self, request):
        patient = Patient.objects.get(email=request.data['email'])
        action = request.data['action']

        event = Event.objects.create(patient=patient, action=action)  # à sérialiser pour renvoyer ?

        return Response()
