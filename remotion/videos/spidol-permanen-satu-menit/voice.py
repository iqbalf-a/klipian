"""Keep the original performance intact. Insert time for the three visual tests."""
import sys
import wave
from pathlib import Path

def assemble(source: Path, destination: Path):
    with wave.open(str(source), "rb") as wav:
        rate = wav.getframerate()
        assert wav.getsampwidth() == 2 and wav.getnchannels() == 1
        with wave.open(str(destination), "wb") as out:
            out.setparams(wav.getparams())
            for position, gap in [(18.66, 12), (26.68, 6)]:
                out.writeframes(wav.readframes(round(position * rate) - wav.tell()))
                out.writeframes(bytes(gap * rate * 2))
            out.writeframes(wav.readframes(wav.getnframes() - wav.tell()))
            out.writeframes(bytes((60 * rate - out.tell()) * 2))

if __name__ == "__main__":
    assemble(Path(sys.argv[1]), Path(sys.argv[2]))
