import os
import wave

import numpy as np
from pydub import AudioSegment

# WAV file configuration
nchannels = 1
sampwidth = 2  # ça va jouer sur les int qui vont être encodés en short, double, etc.
comptype = "NONE"
compname = "not compressed"
framerate = 44100.0  # nombre de samples par seconde
amp_multiplier = (2 ** (sampwidth * 8)) / 3
duration = 15
nframes = int(duration * framerate)


def generer_wav(filename, son):
    # génération de l'audio comme une liste normalisée (entre -1 et 1)
    son_formatted = np.int16(son * amp_multiplier)

    # création du fichier WAV
    wav_parameters = (nchannels, sampwidth, framerate, nframes, comptype, compname)
    wav_file = wave.open(filename, 'w')
    wav_file.setparams(wav_parameters)
    wav_file.writeframes(son_formatted)
    wav_file.close()


def fftnoise(f):
    f = np.array(f, dtype='complex')
    Np = (len(f) - 1) // 2
    phases = np.random.rand(Np) * 2 * np.pi
    phases = np.cos(phases) + 1j * np.sin(phases)
    f[1:Np + 1] *= phases
    f[-1:-1 - Np:-1] = np.conj(f[1:Np + 1])
    return np.fft.ifft(f).real


def band_limited_noise(min_freq, max_freq, samples, samplerate):
    freqs = np.abs(np.fft.fftfreq(samples, 1 / samplerate))
    f = np.zeros(samples)
    idx = np.where(np.logical_and(freqs >= min_freq, freqs <= max_freq))[0]
    f[idx] = 1
    return (fftnoise(f))


def normalize(liste):
    m = max(abs(min(liste)), abs(max(liste)))
    return np.asarray(liste) / m


from config import settings
import random, string

rand_str = lambda n: ''.join([random.choice(string.hexdigits) for i in range(n)])


def launch_script(id, central_frequency):
    path = settings.BASE_DIR + '/client/audio/'  # A changer en /static/audio/ sur la prod.
    key1, key2 = rand_str(5), rand_str(5)
    filename_wav = path + key1 + str(id) + key2 + '.wav'
    son = band_limited_noise(7 / 10 * central_frequency, 9 / 10 * central_frequency, nframes, framerate)
    son = normalize(son)
    generer_wav(filename_wav, son)
    song = AudioSegment.from_wav(filename_wav)
    song.export(path + key1 + str(id) + key2 + '.mp3', format='mp3')

    os.remove(filename_wav)

    return (key1 + str(id) + key2 + '.mp3')  # The filename.
