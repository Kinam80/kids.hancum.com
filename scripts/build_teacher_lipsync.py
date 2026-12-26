#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_teacher_lipsync.py — 선생님 인사 영상 '음성 마스터 립싱크' 생성기 (v3.2.33)

[싱크 규격 4계층 중 4번: 율동/입모양]
  · 목소리(audio.currentTime)가 마스터다.
  · 24fps RMS 음성 엔벨로프를 그대로 입모양 3단계(닫힘·중간·벌림) 블렌드에 꽂는다.
  · 얼굴은 기존 손흔들기 베이스 영상(teacher_base_8s.mp4)을 그대로 쓰고,
    입 주변만 기준 프레임(REF=48) 좌표의 3개 입모양 패치로 덮어쓴다.
    프레임마다 ECC 아핀 정합으로 고개 움직임(±20px·기울기 ±6°)을 따라가므로
    손흔들기·눈깜빡임·호흡은 원본 그대로 유지되고 입 모양만 음성에 1:1로 잠긴다.
  · 새 이미지/영상 생성 도구 없이 기존 로컬 프레임 + OpenCV + FFmpeg + PIL 로만 만든다.

입력
  assets/teacher_base_8s.mp4   720x960 · 24fps · 8초 · 무음 손흔들기 베이스(입은 덮어씀)
  audio/teacher_hello.mp3      KO 인사 (5.83s)  → assets/teacher_hello_ko.mp4
  audio/en/teacher_hello.mp3   EN 인사 (4.53s)  → assets/teacher_hello_en.mp4
  (assets/teacher_hello.mp4 는 KO 영상의 복사본으로 유지 → 기존 참조 경로 안전)

출력
  assets/teacher_hello_ko.mp4  (720x960, 24fps, exact 140프레임=5.833s, 무음 H.264 CRF26 faststart)
  assets/teacher_hello_en.mp4  (720x960, 24fps, exact 109프레임=4.542s, 무음 H.264 CRF26 faststart)
  assets/teacher_hello.mp4     (= KO 복사본)
  assets/teacher_lipsync_check.png  (파형 + 입 벌림 곡선 + 실제 프레임 입 썸네일)

실행:  python3 scripts/build_teacher_lipsync.py
"""
import os, sys, json, shutil, subprocess, argparse, tempfile
import numpy as np
import cv2

FPS = 24
REF = 48            # 기준 프레임: 다문 미소·눈 뜸·정면 (t=2.0s)
SRC_MID = 12        # 중간 벌림: 입을 벌린 미소 (t=0.50s)
SRC_OPEN = 96       # 크게 벌림: 둥근 '아' 입 (t=4.00s)
BASE_T0, BASE_T1 = 0.0, 6.40   # 베이스 8초 중 손흔들기 시작~손 내리는 지점까지를 음성 길이에 맞춰 압축
MASK_CX, MASK_CY, MASK_RX, MASK_RY, MASK_SIGMA = 355, 376, 66, 40, 4.5
LEVEL_LO, LEVEL_HI = 0.06, 0.80   # RMS/p95 게이트: 이하는 다문 입, 이상은 최대 벌림
RELEASE = 0.55      # 프레임당 닫힘 감쇠(빠른 공격 · 약 0.15초 릴리즈)
MID_SPLIT = 0.55    # 0..MID_SPLIT: 닫힘↔중간, MID_SPLIT..1: 중간↔크게 벌림
MAX_STEP = 0.55     # 프레임 간 입 벌림 급변 제한(홱홱 튀는 느낌 방지)

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FONT_CJK = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf'


def load_base_frames(path, expect=192):
    cap = cv2.VideoCapture(path)
    frames = []
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        frames.append(fr)
    cap.release()
    if len(frames) < expect:
        raise RuntimeError('base frames %d < %d: %s' % (len(frames), expect, path))
    return frames[:expect]


def compute_alignment(frames):
    """ref(프레임 48) → 각 프레임 좌표로 가는 아핀 행렬(2x3). 입 주변 타원은 정합에서 제외."""
    h, w = frames[0].shape[:2]
    grays = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0 for f in frames]
    mask = np.zeros((h, w), np.uint8)
    mask[210:470, 240:500] = 255
    cv2.ellipse(mask, (MASK_CX, MASK_CY), (MASK_RX + 2, MASK_RY + 4), 0, 0, 360, 0, -1)
    gref = grays[REF]
    x0, y0, x1, y1 = 270, 240, 450, 345
    tpl = grays[REF][y0:y1, x0:x1]
    mats = []
    for g in grays:
        r = cv2.matchTemplate(g, tpl, cv2.TM_CCOEFF_NORMED)
        _, _, _, loc = cv2.minMaxLoc(r)
        wm = np.array([[1, 0, loc[0] - x0], [0, 1, loc[1] - y0]], np.float32)
        try:
            _, wm = cv2.findTransformECC(gref, g, wm, cv2.MOTION_AFFINE,
                                         (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 80, 1e-5), mask, 5)
        except cv2.error:
            pass  # 정합 실패 시 템플릿 매칭 이동값 사용
        mats.append(wm.astype(np.float32))
    return mats


def decode_audio(mp3_path, sr=24000):
    """ffmpeg 로 s16le 모노 PCM 디코드 → float32 [-1,1], 길이(초)."""
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3_path, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'],
                       check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    x = np.frombuffer(p.stdout, dtype=np.int16).astype(np.float32) / 32768.0
    return x, len(x) / float(sr)


def rms_envelope(samples, sr, n_frames):
    hop = sr / float(FPS)
    rms = []
    n = len(samples)
    for i in range(n_frames):
        a = int(round(i * hop)); b = int(round((i + 1) * hop))
        seg = samples[a:min(b, n)] if a < n else np.zeros(1, np.float32)
        if len(seg) == 0:
            seg = np.zeros(1, np.float32)
        rms.append(float(np.sqrt(np.mean(seg * seg))))
    return np.array(rms, np.float64)


def mouth_levels(rms):
    """RMS → 0..1 입 벌림 단계 (게이트 + 빠른 공격/완만한 릴리즈)."""
    p95 = float(np.percentile(rms, 95)) or 1.0
    raw = np.clip((rms / p95 - LEVEL_LO) / (LEVEL_HI - LEVEL_LO), 0.0, 1.0)
    out = np.zeros(len(raw))
    prev = 0.0
    for i, v in enumerate(raw):
        cur = max(float(v), prev * RELEASE)
        if cur < 0.05:
            cur = 0.0
        # 프레임 간 급변 제한 (차트와 실제 렌더가 같은 값을 쓰도록 여기서 확정)
        if abs(cur - prev) > MAX_STEP:
            cur = prev + (MAX_STEP if cur > prev else -MAX_STEP)
        out[i] = cur
        prev = cur
    return out, raw, p95


def make_mask(h, w):
    m = np.zeros((h, w), np.float32)
    cv2.ellipse(m, (MASK_CX, MASK_CY), (MASK_RX, MASK_RY), 0, 0, 360, 1.0, -1)
    m = cv2.GaussianBlur(m, (0, 0), MASK_SIGMA)
    return np.clip(m * 1.15, 0.0, 1.0)[..., None]


def build_patches(frames, mats):
    h, w = frames[0].shape[:2]
    ref = frames[REF].astype(np.float32)

    def to_ref(idx):
        return cv2.warpAffine(frames[idx], mats[idx], (w, h),
                              flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP).astype(np.float32)
    return ref, to_ref(SRC_MID), to_ref(SRC_OPEN)


def mouth_patch(p_closed, p_mid, p_open, level):
    if level <= 0.0:
        return p_closed
    if level < MID_SPLIT:
        k = level / MID_SPLIT
        return p_closed * (1 - k) + p_mid * k
    k = min(1.0, max(0.0, (level - MID_SPLIT) / (1.0 - MID_SPLIT)))
    return p_mid * (1 - k) + p_open * k


def render_lang(frames, mats, p_closed, p_mid, p_open, mask, levels, out_path, crf=26):
    h, w = frames[0].shape[:2]
    n = len(levels)
    nbase = len(frames)
    cmd = ['ffmpeg', '-v', 'error', '-y',
           '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '%dx%d' % (w, h), '-r', str(FPS), '-i', '-',
           '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p',
           '-profile:v', 'high', '-level', '3.1', '-g', '48', '-movflags', '+faststart', out_path]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    for i in range(n):
        u = i / float(max(1, n - 1))
        pos = (BASE_T0 + u * (BASE_T1 - BASE_T0)) * FPS
        b0 = int(np.floor(pos))
        b1 = min(b0 + 1, nbase - 1)
        fr_w = pos - b0
        if b0 >= nbase:
            b0 = b1 = nbase - 1; fr_w = 0.0
        if fr_w > 1e-4:
            base = cv2.addWeighted(frames[b0], 1.0 - fr_w, frames[b1], fr_w, 0.0).astype(np.float32)
            Wm = mats[b0] * (1.0 - fr_w) + mats[b1] * fr_w
        else:
            base = frames[b0].astype(np.float32)
            Wm = mats[b0]
        lv = float(levels[i])
        patch = mouth_patch(p_closed, p_mid, p_open, lv)
        pw = cv2.warpAffine(patch, Wm, (w, h), flags=cv2.INTER_LINEAR)
        mw = np.clip(cv2.warpAffine(mask, Wm, (w, h), flags=cv2.INTER_LINEAR), 0.0, 1.0)
        if mw.ndim == 2:
            mw = mw[..., None]
        out = pw * mw + base * (1.0 - mw)
        proc.stdin.write(np.clip(out, 0, 255).astype(np.uint8).tobytes())
    proc.stdin.close()
    err = proc.stderr.read().decode('utf-8', 'ignore')
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError('ffmpeg failed: ' + err)


def pick_key_frames(levels):
    """썸네일용 대표 시각: 조용한 구간 2컷 + 말소리 피크 4컷."""
    n = len(levels)
    q = [i for i in range(n) if levels[i] <= 0.001]
    s = [i for i in range(n) if levels[i] > 0.35]
    picks = []
    if q:
        picks += [q[0], q[len(q) // 2]]
    if s:
        ss = sorted(s, key=lambda i: -levels[i])
        for j in [0, len(ss) // 4, len(ss) // 2, (3 * len(ss)) // 4]:
            if ss[j] not in picks:
                picks.append(ss[j])
    picks = sorted(set(picks))[:6]
    return picks


def make_check_png(reports, out_png):
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from matplotlib import font_manager as fm
    from matplotlib.gridspec import GridSpec
    if os.path.exists(FONT_CJK):
        fm.fontManager.addfont(FONT_CJK)
        plt.rcParams['font.family'] = fm.FontProperties(fname=FONT_CJK).get_name()
    plt.rcParams['axes.unicode_minus'] = False

    n = len(reports)
    fig = plt.figure(figsize=(16, 5.0 * n + 0.9), dpi=110, facecolor='#FFF7EC')
    gs = GridSpec(n * 2, 3, figure=fig, height_ratios=[1, 0.58] * n,
                  hspace=0.55, wspace=0.10, left=0.04, right=0.99, top=0.93, bottom=0.05)
    for k, rep in enumerate(reports):
        lang = rep['lang']; dur = rep['dur']
        sr = 24000
        x = rep['pcm'].astype(np.float32) / 32767.0
        t = np.arange(len(x)) / sr
        lv = np.array(rep['levels'])
        tf = (np.arange(len(lv)) + 0.5) / FPS

        ax1 = fig.add_subplot(gs[k * 2, :])
        for ti, li in zip(tf, lv):
            c = plt.cm.YlOrRd(0.12 + 0.80 * li)
            ax1.axvspan(ti - 0.5 / FPS, ti + 0.5 / FPS, color=c, alpha=0.60, lw=0)
        ax1.plot(t, x, color='#5A3B26', lw=0.55)
        ax1.set_xlim(0, dur); ax1.set_ylim(-0.9, 0.9)
        ax1.set_ylabel('파형 (RMS 음성)', fontsize=10)
        ax1.set_title('%s 인사 · %.2f초 — 24fps RMS 음성 엔벨로프 → 입 벌림 단계 (배경 진할수록 입 크게 벌림 · 흰색=다문 입)'
                      % ('한국어(KO)' if lang == 'ko' else 'English(EN)', dur), fontsize=12, color='#5A3B26')
        ax1.tick_params(labelsize=8)

        ax2 = fig.add_subplot(gs[k * 2 + 1, :2])
        ax2.fill_between(tf, 0, lv, step='mid', color='#FF8E4E', alpha=0.75)
        ax2.plot(tf, lv, color='#C2501A', lw=1.4, drawstyle='steps-mid')
        ax2.axhline(MID_SPLIT, color='#555', lw=0.8, ls='--')
        ax2.set_xlim(0, dur); ax2.set_ylim(0, 1.08)
        ax2.set_xlabel('시간(초) — 가로축 = audio.currentTime (마스터 시계)', fontsize=10)
        ax2.set_ylabel('입 벌림 level (0=다문 입)', fontsize=10)
        ax2.set_title('입모양 상태 곡선 — 조용한 구간 0(다문 미소) · 말소리 피크 1(크게 벌림)', fontsize=11, color='#2E7D4F')
        ax2.tick_params(labelsize=8)

        ax3 = fig.add_subplot(gs[k * 2 + 1, 2])
        ax3.axis('off')
        picks = pick_key_frames(lv)
        cols, rows = 3, 2
        tw, th = 0.325, 0.46
        gapx, gapy = 0.012, 0.04
        for j, idx in enumerate(picks):
            cx = 0.005 + (j % cols) * tw
            cy = 0.98 - (j // cols + 1) * th - (j // cols) * gapy
            ax3.imshow(rep['thumbs'][idx], extent=[cx, cx + tw - gapx, cy, cy + th - 0.07], aspect='auto')
            ax3.text(cx + 0.01, cy + th - 0.065, 't=%.2fs · level=%.2f' % (idx / FPS, lv[idx]),
                     fontsize=8, color='#5A3B26', va='bottom')
        ax3.set_xlim(0, 1); ax3.set_ylim(0, 1)
        ax3.set_title('실제 합성 프레임(입 확대)', fontsize=10, color='#5A3B26')

    fig.suptitle('선생님 인사 입모양 ↔ 말소리 1:1 잠금 검증 — 음성 파형(RMS)·입 벌림 단계·실제 프레임이 같은 시각에 정렬',
                 fontsize=15, color='#5A3B26')
    fig.savefig(out_png, facecolor='#FFF7EC')
    plt.close(fig)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=ROOT)
    ap.add_argument('--base', default=None, help='8초 손흔들기 베이스(기본 assets/teacher_base_8s.mp4)')
    ap.add_argument('--report-dir', default=None, help='JSON·미리보기 저장 폴더(선택)')
    ap.add_argument('--crf', type=int, default=26)
    args = ap.parse_args()
    root = args.root
    base = args.base or os.path.join(root, 'assets', 'teacher_base_8s.mp4')
    assets = os.path.join(root, 'assets')
    langs = [('ko', os.path.join(root, 'audio', 'teacher_hello.mp3'), os.path.join(assets, 'teacher_hello_ko.mp4')),
             ('en', os.path.join(root, 'audio', 'en', 'teacher_hello.mp3'), os.path.join(assets, 'teacher_hello_en.mp4'))]

    print('[1/4] 베이스 프레임 로드:', base)
    frames = load_base_frames(base, 192)
    h, w = frames[0].shape[:2]
    print('      %d프레임 · %dx%d · %.2ffps' % (len(frames), w, h, FPS))

    print('[2/4] 프레임별 얼굴 아핀 정합(ECC) 계산…')
    mats = compute_alignment(frames)
    p_closed, p_mid, p_open = build_patches(frames, mats)
    mask = make_mask(h, w)

    print('[3/4] 언어별 음성 엔벨로프 → 립싱크 영상 렌더')
    reports = []
    for lang, mp3, outp in langs:
        samples, dur = decode_audio(mp3)
        n = int(round(dur * FPS))
        rms = rms_envelope(samples, 24000, n)
        levels, raw, p95 = mouth_levels(rms)
        render_lang(frames, mats, p_closed, p_mid, p_open, mask, levels, outp, crf=args.crf)
        reports.append(dict(lang=lang, mp3=mp3, out=outp, dur=dur, n=n, p95=p95,
                            rms=rms.tolist(), levels=levels.tolist(),
                            pcm=(np.clip(samples, -1, 1) * 32767).astype(np.int16)))
        print('      %s: %.3fs → %d프레임 %.3fs · level max %.2f · 다문(0) %d/%d프레임 · %s (%d B)'
              % (lang, dur, n, n / FPS, levels.max(), int((levels == 0).sum()), n,
                 os.path.basename(outp), os.path.getsize(outp)))

    # KO 복사본을 기존 경로 assets/teacher_hello.mp4 로 유지 (참조 경로 안전)
    shutil.copyfile(langs[0][2], os.path.join(assets, 'teacher_hello.mp4'))

    print('[4/4] 검증 이미지 생성 assets/teacher_lipsync_check.png')
    for rep in reports:
        picks = pick_key_frames(np.array(rep['levels']))
        cap = cv2.VideoCapture(rep['out'])
        allfr = []
        while True:
            ok, fr = cap.read()
            if not ok:
                break
            allfr.append(fr)
        cap.release()
        thumbs = {}
        for idx in picks:
            crop = allfr[idx][300:440, 265:445]
            crop = cv2.resize(crop, (360, 280), interpolation=cv2.INTER_LANCZOS4)
            thumbs[idx] = cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)
        rep['thumbs'] = thumbs
        rep['decoded_frames'] = len(allfr)
    check_png = os.path.join(assets, 'teacher_lipsync_check.png')
    make_check_png(reports, check_png)
    print('      저장:', check_png, os.path.getsize(check_png), 'B')

    if args.report_dir:
        os.makedirs(args.report_dir, exist_ok=True)
        summary = []
        for rep in reports:
            summary.append({k: v for k, v in rep.items() if k not in ('pcm', 'thumbs')}
                           | {'decoded_frames': rep.get('decoded_frames')})
        with open(os.path.join(args.report_dir, 'lipsync_report.json'), 'w') as f:
            json.dump(summary, f)
        shutil.copyfile(check_png, os.path.join(args.report_dir, 'waveform_mouth_check.png'))
    print('완료.')


if __name__ == '__main__':
    main()
