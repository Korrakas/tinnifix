from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Patient, Event, Connexion


# Create your views here.

class ConnexionView(APIView):
    def post(self, request):
        data = request.data
        con = Connexion.objects.create(ip=data['ip'])

        return Response("\nDone\n")

class PatientView(APIView):
    def post(self, request):
        data = request.data
        try:
            patient = Patient.objects.get(email=data['email'])
        except:
            patient = Patient.objects.create(email=data['email'])

        Event.objects.create(patient=patient, action="se connecte")

        return Response(3) # utile si on cleane les données, etc. Ou pour transmettre le dernier résultat ?

