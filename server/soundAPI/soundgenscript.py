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
duration = 10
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


def band_limited_noise(min_freq, max_freq, samples=1024, samplerate=1):
    freqs = np.abs(np.fft.fftfreq(samples, 1 / samplerate))
    f = np.zeros(samples)
    idx = np.where(np.logical_and(freqs >= min_freq, freqs <= max_freq))[0]
    f[idx] = 1
    print(f)
    return (fftnoise(f))


def normalize(liste):
    m = max(abs(min(liste)), abs(max(liste)))
    print(m)
    return np.asarray(liste) / m

from matplotlib import pyplot as plt

def launch_script():
    filename = '../test.wav'
    central_frequency = 6000  # en Hz
    son = band_limited_noise(7 / 10 * central_frequency, 9 / 10 * central_frequency)
    generer_wav(filename, son)
    #song = AudioSegment.from_wav(filename)
    #song.export(filename + '.mp3', format='mp3')
launch_script()