# Easy Presenter · កម្មវិធីបង្ហាញ

A simple, beginner-friendly presentation app for church and events, similar to ProPresenter, with a PowerPoint-style ribbon.
Khmer + English, song lyrics, background videos, timers, and Claude AI for lyrics and translation.

## Start the app
1. Double-click **`start.bat`**. It opens the app in your browser (Chrome or Edge is best).
   - No Python? Just double-click **`index.html`** instead.
2. Connect the projector or TV and choose **Extend** (Windows key + P). Click **🖥️ Open Audience Screen**. The first time, click **Allow** when Chrome/Edge asks to manage windows on all your displays. The audience screen opens on the TV, covering it. If it still shows a title bar, click once on the TV screen for full screen.
   - Only one screen? A normal window opens: drag it onto the projector and **double-click it** to go full screen.
   - The window didn't open after you clicked Allow? Just click **Open Audience Screen** again.
3. Double-click a slide on the left (or press **Enter**) to show it. **→ / Space** = next, **←** = previous.

## Everyday tasks
| I want to… | Do this |
|---|---|
| Save a song for later | Left panel **🎵 Songs → ＋ New Song** → type the title → **✨ Find lyrics with Claude** (or paste) → **💾 Save Song** |
| Mark Verse / Chorus / Bridge | In the song's lyrics, put the part's name on its own line above it: `Verse 1`, `Pre-Chorus`, `Chorus`, `Bridge`, `Tag`… (or `[Chorus]`). It is never shown on the slides. **Every** slide after it, also after blank lines, gets that name and a colored tag (Verse blue, Chorus red, Pre-Chorus orange, Bridge purple) until the next part name. Slides before the first part name keep the song name |
| Make slides from Bible verses | **Insert → 📖 Bible**. Start typing a book in the first box (**M** shows Micah, Malachi, Matthew, Mark; Khmer letters work too, each row shows both names) and click the one you want, then type the chapter (`Matthew 5`). Paste the verses you copied from the internet **with their verse numbers**: the first number in your text is the first verse, and the numbers decide every slide's reference. Click **Create Slides**. You get one group with 2 verses per slide (you can pick 1–4), the verse numbers small and golden, and the whole passage's reference at the top left of every slide (`Matthew 5:1-10`). Want each slide to show only its own verses (`Matthew 5:1-2`, `Matthew 5:3-4`…)? Change **Reference on the slides** in the window. The book names are listed at the top of `js/bible.js` if your Khmer Bible spells one differently. Works with Khmer text and Khmer numbers too. No Bible text is inside the app: it only uses what you paste, so copyright stays with the version you choose |
| Use a saved song | **🎵 Songs** → click the song. It adds slides with 2 lines each after the current slide |
| Add many pictures/videos | Left panel **🖼️ Media → Import** (pick several, or drag files in). Click one = add to slide, 🖼 = make it the background |
| Keep the exact look of a PowerPoint | In PowerPoint: **File &rarr; Save As &rarr; PDF**. Then **Slides &rarr; Import PDF**. Each page becomes a picture slide (no animations or videos, text can't be edited) |
| Bring in a PowerPoint | **Slides → 📊 Import PowerPoint** → pick a `.pptx`. It becomes a new group (text, pictures, videos, backgrounds; no animations or charts) |
| Keep a group for next time | Hover a group title → **💾** (or **📁 Groups → Save Current Group**) |
| Find and reuse a saved group | **📁 Groups** → search → click the folder → **＋ Add to Slides**. **📌** keeps it at the top |
| Animate the lyrics only | Select a slide → **Transitions** tab → **Text animation**: Fade, Rise Up, Blur In, Pop, From Left, From Right (or **With Slide** = words move with the slide transition). The background stays still when the next slide has the same one. **Apply to All Slides** copies both the transition and the text animation |
| Add a slide transition | Select a slide &rarr; **Transitions** tab &rarr; pick a style (changes that slide). **Apply to All Slides** gives it to every slide. Speed is the same for all |
| Bigger LIVE preview | Drag the top edge of the black bar at the bottom up (taller) or down (shorter). Click **🔓 Bar unlocked** (above the timer) to lock the size (**🔒**); click again to unlock. The size is remembered |
| Make the slide list short | Press **F** to fold every group to its title bar. Press **F** again to open them all. Every slide is always in a group: a slide on its own gets a group named after it (its name or first line of text), and **New Slide** / **Duplicate** stay in the group you are in |
| Choose what the audience sees | **▦ All Slides** (or press **G**) → click a group to open it → click a slide |
| Change the font like PowerPoint | Click a text box → **Home → Font** tools (changes the whole box). Double-click it and highlight words to change only those words |
| Same font on every slide of a group | Click the text box, pick the font, size, color, bold… then **Home → Font → 📑 To Group**. The same box on every slide in that group gets that look (lyrics go to lyrics, translation stays as it is). Also: with **Change all slides in "…"** ticked in the Format panel, each change already goes to the whole group |
| Hear a video | Put it **on** the slide (not as background), show the slide, press **P**. With no audience screen the sound plays from the main window; with one, only from it. Windows chooses the speaker |
| Play a video on the screen | Live bar **Slide video ⏮ ▶ ⏸** (or press **P** to play) |
| Get lyrics from Claude | Add your key first: **Claude AI → 🔑 API Key** |
| Khmer + English subtitles | In the song window: **✨ Translate with Claude**, then Create Slides |
| Subtitle bar for livestream | Song window → Layout: **Subtitle at bottom** |
| Background video | **Background → 🎞️ Video**, then **📑 Apply to Group** (changes every slide in the group you are on; other groups keep theirs) |
| Change the background during the service | Live bar **🌄 Background** → click a picture or video. It fades in on the screen and stays while you move through the slides; your slides are not changed (the Logo group keeps its own look). **Slide's own background** goes back |
| Keep a short list of service backgrounds | In the **🌄 Background** window click **＋ New set**, give it a name (e.g. *Sunday Worship*), tick the pictures/videos you want, click **✓ Done**. Each set is a tab; **All media** shows everything. **✏️ Edit set**, **Rename** and **🗑 Delete set** change the open set (deleting a set never deletes your media). Sets are kept in this browser |
| Smooth looping video | Automatic: just before a background video ends, its start fades in over it (1 second), so you never see the jump. The same video keeps playing when the next slide (or another group) uses it too |
| Countdown before service | **Timer** tab → set minutes → **Set** → **Put on Slide** → **Start** |
| Hide everything quickly | **B** = black screen, **C** = hide text (background stays) |
| Show the church logo | Any slide group named **Logo** is your logo screen. **Present → 🖼️ Choose Logo** (or 🏷️ on a picture in **Media**) adds a slide to it, and makes the group if needed. **L** or **🏷️ Logo** shows its first slide. Edit those slides like any slide (**✏️ Edit Logo** jumps to them). Click or move to another slide to leave |
| Light or dark colors | Top right: **🌙 Dark** / **☀️ Light**. The app remembers your choice. Slides and the audience screen don't change |
| Backup / move to another PC | **Home → 💾 Save File**, then **📂 Open** on the other PC |

Your work saves automatically in the browser. Images and videos are stored in the browser too, so use **Save File** for backups.

## Where the code lives (for editing)
| File | What it does |
|---|---|
| `index.html` | The control screen: ribbon buttons, panels, pop-up windows |
| `output.html` | The audience screen (projector) |
| `css/app.css` | Colors and layout of the control screen. Light colors are in `:root`, dark colors in `:root[data-theme="dark"]` |
| `css/stage.css` | How slides look (shared by both screens) |
| `js/i18n.js` | **Every word on screen.** Menus are English (`LANG = 'en'`); Khmer words are kept if you ever want them back |
| `js/library.js` | The Media library (images & videos) |
| `js/grouplib.js` | Saved slide groups: folders, search and pin |
| `js/fontpicker.js` | The 🔍 font search window. Khmer fonts are listed in `js/store.js` |
| `fonts/` + `css/fonts.css` | Font files stored inside the app, so fonts work without internet |
| `js/pdfimport.js` + `vendor/pdfjs/` | Turns PDF pages into slides (uses Mozilla's PDF.js, Apache 2.0 license) |
| `js/logo.js` | The **Logo** slide group (press **L**) |
| `js/transitions.js` | Slide transitions (`TRANSITIONS`) and text animations (`TEXT_ANIMS`). Add your own here |
| `js/pptx.js` | Reads a PowerPoint file and turns it into a slide group |
| `js/tooltips.js` | The pop-up that shows a button's shortcut when the mouse is on it |
| `js/shortcuts.js` | All keyboard shortcuts (press **F1** or **?** in the app to see them) |
| `js/app.js` | The "brain": `Commands` = what each ribbon button does |
| `js/editor.js` | Click / drag / resize on the big slide |
| `js/props.js` | The Format panel on the right |
| `js/render.js` | Draws a slide (used by both screens) |
| `js/richtext.js` | Font tools, and different fonts/sizes/colors for highlighted words |
| `js/store.js` | Slide data, fonts list, saving, undo |
| `js/lyrics.js` | Song library, song window, and `splitLyrics()` (lyrics → 2-line slides) |
| `js/bible.js` | The 📖 Bible window: finds each verse in the pasted text and builds the slides (`parseBibleText`) |
| `js/music.js` | The 🎵 Music button on the live bar: mp3 playlist (add, reorder, remove), play/pause/next/back, seek, volume, 🔉 Fade out (3 seconds, then pauses), repeat list / repeat song / play once. Plays on the control laptop; songs are kept in the browser, so they stay after closing |
| `js/claude.js` | Talks to Claude (lyrics + translation) |
| `js/pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/` | Installable app: works offline, and shows a yellow **⬆ Update ready** button when a new version is online (it never reloads by itself) |
| `make-sw.ps1` | Run after EVERY change: rewrites the version and file list in `sw.js` (`powershell -ExecutionPolicy Bypass -File make-sw.ps1`). Without it, installed laptops never see the update |

**Add a ribbon button:** copy a `<button class="rb" data-cmd="...">` line in `index.html`, then add a function with the same name to `Commands` in `js/app.js`.

## About Claude and lyrics
- You need an Anthropic API key from console.anthropic.com. Each request costs a small amount.
- The key is saved only in this browser. **Do not upload this app to a public website with your key in it.**
- Claude writes out public-domain hymns, but declines to write out most copyrighted modern songs. For those, paste the lyrics yourself (from your CCLI license, for example). Claude can still translate them.
- Always check lyrics from Claude before using them in a service.
