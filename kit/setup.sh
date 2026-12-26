#!/bin/bash
# 毎回の新しい作業場で最初に1回実行する。VOICEVOXと春日部つむぎの規約には、チャンネル主が2026-12-26に同意済み。
set -e
D=${VV_DIR:-$HOME/voicevox}; mkdir -p "$D"; cd "$D"
pip install -q --break-system-packages numpy soundfile pandas openpyxl playwright https://github.com/VOICEVOX/voicevox_core/releases/download/0.16.0/voicevox_core-0.16.0-cp310-abi3-manylinux_2_34_x86_64.whl
[ -f 0.vvm ] || curl -sfL --retry 3 -o 0.vvm https://github.com/VOICEVOX/voicevox_vvm/releases/download/0.16.0/0.vvm
[ -d ort ] || { curl -sfL --retry 3 -o ort.tgz https://github.com/VOICEVOX/onnxruntime-builder/releases/download/voicevox_onnxruntime-1.17.3/voicevox_onnxruntime-linux-x64-1.17.3.tgz; mkdir ort; tar xzf ort.tgz -C ort; }
[ -d dic ] || { curl -sfL --retry 3 -o dic.tgz https://github.com/r9y9/open_jtalk/releases/download/v1.11.1/open_jtalk_dic_utf_8-1.11.tar.gz; mkdir dic; tar xzf dic.tgz -C dic; }
fc-list :lang=ja family | grep -q "Noto Sans CJK JP" || echo "注意: Noto Sans CJK JP がありません"
which ffmpeg soffice; ls /usr/bin/google-chrome /usr/bin/chromium 2>/dev/null || true; echo OK
