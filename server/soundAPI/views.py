from rest_framework.response import Response
from rest_framework.views import APIView
from dataAPI.models import TinnitusEvaluation
from .soundgenscript import launch_script as generate
from rest_framework import status
from config import settings
from wsgiref.handlers import FileWrapper

# Create your views here.

class SoundGenerationView(APIView):
    def get(self, request):
        if (request.user.is_anonymous):
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            evalu = TinnitusEvaluation.objects.filter(user=request.user).latest(field_name='created_at')
            print(evalu)
            id = request.user.id
            freq = evalu.frequence
            filename = generate(id=id, central_frequency=freq)
            return Response({'filename': filename})
            #ESSAI