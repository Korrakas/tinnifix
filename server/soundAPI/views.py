from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from .soundgenscript import launch_script as generate
from .demoscript import principal
# Create your views here.

class SoundGenerationView(APIView):
    def post(self, request):
        print(request.data)
        id = request.data['id']
        freq = request.data['frequence']
        generate(id=id, central_frequency=freq)
        return Response()

class DemoView(APIView):
    def post(self, request):
        print(request.data)
        for key in request.data:
            print(key)
            print(request.data[key])
        return Response(request.data)