"""Build per-lesson word boundaries locally with fugashi 1.5.2 and unidic-lite 1.0.8.

Keep authored notes, structural tags and inflection endings. Source sentences,
translations, recording paths and word stems stay in their existing files.
"""
import argparse
import json
import os
import re
from pathlib import Path

from fugashi import Tagger

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'data' / 'grammar-notes'


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def surface(tokens):
    return ''.join(part if isinstance(part, str) else
                   surface(part['tokens']) if 'tokens' in part else part['text']
                   for part in tokens)


def fingerprint(text):
    # The browser computes the same index on the Japanese text without ruby.
    code = 2166136261
    for char in text:
        code = ((code ^ ord(char)) * 16777619) & 0xffffffff
    return f'{len(text)}-{code:08x}'


def questions(items):
    for item in items:
        for value in [item.get('prompt'), *item.get('choices', item.get('options', [])),
                      item.get('explanationZh'), item.get('explain')]:
            if not isinstance(value, str):
                continue
            # Japanese embedded in a Chinese explanation can be a separate tap target.
            for quote in re.findall(r'「([^」]+)」', value):
                if re.search('[ぁ-ヿ]', quote):
                    yield 'feedback', quote
            if re.search('[ぁ-ヿ]', value) and '「' not in value:
                yield 'question', value


def passages(lesson, private, manifest):
    def asset(key):
        path = (private / manifest['assets'][key]['file']).resolve()
        if not path.is_relative_to(private):
            raise ValueError('Unexpected source path')
        return read(path)

    key = Path(lesson['reading']).stem
    entry = manifest['lessons'][key]
    reading = entry['reading']
    learning = asset(reading['learningId'])
    yield 'reading-title', learning.get('title') or reading['pages'][0]['label']
    for page in reading['pages']:
        study = asset(page['studyId'])
        for block in study['blocks']:
            yield 'paragraph', ''.join(surface(sentence['tokens']) for sentence in block['sentences'])
            for sentence in block['sentences']:
                yield 'reading', surface(sentence['tokens'])
    yield from questions(learning['questions'])

    dialogue = read(private / f"year{lesson['schoolYear']}" / f"l{lesson['lesson']:02}" / 'listening-v1.json')
    yield 'listening-title', dialogue['title']
    for scene in dialogue['scenes']:
        yield 'scene', scene.get('setting') or scene.get('label')
        for line in scene['lines']:
            yield 'listening', surface(line['tokens'])
    for item in dialogue['focusExpressions']:
        yield 'focus', item.get('jp') or item.get('phrase')
    yield from questions(dialogue.get('comprehension', []))
    for section in dialogue.get('part2', {}).get('sections', []):
        yield from questions(section['questions'])

    original = read(ROOT / lesson['reading'])
    yield 'original-title', original['title']
    for paragraph in original['paragraphs']:
        yield 'original', paragraph['ja']
    yield from questions(original['questions'])
    for grammar in read(ROOT / lesson['grammar']):
        for example in grammar.get('examples', []):
            yield 'example', example['ja']


def ending(word):
    # Reconstruct dictionary forms from the visible stem and a kana ending.
    base = word.feature.orthBase or word.surface
    common = os.path.commonprefix((word.surface, base))
    suffix = base[len(common):]
    if not common or not re.fullmatch('[ぁ-ん]{0,3}', suffix):
        return 0, ''
    return len(word.surface) - len(common), suffix


def build_lesson(lesson, private, manifest, tagger):
    tags = {}
    sentences = {}
    seen = {}
    paragraphs = {}
    targets = set()
    current_block = None
    for kind, text in passages(lesson, private, manifest):
        if not text:
            continue
        key = fingerprint(text)
        if kind == 'paragraph':
            current_block = paragraphs.setdefault(key, [])
            offset = 0
        elif kind == 'reading':
            current_block.append([offset, key])
            offset += len(text.encode('utf-16-le')) // 2
        if kind in ('reading-title', 'reading', 'listening-title', 'listening', 'original-title', 'original'):
            targets.add(key)
        if key in seen:
            if seen[key] != text:
                raise ValueError('Conflicting sentence fingerprints')
            continue
        seen[key] = text
        parts = []
        cursor = 0
        for word in tagger(text):
            start = text.index(word.surface, cursor)
            cursor = start + len(word.surface)
            f = word.feature
            tag = (f.pos1, f.pos2, f.cType, f.cForm, *ending(word))
            tag_id = tags.setdefault(tag, len(tags))
            parts.extend([start, cursor, tag_id])
        sentences[key] = parts
    key = Path(lesson['reading']).stem
    # Keep authored commentary intact across rebuilds. A changed source must
    # be reviewed rather than silently reattaching a note by sentence number.
    previous = OUTPUT / (key + '.json')
    focus = read(previous).get('focus', {}) if previous.exists() else {}
    if focus.keys() != targets:
        raise ValueError(f'{key}: review annotations for missing or changed source sentences')
    for anchor, (start, end, note, *reference) in focus.items():
        if reference and (len(reference) != 1 or not re.fullmatch(r'y[1-4]-l\d{1,2}-g\d{3}', reference[0])):
            raise ValueError(f'{key}: invalid grammar reference at {anchor}')
        if not (0 <= start < end <= len(seen[anchor].encode('utf-16-le')) // 2 and note.strip()):
            raise ValueError(f'{key}: invalid annotation at {anchor}')
    paragraphs = {key: spans for key, spans in paragraphs.items() if len(spans) > 1}
    return dict(lesson=key, tags=list(tags), sentences=sentences, paragraphs=paragraphs, focus=focus)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--private-root', type=Path, default=os.getenv('JP_STUDY_PRIVATE_ROOT')
                        or Path(os.getenv('LOCALAPPDATA', '.')) / 'JapaneseStudy' / 'private')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    private = args.private_root.resolve()
    source = read(private / 'manifest.json')
    tagger = Tagger()
    lessons = [lesson for lesson in read(ROOT / 'data/manifest.json')['lessons'] if lesson['book'] == '中級 I']
    results = [build_lesson(lesson, private, source, tagger) for lesson in lessons]
    if not args.check:
        OUTPUT.mkdir(exist_ok=True)
    for result in results:
        path = OUTPUT / (result['lesson'] + '.json')
        if args.check:
            if read(path) != json.loads(json.dumps(result)):
                raise ValueError(f'{path.name} needs a fresh word index')
        else:
            # Keep each authored annotation on its own line for editing and
            # review without expanding thousands of numeric token offsets.
            def compact(value):
                return json.dumps(value, ensure_ascii=False, separators=(',', ':'))
            index = [f'  "{k}":{compact(v)}' for k, v in result.items() if k != 'focus']
            notes = [f'    "{k}":{compact(v)}' for k, v in result['focus'].items()]
            index.append('  "focus":{\n' + ',\n'.join(notes) + '\n  }')
            path.write_text('{\n' + ',\n'.join(index) + '\n}\n', encoding='utf-8', newline='\n')
        print(path.stem, len(result['sentences']), 'unique texts')


if __name__ == '__main__':
    main()
