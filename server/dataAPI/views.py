import hashlib
import json
import os

import requests
from django.contrib.auth import login, logout
from django.middleware import csrf
from rest_framework import status
from rest_framework.authentication import SessionAuthentication
from rest_framework.response import Response
from rest_framework.views import APIView

from . import authentication
from . import serializers
from .models import *


class RegisterView(APIView):
    def post(self, request):
        print(request.data)
        user_data = request.data
        user_data['email'] = user_data['username']
        password = user_data['password']
        user_serializer = serializers.UserSerializer(data=user_data)
        if user_serializer.is_valid():
            user = user_serializer.save()
            profile_serializer = serializers.ProfileSerializer(data=user_data, instance=user.profile)
            if profile_serializer.is_valid():
                profile_serializer.save()
            user.set_password(password)
            user.save()
            json_for_mailchimp = json.dumps({'email_address': user_data['email'],
                                             'status': 'subscribed',
                                             'merge_fields':
                                                 {'LNAME': user_data['last_name'],
                                                  'FNAME': user_data['first_name']}
                                             })
            """r = requests.post('https://us14.api.mailchimp.com/3.0/lists/83888ab324/members',
                              auth=('tinnifix', os.environ.get('MAILCHIMP_API_KEY', '')),
                              data=json_for_mailchimp)
                              """
            r = requests.post('https://us14.api.mailchimp.com/3.0/lists/7aaf6dec92/members',
                              auth=('tinnifix', os.environ.get('MAILCHIMP_API_KEY', '')),
                              data=json_for_mailchimp)
            return Response(status=status.HTTP_201_CREATED, data=(user_serializer.data))
        else:
            return Response(data=user_serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChangePasswordView(APIView):
    authentication_classes = (SessionAuthentication,)

    def post(self, request):
        if request.user.is_authenticated():
            if request.user.check_password(request.data['old_password']):
                pass
                # TODO !!!


class PaymentView(APIView):
    def post(self, request):
        if request.user.is_authenticated():
            user = User.objects.get(username=request.user)
            user.profile.hasPayed = not user.profile.hasPayed
            user.save()
            return Response(data=user.profile.hasPayed)
        else:
            return Response(status=status.HTTP_401_UNAUTHORIZED)


class UserView(APIView):
    authentication_classes = (SessionAuthentication,)

    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            daten = serializers.UserSerializer(request.user).data
            daten.update(serializers.ProfileSerializer(request.user.profile).data)
            return Response(data=daten)

    def post(self, request):
        if request.user.is_authenticated():
            print(request.data)
            user = User.objects.get(username=request.user)
            m = hashlib.md5(str(user.username).encode())
            hex_mailchimp = m.hexdigest()
            user_seri = serializers.UserSerializer(user, data=request.data, partial=True)
            profil_seri = serializers.ProfileSerializer(user.profile, data=request.data, partial=True)
            if user_seri.is_valid() & profil_seri.is_valid():
                profil_seri.save()
                user_seri.save()
                r = requests.patch('https://us14.api.mailchimp.com/3.0/lists/7aaf6dec92/members/' + hex_mailchimp,
                                   auth=('tinnifix', os.environ.get('MAILCHIMP_API_KEY', '')),
                                   data=json.dumps({'email_address': user.username,
                                                    'status': 'subscribed',
                                                    'merge_fields':
                                                        {'LNAME': user.last_name,
                                                         'FNAME': user.first_name}
                                                    })
                                   )
                return Response()
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)

        else:
            return Response(status=status.HTTP_401_UNAUTHORIZED)


class AuthView(APIView):
    authentication_classes = (authentication.QuietBasicAuthentication, SessionAuthentication)

    def post(self, request, *args, **kwargs):
        if not request.user.is_anonymous():
            print(request.user)
            login(request, request.user)
            try:
                print('auth')
                print(request.META['HTTP_COOKIE'])
            except:
                print('error - auth')
            print(request.session.session_key)
            retour = serializers.UserSerializer(request.user).data.copy()
            retour.update(
                {'sessionid': request.session.session_key, 'csrf-token': csrf.get_token(request)})
            return Response(retour)
        else:
            print(request.user)
            Response(status=status.HTTP_401_UNAUTHORIZED)

    def delete(self, request, *args, **kwargs):
        logout(request)
        return Response()


class TinnitusEvaluationView(APIView):
    def get(self, request):
        try:
            print('tinni')
            print(request.META['HTTP_COOKIE'])
        except:
            print('error')
        print(request.user)
        evaluation = TinnitusEvaluation.objects.filter(user=request.user)
        eval_seri = serializers.TinnitusEvaluationSerializer(evaluation, many=True)
        return Response(eval_seri.data)

    def post(self, request):
        try:
            print(request.META['HTTP_COOKIE'])
        except:
            print('error - post tinii')
        print(request.user)
        evaluation = TinnitusEvaluation.objects.create(user=request.user)
        formatted_data = transforme(request.data)
        eval_seri = serializers.TinnitusEvaluationSerializer(evaluation, data=formatted_data)
        if eval_seri.is_valid():
            eval_seri.save()
            return Response(eval_seri.data)
        else:
            print(eval_seri.errors)
        return Response(status=status.HTTP_400_BAD_REQUEST)


class SessionView(APIView):
    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            session_entries = Session.objects.filter(user=request.user).order_by('-created_at')
            eval_sessions = serializers.SessionSerializer(session_entries, many=True)
            return Response(eval_sessions.data)

    def post(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            session_entry = Session.objects.create(user=request.user)
            session_seri = serializers.SessionSerializer(session_entry, data=request.data)
            if session_seri.is_valid():
                print("Session Valide !!")
                session_seri.save()
                return Response(session_seri.data)
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)


class ScoreView(APIView):
    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            score_entries = ScoreEntry.objects.filter(user=request.user).order_by('-created_at')
            eval_scores = serializers.ScoreEntrySerializer(score_entries, many=True)
            return Response(eval_scores.data)

    def post(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            score_entry = ScoreEntry.objects.create(user=request.user)
            score_seri = serializers.ScoreEntrySerializer(score_entry, data=request.data)
            if score_seri.is_valid():
                score_seri.save()
                return Response(score_seri.data)
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)


class ObjectiveView(APIView):
    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            objective_entries = ObjectiveEntry.objects.filter(user=request.user).order_by('-created_at')
            objective_seri = serializers.ObjectiveEntrySerializer(objective_entries, many=True)
            return Response(objective_seri.data)

    def post(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            obj_entry = ObjectiveEntry.objects.create(user=request.user)
            obj_seri = serializers.ObjectiveEntrySerializer(obj_entry, data=request.data)
            if obj_seri.is_valid():
                obj_seri.save()
                return Response(obj_seri.data)
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)


class MesureView(APIView):
    def get(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            mesure_entries = MesureEntry.objects.filter(user=request.user).order_by('-created_at')
            mesure_seri = serializers.MesureEntrySerializer(mesure_entries, many=True)
            return Response(mesure_seri.data)

    def post(self, request):
        if request.user.is_anonymous():
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        else:
            mesure_entry = MesureEntry.objects.create(user=request.user)
            formatted_data = transforme(request.data)
            print(formatted_data)
            mesure_seri = serializers.MesureEntrySerializer(mesure_entry, data=formatted_data)
            if mesure_seri.is_valid():
                mesure_seri.save()
                return Response(mesure_seri.data)
            else:
                return Response(status=status.HTTP_400_BAD_REQUEST)


translation_dict = {
    'side': {
        0: 'gauche',
        1: 'droite',
        2: 'deux cotés'
    },
    'temp': {
        0: 'en permanence',
        1: 'par intermittence'
    },
    'hypac': {
        0: 'oui',
        1: 'non'
    },
    'result': {
        0: 'heard',
        1: 'not heard'
    }
}
quals = ['qualFocus', 'qualSleep', 'qualSlack', 'qualWork', 'qualSport', 'qualEat', 'qualSocial']
for label in quals:
    translation_dict[label] = {
        0: 'pas de gêne',
        1: 'gêne',
        2: 'empêche'
    }

import copy


def transforme(data):
    d = copy.deepcopy(data)
    for key in d:
        try:
            d[key] = translation_dict[key][d[key]]
        except KeyError:  # si la donnée n'a pas besoin d'être changée, on n'y touche pas.
            pass

    return d
