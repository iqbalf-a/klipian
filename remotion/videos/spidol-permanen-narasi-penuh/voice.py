"""Prepare the 54.61 s Google AI Studio take. No stretching or removed samples."""
import sys
import wave
from pathlib import Path

# Breaths between complete phrases. The final pause gives viewers time to guess.
GAPS = [(19.36, .45), (26.69, .50), (36.75, .36), (41.54, 1.40), (48.96, .58), (52.05, 1.40)]

def assemble(source: Path, target: Path):
    with wave.open(str(source), 'rb') as wav:
        rate = wav.getframerate()
        assert wav.getnchannels() == 1 and wav.getsampwidth() == 2
        assert wav.getnframes() == round(54.61 * rate)
        with wave.open(str(target), 'wb') as out:
            out.setparams(wav.getparams())
            for at, seconds in GAPS:
                out.writeframes(wav.readframes(round(rate * at) - wav.tell()))
                out.writeframes(bytes(round(rate * seconds) * 2))
            out.writeframes(wav.readframes(wav.getnframes() - wav.tell()))
            assert out.tell() == round(rate * 59.3)
            out.writeframes(bytes(round(rate * .7) * 2))

if __name__ == '__main__':
    assemble(Path(sys.argv[1]), Path(sys.argv[2]))
