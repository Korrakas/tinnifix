from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from .soundgenscript import launch_script as generate

# Create your views here.

class SoundGenerationView(APIView):
    def post(self, request):
        print(request.data)
        id = request.data['id']
        freq = request.data['frequence']
        generate(id=id, central_frequency=freq)
        return Response()