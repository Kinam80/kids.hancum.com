#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
check_sync.py — kids.hancum.com '골든 싱크 규격' 배포 전 자동 검증기 (v3.2.50)

templates/sync-template.json 의 4계층(목소리 → 글자 → 글자 흐르는 색깔 → 율동/입모양)이
실제 데이터(js/data.js)와 실제 파일(mp3/mp4/webp)에서 어긋나지 않는지 검사한다.

검사 항목
  [1] 선생님 인사 (greeting)
      · helloAudio(KO/EN)·helloVideo(KO/EN) 파일 존재
      · 립싱크 영상 길이 == 인사 음원 길이 (프레임 반올림 1/24초 이내)
      · 립싱크 영상은 무음(오디오 스트림 없음) — 목소리는 <audio> 하나만 마스터
  [2] 동요·자장가 (song, 30곡 × KO/EN)
      · 음원 파일 존재
      · lines(가사 줄 수) == times 길이 == timesEn 길이 == dance.cues 길이(율동 있는 곡)
      · times / timesEn: 유한값은 엄격히 증가, 마지막 줄 시각 <= 실제 MP3 길이
      · times == null 은 레거시로 WARN 집계(고치지 않고 그대로 보고)
      · 율동 클립 action 이 danceClips 에 있고 mp4·webp 파일 존재
  [3] 안전동화 (story, 10편 × KO/EN)
      · 음원·컷 이미지 파일 존재, starts/startsEn 증가, total/totalEn <= MP3 길이
  [4] 공용 에셋 (teacher frames · danceClips 파일)
  [5] 싱크 계약 파일 존재: templates/sync-template.json · docs/SYNC_SPEC.md · scripts/build_teacher_lipsync.py

종료 코드: 0 = PASS(치명 오류 0) · 1 = FAIL

실행:  python3 scripts/check_sync.py [--json report.json]
"""
import os, sys, json, argparse, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DUR_TOL = 1.0 / 24 + 0.02      # 프레임 반올림 + 여유 (약 0.062초)
TIME_TOL = 0.02                # 마지막 줄 시각 허용 오차


def strip_query(p):
    return (p or '').split('?')[0]


def load_data(root):
    with open(os.path.join(root, 'js', 'data.js'), encoding='utf-8') as f:
        src = f.read()
    i = src.index('window.KIDS_DATA =') + len('window.KIDS_DATA =')
    body = src[i:].strip()
    if body.endswith(';'):
        body = body[:-1]
    return json.loads(body)


_dur_cache = {}
def media_info(root, rel):
    """ffprobe 로 (duration, has_audio_stream) 반환. 파일이 없으면 None."""
    path = os.path.join(root, strip_query(rel))
    if path in _dur_cache:
        return _dur_cache[path]
    if not os.path.exists(path):
        _dur_cache[path] = None
        return None
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type',
                        '-of', 'json', path], capture_output=True, text=True)
    if r.returncode != 0:
        _dur_cache[path] = None
        return None
    j = json.loads(r.stdout or '{}')
    dur = float(j.get('format', {}).get('duration', 0) or 0)
    has_audio = any(s.get('codec_type') == 'audio' for s in j.get('streams', []))
    _dur_cache[path] = (dur, has_audio)
    return _dur_cache[path]


def is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


class Report:
    def __init__(self):
        self.fails = []
        self.warns = []
        self.lines = []

    def fail(self, msg):
        self.fails.append(msg)

    def warn(self, msg):
        self.warns.append(msg)

    def info(self, msg):
        self.lines.append(msg)
        print(msg)


def check_greeting(root, D, rep):
    print('\n[1] 선생님 인사 립싱크 (greeting)')
    t = D.get('teacher') or {}
    audio = t.get('helloAudio') or {}
    video = t.get('helloVideo') or {}
    for lang in ('ko', 'en'):
        a, v = audio.get(lang), video.get(lang)
        if not a:
            rep.fail('teacher.helloAudio.%s 없음' % lang); continue
        if not v:
            rep.fail('teacher.helloVideo.%s 없음' % lang); continue
        ai = media_info(root, a)
        vi = media_info(root, v)
        if ai is None:
            rep.fail('인사 음원 파일 없음: %s' % a); continue
        if vi is None:
            rep.fail('인사 립싱크 영상 파일 없음: %s' % v); continue
        adur, vdur, vhas_audio = ai[0], vi[0], vi[1]
        delta = abs(vdur - adur)
        ok = True
        if delta > DUR_TOL:
            rep.fail('%s 인사 영상 길이(%.3fs) != 음원 길이(%.3fs) Δ%.3fs' % (lang.upper(), vdur, adur, delta)); ok = False
        if vhas_audio:
            rep.fail('%s 인사 립싱크 영상에 오디오 스트림이 있음(무음이어야 함): %s' % (lang.upper(), v)); ok = False
        # 레거시 경로(assets/teacher_hello.mp4)가 KO 복사본과 같은지
        if lang == 'ko':
            legacy = os.path.join(root, 'assets', 'teacher_hello.mp4')
            if not os.path.exists(legacy):
                rep.warn('레거시 경로 assets/teacher_hello.mp4 없음')
            elif os.path.getsize(legacy) != os.path.getsize(os.path.join(root, strip_query(v))):
                rep.warn('assets/teacher_hello.mp4 크기가 teacher_hello_ko.mp4 와 다름(복사본 갱신 필요)')
        rep.info('    %s: 음원 %.3fs ↔ 영상 %.3fs (Δ%.3fs) · 무음 %s · 파일 %d B · %s'
                 % (lang.upper(), adur, vdur, delta, 'OK' if not vhas_audio else 'FAIL', os.path.getsize(os.path.join(root, strip_query(v))), 'PASS' if ok else 'FAIL'))
    # 인사말 문구(글자 계층) 존재
    ht = t.get('helloText') or {}
    for lang in ('ko', 'en'):
        if not ht.get(lang):
            rep.fail('teacher.helloText.%s 없음' % lang)


def check_songs(root, D, rep):
    print('\n[2] 동요·자장가 (song) — 4계층: 목소리·글자 전환·카라오케 스윕·율동 클립')
    lists = D.get('lists') or {}
    clips = D.get('danceClips') or {}
    total = 0
    ok = 0
    warn_songs = []
    null_total = {'ko': 0, 'en': 0}
    dance_songs = 0
    for corner, items in lists.items():
        for item in items:
            total += 1
            sid = item.get('id', '?')
            lines = sum(len(sec.get('lines', [])) for sec in item.get('sections', []))
            item_ok = True
            # 글자 계층: 한/영 문구가 모든 줄에 있는지
            for sec in item.get('sections', []):
                for ln in sec.get('lines', []):
                    for lang in ('ko', 'en'):
                        if not ln.get(lang):
                            rep.fail('%s/%s 가사 %s 문구 없음' % (corner, sid, lang.upper())); item_ok = False
            # 율동 계층: cues 1:1
            dance = item.get('dance') or {}
            cues = dance.get('cues') or []
            if cues:
                dance_songs += 1
                if len(cues) != lines:
                    rep.fail('%s/%s dance.cues %d개 != 가사 %d줄 (1:1 아님)' % (corner, sid, len(cues), lines)); item_ok = False
                for ci, cue in enumerate(cues):
                    act = cue.get('action')
                    clip = clips.get(act)
                    if not clip:
                        rep.fail('%s/%s cue[%d] action "%s" 이 danceClips 에 없음' % (corner, sid, ci, act)); item_ok = False; continue
                    for key in ('src', 'poster'):
                        p = strip_query(clip.get(key))
                        if not p or not os.path.exists(os.path.join(root, p)):
                            rep.fail('%s/%s cue[%d] 클립 %s 없음: %s' % (corner, sid, ci, key, clip.get(key))); item_ok = False
            # 목소리 + 시각 계층
            for lang, key in (('ko', 'times'), ('en', 'timesEn')):
                a = (item.get('audio') or {}).get(lang)
                if not a:
                    rep.fail('%s/%s audio.%s 없음' % (corner, sid, lang)); item_ok = False; continue
                ai = media_info(root, a)
                if ai is None:
                    rep.fail('%s/%s 음원 파일 없음: %s' % (corner, sid, a)); item_ok = False; continue
                dur = ai[0]
                ts = item.get(key)
                if not isinstance(ts, list):
                    rep.fail('%s/%s %s 배열 없음' % (corner, sid, key)); item_ok = False; continue
                if len(ts) != lines:
                    rep.fail('%s/%s %s %d개 != 가사 %d줄' % (corner, sid, key, len(ts), lines)); item_ok = False
                nulls = 0
                prev = None
                max_t = None
                for i, tv in enumerate(ts):
                    if tv is None:
                        nulls += 1
                        continue
                    if not is_num(tv):
                        rep.fail('%s/%s %s[%d] 숫자 아님: %r' % (corner, sid, key, i, tv)); item_ok = False; continue
                    if tv < 0:
                        rep.fail('%s/%s %s[%d]=%.2f 음수' % (corner, sid, key, i, tv)); item_ok = False
                    if prev is not None and tv <= prev:
                        rep.fail('%s/%s %s[%d]=%.2f 가 이전 %.2f 보다 증가하지 않음(비단조)' % (corner, sid, key, i, tv, prev)); item_ok = False
                    if tv > dur + TIME_TOL:
                        rep.fail('%s/%s %s[%d]=%.2f 가 음원 길이 %.2fs 초과' % (corner, sid, key, i, tv, dur)); item_ok = False
                    prev = tv
                    max_t = tv
                if nulls:
                    null_total[lang] += nulls
                    warn_songs.append('%s/%s %s null %d개(레거시 유지)' % (corner, sid, key, nulls))
                    rep.warn('%s/%s %s null %d개 — 레거시로 그대로 유지(해당 줄은 전환 없음)' % (corner, sid, key, nulls))
                # 카라오케 스윕(3계층) 구간 검산: 각 유효 줄 → 다음 유효 줄(마지막은 곡 끝 dur)
                valid = [i for i, tv in enumerate(ts) if is_num(tv)]
                sweep_ok = 0
                for k, i in enumerate(valid):
                    start = ts[i]
                    end = ts[valid[k + 1]] if k + 1 < len(valid) else dur
                    if end > start:
                        sweep_ok += 1
                    else:
                        rep.fail('%s/%s %s[%d] 스윕 구간 역전(%.2f→%.2f)' % (corner, sid, key, i, start, end)); item_ok = False
                if not valid:
                    rep.fail('%s/%s %s 유효 시각 0개' % (corner, sid, key)); item_ok = False
            # v3.2.33 선택형 정밀 싱크(있을 때만 검산): lineEnds/lineEndsEn · wordTimes/wordTimesEn
            tight = 0
            for ek, wk, tk in (('lineEnds', 'wordTimes', 'times'), ('lineEndsEn', 'wordTimesEn', 'timesEn')):
                ends = item.get(ek); words = item.get(wk); ts = item.get(tk)
                if ends is None and words is None:
                    continue
                if not isinstance(ends, list) or len(ends) != lines:
                    rep.fail('%s/%s %s 는 가사 %d줄짜리 배열이어야 함' % (corner, sid, ek, lines)); item_ok = False; continue
                if not isinstance(ts, list) or len(ts) != lines or any(not (is_num(v) or v is None) for v in ts):
                    rep.fail('%s/%s %s 가 있는데 %s 가 유효하지 않음' % (corner, sid, ek, tk)); item_ok = False; continue
                for i in range(lines):
                    if ts[i] is None:
                        # v3.2.34: 음원에 실제로 안 불리는 레거시 null 줄(waves 한국어 10~12번 줄)은 lineEnds·wordTimes 도 null 이어야 한다
                        if ends[i] is not None or (words is not None and words[i] is not None):
                            rep.fail('%s/%s %s[%d] 가 null 인데 %s/%s 가 있음' % (corner, sid, tk, i, ek, wk)); item_ok = False
                        continue
                    e = ends[i]
                    if not is_num(e) or e <= ts[i]:
                        rep.fail('%s/%s %s[%d]=%r 가 시작 %.2f 보다 크지 않음' % (corner, sid, ek, i, e, ts[i])); item_ok = False; continue
                    if i + 1 < lines and is_num(ts[i + 1]) and e > ts[i + 1] + 0.001:
                        rep.fail('%s/%s %s[%d]=%.2f 가 다음 줄 시작 %.2f 보다 늦음' % (corner, sid, ek, i, e, ts[i + 1])); item_ok = False
                if words is not None:
                    if not isinstance(words, list) or len(words) != lines:
                        rep.fail('%s/%s %s 는 가사 %d줄짜리 배열이어야 함' % (corner, sid, wk, lines)); item_ok = False; continue
                    for i in range(lines):
                        if ts[i] is None:
                            continue
                        ws = words[i]
                        if not isinstance(ws, list) or not ws:
                            rep.fail('%s/%s %s[%d] 단어 목록 없음' % (corner, sid, wk, i)); item_ok = False; continue
                        pc = -1; pt = ts[i] - 0.001
                        for w in ws:
                            if not (isinstance(w, list) and len(w) == 4 and all(is_num(v) for v in w)):
                                rep.fail('%s/%s %s[%d] 항목 형식 오류: %r' % (corner, sid, wk, i, w)); item_ok = False; break
                            c0, c1, t0, t1 = w
                            if not (0 <= c0 < c1):
                                rep.fail('%s/%s %s[%d] 글자 구간 오류: %r' % (corner, sid, wk, i, w)); item_ok = False; break
                            if t1 <= t0 or t0 < pt - 0.001 or t1 > ends[i] + 0.001:
                                rep.fail('%s/%s %s[%d] 시각 범위 오류: %r' % (corner, sid, wk, i, w)); item_ok = False; break
                            if c0 < pc:
                                rep.fail('%s/%s %s[%d] 글자 구간 비단조: %r' % (corner, sid, wk, i, w)); item_ok = False; break
                            pc = c1; pt = t1
                        if abs(ws[0][2] - ts[i]) > 0.001 or abs(ws[-1][3] - ends[i]) > 0.001:
                            rep.fail('%s/%s %s[%d] 첫 단어 시작/마지막 단어 끝이 %s·%s 경계와 다름' % (corner, sid, wk, i, tk, ek)); item_ok = False
                tight += 1
            if tight:
                rep.info('      정밀 싱크 %s: lineEnds·wordTimes %d개 언어 검산 통과' % (sid, tight))
            if item_ok:
                ok += 1
    rep.info('    곡 %d/%d PASS · 율동 있는 곡 %d곡(cues 1:1 · 클립 파일 확인) · 레거시 null %d개(KO %d·EN %d, 경고 %d곡)'
             % (ok, total, dance_songs, null_total['ko'] + null_total['en'], null_total['ko'], null_total['en'], len(warn_songs)))
    for w in warn_songs:
        rep.info('      WARN ' + w)


def check_stories(root, D, rep):
    print('\n[3] 안전동화 (story) — 낭독 시작 시각 + 컷 이미지')
    stories = D.get('stories') or []
    ok = 0
    for st in stories:
        sid = st.get('id', '?')
        ncuts = len(st.get('cuts') or [])
        item_ok = True
        for c in (st.get('cuts') or []):
            img = strip_query(c.get('img'))
            if not img or not os.path.exists(os.path.join(root, img)):
                rep.fail('%s 컷 이미지 없음: %s' % (sid, c.get('img'))); item_ok = False
        for lang, sk, tk in (('ko', 'starts', 'total'), ('en', 'startsEn', 'totalEn')):
            a = (st.get('audio') or {}).get(lang)
            ai = media_info(root, a) if a else None
            if ai is None:
                rep.fail('%s 음원 없음: %s' % (sid, a)); item_ok = False; continue
            dur = ai[0]
            starts = st.get(sk)
            if not isinstance(starts, list) or len(starts) != ncuts:
                rep.fail('%s %s 개수(%s) != 컷 %d개' % (sid, sk, len(starts) if isinstance(starts, list) else '없음', ncuts)); item_ok = False; continue
            prev = None
            for i, sv in enumerate(starts):
                if not is_num(sv):
                    rep.fail('%s %s[%d] 숫자 아님' % (sid, sk, i)); item_ok = False; continue
                if prev is not None and sv <= prev:
                    rep.fail('%s %s[%d]=%.2f 비단조(이전 %.2f)' % (sid, sk, i, sv, prev)); item_ok = False
                if sv > dur + TIME_TOL:
                    rep.fail('%s %s[%d]=%.2f 가 음원 길이 %.2fs 초과' % (sid, sk, i, sv, dur)); item_ok = False
                prev = sv
            tot = st.get(tk)
            if not is_num(tot):
                rep.fail('%s %s 없음' % (sid, tk)); item_ok = False
            elif tot > dur + DUR_TOL + 0.1:
                rep.fail('%s %s=%.2fs 가 음원 길이 %.2fs 초과' % (sid, tk, tot, dur)); item_ok = False
        if item_ok:
            ok += 1
    rep.info('    동화 %d/%d PASS' % (ok, len(stories)))


def check_assets(root, D, rep):
    print('\n[4] 공용 에셋 + 규격 문서')
    t = D.get('teacher') or {}
    for fr in t.get('frames') or []:
        if not os.path.exists(os.path.join(root, strip_query(fr))):
            rep.fail('선생님 포스터 프레임 없음: %s' % fr)
    for name, clip in (D.get('danceClips') or {}).items():
        for key in ('src', 'poster'):
            p = strip_query(clip.get(key))
            if not p or not os.path.exists(os.path.join(root, p)):
                rep.fail('danceClips.%s.%s 없음: %s' % (name, key, clip.get(key)))
    for rel in ('templates/sync-template.json', 'docs/SYNC_SPEC.md', 'scripts/build_teacher_lipsync.py',
                'assets/teacher_base_8s.mp4'):
        if not os.path.exists(os.path.join(root, rel)):
            rep.fail('규격 파일 없음: %s' % rel)
    print('    선생님 프레임 %d개 · 율동 클립 %d종 · 규격 파일 확인'
          % (len(t.get('frames') or []), len(D.get('danceClips') or {})))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=ROOT)
    ap.add_argument('--json', default=None, help='검사 결과 JSON 저장 경로(선택)')
    args = ap.parse_args()
    root = args.root
    D = load_data(root)
    rep = Report()
    print('=== kids.hancum.com 싱크 사전 점검 (check_sync.py) ===')
    print('데이터 버전: %s · 경로: %s' % (D.get('version'), root))
    check_greeting(root, D, rep)
    check_songs(root, D, rep)
    check_stories(root, D, rep)
    check_assets(root, D, rep)

    print('\n=== 요약 ===')
    print('치명 오류(FAIL): %d건 · 경고(WARN): %d건' % (len(rep.fails), len(rep.warns)))
    for f in rep.fails:
        print('  FAIL ' + f)
    result = 'PASS' if not rep.fails else 'FAIL'
    print('RESULT: ' + result)
    if args.json:
        with open(args.json, 'w', encoding='utf-8') as f:
            json.dump({'version': D.get('version'), 'result': result, 'fails': rep.fails, 'warns': rep.warns}, f, ensure_ascii=False, indent=1)
    sys.exit(0 if not rep.fails else 1)


if __name__ == '__main__':
    main()
