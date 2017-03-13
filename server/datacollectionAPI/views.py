from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Patient, Event, Connexion
from.serializers import ConnexionSerializer

# Create your views here.

class ConnexionView(APIView):
    def post(self, request):
        data = request.data
        con = Connexion.objects.create(ip=data['ip'])
        print(con)
        conseri = ConnexionSerializer(con)
        return Response(conseri.data)

class PatientView(APIView):
    def post(self, request):
        print(request.data)
        data = request.data # A priori avec de la déserialisation on peut faire plus vite.
        try: # TODO : linker le patient à sa connexion.
            patient = Patient.objects.get(email=data['email'])
        except:
            patient = Patient.objects.create(email=data['email'])

        Event.objects.create(patient=patient, action="se connecte")

        return Response() # utile si on cleane les données, etc. Ou pour transmettre le dernier résultat ?

