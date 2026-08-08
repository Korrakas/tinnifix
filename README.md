# TinniFix

> **2017 project / 2026 post-hoc documentation**
>
> TinniFix was one of the first prototypes developed at Immersive Therapy, a digital therapeutics startup founded by Lilian Delaveau. It was the first software implementation of the scientific and product principles that later shaped Diapason, the company's tinnitus care application, which went on to support more than 100,000 patients.
>
> The repository was sanitized in 2026 to remove legacy credentials, contact details, generated user audio and assets unsuitable for redistribution. Apart from this cleanup and the present documentation, the code remains close to its original 2017 state.

## Scientific basis

TinniFix was built from research on tinnitus sound therapy and Tinnitus Retraining Therapy (TRT).

Jastreboff's neurophysiological model describes tinnitus burden as more than the perception of a sound. Auditory activity interacts with the limbic and autonomic nervous systems; when the signal acquires negative meaning and salience, this reaction can reinforce attention to it. TRT translates this model into a clinical approach combining structured education with controlled sound exposure, with habituation of the reaction to tinnitus followed by habituation of its perception as the central objective.

Sound therapy covers several forms of acoustic stimulation, including low-level broadband sound, amplification and signals adapted to the patient's tinnitus profile. Its role within TRT is not simply to mask tinnitus, but to reduce its contrast and salience while supporting habituation.

This research established a broader direction that remains central to tinnitus care: combining acoustic intervention, patient education, behavioral support and longitudinal outcome measurement. Clinical guidelines recognize sound therapy as a management option, and more recent comparative work has reinforced the value of multimodal and personalized approaches.

## From research to a digital product

TinniFix translated these principles into an autonomous web application. The prototype combined:

- characterization of the user's tinnitus, including perceived frequency and intensity;
- generation of an individualized acoustic stimulus;
- therapeutic and educational content;
- repeated exposure through serious games;
- sessions, objectives, scores and progress measurements.

The sound engine generated a short band-limited noise signal from a frequency band derived from the user's reported tinnitus frequency. The games were designed to make repeated interaction with therapeutic sound more engaging and easier to integrate into daily use.

These foundations were subsequently developed into Diapason: a fuller care pathway combining validated therapeutic methods, personalization and serious-game design.

## Implementation

The prototype uses an AngularJS client, a Django REST backend, NumPy and pydub for sound generation, and Phaser for the serious games. The repository contains more than 580 commits made between March and September 2017, covering the progression from the initial architecture to assessment, audio generation, games, dashboards and deployment.

The dependencies and setup reflect the state of the project in 2017. This repository documents the original prototype rather than the later production application.

## Team

TinniFix was developed within Immersive Therapy by:

- Lilian Delaveau (`Korrakas`) — founder of Immersive Therapy and contributor;
- David Boivent (`Isurith`) — web development.

The original Git history is retained for detailed attribution.

## References

- Jastreboff, P. J. (1990). [*Phantom auditory perception (tinnitus): mechanisms of generation and perception*](https://doi.org/10.1016/0168-0102%2890%2990031-9). Neuroscience Research, 8(4), 221–254.
- Jastreboff, P. J., & Jastreboff, M. M. (2000). [*Tinnitus Retraining Therapy (TRT) as a method for treatment of tinnitus and hyperacusis patients*](https://pubmed.ncbi.nlm.nih.gov/10755812/). Journal of the American Academy of Audiology, 11(3), 162–177.
- Tunkel, D. E., et al. (2014). [*Clinical practice guideline: tinnitus*](https://doi.org/10.1177/0194599814545325). Otolaryngology–Head and Neck Surgery, 151(2 Suppl), S1–S40.
- Scherer, R. W., Formby, C., et al. (2019). [*Effect of Tinnitus Retraining Therapy vs Standard of Care on Tinnitus-Related Quality of Life: A Randomized Clinical Trial*](https://doi.org/10.1001/jamaoto.2019.0821). JAMA Otolaryngology–Head & Neck Surgery, 145(7), 597–608.
- Lu, T., et al. (2024). [*Non-invasive treatments improve patient outcomes in chronic tinnitus: a systematic review and network meta-analysis*](https://doi.org/10.1016/j.bjorl.2024.101438). Brazilian Journal of Otorhinolaryngology, 90(4), 101438.
