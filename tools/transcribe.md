# Transkripsiya (video yuklangandan keyin)

1. Audio: `ffmpeg -i videos/M01-VID-03.mp4 -ac 1 -ar 16000 /tmp/M01-VID-03.wav`
2. ASR (masalan Whisper large, til `uz`) → WebVTT `subtitles/M01-VID-03.vtt`.
3. Matematik atamalar va belgilarni slayd/ma'ruza bilan solishtirib tuzatish (`glossary.json` dagi atamalar). Mazmun o'zgartirilmaydi, faqat ASR xatolari.
4. `python3 tools/register_videos.py M01` subtitrni avtomatik bog'laydi; `full_transcript.txt` VTT lardan yig'iladi.

Transkript hech qachon slayd yoki ma'ruza matnidan "tiklanmaydi" — faqat haqiqiy audiodan.
