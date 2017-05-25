from pylab import figure, axes, pie, plot, title, savefig, show
import numpy as np
import numpy.ma as ma
import matplotlib.pyplot as plt



def principal():
    # Make a square figure and axes
    figure(1, figsize=(6, 6))
    ax = axes([0.1, 0.1, 0.8, 0.8])
    labels = 'Frogs', 'Hogs', 'Dogs', 'Logs'
    fracs = [15, 30, 45, 10]
    explode = (0, 0.05, 0, 0)
    pie(fracs, explode=explode, labels=labels, autopct='%1.1f%%', shadow=True)
    title('Raining Hogs and Dogs', bbox={'facecolor': '0.8', 'pad': 5})


    def f(t):
        return np.exp(-t) * np.cos(2 * np.pi * t)


    t1 = np.arange(0.0, 5.0, 0.1)
    t2 = np.arange(0.0, 5.0, 0.02)
    figure(2)
    plot(t1, f(t1), 'bo', t2, f(t2), 'k')
    figure(3)
    freq = np.arange(100, 20000, 100);
    volume = np.arange(100, 20000, 100);
    bool = np.ones([199, 1]);
    bool[10] = 0;
    bool[50] = 0;
    mfreq = ma.masked_array(freq, mask=bool)
    mvolume = ma.masked_array(volume, mask=bool)
    # calcul des points de la courbe
    # calcul de la courbe
    z = np.polyfit(mfreq, mvolume, 3)
    p = np.poly1d(z)
    p30 = np.poly1d(np.polyfit(mfreq, mvolume, 30))
    xp = np.linspace(100, 20000, 100)
    plot(freq, volume, 'g+')
    plot(mfreq, mvolume, 'bo')
    plot(xp, p(xp), '-', xp, p30(xp), '--')
    plt.xscale('log')
    savefig('./data/foo.pdf')
    savefig('./data/foo.png', bbox_inches='tight')
