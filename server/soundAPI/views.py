from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView

# Create your views here.

class SoundGenerationView(APIView):
    def post(self, request):
        assessment_data = request.data['assessment']
        central_frequency = assessment_data['frequence']

        return Response()