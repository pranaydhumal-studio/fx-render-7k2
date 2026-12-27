# Gym Mascot Video — Method (27 Dec 2026)

## Kaise banaya
1. Character still pehle: flat 2D mascot (navy / slate grey / skin colour), amber eyes, plain background.
2. Har scene ka 10s clip image-to-video se ek baar banaya (hook, bench, incline, push-ups, outro). Nayi movement = AI generation, weekly limit lagti hai.
3. Uske baad SAB local, zero token:
   - Clips trim + jodna ffmpeg se (720x1280, 30 FPS)
   - Voice local Kokoro am_michael, har line alag wav, timing par delay karke mix
   - Captions PIL se white bold, black outline, bottom
   - Background flat #D9D9D9: light bg pixels mask karke exact colour
   - Character colour change frame-by-frame mask se: navy skin pixels (b>r+55, val<195) ko skin palette se replace, amber eyes preserve, shorts polygon black. Script: recolor_character.py
   - 30s assembly script: render_local.py (clips + voice + captions + bg)
4. QC: frame tile sheet bana kar check (character same, bg flat, captions, numbers peeche), ffprobe duration/size/audio.

## Local store
Assets local machine par: gym-channel/mascot/ (characters, poses 1-6, clips, 30s videos, slate-local/ pipeline). List: LOCAL-STORE.md
Re-render: python3 render_local.py — koi token nahi.
