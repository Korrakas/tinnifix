import collections
import datetime

import matplotlib.pyplot as plt
from pylab import figure, plot, title, savefig


class StimulusReponse:
    def __init__(self, f, v, b):
        self.freq = f
        self.vol = v
        self.entendu = b


class Audiogramme:
    def __init__(self):
        self.listSr = []
        self.dict = {}

    def addSr(self, sr):
        self.listSr.append(sr)

    def computeCurve(self):
        for sr in self.listSr:
            if sr.entendu == True:
                if sr.freq in self.dict:
                    if self.dict[sr.freq] > sr.vol:
                        self.dict[sr.freq] = sr.vol
                else:
                    self.dict[sr.freq] = sr.vol
        self.dict = collections.OrderedDict(sorted(self.dict.items()))

    # methode d'aide a la creation
    def passTrue(self, f, v):
        for sr in self.listSr:
            if sr.freq == f and sr.vol == v:
                sr.entendu = True

    # methodes d'affichage
    def plotSr(self):
        for sr in self.listSr:
            # print(str(sr.freq) + " " + str(sr.vol) + " " + str(sr.entendu))
            if sr.entendu:
                plot(sr.freq, sr.vol, 'go')
            else:
                plot(sr.freq, sr.vol, 'rx')

    def plotCurve(self):
        figure(1)
        title('Audiogramme', bbox={'facecolor': '0.8', 'pad': 5})
        x = []
        y = []
        for f in self.dict:
            print(str(f) + " " + str(self.dict[f]))
            x.append(f)
            y.append(self.dict[f])
        plot(x, y)
        plt.xscale('log')
        plt.gca().invert_yaxis()

    def saveCurve(self):
        now = datetime.datetime.now()
        filename = "audiogramme_" + str(now.day) + '_' + str(now.hour) + ':' + str(now.minute) + ':' + str(now.second)
        savefig('./data/'+filename+'.png', bbox_inches='tight')
        plt.close()
        # savefig('./data/foo.pdf', bbox_inches='tight')


def launch(formatted_data):
    a = Audiogramme()
    # un exemple de data
    listFreq = []
    listVolume = []
    for key in formatted_data:
        listFreq.append(formatted_data[key]["f"])
        listVolume.append(formatted_data[key]["i"])
    for f in listFreq:
        for v in listVolume:
            a.addSr(StimulusReponse(f, v, False))
    for key in formatted_data:
        a.passTrue(formatted_data[key]["f"], formatted_data[key]["i"])
    # affichage des points
    a.plotSr()
    # calcul de la courbe
    a.computeCurve()
    # affichage de la courbe
    a.plotCurve()
    # save curve
    a.saveCurve()


if __name__ == '__main__':
    test_data = {'1': {'f': 200, 'h': 'False', 'i': 3}, '2': {'f': 200, 'h': 'False', 'i': 2},
                 '4': {'f': 300, 'h': 'False', 'i': 3}, '3': {'f': 200, 'h': 'False', 'i': 3},
                 '0': {'f': 200, 'h': 'False', 'i': 3}}
    launch(test_data)
