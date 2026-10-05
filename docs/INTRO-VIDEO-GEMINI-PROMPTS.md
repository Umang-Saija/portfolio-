# Intro film: Gemini (Veo) shot list, ~45 seconds

Veo makes short clips (about 8 seconds each) and can speak lines of dialogue. So the film is 6 clips. Each clip uses your avatar image as the first frame ("image to video") and the same style block, so the person looks identical in every clip. Send the 6 MP4s to Claude, who will join them, add the end card and captions, and publish.

## How to generate (do this for each shot)
1. In Gemini, choose **Create video** (Veo) and **image to video**. Attach your avatar image.
2. Paste the **STYLE BLOCK** and then the **SHOT** text of that clip into the prompt.
3. Keep 16:9, 8 seconds, audio on.
4. If the face drifts, re-attach the original avatar image (not the last frame) and regenerate.
5. Generate 2 or 3 takes of each shot and keep the best.

## STYLE BLOCK (paste at the start of every shot, with the reference image attached)
```
The man in the attached reference image: identical face, short dark hair, trimmed dark beard, charcoal crew-neck sweater over a white tee. Do not change his face or age.

Setting: a modern, professional QA engineer's workspace, shot as a medium shot (chest up), camera at eye level on a locked-off tripod, no zoom, no shake. He sits slightly left of centre, turned to the camera, with a clean wooden desk edge visible in the lower frame.

Background, softly out of focus (shallow depth of field, 50mm look): directly behind him, filling the whole back wall, a gallery wall of about eleven neatly framed certificate badges arranged in a tidy grid of three rows, slim black frames with white mats, each frame holding a small colourful round or shield-shaped badge emblem and a line of tiny abstract text, evenly spaced and perfectly aligned. The frames are lit by soft warm picture lights above them. On the far right edge, a hint of a monitor glowing with an abstract dark dashboard with green pass indicators. The wall is deep charcoal grey-blue. A subtle warm orange rim light glows behind his left shoulder. Palette: charcoal, deep grey-blue, warm amber, small touches of tangerine and yellow. Slight natural bokeh.

Lighting: soft key light from front-left, gentle fill, warm back light, natural skin texture, sharp eyes. Cinematic, photorealistic, 4K look.

Performance: he looks straight into the lens like a confident presenter, relaxed shoulders, natural blinking, small head movements, friendly, calm, speaks in natural Indian-English at an unhurried pace with a warm mid-range voice, natural lip-sync, no hand gestures. 16:9, 8 seconds, with audio.

Strictly no subtitles, no on-screen text, no captions, no logos, no brand marks, no company names, no readable writing anywhere, no music, no background noise, no other people.
```

Note: video models cannot draw real certificates or logos, so the frames on the wall will be generic badge-style art with unreadable text. Claude adds the real achievements ("6+ enterprise engagements, 0 P1 escapes, 11 certifications") as clean on-screen graphics during editing.

## SHOT 1 (about 6 s)
He gives a small friendly nod, smiles slightly, then says: "Hi, I'm Umang Saija. I'm a QA engineer based in Ahmedabad."

## SHOT 2 (about 8 s)
He speaks with calm authority, a slight lean towards the camera on the last words: "I test the systems that take people's money, remember their names, and answer their questions."

## SHOT 3 (about 8 s)
He pauses between each short phrase: "Online stores. Customer data. AI agents. My job is simple: find the problem before your customers do."

## SHOT 4 (about 8 s)
Proud but modest, a slow single nod at the end: "Across more than six enterprise engagements, zero P1 escapes. Eleven certifications behind it."

## SHOT 5 (about 8 s)
Warmer and more direct, a small smile at the end: "About to launch something that can't fail? Send me the build. I'll send back a report you can act on."

## SHOT 6 (about 5 s)
A genuine friendly smile, relaxed: "Let's talk. Book a thirty-minute call below."

## Checks before you send the clips
- The person looks the same in every clip (face, beard, clothes, background).
- No company logos, no text, no subtitles in any frame.
- Every number matches your résumé: more than six engagements, zero P1 escapes, eleven certifications.
- Audio is clean speech only.

## What Claude will add
Joined clips with short cross-fades, an end card ("Send me the build." and umangsaija.in), burned-in captions, a loudness-matched audio track, a 720p MP4 and WebM for the site, and a new poster image. The heading "Forty seconds. Sound on." will be updated to the real length.
