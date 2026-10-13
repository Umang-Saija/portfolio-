"""Fit the papercut film to a voiceover take.

usage: python3 voice-timing.py <voice.mp3|wav> <out-dir> [--film cent|agent]

Finds the spoken phrases in the take by its pauses (one phrase per sentence of the script below), places each scene's
phrases just after that scene's paper wipe, and lengthens a scene where its lines need more room than the film gave it.
Writes <out-dir>/voice.wav (the voice on the film's timeline, 48 kHz mono) and papercut-timing.json next to this script,
which papercut.html reads to stretch its scenes and time its captions.
"""

import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48000
HERE = Path(__file__).parent

# Each film: its script, one entry per phrase (the scene it belongs to and its caption, <b> marks the highlight), where
# its scenes start as designed (film seconds), and the timing file the film page reads.
CENT_LINES = [
    (1, 'Every checkout ends with a receipt.'),
    (1, 'This one is wrong by <b>one cent</b>.'),
    (2, 'Split $10 across three lines.'),
    (2, 'Round each one…'),
    (2, '…and a cent falls out.'),
    (2, 'Nine ninety-nine: <b>$9.99</b>.'),
    (3, 'The cart and the ERP both do the maths right.'),
    (3, 'Just not in the <b>same place</b>.'),
    (4, 'Across 10,000 orders, about <b>one in three</b> disagree.'),
    (5, 'A tester doesn’t round the problem away.'),
    (5, 'We go and <b>find the cent</b>.'),
    (6, 'Give the leftover cent to one line, <b>on purpose</b>.'),
    (6, 'Then test that <b>every system agrees</b>.'),
    (7, 'Where did the cent go?'),
    (7, 'Read the field note at <b>umangsaija.in/blog</b>'),
]
AGENT_LINES = [
    (1, 'Ask an AI agent the same question twice…'),
    (1, '…and you get two different answers. <b>Both can be right.</b>'),
    (2, 'So a test that wants <b>one exact sentence</b>…'),
    (2, '…fails good answers all day.'),
    (3, 'Test what must be true instead.'),
    (3, 'The order number, the right date, a next step, and <b>no made-up policy</b>.'),
    (4, 'Then try to break it on purpose.'),
    (4, 'Hidden instructions, fake urgency, <b>questions it should refuse</b>.'),
    (5, 'And don’t trust the sentence. <b>Check the action.</b>'),
    (5, 'It said “refund issued”. Did it ever call the refund tool?'),
    (6, 'Run every test many times.'),
    (6, 'Nine in ten a run passes eight in a row <b>less than half the time</b>.'),
    (7, 'How to test an AI agent.'),
    (7, 'Read the field note at <b>umangsaija.in/blog</b>'),
]
FILMS = {
    'cent': {'lines': CENT_LINES, 'design': [0.0, 5.5, 11.0, 17.0, 23.0, 28.5, 33.0, 37.5], 'out': 'papercut-timing.json'},
    'agent': {'lines': AGENT_LINES, 'design': [0.0, 6.5, 12.5, 19.5, 26.5, 33.5, 40.5, 46.0], 'out': 'agent-timing.json'},
}
LEAD = [0.45, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]   # seconds from a scene's cut to its first word (the wipe clears at +0.34)
TAIL = 0.45                                     # silence before the next wipe starts
END_HOLD = 1.4                                  # the end card stays up after the last word


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768


def chunks(x, floor_db=-38, min_gap=0.12):
    """Every stretch of speech in the take, split at any pause of min_gap seconds or more."""
    hop = int(0.01 * SR)
    frames = x[: len(x) // hop * hop].reshape(-1, hop)
    loud = np.sqrt(np.mean(frames ** 2, axis=1)) > 10 ** (floor_db / 20)
    spans, start, quiet = [], None, 0
    for i, v in enumerate(loud):
        if v:
            if start is None:
                start = i
            quiet = 0
        elif start is not None:
            quiet += 1
            if quiet * hop / SR >= min_gap:
                spans.append((start * hop / SR, (i - quiet + 1) * hop / SR))
                start, quiet = None, 0
    if start is not None:
        spans.append((start * hop / SR, len(loud) * hop / SR))
    return spans


def spoken_len(html):
    """How long a line takes to say, in characters of its words (tags and punctuation stripped)."""
    import re
    return max(1, len(re.sub(r'[^A-Za-z0-9 ]', '', re.sub(r'<[^>]+>', '', html))))


def phrases(x, lines, pad=0.04):
    """
    Group the take's speech chunks into one phrase per script line. A narrator pauses at full stops and commas as well
    as between lines, so the longest pauses alone can split a line in two. Instead, choose the grouping whose phrase
    lengths best match the lines' lengths in characters, preferring real pauses at the line breaks (dynamic programming
    over contiguous groups).
    """
    sp = chunks(x)
    n, want = len(sp), len(lines)
    if n < want:
        return [(max(0, a - pad), b + pad) for a, b in sp]
    weights = [spoken_len(t) for _, t in lines]
    speech = sum(b - a for a, b in sp)
    rate = speech / sum(weights)                     # seconds of speech per character, for this take
    INF = float('inf')
    best = [[INF] * (want + 1) for _ in range(n + 1)]
    back = [[0] * (want + 1) for _ in range(n + 1)]
    best[0][0] = 0.0
    for k in range(1, want + 1):
        for j in range(k, n - (want - k) + 1):
            for i in range(k - 1, j):
                if best[i][k - 1] == INF:
                    continue
                dur = sp[j - 1][1] - sp[i][0]
                exp = weights[k - 1] * rate
                cost = ((dur - exp) / exp) ** 2
                if j < n:
                    cost -= 0.6 * (sp[j][0] - sp[j - 1][1])  # a longer pause after the phrase is a likelier line break
                if best[i][k - 1] + cost < best[j][k]:
                    best[j][k] = best[i][k - 1] + cost
                    back[j][k] = i
    out, j = [], n
    for k in range(want, 0, -1):
        i = back[j][k]
        out.append((max(0, sp[i][0] - pad), min(len(x) / SR, sp[j - 1][1] + pad)))
        j = i
    return out[::-1]


def main():
    src, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    film = FILMS[sys.argv[sys.argv.index('--film') + 1] if '--film' in sys.argv else 'cent']
    LINES, DESIGN = film['lines'], film['design']
    x = load(src)
    found = phrases(x, LINES)
    if len(found) != len(LINES):
        sys.exit(f'found {len(found)} phrases in the take, the script has {len(LINES)}: adjust floor_db/min_gap, or re-record with clear pauses')

    groups = {s: [p for p, (sc, _) in zip(found, LINES) if sc == s] for s in range(1, 8)}
    design_len = [DESIGN[i + 1] - DESIGN[i] for i in range(7)]
    out_start, out_len = [], []
    t = 0.0
    for i in range(7):
        g = groups[i + 1]
        speech = g[-1][1] - g[0][0]
        need = LEAD[i] + speech + (END_HOLD if i == 6 else TAIL)
        length = max(design_len[i], need) if i != 3 else max(need, design_len[i] - 0.4)
        out_start.append(round(t, 3))
        out_len.append(round(length, 3))
        t += length
    total = round(t, 3)

    voice = np.zeros(int((total + 0.2) * SR))
    captions = []
    for i, (span, (scene, text)) in enumerate(zip(found, LINES)):
        g = groups[scene]
        at = out_start[scene - 1] + LEAD[scene - 1] + (span[0] - g[0][0])
        seg = x[int(span[0] * SR): int(span[1] * SR)]
        j = int(at * SR)
        voice[j: j + len(seg)] += seg
        nxt = found[i + 1][0] - span[0] if i + 1 < len(found) and LINES[i + 1][0] == scene else None
        end = at + (nxt if nxt else (span[1] - span[0]) + 0.35)
        captions.append({'from': round(at - 0.05, 3), 'to': round(end - 0.04, 3), 'html': text})

    out_dir.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_dir / 'voice.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(voice, -1, 1) * 32767).astype(np.int16).tobytes())
    timing = {
        'source': src.name, 'duration': total,
        'scenes': [{'film': DESIGN[i], 'filmLen': design_len[i], 'start': out_start[i], 'len': out_len[i]} for i in range(7)],
        'captions': captions,
    }
    (HERE / film['out']).write_text(json.dumps(timing, indent=1, ensure_ascii=False) + '\n')
    print(f'{len(found)} phrases; film {total:.2f}s; scenes ' + ', '.join(f'{s:.2f}+{l:.2f}' for s, l in zip(out_start, out_len)))


if __name__ == '__main__':
    main()
