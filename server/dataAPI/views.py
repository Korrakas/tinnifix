from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Patient, Event, Connexion, TinnitusAssessment
from .serializers import ConnexionSerializer


# Create your views here.

class ConnexionView(APIView):
    def post(self, request):
        data = request.data
        connexion = Connexion.objects.create(ip=data['ip'])
        connexion_serialized = ConnexionSerializer(connexion)
        return Response(connexion_serialized.data)


class PatientView(APIView):
    def post(self, request):
        email = request.data['email']
        connexion = request.data['connexion']

        try:  # TODO : linker le patient à sa connexion.
            patient = Patient.objects.get(email=email)
        except:
            patient = Patient.objects.create(email=email)

        Event.objects.create(patient=patient, action="se connecte")

        return Response()  # utile si on cleane les données, etc. Ou pour transmettre le dernier résultat ?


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

        event = Event.objects.create(patient=patient, action=action) # à sérialiser pour renvoyer ?

        return Response()