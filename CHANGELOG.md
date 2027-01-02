# MeOS — Changelog (Original Notes)

_Detailed per-version development notes. Moved here from README to keep the README compact._

## v5.1 era (2026-11 →)

### v5.1.1745 (2027-01-02)
- A new pointer over a picture that MeDraw can edit: a magnifier with the yellow crop mark in its lens. Click to zoom, double-click to draw. Over a PDF and outside the picture it is the plain magnifier, as before.

### v5.1.1744 (2027-01-02)
- Double-clicking a picture opens MeDraw without the short zoom before it. A single click waits 0.2 seconds for a second one, then zooms. PDF pages zoom at once, as before.

### v5.1.1743 (2027-01-02)
- MeDraw opens sooner after a double-click: it now waits 0.25 seconds for a third click, not 0.35.

### v5.1.1742 (2027-01-02)
- Exactly two quick clicks open MeDraw. Three or more quick clicks count as single clicks, so you can zoom in fast by clicking again and again.

### v5.1.1741 (2027-01-02)
- Opening and closing MeDraw with a double-click now needs two clicks within 0.35 seconds, whatever the system setting is. Slower clicks zoom step by step as before.

### v5.1.1740 (2027-01-02)
- Double-click a picture in the side table to open MeDraw, and double-click an empty spot to save and close it. If nothing changed, it just closes. A double-click on text still edits the words. Crop and Hide change the picture itself, so they still wait for Save or Enter.
- MeDraw: a double-click with the Text tool no longer closes the new text field at once.
- To zoom in several steps, click a little slower, or use ↑ or a pinch.

### v5.1.1739 (2027-01-02)
- MeDraw: the red dot at the point that stays still, and the black arrow at the corner being held, stay on the picture as long as the angle box is open. You see them while you type an angle or press ↑ ↓, too.

### v5.1.1738 (2027-01-02)
- MeDraw: ↑ and ↓ in the angle box change only the digit at the cursor (the one to its left). Nothing is rounded and the number of decimals stays as it is. The digit turns yellow so you can see which one moves, and ← → go to the next digit. Right after turning, ↑ ↓ work without a click and start at the ones.

### v5.1.1737 (2027-01-02)
- Fixed: a long angle such as -149.2 was cut off at the right of the angle box in MeDraw.

### v5.1.1736 (2027-01-02)
- MeDraw: colors in the angle box. Red is the plus side (↺, turning left), blue the minus side (↻, turning right). The arrow shows the way you are turning now, the number the angle it has now.

### v5.1.1735 (2027-01-02)
- MeDraw: the round arrow in the angle box points the way you are turning, ↻ to the right and ↺ to the left. It follows when you turn back, and when you type an angle.

### v5.1.1734 (2027-01-02)
- MeDraw: choose the point a shape or text turns around. Press just outside a corner and it turns around that corner; the new round-arrow dot in the middle turns it around its center. While you drag, a red dot marks the point that stays still, and the pointer moves to the farthest corner, as if you were holding it there.
- The angle counts counterclockwise now, as in math: 30 tilts up to the right, -30 down.

### v5.1.1733 (2027-01-02)
- The picture editor in the side table has a name now: **MeDraw**. You see it at the start of its bar and on the crop button.

### v5.1.1732 (2027-01-02)
- Rotate arrows, lines, rectangles, ovals and text on a picture. Rest the pointer just outside a corner (or just past an end of a line or an arrow): it turns into a rotate mark. Drag to turn. It pauses at every 45°; hold Shift for 15° steps.
- A small box next to the pointer shows the angle. Type a number for an exact one, such as 37.5, and press Enter. Esc puts the old angle back. A click on the same spot opens the box without turning anything.

### v5.1.1731 (2027-01-02)
- The dots on a selected shape now show what a click will do, like the pointer does. Corner: a small rectangle or oval, the shape it turns into. Side: a checkered dot makes it hollow, a dot in its color fills it. Blue ring: an end. Plain white: drag only.

### v5.1.1730 (2027-01-02)
- The pause at a true circle (and at a square) is firmer: it holds for more than twice the distance.

### v5.1.1729 (2027-01-01)
- Fixed: when a picture was almost exactly as tall as the side table, the crop button could make it shake. Its scroll bar kept coming and going.

### v5.1.1728 (2027-01-01)
- Resize an oval and it pauses for a moment when it becomes a true circle, so you can stop there without Shift. Keep dragging to go past. A rectangle does the same at a square. Works from the corners, the sides and the ends.

### v5.1.1727 (2027-01-01)
- Ovals on a picture. A rectangle has a white dot at each corner now: the pointer shows an oval there, and a click turns the rectangle into one. Click a corner again to go back. Filled or hollow, as before.
- Drag a corner to change the width and the height together. Hold Shift for a square or a circle.

### v5.1.1726 (2027-01-01)
- A PDF in the side table's drawers now carries the PDF icon, the same one as its link in your text, instead of the picture icon.

### v5.1.1725 (2027-01-01)
- The logo at the top left of MeDock is the MeWriter one now: a fountain pen writes the last stroke of MeW.

### v5.1.1724 (2027-01-01)
- "Welcome to HyperPuzzle" is smaller, so the pieces below it stand out.

### v5.1.1723 (2027-01-01)
- The top box of MeDock is your Home card now: "Welcome to HyperPuzzle" stands right above the pieces. It steps back while the date button opens, and gets smaller when MeDock is too narrow for it.
- The gap between Me and Dock in the pieces is closed.

### v5.1.1722 (2027-01-01)
- The pieces you press to warp — the letters of MeDock, also on Anywhere Toolbar, the tab bar and mGATE — now have a name: **HyperPuzzle**.
- MeDock and MeWriter are now written without a space, in the README and everywhere on screen. Only the names changed; every button and key works as before.

### v5.1.1721 (2027-01-01)
- README: the downloads badge now says 5.2K.

### v5.1.1720 (2027-01-01)
- The New Year's gift release (since v5.1.1606): the five drawers of the side table (H5DST), live tables in a folder (Live Drawer), Pinch Loop, links to other notes, screenshots that file themselves, crop / focus / hide, and arrows, lines, rectangles and text on a picture.

### v5.1.1719 (2027-01-01)
- The bundled PDF.js is now the readable build instead of the minified one. It is the same version (6.5.438) from the same npm package, and PDFs look and work the same. A security scanner had taken the minified files for obfuscated code; now anyone can read what is inside.

### v5.1.1718 (2027-01-01)
- No more needless question at start-up. When the text that VS Code brings back differs from the newer file on disk only in marks MeOS writes by itself (the last-place marks and the apple on an alarm line), MeOS now takes the newer file without asking. If even one line of your own text differs, it still asks.

### v5.1.1717 (2027-01-01)
- A hollow rectangle stays a hollow rectangle when you switch on an arrowhead: the arrowhead is attached to that side, outside the frame, and is exactly as wide as the rectangle. Before, the whole thing turned into a plain arrow. A filled rectangle still turns into an arrow, and a click on a white dot at its head makes it hollow again.

### v5.1.1716 (2027-01-01)
- Over an outer dot of a line or a rectangle, the pointer now shows what a click will make: a square filled with its own color, or a frame of that color around a checkerboard, which means transparent.
- The inner dots only change how thick the frame is. A click on one does nothing, and the pointer is just the two arrows.

### v5.1.1715 (2026-12-31)
- A hollow rectangle has white dots on the inside too. Drag one to make the frame thinner or thicker. The next frame gets the same thickness.
- A line of any width can be hollow now, and a new frame is thin. Before, the frame could come out very thick.

### v5.1.1714 (2026-12-31)
- Rectangles, from a line. A line can now be as wide as you like: drag a white dot at its side, and the other side stays where it is. Click the dot to make the rectangle hollow or filled. The pointer shows which one it is now. The frame is as thick as the last line you drew.
- A click inside a hollow rectangle goes through to what is behind it.

### v5.1.1713 (2026-12-31)
- Hold **Shift** while you draw an arrow or a line, or drag an end of it: it stays level, upright or at 45°. You can press or let go of Shift at any point of the drag. With Shift, moving an arrow or text goes straight across or straight up and down.
- Over an end of a plain arrow or line, the pointer now shows **1** (there is an arrowhead) or **0** (there is none) in the middle of the four arrows. Click to switch it.

### v5.1.1712 (2026-12-31)
- Lines on a picture. Click an end of a plain arrow to switch the arrowhead there on or off: at the tip, at the tail, at both, or at none, which is a line. A double-click counts as one click. The next one you draw looks the same, and so does the button.
- ⊕ and ⊖ now rest on the slope of the **A**.

### v5.1.1711 (2026-12-31)
- Copy and paste arrows and text on a picture: Cmd/Ctrl+C, X and V. It also works from one picture to another, and the size stays the same to your eye. Your clipboard is not touched.
- A− and A+ are now one **A** with ⊕ and ⊖ at its side. ⊕ turns red when the text is as large as the picture, and ⊖ when it is at its smallest.

### v5.1.1710 (2026-12-31)
- Change the size on the picture itself. A selected arrow has a white dot at each side of its head, and selected text has one at each corner. Drag a dot. The next arrow or text you add gets the same size.
- The thin and thick buttons are gone. A− and A+ are for text only.
- While you edit a picture, it no longer moves up and down when the words above it change. A drag could land a little off when a scroll bar came or went; fixed.

### v5.1.1709 (2026-12-31)
- The two line buttons now mean **thin** and **thick**. A thick arrow is 1.75 times as large, head and line together, so its shape stays the same. The button in use is yellow. For any other size, use A− and A+.
- The arrows on the two arrow buttons have the same shape as the arrows they draw.

### v5.1.1708 (2026-12-31)
- The edge along the two slanted sides of an arrow head is wider.

### v5.1.1707 (2026-12-31)
- The back of an arrow head is now straight across, on both arrows. The edge along it is thin, and the edge is widest at the corners of the head.

### v5.1.1706 (2026-12-31)
- The edge of an arrow now fits the picture under it: white on a dark picture, dark on a light one. A black arrow on a light picture gets a gray edge. It does not depend on your color theme, so an exported copy looks the same.

### v5.1.1705 (2026-12-31)
- The white edge of an arrow has a new shape. It grows wider from the tip to the corner of the head, and from that corner it runs straight through the colored corner to the inner side. On the plain arrow, the edge also narrows to nothing at the tail.

### v5.1.1704 (2026-12-31)
- Two arrows on a picture. The **pointed** one now starts from a sharp tail, and its white edge narrows to nothing at both ends, so it points more exactly. The new **plain** one has a line of the same width all the way.
- Two new buttons make the line of an arrow thinner or thicker. A− and A+ still change the whole arrow. Click an arrow first to change its shape or width.

### v5.1.1703 (2026-12-31)
- Arrows and text on a picture. Open a PNG or JPEG in the side table, press the crop button, and choose **Arrow** (drag from its tail to its tip) or **Text** (click and type). Six colors, larger and smaller. Click one to move it, double-click text to change the words, Delete to remove it, Enter to save.
- The picture itself is not changed. The arrows and text are kept as a note inside the picture file, so you can change or remove them any time. Remove them all, and the file is exactly what it was.
- Other apps do not show them. **Export…** saves a separate copy with the arrows and text drawn into it, to give to others. If the picture has a focus, the copy holds only that part.

### v5.1.1702 (2026-12-31)
- An empty link right under a heading collects your screenshots. Write `[]()` (or `[name]()`) on the line under the heading and take a picture: MeOS makes the folder, moves the picture in, and fills in the link. The next pictures go to the same folder. If you take no picture, your text is not touched.

### v5.1.1701 (2026-12-31)
- The question about macOS screenshots is easier to understand: **“Move macOS screenshots to the “tmp” folder next to your Markdown file?”** If you chose another place with Opt+click on 📷, it names that folder.

### v5.1.1700 (2026-12-31)
- No need to open the settings for macOS screenshots: when you take one with the macOS keys, MeOS asks once below its menu bar item, **“Move macOS screenshots to the folder of your heading too?” [OK] [No]**. OK also moves the picture you have just taken. MeOS asks only if you have used 📷 before.
- The menu of the menu bar has a line to turn this on and off later.

### v5.1.1699 (2026-12-31)
- New setting `laiMembrane.collectMacScreenshots` (macOS, off by default): pictures you take with the macOS keys also move to the `tmp` folder of your file, or to the `{tmp > name}` folder of the heading at the cursor, just like with the 📷 buttons. It works while the editor is running with a Markdown file open.

### v5.1.1698 (2026-12-31)
- The keys for the two 📷 are now **Shift+Ctrl+Cmd+C** (no timer) and **Opt+Ctrl+Cmd+C** (with the timer). You can leave the screenshot keys of macOS as they are.

### v5.1.1697 (2026-12-31)
- Keys for the two 📷 (macOS, while the editor is in front): **Ctrl+Cmd+C** opens the screenshot tool with no timer, **Shift+Ctrl+Cmd+C** opens it with the timer shown on the second 📷. The pictures go to the same folder as with the buttons.
- If you gave Ctrl+Cmd+C to “Screenshot and recording options” in the macOS settings, macOS takes that key first. Give the macOS one another key, and Ctrl+Cmd+C comes to MeOS.

### v5.1.1696 (2026-12-31)
- Point at the Focus button and its magnifying glass grows, so you can see the sunspots up close.

### v5.1.1695 (2026-12-31)
- The Focus icon: the magnifying glass now looks closer, at the large sunspots near the edge of the sun.

### v5.1.1694 (2026-12-31)
- The Focus icon: a more lifelike sun, with its spots, inside the magnifying glass.

### v5.1.1693 (2026-12-31)
- The Focus icon: look at the sun through the magnifying glass and you can see its spots.

### v5.1.1692 (2026-12-31)
- Focus has its own icon: a framed picture with a magnifying glass over it, instead of the flashlight.

### v5.1.1691 (2026-12-31)
- The crop button now gives three choices: **✂️ Crop** really cuts the picture, as in other tools. **🔦 Focus** shows only one part, to point at it instead of drawing an arrow. **■ Hide** covers with solid black.
- Focus is what 1690 called Crop: the whole picture stays in the file, and you can move the focus or click **Show all** any time. The button is blue while a focus is on.
- You can use all three on one picture, in one go. A focus stays on the same spot after a crop.

### v5.1.1690 (2026-12-31)
- **Crop no longer cuts the picture.** ✂️ Crop now only notes which part to show, inside the picture file. Every pixel of the original stays. Click the crop button again to see the whole picture and drag a new part, or click **Show all**. You can change it as often as you like, and nothing goes to the Trash.
- The crop button turns yellow when only a part of the picture is shown.
- ■ Hide still paints solid black into the picture itself, over the whole picture, and the old one goes to the Trash. You can use both: the crop stays where it was.
- Other apps show the whole picture, without the crop. To keep something from being seen, use Hide, not Crop.

### v5.1.1689 (2026-12-30)
- **Crop and hide, right in the side table.** A PNG or JPEG shown there has a new crop button. Drag over the picture, then choose ✂️ Crop (keep only this area) or ■ Hide (cover it with solid black, as many areas as you like). Enter saves, Esc cancels, Cmd/Ctrl+Z undoes a step.
- The picture keeps its name, its place in the drawer and every link to it. The old picture goes to the Trash. If it cannot be moved there, nothing is changed.
- Hide is solid black, not a mosaic or a blur: text under those can sometimes be read back. The old picture in the Trash still shows what you hid, until you empty it.

### v5.1.1688 (2026-12-30)
- **Important fix**: in a note you had just opened, pressing one 📷 on the toolbar and then the other could make the two press each other without end, and the Mac stopped responding. Toolbar buttons now react to the mouse only, and the screenshot tool never opens twice within 1.5 seconds.
- Coming back to a window whose caret was on a toolbar button no longer presses that button.

### v5.1.1687 (2026-12-30)
- 📷 screenshots now go into a `tmp` folder next to your `.md` file by default, just as pictures go into `img`. Under a heading with `{tmp > name}` they go into `tmp/name`. Opt+click still chooses another place for the file.

### v5.1.1686 (2026-12-30)
- 📷 the longest timer is now 9 seconds, not 10: the macOS panel cuts the last digit off a 10. Cmd+click goes 3 → 5 → 7 → 9 s.

### v5.1.1685 (2026-12-30)
- **📷 screenshots now reach a folder on an external disk.** The macOS screenshot tool is not allowed to write there, and the picture was lost. Now macOS saves it in its usual place, and MeOS moves it to the heading's folder. If it cannot be moved, it stays where macOS saved it and MeOS tells you.
- 📷 Opt+click: choosing the heading's own folder inside `tmp` now means `tmp`, so no second folder of the same name is made in it.

### v5.1.1684 (2026-12-30)
- **📷 on the menu bar too (macOS)**: the two 📷 take the place of the two latest puzzle pieces, and hang down in full size beside the big mGATE logo when you come near it. They work while the editor is behind other windows, and even while it is closed. The copy of the menu bar in Me Dock has them as well.
- 📷 on the toolbar: when the caret is somewhere else, the heading right below that toolbar now decides the folder.

### v5.1.1683 (2026-12-30)
- The two 📷 are now **one above the other**, like the other buttons: no timer on top, the timer below. More lines have room for both this way.

### v5.1.1682 (2026-12-30)
- **Two 📷 buttons**: one always shoots with no timer, the other with 3, 5, 7 or 10 s (Cmd+click changes it). On a short line that is already full of buttons they stay one 📷, which also has "no timer".

### v5.1.1681 (2026-12-30)
- 📷 **now has 3 and 7 seconds too**: Cmd+click goes no timer → 3 → 5 → 7 → 10 s. The macOS panel itself offers only 5 and 10.

### v5.1.1680 (2026-12-30)
- **📷 Screenshot button (macOS)** on the toolbar in your text, right of the version number. It opens the screenshot tool of macOS with the timer you see on the button. Cmd+click changes it: no timer → 5 s → 10 s.
- **Screenshots go where the heading says.** Opt+click 📷 to choose a folder for this file. When the caret is under a heading with `{tmp > name}`, they are saved in `name` inside that folder, and MeOS makes it if it is not there. When you close the tool, your own macOS settings for the timer and the folder come back.

### v5.1.1679 (2026-12-30)
- **Only the mark in front of a link opens it.** Click the name of a link to a picture, a folder, a PDF, a table or a note, and the caret goes in and shows the link as it is written, ready to edit, as with membranes. The mark opens it, and Cmd+click on the name still goes to Finder (or warps to the table). Links inside table cells have no mark, so they open from the name as before.
- A link whose folder was renamed or moved has the mark too, so you can still open it and press **Fix the link**.

### v5.1.1678 (2026-12-30)
- **A link to another note.** A link to a `.md` file has its own mark now. Click it, and the note opens in a tab. Cmd+click shows the file in Finder, as with pictures and PDFs. Before, these links were left to VS Code, which looks for a full path (`/Volumes/…`) inside your workspace, so a click on one led nowhere.
- Drop a `.md` file into your text, and the link folds away like the others: `[name](👻)` with the path in the comment below. The notice that nothing was moved no longer appears for it. The 👻 button folds and unfolds these links too.

### v5.1.1677 (2026-12-30)
- Side table: when the visible text of a link is exactly the folder's or the file's old name, renaming now changes that text too, along with where it points. **Fix the link** does the same. Words you chose yourself stay as they are.

### v5.1.1676 (2026-12-30)
- Side table: when you rename a file or a folder in the name field, notes in background tabs get their links updated and saved too. A note you can see on screen, or one with unsaved changes, is updated but left for you to save.

### v5.1.1675 (2026-12-29)
- Side table: **Fix the link** is now inside the side table, right under the name. It stays there until you click it, instead of in a notification that went away while you were reading.

### v5.1.1674 (2026-12-29)
- Side table: a drawer follows its folder. When you rename the folder, or move it on the same disk, the drawer still opens at the same picture (macOS). If that does not find it, MeOS looks in the folders next to it for one with the same files inside, and asks you when it is not sure.
- MeOS then tells you the new name and offers **Fix the link**, which updates the link in your note. Nothing in your note changes until you click it, and Cmd+Z brings it back.
- A link that turned into 👻 because its folder was renamed or moved still opens the drawer, if you have opened it before.
- When the folder is in the Trash, MeOS says so and does not open it.

### v5.1.1673 (2026-12-29)
- Side table: when a drawer opens under your pointer, no tip pops up over the picture. Tips come back once you move off that button.

### v5.1.1672 (2026-12-29)
- Side table: the red **PDF: Enter** label is on the picture again when a drawer opens right at a PDF. It was drawn over the buttons at the top.

### v5.1.1671 (2026-12-29)
- Side table: a drawer opened from the little side table reads its folder again, so pictures you added are there and deleted ones are gone. You stay at the same picture.
- When the folder or the file of a drawer is not there, MeOS says where it looked, and the drawer stays (for example, while an external disk is not connected).
- With two windows open, a drawer remembers the place you saw last in either window, and the red number follows when you come back to a window.
- A link to a table by a relative path opens the file at that path first, not a copy with the same table name.

### v5.1.1670 (2026-12-29)
- Side table: the red knob grows when the pointer comes to the little side table. Its foot stays where it is, so both the knob and the table are easy to click.

### v5.1.1669 (2026-12-29)
- Fixed: with the window zoomed, a zoomed picture in the side table moved a little to the lower right each time you pressed ← or →.

### v5.1.1668 (2026-12-29)
- Side table: ← → keep the zoom and the place you look at, so you can compare the same spot from picture to picture. A PDF keeps the zoom and starts at the top of each page.

### v5.1.1667 (2026-12-29)
- Side table: the 1 on the red knob is now in the middle of the knob.

### v5.1.1666 (2026-12-29)
- Side table: the red knob now comes out of the near right corner of the little side table, so the table itself stays in sight.

### v5.1.1665 (2026-12-29)
- Side table: the number of the last drawer is now on a red drawer knob, so it no longer looks like the round buttons in Me Dock.

### v5.1.1664 (2026-12-29)
- Side table: in a folder with ten or more images, the N / O mark on the → button no longer covers the count (such as 2/261).

### v5.1.1663 (2026-12-29)
- README: the picture of the tables that wrap inside the cell now also shows the plain text a table starts from, with two spaces between the columns.

### v5.1.1662 (2026-12-28)
- README: a new picture for the tables that wrap inside the cell. It now shows the table button that appears in the table, and the table folded into one line.

### v5.1.1661 (2026-12-28)
- The red number of the last drawer covers less of the little side table: the far corner of its top is in sight.

### v5.1.1660 (2026-12-28)
- The red number of the last drawer sits closer to the little side table in Me Dock and touches its corner.

### v5.1.1659 (2026-12-28)
- The place after a link and in the drawers has a circled letter now: **Ⓝ2** is the second newest, **Ⓞ4** the fourth oldest. O4 was easy to read as 04.

### v5.1.1658 (2026-12-28)
- **One click back to the last drawer.** The little side table in Me Dock has a red number on its shoulder, 1 to 5: the drawer you opened last. Click the number, and that drawer opens at once where you left it, without the list. A click on the side table itself shows the five drawers, as before.

### v5.1.1657 (2026-12-28)
- **N** and **O** now sit on the shoulders of the two arrows of the side table, and say where each arrow goes: **N** to the newer ones, **O** to the older ones. Click either one and they change places, and so does the order. The bar is as narrow as it was before 5.1.1656.

### v5.1.1656 (2026-12-28)
- **Newest first or oldest first.** When a folder is open in the side table, a small **N** stands before the page number. Click it and it becomes a brown **O**: the oldest picture comes first. At the first picture you go to the first of the other order; anywhere else you stay at the picture you see. The link remembers it: the mark after its name is **O3** then, the third from the oldest (`#o3_…` in the comment, `#o=3` when fixed).
- **The drawers show where you were.** Each drawer has the place at its right end: N3/12 or O3/12 in a folder, P8/21 in a PDF, R5C2 in a table. Yellow floats, red is fixed, as after the links.

### v5.1.1655 (2026-12-28)
- The folder that holds live tables has a name: **Live Drawer**. One link opens your pictures, PDFs and tables beside your text, and the tables change as you change them in your note. The README and the tip of the table button (▦+) use it now.

### v5.1.1654 (2026-12-28)
- **An empty folder opens too.** A link to a folder with no pictures, PDFs or tables in it opens beside your text with nothing in it. Copy the 🔗 of a table, click the table button (▦+), and the first card goes in. You no longer need a picture there first.
- If you delete everything from a folder in Finder, its drawer in the history opens empty; if something was put in meanwhile, it is shown.

### v5.1.1653 (2026-12-27)
- The table button in the side table is yellow only while the 🔗 of a table is still what you copied last. Copy anything else, in any app, and it goes gray. On a Mac, MeOS looks at the number of copies for this, not at what you copied.
- The file of a table card has the same name as the table, date and time included, so two cards are never mixed up. Cards made with 5.1.1651 and 5.1.1652 are renamed when you come to them. A name you gave the file yourself stays.

### v5.1.1652 (2026-12-27)
- **A button to put a table into the folder.** It stands to the left of the name while a folder is open in the side table. Copy the 🔗 of a table and it turns yellow; click it, and the table goes into the folder. Cmd+V still works, and you can also paste the link into the name box.
- Fixed: after you went from a table in a folder to its note, the link to the folder could get a cell position it should not have (`#R3C2fl`), and then it no longer opened. Links that already have it open again, and the extra part goes away the next time you close the side table.

### v5.1.1651 (2026-12-27)
- **A table in a picture folder.** Copy the 🔗 of a table, open a folder beside your text and press **Cmd+V** (Ctrl+V on Windows and Linux). A small card goes into the folder, and when you come to it with ← →, the table itself is shown, live from its note. Pictures, PDFs and tables now open from one link.
- The card is a small SVG picture. It holds the name of the table and the path of its note, never the contents. In Finder or on GitHub you see a card with the name on it. While the note is locked or the table is gone, you see the card and the reason.
- Rename the table there, and the card is renamed with it.

### v5.1.1650 (2026-12-27)
- **PDFs in a picture folder.** A link to a folder skipped its PDFs without a word. Now each PDF stands among the pictures as one page, with a red **PDF: Enter** label. Press Enter or click the label to go in and turn its pages with ← →. **Esc** brings you back to the folder, and the page you were reading stays there as the cover, also after a restart.
- A folder with PDFs only opens too. If there is nothing to show in a folder, the message says so.

### v5.1.1649 (2026-12-27)
- The history of the side table has a name: **Hyper 5-Drawer Side Table (H5DST)**. From outside it has one drawer, inside there are five. The README and the tips use it now.

### v5.1.1648 (2026-12-27)
- The drawer you looked into last is green now, with a red knob: 🔴 marks the last one you pressed, as in the puzzles. Yellow was lost in the color of the wood. The one before it is still blue.

### v5.1.1646 (2026-12-27)
- A link to one picture opens the drawer of its folder, and the drawer keeps the folder in its name (folder/picture).

### v5.1.1645 (2026-12-27)
- **A drawer stays where it is.** In the history list of the side table, opening something again no longer moves it to the top, so what is in the third drawer stays in the third drawer. Only something new goes in at the top, and the others move down by one.
- **The drawer you had open before the last one is blue**, next to the yellow one you looked into last, so you can go back and forth between the two.
- A folder keeps its drawer when you add pictures to it.

### v5.1.1644 (2026-12-27)
- **The drawer you looked into last is yellow**, also after you closed the side table. Its knob shines only while it is open beside your text.

### v5.1.1643 (2026-12-27)
- **The history list looks like a chest of drawers.** Every row is a drawer with a round brass knob. The one you have open beside your text is yellow, and its knob shines.

### v5.1.1641 (2026-12-27)
- **The history list has the color of the wood of the side table**, so it stands out from Me Dock. It hangs a little lower on a longer tail, and the date of your last edit stays visible above it.

### v5.1.1640 (2026-12-27)
- The tail of the history list is slimmer and longer: it passes between the legs of the little side table and ends right under the drawer.

### v5.1.1636 (2026-12-27)
- **The history list in Me Dock has a tail**, like a speech balloon, pointing at the little side table it comes from.

### v5.1.1635 (2026-12-27)
- **100% is green**, on the number and on the **⊙** button: the place where the zoom stops once on its way. Yellow is anywhere between, red is an end.
- Fixed: in a narrow Me Dock the zoom buttons dropped to the second row since the zoom number was added.

### v5.1.1634 (2026-12-27)
- **The zoom number takes the color of the zoom button**: yellow, and red at the two ends (20% and 800%).

### v5.1.1633 (2026-12-27)
- **The side table shows the zoom as a number**, such as 800%, right under the picture number (1 / 4). 100% is the full width of the side table; for a table it is the normal letter size. The range is 20% to 800%.

### v5.1.1632 (2026-12-27)
- **A click keeps the spot under the pointer too.** In the side table a click or Shift+click zooms around the pointer, as ↑ ↓ and a pinch do. The spot you click no longer slides to the middle, so the picture stays under the pointer while you shrink it.

### v5.1.1631 (2026-12-27)
- **A click beside the picture zooms too.** In the side table a click on the empty space around a picture enlarges it and Shift+click shrinks it, around the middle. Shift+click no longer selects the picture and turns it gray.

### v5.1.1630 (2026-12-27)
- **A pinch stops once at the full width**, just as holding ↑ or ↓ does. Lift your fingers and pinch again to go on. Cmd+wheel does the same.

### v5.1.1629 (2026-12-27)
- **The little side table is always there** next to the file name in Me Dock, even before you have opened anything beside your text. The list is simply empty then.

### v5.1.1628 (2026-12-27)
- Fixed: the side table button was missing after an update when your diary has an encrypted membrane. The last 5 tables and pictures from such a diary are now kept too. They are stored encrypted, in the same place as the key of MeOS (the keychain on macOS), never as plain text, and are listed only while the diary is open.

### v5.1.1627 (2026-12-27)
- **Pinch Loop: a pinch goes round too.** A pinch stops at the largest or smallest size. Lift your fingers, pinch the same way once more, and the picture goes round to the other end, with the spot under the pointer still in place. Cmd+wheel does the same.

### v5.1.1626 (2026-12-27)
- **What hangs from the menu bar steps aside (macOS).** Rest the pointer on it for 3 seconds without clicking and everything hanging there hides, so you can press the button underneath. It comes back after 10 seconds, once the pointer has left that spot. A red reminder that appears under a resting pointer does not hide.

### v5.1.1625 (2026-12-27)
- **The smallest size appears where the pointer is.** Going round from the largest size to the smallest (and back) no longer throws the picture to the top: the spot under the pointer stays under it. **⊙** still puts the picture at the top.
- **An enlarged picture moves up and down too**, not only sideways, even while it is shorter than the side table.

### v5.1.1624 (2026-12-26)
- Fixed: a picture shorter than the side table slid down from the pointer with every press of ↑. The spot under the pointer now stays put there too.

### v5.1.1623 (2026-12-26)
- **↑ and ↓ zoom around the pointer.** While the pointer is on the picture, the spot under it stays put, as with a pinch. Off the picture, and with the **＋** **－** buttons, the middle stays in the middle.

### v5.1.1622 (2026-12-26)
- **The side table zooms around the middle of what you see.** With **＋** **－** and ↑ ↓ the middle stays in the middle, and if you shrink a picture and enlarge it again you are back at the same spot. With a pinch or Cmd+wheel, the spot under the pointer stays put.

### v5.1.1621 (2026-12-26)
- **The zoom of the side table goes round, like the pages.** At the largest size (800%) **＋** turns red, at the smallest (20%) **－** does; press once more and you are at the other end. A held key stops there first. Clicking a picture and the wheel do not go round.

### v5.1.1620 (2026-12-26)
- The **fl** / **fx** button of the side table now reads **FL** / **FX**. What is written in your text stays the same (`#page=8fl`).
- With only two pictures, the arrows are red in turn: each of the two is an end, so yellow no longer appears.
- Fixed: the FL button was missing for a folder whose name ends with a space.

### v5.1.1619 (2026-12-26)
- **↑ and ↓ zoom the side table.** ← → change the picture, ↑ ↓ change its size. Hold a key and the zoom stops once at the full width; press again to go past it.
- The eye button (Quick Look) now stays at the right of **Set**, next to ×.
- Fixed: a folder or file whose name ends with a space did not open from its link after you dropped it into a note.

### v5.1.1618 (2026-12-26)
- The zoom button of the side table is now small and round: about the height of the buttons beside it, so it takes less room in the row.

### v5.1.1617 (2026-12-26)
- **One zoom button in the side table.** **＋** on top, **－** below, and a wedge with **⊙** pointing into them from the right. The part that is true now is yellow: ＋ when enlarged, － when reduced, ⊙ at the full width.

### v5.1.1616 (2026-12-26)
- **The history of the side table is kept.** The last 5 tables and pictures are still there after you update MeOS or restart VSCodium, each at the place and size you left it. Only where they are is saved, not what is in a table. Anything from an encrypted diary is not saved at all: it stays in the list only while the window is open.

### v5.1.1615 (2026-12-26)
- **Rename a table from the side table.** The box at the top now shows the full name of the table you are looking at. Click it, change it, press Enter: the name in your text and the links to the table change with it, just like the name of a picture.
- In the history list, the one you are looking at now has its whole row tinted.

### v5.1.1614 (2026-12-26)
- **The side table button in Me Dock.** It is now just the little side table, without the ▾. Click it: the list hangs right under it, and the white arrow appears on the table.
- **The list shows each table by its full name** (the name on its own line, such as `table_20261226s131249JST`). Rename a table there or in Edit Me, and the list and the open side table follow.

### v5.1.1613 (2026-12-26)
- **A history for the side table.** The last 5 tables and pictures you had beside your text, from any file. Press the ▾ at the right end of the name in the side table, or, after you closed it, the little side table next to the file name in Me Dock. Each one opens at the cell or picture where you left it, without leaving the file you are writing in. The list lasts until you close the window.

### v5.1.1612 (2026-12-26)
- **Fixed: Cmd+← / Cmd+→ stopped working, and the caret could jump far away.** If you left a table cell open in WYSIWYW and went to another file, the keys still belonged to that cell: Cmd+← / → did nothing, and Return or Esc sent the caret to the table's line number in the wrong file. The cell keys now work only in the file the cell is in.
- **The side table (or image) stays when you switch files.** It comes back at the same cell or picture and the same zoom. Only you close it, with × or Esc, and closing it keeps you in the file you are in.

### v5.1.1611 (2026-12-26)
- **The writing-mode button is on the table's own line too.** It is the last button there, after the side table. Press it to switch between Raw and WYSIWYW without leaving the table; Opt+click for X-ray.

### v5.1.1610 (2026-12-26)
- README: the three writing modes are shown with the pictures of their own buttons, fountain-pen nib and all, in place of the pencil emoji. No change in how MeOS works.

### v5.1.1609 (2026-12-26)
- **A link to one picture shows its place in the folder.** A red **N3** after the name means it is the third newest of the pictures you can page through. Red, because the link always opens at that picture; the number moves when newer pictures come in. A picture that is alone in its folder has no number.
- The number after a folder link fixed at a picture is updated soon after you add or remove pictures. It could lag by up to 30 seconds.

### v5.1.1608 (2026-12-26)
- **Side Table: a link to one picture now lets you page through its folder.** It opens at that picture, and ← / → go through the other pictures in the same folder, newest first, as with a folder link. The link itself is not changed: it always opens at its own picture.

### v5.1.1607 (2026-12-26)
- README: three more articles in the list.

### v5.1.1606 (2026-12-26)
- The version for the stores. The first time you switch to 🩻, the writing-mode button goes round all three modes for 24 hours, so you can get to know them.

### v5.1.1605 (2026-12-26)
- 🐛 Tables: the line under a row could be missing when the row's text was almost exactly as wide as the wrap width. MeOS counted the row as two lines tall, because it took a full-width character to be a little wider than it is. It now measures the real width in your editor font.
- 🐛 Tables: when a row takes two lines only because its source is long (a formula, ~~strikethrough~~), the vertical lines now run through the empty second line.

### v5.1.1604 (2026-12-25)
- README: a new picture, "one file, three regions", and a note on the right cortex and hippocampus. No change in how MeOS works.

### v5.1.1603 (2026-12-25)
- **Side Table: the right-click menu has only Copy.** Cut and Paste did nothing there. With nothing selected, no menu opens. The name field keeps all three.

### v5.1.1602 (2026-12-25)
- README: the part on stop lines now says what Cmd+↓/↑ does at a membrane. It halts in front of one made with Create and then goes in; it jumps over a ♥ or letter membrane. No change in how MeOS works.

### v5.1.1601 (2026-12-25)
- README: the examples of MeOS links are shown on the store page as they are written. The build used to turn them into long web addresses. No change in how MeOS works.

### v5.1.1600 (2026-12-25)
- **PDF pages beside your text are drawn by PDF.js on every system**, so everyone sees the same page and can select its text. The Kit / JS button of 5.1.1597 is gone. On macOS, the eye button shows the page as PDFKit draws it, in its own window.
- On macOS, a PDF that PDF.js cannot read, or one over 200 MB, is still drawn by PDFKit.
- Fixed: selecting text in a PDF page (5.1.1599) would not have worked on Windows and Linux.

### v5.1.1599 (2026-12-25)
- **Select and copy text from a PDF in the Side Table.** When the page is drawn by JS (PDF.js: always on Windows and Linux, and with the JS button on macOS), drag over the text and copy it.
- On such a page the pointer is no longer always a magnifier. It becomes one after you press + or −, and goes away at 100% or with ⊙. While it is a magnifier, a click zooms and a drag selects. Pictures, scanned pages and pages drawn by Kit work as before: click to zoom.

### v5.1.1598 (2026-12-25)
- **The Quick Look window is now MeOS's own (macOS).** The title is just the file name; the word "[DEBUG]" is gone. A PDF opens at the page you were looking at beside your text, and you can select its text and copy it with Cmd+C. The title shows the page number. Space, Esc or Cmd+W closes the window, and a button in the title bar opens the file in its usual app.

### v5.1.1597 (2026-12-25)
- **PDFs open beside your text on Windows and Linux too.** MeOS now comes with PDF.js, the PDF library of Firefox. Until now this worked only on macOS. Not tested on a Windows or Linux machine yet; please tell us how it goes.
- **On macOS you can choose who draws the page.** The **Kit** button above a PDF page switches to **JS** (PDF.js) and back to PDFKit, the library Preview uses. The page and the zoom stay as they are, so you see at once what differs. MeOS remembers your choice.
- PDF.js is loaded only when it is needed. Me Dock may now read MeOS's own files, which PDF.js needs; it still cannot reach any website.

### v5.1.1596 (2026-12-25)
- README: a picture of the Side Table, from dragging a folder in to seeing its pictures beside your text. No change in how MeOS works.

### v5.1.1595 (2026-12-25)
- **Click a wide table while the wrap width is off, and MeOS switches it on.** A table wider than 50 columns cannot be drawn without a fixed width. The width is the one you last used, 50 at first. A message says what happened and how to go back: open the wrap-width button in Me Dock and turn the switch off.
- If you turn the switch off yourself, a click on a table leaves it off. The table button still switches it on, because it has to.

### v5.1.1594 (2026-12-25)
- **Markdown wraps at 50 columns from the start.** MeOS can only draw a table, wrap its long cells and let you edit a cell in place when it knows the wrap width. VSCodium's own setting for Markdown, "wrap at the edge of the window", does not tell. So on a fresh install these features did not work, and now they do. About 50 columns is also a comfortable line to write and read. If you like 90, drag the bar in Me Dock's wrap-width button. A width you set yourself for Markdown is kept.
- **The wrap-width button has an on/off switch.** Off wraps at the edge of the window. The width is remembered for when you switch it on again. Choosing a width, by the bar or with ↻, also switches it on; before, this did nothing while lines wrapped at the window.
- With the switch off, tables that fit in 50 columns are still drawn, and you can edit their cells in place.
- The bar of the wrap-width button opens inside Me Dock, however narrow it is.

### v5.1.1593 (2026-12-24)
- README: the part about the table beside your text is easier to read, and says how the two views share one cell. No change in how MeOS works.

### v5.1.1592 (2026-12-24)
- The table in your text and the table beside it now move together. Go to another cell in the editor, by mouse, arrow keys or Tab, and the yellow frame follows at once, in Raw and WYSIWYW alike; a long table scrolls only when the cell is out of sight. While you edit a table as raw text, the side table shows which cell you are in.
- The other way too: click a cell in the side table and the editor goes to that cell, ready to type. This happens only while your caret is in that table. When you are reading a sentence with the table beside it, a click there leaves your caret where it is.

### v5.1.1591 (2026-12-24)
- The side-table button on a table's own line now opens the table at the cell you are in, with the same yellow frame as a link. Before, this one way always started from the top with no frame.

### v5.1.1590 (2026-12-24)
- One place for both ways of reading a table. Cmd+click on a table link now lands on the cell in its `R5C3`, and when you leave the table the link keeps the last cell you were in. So what you see beside your text and where you land in the table are the same cell. A fixed link (red) always lands on its own cell and is never rewritten.
- The little wooden side table takes you to the cell you were looking at, not to the last cell you edited.
- In WYSIWYW mode you land inside the cell, ready to type, and the table keeps its shape. It used to open as raw text. The same holds when you press a table link while a cell is open.

### v5.1.1589 (2026-12-24)
- A link to a table remembers your place too. Click a cell in the table beside your text to mark it, or just scroll; when you close the table, the link keeps the row and the column, `R5C3`, and opens there next time with the cell framed. Each link has its own place, and the place stands after its name.
- The **fl** / **fx** button works for tables as it does for PDFs and folders: `#R5C3fl` floats, `#R5C3` is fixed. Links you already have keep working, and renaming the table keeps the place.

### v5.1.1588 (2026-12-24)
- A fixed link to a folder now keeps just the number, `pics#n=3`, the third newest picture, as a PDF keeps its page. The file name is no longer written. Links fixed by name in 5.1.1580 to 5.1.1587 (`pics#pic=a.png`) are still read.

### v5.1.1587 (2026-12-24)
- The side table: opened in the middle, both arrows are gray, because you have not moved yet. Your first press now always turns its arrow yellow, even when it brings you to the first or the last picture. Before, it could jump from gray to red.

### v5.1.1586 (2026-12-24)
- The side table: at the first or the last page or picture, the arrow on that side is red, whether you opened it there or turned to it. To go on to the other end, press it twice: the first press is a safety stop. If you hold the key down, it stops at the end, and the next press goes on.

### v5.1.1585 (2026-12-24)
- When the side table opens at the first or the last page or picture, the arrow on that side is red from the start.

### v5.1.1584 (2026-12-24)
- A new link to a folder or a PDF shows a yellow `N1` or `P1` from the start, because that is where it will open. An empty folder shows nothing.

### v5.1.1583 (2026-12-24)
- Fixed: after you turned to another page or picture and closed the side table with ×, the number after the name of the link (`P3`, `N3`) changed only at your next click in the text. It now changes when you close.

### v5.1.1582 (2026-12-24)
- At the page or picture you fixed, the button now reads **fx** (fixed) in red. Yellow **fl** and red **fx** never exist together: a click on a gray **fl** lets the link float again, a click on the yellow **fl** fixes it here, and a click on the red **fx** lets it float.

### v5.1.1581 (2026-12-24)
- The **fl** button turns red at the page or picture you fixed. Turn to another one and it is gray, so you can see which one is fixed. Yellow still means floating. The page after the name of a link follows: yellow for floating, red for fixed.
- A link to a folder shows its number after the name too: `N3` is the third newest picture.

### v5.1.1580 (2026-12-24)
- The **fl** button is there for folders too. Yellow: the link opens at the picture you saw last, or at a newer one. Press it, and the link is fixed at the picture you see: `pics#pic=a.png`. It is fixed by the name of the file, so it stays the same picture when new ones are added, and it follows when you rename the picture in the side table. ← → still walk through the whole folder.

### v5.1.1579 (2026-12-24)
- A PDF link shows the page it will open at, right after its name: `P6`. Yellow means the page floats with you, gray means it is fixed, the same colors as the **fl** button. It is drawn from the link itself, so the name you wrote is never changed. A link that has no page yet shows nothing.

### v5.1.1578 (2026-12-24)
- The page in a PDF link is written the way the Web writes it: `#page=3` is a fixed page, the link always opens there. A page that follows you is `#page=8fl`, fl for floating: the page you saw last. The button next to the page number is **fl** now, not fx: yellow while the page floats, pale when it is fixed. `#page=3fx` from the last versions is still read as fixed. A `#page=8` that versions 5.1.1575 to 1577 wrote on their own now counts as fixed; press **fl** once to let it float again.

### v5.1.1577 (2026-12-24)
- A PDF beside your text has an **fx** button next to the page number. Press it and the link you came from always opens at that page. It is pale while the page is free and yellow when it is fixed; on other pages it reads `3fx`, the page it is fixed at. Press again to let it go.

### v5.1.1576 (2026-12-24)
- Cmd+click on a link to a picture, a PDF, a folder or a table no longer opens the thing beside your text as well. It only goes to where it is kept.
- Cmd+click on a PDF, Word, Excel, video or audio link shows the file in Finder, like pictures, instead of opening it in its app. You see what lies next to it and decide yourself whether to open it.

### v5.1.1575 (2026-12-24)
- Links that open beside your text have a small 🔗 after their name: it copies the link, so you can paste the same one somewhere else. Pasted into a file in another folder, its path is adjusted so it still finds the file. While the PDF or folder is open, the copy starts at the page you see.
- A PDF link remembers the page you saw last again. The page is kept in the comment under each link, so two links to the same PDF can stay at different pages. `#page=3fx` fixes the page: that link always opens at page 3. A page written in the sentence itself, `[name](file.pdf#page=12)`, is never changed.
- PDF links have their own icon.
- Cmd+click on a link to a single picture shows it in Finder. Folders and PDFs already did something, pictures did nothing.

### v5.1.1574 (2026-12-24)
- Pictures are plain links now. A file or folder dropped on an empty line becomes one link and nothing else: no membrane lines around it. A table has something to hold in the text, a picture does not. The 🖼 line that offered to wrap picture links is gone too. Image membranes you already have keep working.
- A folder link remembers the picture you saw last wherever it stands, not only inside an image membrane.

### v5.1.1573 (2026-12-23)
- Links to a table or an image: the little side table after the name is gone again, it made the text heavy. The table or picture mark in front of the name does both now: press it to show, press it again to put away. On the line with the cursor, press the 👻.

### v5.1.1572 (2026-12-23)
- Links to a table, an image membrane or an image have the little side table after their name too. Press it to show the thing in Me Dock, press it again to put it away. On the line with the cursor, where you see the raw text, it stands right after the 👻.

### v5.1.1571 (2026-12-23)
- Side Table: the arrow pointing left now starts at the back corner of the little table, so more of the table top shows.

### v5.1.1570 (2026-12-23)
- Side Table: the arrow is thicker now and reaches out over the edge of the little table. The button on a table or image membrane has the same picture turned around, with the arrow pointing right: put it on the side table.

### v5.1.1569 (2026-12-23)
- Side Table: the little table itself is now the button that takes you back to where the table or image comes from. It has an arrow on its top. The separate arrow button is gone.

### v5.1.1568 (2026-12-23)
- The panel that shows a table or an image beside your text has its own logo now, a small wooden side table, at the left end of its bar.

### v5.1.1567 (2026-12-23)
- The table or image shown beside your text has a new button at the left end of its bar: back to where it comes from. It takes you to the table or the image membrane, in the cell or line where it lives. If you opened it from a link in a sentence, press again to go to that link. What is shown stays open.

### v5.1.1566 (2026-12-23)
- The U-turn button no longer writes △ for the empty cells at the end of a row. They are not needed: a short row is filled with empty cells when you press the table button.

### v5.1.1565 (2026-12-23)
- The U-turn button (table → plain text) now puts a △ in every empty cell and separates the cells with two spaces instead of tabs, so you can see and edit the empty cells. The table button turns it back into the same table. A paste that became a table by itself still comes back exactly as it was pasted.

### v5.1.1564 (2026-12-23)
- Making a table from plain text: a △ alone between two columns becomes an empty cell. A new △ button right of the table button puts one at the caret, with two spaces on each side. In a table that rates things with ○, ◎ or ×, △ stays as it is.

### v5.1.1563 (2026-12-23)
- Making a table from plain text: when columns are separated by two spaces and a stray tab is hidden in one of the lines, that line is now split into all of its columns. Before, it was split only at the tab. Text separated only by tabs works as before.

### v5.1.1562 (2026-12-23)
- Command Palette: the 59 internal parts of the mGATE buttons (many of them with the same name, such as "mGATE: M") are no longer listed, and neither is the paused "Fit Tables to Width…". The tab bar buttons and keys work as before.
- Still listed, only when they apply: show or hide mGATE in the tab bar, show or hide it in the menu bar, and choosing the front button.

### v5.1.1561 (2026-12-23)
- Cleanup: eight leftover menu entries for table commands are gone. They never showed in the Command Palette and only wrote eight error lines to the log at every start. Table keys and buttons work as before.

### v5.1.1560 (2026-12-23)
- Tables and image membranes: pressing the orange arrow button again closes what it opened. Pressing the button of another table or image membrane switches to that one. 🖼 on an image membrane works the same way.

### v5.1.1559 (2026-12-23)
- Image membranes: the same orange arrow button as on tables, right after 🖼, shows the images beside your text. It is there with the caret inside, with the caret outside, and when folded. 🖼 still works as before.

### v5.1.1558 (2026-12-23)
- Tables: the button that shows a table beside your text is now on a folded table too, right after the table icon, so it stays in the same place however long the name is. The table icon itself is only a mark again.
- That button has a new picture: lines of text with an orange panel and an arrow, meaning "open beside the text".

### v5.1.1557 (2026-12-23)
- Tables: a new button at the right end of a table's lines shows the table beside your text, over Me Dock. No link is needed. On a folded table, the table icon does the same without unfolding it.

### v5.1.1556 (2026-12-23)
- README: a new section on editing tables in place, `ins`, table membranes, tables, pictures and PDFs beside your text, dragging files in from Finder, and the weights on membranes. Four outdated sentences about tables are corrected.

### v5.1.1555 (2026-12-23)
- Image viewer: rest the pointer on the file name to see the full path of the picture, with the folder it is in shown in bold. It appears even when tips are turned off with the ? button.

### v5.1.1554 (2026-12-23)
- Opening a note no longer leaves it with unsaved changes you did not make. The 🍏 mark on a 🌅LaunchD line is brought up to date the next time you edit the note, not when you open it.
- The same file is no longer read a second time in the background under its other address (an ordinary tab and the vault 🔐). If both tabs are open, the ordinary one is closed when it has nothing unsaved.
- When unsaved text comes back after a restart but the file on disk is newer, MeOS says so first: how many lines are only on each side, with “Use the newer file” and “See what differs”.

### v5.1.1553 (2026-12-23)
- Shift+drag also moves files when the note is open through the vault (🔐). It used to link to the file and leave it where it was. Links to files under the note’s folder are now short there too.
- Dropping onto a note that has never been saved now says why nothing can be moved: save the note first.

### v5.1.1552 (2026-12-23)
- Images, folders, PDFs and other viewable files dropped into a note are written the way image membranes are linked: `[name](👻)` in the text, and `[!](path)` in the folded comment below it. The 👻 button writes single images the same way, and puts the ordinary `![name](path)` back when you open them.

### v5.1.1551 (2026-12-23)
- Files dropped on an empty line now arrive as a finished image/file membrane, the same form the 🖼 button makes. Dropped inside a sentence or a table, they are still plain links.
- The image viewer’s Quick Look button now shows the same eye as Finder’s.

### v5.1.1550 (2026-12-23)
- Shift+drag from Finder now asks where to move the file. The usual Mac folder panel opens with a “Move Here” button; you can make a new folder there, and Cancel leaves everything as it was. It opens at the folder you chose last time for this note (images and other files are remembered separately).

### v5.1.1549 (2026-12-23)
- While the gripping hand of a Shift+drag is shown, the arrow is hidden, so the hand is not covered.

### v5.1.1548 (2026-12-23)
- The gripping hand of a Shift+drag now sits exactly at the pointer: its hot spot is the tip of the arrow.

### v5.1.1547 (2026-12-23)
- With mGATE running, a gripping hand now appears beside the pointer while you Shift+drag a file over the editor: let go, and the file moves next to your note. A plain drag shows no hand. The hand follows your “Pointer hand” setting.

### v5.1.1546 (2026-12-23)
- Dragging from Finder is now two gestures: **a plain drag adds a link** (the file stays where it is), and **Shift+drag moves** the file or folder next to your note and links to it. This needs the “Drop on Me” switch on (it was called “Drop in Me”). While it is off, Shift+drag only adds a link.
- Cmd+drag and Cmd+Opt+drag, described in 5.1.1541 and 5.1.1544, are gone: VS Code refuses drops from Finder with those keys.
- A message now says when a drop only added a link.

### v5.1.1545 (2026-12-23)
- ↗ in the image and PDF viewer now shows the file in Quick Look (macOS). Cmd+click ↗ opens it in its own app, such as Preview.
- The “Drop into text” switch is now called “Drop in Me”. It and “Standards > v” are narrower.

### v5.1.1544 (2026-12-22)
- New: a “Drop into text” switch in Me Dock. ON: files and folders from Finder drop into your text without Shift — **Cmd moves**, **Cmd+Opt** (or no key) only links — and a dropped folder no longer replaces your window. OFF is VS Code's own way, as before.
- It is off until you turn it on, and is saved for the current folder only. While it is on, you cannot drag a tab to split the editor.

### v5.1.1543 (2026-12-22)
- New (macOS): click a link to a Word, Excel, PowerPoint, Pages, Numbers, Keynote, video, audio or HEIC file to see it in a Quick Look window. In a file membrane, the 📄 button shows all its files there. Cmd+click opens the file in its own app.
- New: ↗ in the image and PDF viewer opens the file you are looking at in its own app, such as Preview.

### v5.1.1542 (2026-12-22)
- New: read a PDF beside your text (macOS). Click a link to a PDF, such as `[paper](files/paper.pdf)`, and its pages open over Me Dock: ← → turns the page, a click zooms in. Cmd+click opens it in your PDF app. On GitHub it stays an ordinary link.
- Add `#page=12` to a link to open at that page — handy for citations. In an image membrane, the page you saw last is written there for you.
- Text in the pages cannot be selected or searched here, and PDFs locked with a password open only in their app.

### v5.1.1541 (2026-12-22)
- New: drag files and folders from Finder into your text. Hold Shift (VS Code needs it to drop into text), and add the same keys as in Finder: **Shift+Cmd moves** the item next to your note — images and folders of images into `img/`, everything else into `files/` — and links to it. **Shift+Cmd+Opt**, or Shift alone, leaves it where it is and only links to it. A folder moves as a whole and becomes one link that opens all its images.
- Nothing is overwritten: if the name is taken, a number is added. From another disk, the copy is checked first and the original goes to the Trash. The message after a move has a “Put it back” button.
- Moving needs macOS; on other systems a drop always makes a link.

### v5.1.1540 (2026-12-22)
- Fixed: with the cursor outside a table, bold and highlighted words in its cells ignored their colors and were drawn as plain bold. They now look the same as with the cursor inside, and the same as in the table shown beside the text.

### v5.1.1539 (2026-12-22)
- Fixed: pressing 👻 with the cursor right before or right after a link hid the whole line instead of stowing the link. The brackets are not visible there, so both places now count as being on the link.

### v5.1.1538 (2026-12-22)
- A link to a folder of images can now be written as an ordinary link, with the "show it here" mark kept in the hidden comment: `[Summer](👻)` and `[!](img/summer)`. Press 👻 on a folder link to get this form. A click shows the images over Me Dock; other apps see a plain link to the folder.
- Cmd+click (Ctrl+click on Windows and Linux) on a link to a folder opens the folder in Finder or the file manager.

### v5.1.1537 (2026-12-22)
- Tables can be shown over Me Dock. Copy a link with 🔗 on a table's line and paste it into a sentence: a click shows the table beside your text, and Cmd+click still jumps to it. The cursor stays where you are writing, the header row stays in view while you scroll, and the table is redrawn when you edit it. Merged cells, calculated values and colours are drawn too.
- The mark that means "show it here instead of jumping" is now kept in the hidden comment, `[!](file.md#name)`, so other apps see an ordinary link. Links written earlier with a leading `!` still work.

### v5.1.1536 (2026-12-22)
- With the caret on the opening or closing line of a membrane, the 👻 button in Me Dock switches all the 👻 links and images in that membrane to ordinary Markdown links, ready for GitHub. Press it again to stow them. Stowing also takes in ordinary image links on this computer, so long paths no longer make lines wrap early. Nothing outside the membrane changes.
- An image link stowed with 👻 is now drawn as 🖼 name, and a click shows the image over Me Dock.

### v5.1.1535 (2026-12-22)
- Ordinary image links such as `![name](img/picture.png)` in a sentence are now drawn as 🖼 name. Click one to see the image over Me Dock; put the caret on the line to edit it as usual. The text in the file is not changed, so the same line shows the image itself on GitHub. Images on the Web, in tables and in code are left as they were.

### v5.1.1534 (2026-12-22)
- Image membranes: the images of a folder are now shown newest first (by the date they were last modified).
- Image membranes: the image you saw last in a folder is remembered. Its number is written at the end of the folder link in the membrane, such as `img/summer#3_20261222T125338JST`, so every link to that membrane continues from the same place. If an image was added or replaced after that, the viewer starts from the newest one.

### v5.1.1533 (2026-12-22)
- Image viewer: for an image that comes from a folder link, the name box shows `folder/file`. Change the part before `/` to rename the folder, the part after it to rename the file, or both at once. Links to the folder and to anything inside it are updated.

### v5.1.1532 (2026-12-22)
- Image membranes can hold a link to a folder. All the images in that folder are shown in the viewer, in name order, and images you add to the folder later are included the next time you open it. Folder links and image links can be mixed. Folders inside the folder are not searched.
- Image viewer: images are now read one at a time as you reach them, so a folder with hundreds of images opens quickly.

### v5.1.1531 (2026-12-22)
- Image viewer: the arrow for the direction you last moved now stays yellow.
- Image viewer: the first and last images are marked. The arrow that has nowhere further to go gets a bar beside it. Press it there and it turns red and stops once; press again to go round to the other end. Holding ← or → also stops at the end.

### v5.1.1530 (2026-12-22)
- Image viewer: the buttons for the previous and next image have bolder arrows, and the one for the direction you moved lights up briefly, whether you click it or press ← →.
- Fixed: after clicking one of those buttons, the ← → keys left a yellow frame on it, whichever way you moved.

### v5.1.1529 (2026-12-22)
- Image viewer: the name box now holds the file name of the image shown. Change it and press Set (or Enter) to rename the file itself, without going to Finder. Links to that file are updated in open files and in the other `.md` files of the folder. The extension stays the same, and a name already used in that folder is refused. The time stamp button is gone, and the text in the box is smaller.
- Renaming an image, file or table membrane: put the caret on its opening or closing line and use Edit Me in Me Dock. Both lines and the links to it in open files follow.
- Fixed: an image whose file name contains spaces was skipped in an image membrane, so the viewer showed one image and no ⇦ ⇨.
- Fixed: a link copied from a renamed image membrane still showed its time stamp.

### v5.1.1528 (2026-12-22)
- New: show images from inside a sentence. An image membrane is where images are kept, one or many. Press its 🔗, paste into any sentence, and the link appears as "🖼 image". Click it to see the images over Me Dock while the text stays where it is; Cmd+click to warp to the membrane. The same membrane can be linked from as many places as you like, in any file.
- In the text the link is `![image](👻)` with `[](file.md#image_…)` in the FC line below. The leading `!` means "show"; a link without it warps, as before. The time stamp is left out of the visible name, and color and underline work as with other links.
- Renaming an image / file membrane also updates its links in the files that are open.
- Image viewer: ← → keys move between images. Esc or × returns you to where you were writing.
- With the caret outside, the closing line shows ▲ and 🖼 too, like the opening line.
- Changed: a sentence that contains an image is no longer offered a membrane of its own (added in 5.1.1527). Paste a link there instead.

### v5.1.1527 (2026-12-22)
- Image membranes now read ghost links: `![name](👻)` with the address in the FC line below. The name is drawn like any other ghost link, and 🖼 shows the image.
- An image inside a sentence can have a membrane too (ghost or plain `![name](file)`). Put the caret on the line and press 🖼; the whole line goes in, with its FC lines. Headings, lists, quotes and table rows are left alone.
- With the caret outside, the opening line of an image membrane keeps ▼ and 🖼, without the dashed line, and both can be pressed from there. Lines hidden with 👁 still show nothing.
- Image viewer: smaller buttons, separate ＋ － ⊙, and the name box has a row of its own. ⇦ ⇨ appear only when there are two or more images.

### v5.1.1526 (2026-12-22)
- New: image / file membranes. A link only says where a file is on disk; the membrane gives that one place in your note a name of its own, with the time you made it: `-f.- fCN=image_…` … `-.f⊕- fCN=image_…` (other files: `file_…`). The same image linked twice becomes two places you can tell apart, search for (`fCN=image_`) and link to.
- Put the caret on a line that holds only an image or file link: a 🖼 button appears beside it. Press it to add the membrane. Links on consecutive lines go in together.
- Buttons on the membrane lines: 🖼 show the images in Me Dock, 🔗 copy a link to this place, 👁 hide the lines while the caret is outside, × remove the lines (the link stays). ▼▲ fold it, as with tables.
- The image viewer opens over Me Dock only when you press 🖼: click to zoom in, Shift+click to zoom out, Cmd/Ctrl+click to fit, ⇦⇨ for the next image, × or Esc to close. Its name box renames the membrane. Image files on this computer only; Web images and PDF pages are not shown yet.

### v5.1.1525 (2026-12-22)
- Fixed (tables, WYSIWYW): a table with many columns fell back to its raw text, so cells got no blue frame and `ins` did not work. When the usual spacing does not fit the wrap width, the table is now drawn without the spaces beside the vertical lines.
- Fixed: Return after `ins…` in a table shown as raw text split the row in two. It now runs the command there as well.

### v5.1.1524 (2026-12-22)
- New (tables, WYSIWYW): a minus deletes. `ins←-1` removes the column on the left of the cell, `ins↓-2` two rows below, and both can be mixed: `ins←-1→2`. The cell you are in and the header row are never deleted.
- Merged cells shrink, and counted formulas such as `Σ↑3` lose the deleted cells from their count. Results are recalculated.

### v5.1.1523 (2026-12-22)
- Removed (tables, WYSIWYW): `<` `>` `^` `v` are no longer read as arrows in calculations and merges either. Use ← → ↑ ↓ everywhere: `Σ↑`, `✖←2`, `🤝→2`.

### v5.1.1522 (2026-12-22)
- Changed (tables, WYSIWYW): each arrow of `ins` takes its own number, so one line grows the table in every direction: `ins←1→2↑3↓1`. An arrow without a number means 1.
- Removed: `<` `>` `v` `^` are no longer read as arrows after `ins`. Use ← → ↓ ↑.

### v5.1.1521 (2026-12-22)
- New (tables, WYSIWYW): arrows can be combined. `ins←→` (or `ins<>`) inserts a column on both sides, `ins↓↑` a row above and below, and `ins←→2` two on each side.
- Changed: after `ins`, the editor no longer closes `<` as `<>`, so `ins<` (left only) and `ins<>` (both sides) can be told apart.

### v5.1.1520 (2026-12-22)
- Changed (tables): after `ins→` / `ins↓` and Return, or after the two insert buttons, you stay in the cell where you were instead of jumping to the new one. Tab, Cmd+→ and Cmd+↓ still take you there.
- Fixed (tables): `ins<` did nothing, because the editor closes `<` as `<>`.

### v5.1.1519 (2026-12-21)
- Changed (tables, WYSIWYW): when the text you type no longer fits its cell, an input box opens over the neighboring cells instead of breaking the text letter by letter. The table itself does not move while you type; it takes its new shape when you leave the cell.

### v5.1.1518 (2026-12-21)
- New (tables): two buttons on the lines above and below a table insert a column to the right of, or a row below, the cell where you were last.
- New (tables, WYSIWYW): type `ins→`, `ins←`, `ins↓` or `ins↑` at the end of a cell and leave it to insert a column or a row there. `ins→2` inserts two. The arrows can be typed as `>`, `<`, `v`, `^`.
- Merged cells grow when something is inserted inside them, and counted formulas such as `Σ↑2` keep pointing at the same cells.

### v5.1.1517 (2026-12-21)
- Changed (tables): in the last cell, Cmd+→ (Ctrl+→ on Windows/Linux) now adds a column on the right instead of a row. Tab still adds a row.
- New (tables, WYSIWYW): while you edit a cell, Cmd+↓ / Cmd+↑ goes to the cell below / above, and Cmd+↓ in the bottom row adds a row. Outside a cell these keys keep their membrane jump.
- Changed: the hint shown in the last cell names both keys.

### v5.1.1516 (2026-12-21)
- Changed: a table cell you edit in WYSIWYW now behaves like an ordinary text field. The text is left-aligned while you edit, so the caret moves left when you delete, also in right-aligned columns. Click between any two characters of `✖←2` to put the caret there, drag or double-click to select. The caret starts at the end; the number is no longer selected on its own, and typing `<` `>` `^` `v` inserts the character (in place of the arrow it is still read as a direction when you leave the cell).
- Fixed: `Σ↑2` was drawn one column too far to the right, so the caret seemed to stand before the last digit and could not be moved behind it.

### v5.1.1515 (2026-12-21)
- New: while you edit a table cell in WYSIWYW, a formula or a merge mark is plain text. Delete `✖←2` with Backspace, or turn it into `Σ↑2`. When you leave the cell it is read as a formula again; if nothing is left, the formula and its result are gone. Typing `Σ↑`, `×←2` or `🤝→2 title` into an empty cell makes it a formula or a merge. Arrows can now also be typed through Japanese conversion.
- Changed (Format Me): the green ⊕ and the arrow next to 🤝 are gone, 🤝 is larger and × is centred. When the table button is enlarged, 🤝 / × / Σ sit right below it, and the wrap button no longer slides off the edge.
- Fixed: characters typed in quick succession in a table cell could end up in the wrong order when the cell grew.
- Fixed: a row could stay too tall after its cell had been edited.
- Fixed: auto save could reformat a table with formulas while one of its cells was being edited, and move the caret.

### v5.1.1514 (2026-12-21)
- New: **🤝 / × / Σ** stand side by side next to the table button in Format Me. × puts `✖←2` into the cell at the cursor (the 2 cells to its left multiplied), Σ puts `Σ↑` (the total of the numbers above). Click × again for 3, 4… cells. Cmd+Click takes one away, as on 🤝; at 1, or on a Σ without a number, the calculation goes.
- New: the direction of a calculation or a merge can be changed inside the cell. Type `<` `>` `^` `v` (or an arrow) while you edit the cell in WYSIWYW: `Σ↑` becomes `Σ←`. The number stays. A merge takes → and ↓ only.
- Fixed: using a table button of Me Dock while editing a cell could slip the ▦ toolbar line in above the table, so that the wrong row was opened for editing afterwards.

### v5.1.1513 (2026-12-21)
- Changed (Shed Me): the 🚦 that marks your last place in the removed membrane goes with it. The 🚦 of a child membrane, of the brain bands, of a puzzle membrane or of the diary stays.

### v5.1.1512 (2026-12-21)
- Changed (clocks): after a click on ⧉ the green ✓ stays for 10 seconds instead of 2, so you can see which lines were copied.
- Fixed (clocks): the 🍏 of a 🌅LaunchD clock (this line is in the macOS wake-up schedule) is no longer copied along.

### v5.1.1511 (2026-12-21)
- Changed (Shed Me): the clocks of the membrane go with it. A running clock is stopped first, and one Cmd+Z brings the membrane and its clocks back. If a clock is locked with 🔐 and has not rung yet, Shed Me stops and says so; Opt+click the 🔐 to unlock it first.

### v5.1.1510 (2026-12-21)
- Fixed (membrane lines): in a membrane with a clock, the stop line below ▲ was not recognised as its outer line, so the weight badge sat on the inner line. It is now on the outer line, as at the top, and stays visible when the membrane is folded. The same mix-up is fixed for 🚦 placement, Cmd+↓ out of the membrane, and MEW, which could add a second line there.

### v5.1.1509 (2026-12-21)
- New (clocks): a boxed ⧉ on every clock line, just left of the ×, also in the ⏰ timer database and on 🔐 lines. One click copies the line; on a line that belongs to a ⛓️ range it copies the whole range. The copied lines show a green ✓ for a moment. A clock without a start time of its own is copied as a waiting clock, so it starts from the beginning when you press ▶️; a clock with a start time is copied as written.
- Changed (Shed Me): removing a membrane also removes its stop lines, outside and inside. Lines shared with a neighbouring membrane, lines of a child membrane, and diary, month or year borders stay. One Cmd+Z brings everything back.

### v5.1.1508 (2026-12-21)
- Changed (clocks): the boxed × is now on every clock line, not only on finished ones: waiting, running, paused or part of a chain. It stops the clock and removes its line; Cmd+Z brings it back. A clock locked with 🔐 shows it only after it has rung.

### v5.1.1507 (2026-12-21)
- New (clocks): a finished clock line (✓) gets a boxed × at its right end. One click removes the line; Cmd+Z brings it back. The × waits while another clock in the same membrane still depends on it (⛓️ or no origin of its own).
- Changed (menu bar, macOS): over the hanging messages (red and green) the pointer is now the hand you chose in Me Dock instead of the system arrow.

### v5.1.1506 (2026-12-21)
- Changed (menu bar, macOS): clicking the red message of a 🚨 clock now clears it and takes you to its membrane in one go. The separate Shift-click is gone.

### v5.1.1505 (2026-12-21)
- Changed (menu bar, macOS): the red message of a 🚨 clock now starts with 🚓, because a red 🚨 could hardly be seen on red. The 🚨 mark on the clock's button, in the panel and in the clock menu is unchanged.

### v5.1.1504 (2026-12-21)
- New (clocks): 🚨 marks a clock you must not forget. The 🚢💨 / ⚓ button now cycles 🚢💨 → ⚓ → 🚨. When a 🚨 clock is up you stay where you are, and a red message with 🚨, the clock's own comment, its time and how long ago it was (+25m) hangs under the menu bar until you click it. Click = done; Shift-click = go to the membrane.
- The message also appears while the editor is closed, and comes back after a restart of the Mac if you have not clicked it. A newer round of the same clock replaces the older one. Without the menu bar helper, an editor notification with "Done" and "Go there" is shown instead.

### v5.1.1503 (2026-12-21)
- Changed (menu bar, macOS): a red warning under the menu bar now stays until you click it (it used to disappear after 4 seconds).

### v5.1.1502 (2026-12-21)
- Changed (menu bar, macOS): the hint under the menu bar blinks five times when it appears (it was three), so it is easier to notice.

### v5.1.1501 (2026-12-21)
- Changed: the selection color on highlights, inline code and colored headings is now translucent, so a fully selected highlight no longer looks as if it had been given another color.
- Fixed (menu bar, macOS): clicking the hint under the menu bar went through to the editor window behind it. A click now just hides the hint.

### v5.1.1500 (2026-12-21)
- Changed: selected text on a blue, navy or light blue background is now orange with black letters, because the blue selection was hard to tell from the background.
- Changed (menu bar, macOS): the hint under the menu bar now starts at the left edge of the MeOS item, has the mGATE logo at its left end, is pastel green, and blinks three times when it appears.
- New (menu bar, macOS): warnings use the same place in red. The first one is "A cell holds one line — undone".

### v5.1.1499 (2026-12-21)
- New: while you are in the last cell of a table, a hint tells you that Tab or Cmd+→ (Ctrl+→ on Windows and Linux) adds a new row. On a Mac with the MeOS menu bar item, it hangs under the menu bar; otherwise it is shown in the status bar at the bottom of the window. It disappears when you leave the cell.

### v5.1.1498 (2026-12-21)
- Changed: a calculated cell whose value has changed stays green until you leave the table (it used to fade after 5 seconds).
- Fixed: selected text is now easy to see on highlights, inline code and colored bold text. The selection color was hidden behind their background; the selected part is now blue with white letters.

### v5.1.1497 (2026-12-21)
- New: while you edit a table cell in place in WYSIWYW (👁️✏️), Cmd+← / Cmd+→ and Shift+Tab / Tab move to the previous or next cell. Merged-away cells and the separator line are skipped; after the last cell, a new row is added. Before, Cmd+← / Cmd+→ left the cell and Tab typed spaces.
- New: Shift+Tab also moves to the previous cell in a raw table.
- Changed: Home and End stay inside the cell you are editing.
- Fixed: in WYSIWYW, a calculated cell whose value has changed now turns green for 5 seconds. The green was hidden under the drawn table.

### v5.1.1496 (2026-12-21)
- Changed: tables always calculate automatically. Totals update on screen when you leave a cell and are written to the file on save (Cmd+S). The manual mode, its "Auto-calc" checkbox in the table menu and the setting `laiMembrane.tableAutoCalc` are gone.
- Changed: saving now rewrites only tables whose calculated results have changed. Before, every table in the file was formatted again on each save.

### v5.1.1495 (2026-12-21)
- Fixed: with Auto-calc off, a new calculation in a table cell showed nothing until the table button was pressed. The result now appears as soon as the calculation is added or you leave the cell, and it is written to the file. Results that are already there still change only when you press the table button.
- Fixed: with Auto-calc off, the table button did not recalculate a table whose cells wrap.
- Fixed: "Re-calculate all" no longer undoes the wrapped layout of a table.
- Fixed: in WYSIWYW (👁️✏️), clicking a cell to the right of bold text or inline code could open the next cell.
- Fixed: in WYSIWYW, clicking the lower half of a header name did nothing. The whole name now opens the header cell.
- Changed: switching to WYSIWYW with the cursor inside a table draws the table at once and opens the cell you are in. Switching to Raw shows the raw table at once.
- New: a cell with a calculation has an orange dashed frame.

### v5.1.1494 (2026-12-20)
- Changed: the sign for multiplication in a table is now ✖, e.g. `<!--✖←2-->`. You can also type `×`, `x`, `*` or the emoji ✖️; it becomes ✖ when the table is formatted or saved, or when you leave the cell. Tables that already use `Π` keep calculating and are not rewritten; while you edit such a cell it shows ✖.

### v5.1.1493 (2026-12-20)
- New: the table menu (▾ next to the table button) can put a calculation into the cell at the cursor: "Sum the cells above", "Sum the cells to the left", "Multiply the 2 cells to the left", and "Remove the calculation". There is no need to remember how the marks are written.
- Changed: in WYSIWYW (👁️✏️), every cell is now edited in place, including merged cells, the other cells of their rows, and cells with a calculation. The command shows in a short form such as `🤝→2` or `Σ↑`; only its number and the cell's text can be changed, so the mark cannot be broken. The table keeps its shape while you type the number and changes when you leave the cell. The Me Dock balloon is still available with "MeOS: Toggle Table Cell Editing".
- Changed: the merge button and the row and column items of the table menu now work on the cell you are editing.
- Fixed: in a row with a merged cell, clicking a cell to its right could open the wrong cell.
- Fixed: a short table row with commands could take two lines after saving and leave a blank gap under the table.
- Fixed: one Undo after leaving a cell now takes back the edit itself, not only the re-packing of the table.

### v5.1.1492 (2026-12-20)
- Fixed: in WYSIWYW (👁️✏️), clicking another cell while editing one still turned the whole table raw. The caret is moved out of the table and into the new cell, and the late notice of the first move was read as a click outside the table. It is now ignored until the caret has arrived in the new cell.
- Fixed: in a row with several lines, clicking the lower part of a cell could open the cell to its left. The hidden source text of short lines is now spread out under the drawn cells, so the click lands in the cell you see.

### v5.1.1491 (2026-12-20)
- Changed: after you click a link to a membrane or a table, the Back button returns to the line where the caret was before the click. It used to return to the line of the link, which then opened as raw text.

### v5.1.1490 (2026-12-20)
- Fixed: following a link into a membrane raised its access weight at once. MeOS writes its own "last place" mark about a second after you land, and that was counted as an edit of yours. Only your own edits count now, or a stay of 10 seconds.

### v5.1.1489 (2026-12-20)
- Fixed: deleting a row in a table membrane could add one `<!-- Mew!FC not -->` line per table row, because the closing line of the membrane was counted as a comment line of the table.
- Changed: when the caret leaves a table whose comment lines are all `not`, those lines are removed. They carry no setting.
- Fixed: the `Mew!FC` lines under a table did not fold again when there were more of them than fit on one screen. They now fold when the caret leaves the table.
- Changed: Opt+↑/↓ treats the top and the bottom of the file as if a double line were there, so it also works in a file without any double line.
- Fixed: the access weight of a membrane stayed at 1. Leaving a membrane did not end the visit, so coming back was not counted. The number on the weight is now redrawn as soon as it changes.

### v5.1.1488 (2026-12-20)
- Changed: the fold state of a table is now written on its closing line: `-.t⊖-` when folded, `-.t⊕-` when open. The opening line is always `-t.-`. Tables folded by v5.1.1487 (`-t⊖-`) are still read, and are rewritten the next time you fold or open them.
- Changed: a folded table shows ▼▲, a table icon (not a button), its name, and a link button, so you can copy the link without opening the table. The dash-dot line is not drawn while it is folded.
- Changed: on membranes with an outer line, the access weight and the link button moved from the inner line to the outer line, so they stay visible when the membrane is folded. The toolbar now appears on two dotted lines outside the outer line. Membranes without an outer line are unchanged.
- Fixed: the grid of a folded table could be drawn over the folded line and the line below it when long wrapped paragraphs were on screen.
- Fixed: when a comment made the opening line of a table wrap, its buttons did not react and the line opened as text instead.

### v5.1.1487 (2026-12-20)
- Added: table membranes fold. ▼ on the opening line or ▲ on the closing line folds the table into a single line with its name; on the folded line ▼ opens it at the top and ▲ at the bottom. The state is kept in the text (`-t⊖-`), so a folded table stays folded when you reopen the file. Following a link to a folded table opens it.

### v5.1.1486 (2026-12-20)
- Added: a C button on table membranes. It takes you back to the cell where you were last, for example after jumping to the top or bottom of the table with Cmd+↑/↓.

### v5.1.1485 (2026-12-20)
- Added: a link to a table now lands on the cell where you were last, at the same character. Each table remembers its own cell, also after VSCodium is restarted. Rows you only pass through with the arrow keys are not counted. Only positions are stored, never the text of the table.

### v5.1.1484 (2026-12-20)
- Changed: Cmd+Shift+↓ now extends the selection to the start of the next visible line when it stops at a line. Folded `Mew!FC` lines and the closing line of a table are included, so nothing is lost when you copy. The places where it stops are the same as before.

### v5.1.1483 (2026-12-20)
- Changed: the hidden lines of a table membrane are now `Mew!FC` lines and fold away, so no blank rows remain around the table. They unfold while the caret is inside the table. Lines hidden by v5.1.1482 (`_t._`) are converted when the caret leaves the table.
- Changed: Cmd+↑/↓ stops at the hidden lines of a table membrane too.
- Note: if the built-in Markdown Language Features extension is enabled, the closing line is not folded, because the two fold ranges would collide and fold the whole table.

### v5.1.1482 (2026-12-20)
- Added: an eye button on table membranes. Open eye: the two lines stay visible. Slashed eye: the lines are hidden while the caret is outside the table. The choice is kept for each table in the text (`-t.-` / `_t._`).
- Added: Cmd+↑/↓ now stops at the lines of a table membrane. Hidden lines do not stop it from outside.
- Changed: the closing line carries the same name as the opening line. Rename one and leave the line, and the other follows.
- Changed: the buttons and the name are shown only while the caret is inside the table. They used to stay on the line just below it.

### v5.1.1481 (2026-12-20)
- Added: table membranes now have a name with a timestamp, and an optional comment: `<!-- Mew!UFC -t.- tCN=table_20261220S092920JST // comment -->`. The name is shown in grey next to the line; click it to edit. Search for `tCN=` to list your tables. The closing line stays plain.
- Added: a link button on table membranes. It copies a link to the table; paste it anywhere and Cmd+click it to come back to the table.
- Changed: the table button now adds the two lines whenever the table has none: a new empty table, a table made from a selection, or an existing table. Cmd+Z undoes it in one step. If you removed the lines with × and the table is unchanged, the same name comes back (while the window is open).
- Changed: when you copy and paste a table membrane, the pasted one gets a new timestamp, so links stay unique.

### v5.1.1480 (2026-12-19)
- Added: table membranes. Two quiet lines, `<!-- Mew!UFC -t.- -->` and `<!-- Mew!UFC -.t- -->`, mark where a table begins and ends. MeOS draws them when a paste becomes a table, and when you press the U-turn button. While the caret is inside, the lines carry the buttons: table, U-turn and × (× removes the two lines and keeps the contents).
- Changed: the U-turn button now selects the restored text, and the table button stays. Edit the text without the bars, then press the table button to make it a table again. Separate the cells with a tab or two spaces. If nothing was changed, the same table comes back.

### v5.1.1479 (2026-12-19)
- Changed: the U-turn button next to the table button is now red on the left half and light blue on the right half, so it is easier to notice.

### v5.1.1478 (2026-12-19)
- Added: a U-turn button to the right of the table button that appears when the caret is in a table. It turns the table back into plain text, for a paste from a web page that became a table by mistake. If MeOS made the table, you get the text exactly as it was pasted; otherwise the bars are removed and the cells are separated by tabs. Cmd+Z brings the table back.

### v5.1.1477 (2026-12-19)
- Fixed: the dimmed Ⓣ on the tab bar (shown while you are in today's diary) now keeps its dot. When Ⓣ is the last piece, its red dot is visible there too.

### v5.1.1476 (2026-12-19)
- Fixed: the red dot now returns to the right piece whichever way you come back to a place (a timer, a link, a click, the diary buttons), not only with ← / →. The places follow your edits and are kept after a restart.
- Fixed (menu bar): the large button no longer shakes by a point while the countdown digits change.

### v5.1.1475 (2026-12-19)
- Fixed: when a 🚢 timer took you away in the middle of a Japanese (IME) conversion, the conversion went on at the destination and could overwrite a character there. MeOS now ends the conversion first, so the text stays where you were typing.

### v5.1.1474 (2026-12-19)
- Changed (macOS): when the large ⏰ drops down for a 🚢 timer, the "Time is up" message is no longer shown. The ⏰ says enough.

### v5.1.1473 (2026-12-19)
- Changed (macOS): a 🚢 timer takes you to the membrane when the Mac has been untouched for 5 seconds (was 20), both at the bell and while the ⏰ is waiting.

### v5.1.1472 (2026-12-19)
- Changed (macOS): a waiting 🚢 timer no longer gives up after 10 minutes. It waits until you pause for 20 seconds and then always takes you there (unless you Shift+click the ⏰).

### v5.1.1471 (2026-12-19)
- Changed (macOS): a 🚢 timer no longer carries you away while you are typing. If the Mac has been untouched for 20 seconds, it takes you to the membrane as before. Otherwise a large ⏰ drops down under the menu bar: click it to go, Shift+click to stay, or pause for 20 seconds and MeOS takes you there. The same rule applies while the editor is closed. ⚓ timers are unchanged.

### v5.1.1470 (2026-12-19)
- Changed (menu bar): when the puzzle piece drops down after an update, the pointer is now placed on it once, so one click takes you to the piece with the red dot.
- Fixed: while the piece was shown, its position was set again every 0.1 seconds even when the menu bar item had not moved.

### v5.1.1469 (2026-12-19)
- Fixed (menu bar): after an update, the puzzle piece dropped down at an invisible place, because its position was taken before macOS had placed the menu bar item. It now waits for the item to settle and follows it.
- Fixed: the red dot stayed on the last pressed piece after you went back with ← / → in Navigate Me!. It now returns to the piece that had the red dot when you were at that place.

### v5.1.1468 (2026-12-19)
- Added (menu bar): after MeOS is updated, the puzzle piece with the red dot drops down under the menu bar for 60 seconds. Click it to go to that piece, or Shift+click to hide it. The pointer is not moved.

### v5.1.1467 (2026-12-19)
- Added (menu bar): after you click the large mGATE button, it turns into the puzzle piece with the red dot. Click again at the same place to go to that piece. After a cold start the piece stays until 10 seconds after the editor is ready, and a click made while the editor is still starting is kept and runs when it is ready.

### v5.1.1466 (2026-12-19)
- Changed (menu bar): after the away timer closes the editor, the large mGATE button now drops down by itself and the pointer is placed on it, so one click starts the editor again. The button stays until it is clicked or the editor starts. When the display wakes from sleep, the pointer is placed on it once more.
- Fixed: the away timer often could not close the editor. It asked the editor to quit while the access counts were still being written after the save, so the editor stopped at a confirmation dialog. It now waits for that write to finish first.

### v5.1.1465 (2026-12-19)
- Changed: the Anywhere Toolbar button for Opt+↑/↓ is "══" again when on (green, as before v5.1.1462) and "Line↑↓" when off (magenta).

### v5.1.1464 (2026-12-19)
- Fixed: switching Opt+↑/↓ with the button in Navigate Me! did not redraw the Anywhere Toolbar. Every visible editor is now redrawn.
- Changed: the Anywhere Toolbar button is short again: "Jump to ===" (green) / "Move Line ↑/↓" (magenta). Navigate Me! keeps the long label with the keys.

### v5.1.1463 (2026-12-19)
- Changed: in Navigate Me!, the Opt+↑/↓ switch ("Move Line Up/Down" / "Jump to === Line") now has its own row at the bottom, so the history row no longer breaks when Me Dock is narrow.

### v5.1.1462 (2026-12-19)
- Changed: the Opt+↑/↓ switch now says what it does and which keys, in Navigate Me! and on the Anywhere Toolbar alike: "Move Line Up/Down (Opt+↑/↓)" when off (magenta) and "Jump to === Line (Opt+↑/↓)" when on (green). The toolbar makes room for the longer button.

### v5.1.1461 (2026-12-19)
- Fixed: v5.1.1460 broke the Me Dock script (a quote in the new tip of the Move Line button). Navigate Me! and the rest of Me Dock work again.

### v5.1.1460 (2026-12-19)
- Changed: the off state of the Opt+↑/↓ switch now uses the editor's own name for that action. The button reads "Move Line ⇅" in Navigate Me! and "Line⇅" on the Anywhere Toolbar (it read "Opt+↑/↓" / "Opt↑↓"), and the tips say Opt+↑/↓ = Move Line Up/Down.

### v5.1.1459 (2026-12-19)
- Changed: when Opt+↑/↓ is switched off (the "Opt↑↓" button on the Anywhere Toolbar and in Navigate Me!), the button is now magenta instead of gray, a color no other button uses, so it is easy to notice that Jump to ══ is off.

### v5.1.1458 (2026-12-19)
- Fixed: clicking another cell right after editing one (for example the header row) could switch the whole table to its raw source. A late selection event from leaving the first cell was read as a click outside the table; such stale events are now ignored.
- Fixed: clicking a cell on the right side of a short, one-line row opened the wrong cell (for example "1" opened the first cell). In one-line rows the hidden source text now gets invisible spacers before each `|`, so every real `|` sits under the drawn one and a click lands in the right cell.
- The blue and red frames in the header row now cover the whole header band.
- Entering a short row no longer pads it to two lines.

### v5.1.1457 (2026-12-18)
- The cell being edited in the Me Dock balloon now gets a red frame in the table (the in-place cell keeps its blue frame), so you can see which cell the balloon belongs to. A vertically merged cell is framed over all of its rows.
- The balloon now shows the cell's raw text including its comments, such as the merge command `<!--🤝→2-->`, so you can change or delete the merge there.
- Clicking the lower part of a vertically merged cell opens the merged cell itself (the one that holds the command).
- Fixed: after clicking several cells, the whole table sometimes switched to its raw source. Clicking a merged row, the separator row, or double-clicking while editing a cell was taken as a click outside the table, and left the caret inside it. Clicks inside the table now always open a cell, or put the caret back outside the table.

### v5.1.1456 (2026-12-18)
- Table cell editing in place (WYSIWYW): clicking a cell of a wrapped table now edits it right in the table, the same way the ⏸️ timer fields work. The real caret sits in the hidden source text of the cell, while the cell is redrawn as raw text inside a blue frame with its own caret. Column widths stay as they were while you type, and the cell grows downward.
- Enter / Esc leave the cell and re-pack the table. ↑↓ move between the rows of the cell. Leaving the cell with ←→ or clicking outside also leaves it. Clicking another cell of the same table moves there.
- A typed `|` becomes `\|`. Keys that would delete a cell border, and multi-line pastes, are undone.
- Cells with comments (merges, ⏰ …) still use the Me Dock balloon. The balloon is kept: run "MeOS: Toggle Table Cell Editing" to switch between the two.

### v5.1.1455
- Cell balloon: writing a cell back (Enter) no longer scrolls the editor to the caret. The view stays where it was.

### v5.1.1454 (2026-12-18)
- New: in WYSIWYW (👁️✏️), clicking a cell of a wrapped table opens a speech bubble in Me Dock at the height of the click, with the cell's text in a box as wide as the cell. Enter writes it back and re-packs the table, Esc cancels, and clicking outside the bubble also writes it back. The cursor stays where it was, so the table keeps its wrapped look. Without a visible Me Dock, an input box at the top of the window is used instead.
- Changed: v5.1.1453 is undone. Its wrapped table stayed in place while the cursor was inside, but the cursor sat in the hidden text underneath and could not be seen. Moving into a table with the arrow keys shows the real table again, as in v5.1.1452.

### v5.1.1453 (2026-12-18)
- Fixed: in WYSIWYW (👁️✏️), moving the cursor into a wrapped table turned the table back into its raw form. The table now stays drawn as it looks, the same as every other line in WYSIWYW.

### v5.1.1452 (2026-12-18)
- Changed: a heading with white text on yellow (白/黄) now uses the same deeper yellow as a highlight with white text, so the white text stays readable. Headings, shell headings and colored bullet items share the one rule the highlight uses.

### v5.1.1451 (2026-12-18)
- Fixed: the #️⃣✒️ button on the Anywhere Toolbar sat higher than the buttons to its right. It was raised like the puzzle buttons, which leave room for a dot below; it has no dot, so it is now centered on the line like the green button.

### v5.1.1450 (2026-12-18)
- Fixed: the #️⃣✒️ button on the Anywhere Toolbar had a large dark square around it (a ring painted in the editor background color) that covered the diary logo below. The ring is gone; the button keeps its own gray border.

### v5.1.1449 (2026-12-18)
- Fixed: `〜〜text〜〜` (full-width) followed by a space, with no color letters, stayed as typed. It now becomes a plain `~~text~~`, the same as typing `~~` yourself (no FC comment), and the space stays.

### v5.1.1448 (2026-12-18)
- Added: type a highlight with its colors. `==word==wy ` (closing `==`, a text-color letter, a background letter, then a space) becomes the plain highlight the highlight button makes: `***word***` in the text and `***not (color)` in the FC comment, so it still reads as emphasis outside MeOS. Full-width `＝＝` works too. Bold or italic highlights are still made with Format Me.

### v5.1.1447 (2026-12-18)
- Added: type a strikethrough with its colors. Right after the closing `~~`, type one letter for the text color (and optionally one for the background), then:
  - a space: `~~old text~~rb ` becomes a red-on-blue strikethrough, the same one the strikethrough button makes;
  - `G` or 👻: `~~old text~~rbG` hides the text with 👻 (the text moves into the FC comment).
  - `〜` (full-width) works in place of `~`. The letters are the same as for typed headings.

### v5.1.1446 (2026-12-17)
- Changed: a typed heading now changes when you press Return, not on the space, the same moment a plain Markdown heading takes its size. Type `##wr My title` and press Return: the line becomes a white-on-red level-2 heading with that title, and the cursor goes to an empty line below it. Without a title (`##wr` then Return), "Heading" is selected so you can type the title over it.

### v5.1.1445 (2026-12-17)
- Added: type a heading with its colors. At the start of a line, type `#`, `##` or `###`, then one letter for the text color and one letter for the background, then a space: `##wg ` becomes a level-2 heading in white on green, `##wr ` white on red. The line becomes the same heading the heading button makes, with "Heading" selected so you can type the title over it.
  - Letters: w white, k black, e gray, r red, o orange, y yellow, g green, b blue, p purple, i pink, n navy, a aqua, m maroon. The background has no white, black or gray.

### v5.1.1444 (2026-12-17)
- Changed (menu bar): the large copy of the mGATE button now drops down as soon as the pointer comes into the area the copy covers (from the top of the menu bar down to the bottom of the copy), not only when the pointer is on the small button.

### v5.1.1443 (2026-12-17)
- Added (menu bar): the mGATE button at the left end of the menu bar is small, so when the pointer comes onto it, a large copy of the button now drops down right below it. The whole copy can be clicked: click brings the editor to the front or starts it, Cmd+click quits it, Shift+click hides the copy. The copy hides right after it is clicked, or 0.3 seconds after the pointer leaves both buttons. The rest of the old drop-down (puzzle pieces, ♥, 📌, ✏️) stays hidden.

### v5.1.1442 (2026-12-17)
- Added: a keyboard shortcut for the ▼⇄▼▲ button (fold or unfold the membrane the cursor is in): Ctrl+Opt+Cmd+T. The command is "MeOS: Toggle Me (the ▼⇄▼▲ button)", so it can be rebound, or sent from a controller.

### v5.1.1441 (2026-12-17)
- Fixed: on a closing band, clicking the third line (the outer line) while the toolbar was up only removed the toolbar and did not open the band lines in Raw. The "do not open in Raw" mark set when the toolbar was put there stayed on the outer line; it is now cleared when the toolbar is removed, so all three lines open in Raw, the same as on an opening band.

### v5.1.1440 (2026-12-17)
- Changed: clicking the dotted line of an Anywhere Toolbar that sits on a band's outer line (not one of its buttons) now also removes the toolbar and opens the three band lines in Raw, the same as clicking the outer line. Before, only the dotted line opened in Raw and the toolbar sometimes stayed.

### v5.1.1439 (2026-12-17)
- Changed: when the Anywhere Toolbar sits on a band's outer line, clicking the outer line or the band's ▼ / ▲ line removes the toolbar (its temporary dotted line) and opens all three band lines in Raw together. Clicking the ▼ / ▲ line also opens the outer line in Raw with the band lines.

### v5.1.1438 (2026-12-17)
- Changed: for an opening band on the first line of the file, clicking the outer line now opens all three lines in Raw together, the same as clicking the ▼ line.

### v5.1.1437 (2026-12-17)
- Changed: when an opening band starts on the first line of the file, its outer line has no room for a toolbar, so it acts as part of the band for Raw: clicking it opens it in Raw, and clicking the band's ▼ line opens the outer line in Raw together with the band lines.

### v5.1.1436 (2026-12-17)
- Fixed: clicking an opening band's outer line brought up only the first row of the Anywhere Toolbar. The second row is drawn on the outer line, where the cursor stayed. The cursor now moves to the line above the toolbar.
- Changed: when an opening band starts on the first line of the file, clicking its outer line no longer adds a toolbar there (there is no room above it).

### v5.1.1435 (2026-12-17)
- Changed: clicking a band's outer line when no Anywhere Toolbar is there yet no longer opens the line in Raw; it only brings up the toolbar. Once the toolbar is there, clicking the line opens it in Raw as before, for editing.
- Changed: a closing band's outer line is drawn in the second row of the ▲ line (that line wraps). A click there used to land on the ▲ line and open the band lines in Raw; it now counts as a click on the outer line.

### v5.1.1434 (2026-12-17)
- Fixed: clicking a band's outer line did not bring up the Anywhere Toolbar. MeOS counted the outer line and the band's second line as a toolbar that was already there, but did not draw it, so it never added one. Band lines are no longer counted as a toolbar, and clicking the outer line now puts the toolbar there (above it for an opening band, below it for a closing band).

### v5.1.1433 (2026-12-17)
- Changed: the outer line of a band (the first line of an opening band, the third line of a closing band) is now neutral ground, like any plain stop line. Clicking it no longer turns the whole band to Raw, so the Anywhere Toolbar and 🚦 can appear there; the toolbar's second line goes above an opening band's outer line, never between band lines. The outer line may be changed to another kind with its ↻ — the band is still recognized (double lines `===` remain the default for the diary).
- Fixed: on a band, the line after the titled line (the diary's opening inner line, and the outer line of a closing band) sat one row too low, because the titled line wraps at the wrap column. When that line is likely to wrap, the next line is now raised one more row.

### v5.1.1432 (2026-12-17)
- Changed: a normal membrane's outer stop lines are now solid (`---`) instead of dash-dot (`-.-`); the inner lines stay two-dot (`-..-`). The diary band keeps double lines (`===`) outside and `-.-` inside, so the two no longer look alike, and both outer lines are solid-type lines. Wrapping an older membrane in its layers (🐱, or the command) turns its old `-.-` outer lines into `---` instead of adding new ones; year borders and band lines are left as they are. Cmd jumps treat both forms as outer lines.
- Changed: New.md ⑨ — the sample membrane in the cerebral cortex now has its layers (`---` outside, `-..-` inside), the same as a membrane made with Create.

### v5.1.1431 (2026-12-17)
- Fixed: after v5.1.1430 a band's ▼ did not fold at all. To remove the leftover manual fold, MeOS briefly puts the selection on the band's first two lines; that was taken as "jumped into the band", so the band was marked open again. That check now ignores this brief selection.

### v5.1.1430 (2026-12-17)
- Changed: removed the workarounds added in v5.1.1422–1427 (waiting for VS Code to re-read the folds, pausing the automatic folding of FC lines, folding again up to three times). The cause was a leftover manual fold, so a band now only removes manual folds on its first two lines and folds at once, with no delay.

### v5.1.1429 (2026-12-17)
- Fixed: after a band's ▼ closed it, the blue ▲ and the closed picture did not appear until the next redraw. The band is now redrawn once the fold has finished.

### v5.1.1428 (2026-12-17)
- Fixed: the fold of a band's first two lines kept coming back. MeOS no longer hands it to VS Code (checked on the real 420,000-line file), so VS Code was keeping it as a manual fold, which neither opening nor re-reading removes. MeOS now removes manual folds on those two lines only (VS Code's Remove Manual Folding Ranges) before the band folds.

### v5.1.1427 (2026-12-17)
- Fixed: a band's ▼ now checks the result after folding. If the old fold of the first two lines was hit (the ▼ line got hidden), it opens it again, waits longer for VS Code to re-read the folds, and folds again, up to three times. Each try is written to the debug log.

### v5.1.1426 (2026-12-17)
- Fixed: a band's ▼ still folded its first and second lines. Right after the leftover fold was opened, MeOS's own automatic folding of FC lines folded it shut again before VS Code had dropped it. That automatic folding now waits while a band opens or closes.

### v5.1.1425 (2026-12-17)
- Fixed: a band's ▼ still folded its first and second lines in a very long file. The leftover fold was dropped, but VS Code had not re-read the fold ranges yet (a fixed 250 ms wait was too short). The band now waits until the fold ranges have been handed over before it folds.

### v5.1.1424 (2026-12-17)
- Changed: a band's membrane now runs from the start band's second line (▼) to the end band's second line (▲), like a normal membrane. The two outer lines are only attached to it, so a closed band shows its outer line, the ▼ line and the outer end line.

### v5.1.1423 (2026-12-17)
- Fixed: pressing a band's ▼ folded its first and second lines instead of the contents. A fold left over from v5.1.1420 was still known to VS Code and was picked first; it is now dropped before the band folds.

### v5.1.1422 (2026-12-17)
- Fixed: after updating from v5.1.1420, the bands' pictures were missing and a line was drawn double. VS Code kept the old folds (the outer line hiding the second line), so the picture line stayed hidden. Those leftover folds are now opened once when a band comes into view; a closed band is closed again on its new ▼ line.

### v5.1.1421 (2026-12-17)
- Changed: the diary, 🧠 and hippocampus bands are built like a normal membrane, with no merged lines. The outer line is a plain stop line (click it for the Anywhere Toolbar; 🚦 can stand on it). The second line is the ▼ / ▲ line, with the pictures and the ▼▲ buttons, and it folds the whole band. The third line is the inner line. The three lines are drawn close together, so they still read as one band.
- Changed: the title of a 🧠 / hippocampus start band moves to its third line (hidden while the band is closed), so it no longer wraps on the always-visible ▼ line.

### v5.1.1420 (2026-12-17)
- Changed: the diary, 🧠 and hippocampus bands now show their outer line on its own, as a plain stop line, and merge only the two inner lines into one. This is the same build as a normal membrane: the outer line faces the outside, where toolbars and 🚦 can stand. The ▼▲ of a start band sit on its outer line; the pictures sit on the merged inner line.

### v5.1.1419 (2026-12-17)
- Added: Ctrl+Opt+H presses the Heading button in Me Dock, and Ctrl+Opt+L the Format button. With Shift, each turns its ↻ to pick one of the three presets. Me Dock needs to be open.

### v5.1.1418 (2026-12-17)
- Docs: the README says that MeOS's ← → keep up to 100 points per file and wrap around at either end.

### v5.1.1417 (2026-12-17)
- Added: Ctrl+Opt shortcuts for the mGATE buttons. G = Me Dock, T = Ⓣ Today, F = ♥, E = editor mode, 1–6 = M e D o c k. With Shift, T, F and 1–6 step through the letter's marks (the same as Opt+click on the tab bar).

### v5.1.1416 (2026-12-16)
- Docs: the README mentions the Ctrl+Opt+← / → shortcuts for MeOS's ← →, and putting them on a programmable controller such as Orbital2.

### v5.1.1415 (2026-12-16)
- Added: keyboard shortcuts for Back and Forward (Navigate Me): Ctrl+Opt+← and Ctrl+Opt+→. Handy for a device with programmable buttons.

### v5.1.1414 (2026-12-16)
- Changed: Back to default in the tab bar seat menu now says "also brings back hidden buttons" instead of "undoes Hide too".

### v5.1.1413 (2026-12-16)
- Changed: the view mode button in the tab bar seat menu is named "Editor Mode".

### v5.1.1412 (2026-12-16)
- Changed: the tab bar seat menu no longer imitates button icons with emoji. The view mode button (Raw / WYSIWYW / X-ray) shows its icon only, and Back to default no longer lists the order in emoji.

### v5.1.1411 (2026-12-16)
- Changed: the tab bar seat menu no longer explains seats or how to click and drag. Under each button it shows only that button's own tip (the same text as when you hover it), and nothing when the tip is not set. ↩/📌 says "Switch file".

### v5.1.1410 (2026-12-16)
- Changed: in the tab bar seat menu, buttons without a seat now say "not on the tab bar · drag it up to add": what their state is and how to show them.

### v5.1.1409 (2026-12-16)
- Changed: in the tab bar seat menu, buttons without a seat now say "in the ⋯ menu" instead of "in …", so it is clear they wait in the ⋯ menu at the right end of the tab bar.

### v5.1.1408 (2026-12-16)
- Changed: shorter button names in the tab bar seat menu (Diary Start, Diary Bookmark, Diary End, Today, Back, Forward, Split Editor), so each fits on one line next to its icon.

### v5.1.1407 (2026-12-16)
- Changed: in the tab bar seat menu, the icon of a button row shows the open hand: drag it to move the row anywhere. The rest of the row shows the pointing finger: click it to move the row up one place. Cmd is no longer used, because releasing Cmd left the system arrow until the mouse moved.

### v5.1.1406 (2026-12-16)
- Fixed: the open hand did not show over the button rows of the tab bar seat menu, because the row's own pointer rule won. It shows now.
- Changed: after you drag a row, the focus goes back to the editor, so the tab bar stays in sight.

### v5.1.1405 (2026-12-16)
- Changed: over a button row in the tab bar seat menu, the pointer is now the open hand, so you can see the row can be dragged. It turns into the grabbing hand while you drag. Hold Cmd and the pointer becomes the pointing finger: Cmd+click moves the row up one place. A plain click no longer moves it.

### v5.1.1404 (2026-12-16)
- Added: you can drag a row in the tab bar seat menu and drop it anywhere in the list. Clicking a row still moves it up one place.
- Changed: the notes in the seat menu are much shorter. How to click and drag is said once, under Re-customize.

### v5.1.1403 (2026-12-16)
- Changed: "Back to default" in the tab bar seat menu now also shows again every button you hid with right-click Hide, Split Editor included. VS Code has no way to undo Hide for the tab bar alone, so this resets hidden items in all of VS Code's menus, the same as its Reset All Menus.

### v5.1.1402 (2026-12-16)
- Changed: if Split Editor is not hidden, the tab bar has room for only six buttons, so the default order now keeps #️⃣✒️ at the right end and lets ♥ wait in seat 7. Hide Split Editor and ♥ comes back in front of #️⃣✒️.

### v5.1.1401 (2026-12-16)
- Changed: the default tab bar order is now ← Back, left red, right red, Ⓣ, M, ♥, #️⃣✒️. Your most used puzzle piece sits right of Ⓣ (Today's diary), and the view mode button sits at the right end, so you can see the current mode at a glance.

### v5.1.1400 (2026-12-16)
- Changed: the tab bar seat menu now says "Tab bar (max 8) ●" above the orange dots, so you can see that the tab bar shows at most eight buttons.

### v5.1.1399 (2026-12-16)
- Changed: Split Editor stays at the right end of the tab bar again. Its row in the seat menu now tells you how to hide it: right-click it in the tab bar and choose Hide 'Split Editor Right'. Once hidden, it moves to the lower list and tells you how to bring it back.

### v5.1.1398 (2026-12-16)
- Changed: the ← Back and → Forward tab bar buttons now use the orange round design of Navigate Me.
- Fixed: clicking a row in the tab bar seat menu no longer scrolls the menu back to the top, so you can click the same row again and again.

### v5.1.1397 (2026-12-16)
- Fixed: after you moved Split Editor up, the buttons meant to sit to its right vanished from the tab bar and a button from … took their place. VS Code keeps the first items in order and cuts the rest, and the buttons in … came before them. They now come after every seat.
- Added: Navigate Me's ← Back and → Forward as tab bar buttons. ← Back takes the first seat, close to the window's own back and forward buttons. → Forward waits at the end of the list for you to move it up if you want it. Both work even when Me Dock is closed.

### v5.1.1396 (2026-12-16)
- Changed: Split Editor is now a tile in the tab bar seat puzzle too. Clicking it moves it up one place, so the buttons after it really appear to its right in the tab bar. Clicking it at the top sends it back after the last seat.

### v5.1.1395 (2026-12-16)
- Changed: the tab bar seat menu now works like a sliding puzzle. All buttons stand in one list, and the top seven take the seats. Clicking a button moves it up one place. Clicking the top one sends it to the end of the list. Before, two buttons could only swap places with each other.
- Changed: "Re-customize" now starts again from the plain order of the buttons.
- Fixed: clicking the Split Editor row no longer shows a message.

### v5.1.1394 (2026-12-16)
- Changed: in the tab bar seat menu, Split Editor now has a larger rounded-square picture, like the one in the tab bar.
- Changed: the two commands are now at the top of the seat menu. "Empty all seats" is now called "Re-customize": it empties every seat so you can pick the buttons you want. "Back to default" undoes your customizing.

### v5.1.1393 (2026-12-16)
- Changed: on the anywhere toolbar, whether Ⓣ and the brain and hippocampus buttons are faint now depends on where your cursor is, not on where the toolbar is. Every copy of a button, on every toolbar, in the tab bar and in Me Dock, now gives the same answer.

### v5.1.1392 (2026-12-15)
- Changed: a faint button on the anywhere toolbar shows the arrow pointer again, the same as Me Dock. The text cursor invited clicks between buttons, which landed on the stop line and opened it in Raw.

### v5.1.1391 (2026-12-15)
- ⭐ While you are in today's diary, the Ⓣ button is shown faint and does nothing when pressed, on the anywhere toolbar, in the tab bar and in Me Dock.
- Fixed: a faint button on the anywhere toolbar now shows the text cursor instead of the arrow, and the stop line no longer shows through it.

### v5.1.1390 (2026-12-15)
- ⭐ On the anywhere toolbar, the button of the brain or hippocampus you are already in is now shown faint and does nothing when pressed. It would take you nowhere. The other buttons keep their places.

### v5.1.1389 (2026-12-15)
- Fixed the real cause of the right brain button showing Raw: clicking a stop line put the cursor on that line for a moment, and MeOS saved that moment as your last place. MeOS no longer saves a rule line, a Mew!FC line or a 🚦 line as the last place in the brain, hippocampus or diary.

### v5.1.1388 (2026-12-15)
- Fixed: the right brain button on the anywhere toolbar often opened the line in Raw. Its remembered place could point at a rule line, a Mew!FC line or a 🚦 line, and standing on those shows the raw text. The brain and hippocampus buttons now land on the nearest ordinary line instead.

### v5.1.1387 (2026-12-15)
- Fixed: after a puzzle button (or any other far jump) moved the cursor, the view could sometimes drift back to the place shown just before the jump, while the cursor stayed at the right line. For five seconds after a far jump, MeOS now watches the view and brings it back if it drifts away from the cursor.

### v5.1.1386 (2026-12-15)
- Fixed: after you click in the seat chooser, focus goes back to your editor, so the tab bar buttons stay in view.
- ⭐ The seat chooser now accounts for VS Code's own **Split Editor** button. VS Code always shows it, and it takes one of the tab bar's places. The chooser lists it above the line, and the seated button it pushes out goes below the line, marked "no room in the tab bar". To get the place back, right-click Split Editor in the tab bar and choose Hide.

### v5.1.1385 (2026-12-15)
- Fixed: the seat chooser's orange scroll knob now really shows. The webview's inherited scroll bar colors had been overriding it.
- ⭐ When a seated button is hidden, VS Code moves the next button from the … list into the free place. The chooser now shows that button above the line with an orange dot, marked "shown in a free place", so the list matches what you see in the tab bar.

### v5.1.1384 (2026-12-15)
- ⭐ The seat chooser now knows which tab bar buttons you hid with VS Code's right-click **Hide**. A hidden button gets no orange dot and is listed below the line, marked "hidden by right-click Hide". Click it to show it again. VS Code can only unhide all menus at once, so other hidden tab bar buttons come back too.
- Fixed: Escape now closes the seat chooser.

### v5.1.1383 (2026-12-15)
- ⭐ The seat chooser's scroll bar is now an orange knob on a light track, so it is easy to see and grab.

### v5.1.1382 (2026-12-15)
- ⭐ The seat chooser now lists the seated buttons first, in first-in-first-out order: the top one leaves next. The buttons not in a seat follow below a line.

### v5.1.1381 (2026-12-15)
- ⭐ The seat chooser scrolls when it is taller than Me Dock.
- When all 7 seats are full, the chooser now says which button leaves next ("leaves next when you add one" on seat 1, and "adding pushes out …" on the others), so a pick never removes a button by surprise.

### v5.1.1380 (2026-12-15)
- ⭐ Every tab bar button except the mGATE logo can now be rearranged. The 7 places right of the logo are all seats, filled first in, first out. **Choose the Front Button…** lists them in this order: left red, bookmark red, right red, Ⓣ, ♥, M e D o c k, ↩/📌, #️⃣✒️. Pick them in the order you want: each pick goes to the right end, and an 8th pick pushes the oldest one into the … list. The default is the same look as before: left red, right red, Ⓣ, ♥, #️⃣✒️, M, e.
- Ⓣ now shows in the tab bar in every Markdown file, not just the diary, so you can warp to today's diary from anywhere.

### v5.1.1379 (2026-12-15)
- ⭐ The seat chooser now always opens near the top of Me Dock, with its balloon tail stretching up-left toward the tab bar. It used to open at the height of the … menu item.

### v5.1.1378 (2026-12-15)
- ⭐ The tab bar now has **3 seats at the right end**, filled first in, first out. In **Choose the Front Button…**, each button you pick goes to the right end; a 4th pick pushes the oldest one back into the … list. Pick a seated button again to send it back. Pick buttons in the order you want them, and the tab bar follows. Default: M e.
- The chooser opens on top of Me Dock, like the stop-line menu, and stays open while you pick. "Back to default (M e)" and "Empty all seats" are at the bottom. When Me Dock is hidden, it opens as a list at the top of the window.

### v5.1.1377 (2026-12-15)
- ⭐ In the tab bar, #️⃣✒️ now comes 6th, right after ♥, and the front seat (M e by default) sits after it at the right end. Whatever you pick in **Choose the Front Button…** appears at that right end.
- 📖 In the … list, the red bookmark button (Diary Last Place) now sits just above mGATE: D, next to the other mGATE buttons. When you hide a tab bar button, the next one in line, starting with the red bookmark, moves up into the tab bar.

### v5.1.1376 (2026-12-15)
- ⭐ The front seat now reads **M e** in that order. Both had the same position number, so VS Code sorted them by name and put e first.

### v5.1.1375 (2026-12-15)
- ⭐ The front seat choice made in v5.1.1373 is reset once, so the tab bar starts from the new default **M e**. A choice left over from v5.1.1373 (such as e alone) had kept M in its old place after #.

### v5.1.1374 (2026-12-15)
- 📖 The tab bar's red bookmark button (Diary Last Place) moved into the … list. Diary Start and Diary End stay in the tab bar.
- ⭐ By default the front seat now shows **M** and **e** side by side, so the tab bar reads "Me". ↩/📌 is one of the choices in **Choose the Front Button…**.

### v5.1.1373 (2026-12-15)
- ⭐ New item in the tab bar's … list: **Choose the Front Button…**. Pick M, D, c, e, o or k, and it takes the ↩/📌 seat in the tab bar, so the button you use most is always in front. ↩/📌 moves into the … list. Pick "↩ / 📌 (default)" to put it back. The choice is remembered.

### v5.1.1372 (2026-12-15)
- 🎨 The ♥ tile in the tab bar and the Anywhere toolbar is now drawn as a heart shape filling the tile, like the ♥ in Me Dock. It used to be the text character ♥, which looked thin and small.

### v5.1.1371 (2026-12-15)
- 🎨 The white letter tiles of the tab bar and the Anywhere toolbar (M D c e o k, ♥ and the others) now have a thin dark edge, so they stay visible in a light theme. The same edge is used in dark themes.

### v5.1.1370 (2026-12-15)
- 🐛 Cmd+↓/↑ no longer lands on a toolbar's dotted line (which opened the toolbar in Raw). When a toolbar sits just outside a membrane's outer line, the jump goes past it too.

### v5.1.1369 (2026-12-15)
- ↩️ Brought back the 1.1367 step: after Cmd+↑ leaves a membrane and lands at the end of the line above, the next Cmd+↑ goes to the start of that line when it wraps onto several rows.

### v5.1.1368 (2026-12-15)
- ↩️ Removed the extra Cmd+↑ step to the start of a wrapped line added in 1.1367. Cmd+↑ that leaves a membrane still lands at the end of the line above it.

### v5.1.1367 (2026-12-15)
- ✨ Cmd+↑ that leaves a membrane upward now lands at the end of the line above it, not at its start. If that line wraps onto several rows, the next Cmd+↑ first goes to the start of the same line, and only the one after that jumps on.

### v5.1.1366 (2026-12-15)
- ✨ Cmd+↓/↑ from outside a layered membrane now goes into it: it stops once just outside the outer lines, and the next press lands on the first line inside (going down) or the last line inside (going up). Skipping a whole membrane is left to Opt+↓/↑.

### v5.1.1365 (2026-12-15)
- 🐛 Cmd+↓/↑ inside a layered membrane: after stopping at the inner two-dot line, the next press now leaves the membrane, landing just outside its outer dash-dot line (below it going down, above it going up). It used to land on the line before the dash-dot line, or, going up, on the two-dot line itself (which opened it in Raw).
- From outside, Cmd+↓/↑ now stops just outside the outer lines and then skips the whole layered membrane, never landing on its badge line.

### v5.1.1364 (2026-12-15)
- ✨ A membrane made with Create in Me Dock now starts in the layered form: a dash-dot line (-.-) outside its start and end (outside the badge line), and two-dot lines (-..-) just inside. The solid lines Create used to put just inside are now replaced by the two-dot lines, both here and when 🐱 converts an old membrane, so there are no doubled lines.
- The message shown after 🐱 wraps a membrane is now in English.

### v5.1.1363 (2026-12-15)
- 🎨 When the cursor is inside an old membrane, 🐱 turns into a green, grinning 😸: it shows that pressing it now wraps that membrane in its stop-line layers. Inside a layered membrane it goes back to the usual 🐱.

### v5.1.1362 (2026-12-15)
- ✨ 🐱 (Mew!) in Me Dock now also wraps the membrane at the cursor in its stop-line layers when it is an old membrane, after its other fixes. Old membranes are not counted in the 🐱 number, so the button does not stay lit all the time.

### v5.1.1361 (2026-12-15)
- ✨ A membrane can now be drawn as layers of stop lines. The new command "MeOS: Wrap this membrane in its stop-line layers" rewrites only the membrane at the cursor: a dash-dot line (-.-) outside its start and end, and a two-dot line (-..-) just inside them. An encrypted membrane gets only a double line (===) outside, because nothing enters it from outside; its single encrypted line is left as it is. Existing membranes are not changed in bulk.
- Clicking a two-dot line never brings up the toolbar, and a two-dot line never becomes a toolbar's host. A month boundary (two two-dot lines in a row) still works as before. A toolbar near the start of a layered membrane is added outside it, above the dash-dot line.
- 🚦 is not placed in the wall of a layered membrane (between its start and the inner line, or between the inner line and its end). It goes outside instead: above the outer line at the start, or below it at the end.

### v5.1.1360 (2026-12-15)
- 🐛 The feature that keeps a membrane's start and end names in step could rename the wrong membrane. It remembered line numbers when the caret landed on a name line; if MeOS then added or removed lines nearby (for example the dotted lines of the shelf), it later read the neighbouring membrane's line and copied that name over. The remembered lines now move with every edit, the watch is dropped when an edit crosses the watched membrane, and a name is never copied when a whole membrane with that name already exists.

### v5.1.1359 (2026-12-15)
- 🐛 A 🚦 placed inside a locked (🔐/🛡️) membrane made saving fail with "the membrane … is locked, but this editor still holds its plain text". A locked membrane holds only its one encrypted line, so the extra 🚦 line looked like leftover plain text. MeOS no longer places a 🚦 inside a locked membrane.

### v5.1.1358 (2026-12-15)
- 🧹 Removed the old "MeOS - Membrane" submenu from the editor's right-click menu. Me Dock has buttons for almost all of its items. The commands themselves stay in the Command Palette (MeOS: …), including Alias Me and Control Me!, which have no Me Dock button.

### v5.1.1357 (2026-12-15)
- 🐛 Renaming a membrane reset its access count to zero, because the count is kept by name. The count now moves to the new name, whether you use Rename Me, Set in Edit Me, or type over the name on the start or end line.

### v5.1.1356 (2026-12-15)
- 🐛 The weight did not appear on links written as `file#membrane` (the form the 🔗 button writes). It now does when that file is open, and it sits at the right end of the link, after the 👻.

### v5.1.1355 (2026-12-15)
- ✨ A membrane link now shows a small weight right after its text, with the access count of the membrane it points to (the same picture and number as the weight on the membrane's lines). You can see how heavy a membrane is before you jump, and a row of links becomes a list of weights. Only membranes in the same file that have been counted get a weight; links to URLs and files, and links inside tables, get none.

### v5.1.1354 (2026-12-15)
- ✨ A weight now sits in the middle of a membrane's boundary lines (the line just under ▼ and the line just above ▲), showing its access count: the number itself below 100, and 10 with a superscript k from 100 (10³ = 1,000 or more). It is for looking only; in Raw the line turns back into text and the weight is not drawn.

### v5.1.1353 (2026-12-14)
- ✨ Large access counts are written as a rounded power of ten: below 100 the badge shows the number itself (`⊕42+0`); from 100 it shows `10↑k`, where k is the number of digits minus one (`⊕10↑3` = 1,000 or more). In MeOS the k is drawn as a superscript, even though the badge sits in a comment. The exact count stays in 📊N= beside Current Me.

### v5.1.1352 (2026-12-14)
- ✨ The count on a membrane badge is now its access count, like the firing weight of a brain cell. Opening a folded membrane no longer adds to it. A membrane is counted when you stay inside for 10 seconds or edit in it; the count is written to its badge when you save (Cmd+S). Badges of membranes you have not visited since starting are left as they are.
- The tip of the access count (📊N=) beside Current Me is now in English.

### v5.1.1351 (2026-12-14)
- 🐛 Current Me cycled the wrong range when a narrower puzzle range (for example P5) also surrounded the caret. It now cycles head → tail → 🚦 of the membrane shown as Current Me.

### v5.1.1350 (2026-12-14)
- 🐛 Serious: since v5.1.1342, deleting a character before any 🔗 link had been copied in the session (for example right after a reload) was mistaken for a link paste. The rest of that line was removed and the next line was joined to it. In the diary this broke the top band, so Ⓣ and the date button disappeared. Deleting and typing no longer touch the text; only a real 🔗 link paste is rearranged.

### v5.1.1349 (2026-12-14)
- 🐛 Current Me could get stuck in a membrane that has no stop line just above its closing line: every press landed on the 🚦 where you were, instead of going head → tail → 🚦. Pressing Current Me in the middle of a membrane now always starts at the head.

### v5.1.1348 (2026-12-14)
- 🔗 Pasting a membrane link into a table cell is now simple: the FC line is cut out of the table and added as one line to the table's FC lines below (in link order). Nothing else is rewritten — no extra `not` lines, and the ▦ dotted line is left alone.

### v5.1.1347 (2026-12-14)
- 🔗 A pasted membrane link is now recognised by its shape, so it is tidied up (FC line moved out of the sentence or the table) even after VSCodium has been restarted since you copied it.

### v5.1.1346 (2026-12-14)
- 🔍 Debug log only: records what happens to the lines below a table for a few seconds after a membrane link is pasted into it.

### v5.1.1345 (2026-12-14)
- 🐛 Links (and other FC boxes) written into a table that has the ▦ dotted line right below it were merged onto that dotted line, and vanished when the dotted line was tidied away. The FC lines of a table now stop at the dotted line.

### v5.1.1344 (2026-12-14)
- 🔗 Pasting a copied membrane link into a table cell no longer splits the table: the row stays whole and the FC box with the place goes to the FC lines after the table, in link order (the same way as the 👻 and link buttons).

### v5.1.1343 (2026-12-14)
- 🔗 Warping through a membrane link from another file now lands where you last were in that membrane (like links inside the same file), not on its opening line.

### v5.1.1342 (2026-12-14)
- 🔗 Pasting a copied membrane link in the middle of a sentence now keeps the sentence on one line: the rest of the line returns right after `[name](👻)`, and the FC line with the place moves to the next line (in link order among that line's FC lines).

### v5.1.1341 (2026-12-14)
- 🔗 is now always shown on the stop line right under a membrane's opening line (next to #️⃣✒️, no need to click the line first).
- The copied link uses MeOS's own link form: `[name](👻)` with the place on the FC line below (`[](file#name)`), so the long path folds away.

### v5.1.1340 (2026-12-14)
- 🔗 Copy a link to a membrane: click the stop line right under a membrane's opening line, then press 🔗 (right of ×). The link is `[name](file#name)` — paste it into any file and Cmd+click to warp there, even from another file.
- If the file has moved or been renamed, MeOS looks for the membrane name in open files and in the folder's .md files.

### v5.1.1339 (2026-12-14)
- 📝 New .md ①②③ no longer grows a left brain and a left hippocampus (with a second ⏰ database) right after it opens: the automatic band setup for diaries now leaves files that already have a right brain or right hippocampus alone.
- 📝 New .md ⑨: the ⏰ database stays in the right hippocampus instead of moving to the left one.
- New .md file names carry the preset number: My diary ①.md, My diary ②.md, My diary ③.md, New note ⑨.md.

### v5.1.1338 (2026-12-14)
- 📝 New .md ①②③: the diary now comes inside a diary band (the same ══ / -.- lines as the Stop line menu's Diary), so D1 / Ⓣ / 🚦 work from the first minute. A right hippocampus band follows, holding the ⏰ database sample.
- 📝 New .md ⑨ is now the full set: diary band, left brain (with the sample membrane, added to Hyper TOC), right brain, left hippocampus, and right hippocampus (⏰ database). Delete what you don't need.
- The ⏰ database sample of every New .md preset now lives in the right hippocampus, the last band.

### v5.1.1337 (2026-12-14)
- Brain / hippocampus / diary bands: jumping into a closed band (warp, puzzle letter, 🚦 cycle, bookmark…) now counts as opening it and writes ⊕ on its closing band, the same as its own ▼ button.

### v5.1.1336 (2026-12-14)
- Brain / hippocampus / diary bands: the "contents are visible" check from 5.1.1335 now works with the band's hidden second line, so an open band shows ▼ only.

### v5.1.1335 (2026-12-14)
- 🚦: the 🚦 icon itself is no longer a button (no hand pointer, clicking it does nothing). Use the labels next to it.
- 🚦: on a cortex / hippocampus inner line the 🚦 and the first label no longer drift apart.
- Brain / hippocampus / diary bands: a band whose contents are visible now shows ▼ only, even when it was opened by a jump rather than by its own button.

### v5.1.1334 (2026-12-14)
- 🚦: the pointer now follows to the label on a temporary 🚦 too (it remembers that place separately from the labels on a rule line).

### v5.1.1333 (2026-12-14)
- 🚦: temporary signal. When a cycle lands at the top or end of a membrane that has no inner rule line to show the labels on, a temporary 🚦 appears just below the landing line so the cycle can go on. It is not counted as the last place, and disappears when the cursor leaves or the next label is pressed.
- 🚦: Navigate Me's back button now returns to the line you were on before pressing a label, not to the 🚦 line itself (which turned Raw).

### v5.1.1332 (2026-12-14)
- 🚦: no second 🚦 next to one that already covers the same frame. When the cursor sits right below a `CR C P5` 🚦 (e.g. after going back with Navigate Me), pressing C no longer writes a separate C 🚦.

### v5.1.1331 (2026-12-14)
- 🚦: one signal per place. A 🚦 now lists every frame around it, outer to inner (e.g. `CR C P5`), and two 🚦 lines next to each other merge into the inner one, so jumping in from a puzzle no longer leaves a second 🚦 for the cortex.

### v5.1.1330 (2026-12-13)
- 🚦: after a full D1 / Ⓣ / C cycle the text cursor returns to the column it started from, not to the end of the line.

### v5.1.1329 (2026-12-13)
- 🚦: landing quietly. For 3 seconds after a D1 / Ⓣ / 🚦 cycle lands, the landing line is not turned Raw and its FC comment line is not unfolded, as in 👁️ mode, so lines don't shift under the pointer and the FC-folding step doesn't fight the jump. If the cursor is still there after 3 seconds, the line turns Raw as usual.

### v5.1.1328 (2026-12-13)
- 🚦: D1 / Ⓣ cycling (and the diary start/end buttons) no longer gets pulled back to the 🚦 line. The highlight-FC folding step mistook MeOS's own jump, made while it was folding, for a cursor moved by the fold, and restored the old line.

### v5.1.1327 (2026-12-13)
- 🚦: after a full cycle the text cursor comes back to the line it started on, even when that line carries a highlight (its FC comment line sits between the text and the 🚦). Before, each cycle moved it down one line.

### v5.1.1326 (2026-12-13)
- 🚦: the pointer is carried to the label once more after the screen has settled, so it also lands right at the diary start (the top of the file, which draws last).

### v5.1.1325 (2026-12-13)
- 🚦: a wider gap between the 🚦 icon and the first label (D1 / P5 / Ⓣ …), so a press near their border no longer hits the wrong one.

### v5.1.1324 (2026-12-13)
- 🚦: pressing the left half of the middle 🚦 no longer drops into Raw (it landed one column early and did nothing).
- 🚦: the 🚦 icon keeps its own remembered pointer spot, separate from D1, so pressing D1 after cycling with 🚦 no longer brings the pointer over the 🚦.
- 🚦: after the pointer is carried to a label it shows the hand at once (a mouse-moved event is sent), instead of the text-cursor shape.

### v5.1.1323 (2026-12-13)
- 🚦: the pointer now follows the D1 / 🚦 / Ⓣ labels when cycling. The remembered pointer spot is kept per destination (start / end / middle) and per label slot; before, one shared spot was overwritten each press, and the diary start (near the top of the file, so it can't be centred) landed at a different height.

### v5.1.1322 (2026-12-13)
- 🚦: the 🚦 icon on a 🚦 line is now pressable everywhere (pointer hand) and acts like the first label, matching the 🚦 on a membrane's inner line.
- 🚦: fixed two 🚦 lines standing side by side in today's diary (a D1 one and a D1 Ⓣ one). Inside today's diary the Ⓣ 🚦 also serves as D1's current place, so no separate D1 🚦 is written there.

### v5.1.1321 (2026-12-13)
- 🚦: the diary band gets its own label, red **D1**, like P1–P6 for puzzles. Press it to cycle middle (🚦) → diary start → diary end → 🚦. Labels read 🚦 D1 C, or 🚦 D1 Ⓣ C inside today's diary. The left-red / right-red buttons added to the 🚦 line in 1319–1320 are removed (they stay on the tab bar and in Navigate Me).

### v5.1.1320 (2026-12-13)
- 🚦: the diary buttons now frame the label — 🚦 left-red Ⓣ right-red / 🚦 left-red C right-red (Ⓣ and C play the bookmark-red role). They appear only on lines inside the diary band; a 🚦 outside it (e.g. a puzzle P5 elsewhere) shows no diary buttons.

### v5.1.1319 (2026-12-13)
- 🚦: the left-red and right-red diary buttons (diary start / diary end) now sit right of the 🚦 Ⓣ / C labels, on the 🚦 line and on the inner lines of a membrane, in files with a diary band. Same targets as the tab bar's left and right red; no need to go up to the tab bar or hold Shift.

### v5.1.1318 (2026-12-13)
- README: "⏰DB" → "⏰Database" in the Markdown Warpup line, so the bottom line is the widest.

### v5.1.1317 (2026-12-13)
- README: "Your lifelong Diary" → "My lifelong Diary" (it is a diary for yourself, and it goes with Me).

### v5.1.1316 (2026-12-13)
- README: the summary line is now "MeOS : Your lifelong Diary — One File, One Stop, Me Writer" with the fountain-pen nib.

### v5.1.1315 (2026-12-13)
- README: "mGATE (Anywhere Toolbar, Tab bar, Me Dock), 🚦 — One Stop" and "MeOS : 100-Year Diary — One File, One Stop, Me Writer" (the heading lines now widen line by line).

### v5.1.1314 (2026-12-13)
- README: the tagline now reads "Me + nib — a fountain pen for one-file writers", followed by "mGATE (Anywhere Toolbar, 🚦) — One Stop".

### v5.1.1313 (2026-12-13)
- README: "MeW — Membrane Warpspace" and "MeW — Me Writer" on two lines.
- The description now starts with "MeW — Me Writer: a fountain pen for one-file writers." instead of repeating the name "MeOS — Membrane OS" (shown in the Extensions list after the next release).

### v5.1.1312 (2026-12-13)
- README: the W of MeW now also stands for Writer — "MeW — Me Writer (hereafter Me + the white fountain-pen nib)" above the tagline.

### v5.1.1311 (2026-12-13)
- Open VSX description: the ✒️ emoji is removed from the tagline ("MeOS — a fountain pen for one-file writers"); the emoji pen is dark and hard to see on dark pages.

### v5.1.1310 (2026-12-13)
- README tagline: the ✒️ emoji after MeOS is now the upright white fountain-pen nib, which stays visible on dark backgrounds.

### v5.1.1309 (2026-12-13)
- The writing-mode pictures are sharper when Me Dock enlarges them (made from 512-pixel originals).

### v5.1.1308 (2026-12-13)
- The writing-mode button uses the same picture everywhere: the Anywhere Toolbar, Me Dock, beside the stop line and mGATE now show the tab-bar pictures (# / eye / X-ray hand with the fountain-pen nib).

### v5.1.1307 (2026-12-13)
- The eye on the WYSIWYW tab-bar button is larger.

### v5.1.1306 (2026-12-13)
- The writing-mode button in the tab bar is now a picture: the fountain-pen nib with # (Raw), an eye (WYSIWYW) or the X-ray hand. The # and eye marks are from Noto Emoji (Apache 2.0); see media/gate/NOTICE-noto-emoji.txt.

### v5.1.1305 (2026-12-13)
- In the tab bar the writing-mode button (#️⃣✏️ / 👁️✏️ / 🩻✏️) now comes before M, so it stays outside the … menu on narrow windows.

### v5.1.1304 (2026-12-12)
- The fountain-pen nib on the writing-mode button is larger (the full height of the tile) and sits further from #️⃣ / 👁️ / 🩻.

### v5.1.1303 (2026-12-12)
- The writing-mode button (#️⃣ / 👁️ / 🩻) now shows the upright MeOS✒️ fountain-pen nib in place of ✏️: on the Anywhere Toolbar, in Me Dock, beside the stop line and in mGATE.

### v5.1.1302 (2026-12-12)
- The extension icon is now the 256-pixel MeOS✒️ drawn by the author.

### v5.1.1301 (2026-12-12)
- The extension icon is MeOS✒️ (MeW written by a fountain pen) for the v5.1 revised release. The MeW icon is kept as media/logo/icon-mew-256-v5.1.png.

### v5.1.1300 (2026-12-12)
- README header: a fourth face joins the logo row — MeOS✒️, a fountain pen writing the last stroke of MeW, for one-file writers.

### v5.1.1299 (2026-12-12)
- New tagline: "MeOS✒️ — a fountain pen for one-file writers", at the top of the README and the Open VSX description.

### v5.1.1298 (2026-12-12)
- README: a new section on 🚦 — the Ⓣ / P / CL CR HL HR / C labels, the middle → top → bottom round, and how the 🚦 follows you when you warp away.

### v5.1.1297 (2026-12-12)
- When you jump out of a puzzle membrane, its 🚦 now moves to the line you left, even if it already had one (like today's diary and the brain/hippocampus bands). Its button brings you back there. Leaving from a spot where a 🚦 cycle only landed (top or bottom) keeps the 🚦 where it was.

### v5.1.1296 (2026-12-12)
- The buttons right of 🚦 (Ⓣ, P1–P6, CL/CR/HL/HR, C) and Current Me in Me Dock now cycle middle → top → bottom → middle: press in the middle to jump to the top, at the top to jump to the bottom, and at the bottom to come back to 🚦. One button still reaches all three places.

### v5.1.1295 (2026-12-12)
- Fix: the toolbar's × stood about 9 characters to the right of the version button. The hippocampus button's name (hipR) was mistaken for the ☀️ button (R), so room for a ☀️ column was added that was never drawn.

### v5.1.1294 (2026-12-12)
- After Create, the keyboard focus stays in the editor (the Edit Me name field no longer takes it back). Rename still returns focus to the name field.

### v5.1.1293 (2026-12-12)
- After Create, the cursor is on the first line inside the new membrane and the 🚦 is on the line below it, the same as when you land with a puzzle warp.
- Fix: the toolbar's × still stood far to the right of the version button.

### v5.1.1292 (2026-12-12)
- After Create, the cursor goes to the line below the new 🚦 and the editor gets focus, so you can start writing at once.
- Clicking a stop line to open the toolbar keeps your cursor where it was. The toolbar is for moving, so the line you were on stays the current line.
- The toolbar's × sits right after the version button when the 🌔/☀️ buttons are not shown.

### v5.1.1291 (2026-12-12)
- The Current Me button in Me Dock now works like the 🚦 buttons: it cycles bottom → top → 🚦, lands in the middle of the screen, and shows the top and bottom buttons only when you are there.
- A new membrane made with Create gets a 🚦 where you start writing, so you can always find your starting point.
- Clicking a single stop line to open the toolbar no longer turns that line into raw text, so both rows of buttons show.

### v5.1.1290 (2026-12-12)
- Only one 🚦 at a time per place: the 🚦 in the middle stays, and the top and bottom buttons appear only when you jump there. A place with no 🚦 shows its top button.
- Deleting the 🚦 with × moves it to the line your cursor is on, so you can still jump to the top and bottom.
- Fix: a 🚦 in the cortex or hippocampus band could be written below the closing band, so it stayed visible when the band was folded.

### v5.1.1289 (2026-12-11)
- The 🚦 button now works everywhere, and its letter tells you where you are: **P1–P6** in a puzzle membrane, **Ⓣ** in today's diary, **CL / CR / HL / HR** in the left and right cortex and hippocampus bands, and a white-on-blue **C** (Current Me) in any other membrane. Nested places show two buttons, such as `P5 C`. Each one cycles top → where you were → bottom.
- C keeps one 🚦 per file. It follows you into the membrane you jump to.

### v5.1.1288 (2026-12-11)
- The diary Ⓣ now always lands at the middle of the screen, and the pointer goes to the spot where you clicked last time (macOS with V-helper). Click it once in place, and from then on you can keep clicking.

### v5.1.1287 (2026-12-11)
- The 🚦 and Ⓣ for the top and bottom of today's diary now sit on the rule lines just inside the membrane. In the previous version they sat on the ▼ and ▲ lines, where a click also folded the membrane.

### v5.1.1286 (2026-12-11)
- The Ⓣ beside the diary 🚦 now cycles like Current Me: top of today → where you were → bottom. The same Ⓣ also appears at today's ▼ and ▲, and the pointer follows it, so you can keep clicking in place. Landing on the top or the bottom does not count as where you were; the 🚦 moves only when you move the cursor yourself.
- Fixed: the Ⓣ beside the 🚦 could do nothing when the cursor was already on that line.

### v5.1.1285 (2026-12-11)
- The stop line menu can now make a diary too: choose Diary, and the line becomes a diary band you can write in.

### v5.1.1284 (2026-12-11)
- Faster typing in very long files: MeOS used to read the whole file again on every keystroke to find folds, membranes and rule lines. Now it reads only around the line you changed. The whole file is read again only when that line changes a membrane or a code fence.

### v5.1.1283 (2026-12-11)
- Fixed: clicking an enlarged seahorse (or the enlarged red-dot letter) while still holding Shift selected the text in between instead of jumping.

### v5.1.1282 (2026-12-11)
- Hold Shift and the two seahorses on Anywhere Toolbar grow too, nose to nose.
- After a Shift hold, the open book moves on sooner: 2.5 s to the other red page (was 4), then 2 s back to the date (was 3).

### v5.1.1281 (2026-12-11)
- On Anywhere Toolbar the two seahorses now face each other, and so do the two brains.

### v5.1.1280 (2026-12-11)
- Left and right organs: a file can now hold two cerebral cortex bands and two hippocampus bands. The ones you already have are the left ones, unchanged. Make a right one from the stop line menu (its pictures face the other way); Anywhere Toolbar then shows a button for it, which takes you to your last place there.

### v5.1.1279 (2026-12-11)
- The stop line menu now stands out from the Me Dock: a cream card with an orange frame. Its labels are shorter, so each one fits on one line.

### v5.1.1278 (2026-12-11)
- Fixed: the stop line menu closed by itself after about half a second. It now stays until you pick, click elsewhere or press Esc.
- The menu's pointer lines up better with the sign you clicked.

### v5.1.1277 (2026-12-11)
- The sign at the right end of a stop line now opens a menu in the Me Dock, right beside it and at the same height. Pick what the lines below do (four signs), or turn this one line into a cerebral cortex or hippocampus band; no need to remember which lines to combine. On a band, the menu turns it back into a plain line and keeps the text inside. If the Me Dock is not on the right, a list opens at the top of the window.
- A stop line with no line below it now shows its right sign too.

### v5.1.1276 (2026-12-11)
- The hint drag now snaps like a real one: the tile moves quickly to each gap, the neighbour clicks into place, and the tile pauses there for a moment as if deciding, before moving on or being dropped.

### v5.1.1275 (2026-12-11)
- The hint now looks like a real drag: the tile grows to double size, passes its neighbours one by one (they swap places as it goes, like the macOS Dock), then shrinks back when dropped. It is slower, about 6 seconds in all.

### v5.1.1274 (2026-12-11)
- The hint moves are slower and easier to follow: each tile slides for 0.7 s, with a 0.5 s pause between the two moves.

### v5.1.1273 (2026-12-11)
- Changed: the hint now happens the first time you drag the logo back to 🔤 yourself, and it really rearranges the tiles: M slides to the right of D, then D slides to the left of e. The new order stays, so you notice it later even if you were not looking.

### v5.1.1272 (2026-12-11)
- The first time the tiles become rearrangeable (🔤), the M and D tiles swap places and back once by themselves, to show that they can be moved. The order itself is not changed.

### v5.1.1271 (2026-12-11)
- Right after installing or updating MeOS, the Me Dock tiles always start unlocked (🔤). A locked order is kept only while the same version stays installed.

### v5.1.1270 (2026-12-10)
- While the tiles can be rearranged, the logo spot shows 🔤 instead of the MeOS logo, with a tip that says so. Dragging 🔤 locks the order and brings the MeOS logo back (no 🔒 badge); dragging the logo unlocks again.

### v5.1.1269 (2026-12-10)
- The Me Dock letter tiles can now always be rearranged by dragging (a plain click still warps as before). Drag the MeOS logo to lock the current order (a small 🔒 appears on the logo); drag it again to unlock. The logo shows the move hand on hover, so it reads as draggable.
- The [M][e] menu-bar shortcut for opening the rearranging is removed.

### v5.1.1268 (2026-12-10)
- Ordinary stop lines get the boxed × again, now as a fourth button on the left, right after ⚫⚪. It appears only while the line's buttons are lit (click 🛑 or another button; 10 s), so a stray click never removes a line. The text cursor stays where it was.

### v5.1.1267 (2026-12-10)
- Fixed: the × at the right end of an anywhere-toolbar's dotted line could not be clicked. It is now one of the toolbar's own buttons, right after the version (after 🌔/☀️ when they are shown).
- The × on ordinary stop lines is withdrawn for now (it had the same problem).

### v5.1.1266 (2026-12-10)
- Stop lines get the same boxed × to the right of the right-hand signal. On an ordinary stop line it shows while the line's buttons are lit (after you click it, for 10 s); on the dotted lines of an anywhere-toolbar it is always there.
- Removing one dotted line of a temporary toolbar (two dotted lines) removes the other as well. The text cursor stays where it was.

### v5.1.1265 (2026-12-10)
- The remove button is now a small boxed ×, like closing a browser tab (🗑️ felt too big for one line).
- The Ⓣ beside a diary 🚦 is green on white — the reverse of the green Ⓣ warp button — so it reads as "today's diary".

### v5.1.1264 (2026-12-10)
- The remove button is now 🗑️ (💥 did not read as "delete") and sits right after the P / Ⓣ label. At the end of the hidden mark it had wrapped onto the next row.
- Removing a 🚦 no longer moves your text cursor: it goes back to where it was before you clicked 🗑️.

### v5.1.1263 (2026-12-10)
- A 💥 button at the right end of every 🚦 removes that 🚦 line. The next warp away from the membrane leaves a new one.
- Today's diary now gets a 🚦 as well. It simply marks the last place you were: when you warp away from today's diary, the 🚦 is written just below that line, and any older diary 🚦 is removed (one per diary). Shown as dotted line, 🚦, Ⓣ (click for the top of today) and 💥. A 🚦 is not copied when a new day is made from yesterday.

### v5.1.1262 (2026-12-10)
- When the line just above a 🚦 is a rule (or the membrane's edge), MeOS first adds an empty line above the 🚦 and lands you there, instead of landing below the 🚦.

### v5.1.1261 (2026-12-10)
- You now land just above the 🚦, at the end of the line, and a new 🚦 goes just below the last place you were. Write on from there and the 🚦 keeps moving down ahead of you — handy when each membrane is a chapter you are writing.

### v5.1.1260 (2026-12-10)
- Fixed: a membrane whose letter had lost its front mark was not treated as a membrane (the front is remembered per file address, so a membrane made before its file moved — for example into the vault — lost it). When there is no front, the one ▼ mark with a ▲ partner becomes the front again.
- The first time a letter takes you into its membrane (no last place yet — an empty membrane, say), the 🚦 goes where you land. Since a 🚦 stays put, an empty membrane used as a fixed landing place keeps sending you there.

### v5.1.1259 (2026-12-10)
- Undid the 🚦 for letters that are not a membrane (from 1258): such a letter always takes you to its mark again, as before. Only a letter with a ▼▲ membrane remembers the last place and leaves a 🚦.

### v5.1.1258 (2026-12-10)
- Every puzzle letter now gets its 🚦, not only the ones with a ▼▲ membrane. For a letter whose marks are not a membrane (a single mark, or several with no front chosen), the time between pressing the letter and your next warp counts as being "in" it: warp away and a 🚦 is left at the last place you were; press the letter again and you land at the 🚦.
- A 🚦 is never taken as the front mark of its letter.

### v5.1.1257 (2026-12-10)
- Cmd+↑/↓ and Opt+↑/↓ now stop at a 🚦 just as they stop at a rule line: going down you land on the line above it, going up on the line below it.
- The P label beside a 🚦 sits on the same white rounded plate as the 🚦, like a row of traffic lights.

### v5.1.1256 (2026-12-10)
- Fixed: only the dotted line of a 🚦 showed — the 🚦 and its P label were hidden along with the mark's text.

### v5.1.1255 (2026-12-10)
- Opt+↑/↓ (Jump to ══) now stops at a 🚦 too, even though it is a dotted line: it lands on the line just below the 🚦 — the last place you were.

### v5.1.1254 (2026-12-10)
- The 🚦 is now a mark of the same kind as a 🚥 relay point: in Raw you see a comment with a time-stamped name and the membrane's note, just like a relay point. It shows as a dotted line, the 🚦 on a narrower white plate, and the P label (P5 and so on) to its right.
- Click the dotted line to see the line in Raw (it no longer warps). Click the 🚦 to go to the next 🚥 relay point, and the P label to go to the opening ▼ — from there the P labels go round ▼ → ▲ → 🚦.

### v5.1.1253 (2026-12-10)
- The 🚦 is now a bookmark that stays put: it no longer goes away when you leave the membrane, and moving the cursor does not move it. The letter and the P label on ▲ take you back to the 🚦. To move it, delete its dotted line.
- A membrane without a 🚦 gets one when you warp somewhere else from inside it (with Ⓣ, another letter, a toolbar button and so on): it goes at the last place you were in the membrane. The first time a letter takes you into a membrane, the 🚦 goes where you land.

### v5.1.1252 (2026-12-10)
- A puzzle letter that takes you back to the last place in its membrane now puts a 🚦 there, on a short dotted line just above it (below it when the line above is a rule). Click 🚦 to go to the next 🚥 relay point (or to the opening ▼ when there are none). The line goes away when you leave the membrane, and it never counts as a line of your text.
- The P label on a membrane now goes round like Current Me: on ▼ it takes you to ▲, on ▲ back to the 🚦 (the last place you were). Landing on ▼, ▲, a relay point or the 🚦 no longer overwrites that last place.
- The open book's tip now describes the Shift hold.

### v5.1.1251 (2026-12-10)
- README: the Anywhere Toolbar how-to picture now shows the open book with three remembered days (v5.1.1249) and the ±W/M/Y buttons in one row.

### v5.1.1250 (2026-12-10)
- Fixed a false "MeOS restarted while 1 vault file(s) had unsaved edits" warning at startup. MeOS's own startup edits (a ⏰ chain moving on, a stop line becoming a toolbar) were saved while the check was still comparing the file, and the check took "nothing left to save" for a failed save. Now a file with nothing left unsaved counts as saved, and no warning appears.

### v5.1.1249 (2026-12-10)
- The open book now remembers your last three days in the diary (outside today), not two. Its two dates are always the last two places you were on days other than the one you are on, so a Shift hold always shows the second one first, wherever you are — inside a remembered day as well.

### v5.1.1248 (2026-12-10)
- README: the v5.1 section now opens with tables that wrap inside the cell and their picture, and mentions the green table button that appears on the nearest Anywhere Toolbar.

### v5.1.1247 (2026-12-10)
- README: removed the first Anywhere Toolbar picture; the new how-to picture covers it.

### v5.1.1246 (2026-12-10)
- README: the Anywhere Toolbar how-to picture now uses the same width as the other pictures.

### v5.1.1245 (2026-12-10)
- README: added a how-to picture for Anywhere Toolbar (calling it up, the open book's Shift-hold ring, dates in the Line box, Back/Fwd, ±W/M/Y and 🌔/☀️), and rewrote the open book's Shift text for v5.1.1243–1244.

### v5.1.1244 (2026-12-09)
- After a Shift hold turns the open book into a left red (or right red) book, it now switches to the other red after 4 seconds, so you can click either end of the diary without a Shift+click. If you click nothing, it goes back to the date as before. It skips the other red if the hold already showed it.

### v5.1.1243 (2026-12-09)
- The open book on Anywhere Toolbar now flips with a Shift hold, like ↻ in Me Dock. Its destinations form one ring: date A (the last place you were, other than today) → date B (the one before) → left red (start of the diary) → right red (end of the diary). The place you are already at is skipped.
- Hold Shift: the next destination in the ring grows on the book; click it to warp there. Release without clicking: the book turns into the one after that. A left/right red book goes back to the date after a few seconds, as ↺ goes back to ↻.
- If you type, move the cursor, click or press another modifier during the hold, releasing changes nothing, so Shift+arrow selections do not turn the book.
- Shift+click now only switches between date A and date B; it no longer warps by itself after one second.

### v5.1.1242 (2026-12-09)
- Enlarged buttons now always grow over the first row, inside the two rows of Anywhere Toolbar. The open book grows in the same place every time, and a 🔴 button that would run into it, on either row, moves to its left.
- Clicking anywhere on an enlarged button works, including the year at the top of the open book. Before, the part above the toolbar counted as a click on the line above.

### v5.1.1241 (2026-12-09)
- When the 🔴 button is on the second row, the open book now grows up into the first row too, and the two stand side by side — Ⓣ, which sits under the book, moves up to the book's left, like a puzzle piece.

### v5.1.1240 (2026-12-09)
- The enlarged open book grows to the right only, so it no longer overlaps the enlarged 🔴 button.
- Clicking an enlarged button where it lies over the other row now presses that button, not the one underneath (it pressed ♥ under the open book).

### v5.1.1239 (2026-12-09)
- Holding Shift also enlarges the open-book diary button on Anywhere Toolbar, so its date is easy to read while you Shift+click through its three destinations.

### v5.1.1238 (2026-12-09)
- The enlarged 🔴 button sits lower: a top-row button now covers the button below it and leaves its own place half showing (a second-row button, the other way round).

### v5.1.1237 (2026-12-09)
- The enlarged 🔴 button on Anywhere Toolbar has a clear background, as in Me Dock: only the button itself lies over its neighbours.

### v5.1.1236 (2026-12-09)
- Hold Shift and the 🔴 button on Anywhere Toolbar grows to twice its size, like the one in Me Dock: a button on the top row grows down over the second row, a button on the second row grows up over the first.

### v5.1.1235 (2026-12-09)
- README: Toolbar Anywhere is now called Anywhere Toolbar — the same order as the Anywhere Door it is named after. (Older entries below keep the old name.)

### v5.1.1234 (2026-12-09)
- README: a new picture for the function bands — three stop lines make the diary, cerebral cortex and hippocampus boundaries, Opt+↑/↓ jumps over them, and 🧠 / the seahorse warp to the last place in each.

### v5.1.1233 (2026-12-08)
- The panel after a restart with unsaved 🔐 vault edits now says what to do: usually Cancel, then Cmd+S (edits kept, nothing unencrypted is written); Discard only if Cmd+S is refused.

### v5.1.1232 (2026-12-08)
- Cmd+S with no changes once again leaves the file's modified date (UD) alone in files with a 🔐 vault. Since vault files open through MeOS's own file system, the old date had stopped being put back.

### v5.1.1231 (2026-12-08)
- README: how MeOS's ← → differ from the ← → at the top of the VSCodium window.

### v5.1.1230 (2026-12-08)
- Toolbar Anywhere: the shelf tips open at the left end again (since 5.1.1228 they had gone back to the right).

### v5.1.1229 (2026-12-08)
- The ? on Toolbar Anywhere and in Me Dock now cycles black → grey → white: black shows no tips, grey shows the editor's tips, white shows Me Dock's tips too. Your current setting is kept (old black is now grey, old blue is white, old green is black).

### v5.1.1228 (2026-12-08)
- Toolbar Anywhere: M and e show their tips again. The open book's tip is shorter.

### v5.1.1227 (2026-12-08)
- Toolbar Anywhere: the tips of the shelf buttons now open at the left end, like a heading's tip, instead of far to the right.

### v5.1.1226 (2026-12-08)
- Toolbar Anywhere: the ? now sits right after ← →, so it stays put when the calendar buttons appear. A button's tip no longer shows together with its left neighbour's. M D c / e o k / Ⓣ / ♥ show the same tips as in Me Dock (your puzzle notes), and 📌/↩, #️⃣✏️ and ══ got tips too.

### v5.1.1225 (2026-12-08)
- Toolbar Anywhere: a ? at the right end, the same switch as Me Dock's ? (black → blue → green). The shelf buttons now have tips that say what click, Opt+click and Shift+click do, and the open book's tip explains its colours. Green hides them, with every other editor tip.

### v5.1.1224 (2026-12-08)
- README: the diary shelf (two one-button-three-jobs buttons), the open book's dates and colours, and jumping to any date from the Line box, rewritten as they now are.

### v5.1.1223 (2026-12-08)
- Toolbar Anywhere: the 🌔/☀️ button sits right under −W (same column), instead of further right.

### v5.1.1222 (2026-12-08)
- Toolbar Anywhere: ⬅️🌔 and ⬅️☀️ are now one button too, under −W (🌔 by default). Opt+click switches 🌔 ⇄ ☀️; Shift+click turns ⬅️ into ➡️ and it stays.

### v5.1.1221 (2026-12-08)
- Toolbar Anywhere: −W, −M and −Y are now one button (−W by default). Opt+click cycles −W → −M → −Y; Shift+click turns it into + (and it stays + until you Shift+click again). The button stays even when there is no day to go to, so you can always change it.

### v5.1.1220 (2026-12-08)
- Diary button: the day's moon colour now follows the real moon (the angle between moon and sun, from a short astronomical formula) instead of the mean lunar month; new and full moons come out within minutes of the almanac.

### v5.1.1219 (2026-12-08)
- Diary button: the day's black outline is about twice as thick.

### v5.1.1218 (2026-12-08)
- Diary button: the strong black outline goes on the day (a yellow day was hard to see on the cream page); the year is back to its thin outline.

### v5.1.1217 (2026-12-08)
- Diary button: the year on the open book has a stronger black outline, so pale colours stay readable.

### v5.1.1216 (2026-12-08)
- Navigate Me works the same way: its Line box takes a date too (Return), and Opt+click on the open book puts the book's date in the Line box with the day selected. Two ways in to a date, in both places: Opt+click the book, or type a date in Line.

### v5.1.1215 (2026-12-08)
- Diary button: the two memories are back (1214 dropped one by mistake). They work first-in first-out: moving to another day pushes the older one out, and on the day of your last place the book shows the one before it.

### v5.1.1214 (2026-12-08)
- Toolbar Anywhere: the Line box now takes a date as well as a line number. Opt+click the open book and the Line box fills with the date of your last place (2026.12.06) with the day selected, so you can just type a new day and press Return. Separators . / - mean a date (12/6 = this year); digits alone still mean a line. A missing day lands on the nearest day before it.
- Diary button: the second memory (the place before the last one) is dropped; the bookmark goes to your last place outside today.

### v5.1.1213 (2026-12-08)
- Diary button: the date no longer goes blank after a restart. A line outside any day is not remembered as your last place, the "don't remember" area around a left/right-page jump survives a restart, and if the last place has no date the bookmark uses the place before it.

### v5.1.1212 (2026-12-08)
- Toolbar Anywhere: once you Shift+click −W/−M/−Y (and the day/week buttons) to turn them forward, they stay that way after you jump, so you can keep going in that direction. Shift+click again to turn back.

### v5.1.1211 (2026-12-07)
- Navigate Me: the date on the open book updates even while the pointer rests on the bookmark.

### v5.1.1210 (2026-12-07)
- Diary button: when you are on the day of your last place, the bookmark (and the date on the pages) points to the place you were before it, on another day — so the bookmark swaps you between your last two places outside today.

### v5.1.1209 (2026-12-07)
- Diary button: the open book is now the tool for the diary outside today. The bookmark always takes you to the last place you were outside today, and its date is on the pages; today counts as outside the diary (Shift-click cycles bookmark → left → right there too). The green Ⓣ mark is retired — use Ⓣ to go to today. README updated to match (the dates' colours included).

### v5.1.1208 (2026-12-07)
- Diary button: the two halves of the year sit right beside the bookmark, with a small margin. From the waning crescent to the new moon the day is red again.

### v5.1.1207 (2026-12-07)
- Diary button: the year is split over the two pages (20 | 26), clear of the bookmark. The day's colour follows the moon: new moon → crescent red, → first quarter orange, → full moon yellow, → last quarter green, → waning crescent blue.

### v5.1.1206 (2026-12-07)
- Diary button: the year is twice as big (it may run onto the right page) and its colour tells your age at that date, in 20-year steps from the birth date in the diary's file name (e.g. Kt_19580126S08JST.md): red → orange → yellow → green → blue → purple (up to 120). Month colours: Jan–Mar white with a black outline, Apr–Jun fresh green, Jul–Sep crimson, Oct–Dec brown.

### v5.1.1205 (2026-12-07)
- Diary button: the date is bigger. The left page shows the year on top (purple) and the month below it in a season colour (spring pink, summer green, autumn orange, winter blue); the right page shows the day in brown, filling the page.

### v5.1.1204 (2026-12-07)
- Diary button: the blank pages of the open book now show the date the bookmark will take you to (the last place you were outside today): month on the left page, day on the right (12 | 06); another year shows the year on the left and month.day on the right. Navigate Me shows it too.

### v5.1.1203 (2026-12-07)
- README: the open-book diary button (where each picture takes you, today as a special zone, the green Ⓣ), the ▼▲ at the left end of the bands, and the purple ① adding a ⏰ to a code-block sticky note.

### v5.1.1202 (2026-12-07)
- Diary button: the Ⓣ mark is about 1.2 times bigger.

### v5.1.1201 (2026-12-07)
- Diary button: the Ⓣ mark is now drawn as a double ring, white inside and red outside, both the same width, around a green disc with a white T. The red no longer bites into the white ring.

### v5.1.1200 (2026-12-07)
- Diary button: the Ⓣ mark now sits on the red bookmark in the middle, with a red rim, so the bookmark looks like it splits around it. Pointing at it no longer flips the picture to the left page.
- Navigate Me: clicking the open-book button moves the focus back to the editor also when it does the same as Ⓣ.

### v5.1.1199 (2026-12-07)
- Diary button: the Ⓣ mark is now a large round Ⓣ with a thin green rim, almost as big as the left page, so the letter reads clearly.

### v5.1.1198 (2026-12-07)
- Diary button: the Ⓣ mark is now the toolbar's own Ⓣ tile, shrunk and set near the middle of the left page.
- Navigate Me: its open-book button shows the same Ⓣ mark at the same times, and its bookmark goes where the toolbar's does.

### v5.1.1197 (2026-12-07)
- Toolbar diary button: outside the diary (and near its opening or closing line), the green Ⓣ also shows when the last place you were in the diary is today. No Ⓣ means the bookmark takes you somewhere other than today.

### v5.1.1196 (2026-12-07)
- Toolbar diary button: when the bookmark does the same as the Ⓣ button (in the diary, outside today), the open book shows a green Ⓣ on its left page.

### v5.1.1195 (2026-12-07)
- Toolbar diary button: today is a special zone. In the middle of the diary the bookmark is now the default too (Shift+click cycles bookmark → left page red → right page red). Inside today, the bookmark takes you back to the last place you were outside today. Elsewhere in the diary, it does the same as the Ⓣ button.

### v5.1.1194 (2026-12-07)
- Toolbar diary button: the bookmark (back to where you last were) is now the default outside the diary and also when the opening or closing line is on screen, so a plain click usually takes you back. Only in the middle of the diary does it show left page red. Shift+click when you want the opening or closing line.

### v5.1.1193 (2026-12-07)
- Toolbar: a single dotted line drawn right under a band no longer pairs with the band's line. It stays a plain dotted line, and a second dotted line brings up the toolbar.
- Toolbar diary button: when both the opening and closing lines of a folded diary are on screen, the nearer one decides what the button shows.
- The diary bookmark now remembers places inside today's entry too, so the bookmark takes you back to where you last were.
- Shift+click on the diary button now waits 1 second (was 0.6) before warping, so you have time to press it again.

### v5.1.1192 (2026-12-07)
- Toolbar diary button: what it shows now depends on where you are.
  - Outside the diary band: the bookmark (back to where you last were in the diary).
  - In the diary with its opening line on screen: right page red (go to the closing line).
  - In the diary with its closing line on screen: left page red (go to the opening line).
  - Anywhere else in the diary: left page red.
- Shift+click switches between the two choices that make sense where you are (outside the diary it still cycles through all three). About 0.6 seconds after the last Shift+click it warps there, so a single Shift+click is usually enough.

### v5.1.1191 (2026-12-07)
- Diary bands: when the band is open, the open diary in the middle of the opening line now has its left page red, and on the closing line its right page red, matching the diary buttons in the toolbar and Navigate Me.

### v5.1.1190 (2026-12-07)
- Band heads: the ▲ now reliably lands at the end of the band. The press was recognised and the cursor moved to the end, but another step that opens the band could run just after and scroll the screen back to the top, so the result changed from press to press. The ▲ now checks again for about two seconds and brings the end back into view if it was scrolled away, unless you have moved the cursor yourself.

### v5.1.1189 (2026-12-07)
- Band heads: the ▼ and ▲ now sit right on top of the stop-line buttons, which already respond reliably. The ▼ is drawn larger over the STOP sign and the ▲ over the ↻ button. The first button is back to its normal width, so clicking the ▲ no longer opens the band like the ▼ does.

### v5.1.1188 (2026-12-07)
- Opening bands: the 3rd line no longer sticks out past the pictures at both ends. Covers in the band's background colour now sit at the left end (up to just past the small picture) and at the right end (from just before the small picture to past the "⋯"), so the "⋯" no longer shows through the right picture.
- Band heads: the right line now reaches close to the small picture on the right.

### v5.1.1187 (2026-12-07)
- Opening bands: the 3rd line now sits right under the picture on the 1st line, in the place of the line that was taken out of the picture (organ bands: 7px below the middle; diary: 5.5px), so the whole band reads as one.

### v5.1.1186 (2026-12-06)
- Band heads: 1185 moved the lines back a little too far. They now move back by one character, which is how much narrower the first button became. The small picture on the left and the start of the left line move one character closer to the ▼▲, so the gap after the buttons matches the rest.

### v5.1.1185 (2026-12-06)
- Band heads: the big picture in the middle now sits in the gap of the lines again. When the ▲ was pulled left (1174/1176), the first button was made narrower, which moved the lines and their middle gap to the left but not the picture. The lines are now moved back by the same amount, without changing where the buttons are.

### v5.1.1184 (2026-12-06)
- Tab menu: "Show MDcⓉ♥↩ in Tab Bar" is now "Show mGATE in Tab Bar". The old name listed buttons that no longer match the tab bar; the new one stays right as buttons are added.

### v5.1.1183 (2026-12-06)
- Removed the "Hide mGATE" items from the tab menu. They hid the mGATE shown under the menu bar, which has been retired, so there is nothing left for them to hide.

### v5.1.1182 (2026-12-06)
- Fixed: in 1181 the hippocampus and cortex bands showed their raw comments. A setting used to place the 3rd line was written inside a code comment, so it did not exist and the band drawing stopped. The 3rd line is now lifted the same way as in 1178, while keeping 1181's 1st-line picture (wavy line + one dash-dot line).

### v5.1.1181 (2026-12-06)
- Opening bands: the picture on the 1st line now shows only the 1st and 2nd lines (organ bands: the wavy line and one dash-dot line; diary: the two double lines). The 3rd line, the one made by folding the contents, is drawn again on its own row, lifted up to sit just under the picture, so the band reads as one.

### v5.1.1180 (2026-12-06)
- Opening bands: the 3rd line is no longer drawn. The picture on the 1st line already shows the whole band, so the extra dash-dot line is gone.
- Band heads: the right-end picture is moved over the "⋯" instead of painting a cover. The cover in 1179 broke the drawing of the band lines, so the bands showed their raw comments.

### v5.1.1179 (2026-12-06)
- Band heads: the small picture at the right end (🧠, seahorse, diary) now covers the "⋯" that peeked out to its right.

### v5.1.1178 (2026-12-06)
- Opening bands: the 3rd line is drawn higher, close to the band drawn on the 1st line, so the two read as one band (1177 announced this but the change was missing from the build).

### v5.1.1177 (2026-12-06)
- Opening bands (diary, Cerebral Cortex, Hippocampus): the name moves from the 3rd line to the 2nd line, which is always hidden under the 1st. The 3rd line, which opens and closes the band, is now short, so its "⋯" no longer wraps onto a row of its own. Files in the older layout are changed on opening (only the name moves; nothing inside the bands is touched).

### v5.1.1176 (2026-12-06)
- Folded band heads: the place to click the blue ▲ moved a little to the left, under the ▲ itself.

### v5.1.1175 (2026-12-06)
- Band membranes (diary, Cerebral Cortex, Hippocampus) fold the same way every time. The 1st line of the opening band hides only its 2nd line. The 3rd line opens and closes everything down to the closing band. The ranges no longer change when a band opens or closes, so the ▲ on the closing band folds reliably instead of only jumping to the opening band.
- A band is no longer lost track of when ⊖ is added to or removed from its name.

### v5.1.1174 (2026-12-06)
- Folded cortex (🧠) and hippocampus bands: the ▲ button and the place to click it moved one character closer to ▼, like an ordinary folded membrane.

### v5.1.1173 (2026-12-06)
- (No visible change: the edit touched code no longer in use.)

### v5.1.1172 (2026-12-06)
- Tab bar letters reordered to spell "MeDock": M, e, D, o, c, k (also in the "…" overflow menu).

### v5.1.1171 (2026-12-06)
- Tab bar bookmark-red button: third version of the picture (the ribbon on a wide white card).

### v5.1.1170 (2026-12-06)
- Tab bar bookmark-red button scaled like the books again, so the white frame shows at both the top and the bottom.

### v5.1.1169 (2026-12-06)
- Tab bar bookmark-red button: second version of the picture (wider white frame).

### v5.1.1168 (2026-12-06)
- Tab bar bookmark-red button: new picture with a white frame around the ribbon, so it stands out on a dark tab bar.

### v5.1.1167 (2026-12-06)
- Tab bar bookmark-red button drawn 1.3× larger (the top of the ribbon runs off the top edge).

### v5.1.1166 (2026-12-06)
- Tab bar bookmark-red button scaled the same way as the books (no horizontal stretch).

### v5.1.1165 (2026-12-06)
- Tab bar diary buttons drawn larger: the books are cropped to fill the button, and the bookmark ribbon is drawn thicker.

### v5.1.1164 (2026-12-06)
- Tab bar: three diary buttons after mGATE — left red (diary start), bookmark red (last place in the diary), right red (diary end). Same destinations as the open-book button in Me Dock. New order: mGATE, left red, bookmark red, right red, Ⓣ, ♥, ↩, M, D, c, e, o, k, #️⃣✏️.

### v5.1.1163 (2026-12-06)
- Anywhere toolbar calendar buttons in the requested order. Top row: 📅 −W ⬅️☀️ −Y. Bottom row: 📅 −M ⬅️🌔 (−M under −W, ⬅️🌔 under ⬅️☀️).

### v5.1.1162 (2026-12-06)
- Anywhere toolbar calendar buttons laid out by distance, left to right (day, week, month, year). Top row: 📅 −W ⬅️🌔 ⬅️☀️. Bottom row: 📅, then −M under ⬅️🌔 and −Y under ⬅️☀️.

### v5.1.1161 (2026-12-06)
- Anywhere toolbar calendar buttons: Shift+click flips ⬅️🌔 ⬅️☀️ −W −M −Y to the future (🌖➡️ ☀️➡️ +W +M +Y) and back, like the diary button. A plain click jumps, then the buttons return to the past. A future −W/−M/−Y with no target is not offered.

### v5.1.1160 (2026-12-06)
- Fixed (1159): in a diary with the newest day at the top, the toolbar showed the future month/year buttons far to the right instead of the past ones, and −W −M −Y were missing. Only the two day buttons are swapped by diary order now.

### v5.1.1159 (2026-12-06)
- Anywhere toolbar: half the calendar buttons. Only the past ones stay (previous month ⬅️🌔, previous year ⬅️☀️, −W, −M, −Y). Both day buttons stay because they are used most. Top row: 📅 previous day, ⬅️🌔, −W, −M, −Y. Bottom row: 📅 next day, ⬅️☀️.

### v5.1.1158 (2026-12-05)
- Menu bar (V-helper, macOS): the hanging mGATE panel under the menu bar is hidden. The mGATE button on the menu bar itself does the same job. The panel's code is kept for possible future use.

### v5.1.1157 (2026-12-05)
- Anywhere toolbar diary button: Shift+click cycles the picture bookmark red → left page red → right page red. A plain click warps to the place the picture shows (last place / first line of the diary / just before the closing line), then the button returns to bookmark red.

### v5.1.1156 (2026-12-05)
- Fixed: warping to the last place (diary bookmark, 🧠, hippocampus) could drift one line down each time. A temporary toolbar dotted line added above the place shifted the remembered line count. The text of the remembered line (and the line above) is now kept too, and the landing is corrected within ±3 lines when it no longer matches.

### v5.1.1155 (2026-12-05)
- Me Dock open-diary button: after warping with the left (A) or right (Z) page, the landing place and about one screen around it are not remembered as the diary's last place, so the bookmark (M) still returns to where you were before. Moving beyond that area lifts the guard.

### v5.1.1154 (2026-12-05)
- Me Dock open-diary button: after the warp, focus moves to the editor so the text cursor is visible.

### v5.1.1153 (2026-12-05)
- Me Dock open-diary button: no A/M/Z letters. Hovering a third switches the picture instead: left page red (A), bookmark red (M), right page red (Z).

### v5.1.1152 (2026-12-05)
- Me Dock: an open-diary button next to TOP/E. Its left third (A) warps to the first line of the diary, the middle third (M, the bookmark) to where you were last in the diary, and the right third (Z) to just before the diary's closing line. A closed diary band is opened first.

### v5.1.1151 (2026-12-05)
- When the head of a folded membrane is shown raw (caret on it), its hidden name/badge line is shown faintly after the line: the badge FC line for ordinary membranes, and the name line with ⊖ for closed band membranes. The text and the fold are not changed.
- Reverted the 1150 attempt to show three lines when clicking a closed band head (the fold was not rebuilt on caret moves).

### v5.1.1150 (2026-12-05)
- Band membranes: a closed band writes ⊖ after the name on its opening band (3rd line); an open band writes ⊕ after the name on its closing band. Only one of the two carries a mark.
- Clicking the head of a closed band shows the three lines of the opening band (with the name and ⊖) and keeps the rest folded.

### v5.1.1149 (2026-12-05)
- Band membranes remember open/closed in the text: ⊕ (open) or ⊖ (closed) is written after the name on the closing band (e.g. `-.- // Hippocampus_... ⊖`). MeOS reads it to decide the state, so the bands keep their state across restarts. No FC badge line is added.

### v5.1.1148 (2026-12-05)
- Band membranes: the ▲ on the closing band folds the band even when the opening band is far off screen (the visible closing band now counts as proof that the band is open); the view then moves to the opening band.

### v5.1.1147 (2026-12-05)
- Band membranes: the ▲ on the closing band now really closes the band; it scrolls to the opening band first, so the fold is applied even when the opening band was off screen.

### v5.1.1146 (2026-12-05)
- Band membranes: the ▼▲ open/close buttons moved to the left end of the line, like ordinary membranes (▼ in the line colour, ▲ in its complement). ▼ opens downward (caret to the first line inside), ▲ opens upward (caret just above the closing band). The band picture moved to the right of the buttons.

### v5.1.1145 (2026-12-05)
- Band membranes (diary, cortex, hippocampus) now use the same ▼▲ buttons as ordinary membranes: a closed band shows ▼▲ (▼ opens in place, ▲ opens and jumps to just above the closing band); an open band shows ▼ on its opening band and ▲ on its closing band.

### v5.1.1144 (2026-12-05)
- Cortex and hippocampus bands: the closing band also gets the ▶/▼ open/close button.
- Closing a band with ▼ no longer turns its head line into the raw comment (the caret now moves above the band, not onto its head).
- Warping with the brain or seahorse button shows the Anywhere toolbar at the destination again (a stop line right under a band was mistaken for an existing toolbar).

### v5.1.1143 (2026-12-05)
- Diary band: when the band is closed, the centre picture switches to the closed book.
- Diary button: today's entry (where Ⓣ goes) no longer overwrites the remembered place, so the button returns to the day you were reading (yesterday, last year, ...).
- TOP goes to the very top of the file again; EOF lands just above the mMETA membrane (the brain and seahorse buttons now go to the cortex and the hippocampus).
- Closing the hippocampus or cortex band while the caret is inside it now hides its contents (e.g. the ⏰ database); the caret moves to the band head.

### v5.1.1142 (2026-12-05)
- Anywhere toolbar: the diary button now shows the open book (open any page to read).
- The ⛔ cover at the end of a protected line is narrower and centred, with an even gap on both sides.

### v5.1.1141 (2026-12-05)
- Diary band: the start line now has the ▼/▶ open/close button like the organ bands (open by default)
- Toolbar Anywhere: new wide diary button (above Ⓣ and ♥) — jumps to the last place you were in the diary, e.g. yesterday or last year (Ⓣ still goes to today)
- The ⛔ cover on a folded membrane is narrower

### v5.1.1140 (2026-12-05)
- Diary band: the head line of the diary (the folded 6-line rule) now shows a diary book — closed at the left end, wide open and enlarged in the middle, slightly open and small at the right end — the same layout as the Hippocampus and Cerebral Cortex bands

### v5.1.1139 (2026-12-05)
- mMETA: when a line sat between the metadata line and the mMETA end, MeOS added a second end line, leaving the old one unmatched (⚠️ in the gutter). It now sees the existing end a few lines below and only rewrites the metadata line

### v5.1.1138 (2026-12-05)
- Debug log: records broken-membrane warnings (kind, name, line and the matching open/close lines) and the fold state of the outer membranes and organ bands 3 seconds after startup (to find the cause of the ⚠️ at the mMETA end and the diary membrane showing ▼ instead of ▼▲)

### v5.1.1137 (2026-12-05)
- The 🧠 button on Toolbar Anywhere and the Cerebral Cortex mark on the Me Dock date button now use the new brain picture too

### v5.1.1136 (2026-12-05)
- Cerebral Cortex band: the head line now shows a new simple brain picture (soft salmon pink) — slightly large at the left end, enlarged in the middle and small at the right end, the same layout as the Hippocampus band

### v5.1.1135 (2026-12-05)
- Hippocampus band: the head line now also shows a large sideways seahorse face (mouth level, eye clearly visible) in the middle, and the whole original seahorse at the right end, so you can tell where you are even after scrolling sideways

### v5.1.1134 (2026-12-05)
- Hippocampus band: the seahorse mark at the head of the band is now a close-up of its face, so it stands out
- Me Dock date button: on the 1st and 3rd Thursday of the month, the guardian is the seahorse instead of the dragon 🐉

### v5.1.1133 (2026-12-05)
- Tables: strikethrough (`~~text~~` / `~~{text(color)}~~`) now shows inside table cells in normal mode (tables are drawn by the cell-wrap renderer, with or without merged cells). Line, text and background colors come from the FC comment below the table, the same as in a paragraph

### v5.1.1132 (2026-12-04)
- Debug log: records where the last place in the Hippocampus / Cerebral Cortex is stored and where the seahorse / 🧠 jumps (to track down the seahorse not returning to the last place)

### v5.1.1131 (2026-12-04)
- Me Dock date button: the seahorse lifts its head more and is drawn larger, its tail reaching the bottom edge

### v5.1.1130 (2026-12-04)
- Anywhere toolbar: 🧠 and the seahorse move left of ↩/📌 and #️⃣✏️, so they join the M D c Ⓣ / e o k ♥ warp group
- Me Dock date button: 🧠 is drawn as large as the button allows

### v5.1.1129 (2026-12-04)
- Me Dock date button: the seahorse is tilted so its head sits a little higher

### v5.1.1128 (2026-12-04)
- Me Dock date button: the seahorse is turned the other way (mouth pointing down)

### v5.1.1127 (2026-12-04)
- Anywhere toolbar: 🧠 sits to the right of ↩/📌 and the seahorse to the right of #️⃣✏️, one above the other
- Me Dock date button: inside the Hippocampus or Cerebral Cortex it shows only that mark (no day, weekday or guardian); the seahorse lies on its side, as large as the button allows

### v5.1.1126 (2026-12-04)
- Me Dock date chip: a seahorse (Hippocampus) or 🧠 (Cerebral Cortex) mark appears next to the guardian picture while the cursor is inside that band

### v5.1.1125 (2026-12-04)
- Anywhere toolbar: 🧠 also goes to where you last were in the Cerebral Cortex (it went to the top)
- Diary: the folded head of each organ band shows its mark at the left end — the seahorse for the Hippocampus, 🧠 for the Cerebral Cortex (display only; the text is not changed)

### v5.1.1124 (2026-12-04)
- Anywhere toolbar: two new buttons in files with organ bands — 🧠 goes to the top of the Cerebral Cortex, the seahorse goes to where you last were in the Hippocampus. A closed band is opened first
- Back / Forward history: a move within the same screen is no longer recorded as a new step (the current step is moved instead)

### v5.1.1123 (2026-12-04)
- Diary: the dark ground of the ▶ / ▼ button has the same space on both sides of the mark

### v5.1.1122 (2026-12-04)
- Diary: the ▶ / ▼ button over the ⋯ keeps a gap from the end of the line again, sitting right over the ⋯

### v5.1.1121 (2026-12-04)
- Diary: the dark ground of the ▶ / ▼ button over the ⋯ is half as wide — just the mark and the ⋯ under it

### v5.1.1120 (2026-12-04)
- Diary: the ▶ / ▼ button over the ⋯ moves a little to the right and its dark ground is only as wide as the ⋯ (it reached far to the right)

### v5.1.1119 (2026-12-04)
- Diary: the ▶ / ▼ button of an organ band now covers the ⋯ of VS Code at the end of the folded line (like the ⛔ on a folded membrane), so there is one button there instead of two

### v5.1.1118 (2026-12-04)
- Diary: the ▶ / ▼ button of an organ band sits at the very right end of the line (it was about 7 characters inside)

### v5.1.1117 (2026-12-04)
- Diary: Opt jump from outside also jumps over the diary bands (from the start band to the end band), stopping just outside first and on the far side next
- Diary: the organ band shows a single ▶ / ▼ at the right end (it was shown at both ends)

### v5.1.1116 (2026-12-04)
- Diary: the ▶ / ▼ button of an organ band is shown at the right end of the line too, like the stop sign of a stop line
- Diary: Opt jump that jumps over an organ band stops just outside its far side (the line after the end band going down, the line before the start band going up) instead of going on to the next double line — at the end of a file it did not move at all

### v5.1.1115 (2026-12-04)
- Diary: Opt jump from outside also jumps over an open organ band — it stops just outside first, then jumps over on the next press. Inside a band it still stops at the band's inner edges and at any double lines written inside, like an ordinary membrane

### v5.1.1114 (2026-12-04)
- Diary: the head of an organ band keeps its full length whether it is open or closed; the ▶ / ▼ button sits on the line with space on both sides
- Diary: Opt jump (Jump to ══) jumps over a closed organ band instead of opening it and landing inside; an open band still stops inside as before

### v5.1.1113 (2026-12-04)
- Diary: the organ band button is a plain ▶ / ▼ without a rounded box (the box made it look like a play button)
- Fixed: the ▶ / ▼ button also replaced one of the buttons of the toolbar on ordinary stop lines

### v5.1.1112 (2026-12-04)
- Diary: organ bands (Cerebral Cortex / Hippocampus) get an open/close button. The folded head of the start band is drawn short, like an OFF line, with ▶ (closed) / ▼ (open) where the table button sits. Closed folds everything from the start band to the end band into one row; open shows the data area with each band folded on its own. Bands start closed when a file is opened. The text of the file is not changed

### v5.1.1111 (2026-12-04)
- Diary: the name of an end band (diary and organ) moves to its 2nd line — like the start band, the name now sits on the innermost line that is hidden when the band is folded. Files in the older layouts are changed on opening

### v5.1.1110 (2026-12-04)
- Diary: the name of a start band (diary and organ) moves to its 3rd line, the inner dash-dot line, which is hidden when the band is folded — the folded head stays short and no longer wraps. End bands keep the name on their outer line. Files in the older layouts are changed on opening
- A dash-dot line can carry a `// name` after it, and a name never changes the kind of a line

### v5.1.1109 (2026-12-04)
- Diary: a diary or organ band that is open (for example with the cursor on it) draws each line on its own; the folded look (all lines drawn on the first one) is used only while the band is really folded

### v5.1.1108 (2026-12-04)
- Diary: the diary bands get a name and a timestamp like the organ bands — `// Diary_<timestamp>` on the outer double line of the start and end bands (added when the file is opened)
- Diary: organ bands changed to the new shape on opening are folded at once, even off screen (they stayed unfolded until you clicked)

### v5.1.1107 (2026-12-04)
- Diary: new shape for the organ bands — one wave line plus two dash-dot lines, with the dash-dot lines on the inside (Cerebral Cortex: double wave; Hippocampus: single wave). Folded, the two bands no longer look alike or cramped
- Diary: bands in the old shape (two wave lines plus one dash-dot line) are changed to the new shape when the file is opened
- Diary: the two dash-dot lines inside an organ band are not taken as a year border

### v5.1.1106 (2026-12-04)
- Diary: the Hippocampus and Cerebral Cortex bands added on opening a file are folded at once, even off screen (they stayed unfolded when you scrolled to them with the mouse wheel, because folding waits while the cursor is off screen)
- Diary: adding the bands no longer doubles the blank lines next to them

### v5.1.1105 (2026-12-03)
- MeTeX: inside a code block, function calls are no longer replaced by their results, and ↑/↓ are no longer drawn as superscript/subscript — the code block shows its text as it is

### v5.1.1104 (2026-12-03)
- Tables: a table inside a code block is shown as plain text — it is no longer drawn as a grid, and saving no longer reformats it (everything inside a code block is text)

### v5.1.1103 (2026-12-03)
- Tables: the ▦ line is removed even when it has scrolled off screen (it was looked for only on screen); clicking a long table again moves an off-screen ▦ line to the edge that is on screen

### v5.1.1102 (2026-12-03)
- Tables: the ▦ line goes only to an edge of the table that is on screen — a click goes to the nearer visible edge, an arrow key to the edge it came from (or the other one if that is off screen); with neither edge on screen no line is added (use ▦ in Me Dock)

### v5.1.1101 (2026-12-03)
- Tables: leaving a table upward with an arrow key now also removes the ▦ line at once (adding the line above the table shifted the cursor, and that move was missed)

### v5.1.1100 (2026-12-03)
- Tables: leaving a table with an arrow key removes the ▦ line at once and moves past it — one key press leaves the table (the cursor used to stop on the raw ▦ line)

### v5.1.1099 (2026-12-03)
- Tables: the ▦ line below a table goes after the table’s FC lines (it was put between the table and its FC lines, which changed how the table looked)
- Tables: while the cursor is in a table, the usual Toolbar Anywhere is not drawn — only the ▦ line

### v5.1.1098 (2026-12-03)
- Tables: pressing ▦ on the table button line keeps the cursor in the table (the click landed at the end of the line and was not taken as a press)

### v5.1.1097 (2026-12-03)
- Tables: when the cursor enters a table, a short OFF dotted line with only the table button (▦) appears above it (entered from above or by click) or below it (entered from below). It goes away when you leave the table

### v5.1.1096 (2026-12-03)
- Navigate Me: the line number box works like the Ln button of the toolbar — ↑ and ↓ move the caret to the start and the end of the number (1095 made them jump to the top and the end of the file by mistake)

### v5.1.1095 (2026-12-03)
- Navigate Me: in the line number box, ↑ goes to the top of the file and ↓ to the end (it moved one line before)

### v5.1.1094 (2026-12-03)
- Start-up: a diary file now opens at its top with a Toolbar Anywhere there, instead of moving to today’s diary (that move went back and forth several times). Press T on the toolbar to go to today

### v5.1.1093 (2026-12-03)
- Navigate Me: the line number box jumps when you press Enter, like the Ln button of the toolbar (it no longer jumps on every digit you type)

### v5.1.1092 (2026-12-03)
- Toolbar: fine placement in the middle — ↩ is centred over #✏️, the green ══ is centred under Ln, and ← sits closer to →

### v5.1.1091 (2026-12-03)
- Toolbar: a toolbar on a month or year border shows no ±W ±M ±Y buttons (a border is not inside a day)

### v5.1.1090 (2026-12-03)
- Toolbar: the year buttons count a year line (-.-) as a year border only when the days above and below are in different years. A year line between two days of the same year works as a month border
- Edit Me: making a diary day for a given date draws a year border (two -.- lines) between it and a neighbouring day of another year, when there is none

### v5.1.1089 (2026-12-03)
- Toolbar Anywhere: click a single stop line (not its buttons) and, if no toolbar is in sight (in this diary day, or on the screen outside a diary), a toolbar appears on that line. If two temporary toolbars are left, clicking a line of the one you want keeps it and the others go

### v5.1.1088 (2026-12-03)
- Toolbar Anywhere: when Edit Me makes a diary day for a given date and moves you there, a toolbar now appears in that day (so T takes you back to today)

### v5.1.1087 (2026-12-03)
- Toolbar: the version button has no thick dark edge any more (it covered the highlight below)
- Toolbar: the | in the month and year labels is coloured (red for months, blue for years)
- Toolbar: the month and year labels also find the day above the border when that day is long (over 400 lines)

### v5.1.1086 (2026-12-03)
- Toolbar: the month and year buttons now name both sides of the border they jump to: 10|11, 12|01 for months and 2026|27 for years (before, only the month below the border, which read oddly)

### v5.1.1085 (2026-12-03)
- Toolbar: +Y no longer covers the left edge of the STOP sign at the right end of the stop line (narrower gap and a thinner edge around +W +M +Y)

### v5.1.1084 (2026-12-03)
- Toolbar: the letter buttons (M D c T / e o k ♥) sit closer together, and the room is given to +W +M +Y (and −W −M −Y) so they no longer cover each other

### v5.1.1083 (2026-12-03)
- Toolbar: the 14th button of the first row (+Y) now shows on a normal stop line too. It was dropped because the button sat exactly at the end of the 20-character line (the dotted temporary line is 22 characters, so it showed there)

### v5.1.1082 (2026-12-03)
- Toolbar Anywhere in a diary: one toolbar inside the day you are in. When you land in a day, a toolbar in the day above or below no longer counts, and the toolbar is placed on a stop line of this day (or two dotted lines inside this day). When two temporary toolbars are on screen, the one in your day is kept. So the previous/next-day 📅 buttons are always at hand in the day itself.

### v5.1.1081 (2026-12-03)
- Table button ▦ in Me Dock: the focus goes straight back to the editor after the table is formatted, so the text cursor stays visible (it disappeared while Me Dock kept the focus). The view does not jump.

### v5.1.1080 (2026-12-03)
- Table button ▦: the first press and later presses now look the same. The cursor's table stays as source text after ▦ until you move the cursor yourself (click or key) or change the wrap width. Before, a quick focus bounce in Me Dock right after the first press let the wrapped look show while the cursor was still inside the table.

### v5.1.1079 (2026-12-03)
- Table button ▦: the table under the cursor no longer flashes the wrapped look for half a second before showing its source again. Until the focus returns to the editor, the cursor's table stays as source text, so the table changes once and stops. (Moving the wrap-width slider in Me Dock still previews the wrapped look.)

### v5.1.1078 (2026-12-03)
- Fix: a table packed with ▦ (cells wrapping inside) fell apart again after Cmd+S. With automatic table calculation on, saving re-formatted every table the ordinary way and removed the spaces that make the cells wrap. Packed tables (separator row `|-|-|`) now go through the same packing as ▦ when saved.

### v5.1.1077 (2026-12-02)
- Toolbar Anywhere no longer appears inside a table. When you land inside a table with no stop line nearby, its two dotted lines go above the table instead of between its rows (which split the table in two and undid the padding of a wrapped table).

### v5.1.1076 (2026-12-02)
- Diagnostics: when a wrapped table cannot be drawn because a row has too few source rows, the debug log now names each row with its source rows and needed rows.

### v5.1.1075 (2026-12-02)
- README: the four doors are Toolbar Anywhere, Me Dock, the tab bar and mGATE (the menu bar was listed by mistake instead of the tab bar).

### v5.1.1074 (2026-12-02)
- Store release of v5.1 (replaces 1073, which was not published). README: a new picture for Toolbar Anywhere — two stop lines that become a toolbar, the three writing modes, and the same buttons in Me Dock, mGATE and the menu bar.

### v5.1.1073 (2026-12-02)
- Store release of v5.1. README: new paragraphs on Toolbar Anywhere, the four places the buttons open from, the three writing modes (#️⃣✏️ / 👁️✏️ / 🩻✏️), diary bands and the shelf, and the organ bands (cerebral cortex / hippocampus).
- After this update, the writing-mode button walks through all three modes again until you first meet 🩻✏️, then for 24 hours.

### v5.1.1072 (2026-12-02)
- mGATE: the writing-mode button is back to its v5.1.1070 size. It now has its own box with the same height as the MW-GATE logo, so its top lines up with the top of the logo, the border is no longer clipped, and it stays clear of the version label.

### v5.1.1071 (2026-12-02)
- mGATE: the writing-mode button is now the same size as the one on the anywhere toolbar (it was a size larger and covered the version label). Its bottom lines up with the letter tiles.

### v5.1.1070 (2026-12-02)
- mGATE: the writing-mode button and the 📌/↩ button now form their own group, separate from the M–♥ tiles. The writing-mode button is drawn like the one on the anywhere toolbar and in Me Dock — wider and taller than the letter tiles, with ✏️ in the same place for every mode. All tile positions now come from one layout function, so a wider button no longer throws off clicks, tips or the version label.

### v5.1.1069 (2026-12-02)
- Me Dock: the writing-mode button now has the same shape and proportions as the one on the anywhere toolbar — a wider, taller button (about 1.3x the letter tiles) with the hand picture filling its height and ✏️ in the same place for every mode.
- Anywhere toolbar: the ✏️ next to the hand moved left by a hair to line up exactly with the other modes.

### v5.1.1068 (2026-12-02)
- Hand X-ray picture: thinner outline and more blue, so it reads better when small.
- The ✏️ next to the hand now sits exactly where it sits next to 👁️ and #️⃣ — on the anywhere toolbar and in mGATE (the hand may tuck slightly under it).

### v5.1.1067 (2026-12-02)
- Anywhere toolbar: the hand X-ray picture on the writing-mode button is larger (fills the button's height).
- mGATE: ✏️ now sits right against the 🩻, the same way it touches 👁️ and #️⃣ (the two are drawn separately instead of relying on letter spacing).

### v5.1.1066 (2026-12-02)
- The hand X-ray picture is now blue with a thick black outline — the beige version faded into the white toolbar button.
- mGATE: the ✏️ of the X-ray writing button is larger too, tucked right up against the 🩻.

### v5.1.1065 (2026-12-02)
- The timer database (⏰) now lives in the hippocampus: at the top of the hippocampus band, right under its start lines. A database outside the hippocampus is moved there once when the file is opened (one undoable edit). Inside the hippocampus it is left where you put it. Files without a hippocampus band keep it just before mMETA, as before.
- mGATE: the 🩻 of the X-ray writing button is drawn larger (and ✏️ a little smaller), so the chest X-ray is readable at menu-bar size.

### v5.1.1064 (2026-12-02)
- The hand X-ray picture is redrawn by hand: wider gaps between the bones, so each bone stays separate even at toolbar size. The real joint gaps are too thin to survive shrinking, so the picture exaggerates them on purpose.

### v5.1.1063 (2026-12-02)
- New hand X-ray picture for the X-ray writing mode: separate bone-colored bones with a brown outline, no dark plate — crisper when small, and visible on dark backgrounds, light backgrounds and the white toolbar button alike.

### v5.1.1062 (2026-12-02)
- X-ray writing mode now shows a hand X-ray picture instead of the 🩻 glyph (which renders as a chest X-ray on macOS and is hard to read when small) on the stop-line marker, the anywhere-toolbar button and the Me Dock button. mGATE and the tab-bar button keep the 🩻 glyph.

### v5.1.1061 (2026-12-02)
- Organ bands now carry a title with a timestamp, like membranes: `// Hippocampus_TS` / `// CerebralCortex_TS` on the outer wave line of both the start band and the end band — searchable, and only titled lines count as a band (untitled sample lines in your text no longer misfire).
- Like the diary band, each organ band folds its three lines into one row: two waves (single for the hippocampus, double for the cortex) plus a dash-dot line. Clicking it opens all three lines as Raw; Opt jumps treat it as one wall.
- Files with a diary band (start and end) get the two organ bands automatically, once: the cerebral cortex right after the diary, the hippocampus just before mMETA (or at the end of the file). TOP / EOF now look only for titled bands.

### v5.1.1060 (2026-12-02)
- The TOP button now lands at the top of the cerebral cortex band (`≈≈≈ ≈≈≈ -.-`). The diary has its own ways in (Ⓣ, Opt jumps); in a file without a diary, the cortex is the top of the file anyway. Files without a cortex band keep jumping to line 1.

### v5.1.1059 (2026-12-02)
- The EOF button now lands in the hippocampus band (`〜〜〜 〜〜〜 -.-` … `-.- 〜〜〜 〜〜〜`, placed just before mMETA), at the last place you were inside it — recent things are the easiest to recall. With no memory yet, it lands at the top of the band (the ⏰ database). The place is kept as an offset from the band start, so it survives the diary growing above. Files without a hippocampus band keep the old EOF behavior.

### v5.1.1058 (2026-12-02)
- Organ bands are not toolbars. Two same wave lines with a dash-dot line (start `〜〜〜 〜〜〜 -.-` / end `-.- 〜〜〜 〜〜〜`, and the same with `≈≈≈`) were read as permanent toolbars, so the "keep only one toolbar" tidy-up could not remove them. They are now left alone, like the diary band.

### v5.1.1057 (2026-12-02)
- Toolbar Anywhere: when two or more temporary toolbars (second line dotted, `<!-- Mew!UFC ... ⚪ -->`) are on screen, only the one nearest the caret stays; the dotted lines of the others are removed after the caret settles (both lines when both are dotted). Permanent toolbars (second line not dotted) are never touched, nor is the toolbar pinned at the top by Sticky Scroll.

### v5.1.1056 (2026-12-02)
- The 24 hours of the three-mode cycle now start when you first switch to 🩻✏️ (after install or after a store update), not at the first press. Until then the switch keeps cycling through all three, so everyone meets 🩻✏️ once.

### v5.1.1055 (2026-12-02)
- The three-mode cycle (#️⃣✏️ → 👁️✏️ → 🩻✏️) comes back for 24 hours after each store release, counted from the first press of the switch after updating. Between releases it stays #️⃣✏️ ⇄ 👁️✏️ (Opt+click for 🩻✏️).

### v5.1.1054 (2026-12-02)
- mGATE: the writing-mode button now comes right after ♥, and 📌 / ↩ (file switch) moves to the right end, in the same order as Me Dock.

### v5.1.1053 (2026-12-02)
- Me Dock: the writing-mode button (#️⃣✏️ / 👁️✏️ / 🩻✏️) now sits right of ♥ in the title row. Click cycles the same way as the tab-bar button (three modes on the first day, then two); Opt+click goes to 🩻✏️ (from 🩻✏️, back to 👁️✏️). Its tip tells what the next click and Opt+click do.

### v5.1.1052 (2026-12-02)
- A third writing mode: **🩻✏️ X-ray**. The marks stay hidden as in 👁️✏️, but the caret counts each hidden character one by one, as before v5.1.1051, so you can feel that MeOS decorates the text as written and never converts it.
- For the first 24 hours after you first press the switch, it cycles #️⃣✏️ → 👁️✏️ → 🩻✏️. After that it toggles #️⃣✏️ ⇄ 👁️✏️, and Opt+click (the tab-bar button or mGATE) goes to 🩻✏️ (and from 🩻✏️ back to 👁️✏️). Holding Opt shows 🩻✏️ on the tab-bar button; the mGATE tip says so too.

### v5.1.1051 (2026-12-02)
- Hidden marks are skipped like plain text. On a line that shows the look as you see it (👁️ WYSIWYW, or a 👻 line), ← / → (and Shift+← / → for selecting) jump over hidden marks such as `***`, `==`, `~~`, `##`, backticks, link parts and FC comments in one press: in `ab|***cd***`, → lands at `abc|d`, just as in `ab|cd`. Backspace / Delete also skip them and remove the next visible character, leaving the marks intact. On a Raw line (#️⃣) nothing changes: one character per press.

### v5.1.1050 (2026-12-01)
- Edit Me Day box: shows `YYYYMMDD` instead of `none`, and takes dates without separators, like the timestamps (`20301201`). One-digit month/day is also fine (`202615`) when it reads only one way; `2026125` (12/5 or 1/25) is refused.

### v5.1.1049 (2026-12-01)
- Edit Me: new **Day** box beside ↻ / Reset / Create (empty = none, as before). Type a date such as `2030.12.01` or `1964.10.10` and press Create: the day membrane is made at its place in the diary (by date order inside the diary bands), and the caret lands inside it, ready to write. Use it to copy old paper diaries in, or to write plans ahead.
- A day in the future gets a ⏰ at 09:00 of that day.
- When a planned day arrives, Ⓣ makes today's diary right beside the plan (the plan is a day membrane written before its date); Ⓣ then goes to the diary, not the plan.

### v5.1.1048 (2026-12-01)
- Shelf: when a column of the month/year or ±W/M/Y chips is empty on both rows, the visible chips move left to close the gap (a sparse diary no longer shows a lone chip far to the right).

### v5.1.1047 (2026-12-01)
- Shelf: ±W/M/Y chips that have nowhere to go are hidden instead of showing —. On today's shelf this frees the right end, so the stop line's right button shows again.

### v5.1.1046 (2026-12-01)
- A file with diary bands (=== === -.-) now counts as a diary, with no #Diary tag needed. Me Dock shows the Ⓣ and date buttons, and Date Warp to today can create the new day. #Diary still works for older files without bands.

### v5.1.1045 (2026-12-01)
- Shelf: reverted 1044. Tips are display-only again, and the hand pointer shows only on the chips themselves. Clicks on tips did not reliably reach the chip: the upper tips never worked.

### v5.1.1044 (2026-12-01)
- Shelf: the date tips above or below the month/year and ±W/M/Y chips can now be clicked too. They act like the chip itself, so a click that lands on a tip no longer falls through to the line end.

### v5.1.1043 (2026-12-01)
- Shelf Ln chip: the number is now vertically centered (it sat slightly high). The editing box now has the same size as the normal chip.

### v5.1.1042 (2026-12-01)
- Shelf Ln edit: digits and box now match the normal Ln chip (0.75em text), instead of drawing smaller while editing.

### v5.1.1041 (2026-12-01)
- Shelf Ln edit: the selection is now red with white digits, much easier to see than the old dark blue.

### v5.1.1040 (2026-12-01)
- Shelf Ln edit: clicking selects the whole number. Shift+←/→, Shift+Home/End, Shift+↑/↓ and Cmd+A select; typing or Backspace replaces the selection. The chip is drawn as a picture while editing, so the selection shows.
- The edit no longer resets after 20 seconds, or when you click back into the window from another app.

### v5.1.1039 (2026-12-01)
- Shelf Ln edit now uses the one-shot timer box keys. ↑ goes to the head and ↓ to the end, like Home/End.

### v5.1.1038 (2026-12-01)
- Shelf Ln edit fix: the field now starts with the current line number and its own cursor. ←/→, Home/End, Backspace and Delete edit inside the chip. The arrow keys no longer move the caret in the text.

### v5.1.1037 (2026-12-01)
- Shelf Ln chip is now editable in place. Click it and type digits to replace the number: Backspace deletes, Enter jumps, Esc cancels. Clicking elsewhere or waiting 20 seconds also cancels. This replaces focusing the Me Dock Line field or the small input box.

### v5.1.1036 (2026-12-01)
- Me Dock date button: the day list now opens on the month of the diary day the caret is in, the same day the button shows. Before, it opened on today's month unless a date was typed.

### v5.1.1035 (2026-12-01)
- Shelf day jumps: the remembered last place no longer drifts when a shelf adds a line inside that day. The line's text is remembered too, and the jump goes to the nearest line in that day with the same text.

### v5.1.1034 (2026-12-01)
- Shelf: new narrow chips −W/+W, −M/+M, −Y/+Y jump to the same day one week, one month or one year away. From a month's last day they land on the target month's last day (31→30, 11/30→12/31, 2/29↔2/28). If that day is missing, they go to the nearest day within 3 days in the travel direction, or stay put (tip shows —). Tips show the landing date.
- Shelf rows now start at column 7, so a row can hold 14 buttons.

### v5.1.1033 (2026-12-01)
- Shelf 📅 day buttons: returning to a day now lands on the exact column where the caret was, not just the line start.

### v5.1.1032 (2026-12-01)
- Fixed: the previous/next-day buttons did not move the cursor.
- Day buttons open a folded day entry before entering it, and return to the line you were last on in that day.
- Day and month/year buttons work from the toolbar's own position, so each toolbar shows (and goes to) the days around it, wherever the cursor is.

### v5.1.1031 (2026-12-01)
- Previous/next-day buttons are correct between days (e.g. just below a month boundary): the day below is previous, the day above is next.
- A day jump that would land on a toolbar's stop lines lands on the line right after them.

### v5.1.1030 (2026-12-01)
- The toolbar reads the diary's order from its day entries. In a newest-first diary, next day / month / year sit on the top row and previous on the bottom row; buttons and commands move in the matching direction.

### v5.1.1029 (2026-12-01)
- Anywhere toolbar: previous day / month / year are on the top row and next day / month / year on the bottom row, in aligned columns. The version badge stretches so both rows line up.
- Fixed: the next-month button was missing on short stop lines (e.g. right after a month jump).

### v5.1.1028 (2026-12-01)
- Previous/next-day buttons: just the calendar, no arrows (narrower toolbar).
- Month/year labels line up with the left edge of their buttons.

### v5.1.1027 (2026-12-01)
- Anywhere toolbar: new previous-day / next-day buttons inside the diary. Each shows a small calendar with the target date, drawn on the fly (left arrow = previous day, right arrow = next day).
- Month/year labels use a narrow font and stay within the button's width.

### v5.1.1026 (2026-12-01)
- Opt+↑/↓ treats each diary band as one wall and stops just outside it (it used to skip the closing band and land inside the opening one).
- The closing band folds right away after a jump lands next to it.
- Month/year buttons always show where they lead: the month buttons show the target month (e.g. 2026.12), the year buttons the target year (e.g. 2026). When there is no further year, the year buttons go to the first and last day of that year.

### v5.1.1025 (2026-12-01)
- Diary bands are found even when more stop lines follow them, so the closing band folds and the month/year buttons stay inside the diary.
- Month/year buttons follow a newest-first diary: ⬅️ (previous) goes down to older entries, ➡️ (next) goes up to newer ones.
- Month/year jumps also stop at the diary's opening and closing bands.
- With the caret on any line of a band, all three lines show as raw text, so you can edit or delete one of them.

### v5.1.1024 (2026-11-30)
- Diary bands are now recognised from the text itself: two `===` lines followed by one `-.-` line open the diary, and one `-.-` line followed by two `===` lines close it. Each band folds into five lines.

### v5.1.1023 (2026-11-30)
- Diary opening/closing bands: the dash-dot side is a single line, so each band shows five lines.

### v5.1.1022 (2026-11-30)
- Month/year buttons appear only in files that have the six-line diary bands.

### v5.1.1021 (2026-11-30)
- Sound button: uses the same pale green as the selected row in the sound menu.

### v5.1.1020 (2026-11-30)
- Six-line diary band: the opening band draws its bottom pair as dash-dot lines, the closing band its top pair, so you can tell where the diary starts and ends.
- Month/year buttons appear only inside the diary (between the opening and closing bands). Files without bands behave as before.
- Sound button: cream ground with dark text, easier to read.

### v5.1.1019 (2026-11-30)
- Diary month/year buttons: dark brown ground instead of magenta.

### v5.1.1018 (2026-11-30)
- Diary month/year buttons: the moon and sun sit a little lower, centred in the button.

### v5.1.1017 (2026-11-30)
- Diary month/year buttons: borderless, on a magenta ground like the version badge style.

### v5.1.1016 (2026-11-30)
- Anywhere toolbar: the shelf starts a little further right again, so the stop line's density button is no longer hidden behind it.
- Diary month/year buttons now read left-to-right: ⬅️🌔 previous month, 🌖➡️ next month, ⬅️☀️ previous year, ☀️➡️ next year.
- The version badge and the year buttons no longer overlap.

### v5.1.1015 (2026-11-30)
- Fixed: Toolbar Anywhere buttons disappeared in v5.1.1014 (a broken line in the shelf painter).

### v5.1.1014 (2026-11-30)
- 月↑ / 年↑ now move up: they had been finding the boundary just above the landing line again.
- Toolbar Anywhere starts further left (4 columns instead of 22), so the month/year buttons fit.
- The six-line band is drawn as three tight pairs so all six lines show (the outer pair was being clipped).
- Clicking the six-line band opens all three double lines at once. Opt+↑/↓ stops only at the first of the three, even when they are open.

### v5.1.1013 (2026-11-30)
- Exactly three double lines in a row (the whole-diary wall) now fold into one: the first line is drawn as a six-line band and the other two fold under it. Moving the cursor onto the folded lines (or Raw mode) opens them. No shelf appears there.

### v5.1.1012 (2026-11-30)
- Diary boundaries with stop lines: two dash-dot lines (`-.-`) in a row mark a year, two two-dot lines (`-..-`) mark a month (a year boundary also counts as a month boundary). A single dash-dot or two-dot line stays free for any use. Days stay on two double lines (Opt+↑/↓ as before).
- Toolbar Anywhere: in a file that has year or month boundaries, the shelf gains 月↑ 月↓ (first row) and 年↑ 年↓ (second row). The shelf travels with the jump.
- New commands without default keys: Diary: Previous/Next month boundary, Diary: Previous/Next year boundary.

### v5.1.1011 (2026-11-30)
- After a warp, if the cursor has landed but the view stopped scrolling partway (seen right after a restart in very large files), the view is scrolled to the landing again.

### v5.1.1010 (2026-11-30)
- Toolbar Anywhere also follows warps started from Me Dock (the M e D o c k tiles, ♥, and the 📌/↩ file jump).
- Toolbar Anywhere: right after switching files, the shelf no longer reads the previous file's visible range (which drew two dotted lines under an existing stop line); it searches around the landing instead.

### v5.1.1009 (2026-11-30)
- Toolbar Anywhere: the bottom edges of the first-row buttons (📌/↩, the line number) are no longer cut off by the second row.
- Toolbar Anywhere: after ↩/📌 opens another file, the shelf waits until the cursor settles; if the landing is inside a code block, the dotted lines go just above the block instead of being skipped.

### v5.1.1008 (2026-11-30)
- Toolbar Anywhere: after a restart (for example after an update), landing on today's diary or the last line also draws the shelf at the nearest stop line.

### v5.1.1007 (2026-11-30)
- Toolbar Anywhere: landing on the line just below a stop line no longer draws two new dotted lines. The stop line was skipped while it was briefly shown as raw text; it is now chosen regardless.

### v5.1.1006 (2026-11-30)
- Toolbar Anywhere follows every mGATE warp, not only warps from the shelf: the tab-bar buttons and the menu-bar mGATE also tidy the temporary dotted shelf and draw a new one near the landing.

### v5.1.1005 (2026-11-30)
- Toolbar Anywhere: after a jump, the shelf now goes to the stop line nearest the landing, even when another shelf is visible elsewhere on screen.
- Toolbar Anywhere: the version badge shows a text cursor instead of a pointing hand (it is not a button).

### v5.1.1004 (2026-11-30)
- README: the hint under stop lines now trails off.

### v5.1.1003 (2026-11-30)
- README: a one-line hint under stop lines.

### v5.1.1002 (2026-11-30)
- Fixed: after E (end of file), ← on the toolbar only stepped one line up and down. When the toolbar added its dotted line, the cursor moved down a line and that move went into the history. The toolbar's own edits no longer add anything to the history.

### v5.1.1001 (2026-11-30)
- Fixed: ← on the toolbar (and ← in Navigate Me!) could take several presses to go back after E. Each press on a toolbar button briefly put the cursor on the toolbar line and back, and both places went into the line history. Pressing a toolbar button no longer adds anything to the history.

### v5.1.1000 (2026-11-30)
- Toolbar Anywhere: after E (end of file) in Navigate Me!, the toolbar near where you land is now drawn at once. It was there, but was not drawn while Me Dock had the focus.
- Toolbar Anywhere: ← after TOP now takes you back. When the toolbar adds or removes its dotted lines, the line numbers in the history move with them.
- Toolbar Anywhere: ← and → wait for the jump to finish in a long file before moving the toolbar.

### v5.1.999 (2026-11-30)
- Toolbar Anywhere: the version reads v5.1.999, with 5 and 1 in red as on the menu bar.
- The top row now ends Ln ← →, so ← and → sit side by side for going back and forth.
- TOP and E (end of file) in Navigate Me! now bring the toolbar along: it appears near where you land, so ← → are at hand to come back.
- Fixed: pressing a toolbar button inside a ⏰ database could start the timer on the line where the cursor was.

### v5.1.998 (2026-11-30)
- Toolbar Anywhere: the Ln button now shows the current line number. Its width is fixed for six digits, so the → beside it does not move as the number grows.

### v5.1.997 (2026-11-30)
- Toolbar Anywhere: ← and → are round orange buttons, like the ones in Navigate Me!.
- Ln now puts the cursor in the Line box of Navigate Me!, with the number selected. Type a number and press Enter: the jump is made, the toolbar moves with you, and you are back in the text. Without Me Dock, Ln still opens a small box.
- The Opt+↑/↓ switch shows a grey Opt↑↓ when it is off (green ══ when on), as Navigate Me! does.
- The version sits on a small grey tile and no longer overlaps the button beside it.

### v5.1.996 (2026-11-30)
- Toolbar Anywhere: ← → and Ln now travel the way the gate buttons do. Where you land, the toolbar appears on the nearest stop line (or two faint dotted lines are drawn), unless one is already in view. The dotted lines you left are removed after the jump, so the line you asked for is not shifted.

### v5.1.995 (2026-11-30)
- Toolbar Anywhere: four more buttons, so you need not look up at Me Dock.
  - Top row, on the right: ← Ln →. ← and → go back and forward through the same line history as Navigate Me!. Ln opens a small box with the current line number; type a number and press Enter to jump there (the jump joins the history).
  - Bottom row, on the right: ══ switches Opt+↑/↓ between Jump to ══ (green) and moving lines, in step with the button in Navigate Me!. Beside it, the MeOS version is shown.

### v5.1.994 (2026-11-30)
- Jump to ══ is now the default: in Markdown, Opt+↓/↑ jumps between double stop lines from the start. If you switched it off before, it stays off.
- The Opt+↑/↓ switch moved from Format Me to Navigate Me!, next to the other jumps.
- U-turn is gone. Since Opt+↑/↓ walks only the double lines, the way back is simply the other arrow.

### v5.1.993 (2026-11-29)
- Toolbar Anywhere: dotted lines mean temporary. When you jump away, only dotted lines are removed (both if both are dotted, the second if only it is dotted). A toolbar made of two non-dotted lines (for example two double lines) stays as a permanent toolbar.

### v5.1.992 (2026-11-29)
- Toolbar Anywhere: larger #️⃣✏️ / 👁️✏️ on the same tile.

### v5.1.991 (2026-11-29)
- Fix: the 👁️✏️ / #️⃣✏️ tile on Toolbar Anywhere covered the e button (its position was measured in its own smaller font).

### v5.1.990 (2026-11-29)
- Toolbar Anywhere: 👁️✏️ / #️⃣✏️ now sits on a white rounded tile with a gray edge, like the mGATE under the menu bar.

### v5.1.989 (2026-11-29)
- Toolbar Anywhere rows are now M D c Ⓣ ↩/📌 / e o k ♥ 👁️✏️ (table): both rows have the same count, and reading down the columns follows the mGATE order.

### v5.1.988 (2026-11-29)
- Toolbar Anywhere no longer has the mGATE logo (no Me Dock toggle or quit right next to your work). ↩/📌 moves to the first row, right of ♥: M D c Ⓣ ♥ ↩ / e o k 👁️✏️ (table).

### v5.1.987 (2026-11-29)
- Toolbar Anywhere: Opt+click now does the same alternative action as Opt+click on the tab bar buttons (the logo quits the editor), instead of adding a second cursor that opened the pause line as raw text.

### v5.1.986 (2026-11-29)
- Toolbar Anywhere shows a green table button at the end of its second row while the cursor is in a table. Click it to align that table (same as the green table button in Me Dock).

### v5.1.985 (2026-11-29)
- Toolbar Anywhere lines are now faint dotted (... ⚪). When you jump away, the second line is always removed, and if both lines are faint dotted, both are removed. At the landing spot it adds a faint dotted second line to the nearest pause line, or draws two faint dotted lines above the cursor line when there is none. Draw your own two lines as faint dotted and they leave no trace when you leave.

### v5.1.984 (2026-11-29)
- Fix: Toolbar Anywhere re-added its second line at the old place in large files, because it looked for the landing spot before the jump had finished. It now waits until the view has really moved.

### v5.1.983 (2026-11-29)
- Toolbar Anywhere follows you: pressing a button that jumps (M D c Ⓣ e o k ♥ ↩📌) first removes the toolbar's second line, then adds a faint second line (--- ⚪) to the pause line nearest the landing spot, so the toolbar reappears there and leaves nothing behind.
- While a Toolbar Anywhere is on screen, the 👁️✏️ / #️⃣✏️ mark on the nearest pause line is not shown (the toolbar already has it).

### v5.1.982 (2026-11-29)
- Prototype "Toolbar Anywhere": two pause lines in a row become a toolbar with all mGATE buttons in two rows (logo M D c Ⓣ ♥ / ↩📌 e o k 👁️✏️), fitting a wrap width of 50. Same pictures, dots and actions as the tab bar buttons. Delete the lines when done.

### v5.1.981 (2026-11-29)
- The "…" menu keeps the 🛟 Show in Menu Bar and Hide mGATE rows when the tab bar buttons are hidden, so "Show MDcⓉ♥↩ in Tab Bar" only flips its box instead of moving.

### v5.1.980 (2026-11-29)
- Fix: the menu bar menu could stay open but invisible after clicking the logo (Shift/Cmd/plain), holding the keyboard so the editor took no keys. The helper now checks that a cancelled menu really closes, closes it again if not, and restarts itself as a last resort.

### v5.1.979 (2026-11-29)

- The "…" menu's Hide/Show MDcⓉ♥↩ is now one checkbox: "☑︎ Show MDcⓉ♥↩ in Tab Bar" while the buttons are shown, "□ …" while hidden. It sits just above the 🛟 checkbox.

### v5.1.978 (2026-11-29)

- mGATE: after an update, the version label blinks right away again (it waited until the pointer came near mGATE).

### v5.1.977 (2026-11-29)

- The mGATE checkbox no longer polls every 1.5 s; it updates only when mGATE is actually shown or hidden (file-change event).

### v5.1.976 (2026-11-29)

- The "…" menu's mGATE switch is now a checkbox too: "□ Hide mGATE (Shift click mGATE)" while mGATE is shown, "☑︎ Hide mGATE (long-press Shift)" while you have hidden it.

### v5.1.975 (2026-11-29)

- The 🛟 checkbox in the "…" menu now uses plain text marks of the same size, ☑︎ / □, which take the menu's text color like the built-in ✓.

### v5.1.974 (2026-11-29)

- The 🛟 items in the "…" menu are now one checkbox: "☑️ 🛟 Show in Menu Bar ⭐️⭐️⭐️" while on, "◻️ …" while off. Clicking it switches the menu bar helper.

### v5.1.973 (2026-11-29)

- The 🛟 items in the "…" menu now carry the same on/off dot as Me Dock: 🟠 while the menu bar helper is on (Hide), ⚪ while it is off (Show).

### v5.1.972 (2026-11-29)

- Tab toolbar "…" menu (macOS, while mGATE is on): "mGATE on/off (Shift click mGATE)" shows or hides the mGATE window, and "🛟 Hide in Menu Bar" turns the menu bar helper off.

### v5.1.971 (2026-11-29)

- The "…" menu item is now "🛟 Show in Menu Bar ⭐️⭐️⭐️" (three stars instead of the long "(recommended)").

### v5.1.970 (2026-11-29)

- Tab toolbar "…" menu (macOS only): new item "🛟 Show in Menu Bar (recommended)" turns on mGATE under the menu bar. It disappears once mGATE is on.

### v5.1.969 (2026-11-28)

- mGATE: the 👁️✏️ / #️⃣✏️ tile now shows a tip — the current writing view (WYSIWYW or Raw) and what a click switches to.

### v5.1.968 (2026-11-28)

- mGATE: the version label now right-aligns under the 👁️✏️ tile at the right end (it sat under ↩).

### v5.1.967 (2026-11-28)
- The ⇨ in the gutter that marks the current line is white on dark themes, matching the white text cursor. Light themes keep the orange arrow.

### v5.1.966 (2026-11-28)
- The text cursor width goes back to VS Code's default (2px). The white cursor on dark themes stays.

### v5.1.965 (2026-11-28)
- Dark themes get a white text cursor by default, and the cursor is 3px wide, so it stays visible on colored highlights. Your own settings still win.

### v5.1.964 (2026-11-28)
- In 👁️✏️ (WYSIWYW) mode, entering a heading or highlight no longer turns its decorated text orange, so it stays readable. The orange still marks the matching FC line.

### v5.1.963 (2026-11-28)
- macOS: the top of the 👁️✏️ / #️⃣✏️ tile rim in mGATE is no longer clipped.
- "Hide MDcⓉ♥↩" now sits in the same block as the overflowed MeOS buttons, with no separator above it.

### v5.1.962 (2026-11-28)
- The trial shelf buttons (🅰️ 🅱️) are gone from the tab bar's "…" menu.
- The hide/show item is now "Hide MDcⓉ♥↩" / "Show MDcⓉ♥↩", placed right below the overflowed MeOS buttons.
- macOS: the gray rim of the 👁️✏️ / #️⃣✏️ tile in mGATE is no longer clipped.

### v5.1.961 (2026-11-28)
- The title-bar pieces show the same dots as mGATE: a red dot under the last piece (its size follows the level) and a white dot under pieces that have marks. ♥ is filled when the file has its mark.
- The tab bar's "…" menu can hide or show the MeOS buttons (setting `laiMembrane.tabGate`).
- macOS: the 👁️✏️ / #️⃣✏️ tile in mGATE gets a gray rim like ↩/📌.

### v5.1.960 (2026-11-28)
- Title bar order: logo, M, D, c, Ⓣ, ♥, ↩/📌. The e, o and k pieces and 👁️✏️ / #️⃣✏️ move into the "…" menu (VS Code shows at most seven extension buttons there).
- macOS: the 👁️✏️ / #️⃣✏️ tile at the right end of mGATE sits on a white rounded tile like the pieces.

### v5.1.959 (2026-11-28)
- Title-bar buttons stay visible while Me Dock or another panel has focus.
- Pressing a title-bar mGATE button while Me Dock has focus no longer splits the editor: the editor of that tab gets focus first.
- macOS: the 👁️✏️ / #️⃣✏️ tile at the right end of mGATE now fits inside its slot.

### v5.1.958 (2026-11-28)
- The editor title bar now carries the mGATE buttons: the logo (shows or hides Me Dock; Opt+click quits), M e D o c k Ⓣ, ♥ and ↩/📌. Opt+click on a piece cycles its marks, as in mGATE. Ⓣ shows only in a diary.
- The title-bar 👁️✏️ / #️⃣✏️ now switches the whole write mode only. A line with a stand-in 👻 gets its own button at the line end: 👁️✏️ opens that line as Raw, and it shows #️⃣✏️ until you leave the line.
- macOS: mGATE under the menu bar gets 👁️✏️ / #️⃣✏️ at its right end.

### v5.1.957 (2026-11-28)
- The WYSIWYW switch (👁️✏️ / #️⃣✏️) is now also in the editor title bar. It shows the state of the caret line and switches it, the same as the mark on the stop line.

### v5.1.956 (2026-11-28)
- The editor title bar no longer shows the "+" (Add Membrane) button. The command stays in the Command Palette.

### v5.1.955 (2026-11-28)
- The editor title bar no longer shows "Toggle Current Membrane" and "MeOS: Refresh". The commands stay in the Command Palette. The title bar is now the place for the shelf buttons.

### v5.1.954 (2026-11-28)
- Prototype: the stop-line shelf now puts its trial buttons (🅰️ 🅱️) in the editor title bar, shown only when the document has a shelf. The Sticky Scroll outline symbols were removed, because Sticky Scroll does not draw decorations.

### v5.1.953 (2026-11-28)
- Prototype: two stop lines in a row make a shelf. The first line carries buttons, and Sticky Scroll can pin it to the top of the editor.

### v5.1.952 (2026-11-28)
- Fixed: the 👁️✏️ / #️⃣✏️ switch went to the lowest stop line on screen instead of the nearest one.

### v5.1.951 (2026-11-28)
- Diagnostics: the debug log now notes which nearby stop lines the 👁️✏️ / #️⃣✏️ switch passed over, and why.

### v5.1.950 (2026-11-28)
- The 👁️✏️ / #️⃣✏️ switch now goes to the nearest stop line above or below the cursor, and sits on a patch of the editor background, so the line looks broken around it and the mark is easy to read.

### v5.1.949 (2026-11-28)
- Fixed: clicking 👁️✏️ / #️⃣✏️ on the stop line opened the line as Raw instead of switching. The switch now sits on the line itself, just left of the right-hand STOP, where a click reaches it.

### v5.1.948 (2026-11-28)
- The 👁️✏️ / #️⃣✏️ switch now sits on the nearest visible stop line, to the right of its line, instead of at the end of the cursor line. No text is hidden or changed; clicking it switches the mode for the cursor line and leaves the caret where it was.

### v5.1.947 (2026-11-28)
- The 👁️✏️ / #️⃣✏️ switch no longer waits for a hover or shows faint: clicking mid-line brings it up at full strength, like the stop line buttons.

### v5.1.946 (2026-11-28)
- Write as you see: fixed the 👁️✏️/#️⃣✏️ mark not showing (only the last two characters went transparent).

### v5.1.945 (2026-11-28)
- Write as you see: the 👁️✏️/#️⃣✏️ mark no longer shows on empty lines or while the cursor is at the end of the line (click anywhere in the middle of a line to bring it up). The last two characters turn transparent around the mark, so clicking the character to its left no longer switches the mode.

### v5.1.944 (2026-11-28)
- Write as you see (WYSIWYW): a switch at the end of the cursor line — 👁️✏️ keeps the line as you see it while you type, #️⃣✏️ opens the cursor line as Raw (as before). One setting for all files; click the mark to switch. It shows faintly while tips are off, or when you rest the pointer on the cursor line while tips are on, and hides while you are typing at the end of the line. On a 👻 line the mark opens or closes Raw for that line only (replaces the old ✏️).

### v5.1.943 (2026-11-28)
- mGATE: the version label now sits right-aligned under the 📌/↩ tile (falls back to under ♥ when there is no pin).

### v5.1.942 (2026-11-27)
- Jump to ══: while it is on, Opt+→/← always goes to the end/start of the line, the same as Cmd+→/← (moving by word means little in Japanese text). Switch back to Opt+↑/↓ to move by word again.

### v5.1.941 (2026-11-27)
- Jump to ══: right after an Opt+↓/↑ jump (or a U-turn), Opt+→/← goes to the end/start of the line, so you can go back and forth between them. Once you move the cursor any other way, Opt+→/← moves by word again, as usual.

### v5.1.940 (2026-11-27)
- Jump to ══: Opt+↓/↑ now stops just inside the double lines, the way Cmd+↓/↑ stops at the lines: Opt+↓ at the end of the line above the next double line, Opt+↑ at the start of the line below the one above. With Shift, only the part between the double lines is selected.

### v5.1.939 (2026-11-27)
- Format Me Jump to ══: Opt+Shift+↓/↑ selects up to where Opt+↓/↑ would jump (the top of the next part, or of this part), the same way Cmd+Shift+↓/↑ does for Cmd+↓/↑. Outside Jump it still duplicates the line, as the editor does.

### v5.1.938 (2026-11-27)
- Format Me: the Opt+↑/↓ jump is now for double lines (===) only, and the button reads Jump to ══. Opt+↓ goes to the top of the next part below a double line; Opt+↑ to the top of this part, then of the one before - like turning the pages of a note. Other kinds of lines and membranes are passed by (use Current Me for membranes).

### v5.1.937 (2026-11-27)
- ⏰ On the running line, the lowercase weekday letters (t = Thu, s = Sat) are drawn at the normal size, so they no longer look like T (Tue) or S (Sun). Uppercase letters stay large.

### v5.1.936 (2026-11-27)
- 🌅LaunchD: right after VSCodium starts, the diary is read even when its tab was opened through the vault, so the ⛓️ chain moves on before you open the diary.
- Sticky notes in a diary tab opened through the vault now show right after a restart, without clicking the tab first.

### v5.1.935 (2026-11-27)
- 🌅LaunchD: a ⛓️ chain now moves on to its next line when your diary is opened through the vault entrance too. Before, the Friday line repeated to next Friday instead of handing over to the weekend line.

### v5.1.934 (2026-11-26)
- mGATE: the round 📌/↩ button sits a little lower, so its top edge is no longer cut off. It also sits a little further right, so it stands apart from the puzzle pieces.
- In the wrapped table view, the double wave underline sits 2px lower, so it no longer covers the text.

### v5.1.933 (2026-11-26)
- The 📌/↩ button in mGATE is now an enlarged copy of the round button on the Me Dock file menu: a white circle with a border, with the glyph placed the same way.
- In the wrapped table view, link underlines (double, wave and double wave) now sit on the row rule, as they do in the plain table, instead of over the text.

### v5.1.932 (2026-11-26)
- The 📌 in mGATE now copies the button on the shoulder of the Me Dock file menu. Outside your pinned file it shows 📌 and goes to the pinned file. Inside it, it shows ↩ and goes back to the file you were in before. It is now the same size as the puzzle pieces, and it does not appear when no file is pinned.

### v5.1.931 (2026-11-26)
- mGATE (the panel under the menu bar) has a large 📌 to the right of ♥. Clicking it switches to your pinned file, the same as the 📌 in the Me Dock file menu.
- In the wrapped table view, link underlines now stay inside their row. They no longer cross the table rules or hide under the next row.

### v5.1.930 (2026-11-26)
- Tables drawn in the wrapped table view now show 👻 links with the colors and underline set in their FC comments. A stowed link shows the squashed 👻, and an opened link shows a plain 👻.
- Fixed: thin blue lines appeared under such a table. They were link colors painted on the hidden source lines.

### v5.1.929 (2026-11-26)
- Diagnostics: for 90 seconds after startup, MeOS checks how fast the window answers. If an answer takes longer than 0.7 seconds, the debug log records how long it took and what MeOS did just before. This runs only when the debug log is turned on.

### v5.1.928 (2026-11-26)
- The 👻 in the FC line of an opened link (`[](👻)`) is a button again, in paragraphs and in tables. Clicking it stows the link back to `[label](👻)`. It also works while the FC line is in Raw.

### v5.1.927 (2026-11-26)
- In a line opened in Raw with ✏️, the 👻 in the FC line (`~~👻`) is now a button too. Clicking it moves the hidden text between the FC line and the body, the same as the 👻 in the body.

### v5.1.926 (2026-11-25)
- **The 👻 of hidden text is a button in Raw view too.** In a line opened with ✏️, click either edge of the 👻: the hidden text moves from the FC line into the text (`~~👻text~~`), and back again. The line stays in Raw view, the same as the link 👻.

### v5.1.925 (2026-11-25)
- **Hidden text gets the squeezed 👻 too.** When text is hidden with 👻 (`~~👻~~`, the text kept in the FC line), its 👻 is drawn squeezed, the same as a stowed link. While the hidden text is shown, the 👻 keeps its normal width.

### v5.1.924 (2026-11-25)
- The stowed 👻 is now 75% wide.

### v5.1.923 (2026-11-25)
- The stowed 👻 sits 0.1em higher.

### v5.1.922 (2026-11-25)
- The stowed 👻 now reaches down to the underline.

### v5.1.921 (2026-11-25)
- The stowed 👻 is now 70% wide and 1.3 times taller, stretched upward.

### v5.1.920 (2026-11-25)
- **A stowed 👻 is drawn at half width.** `[text](👻)` and `[text👻](URL)` used to look the same in normal view. Now the 👻 of the stowed form is squeezed to half its width, so you can tell the two forms apart at a glance.

### v5.1.919 (2026-11-25)
- **One 👻 button for both forms.** The opened form is now `[text👻](URL)`: the 👻 stays in the text, right after the title, and it is a button. Click it to stow the URL as `[text](👻)`; click the 👻 there to open it again. The 👻 moves between the title and the URL, in normal view and in Raw view alike. The 👻 in the FC line is no longer a button.
- A table switched back to GFM uses the same form, so the links still work in other apps.

### v5.1.918 (2026-11-25)
- **Proxy 👻 links work in tables.** Inside a table, a link keeps its URL in the FC box after the table, so long URLs no longer stretch the rows. Clicking the 👻 in a table does not open it (Cmd+click still follows the link).
- **One table at a time, back to plain GFM.** Put the cursor in a table (not on a link) and press the 👻 button: every 👻 link in that table gets its URL back in the text, so other apps can read the table. Press it again to put them all back into 👻 form. Only that one table changes.

### v5.1.917 (2026-11-25)
- **🚫 on a link with a URL keeps the URL.** The link becomes plain text: the title, a space, then the URL. Before, the URL was lost.

### v5.1.916 (2026-11-25)
- **🐦‍⬛ CROW is in everyone's 🔔 sound list.** The Sunday guardian now has its voice for all users. The sound is synthesized by MeOS.

### v5.1.915 (2026-11-25)
- Removed the author's-desk trial sound entries from the sound list.

### v5.1.914 (2026-11-25)
- Author's desk only: the sound list shows every version of the trial sound file. Nothing changes for other users.

### v5.1.913 (2026-11-25)
- Author's desk only: a trial sound file in the sound list. Nothing changes for other users.

### v5.1.912 (2026-11-25)
- Small internal fix carried over from older versions.

### v5.1.911 (2026-11-25)
- **🚫 turns a Proxy 👻 link back into a plain link.** With the cursor on a 👻 link (in the text or in its FC box), both the highlight button and the 👻 button show 🚫. Press either one: the URL goes back into the text as `[text](URL)` and the FC box is removed.
- **Links made with the highlight button (Opt+click) are 👻 links from the start.** The text gets `[text](👻)` and the URL goes in the FC box. The highlight button and the 👻 button now make the same kind of link.

### v5.1.910 (2026-11-25)
- **Proxy 👻 links carry the full MeOS link spec.** Pressing the 👻 button on a plain `[text](URL)` now writes the FC box with underline, colour and tip: `[](URL)(0)(text/ground)//[]tip=`. The link can then take a highlight, a wavy underline or a tip, like any MeOS link. The button works when the cursor is anywhere inside the link, when the URL is selected, or when the whole link is selected. An existing empty box keeps its spec.

### v5.1.909 (2026-11-25)
- **The orange pairing stays on every round trip.** In Raw view, stowing the URL from the FC line's 👻 now puts the cursor inside `(👻)`. Before, from the second round on, the cursor fell outside the `)` and the orange pairing did not show.

### v5.1.908 (2026-11-25)
- **Clicking the 👻 in the FC line keeps Raw view.** The URL goes back into the FC line and the 👻 returns to the text, all in Raw view, so you can watch the 👻 move. Click another line to return to normal view, as with any Raw line.

### v5.1.907 (2026-11-25)
- **Fixed: no hand pointer on the moved 👻 right after a Raw click.** After clicking the Proxy 👻 in Raw view, the 👻 that moved to the FC line showed the hand only once the cursor moved. MeOS now redraws the link buttons right after the edit.

### v5.1.906 (2026-11-25)
- **The Proxy 👻 is a button in Raw view too.** With the link's line shown raw, the 👻 in `[label](👻)` has the hand pointer; click it and the URL comes into the text while the 👻 moves to the FC line, and the line stays raw. Clicks elsewhere on the raw line still just place the cursor.

### v5.1.905 (2026-11-25)
- **Fixed: the FC line still took 10 seconds or more to fold after stowing a link with the 👻 button.** The 👻 button is in Me Dock, so the focus stayed there, and the editor did not offer the new FC line's fold range until it was focused again. The focus now returns to the editor, as it does for the strikethrough 👻.

### v5.1.904 (2026-11-25)
- **The FC line folds at once after stowing a link.** After stowing the URL (from the FC line's 👻, or by selecting the URL and pressing 👻), the cursor sits on the link's line, and the rule "the cursor's line opens its FC lines" kept the FC line open until the cursor moved, often about 10 seconds. A press now counts as a press, as with the stand-in 👻, so the FC line folds right away.

### v5.1.903 (2026-11-25)
- **An opened link looks like a normal link.** After you click the 👻 and the URL comes back into the text, MeOS no longer draws a second 👻 after the link (it could land on the next wrapped row). The FC line stays folded.
- **Stow it again from the FC line.** When the line is shown raw, the 👻 in the FC line's `[](👻)` is a button with the hand pointer. Click it to put the URL back into the FC line; the link returns to `[label](👻)` and the text line is not left raw.

### v5.1.902 (2026-11-25)
- **Select a link's URL and press 👻 to stow it as a link 👻.** Before, this made a strikethrough 👻 inside the link's brackets, which could not be clicked open again and broke Cmd+click. Now the text becomes `[label](👻)` and the URL goes into the FC line as `[](URL)`. If the link button already left an empty box `[]()(2)(白/黄)//tip`, the URL fills it and the underline, colours and tip stay.
- **Cmd+click works on a stowed link.** `[label](👻)` opens the URL kept in the FC line.

### v5.1.901 (2026-11-25)
- **A link can keep its URL in the FC line, behind a 👻.** Write `[label](👻)` in the text and `<!-- Mew!FC [](URL)(2)(白/黄)//tip -->` below it. MeOS draws the label as a link with a 👻 after it, and the line stays short because the URL is not in it, so long URLs no longer leave gaps. Click the 👻 and the URL moves into the text, `[label](URL)`, a plain Markdown link that works in any app; the FC line keeps the underline, colours and tip as `[](👻)…`. Click the 👻 again to put the URL back into the FC line.

### v5.1.900 (2026-11-25)
- **The real text is painted only while the cursor is inside the colour spec.** With the cursor between `(` and `)` of `(text/background)`, the real text shows its colours. Elsewhere on the FC line, the orange pairing shows as before.

### v5.1.899 (2026-11-25)
- **While the cursor is on an FC line, the real text shows its colours.** The text the FC line colours is painted, all of it, with the text colour and background it names: the opened 👻 answer, the text of a highlight or strikethrough, or the heading text. A stowed 👻 has its text in the FC line, so that text is painted instead. Change a colour name and the result shows at once. Markers stay raw. The "色" sample button is gone.

### v5.1.898 (2026-11-24)
- **The colour sample shows the hand pointer.** Over the "色" button, the pointer becomes the selection hand, like the ✏️ button.

### v5.1.897 (2026-11-24)
- **The colour sample is a button.** It normally shows a short "色". Click it to show the long "色見本サンプル", and click again to go back. Each FC line keeps its own state.
- **No colour sample in Raw mode.** The sample showed even after Raw mode was turned on (with かかか). It is now drawn only in normal view.

### v5.1.896 (2026-11-24)
- **Fixed: the colour sample showed in normal view.** When FC lines were folded, the editor drew their samples at the end of the line above. Samples are now drawn only on lines you can see.

### v5.1.895 (2026-11-24)
- **The colour sample is longer.** One character was sometimes hard to read, so the sample in front of `(text/background)` now says "色見本サンプル".

### v5.1.894 (2026-11-24)
- **A colour sample in FC lines.** The colour names in `(text/background)` are no longer painted. Instead, MeOS draws a small "色" in front of the `(`, with the background as its ground and the text colour as its ink. It is drawn on the cursor line too, so you see the result while you change the colour names. The text itself is unchanged. One-sided specs such as `(/紺)` and `(赤/)` get a sample too.

### v5.1.893 (2026-11-24)
- **The grey ground behind text colour names now depends on the colour.** Yellow, white and aqua sit on a darker grey (120); the other colours sit on a lighter grey (175). The values were chosen by comparing samples.

### v5.1.892 (2026-11-24)
- **An opened 👻 follows its text colour.** With `(黒/赤)`, the opened answer was white on red; it is now black on red. Without a text colour, it is white on a dark background and black on a light one.
- **Text colour names in FC lines sit on a grey ground.** `黒` written in black was hard to see in dark mode. The text colour name now has a mid-grey ground, so both white and black are readable. Background colour names keep their colour chip.

### v5.1.891 (2026-11-24)
- **Strikethrough colours now read `(text colour/background)`, the same as highlights.** Before, the first colour set the line and the text kept the theme colour, so it changed from word to word. Now the line colour is not written: it follows the background (white on a dark background, black on a light one). With no background, it follows the editor theme. `~~{text}~~` with no colours keeps the red line. With only a background, the text turns white or black as in highlights. The colour picker for strikethrough now says "Text color".

### v5.1.890 (2026-11-24)
- **No strike line on the 👻 in a line opened with ✏️.** A Raw line gets no MeOS drawing, so only the colour theme's own line on `~~…~~` showed, across the 👻 and its markers, in the text colour. MeOS now removes that line from the `~~👻…~~` parts of the line opened with ✏️.

### v5.1.889 (2026-11-24)
- **Fixed: holding ← or → still ran past the ends of an opened 👻 answer.** MeOS did stop at the end, but redrawing a very large note right after the stop made the editor stall for about 0.2 seconds. The first key repeat after the stall looked like a fresh press, so the cursor crossed. Now, when a key arrives after a gap while the cursor is stopped, MeOS waits a moment. If more repeats follow, the key is still held and the cursor stays. Reaching an end always counts as a stop; the next fresh press crosses it in one visible step.
- **Fixed: a white strike line showed on an opened answer once the cursor left it.** The colour theme draws its own line on Markdown `~~…~~`, and it showed through after v5.1.888 removed MeOS's red line. MeOS now removes that line too.

### v5.1.888 (2026-11-24)
- **Holding ← or → now really stops at both ends of an opened answer.** Moves inside the answer were left to the editor's own cursor commands, which run later. While a key was held, the next repeats started before the previous move had finished, and the cursor ran past the end before MeOS could stop it. MeOS now places the cursor itself, one character per key press.
- **An opened 👻 answer no longer has a strike line.** A 👻 never drew a line, and in "red sheet" use the line means nothing. The answer keeps its colours (the background, or the text colour when there is no background), so you can still see where it starts and ends.

### v5.1.887 (2026-11-24)
- **Fixed: clicking a stand-in 👻 did not move the text cursor into the answer.** v5.1.886 cleared the note of what the click had just done before using it, so the cursor went back to where it had been. Opening now puts the cursor at the end of the answer, as intended.

### v5.1.886 (2026-11-24)
- **Clicking a stand-in 👻 puts the text cursor inside the answer.** When the 👻 opens, the cursor lands at the end of the answer. When it closes, the cursor sits right after the 👻.
- **The ends of an opened answer act like a stop line.** If you hold ← or →, the cursor stops at each end of the answer; press again to cross. If you tap, the hidden `~~` at the end takes exactly one press, which reads as a pause; the cursor never rests inside the hidden markers. While the cursor is inside the answer, ↑ jumps to its start and ↓ to its end. At an end, the arrow keys move as usual.

### v5.1.885 (2026-11-24)
- **The text shown by a stand-in 👻 is now real text you can edit and copy.** Clicking the 👻 moves the stowed text back into the body, right after the 👻 (`~~👻text~~`), and leaves the FC box empty (`~~👻 (colour)//`). The text is drawn as a strike in its colours, and you can click into it, edit it or copy part of it without the line turning Raw. Click the 👻 again to stow the current text back into the FC line. Text that cannot go back into the body (for example text containing `~`) is still only shown, as before.
- 🚫 on an opened 👻 restores its text as plain body text.

### v5.1.884 (2026-11-24)
- **The ✏️ flash after pasting is gone.** After a paste the text cursor sits in the visible FC lines, but MeOS folded them anyway and the editor opened them again at once; the ✏️ showed while they were folded. MeOS no longer folds the FC lines of a stand-in 👻 line while the text cursor (with no selection) is inside them. They fold, and the ✏️ appears, when the cursor leaves.

### v5.1.883 (2026-11-24)
- **One more guard against the ✏️ flash after pasting.** If the line count changed but MeOS has not yet seen which lines changed, the ✏️ is held back until the editor reports the new visible area.
- Added a debug-log line (`[ghostPen]`) to measure the remaining flash, if there is one.

### v5.1.882 (2026-11-24)
- **No ✏️ flash after pasting a stand-in 👻 line.** Right after lines are added or removed, the editor still reports the old visible area, so freshly pasted, unfolded FC lines were read as folded. MeOS now shifts the old visible area by the lines that changed and treats the pasted lines as unfolded.

### v5.1.881 (2026-11-24)
- **✏️ appears only while the FC lines are folded.** When the FC lines holding the stowed text are already visible (for example just after pasting), there is nothing to open, so the ✏️ is not shown.

### v5.1.880 (2026-11-24)
- **Selecting down past a stand-in 👻 line now takes its folded FC lines with it.** When a selection extended downwards ends at the end of such a line, it now reaches the end of the last FC line. A copy and paste therefore keeps the stowed text, and the ✏️ still works on the pasted line.
- **The FC lines of a stand-in 👻 line open only through ✏️.** They stay folded even when the text cursor or a selection enters them. While a line is open through ✏️, you can move down into its FC lines to edit the stowed text, and they stay open.

### v5.1.879 (2026-11-24)
- **Holding ↓ (or Shift+↓) now pauses at a stop line that sits below folded FC lines.** Before, the pause looked only at the very next line, so a stop line after a line with folded FC lines (such as a stand-in 👻 line) was passed through. The next line is now the next visible line.

### v5.1.878 (2026-11-24)
- **The text cursor no longer visibly jumps to the line head when you click a stand-in 👻.** It goes straight back to where it was before the click.
- **The ~~ marks around a stand-in 👻 no longer appear when the cursor lands on the folded FC lines** (for example with Shift+Cmd+↓ up to a stop line). The line stays in the normal view, and only ✏️ makes it Raw.

### v5.1.877 (2026-11-24)
- **A line with stand-in 👻 stays in the normal view when you click its text.** Clicking the text no longer turns the line Raw, so the hidden answers are not shown by a stray click. The FC lines that hold the stowed text stay folded too. You can still type and edit the visible text.
- **A ✏️ button at the end of such a line turns the whole line Raw.** In Raw you can edit everything, the stowed text in the FC lines included. Moving the cursor off the line returns it to the normal view.
- **No stray selection after clicking a 👻.** The text cursor now moves aside after the mouse button is released, so the line no longer gets selected up to the 👻.

### v5.1.876 (2026-11-24)
- **Clicking a stand-in 👻 no longer opens the FC lines.** Clicking it only shows or hides the stowed text. The FC lines stay folded.
- **The 👻 can be clicked again and again.** After a click the text cursor moves out of the way, like the other in-line buttons, so the next click on the same 👻 always registers.

### v5.1.875 (2026-11-24)
- **Unlocked membranes are no longer always covered.** An unlocked encrypted membrane now shows its contents normally, so you can see the lines around the part you are editing. Hide only the secret parts (a password, for example) with 👻: the stowed text sits in the FC line inside the membrane, so it is encrypted too.
- **The small cover button on the start line is now an on/off switch.** Click it to cover the whole membrane, and click it again to uncover it. The idle cover is unchanged.

### v5.1.874 (2026-11-24)
- **Click a stand-in 👻 to peek at the text it stows.** Clicking the 👻 button shows the stowed text right after it, drawn as a strike in its own colours. The line stays in the normal view (not Raw), and the 👻 stays where it is. Click it again to hide the text. With several 👻 on a line, each one is shown or hidden on its own. The body is never rewritten, and editing the note hides them all again.

### v5.1.873 (2026-11-24)
- **A stowed 👻 stays a button even when 👻 is missing from its FC box.** If the FC box reads `~~ (colour)//text` and the body is `~~👻~~`, the text after `//` is still read as the stowed text. The 👻 stays a clickable button, and 🚫 puts the text back. A tip (`//[]tip=`) is not affected.

### v5.1.872 (2026-11-23)
- **No hover tint on the enlarged 👻 button.** A button with a preset colour now looks the same on hover whether it is enlarged or not: the colour stays as it is.

### v5.1.871 (2026-11-23)
- **The enlarged 👻 button keeps its colour on hover.** With a preset background (for example blue), pointing at the enlarged 👻 turned it plain. The v5.1.865 fix for see-through buttons laid an opaque layer over the preset colour. Buttons with their own colour now get only the orange hover tint.

### v5.1.870 (2026-11-23)
- **👻 no longer leaves a gap mid-line.** When you select words and press 👻, the words move into the FC line below (`~~👻 (colour)//words`), and only `~~👻~~` stays in the text. VS Code wraps by the raw text, so hidden words used to leave an empty run at the end of a wrapped row; now they take no room. The 👻 shows in place as a button: hover shows the words, click opens the line as Raw. 🚫, or ↻ to a normal strikethrough, puts the words back. Whole-line 👻 and old 👻 marks work as before.

### v5.1.869 (2026-11-23)
- **Three 👻 colours out of the box.** The strikethrough button's three saved slots now start as 👻 on blue, 👻 on red and 👻 on yellow. Before, all three were the same red with no background, so ↻ seemed to do nothing. Saved settings are kept.

### v5.1.868 (2026-11-23)
- **CB sticky notes are now `FUSEN-cb_`.** A new code-block FUSEN comment reads `<!-- Mew!UFC FUSEN-cb_<time> … -->`, matching `FUSEN-ic_` for inline code. Search `FUSEN-` to find every sticky note, or `FUSEN-cb_` / `FUSEN-ic_` for one kind. Notes written as `FUSEN_` still work as before.

### v5.1.867 (2026-11-23)
- **One line per IC FUSEN comment.** When a paragraph holds two or more IC sticky notes, each `<!-- Mew!FC-ic … -->` now goes on its own line instead of all on one. Old one-line groups still read fine, and they are rewritten this way the next time you add or remove a note there.

### v5.1.866 (2026-11-23)
- **The 👻 by the fold also shows for a partly hidden line.** When only part of a line is 👻 and its comment lines are folded, the small 👻 now sits right of the `⋯` too. Click it and the line opens as raw text.

### v5.1.865 (2026-11-23)
- **The grown strikethrough button no longer turns see-through.** Pointing at it while it was grown over the ⏰ button let the ⏰ show through. It now stays solid.

### v5.1.864 (2026-11-22)
- **A 👻 next to the fold.** A folded 👻 line was easy to miss, since it no longer leaves blank rows. A small 👻 now sits right of the `⋯` on that line. Point at it and the hand shows; click it and the hidden line opens as raw text.

### v5.1.863 (2026-11-22)
- **The two grown buttons touch, as they do at rest.** When the FUSEN and strikethrough buttons grow together, the small gap between them is gone.

### v5.1.862 (2026-11-22)
- **The strikethrough button grows a little less.** Even at the same rate it looked bigger than the FUSEN button, being wider and darker, so it now grows to about 1.45×.

### v5.1.861 (2026-11-22)
- **One click shows the hidden 👻 line.** Clicking the line that holds a folded 👻 line (the `⋯` line, or the stop line above it) now opens the fold and shows the hidden line and its FC line as raw text at once. Before, it took a second click.
- **The strikethrough button grows as much as the FUSEN button.** The FUSEN button shrinks a little as it grows, so it ends up about 1.7×, while the strikethrough button next to it grew to 2× and looked oversized. Both now grow by the same amount.

### v5.1.860 (2026-11-22)
- **Strikethrough with nothing selected takes the whole line.** Like the heading button, pressing strikethrough (or 👻 with Opt) without a selection now wraps the text of the caret line. The indent, the list mark and the `#` stay outside. On an empty line, or a line that already has a strikethrough, it works as before.
- **A 👻 line folds under a stop line too.** The faint stop line the heading button adds can now hold a fully hidden 👻 line under it. The stop line stays visible.

### v5.1.859 (2026-11-22)
- **A line hidden whole with 👻 folds away.** A long line where every strikethrough is 👻 used to leave its wrapped rows behind as blank space, because VSCodium wraps by the raw text. Now that line and its FC line fold under the line above, so the gap is gone. Put the caret on the line above to open it again.

### v5.1.858 (2026-11-22)
- **The strikethrough button grows with the FUSEN button.** In Format Me, the FUSEN (code) button doubles in size under the pointer and used to hide the strikethrough button next to it. Now the strikethrough button doubles too and moves just right of it, and the FUSEN button stays big while you move onto it.

### v5.1.857 (2026-11-22)
- **The white ↖ stays when the menu opens.** With the BTRON pointer, clicking the menu bar tag turned the white 45° ↖ into the black system arrow until you moved into the menu. It now stays white, without even a flash of black (v5.1.857).

### v5.1.855 (2026-11-22)
- **A membrane line no longer swallows the next line.** Backspace at the head of the line under a closing membrane (or under its badge line) used to pull that text into the closing line — `… *} -->text` — and VSCodium then reopened the folded membrane. Backspace and Delete now leave membrane lines alone, so nothing is rewritten and the fold stays as it was.

### v5.1.854 (2026-11-22)
- **▲ on the closing line no longer goes missing.** When the opening line was scrolled off the top, a membrane that VSCodium had reopened (for example after joining a nearby line) still counted as folded, and its closing line lost the ▲. Now a closing line with its line above in view always counts as open.

### v5.1.853 (2026-11-20) — the first public v5.1
- **🔐 Encrypt a membrane.** **Encrypt Me** locks a membrane with a passphrase. The file only ever holds the ciphertext; the plain text lives on the screen while it is unlocked, and Raw mode shows the ciphertext.
- **🙈 A blind over what you unlocked.** An unlocked membrane stays covered by a white blind — only the line with the cursor shows. The 🙈 on its first line shows everything. After a short time away, the whole membrane is covered, the cursor line too.
- **🪑 The away timer.** 🪑 3 minutes, 🛋️ 15, 💺 30 (each 3–60): when nobody touches the Mac that long, MeOS saves, locks every 🔐 membrane and quits VSCodium. Your clocks keep ringing from wGATE. Before it closes, the pointer is parked on the valley of the M in the big mGATE logo under the menu bar — come back, wake the Mac and click without moving the mouse, and MeOS opens again.
- **🏦 The safe-deposit membrane.** A 🔐 membrane with a deadline. Extend it with 🔄 before the deadline; if you don't, its passphrase can be read — words left for later. A bell rings before the deadline.
- **⏰ The ⏰ database.** `⏰0y0d0h3m …` on the menu bar or in Format Me warps to a membrane of everyday timers, one per line. ▶️ runs just that line; copy a line into any membrane and it works there.
- **⛓️ Clocks on a chain.** `⛓️⤵️2` runs this line and the next one after the other, `⛓️⤴️2)×8` goes back and repeats 8 times, `⛓️‍💥` cuts the chain. Write `1.` in a title and the round number is filled in.
- **🛑 Stop lines.** `<!-- Mew!UFC --- -->` is drawn as a plain stop line; its buttons are hidden (stealth) — the first click on an end of the line only shows them, an octagonal STOP sign at each end, for ten seconds, and clicks while they show work; Eight lines: `---` solid, `===` double, `- -` dashed, `...` dotted, `-.-` dash-dot, `-..-` two-dot, `〜〜〜` wavy and `≈≈≈` double wavy. Click the white ↻ in a circle of the line's colour, right next to the left STOP, to change the style, one click per style; the arrow turns 45° with each style, and a digit key within a second of the click picks the style directly (1 solid … 8 double wavy). Type one alone on a line and press Enter, and it becomes that stop line. Holding ↓/↑ pauses on the line before it; keep holding for a second and it jumps on as Cmd+↓/↑ does and stops there. **Cmd+↓/↑** jumps from stop line to stop line; from outside, a membrane edged with stop lines is one stop, and the next press jumps over it. The ⚫ next to the ↻ makes the line faint (`--- ⚪`) — still a stop, just quiet, for a writer's soft break — and back. Click the left 🛑 to switch a line off (`--- 🚫`, a blue OFF sign; an off line shrinks to a short grey stub as wide as the three buttons at its left end) and on again, as a dark line. The right 🛑 is a signal for the stop lines ahead (up to the end of the membrane; on a closing edge, the lines outside): the word is the next line (STOP on / OFF off), the colour the rest (red all on, blue all off, yellow mixed), black NONE nothing ahead — click it to go round red STOP → blue OFF → yellow STOP (only the next on) → yellow OFF (only the next off). A new heading from the heading button gets a faint stop line (`--- ⚪`) and a blank line under it (a stop line already there stays below them, for the text that follows), and the cursor lands on that blank line, ready to write; 🚫 on the heading takes its faint line away with it, after its FC line — the boundary of the text below. The 🛑 button in Format Me puts one in and takes it off (🚫); its ↻ goes solid → dash-dot → two-dot → dashed → dotted → wavy, and Opt over 🛑 gives the double ones. On a membrane boundary the line turns green under the opening membrane and blue above the closing one.
- **Every Me Dock letter is a membrane.** ♥ and M e D o c k can each wrap a passage: `▼P1` … `▲P1`, with a faint stop line under the opening edge and a dark one above the closing edge. Only a letter with no membrane yet wraps the selection; once it has one, the letter always warps you there. Other marks of the same letter are relay points, `🚥mP1=` (`♥️🚥mP7=` for ♥): click 🚥 to go round them, and the chip beside it to go back into the membrane. ▼ is green and ▲ blue; the chips wear the letter's colour from Me Dock.
- **♥ A membrane with a one-day fuse.** A new ♥ membrane starts a one-shot ⏰ for 24 hours: `↺↻(0y1d0h0m0s)×1`. Change the digits for another length, and the ⏰ list shows the moment it ends — one more way to warp back. Don't want it? Delete the ⏰ line. Five seconds before the end a fuse starts to hiss; on the final *pssh* the closing ♥, the ⏰ and the stop lines go; the opening ♥ and all your text stay, so the ♥ on the menu bar still takes you there. Cmd+Z brings it back. If the file was closed, it tidies up the next time you open it.
- **`dd` in a ⏰ title shows its next bell.** Write `// Tea dd` and the ⏰ list and badge show when it next rings; the text keeps `dd`. The ① button and the ⏰ database come with it.
- **No more freezes while selecting with Shift+←/→ in a long diary.** MeOS keeps far less in VSCodium's shared storage, and counts the Me Dock letter marks once per edit instead of on every caret move.
- **Grab mGATE at its left edge, at normal speed.** A quick press-and-drag on the strip left of the logo now takes hold at once (before, you had to hold the button for a moment).
- **mGATE stays behind other apps.** When another app's window covers mGATE, clicks no longer go through to it, and its tips and hand pointer stay away.
- **Opt+↑/↓ → Jump to M-🛑.** A button in Format Me turns Opt+↑/↓ (moving a line) into a jump to the ends of a membrane, as Opt+↑/↓ means "to the end of the paragraph" on the Mac. When you turn round, **U-turn** lights up and takes you back the way you came.
- **A note under your code block.** A UFC comment on the line after the closing ` ``` ` is drawn inside the sheet as a blue note. Other Markdown viewers show only the code.
- **▲ opens and closes in place.** Click ▲ on a closing line and the membrane folds and unfolds without the page drifting, and a membrane you folded with ▲ stays folded.
- **Long lines in a code block stay on the sheet.** A line that wraps into a third row no longer spills out under the sheet.
- **Tables wrap in their cells.** Long cells wrap on screen without touching the source. While you edit a table, inline code in it hides its backticks too.
- **Sticky notes come in sizes.** `(F/SML/LL)` after the FUSEN mark: F is as wide as the note's longest line; S, M, L and LL are 20, 30, 40 and 50 columns. Text and comment wrap inside the note, on rows MeOS adds as `FUSEN-row` lines.
- **A sticky note can carry a ⏰.** Press ⏰ with the caret on a code-block note, or copy a ⏰ line under its FUSEN line. It rings and warps you to the note; a note with a ⏰ stays on the menu bar however old it is. Delete the ⏰ line and the note stays on the FUSEN list. Inline-code notes don't take a ⏰ yet.
- **① adds a ⏰ where you are.** On a membrane's opening or closing line, its badge, or a sticky note's edge, ① adds a one-shot ⏰ to it; on an empty line it makes a new ⏰ membrane as before. A sticky note shows its text plainly while the caret is on its edge — the title, the FUSEN line or the ⏰ under it. `dd` adds the year when the bell is a year or more away.
- **↺↻Timer, the Seamless Timer (S-Timer) — pause a ⏰ and set it in three boxes.** Press ⏸️ and the line clears down to ▶️ and three boxes: green for the length (`0y0d1h0m0s`), red for the moment it rings (`dd=11/21(s)am10:00`), blue for the title — the words the menu bar shows. The cursor is already in the red box. Change either the length or the moment and MeOS works out the other (the day of the week follows the date); press ▶️ and it carries on, and the title goes back to `dd`. Inside a box the arrow keys, Home/End and Backspace stay in the box like any input box, and → at the end of one box steps into the next. The boxes stay until you click outside them; **Esc** drops what you typed in them and carries on, like ▶️ on the untouched timer; the old way still works too — put the cursor on the ⏰ line and edit `↺↻(…)` or `dd=…` in Raw view. A ⏰ from ① now writes its start (`2026-11-15 11:17.43p`) and keeps it: pausing never moves the start — on ▶️ the length grows by the time it was paused. The ① badge is now purple, so it is not mistaken for 🔰 or the ↻ rings.
- **Shift+↓ / Shift+↑ pause at a stop line, too.** A selection you are stretching stops at the line like the plain arrows do, reaching the end of the line before it; keep holding or press again to go on.
- **Edit the title of a paused ⏰ in its own frame.** Pressing ⏸️ now shows a third frame for the title (`Time up`, `♥️Timer`) beside the length and `dd=` frames. ← / → walk across all three. While you edit, the frames lose their tint, and a selection inside a frame is drawn in the selection color.
- **Edit the length or the date of a paused ⏰, and the other follows.** While a ⏰ is paused, changing its length `(0y1d1h0m0s)` rewrites the `dd=` date, and changing `dd=` rewrites the length; the label follows both. ▶️ runs what you wrote.
- **A new ⏰ membrane puts the cursor under its opening edge.** The ① button lands on the first line inside, below the faint stop line — as a new ♥ membrane does — so the dark line above the closing edge stays in sight.
- **A diary template can be up to 2,000 lines.** A whole long membrane saved as a template made every cursor move slow, and could freeze the editor. Larger ones are now refused, and any already saved are dropped at startup.
- **CB and IC evolve into sticky notes (FUSEN).** A FUSEN comment after a code block makes a square note, after an inline code a long one, in yellow, red or blue. Stick them anywhere; the menu bar lists them by kind and colour, newest first, beside your ⏰ and 🏷️ TAG, and warps you to any of them. Delete the comment and it is plain code again.
- **The ` button in Format Me.** One button for inline code, a code block, and their red forms (the backticks themselves as code); ↻ cycles them.
- **The version tells you what changed.** After an update, the digits that changed blink in the version under ♥ in mGATE and in the Me Dock header, then stay red for an hour.
- **Notice: H-IDX will be retired around v6.** Sticky notes and the Me Dock letters now do its work.

## v5.0 era (2026-10 →)

### v5.0.26 (2026-10-16) — the first public v5.0
- **← → and # ↑ ↓ stand out.** The four buttons you press most in Navigate Me are now orange balls with black arrows, and a white gloss lights up on their top left when the pointer is on them. 💬 ↑↓ and Me ↑↓ keep their outline (v5.0.23–26).
- **🐇 THUMP** — a new alarm sound in the 🔔 list: a rabbit's warning stamp on a wooden floor. It plays twice as loud as the others (v5.0.18).
- **ΔChar no longer counts FC comments.** The character count of a membrane counted the `<!-- Mew!FC … -->` lines and the spec comments at the end of a line (v5.0.10).
- The day button stays enlarged for 2 seconds when you enter a diary (v5.0.1).

### v5.0.0 (2026-10-11)
v4.2 grew far beyond "the rest of ⏰", so it ships as **v5.0**.
- **Chained clocks** — several ⏰ under one membrane hand over to each other; ▶️/⏸️, 🚢💨/⚓, 🔓/🔐 and two bells on every line. **V-helper** keeps ringing on the macOS menu bar after the editor is closed.
- **Tables** — ▦ turns a pasted "table-ish" text into a table, 🤝→ / 🤝↓ merge cells, three wrap widths on ↻, and table links to ⏰ membranes.
- **The new Me Dock** — the letter tiles M e D o c k Ⓣ as bookmarks (white dot = has a mark, red dot = the last one you pressed), three pointing hands (BTRON, 22.5° classic, your OS), and **G⌥Y⌘P⌃S⇧um** modifier colours.
- **Me DockⓉ Warp** — hold and release Shift, then type a letter twice to warp to its mark or to put a new one. Works with Me Dock closed too.
- **New day** — when today has no diary, Ⓣ makes one: 0 copies the newest day, 1–3 use your templates (▾ beside Ⓣ).
- **Today at a glance** — the Today button shows the day and weekday, e.g. **11S** (a red S on Sunday); hover for the year and month.
- **⚜️ GLD-KNIGHT** — a new alarm sound in the 🔔 list. It is loud.

## v4.2 era — highlights (2026-09 →)

### v4.2.777 (2026-10-11) — the last of v4.2
- **The last v4.2, kept as a monument.** The next release is **v5.0** — v4.2 grew far beyond "the rest of ⏰": chained clocks, ▦ and 🤝 for tables, the new Me Dock, three pointing hands, G⌥Y⌘P⌃S⇧um and Me DockⓉ Warp.
- **Me DockⓉ Warp** — hold and release Shift, and the tile with the red dot grows for 1.2 seconds; type a Me Dock letter twice to warp to its mark, or to put a new mark at the cursor (v4.2.776-26 to -35).

### v4.2.776 (2026-10-09)
- **🤝 in a table cell is no longer eaten by ▦.** Each format took one 🤝 off the front of a cell like 🤝🤝🤝 — only 🤝 with a number (the old 🤝2 form) is a merge mark now.
- **`[text]()` with no FC lines under the table counts its brackets.** The brackets are only hidden when the FC group after the table makes it a link; without one they are on screen, and the row stuck out by four letters.
- **Bold and italic Japanese in a table count about 10 % narrower** — that is how wide they are drawn (measured: 1.46 against 1.61 for plain), so a styled cell no longer pulls its | to the left.
- **Emoji in a table now count as wide as a kanji** when ▦ lines up the columns (⏰ ✅ 💥 🤝 measured at the same width as 漢). They were counted as one half-width letter, so a row with ⏰ pushed its | out. Text-style symbols such as ★ stay half-width.
- **🤝→ beside the table button.** Click it and the cell at the cursor joins the cell on its right (`<!--🤝→2-->`); click again for 3, 4… cells. Hold Shift and it becomes **🤝↓** — the cell joins the one below. The ↻ and 🤝 now stand one above the other, right of the ▾. **Cmd+Click** (Cmd+Shift+Click for 🤝↓) makes it one cell fewer; at 1 the mark goes. Hold Shift or Cmd over 🤝 and the hotspot × takes that key's colour. The button says what a click will do: a green **+** adds, a yellow **−** ( — the macOS colours, and Cmd's colour in G⌥Y⌘P⌃S⇧um) takes away, and the arrow turns to ↓ while Shift is held.

### v4.2.774 (2026-10-09)
- The 🎨 Theme button shows the same name as its list (it showed the internal id, e.g. *Default H* for Dark High Contrast), with **High Contrast** as **HC** and a four-digit year shortened: **Light 2026** shows as **Light 26** (v4.2.774–775).

### v4.2.771 (2026-10-09)
- The 45° arrow now clicks at the tip of its **white** body — and from v4.2.774 at the tip of its thin **black** edge, the tip you actually see, where the tip appears on a dark Me Dock (the thin black edge melts into a dark background).

### v4.2.770 (2026-10-09)
- **A new 45° arrow, drawn for MeOS.** v4.2.769 only turned the macOS arrow — and the macOS arrow's tail has been bent to 26.57° since the low-resolution days, so the bend turned with it. The new arrow is symmetric about 45°, with a white body and a thin black edge like the BTRON hand, the same size (20 px) and the same hotspot. Shown with the BTRON hand only.

### v4.2.769 (2026-10-09)
- **A 45° arrow in Me Dock, with the BTRON hand.** The BTRON finger points at exactly 45°, so the ↖ arrow in Me Dock now does too: the macOS arrow turned 22.5° about its tip. With the 22.5° hand or your OS hand, the arrow is the usual one.
- **Click the version in the Me Dock header** to copy it together with the keywords of its era (v4.2.765–768).

### v4.2.685 (2026-10-06)
- **📂 Reopen folder.** Sometimes a window comes back with no folder open: the Explorer says "You have not yet opened a folder" and Source Control (Git) is empty, though your files are still in the tabs. MeOS remembers the folders you work in, and in that case a blinking **📂 Reopen folder** appears in Me Dock — one click brings the folder back.
- **Me Dock stays narrow.** Drag Me Dock to its narrowest and it now always settles 12 px wider than the minimum. At the exact minimum, VSCodium widens the panel as soon as you click a button in it.
- **Hyper IDX folds away** under the title box: open and close it with the small ▾ tab right of the letter tiles. It starts closed.
- **The pointer-hand button grows around its hot spot**, so the point of the hand stays where it was while the button doubles in size.

### v4.2.678 (2026-10-05)
- **↻ on the table button.** The table button now has its own ↻, the same as ↻ on the wrap button: cycle the wrap width without leaving the table. Both ↻ glow in the colour of the width you are on (red / blue / green).
- New default wrap widths: **50 / 90 / 160** (were 48 / 80 / 100). Widths you have already set are kept.

### v4.2.670 (2026-10-05)
- **🐢 Paste lag now also lifts the large-file limit.** VS Code turns off folding (and more) in any file that is over 300,000 lines or 20 MB when it is opened — a one-file diary gets there. One click on 🐢 turns off *Large file optimizations*, so membranes keep folding; close and reopen the file to apply.

### v4.2.639 (2026-10-05)
- ▦ from plain text now decides line by line: a line with tabs is split at the tabs, a line without them at two or more spaces — so a line typed with spaces in the middle of a pasted tab table no longer stays in one cell.

### v4.2.634 (2026-10-04)
- **Double-click a Hyper TOC tab to rename it.** The name box now appears only then (Enter or click away to keep the name, Esc to leave it as it was).
- **The hand on a tab tells you what comes next.** The pointing finger before you press; the open hand the moment you press; the closed hand after half a second or as soon as you move. Let go after a drag and the open hand stays, ready to pick the tab up again — move the mouse and the finger is back.

### v4.2.630 (2026-10-04)
- **😸 PURR** keeps purring while a clock rings, like 🍙 GROWL: each purr, then a pause that drifts by 1/f fluctuation between 0.5 and 1.5 seconds.

### v4.2.629 (2026-10-04)
- **🍙 GROWL** — a new bell: a hungry stomach. Each growl lasts 0.5–1.0 seconds and the pauses 0.5–1.5 seconds, both drifting by 1/f fluctuation, so it never sounds like a loop.

### v4.2.609 (2026-10-04)
- A green **Ⓣ** now sits in the bottom row of the title box, beside the name of Me Dock — one click to today. (It replaces the Ⓣ that sat left of Ⓣday.)
- **Ⓣ no longer stops at a new month.** When today has no diary entry yet, it goes to the most recent day before today — on the 1st, that is the last day of last month.

### v4.2.599 (2026-10-04)
- **Ⓣ | Ⓣday** has moved up from Hyper IDX into the title box, beside the file name — the button you use most now sits with the others you use most.

### v4.2.593 (2026-10-04)
- The title box of Me Dock is rearranged for a narrow Me Dock: the buttons come first, then the file name and its last-update time, and the **Me Dock** name sits at the bottom with the version — so the file name stays in view when you scroll down a little.

### v4.2.590 (2026-10-04)
- The **wrap width** knob has moved from the title row into **Format Me**, right beside the table button — it is there to help tables, and it is formatting too.

### v4.2.553 (2026-10-02)
- **Create ⏰ and Set ⏰** in the ⏰ panel, like Create / Set in Edit Me. **Create** always adds a new clock (off a membrane, it makes the membrane too); **Set** changes the ⏰ line under the caret. ① adds, like Create.
- A clock with no title gets one: *One-shot timer 1h*, *One-shot timer at 18:30*, *Repeat timer 8h* or *Stopwatch*. That is the text the menu bar shows — write your own after `//` to change it.

### v4.2.550 (2026-10-02)
- **A timed membrane in one click.** Press ⏰ **Set** anywhere — off a membrane, it makes a new membrane right there (named ⏰_ plus the time) and puts the clock in it. The presets 🍅 / 💧 / 💓 work the same way.
- **① on the ⏰ button** — one shot: rings once an hour from now and warps you back.
- **Set works on the opening ▼ line too**, so a folded membrane can get its clock without unfolding it first.
- After Set, the caret moves to the line just above the closing ▲, so you can see the clock run and change it straight away.

### v4.2.544 (2026-10-01)
- ▦ makes a table from plain text: select lines separated by tabs or spaces — such as a table copied from a web page that pasted as plain text — and press ▦. The first line becomes the header. Tabs keep empty cells; with spaces, two or more spaces separate the cells, so "New York" stays in one cell.

### v4.2.537 (2026-10-01)
- The hand's name appears only while you are pointing at the button, not over the picture (open hand) or while you drag it (grip).

### v4.2.536 (2026-10-01)
- The three BTRON hands sit one pixel lower in their pointer images, so the hotspot lands right on the index-finger corner (it had been about a pixel below it).

### v4.2.535 (2026-10-01)
- New BTRON hand pictures (pointing, open hand, grip) drawn on one shared registration, so the index-finger corner — the hotspot — sits in exactly the same place in all three.

### v4.2.534 (2026-10-01)
- The BTRON open hand and grip hotspot goes back to its closest whole-pixel setting.

### v4.2.533 (2026-10-01)
- The OS hand's long orange crosshair no longer runs over the buttons to its right and below, and it stays on the button when you change the Me Dock's width. The hand's name sits at the same distance below the pointer whether you point, hover or grab. The BTRON open hand and grip hotspot is tuned once more.

### v4.2.532 (2026-10-01)
- The BTRON open hand and grip now take hold at the corner of the index finger. The browser reads a pointer's hotspot in page pixels rather than in the picture's own pixels, so the numbers are now divided by the picture's 1.2× scale.

### v4.2.531 (2026-09-30)
- The BTRON open hand and grip now take hold exactly at the right-angle corner of the leftmost finger.

### v4.2.530 (2026-09-30)
- The BTRON pointing hand now points exactly at its right-angle corner. Its hotspot had been one pixel inside the corner, about 2 screen pixels to the lower right.

### v4.2.529 (2026-09-30)
- The red hotspot mark now lands in the same place over every part of the header — the ⊕/⊖ badges, the ↻ rings, the file name's corner button, the puzzle letters, and emoji inside buttons such as 🎨 and 😸 — because it is worked out from the pointer alone, not from the part underneath.

### v4.2.528 (2026-09-30)
- With the OS hand, the orange grab mark is also a long crosshair, as long as the red one — the OS open hand and grip hide the point they grab with, so two long lines are the only way to line them up.

### v4.2.527 (2026-09-30)
- The red hotspot mark is now measured the same way as the orange grab mark, so the two agree. After switching hands, the orange + and the shape of the red mark (× or long crosshair) follow the new hand straight away.

### v4.2.526 (2026-09-30)
- The hotspot mark in the header is now a red × twice as long (BTRON, 22.5°Mickey). With the OS hand, whose hotspot sits under the hand itself, it is a red crosshair longer than the pointer is wide and tall — the crossing point is left to your imagination.

### v4.2.525 (2026-09-30)
- The hand's name now follows the pointer like the other tips, just below the hand picture, so the pointer never hides it.
- The orange + is placed from where the picture really is inside the button.

### v4.2.524 (2026-09-30)
- The red + now follows the pointer's real hotspot (it had jumped far to the lower right), and the hand you drag is shown at the button's size instead of a giant one.
- The grab mark is now an orange + drawn where the hand picture itself points — the right-angle corner for BTRON, the fingertip for 22.5°Mickey, the middle of the O for OS. The red and orange marks are the same small plus.

### v4.2.523 (2026-09-30)
- The red cross now sits exactly on the pointer's hotspot (it was drawn up and to the left of it). Both crosses are small plus signs of the same size, the white one sits in the button's lower-left corner, and you can grab the button from anywhere on it.

### v4.2.522 (2026-09-30)
- The pointer-hand button in the Me Dock header can now be **thrown away like a Dock icon**: grab the hand picture (the pointer turns into the open hand, then the grip), drag it out of the button and let go — it vanishes and the next hand appears (BTRON → 22.5°Mickey → OS). A balloon under the button names the hand, and the hand you will get once you are outside. A plain click still switches as before.
- A small white cross on the hand picture marks where to grab; inside the header a red cross marks the pointer's real hotspot, so you can see where each hand actually points — also while solving the letter puzzle.

### v4.2.521 (2026-09-30)
- The sounds MeOS makes itself are written in capitals — **MEW, GONG, SOFT, PURR** — so they stand apart from the system sounds (and PURR from macOS's Purr). The old names Mew, Gong and Soft still work in settings and on ⏰ lines. PURR is now a single breath.

### v4.2.517 – v4.2.520 (2026-09-30)
- **😸 PURR** — a cat purr made by MeOS itself: one breath in and out, about 22–24 throat pulses a second with the throat's resonance, next to 🐱 Mew, 🥊 Gong and 🍦 Soft in the 🔔 list. macOS's own Purr is now shown as 😺 Purr. Both purrs sound once instead of repeating.

### v4.2.514 – v4.2.516 (2026-09-30)
- Cmd+S with nothing new to save now rings **the ⏰ sound you picked with 🔔 in Me Dock**. **Soft**, MeOS's own soft double tone, joins the 🔔 list. `laiMembrane.noChangeSound` can still name another sound (`None` for silence).
- The 🔔 button in Me Dock is now described as what it has become: **MeOS's standard sound** — for ⏰ lines that name no bell of their own, for V-helper, and for Cmd+S with nothing to save.

### v4.2.510 (2026-09-30)
- If the V-helper button is orange but nothing is in the menu bar, one click brings V-helper back instead of switching it off. V-helper now notes why it quit, to find what took it away.

### v4.2.505 (2026-09-30)
- In a very narrow Me Dock, Paste lag, Re-install VSIX and the Navigate Me line field stay inside their frames.

### v4.2.504 (2026-09-30)
- A narrow Me Dock header leaves room between the wrapped rows, and **Re-install VSIX** no longer makes Me Dock jump wide (nor keeps that width after the reload).

### v4.2.503 (2026-09-30)
- Me Dock's header wraps like the rest of Me Dock when it is narrow, instead of letting its buttons overlap.

### v4.2.502 (2026-09-30)
- The version number moves to the bottom-right corner of Me Dock's header, and the file name starts closer to the left edge, so a narrow Me Dock keeps its buttons whole.

### v4.2.501 (2026-09-30)
- **Me Dock's header, redrawn.** The last-saved time sits on its own line under the file name, so the file button keeps its width when Me Dock is narrow.

### v4.2.499 (2026-09-30)
- **The clocks inside the menu-bar menu count down live** while the menu is open, like the one on the menu bar itself.

### v4.2.498 (2026-09-30)
- Locking with 🔐 and mooring with ⚓ switch as cleanly as unlocking: the mark they write is hidden the moment it is written.

### v4.2.497 (2026-09-30)
- Opt-click on 🔐 no longer squeezes 🚢💨/⚓ into "…" for a moment.

### v4.2.496 (2026-09-30)
- Pressing a button on a ⏰ line redraws only that line at once; the full redraw of the note waits 1.5 seconds, so it no longer holds the switch up.

### v4.2.495 (2026-09-30)
- A switched button shows its new face first, before the line is rewritten; 🔔/🔕 writes the new bell before removing the old one.

### v4.2.494 (2026-09-30)
- Pressing a button on a ⏰ line no longer flashes the raw line for a moment: the line switches to raw only when the caret stays there.

### v4.2.493 (2026-09-30)
- Switching 🔔/🔕, 🔓/🔐 or 🚢💨/⚓ changes only the drawing on top; the place you press stays the same, so the line does not jump while VS Code catches up.

### v4.2.492 (2026-09-30)
- The buttons of a ⏰ line are worked out from that line alone, so VS Code gets them at once after a switch and the line no longer jumps for a moment.

### v4.2.490 (2026-09-30)
- A switched button changes in place: the drawing waits until VS Code asks for the new buttons, so the old and the new never show side by side.

### v4.2.489 (2026-09-28)
- Switching 🔔/🔕, 🔓/🔐 or 🚢💨/⚓ no longer makes the buttons jump before they settle.

### v4.2.488 (2026-09-28)
- The buttons on a ⏰ line sit close together again, the pointer turns into the hand over each of them, and ⚓ sinks on its own without lowering the line.

### v4.2.487 (2026-09-28)
- 🚢💨/⚓, 🔓/🔐 and [🔔][🔕] on a ⏰ line work like [−1s][+1s]: a click anywhere on the button counts for that button.

### v4.2.486 (2026-09-28)
- [−1s][+1s] are as wide as the place you can press, and keep a small gap from the text after them.

### v4.2.485 (2026-09-28)
- [−1s][+1s] stay on the text line when the line is taller (⚓).

### v4.2.484 (2026-09-28)
- [−1s][+1s] are as tall as the text, and [−1s] sits on its own place when the sub bell has no name.

### v4.2.483 (2026-09-28)
- [−1s][+1s] are now pressed through VS Code inlay hints, with the familiar buttons drawn on top — a click anywhere on a button counts for that button (the left half used to count for the button before it).

### v4.2.482 (2026-09-28)
- [🔔]/[🔕] no longer break the bell into a stray character when clicked.
- **Me Dock keeps the width you dragged it to** when it is opened again or the window reloads.

### v4.2.481 (2026-09-28)
- The buttons at the head of a ⏰ line — 🚢💨/⚓, 🔓/🔐, [🔔][🔕], [−1s][+1s] — are one row, 3 px apart, and each click lands on the button you pressed (the left 🔔 used to lock the clock).

### v4.2.479 (2026-09-28)
- The [🔔][🔕] buttons at the head of a ⏰ line are shown again (they were hidden together with the bell names).

### v4.2.478 (2026-09-28)
- **[−1s][+1s] sit right after 🔓**, before the list number, and 3 px apart.

### v4.2.477 (2026-09-28)
- **The cycle first, the origin last.** A ⏰ line is now written `⏰ 🔔Gong/🔕Mew ↺↻(3m 1m)×12 2026-09-28 03:30:00p // R 1. // break 1.` — the cycle is what you read, the origin may run off a narrow window. Lines in the old order are still read; MeOS writes the new order whenever it rewrites one.
- **Two bells, main and sub.** The first time of the line with an origin is main, every other time is sub. `🔔`/`🔕` decide only the warnings (1 minute, 30 s, 10 s before a time ends); every time rings its own sound **once as it begins**. Two buttons [🔔][🔕] on the line switch them; the sounds are named in the raw line (or numbered — `🔔3/🔕5` — and written down as names).
- The messages are hidden on the line; the running one shows as an orange tag on the badge line — `⏰ 2.53 0.07 | [R2]/12`.
- Gone: counted bells (`🔔Gong×`), a list of sounds per count (`🔔15/11/6`) and `🔕` per message — replaced by the two bells above.

### v4.2.463 – v4.2.468 (2026-09-27, evening)
- **Opt+click ⏸️ holds a clock and moves its schedule back.** A clock with an origin keeps its schedule when you stop it; Opt+click ⏸️ holds it instead, and ▶️ goes on with the origin moved back by the time it was held — every remaining round and bell moves with it. It works across closing the editor.
- **`+4s` after the origin** moves it by that much when the caret leaves the line (`-30s`, `+1m30s`, `+2h` too), like `~date` turning into `×N`. `p`/`f` is written again for the new time.
- **[−1s] / [+1s] buttons** right after the origin of a clock with an origin nudge it by a second (**Opt+click**: ten seconds). Presses add up — the running total shows beside the buttons — and are written once, three seconds after the last press, so the countdown never stutters.
- **[🔔] / [🥊] buttons, one per message**: 🔔 keeps that time's warnings (1 minute, 30 s, 10 s before it ends); 🥊 writes `🔕` to drop them (adding `🔔Gong×` to the first time if no counted bell is there). `🔕` now drops only the warnings — the whistle at the end of a time still sounds. The message template (`R1.`) is hidden and the running time shows its count on an orange tag.
- **Me Dock, rearranged.** Header, Format Me, Hyper IDX, Current Me with Encrypt Me, 🐙 Push, Edit Me and Navigate Me stay at the top; the **Timed Me-System / Hyper TOC** row stays right under them, and only the ⏰ panel and the Hyper TOC list scroll. The parts that grow and shrink are at the bottom, so nothing above them moves. Hyper TOC's ⬇️ and ＋ moved to the Hyper TOC name row.

### v4.2.459 – v4.2.462 (2026-09-27, afternoon)
- **⏭️ Pass the next** at the top of the menu-bar ⏰ skips the next bell of the nearest clock without a sound: a repeat moves on to its next turn, the last turn of a `×N` or a one-off clock is marked done, a row hands over to its next line. **↩︎ last passed** brings it back while its time is still to come. It works with VSCodium closed too — V-helper moves on by itself, and VSCodium picks the pass up when it opens.
- **The top of Me Dock stays put.** The title row and **Format Me** stay at the top while you scroll, and Format Me now sits above the ⏰ row, so opening the ⏰ panel no longer moves the buttons you use most. They follow Me Dock's size like everything else.
- README: the v4.2 hero image, and the new features above.

### v4.2.449 – v4.2.458 (2026-09-27, morning)
- **A vertical line at the wrap width.** Changing the wrap width (the knob, or ↻ through the three presets) moves a thin line to the same column, so you can see where a line will break — Japanese text breaks at the same line, with about one character for every 1.7 half-width ones.
- **Last bell drums.** Click the year, month or day of **Last bell** in the ⏰▾ panel and the same three drums as **Date** open under it. Roll them to the day the routine should end, and the count becomes the largest `×N` that does not run past it (the `~date` rule). **Opt** while rolling the year steps through the decades. Click the `×N` of Last bell to go to the count in the box, with its drum.
- The count drum under the Repeat box follows `×N` when Last bell changes it.
- `~date` also accepts an end date that has already gone by (it is compared with the origin, not with today).
- **Set** adds the membrane's badge line when it is missing, so the countdown has its place.
- Typing a date into **Starting point** now sets the origin, just as rolling the drums does.

### v4.2.435 – v4.2.448 (2026-09-27, early morning)
- **A bell for every time.** In a one-line routine, add `🔔` and a sound's name or its number in the 🔔 list after each `//` message: `🔔15/11/6` takes the next sound on every count, `🔕` keeps that time silent, and **Set** writes numbers down as names so the line rings the same on any machine. `🔔Mew×` announces the round when it starts — once for round 1, twice for round 2.
- **🥊 Gong**, a new bell made from measurements of a real gong. The boxing preset uses it to start each round and stays silent inside the round.
- Editing a ⏰ line by hand keeps its bells and messages; **Cmd+S** re-reads the clocks at once.
- The Date drum no longer jumps to tomorrow when the panel opens.

### v4.2.409 – v4.2.434 (2026-09-25 → 26)
- **Three presets in the ⏰▾ panel**, stepped through with **↻** on the Repeat box: 🍅 Pomodoro (`(25m 5m)×4` then a `(10m)×1` break, handing over round and round), 💧 eye drops (every 8 hours, two drops 5 minutes apart — the second clock at ⚓ anchor) and 💓 an hour of boxing `((3m 1m)×5)×3`. One line in the box is one ⏰; the caret lands on the last `×N` with its drum.
- **One message per time** in a one-line routine: `((25m 5m)×4 10m)×5 // 🍅… // ☕… // 🛋… // 🏁…`. A `1.` inside a title is a slot for the round number.
- **Independent or linked.** A clock with an origin keeps its own time; only clocks without one hand over to each other.
- The panel shows each line exactly as it will look in the editor, with its 🚢💨 / 🔓 buttons, and is laid out Starting point → Tag → Last bell → Repeat.
- Fixed: a finished membrane folding by itself; the second line of a two-line preset not being written.

### v4.2.363 – v4.2.408 (2026-09-24 → 25)
- **V-helper**: the menu-bar ⏰ lives on when VSCodium is closed — it starts and quits the app like the Dock, and **Quit V-helper for VSCs** stops it for VS Code and VSCodium together. Each editor gets its own V-helper: **purple for VS Code, orange for VSCodium**.
- **🔔 bell picker** beside the 🎨 Theme button (↑/↓ to hear, Enter to keep). **🐱 Mew**, a kitten's call made by MeOS from a real kitten's measurements, is the new default bell; it calls every 1.35 s with 1/f fluctuation in loudness.
- **Roll ×N → last day** with the wheel in the ⏰▾ panel; a **count drum** (±10) appears under the Repeat box when the caret is after a `×`.
- **read ⏰** reads the clock on the caret's line (title, number, ⚓ included) and **Set** rewrites that same line. Set is allowed only on a closing ▲ line or just below the ⏰ lines.
- Strikethrough and highlight on a multi-line selection wrap each line.
- **🐢 Paste lag ✅** shows when VSCodium's Markdown Language Features is already off for the workspace.

### v4.2.339 – v4.2.362 (2026-09-24)
- **Calendar repeats**: `↺t1,3` (first and third Thursday), `↺t` (every Thursday), `↺MWF`.
- **The last day of a `×N` clock** is shown on the badge line (5 seconds after a change while running, all the time while paused).
- **Date & Count**: write `~` and an end date instead of `×N`; MeOS writes back the largest `×N` that fits.
- With VSCodium closed, linked clocks still hand over, and titles count up ("Eye drop # 2").
- **Me Dock in ten sizes** (60–80 % in eight steps, then 90 % and 100 %) with a small `n/10` box; the **A** button shows whether it sizes Me Dock only or the text too.
- **📦 Re-install VSIX** for everyone; **Reveal in Finder** from the recent-files list; a soft sound when Cmd+S has nothing to save.
- Fixed: clicking the end of a very large membrane jumped to its top (fold regions over 5000).

### v4.2.304 – v4.2.338 (2026-09-23)
- **The menu-bar ⏰ keeps working after you close VSCodium** (the first V-helper): it counts, rings, and when a bell is due it wakes VSCodium and warps you to the membrane.
- **⚓ Anchor**: a clock that rings without taking you to its membrane. Each ⏰ line has a 🚢💨 / ⚓ button; the menu bar turns blue while an anchored clock is next.
- **Opt+click** the menu-bar ⏰ to go to the membrane it shows; **last stopped** brings back the clock you stopped last; the menu lists your **Tag & Go** rooms.
- A classic macOS hand tilted 22.5° joins the pointer choices (BTRON, macOS 22.5°, OS).
- Undoing a select-all cut puts the bookmarks (F · 🔖 · 💤 · 🏠) back on their lines.

### v4.2.254 – v4.2.303 (2026-09-20 → 21)
- **Code blocks on a sheet of paper**: a fenced code block is drawn as one cream sheet, like `inline code`, so quoted notation stays text and is never run.
- **Quotes like a book** (indent, large quotation marks, the source aligned right) and **GitHub Alerts** (`> [!TIP]` …) in a light box.
- 🔐 can be removed with **Opt+click**, and a stopped clock really stops.

### v4.2.216 – v4.2.253 (2026-09-19)
- **`inline code` on a cream plate**; a file name in inline code gets a 📄 tag.
- **🔓 → 🔐 lock** on a ⏰ line: it can be neither stopped nor deleted until it rings.
- **🎨 Theme button** in Me Dock: ↑/↓ to try a colour theme, Enter to keep it.
- The first row of Me Dock reads **Timed Me-System: ⏰ … Hyper TOC: 📑**; H-TOC opens and closes in place and starts closed.
- Format Me tips appear in full for 20 minutes after their first showing each day, then stay short.

### v4.2.185 – v4.2.215 (2026-09-18)
- **Running clocks on the macOS menu bar**, with a menu to warp to any clock, the spells (Raw on/off, Me Dock, previous/next heading).
- The ⏰ title is shown in the status bar in its own colour, split from the countdown and the `+N`.
- ✅ at the head of a heading or list item is stamped again, and list items gather their FC lines like tables.
- Wrap-width knob: finer control, default presets 48 / 80 / 100.

### v4.2.118 – v4.2.184 (2026-09-15 → 17)
- **Your own pointing hands**: BTRON and classic macOS hands (pointing, open palm, grip) drawn for MeOS, at the size of the OS pointer, with the hot spot where the finger points.
- **Drag H-TOC tabs** to reorder them (palm to press, grip to move, a white line where the tab will land).
- **Wrap width knob** in Me Dock: drag or type, the text re-wraps as you move; **↻** steps through three presets (red, blue, green).
- **Bird-EV** handles membranes with hundreds of headings and folds child membranes to one line.
- Only the running ⏰ shows its title on the line; tips grow from the pointer everywhere in Me Dock.

### v4.2.117 (2026-09-15)
- **Each hand has its own button colour.** The pointer-hand switch stays cyan for the BTRON hand, turns Aqua blue for the classic macOS hand, and neutral grey for "OS" (the hand differs from one operating system to the next).

### v4.2.114 (2026-09-15)
- **👻 stays on the strikethrough button when you cycle its colour.** Pressing ↻ on the strikethrough button wrote `~~` straight onto it, wiping out the 👻 that says the next strike will hide the text. It now redraws the button the one way it is always drawn, so 👻 stays.
- The pointer-hand switch sits a little higher, closer to the file button.

### v4.2.113 (2026-09-15)
- **Three hands to compare.** The switch under the file button now cycles through the BTRON hand, the slim classic macOS hand, and the hand your operating system shows today (the button reads "OS" for that one). Click to move to the next and hover to see it.

### v4.2.112 (2026-09-15)
- **The macOS hand, as it used to look.** The pointing hand in macOS's own help pages is slim; the one macOS actually shows today is bulky. The macOS choice in Me Dock now uses a slim classic hand drawn for MeOS by LAIxai, so the comparison with the BTRON hand is between two well-drawn hands. The switch button shows it too, in place of the word "macOS".

### v4.2.110 (2026-09-15)
- **Pick the hand right in Me Dock — one button.** Under the file button, a single button shows the hand in use: the BTRON hand or the macOS hand 👆. Click it to switch to the other; hover over it and the pointer is that hand. It only changes the hand over things you can press — everywhere else the pointer stays as it is.

### v4.2.108 (2026-09-15)
- **Choose your hand: BTRON or macOS.** A new setting, `laiMembrane.pointerHand`, switches the hand MeOS shows over things you can press between the BTRON pointing hand (the default) and the standard macOS pointing hand. The change applies at once, in the text and in Me Dock, so you can flip back and forth and see the difference for yourself — the BTRON finger points up and to the left, and what you are about to press stays in view.

### v4.2.104 (2026-09-15)
- **A tighter Me Dock header.** The file button sat too far in and too far down. Its indent is now half what it was, and the Paste lag button no longer takes a line of its own: it stacks above 📦 Re-install VSIX at the right of the file row, so the file name moves up closer to the title.

### v4.2.103 (2026-09-14)
- **The Paste lag button is always there.** A setting you can only see when conditions line up is a setting you forget exists. The button now stays under Standards in every file. While Markdown Language Features is running it is bright; once you have turned it off it is faded — and clicking it still takes you to the extension, so you can turn it back on and compare.

### v4.2.102 (2026-09-14)
- **"Paste lag in 200k–300k line files?"** A lifelong diary kept in one file can grow past 200,000 lines. At that size a single paste can freeze the editor for ten seconds or more — and the cause is not MeOS but Markdown Language Features, built into VSCodium, which re-reads the whole file after every change. When the file you are in is that large and that extension is running, Me Dock shows this button under Standards. It takes you straight to the extension; press the gear and choose Disable (Workspace). Once it is off, the button goes away. MeOS keeps working without it; you lose Markdown preview and link checking.

### v4.2.101 (2026-09-14)
- **The 🔴 / 🟢 jump pairs are retired.** Their job was taken over by Current Me long ago, but MeOS still looked for a pair in the whole file after every change and cursor move — a real part of the delay after pasting into a very large file. MeOS no longer looks for pairs, and Add to Hyper TOC no longer writes a 🔴 pair when pressed on a membrane name in the text; it just adds the membrane. Old pair markers already in a file are left as they are, still hidden.

### v4.2.100 (2026-09-14)
- **A chain no longer waits forever.** When the next clock in a chain is marked ⏯️ (wait for a click) and nobody clicks for five minutes — the same five minutes after which a ringing bell gives up — MeOS skips that clock and hands the turn to the one after it. In a chain of two, that means the first clock starts again.

### v4.2.99 (2026-09-14)
- **Less work after every change in very large files.** Whenever the cursor moved or the screen was redrawn, MeOS checked the whole file to confirm that there was no active 🔴 or 🟢 jump pair — and in a 240,000-line diary, with no pair, that meant reading every line twice, again and again. It now remembers the answer for each version of the file and reads it only once per change.

### v4.2.96 (2026-09-14)
- **Numbered lists show their numbers.** A plain `1. 2. 3.` list with nothing else on its lines was drawn with bullets (•) instead of numbers. MeOS now numbers it by its order, whatever digits were written — `1. 2. 3.` and `1. 1. 1.` both read 1, 2, 3.
- **Less waiting in very large files.** In a 240,000-line diary, headings and other drawing could lag by several seconds. VSCodium's own profiler named MeOS: eight scans over the whole file ran on every redraw, each asking the editor for every line one by one, and each of those requests builds a small object. Hundreds of thousands of them per redraw kept the memory collector busy. Those scans now read the lines MeOS already keeps cut up for the current version of the file.

### v4.2.95 (2026-09-14)
- **Pressing ▶️ or ⏸️ also silences a ringing bell.** Stopping a clock while its bell was ringing stopped the numbers but not the sound, until you pressed ⏰ as well. If you are touching the clock, you have already noticed it.
- **The note after ▶️ / ⏸️ appears once.** It showed after every press; once you know what the buttons do, that is just in the way. It now appears the first time you press one in each session, and says both things at once: a stopped clock goes on from where it stopped, and Opt-click starts it again from zero.

### v4.2.94 (2026-09-14)
- **After you press ▶️ or ⏸️, a short note says what just happened and what else you can do.** "⏸️ Stopped. Click ▶️ to go on from here — or Opt-click ▶️ to start again from zero." It appears only after the press, so it never covers the button you are about to click, and it goes away on its own. Hovering over the button without pressing still shows nothing.
- **"Opt", spelled out.** Wherever MeOS told you to hold the Option key, it showed the ⌥ symbol, which many keyboards do not print on the key. It now says Opt.

### v4.2.93 (2026-09-14)
- **The heading button stays on the level you chose.** Cycling it quickly — ###, #, ## — could leave it showing # again. Every press saves the choice, and a refresh from MeOS that happened to be sent just before the last save arrived was putting the previous level back. Saves are now numbered, and a refresh older than the panel's latest choice is ignored.

### v4.2.92 (2026-09-14)
- **A clock aimed at the future shows only where it is going.** When MeOS has written both the target and the moment it started counting (`10:06f/09:07:37p`), the drawn line now shows just the target, `10:06f`. Both stay in the text, and both appear when the cursor is on the line.
- **⌥ Option-click ▶️ or ⏸️ to start again from zero.** For a clock with no starting time written on it, an Option-click throws away where it had got to and counts from now — running or stopped. A clock with a start time keeps its schedule. Deleting the `v…` from the line and pressing ▶️ still does the same thing.

### v4.2.91 (2026-09-14)
- **Give each ⏰ a title, right on its line.** Write it after `//`: `<!-- Mew!UFC ⏰ ↺↻(5m)×2 // eye drops, 1. of 2 -->`. When that clock rings, the title is what the status bar says instead of the membrane's long name, and a `1.` inside it becomes the round number. The title travels with the clock — copy the line and the title comes too. Until now `//` was not understood, and the 5 in "5-minute timer" could even end up read as part of the clock.
- **The separate message lines are retired.** The comment lines stacked under a chain of clocks, matched to the clocks by their order, are no longer read; a title on each clock says the same thing without anything to count. Old message lines stay in the file as plain comments.

### v4.2.90 (2026-09-14)
- **Start a stopped clock from the beginning.** A clock with no starting time picks up where it stopped — that is what the `v…` MeOS writes on the line is for. Delete that `v…` and press ▶️, and it now starts again from zero. Until now MeOS also kept the starting moment in memory, so deleting the text changed nothing.

### v4.2.89 (2026-09-14)
- **A one-off clock can start in the past.** Pick a date that has already gone by, leave Repeat off, and press Set: the clock counts up from that moment, as a stopwatch that never rings. Pick a date still to come and it counts down to it, as before. The dial decides which — there is nothing else to choose. Written by hand, `⏰ 2026-09-13 20:00 ↻` now does the same, instead of showing ⚠️.

### v4.2.88 (2026-09-14)
- **Set ⏰ lights up as soon as you change the time.** Turning the dials with the wheel or by dragging, or typing a time into the box, did not count as a change — only clicking a number did — so a plain date-and-time clock could not be set until you flicked Repeat on and off. Every way of changing the time now counts.

### v4.2.87 (2026-09-13)
- **`×N` now repeats the one thing just before it.** `5m×2` and `(5m)×2` always meant the same when written on their own, but inside a sequence they came apart: `(8h 5m×2)` was read as "8h then 5m, twice, then stop", while `(8h (5m)×2)` was "8h, 5m, 5m, forever". A part that means one thing alone should mean the same thing inside something bigger, so both now read as 8h, 5m, 5m, repeating. A clock that is only `5m×2` still counts two rounds and stops. Old lines written with `/` (`3m/1m×3`) keep the meaning they were written with.

### v4.2.86 (2026-09-13)
- **The hand shows on Today in Hyper IDX too.** Today showed a text cursor, as a hint that a double-click lets you type a date. But a single click is what most people do there, and the white ring around the button already says it can be typed into — so it now shows the hand like every other button.

### v4.2.85 (2026-09-13)
- **A larger hand for larger pointers (trial).** macOS's Pointer size setting enlarges the MeOS hand too, but it was stretching a 48 px picture and the lines went blocky. The hand now carries a 96 px drawing for Retina screens, in the hope that macOS enlarges from that instead.

### v4.2.84 (2026-09-13)
- **The hand is used exactly as drawn.** MeOS no longer adds a white edge or extra room around it; the picture already has what it needs. The only change is one transparent row on the Retina version, so that it is exactly twice the size of the standard one.

### v4.2.83 (2026-09-13)
- **The hand is solid white inside again.** See-through looked clever and turned out to be invisible: over a dark strip the hand melted into the background and you could no longer tell where it was pointing. LAIxai redrew it with a white palm; the outside stays transparent, with the white edge around the lines so the black cuff still shows on dark themes.

### v4.2.82 (2026-09-13)
- **You can see through the hand.** The inside of the hand is transparent again, as it was drawn, so the text under the pointer stays readable. To keep the lines from sinking into a dark theme, each line now has a thin white edge on both sides instead of the whole hand being filled in.

### v4.2.81 (2026-09-13)
- **The MeOS hand is now drawn by MeOS's author.** Two attempts by the code were not good enough; this one was drawn in Affinity by LAIxai — the BTRON selection finger, pointing up and to the left, with the black cuff. MeOS only makes the outside of the picture transparent, adds a white rim for dark themes, and gives it a pixel of room. 26×22, with a 2× version for Retina.

### v4.2.80 (2026-09-13)
- **The MeOS hand, redrawn as line art.** The first drawing was made by outlining a filled shape, and it came out lumpy. The hand it pays homage to is a line drawing, so this one is too: one-pixel lines placed by hand, then filled — a squared fingertip, three knuckles with the creases between them, the finger's lower line running on into the palm, a folded thumb, and the black cuff. 24 px, doubled pixel for pixel on Retina so it stays a bitmap hand.

### v4.2.79 (2026-09-13)
- **MeOS has its own hand.** Everywhere MeOS shows a hand — ▼ and ▲ on a membrane, ▶️ and ⏸️ on a clock, the 🟢 and 🔴 buttons, and every button in Me Dock — it is now one hand, drawn for MeOS: a finger pointing up and to the left, three knuckles, a folded thumb, and a black cuff at the wrist. It is a homage to the pointer of BTRON (and its descendant, Cho-Kanji), where the cursor was a hand long before it was anywhere else. Drawn from scratch rather than copied, with a white rim so it reads on dark themes too. Where an image cursor cannot be shown, the system hand takes over.

### v4.2.78 (2026-09-13)
- **📦 Re-install VSIX finishes on its own.** After you picked a `.vsix` in Finder, a notification still asked you to press Reload Window. Picking the file already says what you want, so MeOS now reloads the window straight away and shows the file name in the status bar for a moment.

### v4.2.77 (2026-09-13)
- **A clock with no starting time now survives a restart.** Its starting moment used to live only in memory, so reopening VSCodium put it back to zero. MeOS now writes it on the line, marked with a leading `v` for *virtual*: `⏰ v2026-09-13 09:40:12 ↻1m ×1` while it runs, `⏰⏸ v2m25s ↻1m ×1` while it is stopped — the stopped form holds how far it had got, because a starting moment would drift for as long as it rests. A clock with a real starting time is written exactly as before, with no `v`.
- **The `v` is only there while it has a job.** It goes when the clock finishes (✓) or hands its turn on; the next time its turn comes round, that moment is its start. MeOS writes it only when the value changes, so writing it does not set off another write.

### v4.2.76 (2026-09-13)
- **Where the hand shows, a press works — all of it.** The hand covers the ▼ and the first letter after it, but a press only counted on the left half of that letter. It now counts on the whole width the hand covers. Same for ▶️ / ⏸️.
- **Press ▼ again without moving the mouse, and it answers.** After opening a membrane the text cursor stayed exactly where you clicked, and the editor only reports a click when the cursor *moves* — so a second click on the same spot went unheard. Folding already moved the cursor aside, which is why it worked sometimes and not others. Both now park the cursor at the start of the line. ▶️ / ⏸️ too.
- **A slow fold no longer swallows the next click.** A short guard after each press, meant to ignore the cursor movement the press itself causes, was also throwing away a real click that arrived just after a slow fold. A mouse press on ▼ is now taken before that guard.

### v4.2.75 (2026-09-13)
- **The cursor turns into a hand over ▼, ▼▲ and ▲ too.** The same signal ▶️ and ⏸️ got in v4.2.74, on the other thing in a note you press. The hand covers exactly the columns a press lands on — the whole mark, from the start of the line — so if the pointer changes, the fold will answer. Lines shown raw draw no mark, and get no hand.

### v4.2.74 (2026-09-13)
- **The cursor turns into a hand over ▶️ and ⏸️, and the tooltip is gone.** A tooltip appears where your pointer is, which is the one place it must not be when the pointer is on a button — the explanation covered the thing it was explaining. The pointer shape says the same thing, covers nothing, and needs no words: if it changes, the button has you. ▼ keeps its tooltip, because what ▼ does is not written on it.

### v4.2.72 (2026-09-13)
- **A clock with no starting time picks up where it stopped.** Stop it at 0.35 left, come back an hour later, press ▶️ — it says 0.35. The moment it began is held in memory rather than written down, so when you press again MeOS moves that moment forward by exactly as long as you were away. A clock that *does* have a starting time written on it still keeps its schedule: an appointment does not move because you looked away. That is the whole difference between the two, and it now shows in the one place it matters.

### v4.2.71 (2026-09-12)
- **Stop a clock and its numbers stay where they were.** Until now the badge line went back to showing the badge the moment you stopped, and the reading you were watching vanished. It now holds the last reading, still. What is remembered is not the text but the three things the text was made from — when it was due, what the time was, and what MeOS had noted about the round — so the stopped line is drawn by exactly the same code as a running one. One way of drawing, two states.

### v4.2.70 (2026-09-12)
- **The 📦 button takes MeOS's own yellow.** Brighter, as asked — and taken from the yellow MeOS already uses for highlighting rather than mixed fresh, so "MeOS yellow" keeps meaning one colour.

### v4.2.69 (2026-09-12)
- **📦 Re-install VSIX, in yellow.** The button said only "Re-install", which could be read as reinstalling the editor itself. It now names the thing it installs — the `.vsix` file you see in Finder, rather than "VSX", which is the name of a store. Yellow, because a tool for the person building MeOS should not look like the controls everyone else uses.

### v4.2.68 (2026-09-12)
- **📦 Re-install opens the folder and lets you choose.** v4.2.67 picked the newest build for you, which quietly closed the door MeOS keeps open on purpose: every old build is kept so a regression can be walked back through them. A button that only ever installs the newest one takes that away. It now opens a picker at your `.vsix` folder — newest, oldest, whichever you are chasing — and installs what you point at. It sits under the Standards switch, at the right edge.

### v4.2.67 (2026-09-12)
- **A 📦 button for the person doing the building.** Tell MeOS where your `.vsix` files live (`laiMembrane.devVsixDir`) and Me Dock grows one button. Leave the setting empty — as everyone but its author will — and nothing is added to the panel at all.

### v4.2.66 (2026-09-12)
- **Pressing the button no longer opens the line up.** A press is a press, not a visit — the line stays as it was drawn, so you can press again straight away. The ▼ was taught this in v4.0.362; the new button now rides the same part rather than a copy of it.
- **The red `⏸` is gone from the drawn line.** The button already says the clock is stopped, and saying it twice costs a mark. `⏸` stays written on the line, so a stopped clock is still stopped tomorrow — you just see it in the raw text rather than painted red.
- **Where it stopped is shown at the end of the line: `×1/2`.** It used to be a number beside the `⏸`, and before that it was borrowed onto the badge row above. It now sits where the same count sits while the clock runs, so your eye does not have to move.
- Raw lines get nothing at all now — no colour, no added mark. A line shown raw is there to be edited.

### v4.2.65 (2026-09-12)
- **Every clock now carries one button, and it shows what pressing it will do.** Running, it is `⏸️`; stopped, it is `▶️`. Press to switch. Nothing new was built for this — MeOS has done exactly this with the lock since v4.1.64, writing `🔒` on the line and only drawing `🔓`. Here the line carries `⏸` when you stop it, and the button is drawn.
- **The mark that says "wait for me when your turn comes" is now `⏯️`.** It was `▶️` for a day. Once `▶️` became the button that starts a clock, one shape would have meant two things on the same line. `▶️` written by yesterday's version is still read, so nothing already written stops working.
- A clock with a starting time written on it keeps its schedule across a stop: press `▶️` again and it shows the next bell counted from that starting time, not from when you pressed. One without a written start — the second in a chain — begins when you press. That is the difference between an appointment and a stopwatch, and it needs no explaining beyond this line.

### v4.2.64 (2026-09-12)
- **The ▼ is now as wide to click as it looks.** 1141 recorded clicks on membrane lines said it plainly: presses landed a column or two either side of a target six columns wide, and the ones that fell to its left missed even though they were on the glyph. On a decorated line everything from the start of the line to the membrane name is hidden or is the ▼ itself — it all draws as that one mark — so all of it now counts as pressing it. The name keeps every one of its own columns.
- **`▶️` is a button.** The clock waiting for you has the mark, and the mark is where you press: click it and that clock starts counting from now. It reads the same way the ▼ does, from the start of the line through the mark. The bar's "— click" lives in memory and is gone after a restart; `▶️` is written on the line, so the way back is still there next week.
- The click measurement had been reporting against a rule one column wide while the real test was six. It now asks the same question the press does.

### v4.2.63 (2026-09-12)
- **A chain now runs straight through, and `▶️` is how you ask it to stop and wait for you.** Two clocks written one under the other simply follow one another, which is what putting them in a row already looked like it meant. Mark the second one `▶️` and it waits until you press — for the things you have to actually do before the next stretch of time means anything. Eye drops: the five minutes start when the drop goes in, not when the reminder rang.
- **One mark decides, wherever the turn is passed.** A turn passes at two moments — the bell, and the end of `×N` — and each used to decide for itself, so whether you were asked to press depended on which one you happened to hit. Both now read the same mark on the clock receiving the turn.
- `▶` is read as well as `▶️`, and `▶️` is what gets written: the plain `▶` already belongs to the reference mark `▶◀`, and the coloured one cannot be mistaken for it.

### v4.2.62 (2026-09-12)
- **A clock's reading is no longer written back into what MeOS remembers.** Lines are parsed once and kept for as long as the file is unchanged, so the same objects come back on every sweep. When a chain's next clock began, MeOS filled in the moment it started — "just for this sweep", except the object outlived the sweep. Next time round, the line looked as though a starting time had been written on it, and the routine that marks a written starting point with **p** duly wrote one: the `1.p` that kept appearing was MeOS writing it, every time. Each sweep now works on its own copy, so "just for this sweep" is true.
- **The turn now actually passes.** The moment a chain's clock began was kept beside the running timer, and ringing clears that, so every ring started the count again from zero — the round stayed at 1 of 2 forever and the next clock never got its turn. The starting moment now lives until the turn passes, which is what it was always meant to mean.
- **The two faces show two numbers again.** Remaining and elapsed are worked out from the length of one round, and the length was looked up by matching the starting time on the line — which a chain's next clock does not have. Without a length there is nothing to subtract from, so both faces fell back to showing the remaining. They read `A` and `B` again, and `A + B` is one round.

### v4.2.61 (2026-09-11)
- **The clock waiting its turn now shows its numbers too.** Which line of a membrane is the one actually running was decided by comparing the starting time on the line with the one MeOS armed. That works until the clock has no starting time written — the second in a chain begins when its turn comes, so the line says `1.` while MeOS holds the real moment in memory, and the two can never match. So the badge row stayed blank and the step being counted never turned white, though the clock was running fine. A clock with nothing written to compare is now recognised by its line instead, which is what MeOS knew all along. Drawing the numbers and colouring the step both ask the same one question.
- `1m×2` and `(1m)×2` are the same thing. Brackets are only needed around two or more steps — `(3m 1m)×2`.

### v4.2.60 (2026-09-11)
- **Correction to v4.2.59.** That entry said a bell was ringing from the previous copy of MeOS, left behind by an install. That was wrong. The bell came from a test harness left running outside the editor entirely, which is why reloading the window never stopped it — reloading replaces the editor's extensions, not another program's sound. Nothing was wrong with the extension's shutdown in the way described.

### v4.2.59 (2026-09-11)
- **MeOS puts out its own fires before it leaves.** Install a new version and the editor shuts the old copy down and loads the new one in the same process — but shutting down only cleared decorations, never the repeating beats a running clock had started. Each install could leave one beating. They are all cleared on the way out now. (This was written as the cause of a bell that would not stop; it was not — see v4.2.60. It is still worth doing.)

### v4.2.58 (2026-09-11)
- **Clocks now have a main tap, and stopping them all closes it.** Stopping "everything running" was never enough: a long diary quotes hundreds of clocks, MeOS reads a quoted one as real, and the very next sweep armed a fresh batch — so stopping them one at a time, or even all at once, could not keep up. **MeOS: Stop all clocks** now turns clocks off altogether: nothing is armed, however many are written, until you turn them back on. The status bar says `⏰ off`, and that same square is the way back — click it, or run **MeOS: Turn clocks back on**. The setting outlives a reload, because "stop them" should only have to be said once.

### v4.2.57 (2026-09-11)
- **A clock with no time left to run can no longer ring.** The wake-up that a running clock schedules works out how long is left by asking what time the clock is due. Erase that answer and the sum comes out hugely negative, which reads as "the time has come" — so the bell rings, and rings again. v4.2.56's stop-everything erased exactly that answer while leaving the wake-ups in place, which is why stopping them all set every one of them off. A wake-up whose clock is no longer due now simply goes away. Wherever the record is cleared from, the bell stays silent.
- **Stop all now clears the wake-ups too, and silences the bell last.** It swept the clocks it could see and left the rest; it now cancels every pending wake-up, then quiets the bell, so nothing fires behind the sweep.

### v4.2.56 (2026-09-11)
- **Stop all running clocks, in one go.** There was a way to stop one clock and no way to stop them all, so when a file holds many — a long diary quotes plenty of past clocks, and MeOS reads a quoted one as real — stopping them one at a time cannot keep up. Run **MeOS: Stop all running clocks** from the Command Palette: the bell stops, every armed clock is dropped, and each one is written ⏸ on its line so it stays stopped after a reload. Only the clocks actually running are touched; the ones merely written stay as they are. Nothing is deleted — the time stays on the membrane, so ticking one in the ⏰ list brings it back.

### v4.2.55 (2026-09-11)
- **A missing full stop no longer kills a clock.** In a chain, the clock waiting its turn is written as its display number alone — `1.` — and that means "no starting point, begin when the turn comes". Something downstream dropped the dot, leaving `1`, which is not a time and is not a number-with-a-dot either: the clock stopped with a ⚠️ and would not start. Having no starting point now has one answer whatever it looks like on the line — empty, `1.`, `1)`, `1`, or `1.p` — but only inside a chain. On a lone clock a stray `1` is still what it was: the remains of a deleted ⏸, and still worth a ⚠️.
- **A clock showing ⚠️ is never secretly running.** The mark said stopped while the bell rang every minute, and nothing on screen could stop it, because the timer armed under the old reading outlived the line that stopped making sense. A line MeOS cannot read now has its timer dropped in the same breath as the mark goes up.
- **The clock log now names the line it was told to write.** It printed the first clock of the membrane while writing the second, which hid which line each write landed on.

### v4.2.54 (2026-09-11)
- **The starting point MeOS keeps in memory is no longer written down.** v4.2.53 decided that a clock with no starting time must not be given one — and then the lettering added the same day wrote a **p** onto it anyway, leaving `1.p` on the line. Read back, `1.p` is not a time, so the clock stopped with a ⚠️ and never ran again. A starting point held in memory is not text, and nothing is marked onto it. Lines already carrying that stray **p** are cleaned up the first time they are read.
- **A clock with no starting time now keeps the one it was given.** Working out the starting point happened *after* the check for "is this already armed", so the check compared an empty time against the one in hand and re-armed on every pass. A one-minute timer never advanced a second. The starting point is now settled first, and the same value goes into both places.
- **The bar says what the next clock is.** After three minutes it reads `⏰ 目薬の時間です — click to start 1m timer`, and it blinks yellow while it waits, so you can see from across the room that a click is owed.
- **Message lines belong to the membrane, not to the clock above them.** A line that never folds (UFC) breaks a run of comment lines in two — that is how it stays in view — but it was also being taken as the *owner* of everything below it. So the messages under a second clock opened only when the caret sat on that clock's own line, not when it was on the membrane. The fold still stops at the same place; only the question of who owns the lines has changed.

### v4.2.53 (2026-09-11)
- **A clock with no starting time is no longer given one.** Since v4.2.33 MeOS wrote the moment such a clock began into its line. Around a loop that was fatal: on the second turn the written moment was already past, its rounds long spent, and the clock was read as finished before it could run. Having no starting time is what that clock *is* — it begins when you click — so writing one erased the very thing that made it work. The moment is now held in memory alone and let go when the turn passes.
- **A starting point that has gone by now says so.** Read the raw line `2026-09-11 00:54` and nothing tells you whether that time is still ahead or long behind — you would have to check the clock. Written as `00:54p` it reads in one character. The letter is added when the clock is armed, once, with nothing swept.
- **A pair whose goal has passed is folded back into one.** In `2027-09-09 15:30f/2026-09-10 09:29p` the **p** is only there to keep the stopwatch honest across a restart while the goal is still ahead. Once the goal is behind, that job is done: what remains is a starting point, and it is written `2027-09-09 15:30p`.

### v4.2.52 (2026-09-11)
- **v4.2.51 went too wide, and cost too much.** It kept the message lines open along with the clocks, and it worked out what to keep open by scanning the whole document for clocks — from inside the routine that decides folding, which since v4.2.44 runs on every redraw. On a long diary that stopped the editor for five seconds at a time, which is why counting down appeared to halt. It now looks only at the lines a fold would actually hide, and only at lines carrying a ⏰. Clocks stay in view; the lines they say fold as they always did.
- **The number in front of a clock is drawn from its place in the stack.** Write `1.` on every line and the screen reads 1., 2., 3. — counted upwards from the line itself, without reading the rest of the file, and drawn over the text rather than into it.

### v4.2.51 (2026-09-10)
- **While a membrane still has a clock to come, its whole stack stays in view.** The badge, the clock running, the ones waiting, the lines they will say — they are one thing, and reading half of it tells you nothing, so none of it folds any more, wherever the caret happens to be. What folds is what always folded: the notes inside the membrane. Once every clock there has finished, the stack closes as before and the membrane alone is left.
- This also settles the odd folding seen when a chain came back round to its first clock — there is no longer a fold there to go wrong.

### v4.2.50 (2026-09-10)
- **A membrane's clocks now hand over to one another, and come back round.** When one rings, the bar at the bottom says its line and offers a click — the same place, and the same shape, as *⏰ ringing — click to stop* and *↩ Back*. Clicking starts the next clock; when the last one has run out its rounds it hands back to the first without being asked. Nothing is marked finished on the way round: a clock reached from a starting point keeps its own reckoning, so a late start never moves it.
- To say this, a clock can now be **waiting** — folded, but not finished. Which is folded and which is not was the same decision as which had finished; they are now two.
- A membrane with a single clock behaves exactly as before, finishing with a ✓.

### v4.2.49 (2026-09-10)
- **A clock can say something short instead of its membrane's name.** Stack folding comments without a ⏰ under the clocks of a membrane and the first belongs to the first clock, the second to the second, and so on — the numbers you write are there for you to read, the order is what counts. When a clock rings it says its line rather than a name carrying a timestamp. Write none and nothing changes.
- **`1.` inside a message is a slot for a number.** The one at the front of the line is the entry's number and is dropped; the first one after that is filled with the round, so `目薬 1. 本目` reads as *目薬 2 本目* on the second. Nothing is written into the file — the number is put in as the line is spoken, so rewriting a starting point can never leave a stale count behind.

### v4.2.48 (2026-09-10)
- **A clock membrane you closed stays closed when you scroll back to it.** It was MeOS reopening it. Before folding anything, the pass told the editor its folding ranges had changed — every single time — and the editor answers that by working the ranges out again and letting go of what it had collapsed where the shape no longer matches. A clock membrane is the one kind whose shape really does move, its badge stepping in and out of the fold as clocks run, so it was the one kind that came back open. Once folding began running on the redraw beat this happened constantly: fold, announce, reopened, fold again — the log shows the same block folded five times in a minute with nothing opening it in between. The announcement is now made only when something actually changed: the text, or the caret crossing into or out of a block. When nothing is announced, nothing waits either.

### v4.2.47 (2026-09-10)
- **Clicking a membrane opens it, every time.** The path that follows the caret was still choosing what to open by subtraction — the blocks it wanted open, minus the ones it remembered opening — and it only ever remembers the ones it opened itself. A block folded at start-up is in no such record, so it could never be picked, and clicking its closing membrane did nothing. It now compares the same two things the other path does: what should be open, and what is (a block whose last line is visible is open), and acts on the difference. Both paths reach the same answer, so it no longer matters which runs first. The record is rebuilt after the fact and no longer decides anything.

### v4.2.46 (2026-09-10)
- **Folding is now decided by comparing what should be with what is, and nothing else.** It used to be worked out from a pile of remembered things — which blocks had been opened, which had just been folded, which document had been done once, three timers, two busy flags — spread across two paths that both wrote to them. So what you saw depended on what had happened before, and a first click would only correct the bookkeeping while a second finally moved something. Now: what should be folded is the answer the shape function already gives for the caret's line, and what is folded is read off the screen — a block whose last line is visible is open. Only the differences are acted on, so running it twice changes nothing the first run did not, and no history is carried.
- Blocks that ought to be open but are folded are opened first, before anything else is folded.
- Nothing is folded unless it is known to be open, so the old accident of folding a membrane whole because its inner range had already gone is now impossible by construction.

### v4.2.45 (2026-09-10)
- **A folded clock membrane opens again when you click it.** Since folding began running on the redraw beat, two paths were reaching for the same block: the caret opens it, and five seconds later the sweep folded it shut again — the log caught the pair. The sweep was even removing the block from the record of what the caret had opened, to take it. It now leaves those alone; closing them belongs to the caret, when the caret leaves. Clock membranes were the only ones to show it, being the only ones habitually held open.

### v4.2.44 (2026-09-10)
- **Folding now runs on the same beat as the redraw.** Whether a block should be folded has one answer already, and the redraw walks the membranes anyway — so the redraw now asks for it. The three older signals (scrolling, the caret, start-up) stay, but none of them has to be the one that catches it: if a signal is missed, the next redraw picks it up. Nothing extra is spent, since the folding pass leaves immediately when there is nothing to fold.
- The check added in v4.2.43 was not recording what it measured against; it is now.

### v4.2.43 (2026-09-10)
- **Folding now reports whether it actually happened.** The log says a block was folded; the screen says it was not. Rather than guess which is lying, the pass now looks at the block's last line immediately after folding and says whether it went out of sight — the same way an earlier jump was pinned down. No behaviour changes in this version.

### v4.2.42 (2026-09-10)
- **Clicking near a folded block folds again.** The guard added in v4.2.38 was reading the caret as being off screen when it was not: the editor reports the visible lines as a set of ranges broken at every fold, so a line sitting in one of those breaks looks exactly like a line below the bottom of the window. On a 182-line file the caret on line 6 was being called off screen three clicks running. The caret is now judged against the top and bottom of the window, and the breaks in between are not counted. The diagnostic prints the window it measured against.

### v4.2.41 (2026-09-10)
- **The look-ahead added in v4.2.40 is withdrawn.** Folding blocks that were not on screen made the caret jump to another place on nearly every click. The measurement it was built on — folding moves nothing when the caret is in view — was taken while every block being folded was itself on screen, so it never said anything about folding one that was not. The old rule stands: nothing off screen is folded.
- Putting the fold off until things go quiet, rather than dropping it, stays — that one the log did show.

### v4.2.40 (2026-09-10)
- **Folding after a click is no longer thrown away.** The log, once it could speak, said the same thing over and over: *just after an edit (320ms)*. Folding stands down for 700ms after any edit, and the wait before it runs is 320ms — so every fold the caret asked for died there. Clicking types nothing; the edits were MeOS's own, writing badges and starting points. It was stopping its own folding with its own writing. Now it is put off to the moment things go quiet instead of being dropped — which is what the folding that follows the caret has always done.
- **Three screens are folded ahead of you.** Until today the rule was to leave anything off screen alone, because folding scrolls to what it folds. Today's measurements showed it scrolls to the *caret*, not to the block: with the caret in view, folding a block off screen moves nothing. So the blocks just above and below are folded before you get there, and arriving no longer changes what you are looking at.

### v4.2.39 (2026-09-10)
- **When folding decides to do nothing, it now says why.** Clicking away from a membrane sometimes left everything open, while clicking a second time folded it at once — and the log held no trace of either click, because every one of the six ways the folding pass can decide to stand down returned in silence. Each of them now names itself, and when there are blocks to fold but none were chosen, the counts that ruled them out are given too. At most one line every second and a half, and only when the reason changes, so the log cannot become the thing that keeps waking it.

### v4.2.38 (2026-09-10)
- **Moving the caret folds again.** Once a document had been folded through, a guard stopped the caret from ever driving the folding again; only scrolling could. Clocks turn into folding comments long after a file is opened, so nothing the caret did would tuck them away. The guard is gone, and caret-driven folding now waits the same moment scrolling does, so typing does not set it running.
- **The jump-and-come-back while reading is gone.** The log had it: folding a block on line 11 — a line already on screen — moved the top of the view from 1 to 40, and the view was then put back. What the editor scrolls to after folding is not the block, it is the caret, and the caret was forty lines further down. So folding now waits until the caret is on screen. Nothing is tidied while you are reading somewhere else; when the caret comes back into view, folding resumes. Two movements become none.

### v4.2.37 (2026-09-10)
- **Two folds were crossing, and one symptom wore two faces.** The membrane's block ended at the last clock; the block of foldable comments below it ran further, to the last comment. Measured on a real membrane: `[9…16]` against `[12…19]` — one range starting inside the other and ending outside it, which the editor discards. So the comment lines were left showing their raw `<!-- … -->`, and folding the membrane hid the clocks while those comments stayed behind. The two now measure the block the same way: every folding comment stacked under a closing membrane belongs to it, clock or not.
- **A clock waiting its turn now looks like a clock.** Its line was dropped at the entrance of the drawing pass for having no starting time yet, so it never reached the step that hides the `<!-- Mew!UFC ⏰ … -->` around it, and sat there as raw comment text next to its neighbours. The entrance now counts the way the reader, the arming pass and the folding already count. Which of them shows a running number is decided further down, as before, and is unchanged.

### v4.2.36 (2026-09-10)
- **The badge says what it is doing.** While a membrane still has a clock to come, its badge line is the surface the running numbers are painted on, so it is not folded — and it is now named accordingly: `Mew!UFC`. When the last clock has finished there is nothing left to show and it goes back to being an ordinary `Mew!FC`.
- **Finished clocks now disappear one by one, so you can see the chain move.** No new folding was written for this: a line named UFC is not counted into a block, so once the badge carries that name the finished clocks below it form a block of their own, headed by the badge. Each time one finishes it joins the block and slips out of sight, until the last one goes and the membrane closes over the whole stack — a membrane and nothing else, the way a single five-minute timer has always ended.
- What the badge itself says — ⊕, ⊖, the depth, the colour — is not touched. That is the reader's, not ours.

### v4.2.35 (2026-09-10)
- **A clock waiting for its turn is no longer folded away before it runs.** Deciding whether a membrane still has a clock to come was asking for a starting time, and the later entries of a chain have none until their turn arrives — so once the ones above them had finished, the membrane was read as having nothing left and the whole stack was folded, the pending clock with it. The count now asks what the reader and the arming pass already ask: not finished, and carrying either a time or a period.
- Once every clock in the membrane has finished, the badge and the finished clocks fold together, as before.

### v4.2.34 (2026-09-10)
- **A clock that cannot be started now says so, on the line where it is fixed.** Delete a ⏸ by hand and its number stays behind, so `⏰⏸1 1. ↺1m ×1` becomes `⏰1 1. ↺1m ×1` — and that stray `1` is read as the starting point. `1 1.` is not a date, so the clock was dropped one step short of being armed, without a word, even though its period, its number and its membrane were all in place. Three versions were spent looking for it.
- Not writing into the text was right. Saying nothing was not. A ⚠️ is now drawn beside the ⏰ of any clock dropped this way, with a note naming the text that could not be read and where to look. The mark is drawn, never written, so it is absent in raw view, and it takes the place of the 🔓 — one mark to a line.
- The mark is drawn from the very lines the arming pass threw away, so the two can never disagree.

### v4.2.33 (2026-09-10)
- **A clock with no time starts when its turn comes round.** The second and later clocks of a chain are not given a starting time — they begin where the one before them ended — and until now they were dropped one line short of being armed, in silence. The turn only comes round when the clock above has finished, so arriving here *is* the moment of starting, and MeOS writes it into the line as **p** through the same door it already used in v4.2.28. From that point on the line carries a time like any other and takes the ordinary path.
- The number at the head of the line is kept where it is, so a chain still reads `1. 2. 3.` after every one of them has run.

### v4.2.32 (2026-09-10)
- **"The clock on this membrane" now means the one that is running.** Arming had understood this since v4.1.1110 — it starts the first clock below the membrane that has not finished — but everything else asked a different question and took whichever clock sat highest. A clock that has finished gives up its turn without moving out of the way, so in a chain the highest one is a finished one, and the row you were watching and the row your click reached had drifted apart.
- Seven places asked that question; all seven now ask it through one door. Pause (⏸) still keeps its turn — only finishing hands it on. On a membrane with a single clock the answer is what it always was.

### v4.2.31 (2026-09-10)
- **The number at the front of a clock is for you, not for MeOS.** `1.`, `2.`, `3)` are read the way Markdown reads a numbered list: the digits you typed are kept in the line and shown back to you untouched, and MeOS decides the order from the sequence instead. The number is dropped from the time it was being mistaken for, and left in the text, so every path that writes the line back carries it through without a single one of them being changed.
- A date written with dots — `2026.09.10` — is not a list number. The two are told apart by the space that always follows a number.
- **A clock with no time is a clock.** The second and later entries of a chain start when the one before them finishes, so they carry only an arrow and a period: `↻3m ×1`. Until now the scanner threw those lines away.

### v4.2.30 (2026-09-10)
- **A lone `p` is coloured too.** Set a clock to *now*, or write a time already past, and there is no `f/` beside it — the letter was left grey because the drawing side insisted on the pair while the reading side had understood the single form since v4.2.29. Two rulers on one letter, again.
- **The colour is now taken from the text the reader already produced** (`whenSrc`) instead of hunting through the line a second time, so the letter that gave the clock its start is the letter that gets painted — in either case, and whichever case it was typed in.

### v4.2.29 (2026-09-10)
- **f is green, p is cyan** — the colours the two faces already wear, ↺ for the bell ahead and ↻ for the counting, drawn from the same pair of constants so the letter and the arrow can never disagree.
- **Set a clock to *now* and it is written `…p`.** Now is already the past by the time it is written, so it is a starting point and says so. Marking it is not decoration: without the letter the same line reads as a plain origin next year, and the role it was given today is lost. A lone `p` is read as both the origin and the start.

### v4.2.28 (2026-09-10)
- **A stopwatch aimed at a future time now keeps its start in the text, so restarting the editor no longer sets it back to zero.** The moment a clock was armed was held in memory and nowhere else, so reopening the file re-armed it and the elapsed count began again from nothing — quietly, with no sign that anything had been lost. It is written into the line instead: `2027-09-09 15:30f/2026-09-09 23:29p`, where **f** is the bell you are aiming at and **p** is where the counting starts.
- **Nobody types either letter.** Write the time you mean; if it is in the future MeOS adds the pair when the clock starts, and if it is in the past that time *is* the start and nothing is added — which is what makes *count as if I began at 4:30 this morning* still work. The letter is lowercase because `F` is already Friday in a membrane name.
- It is written once, only when there is no **p** there yet. Writing it on every arm would re-open the very hole this closes.

### v4.2.27 (2026-09-09)
- **A code fence now closes at the membrane boundary, matched or not — and with that, half the clocks in a lifelong diary came back.** Fences were paired by counting, so a single unmatched ``` shifted every pair after it and opened phantom blocks thousands of lines long: one ran from 71,543 to 74,464. Everything inside a fence is read as plain text, correctly, so every ⏰ that fell into one of those phantoms was invisible — **of 179 clock lines in the file, MeOS could see 95**. A membrane is a closed region; nothing should be able to lead a fence out of one. Crossing a ▼ or ▲ now closes whatever was open, which bounds the damage from one stray backtick to the membrane it was typed in. The count went to 109, and the timer that started all of this — the one that would not run — is running.
- The rule that quoted notation stays inert (v4.1.39, v4.1.66) is untouched. What changed is only how far a fence can reach.

### v4.2.26 (2026-09-09)
- **See one lands one line above the membrane, not on it.** The line the cursor sits on shows its raw data, which is the whole point of that rule — but it also means landing inside a membrane retires the very figure you came to look at. One line up is outside, and the clock is still running there. The line number in the status bar is still the membrane's own, so it stays worth writing down.

### v4.2.25 (2026-09-09)
- **One timer under a repeated name was never broken, and the repair was about to rename it anyway.** A clock is filed under its membrane's name, so two clocks answering to one name is a collision — but a single clock sharing its name with membranes that carry no clock has nothing competing for the key. The rule now asks for **two or more timers on one name**, and renames from the second onwards, since leaving one is enough to settle which clock the name means. On the diary that took it from twenty membranes down to eleven — the nine it should never have touched were sound.

### v4.2.24 (2026-09-09)
- **Shift-click steps back.** Comparing two copies means going back to the one before, and without that the only way back was all the way round. A way forward wants a way back beside it.

### v4.2.23 (2026-09-09)
- **The counter says which name and which copy: `1/9-1`.** A running total told you how far you had walked but not where one name ended and the next began. The first figure is the name, then how many names there are, then the copy inside that name — `1/9-1 → 1/9-2 → 2/9-1` reads as *first name, first copy; first name, second copy; second name, first copy*.

### v4.2.22 (2026-09-09)
- **See one walks.** Showing a single membrane proves nothing — a name is only *duplicated* once you have seen the second one. Press again and it goes to the next membrane sharing that name, then the next, counting as it goes: `Next 2/3`. The panel stays open and keeps the focus, so stepping through is one click each, and the status bar names the membrane and its line number for anyone who wants to write it down before repairing.

### v4.2.21 (2026-09-09)
- **Look before it writes.** Each row of the panel now carries its own **See one** beside its Rename: press it and MeOS goes to one of the membranes it is talking about, closes the panel and writes nothing. Look at it, decide, and open the menu again when you are ready. Repairing hundreds of names on the strength of a number, with no way to see what the number refers to, was asking for trust that had not been earned.
- **The panel is cream, and it opens under the 🐱 that was pressed.** Dark on dark, floating a third of the way down the dock, it was easy to miss entirely — the first report of it was that nothing had happened.

### v4.2.20 (2026-09-09)
- **The question is asked inside Me Dock now, and every limit we spent the day fighting is gone with it.** Me Dock is a webview — the same HTML, CSS and JavaScript that every other panel in it is built from — and the ⏰ picker, Tag & Go and the tip strips all live there. The confirmation went to the built-in dialog API instead, which is a doorway out to the operating system, and from the moment it was called the width, the button layout and the close box all belonged to somebody else. Nothing about the problem required that; the button that opened it was already in Me Dock, so the panel it opens belonged there too.
- What comes back by building it at home: buttons in a row, right-aligned, the recommended one last; **a tip on each button**, which is what was asked for eight versions ago and answered with *the API has no such thing*; a × in the corner and Esc to close; the panel in Me Dock's own colours; and no dependence on `window.dialogStyle`, so it looks the same for everyone.

### v4.2.19 (2026-09-09)
- **Both choices are back on one panel.** Splitting them into two menu items was only ever a way to get the buttons into a row, and the buttons will not go into a row: macOS stacks them once a title is long, whether there are two or three. With the reason gone, the split goes too — and side by side is where the two options belong anyway, since choosing between them means comparing them. The long labels stay, because they are what keeps the panel wide.

### v4.2.18 (2026-09-09)
- **Two menu items that started with the same four words read as one item printed twice.** They now differ from the first character: `⏰ Repair the duplicates that have timers` and `Repair every duplicate name`.
- *On the panel's buttons: they stack because macOS stacks them, and it does so once a title is long — with three buttons, or with two long ones. Shortening them makes them sit in a row, and also lets the panel fall to its minimum width, which is the same lever pulling both ways. The way out is not in the extension: `"window.dialogStyle": "custom"` makes VS Code draw the dialog itself, with the buttons in a row at the bottom right.*

### v4.2.17 (2026-09-09)
- **The panel went tall because the buttons got short.** A macOS alert takes its width from the longest unbroken run of text inside it, and until v4.2.15 that was the button — `⏰ Rename 20 membranes with timers` was holding the panel open. Trimming it let the alert fall to its minimum width, and the same message then wrapped into twice the lines. The width cannot be set, but it can be pushed, and with only two buttons left there is no longer any cost to a long label: the descriptive text is back, and the panel is wide again.

### v4.2.16 (2026-09-09)
- **The choice moved out of the dialog and into the menu.** Shortening the buttons had not made them sit side by side, because the thing that stacks them is not their length: macOS stacks whenever there are three. Width cannot be set, a close box cannot be added, and the row layout cannot be asked for — the panel is a native alert and the API passes it nothing but an ordered list. What the API does allow is fewer buttons, so 🐱 ▾ now holds two items — `Check & repair membranes with ⏰` and `Check & repair all duplicate names` — and each opens a panel with one action beside Cancel, which is the layout that was wanted. It also puts the far-reaching option behind its own deliberate choice, where it belongs.

### v4.2.15 (2026-09-09)
- **Short buttons, so the dialog can lay them out in one row.** Where the buttons sit is macOS's decision, not something the API can be told — but macOS stacks them vertically only when they will not fit side by side. Trimmed to `⏰ Rename 20` and `Rename all 583`, they fit, which puts the default at the right end with Cancel beside it. What each one covers moved up into the line above, where there is room to say it properly.

### v4.2.14 (2026-09-09)
- `⏰ Rename 9 membranes with timers` — a bare plural is what English uses for *this kind of thing in general*, so the label reads the same whether a membrane carries one timer or several, and will not need editing when it can carry several.

### v4.2.13 (2026-09-09)
- `⏰ Rename 9 membranes with a timer`.

### v4.2.12 (2026-09-09)
- **Nine clocks, nine membranes.** The counts disagreed because the repair kept the first membrane of a name and renamed all the rest, clock or no clock — so nine duplicate names carrying a clock came out as eighteen renames. But the membranes without a clock never needed touching: give the clock-bearing one a fresh name and its key is unique, while every repeated name the H-TOC relies on stays exactly as it was. Now the ⏰ option renames the membranes that hold a clock, and nothing else, so the number on the button is the number of clocks it repairs.
- Buttons are short again: `⏰ Rename 9 membranes with a clock` and `Rename all 583 duplicates`.

### v4.2.11 (2026-09-09)
- **The panel is back.** Moving the choice into a picker was meant to give each option its own line of explanation, since a modal's buttons cannot carry a tooltip. But the panel was the part that had just been called right, and trading it away to satisfy the other half of the request was the wrong half to give up. The explanation now lives in the button text itself — `⏰ Rename 18 membranes — the 9 names with a clock` — which is where a tooltip would have pointed anyway, and the line above stays the single sentence it was asked to be.

### v4.2.10 (2026-09-09)
- **Nine names, eighteen membranes — the buttons now say which.** The title counted names and the buttons counted membranes, and neither said so, which made the second number look like a mistake. Each number carries its noun.
- **The reasons moved next to the thing they are reasons for.** A modal's buttons cannot carry a tooltip, so the choice is now a picker: each option keeps its own line of explanation beside it, and the single sentence that applies to both — the first membrane of each name keeps it, the rest get a fresh timestamp — sits at the top on its own. It stays open until answered, which is where the last three versions were trying to get.

### v4.2.9 (2026-09-09)
- **Words that survive translation.** `656 membranes share 73 names` reads as *sharing*, which is a nice thing, when what is meant is that the names are **duplicated**. And `only the ⏰ ones break`, with nothing said about what they break, came back from a translator as *only the ⏰ ones are allocated* — the opposite of a warning. The dialog now says `73 duplicate names` and `a duplicate name breaks that clock`, and spells out what a clock being broken means: nothing can tell which membrane it belongs to.

### v4.2.8 (2026-09-09)
- **`656 membranes share 73 names — 9 of those names carry a ⏰.`** Three numbers stood in a row and only the last one had lost its noun: `⏰ on 9` said nothing to anyone who had not written it. A number needs to say what it counts.

### v4.2.7 (2026-09-09)
- **The question waits for you now.** Making it a warning was not enough — a VS Code notification retires on its own even when it is holding buttons, so twice it vanished mid-read. The only thing that stays until it is answered is a modal, and a modal is the honest shape for this anyway: it is asking whether to rewrite hundreds of names, which is worth stopping the window for. Cancel comes with the dialog, so there is no longer one of ours beside it.

### v4.2.6 (2026-09-09)
- **`Check & repair membranes with ⏰`** — the name now says what it reaches, not just what it does. And the question it asks is two lines instead of five: what is broken, and why the rest is left alone.

### v4.2.5 (2026-09-09)
- **A repeated name is not automatically a fault, and the repair had to learn that.** Asked what the `Repair 583` button meant, the honest answer required going and looking: one of the names it offered to rewrite appears thirty times, once inside each day's entry, always as the same note about the same past date. That is not an accident — **a membrane name is the H-TOC's search term, not a pointer**, so thirty membranes answering to one name is how you find all thirty places on one topic. Renaming them would have destroyed the very thing they were for.
- **What actually breaks is the clock**, because a clock is keyed on the name and two membranes answering to it leave nothing able to say which one it is on. So the repair now defaults to the duplicates that carry a ⏰, and says how many of each kind it found before you choose. Renaming every duplicate is still offered, on its own button, next to the sentence explaining what it costs.
- **The question no longer disappears while you are reading it.** An information notification retires by itself; this one now stays until it is answered.

### v4.2.4 (2026-09-09)
- **The menu checks first, and the 🐱 lights up if it found something.** A dark cat with a live menu under it looked wrong, and it was — but counting a quarter of a million lines in the background, over and over, on the chance that something is wrong, is worse. So the cat being dark does not mean *there are no duplicates*; it means *nobody has asked yet*, and the menu is where you ask. Run it and the count is taken; if two membranes share a name the cat lights before the question is put to you, and goes back to what it was once you have answered. Lit has meant *there is something here to fix* since v4.0.111, and a duplicated name is something to fix, so the signal still says one thing.
- The number on the cat's shoulder is untouched — that is the count of unsigned Me notation, and two counts sharing one badge would be two facts wearing one face.

### v4.2.3 (2026-09-09)
- **`Check & repair duplicate membrane names`.** The item shows you the count and then writes, so a name that only said *Check* was promising less than it does. A menu item should name the thing it will do.

### v4.2.2 (2026-09-09)
- **`Check duplicate membrane names` — the ellipsis is gone.** A trailing `…` is meant to say *this opens a dialog*, but at the end of the only item in a small box it reads as *the text was cut off*, which is exactly how it was read. With one item there is nothing to abbreviate, so the name is written out in full and the box takes the width of what is in it.
- The menu sits 2px under the 🐱 instead of 6.

### v4.2.1 (2026-09-09)
- **The 🐱 menu opens under the 🐱, not across the panel.** It had borrowed the bookmark popup's approach — fixed position, then work out the coordinates — and landed at the far left while the button sat at the far right. The cell it belongs to is already a positioned parent, so the menu is now pinned to it in CSS and no coordinate is measured at all. Position by definition, not by arithmetic; the same lesson as v4.1.11.
- **The item reads `Check duplicate names…`** — the rest of Me Dock is in English, and one Japanese label in the middle of it was the only one of its kind.
- *A backtick inside a CSS comment would have turned the whole of Me Dock into a string; `check_webview.js` caught it before it shipped.*

## v4.1 era — highlights (2026-08 →)

### v4.1.186 (2026-09-09)
- **The ⏰ scan was walking the whole file every time it was asked anything.** It was the one place that kept no record of its own answer: measured on a 229,134-line diary it cost **11.0 ms** a call — reading a quarter of a million lines to find the 180 that carry a clock — and it is called whenever the ⏰ list is drawn, a bell rings, a box is ticked, or a jump is made. It now keeps its answer until the document version changes, the same yardstick `collectMembraneStructure` has always used, so no new rule arrives with it. **11.0 ms → 0.0 ms.**
- **🐱 has a ▾, and behind it: check the whole file for membranes that share a name, and repair.** The cat converts what you can see, on purpose. A duplicate name is not something you can see — it is a relation between two places, and the other one is usually off screen, so this job has to reach the whole file and therefore has to be asked for. You are shown how many share a name before a single character is written; the first of each keeps its name, and the later ones get a fresh timestamp.
- Giving 🐱 a ▾ puts its `fmt-cell` back. v4.0.110 took it off because a cell with no ▾ leaves its right edge open — that reasoning ends the moment the ▾ exists, so this is the old shape returning, not a decision reversed.

### v4.1.185 (2026-09-09)
- **Paste a membrane whose name is already taken, and its timestamp is rewritten on landing.** Mepy's Copy/Duplicate has done this since v4.0.383 — a copy is not the same thing again, it is *another* thing — but selecting a membrane and copying it by hand slipped straight past the rule. This lifetime diary had reached three membranes sharing one name, each with its own clock: 1,484 membranes, 649 distinct names, 61 of them duplicated, twelve of those carrying a ⏰. A name is an address, so when two membranes answer to it nothing can say which one the clock is on, or where a jump lands.
- **Only on a collision.** If the pasted name exists nowhere else, that paste was a *move*, and the name must survive it — the H-TOC's search term, every link, and the clock's own key all point at it. The reason given in v4.0.383 (two of the same name and no way to choose) only exists when they collide.
- Only the timestamp changes; what you typed is untouched. Several collisions in one paste are spaced a second apart, because the stamp resolves to seconds and two made in the same second would collide again on the spot. The rewrite joins the paste's own undo step, so one Ctrl+Z takes back both.

### v4.1.184 (2026-09-09)
- **`Big Bang` with a space works too.** In English the two words are usually written apart, and there was no reason to insist on one of the two spellings. The rule count does not go up — the space is simply allowed, and case is ignored as before.

### v4.1.183 (2026-09-07)
- **The Japanese in the notes is written in Japanese again.** Two old lines in this file, and the release notes for v4.0 and v4.1, had drifted into a house shorthand where English `that` and `so` stood in for Japanese particles. It is fine in source comments; it has no business in anything a reader meets. All of it is out.

### v4.1.182 (2026-09-07)
- **Tag & Go explained in one line instead of five.** "The sixth row is a door" asked the reader to count rows in a panel they had not seen yet; the picture already shows where the door is, so the words no longer point at it. What was left needed saying plainly: **Tag & Go is an H-TOC wearing a ⏰ mask** — write the tag while you are making the membrane, call it to the door later, warp there, and hang a clock on it if you want one. And once a clock is on a membrane, you do not go to it: it comes and gets you.

### v4.1.181 (2026-09-07)
- **The README now says where ↩ Back is.** It was named three times without ever saying that it appears in the status bar, and only after the bell has actually moved you — so a reader looked for it in Me Dock and found nothing. It is also moved next to the sentence about being carried away, where it belongs; sitting after the test-paper clause it read as a non sequitur.

### v4.1.180 (2026-09-07)
- **README wording fixed: the clock does not shut the membrane.** "Holds the membrane shut" reads as if the membrane were folded closed. What a clock set from Pseudo-WYSIWYG actually holds is the *view* — you cannot get back to the raw data, so the 👻 answers stay hidden until the bell.

### v4.1.179 (2026-09-07)
- **The v4.1 picture now sits directly under the v4.1 text**, where the reader has just been told what a clock on a membrane is, instead of down in the gallery above the v4.0 frame.

### v4.1.178 (2026-09-07)
- **The v4.1 hero picture is in the README.** One frame for the whole of ⏰: the origin and the repeat written in the text, the countdown standing at the head of the badge row, the ⏰ list, Tag&Go, and the picker — with a five-yearly medical check-up as the example, because a clock you set once and forget for four years is the case ordinary timers cannot hold.

### v4.1.177 (2026-09-07)
- **`Doomsday` becomes `Species`.** The Doomsday Clock is a *remainder*, and a remainder needs no origin — which is exactly why nobody can tell you what eighty-five seconds is. A species' lifecycle has both ends, so it cannot be stated at all without an origin, and the origin here is the Big Bang. Same dial, same arithmetic, a name that makes the origin necessary rather than decorative. `Species6.3s` is **1,005,302 years** — and 6.3s is what a bare `Species` means, because a million years is roughly the mean lifespan of a mammalian species.
- **A length has no direction, so `Species` shows one face.** `Species6.3s` answers "how long is a million years on this dial?" whether you are looking forward or back, so there is nothing to put on a second face; the Clock's reverse side — time since the June 1947 cover — belongs to `Doomsday` and stays there. `Doomsday85s` still works, unchanged.
- **`種6.3s` too.** Typing `Species` on a Japanese keyboard is a detour, and the house already had the pattern: `終末時計` next to `Doomsday`.
- Scale check, for the essay this came out of: dinosaurs at 164 million years are about **17 minutes**; *Homo sapiens* at 300,000 years is about **2 seconds**. Reaching a dinosaur-length run means turning 2 seconds into 17 minutes.

### v4.1.176 (2026-09-06)
- **Only the numerators are white, so white means *this is the part that moves*.** `×4/4` and `×1/3` now carry their counts in white and their totals in their own colour — cyan for the interval, orange for the set. A collapsed row only offers its two ends as places to put anything, which is one short of what four colours need, so the badge row keeps a single space visible: invisible in itself, useful as an anchor, and it reads as a gap anyway. Each fraction is one decoration split across `before` and `after`, never two decorations at one spot — that ordering is undefined, as v4.1.139 found out.

### v4.1.175 (2026-09-06)
- **`⏰ 0.07 0.08 ×4/4 | ×1/3`** — the interval count moves over to sit with the figures, and only the set count stays past the divider. The numbers on the left are this interval's own, so the count that says *which interval* belongs beside them; how many sets in is a coarser thing and reads better on its own.

### v4.1.174 (2026-09-06)
- **Pausing no longer rewrites `((30s 15s)×4 1m)×3` as `(30s 15s 30s 15s 30s 15s 30s 15s 1m)×3`.** Two of the ten places that write a clock back — both on the pause path — were dropping the compact form, so the line was rebuilt from the flattened steps. A check now walks every write site and fails if any one of them stops carrying it; the same goes for the origin word, so a paused `BigBang` cannot turn into a date either.
- **`·3/4` says which interval you are in.** Flattening the nesting is what lets the engine stay unchanged, but it also loses the thing a person counts: the four `30s` steps all point at the same text, so the white marker cannot tell the first from the third. The repetition index is recorded during expansion and shown beside the round: `×2/3 ·3/4` is the third interval of the second set. Clocks without nesting show what they always did.

### v4.1.173 (2026-09-06)
- **`read ⏰` sets the date now — the regex had been eaten by the template literal.** The panel's script lives inside a JavaScript template literal, where a lone backslash before `d` is not an escape at all and simply disappears: `/^(\\d{4})/` written with one backslash reaches the browser as `/^(d{4})/`, which matches nothing. The panel's own report said `matched:false` with the right string in hand, which is what finally pointed at it.
- **Three older places had the same hole** — the weekday on the combined date line, and both patterns behind typing a date into the box. Typing a date there has never worked. All six are fixed.
- **A check now refuses to let it back in.** `check_webview.js` reads the script *after* the template is resolved and fails on the shapes a lost backslash leaves behind. Verified by breaking one on purpose and watching it fail.

### v4.1.172 (2026-09-06)
- **The panel now reports what it did with a `read`.** Node only ever knew that it had *sent* the clock; whether a wheel actually moved was invisible from there. The panel sends back what it received, whether the date matched, and what each wheel reads afterwards — so the next press names the cause instead of leaving it to inference.
- `↺` and `↻` in the Repeat label take the document's own colours (`#3fb950` / `#56d4dd`) and sit closer together.

### v4.1.171 (2026-09-06)
- **`read ⏰` sets the date wheels now.** There were two ways of putting a value on a wheel: one that rebuilds the year window first and one that only selects — and a year outside the current window simply cannot be selected, so it stayed put and said nothing. That trap was found once before, in v4.1.86. There is one way now, and typing into the box, `Now`, and `read ⏰` all go through it.
- **A read that fails says so.** It writes what it returned to the debug log and puts the reason in the status bar, instead of relying on a message in the panel that was never there.
- **The year wheel is wider again**, and in the Repeat label `↺↻` is 1.4× and tightened up into one mark.

### v4.1.170 (2026-09-06)
- **`read ⏰` was only bringing back the repeat, and that was a bug.** Stripping the seconds off the time used a pattern that took the minutes instead — `2026-09-06 15:30` became `2026-09-06 15`, which then failed to parse as a date at all, so the dials never moved. Seconds are now removed only from a time that actually has them.
- **The year wheel is wider.** Four digits at 19px bold did not fit in a column sized for two.
- **`↺` is green and `↻` is cyan in the panel too**, the same as in the text. A colour that means one thing in the document and nothing in the panel is a second thing to remember.

### v4.1.169 (2026-09-06)
- **`Now`** sets the dials to today and the time on the clock, so you start from where you are and nudge the one wheel you meant to change. It sits beside `clear`, which does the opposite job — taking the date off again.
- **`read ⏰`** pulls this membrane's clock into the panel: the time, the repeat, the tags, the lock. Change what you want and press Set. It hands back the text exactly as written, so reading and re-setting a `BigBang` line does not quietly turn it into a date. Together with `copy ⏰` the two openings now face each other — one takes the clock out, one brings it in.
- **Only the arrow that has a face is shown.** With a single face, the other glyph is hidden rather than merely recoloured: an arrow is the label on a face, so one face means one arrow. Nothing is hidden on a raw row.

### v4.1.168 (2026-09-06)
- **Each of the three now reads the way it should be read.** `BigBang` shows `13.787b years 18:38.07` — days are dropped, because next to a figure in billions a day is not a quantity anyone reads. `MeW!` counts up only, `0y 55d 02:13.47` since the release. `Doomsday7s` shows both faces: `↺ 1.11M years 05:41.28` remaining, and `↻ 79y 98d …` since the Clock first appeared, on the June 1947 cover of the Bulletin — Martyl Langsdorf set it at seven minutes to midnight "because it looked good to my eye".
- **Decimals: `Doomsday6.5s`.** Big numbers are truncated rather than rounded, so 1,117,002 reads `1.11M` and 13,787,000,000 reads `13.787b`.
- **Both arrows take the same colour when only one face is shown.** The colour follows what is actually on screen, not what is written: a magic word decides its own direction, so `↺↻` written above a single face was colouring the two glyphs differently and telling a small lie.

### v4.1.167 (2026-09-06)
- **Write the published figure into the line: `Doomsday85s`.** Next January the Bulletin will say something else, and all that changes is the number in the text — nothing in MeOS needs touching. The length is read by the same parser as every cycle, so no new rule arrives with it: `85s` is eighty-five seconds, `17m` is seventeen minutes, a bare number is minutes as it always is. Which means the whole history lines up in one file — `Doomsday17m` (1991, the furthest it has ever been) is 162,763,194 years; `Doomsday100s` is 15,957,176; `Doomsday85s` is 13,563,600.

### v4.1.166 (2026-09-06)
- **`Doomsday` answers the question the Doomsday Clock refuses to.** Being told it is 85 seconds to midnight tells you nothing you can hold; what you want to know is how long that is. Read the clock face as a whole day and scale it against the age of the universe, and 85 seconds is **13,563,600 years** — one second is about 159,572 of them. MeOS counts it down, and the tail ticks every second. `終末時計` works too.
- The figure is the current one: 85 seconds, set 27 January 2026, moved in from 89.

### v4.1.165 (2026-09-06)
- **Two words you can write where the time goes.** `BigBang` runs a clock counting from the beginning of the universe — `≈13787000000y 248d 15:59.55`, and the tail really does tick. `MeW!` starts a weekly cycle from the moment MeOS v1.0.30 was committed, 2026-07-13 16:04:45. Both stay in the text as the word you typed, so the raw line still says `⏰ BigBang` and you can grep for them.
- The universe does not fit in a `Date` — 13.787 billion years is past both the ±273,791-year limit and the point where milliseconds stop being exact integers, so a single number would tick in 64-second jumps. The years and the running tail are kept apart instead: the count is a constant, the tail runs from the first of January.

### v4.1.164 (2026-09-06)
- **The bell stops dragging you back to the opening line.** A watchdog runs 300ms and 900ms after the bell to make sure the membrane really is on screen — and it had always checked the *opening* line. v4.1.162 moved the landing spot into the body without telling it, so on a long membrane the opening line was off screen, the watchdog decided nothing was visible, and hauled the caret back up. It now watches the line the jump actually landed on. Jumping and watching read the same number.

### v4.1.163 (2026-09-06)
- **Found who was folding the clock membrane the moment you left it — v4.1.153 was.** Once a membrane with a live clock stopped folding its badge row, its comment block no longer had a fold range at all; but the automatic folder was the one path still reading the raw block list instead of the shape that knows about ranges, so it kept telling the ▲ line to fold. `editor.fold` folds the innermost range at a line, and with the inner one gone the innermost range there *is the membrane* — a trap this codebase already documented in v4.0.188. The automatic folder now takes its targets from the same place the ranges are decided, so a block with no range is never asked to fold.
- Every one of the ten places that can fold now writes a `[foldWho]` line naming itself, so the next time something folds unexpectedly the log says which one it was rather than leaving it to guesswork.

### v4.1.162 (2026-09-06)
- **The bell lands inside the membrane, not on its ▼.** The ▼, ▲, badge and ⏰ rows are one group, so a caret on the opening line turns the whole clock raw — which meant the bell's own landing spot destroyed the view it had just called you to see. It now goes where H-TOC goes: the line you were last on inside that membrane, or the line just below ▼ if there is no memory of one. Going to a clock from the ⏰ list still lands on the clock line itself, where the raw text is what you want.

### v4.1.161 (2026-09-06)
- **A raw row gets no added characters at all.** One rule replaces a growing list of exceptions: *raw adds no characters; colour is not a character, so it stays.* The running figures, the round count, the drawn weekday and the drawn 🔓 all disappear with the caret in the block or in Raw mode — Raw is defined as what MeOS looks like switched off, and anything written into the line breaks that definition. This reverses the one exception granted in v4.1.1103 for the clock's remaining time, and nothing is lost by it: the same number is on the Me Dock ⏰ button and in the status bar the whole time. The colours stay — arrow direction, the white running element, the red ⏸, the white ✓ — because they add nothing to the text.

### v4.1.160 (2026-09-06)
- **The running figures no longer split `×12` down the middle.** They were anchored one character back from the end of the comment so that they and the round count could not land on the same spot — but v4.1.149 moved that end past the trailing spaces, and one character back from there is *inside the number*, so `×12` rendered as `×1 [figures] 2`. Both anchors now sit outside the text: the figures right after the last character, the count just before the closing `-->`.

### v4.1.159 (2026-09-06)
- **The caret lands between the `0` and the `s`.** `((30|s 15s)×4 1m)×3` — right at the end of the first number, where Backspace already does the right thing. The brackets, the `×` and the unit are scaffolding; the digits are the only part anyone edits, so that is where the hand should start.

### v4.1.158 (2026-09-06)
- **Ticking Repeat fills the box with a working HIIT.** `((30s 15s)×4 1m)×3` — four rounds of thirty on, fifteen off, a minute between sets, three sets — appears the moment you tick `□ Repeat ↺↻`, with the caret at the end and nothing selected, so you edit the numbers rather than type the shape. The placeholder shows the same pattern. v4.1.157 tried to do this with a `value` attribute on the field, which never survived to the screen.

### v4.1.157 (2026-09-06)
- **Nesting — `((30s 15s)×8 1m)×3` — which is what an interval timer is actually for.** Sets of reps with a rest between sets is the shape every HIIT and circuit app is built around, and it was the one thing the notation could not say. It needs no new symbol: a space already means *and then*, so `(…)×8 1m` reads "that group, then one minute", and the outer level is just the same list one step up. Two rules cover it — **a list is elements joined by a space; an element is a length, or `(list)×N`** — and there is no depth limit.
- **The engine did not change.** The inner nesting is expanded into a flat run of steps, which is exactly the cycle MeOS already counted, and the outermost `×N` is exactly the round limit it already honoured. `((30s 15s)×8 1m)×3` is seventeen steps, three times.
- **The panel opens with the skeleton in the box** — `((30s 15s)×1 1m)×1` — to be edited in place rather than typed from nothing. Change it to `(3m 1m)×12` and you have a world title fight; start it on the opening bell and you can watch how far the real event drifts.
- Written with spaces, shown with `/`: the raw line is what you type, the decorated line is what you read. Everything already written keeps working — `3m/1m`, a bare `×3`, and the old `(↺↻3m/1m)×3` all still read, and are quietly rewritten into the new shape the next time MeOS touches them.

### v4.1.156 (2026-09-06)
- **The two-second lag while scrolling was v4.1.153 opening a 100,000-line membrane over and over.** Its test for "is this folded?" asked whether the line after the ▼ was in a visible range — but a range excludes anything scrolled off screen just as it excludes anything folded, so a large membrane, whose ▼ is almost always above the viewport, read as folded every single time. The log showed it firing twelve times in six minutes. It now only judges a membrane whose ▼ is actually on screen — what you cannot see, you cannot know the fold state of — and never sends the same membrane twice.

### v4.1.155 (2026-09-06)
- **v4.1.154 fixed a door nobody uses.** The Me Dock button posts `viewMode` and goes through the mode cycler, never through `toggleRawMode`, so the clearing added there never ran — the stranded membrane stayed raw and a fourth one joined it. The clearing now sits where the mode is *decided*, so all three doors (button, command, keybinding) get it.

### v4.1.154 (2026-09-06)
- **Raw view can no longer strand a membrane.** Raw is a per-membrane property, and the toggle acted on whichever membrane held the caret *at the moment it was pressed* — so turning it on inside membrane A, moving away, and pressing again set some other membrane and left A raw for good. That membrane then kept showing its open and close lines as comments while every other clock membrane behaved, which is exactly what it looked like. Decoding the view map stored in the file confirmed it: three membranes were sitting at `raw`, plus one written explicitly to `normal` — the footprint of an "off" that landed on the wrong membrane. Pressing the toggle now means *off* whenever anything in the file is raw, and it clears every one of them, so the three already stranded are cleaned up the first time it is pressed.

### v4.1.153 (2026-09-06)
- **The pause count is white inside the membrane too.** Only the ⏸ mark was being cut out of the orange row; the digits beside it stayed under it, and orange is painted `!important`, so white could not win. Both are cut out now — the mark stays red because it is a state, the count is white because it is a result.
- **The drawn 🔓 stays out of Raw.** It is not in the text — MeOS draws it to say "not locked" — and Raw is meant to look like MeOS switched off, so it adds nothing there.
- **A membrane whose badge says ⊕ opens when you enter it.** The badge is a statement of intent, so a membrane marked open that is nonetheless folded is the screen falling behind the intent. The restore at startup runs once per file and nothing put it right afterwards; now entering the membrane asks once more. Only ⊕ is acted on — ⊖ means you folded it yourself — and only on entry, so you can still fold a membrane and look inside it.

### v4.1.152 (2026-09-06)
- **A paused clock now carries two numbers, and they mean different things.** `⏸116` in the text says where the cycle is *now* — the round you would resume into. The `×21` on the borrowed row says where you *stopped*. Keeping only the stopping figure was what made a resumed clock jump from 21 to 116 with no explanation: the origin grid never stops advancing just because the clock does.
- **`⏸N` is refreshed only when the caret enters the membrane.** Once, on entry — not while you sit there typing, which would move the text under your hands, and not on a timer, which would be work for nothing.
- **The digits after `⏸` are white.** The pause mark is red because it is a state; the count beside it is a result, and results get to stand out.
- **No `×N` on a raw row.** With the caret in the block, or in Raw mode, the text's own `⏸N` already says it — the decoration was saying the same thing twice.

### v4.1.151 (2026-09-06)
- **Raw rows get their raw text back, and nothing else.** With the caret in the block, or in Raw mode, the badge row was still carrying the clock's figures and the round count had escaped past the closing `-->`. Not collapsing the row on a raw line was only half the rule — the figures also had to stop being *placed* there. When any row involved is shown raw, the membrane does not borrow: the badge row is just the badge, and the figures return to their old place inside the ⏰ line's own comment. Raw means what MeOS looks like switched off, so the difference between the two views is visible again.

### v4.1.150 (2026-09-06)
- **`×0/12` shows up next to the figures.** It had been anchored one column in from the head — inside the collapsed badge text — and was collapsed along with it. Injected content survives at the edges of a hidden run, not inside it, which is why the figures at column 0 came through and the round count did not. The count now sits at the far end of the row, mirroring the figures, so the draw order stays fixed.

### v4.1.149 (2026-09-06)
- **The clock row shows the appointment, not the envelope.** `<!-- Mew!UFC` and ` -->` are MeOS addressing itself, not something to read, so they are collapsed away and the row reads `⏰🔒 2026-09-05(s) 20:05 ↺↻3m/1m` from column 0. Together with the badge row above it, both rows now start at the head and neither can be cut off by a narrow window.
- **Put the caret in the row and the raw line comes back, whole** — nothing is hidden on a row you are editing. The collapse is zero-width, not `display:none`, so every character keeps its place in the line: the colours, the weekday, the white running element and the figures all still land on the same columns.

### v4.1.148 (2026-09-06)
- **The figures start at the head of the line.** v4.1.147 put them at the right-hand end of the badge row, which does not solve the problem it was meant to solve — narrow the window and they are the first thing cut off. The badge row now lends its space rather than sharing it: its own text is collapsed to zero width and the clock's figures stand at column 0, so they survive any width. On a row shown raw (the caret's line, Raw mode) nothing is collapsed — that row is there to be edited — and the figures simply sit at its head.

### v4.1.147 (2026-09-06)
- **The clock reads as two rows, and the data stays one line.** With remaining and elapsed shown together the ⏰ line had grown wide. The badge row directly above it is now kept unfolded whenever the membrane has a live clock, and the running figures (`⏰ 5.37 0.41 ×0`) are drawn there instead — what is *written* never moves. Splitting the source into two lines was the obvious fix and the wrong one: a clock spread over two lines can no longer be pasted as one, and pasting one UFC line to turn any membrane into a timer is the whole point of putting the clock in the text.
- **A paused clock keeps its count.** Pausing now writes it into the comment as `⏸2` — two turns done. It cannot be recomputed later: the origin grid keeps advancing while the clock is stopped, so the number is only true at the moment you stop. The count also stays on screen while paused.
- **`⏸2` and `×3` are different things and live in different places.** The tail's `×N` says how many turns to run; the head's `⏸N` says how many were run. Writing the result with the same mark as the limit would make a resumed clock stop after two.

### v4.1.146 (2026-09-05)
- **`(…)×N` — a repeat that knows when to stop.** Three rules now cover every clock: **the arrow is the direction, the number is how long one turn lasts, and `(…)×N` is how many turns** (leave it off for endless). `(↺↻3m/1m)×3` is three boxing rounds; `(↻15m)×1` is the one thing the notation could not say before — a stopwatch that runs once, because a stopwatch counts *length minus remaining* and so needs a length.
- **It closes itself.** When the last turn ends, the clock writes its own ✓, folds away, and the next booking below it moves up into the live seat — the same rule that already governed one-shot clocks.
- **`×2/3` while it runs**, so you can read how many turns are left, not just how many have passed.
- **The panel takes the same notation.** Type `3m/1m×3` into the Repeat box; no new control, because the box was already the place that asks how long a turn is. Parentheses are accepted, and `x` for `×`. MeOS reads all three shapes and always writes the one with parentheses.

### v4.1.145 (2026-09-05)
- **The panel opens downward by definition, not by accident.** It had always been told to open *upward* (`bottom:anchor(top)`) with a flip to below when there was no room — so it appeared below only because it was too tall to fit above. v4.1.143 stopped the footer wrapping, the panel got shorter, it fitted above, and up it went. (The v4.1.143 note below has the causality backwards.) Now `top:anchor(bottom)`, and the JS path for hosts without anchor positioning tries below first too; the flip stays as the escape.
- **Ticking Repeat asks for the length.** Checking `□ Repeat ↺↻` now focuses the cycle box and takes `Set ⏰` back out of reach until something is typed there. A tick with an empty box used to set a clock with no repeat at all — the tick said one thing and the clock did another.

### v4.1.143 (2026-09-05)
- **Arrows are coloured whether or not there is a repeat** — the colouring, and the cutting of them out of the orange, sat inside the branch for repeating clocks, so a line carrying only `↺↻` was left orange inside the membrane and colourless outside it. v4.1.1108 separated the arrow from the cycle in the notation; the drawing had not caught up.
- **The footer stops wrapping** — with the direction switch gone there are three controls again, so the row fits on one line. (This note originally claimed it put the panel back below the button; it did the opposite. See v4.1.144.)

### v4.1.142 (2026-09-05)
- **Both faces by default** — the direction switch is gone from the panel; a clock set here always gets `↺↻`, so remaining and elapsed both appear. Anyone who wants one face deletes one arrow in the text, which still reads. One control fewer, one thing fewer to know.
- **Set ⏰ waits until you have said something** — it sits at the right, pale and unclickable until a date, a time, a repeat, a tag or a lock has been touched, and then it darkens. Nobody opens this panel to press Set on what is already there.
- **The round number is neither the ground nor a face** — orange is the colour the whole line turns, and green and cyan belong to the two figures, so the round takes the editor's own foreground.

### v4.1.141 (2026-09-05)
- **The round number comes back inside the comment** — a clock stands inside its comment, before the `-->`; the amber ×N had been put at the end of the line, outside it. Keeping the two apart without leaving the comment just needs one character of distance: the figures sit one place before the `-->`, the round immediately before it. Different places, so the order is settled by the places.

### v4.1.140 (2026-09-05)
- **×0 shows again** — the round was read as `round || 1`, and `||` turns a legitimate 0 into 1, so the wait always claimed to be the first round.
- **Both arrows are cut out of the orange** — only the last one was, leaving the first still orange whenever the membrane's lines turn raw.
- **The round has its own colour and its own place** — remaining and elapsed say where you are inside a round; the round number says which round. Different jobs, so it sits at the end of the line in amber, as a decoration of its own. Being somewhere else also means it cannot get into a drawing-order argument with the figures.

### v4.1.139 (2026-09-05)
- **Each arrow takes its own colour** — the pair was coloured from the line's single direction, which for a two-faced line is neither of them, so both came out green. Reading the character itself also means `↻↺` works as well as `↺↻`: the order does not have to be remembered.
- **The two figures stop swapping places** — they were two decorations of the same kind at the same spot, and nothing decides which is drawn first. One decoration carrying a `before` and an `after` has an order by definition, and still holds two colours.

### v4.1.138 (2026-09-05)
- **`↺↻3m/1m` puts both faces on one line** — remaining in green and elapsed in cyan, from one start time. Two separate lines could drift apart the moment one of the times was edited; with one line there is nothing to keep in step, because there is only one time to write. The round is shown once, since both faces are watching the same round.
- The direction is carried through every rewrite, the scan included, so pausing or finishing a clock cannot quietly reduce it to a single arrow.

### v4.1.137 (2026-09-05)
- **The wait is round zero** — `×0` until the start time, so the number itself says nothing has begun. The first round starts at the gong.

### v4.1.136 (2026-09-05)
- **Before the gong there are no rounds to count, only time to measure** — an hour's wait on a four-minute cycle is not fifteen cycles; it is one wait. The countdown shows how long until the start, the stopwatch how long since the timer was set, and the round stays at 1. When the start time passes, 3m/1m begins and the two go back to sharing the round between them.

### v4.1.135 (2026-09-05)
- **The panel's footer wraps** — a fourth control pushed Set ⏰ off the edge. The row now folds instead of the panel growing, and copy ⏰ sits with the other switches so that the only thing standing on the right is the one that starts a clock.
- Its tip is a sentence shorter; the old one ran off the top of the strip.

### v4.1.134 (2026-09-05)
- **copy ⏰ actually responds** — the button existed and the branch that answers it existed, but the panel finds out which button was pressed by walking up from the click through a list of ids, and the new one was not on the list. A branch nobody can reach looks exactly like a branch that does nothing.

### v4.1.133 (2026-09-05)
- **copy ⏰** — takes the membrane's clock lines, and only those; the badge stays where it belongs. Paste them under another membrane's closing line and that membrane has the same clocks, because a clock belongs to whatever closes above it. No membrane is created and nothing is pasted for you: the button only saves the selecting.

### v4.1.132 (2026-09-05)
- **The figure takes the arrow's colour** — ↺ green for time left, ↻ cyan for time elapsed. The colours already existed on the arrows; carrying them to the numbers means the direction can be read from the number alone, without adding a colour to the page.
- **A repeating clock says which round it is on** — `×3` after the figure, counted in the same pass that works out the next bell. For a 3m/1m pair a round is the pair, which is how a boxing round is counted.

### v4.1.131 (2026-09-05)
- **The subtraction now uses the same rounding as the display** — remaining time is shown rounded up, and elapsed was being worked out from a rounded-down figure, so the pair came to a second over. The check for this is arithmetic rather than shape: it renders both faces from one instant and asserts they add to the length of the turn.

### v4.1.130 (2026-09-05)
- Version numbering settles back down: 1101–1120 were twenty steps past 110, so this is 130.
- **A clock with no membrane above it colours nothing** — it is just text now, so it no longer claims the line above as its partner.
- **Both faces read the same instant** — each was calling for the time of day on its own, and two calls a few milliseconds apart can fall either side of a second. One reading per repaint, so A + B stays equal to the length of the turn.
- **× removes the clock that is running** — a membrane can hold several now, and deleting one booking should not take the ones waiting behind it.

### v4.1.1120 (2026-09-05)
- **A clock belongs to the membrane that closes above it, or to nothing** — a ⏰ line anywhere inside a membrane was being adopted by it, which contradicts the notation: these lines are stacked under the closing membrane. So a line pasted into the middle of some text became the outer membrane's booking, and ringing jumped to the top of that membrane. A line with no closing membrane above it is now just text.
- **The two faces add up** — remaining and elapsed were each rounded down, so together they came to a second short of the round. Elapsed is now taken from the remaining figure as shown, which keeps A + B equal to the length of the turn on screen as well as in principle.

### v4.1.1119 (2026-09-05)
- **Clocks set on the same instant are one clock with two faces** — a round can be watched as time remaining and as time elapsed at once, which is not two timers but one interval read from both ends. Lines sharing a start time all show a figure, each in its own direction; lines with a different time are separate bookings, so only the one nearest the membrane runs. The figure is now worked out from the line rather than from the record, since the direction and the length belong to the line.
- When the bell goes, every line on that same instant is marked done together. Repeating ones are left alone; they have not finished.

### v4.1.1118 (2026-09-05)
- **Finishing a clock no longer flips its direction** — the write that marks one done passed the time, the hold and the lock, but not the direction or the cycle, so a stopwatch came back as `↺✓`. The omission was always there; it only became visible once the arrow was always written.
- **Two clocks set for the same minute are told apart by line** — the running line was identified by its time, which two bookings can share, and then both showed a figure and both took the direction of whichever one was armed.

### v4.1.1117 (2026-09-05)
- **One door builds the record** — a one-shot set from the panel built its own half-formed record, with no `when`, no signature and no position in the series. Without a `when` the guard that shows the figure on the running line only could not tell the lines apart, so both counted; without a signature the text could never re-arm it; and when it rang, it could not say which line had rung, so the ✓ landed on the first one. Membrane clocks are written into the text and left to the arming pass, the way repeating ones already were. Only a clock on the file itself, which has nowhere to be written, still keeps its own record.
- **The ✓ goes on the line that rang** — found by the record's `when` rather than by taking the first one that is not done.

### v4.1.1116 (2026-09-05)
- **The second booking now lands** — the append wrote a newline onto the end of the previous line, while the branch right below it, which has always worked, inserts at the start of the next one. It now uses that shape. The status bar reports a set clock whether or not the write succeeded, so a failed write said nothing at all; a write that comes back false now says so in the log.

### v4.1.1115 (2026-09-05)
- **A new booking is added, not written over the running one** — setting a clock from the panel replaced the first ⏰ line of the membrane, so the clock that was running vanished as you booked the next one. Callers that mean one particular clock — done, paused, renamed, resumed — now say which line they mean; the panel, which means "a new one", adds a line under the group.
- Both clock logs name the line they touched, so the next thing that goes wrong here can be read instead of guessed.

### v4.1.1114 (2026-09-05)
- **The turn's own length** — with `↻3m/1m`, the first entry of the series was written into the state every pass, so on the 1-minute turn the length was still 3 minutes and the elapsed figure started at 2.00. It now asks which turn ends at the time it is waiting for, and keeps that length and that position.
- **White survives inside the membrane** — the orange row paints with `!important`, so a colour laid on top only wins by creation order. The running part is cut out of the orange range instead, the way ✓ and ⏸ already were; the cut now takes a span, not a single character.
- **A ✓ where ⏸ belongs means paused** — the list's ☑ means running and the trailing ✓ means finished, which are opposite senses of one tick. Position decides: a ✓ in the face reads as paused and is rewritten to ⏸. Anyone who can type ⏸ still can.

### v4.1.1113 (2026-09-05)
- **v4.1.1111 had never run once** — it read `owner` above the line that declares it, so every pass threw a ReferenceError straight into the try/catch wrapped around it: nothing drawn, nothing said. The code now sits where `owner` exists and where the line is already known to be the running one. A check watches the order, because a swallowed error looks exactly like working code.

### v4.1.1112 (2026-09-05)
- **Only a finished clock gives up its place** — a paused one keeps it. Pausing says "I will run again", so it has no business handing the turn to the clock below. The ⏰ button and the list's checkbox both write the same ⏸ into the text, so all three doors agree without the rule being written three times.
- **A ✓ written by hand renames the line to FC** — the name is a copy of the state, so the state should carry it. The line then folds away and the next one moves up. The reverse is not read: FC without a ✓ was already given a meaning in v4.1.18 ("the ✓ was removed, run it again"), and one string cannot hold two intentions. Stopping a clock is ✓ or ⏸, and nothing else.

### v4.1.1111 (2026-09-05)
- **The series says which turn it is on** — with `↻3m/1m`, the part being counted right now is drawn in the editor's own foreground colour, so the pair itself shows where you are. Nothing is added to the line; the mark sits on the thing it describes.
- **The figure is no longer orange** — inside a membrane the whole line turns orange, and the countdown disappeared into it. It now takes the editor foreground, so what is running stands out from what is written.

### v4.1.1110 (2026-09-05)
- **Only the clock directly under the membrane runs** — two ⏰ lines on one membrane were fighting over one timer: the state is keyed by file and membrane, so both showed the same figure, the later one armed, and the ✓ landed on the first line instead. The clock nearest the membrane is the one that runs; the ones below it are bookings, and a booking has no figure, arms nothing, and can be edited without waking anything. A finished clock gives up its place, so when a one-shot is done the next line simply becomes the one that runs — no reordering, nothing remembered.

### v4.1.1109 (2026-09-05)
- **Direction and repeat are independent** — pressing the direction button switched Repeat on as well, and six places in the code threw the direction away whenever there was no cycle: the panel's answer, the arm-from-text path, and the one-shot write which simply passed `up: false`. So a stopwatch chosen in the panel was written as ↺, and even a hand-typed ↻ was discarded on the way back in. v4.1.1108 gave the arrow its own meaning; this gives it its own life.

### v4.1.1108 (2026-09-04)
- **The arrow is the direction, the number is the cycle** — a one-shot stopwatch could be chosen in the panel and was gone the moment it was written: the arrow was only ever written alongside a repeat, and reading a line without one always came back "countdown". Two facts now have two marks, and a clock line says what it is without anyone knowing a default. Lines already written keep working: no arrow still reads as countdown.

### v4.1.1107 (2026-09-04)
- **A scrollbar in the Tag&Go room** — the clock list is short enough to take in at a glance, but Tag&Go is where you go looking for something, and there you need to know how much further it runs and where in it you are. One bar says both. It borrows VS Code's own slider colours over a transparent track, so the panel gains no new colour, and the clock list keeps its hidden bar.

### v4.1.1106 (2026-09-04)
- **Don't write the badge while MeOS is moving the folds** — leaving raw mode wrote ⊕ over every ⊖ before the re-fold could run: the badge sync fires on a 120 ms timer, the re-fold of 600 membranes takes seconds, and by then the mode is already normal so v4.1.1105's guard no longer applied. The badge is intent, and a shape caught mid-move is not intent. The same hold now covers the startup restore, which is the path that folds *by* the badges — without it, the restore was free to overwrite its own instructions on the way.

### v4.1.1105 (2026-09-04)
- **The badge records intent, not what the screen happens to show** — raw mode opened the membranes and the badge sync wrote ⊕ over every ⊖, erasing the decision to keep them folded. Leaving raw then had nothing to restore. A membrane in raw mode no longer has its badge rewritten, and any rewrite that does happen now says so in the debug log — the month-old "my folded membranes keep expanding" has a trail to follow.
- **Redraw after the fold changes** — decorations are only applied to visible lines, so lines coming out from under a fold arrive still wearing what they wore while hidden. The redraw ran before the unfold, so it never reached them.

### v4.1.1104 (2026-09-04)
- **Raw mode opens the membranes inside it** — folding was the one thing left outside the mode. v4.0.444 made the mode a property of the membrane and wired up which lines show raw and which spec groups open, but never the membrane's own fold, so raw data stayed hidden under it. Entering raw now opens every membrane in scope; leaving raw puts them back the way the badges say, reading the same badges the startup restore reads. The caret-line raw display still leaves folds alone — that one is a window for editing, not a declaration.
- The mode change writes a line to the debug log, so what a press actually did is a fact rather than a guess.

### v4.1.1103 (2026-09-04)
- **Raw mode adds nothing** — there are two kinds of raw and they mean different things. A caret line is a window opened to edit through, and it still says ▲ when the membrane is folded. Raw mode is a declaration that this is how the file looks without MeOS, so not one character is added there.

### v4.1.1102 (2026-09-04)
- **The mark goes where the mark is** — a folded membrane shown as raw carried a ▼▲ at the head of the line, next to the real ▼ already there in the comment: two of the same thing, one of them a glyph standing outside the text that cannot be pressed. The ▲ now sits directly after the real ▼ inside the comment, so it reads `<!-- {* ▼▲mCN=…` — still raw data, one character added, and folded still says so.

### v4.1.1101 (2026-09-04)
- **Three lines are one thing** — the ▼ became a button again whenever the caret sat on ▲ or on the badge line. A line shows raw data not only when the caret is on it: ▼, ▲ and the badge are one group, so the caret on any of them puts all three into raw. Asking "was the caret on this exact line" missed that. It now asks the real question — at the caret position just before the click, was this line showing raw data — by passing that position to the same function the renderer uses.

### v4.1.110 (2026-09-04)
- **Ask whether the line was raw *before* the click** — v4.1.109 asked after, and pressing ▼ puts the caret on that line, which is what makes a line raw. So every press answered "this is raw" and no membrane could be toggled at all. A line counts as text only if it was already raw: either it shows raw with no caret on it (a Raw membrane), or the caret was already sitting there. Anything else is a click that landed on the decoration — a button press.

### v4.1.109 (2026-09-04)
- **A comment is not a button** — v4.1.108 only narrowed the ▼ target on raw lines; it still left a button inside a comment. There is no mark on that line at all: the ▼ you see in raw data is one character of a comment, not a decoration. Decorated means mark (press it); raw means text (edit it). The tip follows the same ruler, so nothing says "press me" where nothing can be pressed.
- The hit test now asks the same question the renderer asks, landing suppression included — otherwise pressing ▼ would make the line look raw and the second press would do nothing.

### v4.1.108 (2026-09-04)
- **The ▼ hit area follows the display state** — a membrane kept folding and unfolding "by itself" on ordinary clicks. The log named it: the click was on the ▼ button, but the finger was on the first character of the membrane name. v4.0.359 widened the target from the ▼ glyph to just before the name, which is right while the line is decorated — the hidden `<!-- {* ▼mCN=` columns all land there. On a line showing raw data those columns are real characters, and the last one is the name's first letter, the very character v4.0.368 colored as editable. Raw lines now hit only the mark itself.

### v4.1.107 (2026-09-04)
- **Aim the fold at the badge line, not at ▲** — an open membrane closed itself once, and never again. It is a race, not a mystery: leaving the membrane asks VS Code for new ranges, waits 150 ms, then folds at ▲ — and if the new ranges have not landed, no range starts at ▲, so the fold takes the innermost one that contains it, which is the membrane. The badge line only sits inside a range in the settled shape, so folding there either folds the badge group or does nothing at all. Either way it cannot reach the membrane.

### v4.1.106 (2026-09-04)
- **The badge folds back after the caret has been inside** — entering the membrane makes the badge's fold range vanish, and a range that vanishes comes back expanded, so nothing folded it again. The bookkeeping key now stays on ▲ whatever the shape does; only the command target moves.
- **The ⏰ line counts as part of the membrane** — ▼, ▲, badge and ⏰ are one group of four, so clicking the ⏰ line keeps the badge open. Only the open signal reaches it; the fold range still stops short, or the ⏰ would fold.
- **Never aim "unfold" at a hidden line** — a hidden line means something outside it is collapsed, so VS Code opens that instead: click a folded membrane, watch it expand. The fold side has had this guard since v4.0.186; the open side never did.

### v4.1.105 (2026-09-04)
- **The fold shape follows the caret** — v4.1.104 took the badge line out of the fold for good, so it stayed visible even with the caret outside; but FC means folding comment, so out means folded. Now the membrane folds up to ▲ only while the caret is inside it, and goes back to swallowing the badge line when the caret leaves. Neither moment crosses.
- One function decides the shape, and the open/close commands aim at the head it names. Shift the head without moving the target and "open the badge" becomes "open the membrane".

### v4.1.104 (2026-09-04)
- **The badge line moves out of the fold** — FC and UFC lines both live directly under the membrane, but only the ⏰ line survived folding; the badge went back to the right of the open membrane as a blue italic copy, which is the shape MeOS abandoned when badges became FC lines. The membrane now folds up to ▲ only, so the badge line stays where it belongs, folded or not — and it is real text, so it can be edited. The copy is gone.
- A fold needs a head line, and a head line is never hidden. Putting the block's head below ▲ is also what keeps the two ranges apart, so nothing crosses.

### v4.1.103 (2026-09-04)
- **The echo stops where the fold stops** — a folded membrane echoes its FC line at the end of the row, but it counted its own way (up to 4 spec lines) instead of asking the fold. A UFC (⏰) line is never folded, so it stayed visible *and* got echoed: the same alarm twice. The echo now ends at `meosPairBlockEnd`, the one ruler that decides what the fold hides.

### v4.1.102 (2026-09-03)
- **The ↩ goes 1px down** — 6, then 3, then 0, and one pixel is what was left.

### v4.1.101 (2026-09-03)
- **The ↩ moves up 3px** — with the glyph in a span of its own, its resting place is already lower than it
  used to be, so no nudge is the right nudge.

### v4.1.100 (2026-09-03)
- **The ↩ settles halfway.** Centred was too high, 6px dropped it onto the rim; 3px is where it reads as
  being in the middle of the circle.

### v4.1.99 (2026-09-03)
- **The circle is a circle again.** v4.1.98 moved the glyph by shrinking the button's height — but a webview
  is served with the host's own `box-sizing: border-box`, so that height became the outer height and the
  circle turned into a 17x9 ellipse. The glyph now sits in a span of its own and is nudged there; the button's
  box is not touched at all, so no box model can flatten it. The dev harness was missing the host's reset,
  which is why it drew a circle while the real panel drew an ellipse — it has the reset now.

### v4.1.98 (2026-09-03)
- **The ↩ sits 3px lower in its circle.** The glyph's own metrics carried it high; the circle itself is
  unchanged (the padding is taken out of the content height, so the outer 17px stays the same).

### v4.1.97 (2026-09-03)
- **Inside the pinned file, the 📌 becomes ↩ — the way back.** One circle carries both directions: press it
  anywhere to reach the pinned file, press it there to return to the file you came from. The way back is read
  from the recent list (the entry under the pin), so nothing new is remembered. With no file to go back to it
  stays the dimmed 📌 saying *you are here*.

### v4.1.96 (2026-09-03)
- **Setting a membrane colour now creates the badge if the membrane has not got one.** A colour lives in the
  membrane's badge (the `Mew!FC mCN (…)` line after the closing line). A membrane written by hand — or made
  by an older version — has no badge, so choosing a colour in Mepy did nothing at all, silently, and the
  membrane kept the colour its depth gives it. MeOS now writes the badge in the same shape it writes for its
  own membranes. Clearing a colour still creates nothing.

### v4.1.95 (2026-09-03)
- **The 📌 sits 5px higher**, so the white circle only just bites into the corner of the file-name box
  instead of resting on top of it.

### v4.1.94 (2026-09-03)
- **The 📌 shoulder is always there once a file is pinned.** In v4.1.93 it hid itself whenever there was
  nowhere to go — which meant it disappeared exactly when you were sitting in the pinned file, and a button
  you cannot see is a button you cannot learn. It now stays, and simply dims to say *you are here*.

### v4.1.93 (2026-09-03)
- **A 📌 on the shoulder of the file name takes you straight to the pinned file.** One click — no dropdown.
  It rides the corner of the box the way the ⊕/⊖ badges ride the A button, so it costs the name no width,
  and it appears only when there is somewhere to go: no pin, or you are already there, and it stays away.

### v4.1.92 (2026-09-03)
- **The clock list is about the file you have open.** A clock lives in a membrane, and a membrane lives in a
  file — so switching files switches the list, exactly like the H-TOC and the Tag & Go room in the same panel.
  Clocks running in other files are not lost: the status bar has always been the machine-wide one (the next
  bell, its name, `+N` for the rest, and one click gives you all of them with a way to go there).
- The **Tag & Go door now stands even when the file has no clock** — the room is about tags, not about clocks.
- The room and the door's count follow the file too, refreshed once when the file changes.

### v4.1.91 (2026-09-03)
- **The number on a door counts what the door opens.** `Tag & Go · +7` was counting the clocks that did not
  fit in the five rows above it — but behind that door are the *tagged membranes of this file*, so those seven
  were never there. A number nobody could reach. The door now shows how many membranes it will list, and
  nothing when there are none.
- **A clock left on a closed untitled file is dropped from the list.** An untitled document cannot be reopened,
  so a clock hung on one becomes an address with no house. Pressing **New .md** a few times filled all five
  rows with those ghosts, which is why a brand-new file looked like it had never been reset. The list now
  shows only what you can still travel to; nothing is erased — a still-open untitled file is listed as before.

### v4.1.32 (2026-08-30)
- **The mark on the clock that rings next is a ring around the row, not a bar down its edge.** A straight bar
  meets a rounded corner badly — its ends stood outside the curve, like a strip of paper stuck on. A ring
  follows the corner, so nothing juts out, and the wash behind it is stronger now so the row is easy to find.
  The ring is a shadow rather than a border, so no column and no height moves by even a pixel.

### v4.1.33 (2026-08-30)
- **The clock that rings next is marked by a white row inside an orange ring, with plain dark text.** Three
  passes got here. A bar down the edge met the rounded corner badly and stood outside the curve. Filling the row
  with orange was clear but swallowed the ⏰ sitting in it — an alarm clock is red, and so is orange. So the fill
  is white, where that little red clock shows best, and only the ring carries colour: one thing in a row should
  speak in colour, not three. The white does the work against a dark theme; against a light one the ring does.
- The ring is a shadow, not a border, so no column and no height shifts by a pixel.

### v4.1.34 (2026-08-30)
- **The tail of a clock's name sat slightly high, as if it were a superscript.** A name is shown in two pieces so
  the end always survives, and each piece hides its own overflow — which, inside a flex row, costs a box its
  baseline: what gets used instead is the bottom of the box. Two boxes of different heights therefore sit at
  different levels, and the heights did differ, because a Japanese head and a digits-only tail are drawn in
  different faces. Both pieces now have the same stated line height, so whatever face is used the two boxes
  match. The row asks for baselines as well.
- The mark for the clock that rings next now uses plain black text: an alarm clock is red, and orange lettering
  around it was the same family of colour, which took the eye off the little clock the row is about.

### v4.1.90 (2026-09-03)
- **Found why the tooltips were missing**: v4.0.463 turns the shared tooltip off entirely while the ⏰ panel is
  open, and it does so long before any of the placement code — so the two attempts to fix the placement were
  edits to lines that never ran. The rule stays, because the shared tooltip really would cover the panel; the
  reason is now written where the next reader will meet it.
- **The panel's own strip takes over everything in it** — rows, buttons and boxes alike. A plain `title` is
  moved into the strip and removed, so the operating system's own tooltip cannot appear beside it: one panel,
  one place where writing appears.

### v4.1.89 (2026-09-03)
- **The clock list draws its own tooltip.** Twice now the shared one showed for some rows and not others, and
  twice I tried to fix it by reading the code and guessed wrong; a panel that needs one line of text does not
  need seven hundred lines of placement logic. The strip is glued to the top of the panel by CSS — the same
  place for every row, above everything, and it cannot be clicked. Its first line is the membrane's whole name.

### v4.1.88 (2026-09-03)
- **A row's tooltip sits just above the panel, always in the same place.** Following the row was the mistake:
  beside a row it always covers another one, and a list is read with the finger moving. Outside the panel and
  pinned to its top edge, it never covers anything and the eye never hunts for it. Its first line is the
  membrane's whole name, which is what the row had to shorten.
- **The tag bar holds ten**, most recently pressed first; the box finds the rest. What can be laid out has a
  limit, what can be searched does not. A tag you have selected is always kept on the bar even if it falls
  past the tenth, because a thing you just pressed should not vanish.

### v4.1.87 (2026-09-03)
- **A tag written from the panel landed outside the membrane and broke it.** The end of `… // comment *} -->`
  is two closing marks working as one, and only the last was being treated as the end — so the tag went in
  between them, putting `*}` in the middle of the line. The whole run of closing marks is taken as the end now,
  and a tag always lands inside the comment. The line rewriting is a plain function of the text, so it can be
  checked as strings.
- **Enter no longer fires Set from the Tag box.** Confirming a kana-kanji conversion and pressing Enter to mean
  "do it" come from the same key, and in a box that takes Japanese they cannot be told apart — so that box
  commits only when Set is pressed. Elsewhere an Enter arriving mid-conversion is ignored.

### v4.1.86 (2026-09-03)
- **Reopening ⏰▾ comes back to today** — unless the last one was set less than a minute ago, in which case
  everything is left as it was. Setting several things for next month in a row means your finger has not
  stopped; leaving it a minute means a different errand. It is the same minute `Stop ⇄ Undo` uses: the
  interval says what you meant.
- Underneath was a leftover from v4.1.83: with the year drum showing a decade, "go back to today" could not
  find this year inside the 2030s and silently stayed put. Going back now moves the window first.

### v4.1.85 (2026-09-03)
- README — the store page — now describes what v4.1 actually became: the stopwatch, the origin that does not
  move, the ⏰▾ panel, the list of the next five, and Tag & Go.

### v4.1.84 (2026-09-03)
- ⌥ Option on the year drum takes half as much of a push to move: 90 was as far past comfortable as 1 was
  short of it, so it sits between them at 45.
- The value you type into a drum is white while it is selected — orange on orange could not be read.

### v4.1.83 (2026-09-03)
- **The year drum shows a decade.** Ten years at a time, so plain scrolling turns within that decade and you
  can always see which ten you are in; ⌥ Option crosses into the next one, and the window follows. Option now
  moves slowly — the wheel's deltas are accumulated and spent a year at a time — instead of racing away with
  the trackpad's acceleration.
- **Double-click a drum and type the value.** Turning is for looking; typing is for when you already know, and
  2035 is faster said than found. Enter takes it, Escape drops it, and a year typed brings its decade with it,
  so you land where Option would have left you. Values outside a column's range stop at its ends rather than
  inventing one.

### v4.1.82 (2026-09-03)
- **A clock years away reads `≈4y 23:55.17`.** Nobody reads "0 days and 23 hours" about something four years
  off; what is wanted is roughly when, and whether it is still alive — so the days are dropped, the years are
  rounded, and `≈` says the number was rounded rather than pretending otherwise. Under a year it goes back to
  days, where days start to mean something again.
- **Rewriting the time by hand now moves the clock.** Setting 2029 from ▾ and then typing 2030 into the line
  left the clock still counting to 2029 — the text said one thing and the armed copy another. Only a change in
  what is *written* re-arms it, compared as text: recomputing would make a short form like `23:00` drift
  between today and tomorrow and never settle.
- **⌥ Option-scroll on the year runs past the end of the list**, a year per notch, in both directions. The
  short list is right for everyday use; what was missing was a way out of it, so the window moves instead of
  growing.

### v4.1.81 (2026-09-03)
- **One figure stays: the one the ⏰ button is showing.** That is the thing you actually want to know — which
  row the number on the button belongs to — and the other figures were only there to help say it, so they go
  after a few seconds and this one remains, still running, on a faint orange cushion. It is picked by the same
  value the button itself is drawn from, so the two can never point at different rows. Only one element is
  rewritten each second, which is what tooltips wanted anyway.

### v4.1.80 (2026-09-03)
- **The figures in the list run for a few seconds, then go.** Their job is to say which row the ⏰ button's
  number belongs to; once that is said there is no reason to keep moving, and the constant repainting was
  getting in the way of tooltips. They are **removed rather than frozen** — a frozen countdown would be a lie —
  which also hands the width back to the name. Opening the list, or doing anything in it, starts the few
  seconds again.
- **Any tag can be typed to narrow the list**, not only the ones on the bar; it filters as you type. A separate
  **＋** puts what you typed on the membrane the cursor is in, so narrowing and labelling are two buttons
  rather than one with two meanings.
- That box has in fact been invisible since v4.1.72: the list role hides every settings field, and the box was
  wearing the same class. It is exempted now.

### v4.1.79 (2026-09-03)
- **A tooltip in a popup list now appears beside the row you are pointing at.** It was never missing on the
  other rows — it was always drawn at the popup's top edge, which happens to be where the first row is, so
  every row's tip looked like the first row's. The comment above that code said the tip followed the item;
  the code took the popup's rectangle instead. It takes the hovered element's now. This mends every list in
  Me Dock, not only the clocks.

### v4.1.78 (2026-09-03)
- **A row in the clock list is the membrane's name.** The name looked cluttered because the date and time were
  eating the width; moving them into the tooltip hands the whole row to the name, which is the thing that says
  which membrane this is. The tooltip carries all of it — full name, the time it is set for, and how it repeats
  (`↺5m`), so you can see what kind of timer it is without opening anything.
- **A running clock shows its figure instead**, ticking, in the ⏰ colour — the same number the ⏰ button is
  showing, so the row it belongs to is obvious. This matters most in Tag & Go, where rows carry no highlight.
  The name stays beside it: the figure is short, and several clocks running at once should not become several
  anonymous numbers.
- Only the figure is rewritten each second, not the row, so nothing moves under a finger reaching for it.

### v4.1.77 (2026-09-03)
- **Dates on a clock carry their weekday** — `09/03(t)` — in the list, on the ⏰ line, and in the ▾ panel while
  you are choosing the start. A weekday is the thing a plan is actually remembered by.
- It is **worked out, not written**: the date is the truth and the day follows from it, so there is no second
  copy to fall out of step. On the line it is drawn beside the date rather than added to it, and if you type a
  day yourself it is read and then ignored, and not drawn twice. Letters are S-M-T-W-t-F-s, the spelling MeOS
  already uses in membrane names.

### v4.1.76 (2026-09-03)
- **Ticking a box in Tag & Go now shows the tick.** The clock really did start, but that room was built once,
  when its door was pressed, and nothing rebuilt it afterwards — so the mark never moved while the thing it
  marks did. Every hand that changes a clock now refreshes that room as well, from one function, so there is
  no place left to forget.
- **Names read the same in both places.** v4.1.75 gave the name a floor only inside Tag & Go; the list showing
  the same names had none. Both have it now, and tag chips stay in the room — the list is about times, so the
  whole width goes to the name, which is the shape from v4.1.28 with a floor added.

### v4.1.75 (2026-09-03)
- **Membrane names are readable in Tag & Go.** v4.1.74 only freed width when a tag was selected, which is not
  the state you are in when you walk into the room. Both ends of the name now have a floor they cannot be
  squeezed below, the ⏰ glyph is dropped there (that room is about membranes, not clocks) and the time is set
  smaller, so what is left goes to the name.

### v4.1.74 (2026-09-03)
- **A row in Tag & Go warped to the wrong membrane.** The rows were drawn from the tag search but the click
  looked the same position up in the clock list, so pressing the first row went to the first clock. Both now
  read the same list — the third time today that a mark and its action were drawn from two places.
- Names are readable again in that room: the tag you are filtering by is not repeated on every row, and a tag
  chip gives up its width to the membrane name rather than the other way round.

### v4.1.73 (2026-09-03)
- **Tag & Go.** The room behind the sixth row lists *membranes* carrying a tag — with a clock or without one.
  Click a row and you warp there. Tick the box and a clock already written on that membrane starts, after
  which it appears in the list by the one rule the list has always had: soonest first. Nothing is ever put
  into the list by hand, so there is still only one answer to "why is this here?".
- A membrane with no clock shows no time and no box to tick; click it, warp, and set one from ▾. Nothing is
  deleted from this room — it is where you look for something, not where you tidy up.
- The whole search runs only when the door is pressed, so no cursor movement pays for it.

### v4.1.72 (2026-09-02)
- **The list is back to the next five, with a sixth row as the door.** A list you read every day has to be
  short or it stops being read; gathering by tag is a different room, so it gets an entrance instead of being
  spread over the everyday view. The door sits where the sixth row would be, so the eye falls on it without
  being sent anywhere new, and it says how many are behind it. ⏰ always opens on the five.
- **`#tag0` puts a tag on the membrane the cursor is in, in one press** — and a second press takes it off, so
  the same button is both, and a mistake is undone by the hand that made it. It is the plainest way to begin:
  mark a few membranes and they gather.
- **Any tag can be typed** into the box beside it and entered the same way.

### v4.1.71 (2026-09-02)
- **A tag belongs to the membrane, not to the clock** — so it is read from the comment after the `//` on the
  opening line, which is where you are writing anyway. Being "the eyedrops membrane" is true whether a clock is
  set on it or not; hanging the label off the clock meant deleting the clock deleted the label too. Tags
  written on the ⏰ line by v4.1.70 are still read, but nothing is written there any more: one home, so the two
  can never disagree.
- The ▾ panel's **Tag** field writes into that comment, touching only the comment — never the membrane's name
  or its closing marks.

### v4.1.70 (2026-09-02)
- **Clocks can be tagged, and the bar under the list filters by tag.** A tag is written on the clock line
  itself — `#eyedrops` after the time — so it can be grepped, typed by hand, and travels with the file; nothing
  is kept on the side where the plan and its label could drift apart. A clock may carry as many as you like: a
  tag is a mark, not a box, so they are allowed to overlap.
- The bar shows only the tags actually in use, with `all` at its head. Pressing one narrows the list; pressing
  the same one again goes back to `all`, so there is no mode to remember, and a tag that stops being used stops
  being selected rather than leaving an empty list.
- Each row shows its tags, and the ▾ panel has a **Tag** field — opening it shows what the membrane already
  carries, and clearing it takes the tags off.

### v4.1.69 (2026-09-02)
- **Clicking the red warning dismisses it.** Waiting is only for before it has been read; once it has, the
  reader should be able to say so. The list stays open — only the card goes.

### v4.1.68 (2026-09-02)
- **Refusing to rest a locked clock now says so next to the list, in red, and stays there.** It used to be one
  line along the bottom edge of the window — the furthest point from the finger that had just clicked — and it
  was gone before the eye arrived. The card names the row it is about (red outline) and holds for nine seconds
  or until the next click. It also carries the way out: ⌥ Option-click the 🔐. A refusal that does not say what
  to do instead is only half an answer.

### v4.1.67 (2026-09-02)
- **A paused ⏸ is always red.** It used to be white where the line was orange and red elsewhere, which meant
  the same thing wore two colours depending on where you stood. Now that the ↺ and ↻ carry colour on the line,
  red is easy enough to find without the switch.
- **The list and the line no longer disagree about which way a clock runs.** A running clock kept the copy it
  was armed with, so editing ↻ to ↺ in the text left the list still saying ↻ — exactly the "hold two and one
  day they differ" this whole clock was built to avoid. The copy is now refreshed on every re-read; the time
  it rings at is not touched.
- **Clocks are re-read once typing settles**, on the same 400ms beat that already updates the 🐱 count and
  touches no text. Putting a sample inside a code fence now drops it there and then, instead of waiting for a
  save.
- **The ☐ itself is clickable.** It is a child of the button, so clicks on it were falling straight through —
  anywhere inside the visible box now counts, which is what a box is for.
- **The hour and minute open at the current time** rather than half an hour ahead.

### v4.1.66 (2026-09-02)
- **A sample inside a code fence became a real, locked clock again.** Two holes, both now shut. The fence
  guard only *counted* fence lines, so one unmatched ``` anywhere above turned every fence below it inside
  out; fences are now paired by marker and length the way CommonMark does it, and a ~~~ inside a ``` block is
  just text. And a clock, once armed, was never let go — catching the line for one instant while it was being
  pasted was enough to keep it alive forever. Re-arming now drops anything the text no longer states.
- Marks are no longer painted on clock lines inside a fence either: what is drawn and what is armed come from
  the same reading.
- **↺ is green and ↻ is cyan on the line itself** — which is where the colour was wanted. It is cut out of the
  orange first, as the ✓ and the ⏸ already were, so there is no contest over the character.
- The two mode buttons keep their rounded box when they are not checked — a box says a thing can be pressed,
  not that it is on — and the ☐ itself is about 1.4× larger.

### v4.1.65 (2026-09-02)
- **`☐ Repeat` is how a repeat is taken off.** The panel had no such state: an empty box meant "leave whatever
  is written alone", so there was nowhere to say "none". The panel now shows what the membrane already has when
  it opens — the repeat, its turns, and which way it runs — and Set writes back what you see. Changing the
  thing in front of you is the whole of it.
- **↺ is green and ↻ is cyan.** Orange belongs to the clock itself and blue to unlocking, so those were the
  free colours: green for a countdown (there is still time; the face turns orange then red when there isn't),
  cyan for a stopwatch, which only measures. The ↻ in the list is the same cyan — one thing, one colour. The
  two mode buttons went from 10px to 13px.
- **The lock lights the way Encrypt Me does**: orange 🔐 to lock, and once locked the shoulder 🔓 comes up in
  blue rather than staying grey.
- **A locked clock can be unlocked** — ⌥ Option-click the 🔐 in the list, which is where the lock is visible in
  the first place, and the tooltip there says so. Option is required so it cannot come off by a slip. Deleting
  the 🔐 from the line by hand works too; the clock lives in the text.

### v4.1.64 (2026-09-02)
- **The ⏰ ▾ panel now sets which way the clock runs.** `☐ ↺ countdown` is the default; press it and it becomes
  `☑ ↻ stopwatch`. Both ring at the same instants — only the figure is read the other way round.
- **What the columns set is the origin — the point the clock is counted from — and with a repeat it may be in
  the past.** "A time that has gone is a mistake" was only ever true of a one-off.
- **Repeat is typed, not picked**: `10m 3h 00 90m 1d` — `00` says the list ends there, so anything after it is
  kept but not used, which makes the box a place to leave a draft. Put `00` first to take the repeat off, so
  removing it needs no separate button. Units are s m h d w y, and a bare number means minutes. Leave the box
  empty and whatever is already written is left alone — setting a time and dropping a repeat are two different
  intentions. This replaces the one-tap 10 / 25 / 50 / 90 minutes.
- **The lock is now the same unit as Encrypt Me**: 🔐 with 🔓 on its shoulder, sitting beside the boxed
  `→ 2026-09-02 16:38`. Press whichever is lit — 🔐 to lock, the shoulder 🔓 to unlock — then Set.
- **On the line itself, only the locked state is written** (`⏰🔐`, the same character Encrypt Me uses; the old
  🔒 is still read). When it is not locked a dim 🔓 is *drawn* beside the ⏰ rather than written, since a mark
  you cannot press has no business becoming text you would then have to work out how to delete.

### v4.1.63 (2026-09-02)
- **The time written on a repeating clock is where it began, and it no longer moves.** It used to be rewritten
  at every bell, so after a few rounds there was nothing left to say when the thing had been started. It is
  now the origin of the series and stays put; each bell is worked out from it, which takes an arithmetic step
  and no stored state — so there is only ever one thing to be true, and no second copy to fall out of step
  with it. As a side effect a repeat no longer dirties the file every time it rings.
- **The order of an alternating repeat (`↺50/10`) is no longer rewritten either.** Which turn is next follows
  from the origin, so the numbers stay in the order they were written. One more thing that used to hold state
  now doesn't.
- Counting is done in constant time — whole rounds are skipped in one step — so a five-minute repeat begun a
  year ago is worked out without spinning through a hundred thousand turns.

### v4.1.62 (2026-09-02)
- **`Stop` pauses a clock; it does not end its round.** It used to move a repeat on to its next turn and set it
  going again, so the figure fell back to zero, the count carried on, and the bell still rang at the time that
  had supposedly been stopped. Stop now does what the ⏸ in the list has always done: the written time is left
  exactly as it was, ⏸ goes on the line, and the row unchecks. `Undo` simply checks it again — and if the time
  has gone by while it rested, it is worked out afresh onto the next turn. Nothing restarts on its own; only
  Undo restarts it. A clock locked with 🔒 refuses to rest, the same answer the list's ☐ gives.
- **A resting clock stays in the list.** It is a plan, not a memory, so it now sits with the running ones
  instead of being pushed out by them, and the list holds more rows (it scrolls, as it always did).
- **The ⏸ is white where the line is orange, and red everywhere else.** The distinction is the line's colour,
  not where the cursor happens to be — which is what "the rest is orange, so make it stand out" meant in the
  first place. And the white is no longer laid *over* the orange, where whichever was built first would win
  and the same line would come out white one moment and orange the next: the orange range now has that one
  character cut out of it, as was already done for the ✓.

### v4.1.61 (2026-09-02)
- **A resting clock's ⏸ is white while you are inside its membrane, and red once you leave.** Everything else
  on the line is orange, so the pause had nothing to distinguish it. White is enough while you are standing
  there — you have only just set it down. Red is for afterwards, when the thing you are apt to forget is that
  it is stopped at all.
- **Holding ⌥ Option puts `Stop` aside so the list can be opened.** The moment you most want to see what else
  is queued is the minute before a bell, which is exactly when the button had turned into `Stop` and the way
  in was painted over. Option stands the button down while it is held and gives it back the moment it is
  released — nothing is remembered, so there is no new mode. The click itself reads Option directly, so the
  press always matches the finger even if the redraw has not caught up.
- **A save that changes nothing no longer moves the update date.** Cmd+S writes the file whether or not it is
  dirty, and the date shown in Me Dock came from the file's timestamp, so pressing save twice moved it with
  nothing behind it. What that date is for is *when the content last changed*, so when the document is not
  dirty — which settles the question outright, with nothing to compare — the old timestamp is put back after
  the save.

### v4.1.60 (2026-09-02)
- **`↻` is a stopwatch now — the same clock, read the other way round.** `↻15` counts *up* from zero for
  fifteen minutes, goes back to zero, and measures again; `↺15` counts *down* to the same instant. The arrow
  says which way time is running, so there is nothing to memorise, and there is only one engine underneath:
  what is elapsed is simply the interval minus what is left. Nothing extra is stored — no lap number, no
  separate start — because a second thing to remember is a second thing that can disagree with the clock.
- **Neither kind stops on its own.** A countdown may be a weekly thing, and a wristwatch's stopwatch runs
  until you stop it, so both run until stopped: the × in the list, or `Stop` in the last minute.
- The status bar puts `↻` before the figure, since a membrane name is all the context it has; the list marks
  the row the same way. On the ⏰ line itself the figure is left bare — the `↻15` is right there beside it.
- Written by hand on the UFC line for now — put `↻15` at the end of the clock line, where `↺15` would go;
  the button that writes repeats is still to come.

### v4.1.59 (2026-09-02)
- **Stopping can be taken back.** For a minute afterwards the button reads `Undo`, and pressing it puts the
  clock back exactly as it was — so the two can be pressed back and forth as often as you like. Stopping a
  clock is not the sort of thing that should be unrecoverable; anyone can press the wrong button, which is why
  the × in the list stops a running clock instead of refusing. The offer expires after a minute, because
  undoing something from long ago means nothing.

### v4.1.58 (2026-09-02)
- **A repeat is written `↺` now — anticlockwise, because the count runs backwards.** The arrow says which way
  time is going, so there is nothing to memorise. `↻` is still read, so nothing already written breaks; the
  clockwise arrow is being kept for counting *up*.
- **Intervals take days, weeks and years**: `↺30d`, `↺2w`, `↺1y`. There is deliberately no month — a month is
  not a length, it is a rule about a calendar, and putting it in a column of lengths would make it a lie.
  Five weeks is `↺5w`; "the 15th of every month" belongs with the other calendar rules, later.
- **`Stop` no longer says something it will not do.** It appeared only while a sound was actually playing —
  so it vanished in the gaps of the countdown — and pressing it merely silenced the alarm while the clock went
  on to fire. It now appears for the whole of the last minute, with the time remaining beneath it, and pressing
  it ends that round: a one-off is marked done, a repeat moves on to its next turn.

### v4.1.57 (2026-08-31)
- **The whistle is a real whistle now** — three seconds of a high, steady tone. The system sounds are all single
  strikes, so no arrangement of them makes a sound that *holds*; MeOS builds the tone itself the first time it
  is needed and keeps it. Its ends are faded over a few hundredths of a second so it opens and closes instead of
  cracking. The count and the moment now differ in the shape of the sound, not only in its timing — short beats
  against one long note.

### v4.1.56 (2026-08-31)
- **The moment itself gets a whistle.** v4.1.55 had the ringing stop as the time arrived, but going quiet cannot
  say "now" — and with the view already there, nothing at all appeared to happen. The count is a sound that
  continues; the moment is a sound that ends. They should not be the same sound.
- **Being pulled back after the bell has moved you.** The report was that the screen sometimes flickers and stays
  where it was, which says the jump does happen and something undoes it afterwards — the view, not the caret,
  which is why watching the caret found nothing. The membrane is shown again once things have settled, and only
  if it has actually gone off screen. What the view was doing is recorded either way.

### v4.1.55 (2026-08-31)
- **The warning is now a countdown in three stages, the way it is called at an archery line.** Three seconds of
  sound a minute out, five seconds at thirty, and from ten seconds it does not stop until the time arrives.
  Near is louder than far, and the silences in between are what let each one land — a sound with nothing around
  it stops being heard within minutes. Stages closer together than the repeat itself are left out: a clock that
  comes round every minute has no "one minute to go".

### v4.1.54 (2026-08-31)
- **A repeating clock rings for a while and then goes quiet, instead of never stopping.** The warning starts
  thirty seconds ahead when the repeat is a minute or less, a minute ahead when it is longer, and the ringing
  ends when the time arrives. "Rings until you stop it" was decided for a bell that rings once; asked of a clock
  that returns every minute it becomes a chore, and a sound with no silence around it stops being a signal.
  A single, non-repeating clock keeps the old behaviour, warning ten seconds ahead.

### v4.1.53 (2026-08-31)
- **While the clock is ringing it shows what it is waiting for as well as how to stop it** — `Stop` above, the
  time until the next ring below. With a repeat, the ringing is exactly when you most want to know how long is
  left, and the face was giving that space to the word `Stop` alone. One control can say two things.
- **What the bell did is now always written to the MeOS Debug output channel**, whether or not the debug log is
  switched on. The notice that carried it disappears on its own, and a thing being chased must not vanish while
  you are looking at it. It still reaches the log file too, when a path is set.

### v4.1.52 (2026-08-31)
- **Setting a new time no longer wipes a repeat.** The panel wrote the time, the hold and the lock, and nothing
  else — so a `↻` typed onto the line disappeared the moment a time was set from the panel, and what looked like
  a one-minute repeat came back as whatever the panel had. Deciding a new time and giving up on repeating are
  two different intentions; one no longer drags the other along.
- **A ringing ⏰ stops leaning on the 🏠 beside it.** It swells with a transform, which costs no space, so it
  simply grew over its neighbour. The room it needs is now kept free from the start — nothing moves when it
  rings, and nothing is overlapped.
- The line the bell reports is shortened so it can be read without expanding the notice.

### v4.1.50 (2026-08-31)
- Groundwork for a report that the bell moves you to the membrane and then something moves you straight back:
  for six seconds after the bell has taken you somewhere, any move of the caret is recorded with how long after,
  which line, and — the part that settles it — whether a command did it or a hand did.

### v4.1.49 (2026-08-31)
- **The highlight button keeps its height whether or not it carries an underline.** Room for the line was being
  added only when a line was there, so the underlined face stood four pixels taller than its neighbours. The
  room is now always reserved and the growth cancelled, which leaves somewhere for the wave to be drawn without
  the button changing size. A control that changes size is a control that moves under your finger.

### v4.1.48 (2026-08-31)
- **The seconds stay, however far off the time is.** v4.1.47 dropped them past a year on the grounds that they
  carry no information at that distance — but the seconds are not there to say how many; they are there to say
  the thing is running. Take them away and a live countdown is indistinguishable from a frozen one, which is
  exactly the fault found earlier today. Larger units are added in front; nothing below is ever removed.

### v4.1.47 (2026-08-31)
- **A countdown longer than a day is counted in days, and one longer than a year in years.** Everything above an
  hour was being given in hours, so a month away read `720:00.00`. It now reads `30d 00:00.00`, and two years
  reads `2y 12d` — past a year, hours and seconds tell you nothing. The separators keep their jobs: a colon
  between hours and minutes, a full stop between minutes and seconds, and a space wherever a larger unit begins.

### v4.1.46 (2026-08-31)
- **The date wheels stay white until you choose a date, like the line beneath them.** v4.1.45 put today into the
  wheels and let the confirmed line say, in white, that no date had been chosen — but the wheels themselves went
  on showing today in orange. Orange had come to mean "chosen", so the same screen was using one colour for two
  things. The time columns are always orange, because a time is always used; only the date starts out white.

### v4.1.45 (2026-08-31)
- **The date wheels start on today, and Clear returns them to today.** They used to be left blank to say "no
  date chosen", which meant anyone wanting a date had nothing to adjust from — shifting by one day began with
  setting all three columns. Today is now sitting there as the ground to move from. Whether a date has actually
  been chosen is said by the line below instead: white until you touch it, orange once you have. One thing said
  in one place.
- This also closes a hole the day column opened: refilling it for a new month could clear the chosen day, and
  the confirmed line quietly fell back to a derived date. With today always selected, there is nothing to lose.

### v4.1.44 (2026-08-31)
- **⏰ rings ten seconds before it moves you.** The bell and the journey were the same instant, and a hand is
  still moving when a bell goes — mid-composition, with characters not yet committed. The view jumped, and what
  was being typed landed in the membrane it arrived at. Ringing first gives you the moment to stop; the move
  happens at the appointed time, as before. `laiMembrane.clockLeadSeconds` sets the warning (10 by default,
  0 for the old behaviour).

### v4.1.43 (2026-08-31)
- **The countdown on the membrane's line and the one on ⏰ now change in the same instant.** Each was counting a
  second at a time from whenever it happened to start, so the two crossed the second boundary at different
  moments and could be seen a second apart. Neither was wrong — each was right when it was drawn. They no longer
  count intervals at all: both are scheduled onto the moment the figure actually changes, worked out from the
  same target time, so they turn over together.

### v4.1.42 (2026-08-31)
- **The countdown on ⏰ keeps running once you leave the membrane it belongs to.** v4.1.37 moved *which* number
  is shown to the clock that rings next, but what decided whether to keep redrawing was still the membrane the
  caret sat in — so stepping out stopped the beat and the figure froze where it stood. Both now come from the
  same place: the number shown and the reason to keep showing it.

### v4.1.41 (2026-08-31)
- **After the × takes the line away, the caret steps up one line.** Removing a line pulls the one below it up
  under the caret — and that line is outside the membrane, where nothing shows you what just happened. A line
  higher puts you on the closing membrane or its badge comment, which unfolds where you stand and lists the
  spec lines that are left, so you can see for yourself that the ⏰ is no longer among them.

### v4.1.40 (2026-08-31)
- **The × removes a clock's line whether or not it is still running.** Deleting the line lived inside the branch
  that stops a running timer, so a clock whose time had passed lost its place in the list and kept its line —
  and the next time the file was opened, the line put it straight back. That is where "it came back after a
  restart" was coming from. The × means one thing, so it should not behave differently depending on state.
- One press is the whole of it: the line goes, and you are standing where it was. Want it back? Set a clock
  there again — that is what the jump is for.

### v4.1.39 (2026-08-31)
- **A clock written inside a code block is text, and MeOS now leaves it alone.** Quoting the notation in a
  fenced block — the way anyone documents it — was enough to arm a real clock, because the reader that finds
  clocks never looked for backticks. It went further and wrote the countdown into the sample line. The rule
  that a backtick makes what it holds into plain characters was settled in v4.0.58; this is the fourth place
  it had not reached. Without it, MeOS cannot be used to write about MeOS.

### v4.1.38 (2026-08-31)
- **Choosing a clock from the list takes you to the clock, not to the top of the membrane it belongs to.** A
  membrane can run to tens of thousands of lines, and arriving at its head told you nothing about where the
  clock line actually was — so a clock set somewhere by mistake had to be hunted for with a search. The list is
  about clocks; it now lands on the line the clock is written on, where you can read it, change it or delete it.
  Anyone can set one by accident, and finding it should not be a search.
- Being fetched by the bell still takes you to the head of the membrane: that journey is for reading what you
  left there, which is a different errand.

### v4.1.37 (2026-08-31)
- **A colon now only ever separates hours from minutes.** Past an hour the countdown read `18:26.07` — colon
  between hours and minutes, full stop between minutes and seconds — but under an hour it read `18:07`, putting
  a colon where the full stop belonged. The same mark meant two different things depending on how long the
  number happened to be, so a short one read as hours and minutes. Minutes and seconds are now always joined by
  a full stop: `18.07`. You can read it without counting the fields.
- **The number on ⏰ is the clock that rings next.** The button lit up whenever a clock was running anywhere,
  but the number beside it belonged to the membrane the caret happened to be in — one button answering from two
  different questions, which is how a clock nearly nineteen hours out came to be shown while a twenty-minute one
  was the one being waited on. Each membrane's own countdown was never lost: it sits on that membrane's closing
  line, where it has been since v4.0.451. The clock grows as that next one approaches, too.

### v4.1.36 (2026-08-31)
- **The orange ring on a running clock now goes round the whole control, not half of it.** It was drawn on the
  ⏰ face alone, so it stopped at the seam and left the ▾ standing outside — the outline of one piece broke in
  the middle. v4.1.18 had already settled this question for size: ⏰ and its ▾ are one piece, so what happens to
  the piece is applied to the piece. The ring simply never got moved across with it. Both faces now carry the
  same grey edge and read as a single white pill; only the ring speaks in colour.

### v4.1.35 (2026-08-30)
- **Unticking a clock set before v4.1.12 now sticks.** Resting a clock is recorded as a ⏸ on its line in the
  text — and a clock from the older scheme has no line, so the rest was recorded nowhere at all. It stopped for
  as long as the window stayed open, then the record in the file's mMETA membrane raised it again. Touching such
  a clock now moves that one clock into the text first, and from then on it behaves like any other. Nothing is
  written by merely opening a file: only the clock you actually press.
- **New command — MeOS: Sweep old ⏰ records out of mMETA.** It moves every remaining old record onto its own
  membrane in the text and clears the ones with nowhere to go, so the file ends up with a single place where a
  clock can live. It counts them for you first and waits for a yes; converting in bulk is a decision for a
  person to make, never something to do behind their back.

### v4.1.31 (2026-08-30)
- **Dropping a clock now clears every line that belongs to it, not just the first one found.** A membrane can
  end up carrying more than one clock line — inside a very large membrane, any clock line that is not directly
  under a closing membrane is taken as that membrane's — and the × was only ever removing the first.
- **The × now says what it actually removed**: the text line, the mMETA record, the list, and whether it is
  still running. A clock lives in three places, so seeing which one survived names the culprit instead of
  leaving it to guesswork.

### v4.1.30 (2026-08-30)
- **A clock on an older membrane no longer comes back after you drop it.** Clocks set before v4.1.12 live in the
  file's own mMETA membrane rather than on a line of text, and the × was only asking for that record to be
  written out "in a moment". Reload inside that moment and the request was gone, so the clock reappeared at the
  top of the list with nothing in the text to explain it. The × now writes straight away, and this window also
  remembers what you dropped, so a record that has not reached the disk yet cannot bring it back either.
- Because mMETA lives inside the file, dropping such a clock leaves the file unsaved — the × now says so.

### v4.1.29 (2026-08-30)
- **The × no longer closes the list.** Clearing something out is tidying, and you cannot finish tidying if the
  shelf disappears as you work. Choosing a row still closes the panel — that one means "take me there".
- **The day column now follows the month, leap years included.** February offers 28 days, or 29 in a leap year;
  the short months stop at 30. Nothing counts the days and no leap-year rule is written down — the date object
  already knows, and a rule copied here is a rule that drifts from the real one eventually. Pick the 31st and
  then move to February and the day settles onto the last one there is.
- Groundwork for a clock that landed seventy years in the future: every rewrite of a clock's line is now
  recorded, before and after, and a clock set more than five years out says so on the status bar as it happens.

### v4.1.28 (2026-08-30)
- **A clock's name is now shortened from the middle, never from the end.** Membranes copied with Mepy share a
  name and differ only in the minutes and seconds at the tail, so cutting the tail made every copy look
  identical. The last nine characters — hours, minutes, seconds and the zone, which is simply how a MeOS name
  is built — always survive; the head gives way first, then the tail if the panel is narrower still. No width
  is measured anywhere: one box shrinks, the other does not, and CSS settles it.
- **The scrolling columns stop at their ends, and the next stroke wraps around.** Reach 59 and it stays at 59;
  pause, stroke again, and it comes round to 00. The signal for "paused" was already there — the timer that
  settles the column onto a row — so nothing new had to be remembered.

### v4.1.27 (2026-08-30)
- **Edit a clock's time in the text, save, and the list now says so.** The timer was restarting correctly all
  along; the list simply never redrew. The guard that decides whether to redraw was built from five things —
  mode, time left, scope, inheritance, ringing — and the clock list was not one of them, so however much the
  list changed, an unchanged guard meant an unchanged panel. Worse, "time left" belongs to the membrane the
  caret is in, and a clock's line sits *below* its closing membrane, so editing one leaves that number at zero.
  What gets drawn is now part of deciding whether to draw.

### v4.1.26 (2026-08-30)
- **A finished clock in the list was showing the wrong time** — the moment the file happened to be opened,
  not the moment it rang, which is why every unticked row read the same time as every other. It now shows the
  time written on the membrane, so the list says when each one actually went off.

### v4.1.25 (2026-08-30)
- **Ticking a clock back on now starts it.** v4.1.24 answered "that time has passed" and stopped there, which
  was the wrong reply: someone who ticks the box has already decided to use it. The clock keeps the time of day
  it was given and moves to the next day that time comes round — the rule MeOS already had for a bare `18:30`,
  applied to a written date as well. The new date is written back into the line, so the page and the file agree.
  A repeating clock (`↻`) is left alone; it already knows how to find its next round.
- **A clock written on a membrane stays in the list even when it is not running.** Only finished and running
  clocks were being remembered, so a clock that was neither quietly slid out of the five-row window as the
  others refreshed — which is why unticking, then looking again, showed nothing to tick back on.
- **The clock that rings next is marked** — one row, a bar down its left edge and a faint wash. Only one, so
  there is a single place for the eye to land.

### v4.1.24 (2026-08-30)
- **A checkbox at the left of every clock in the list — which timers are in use.** Twenty years ago the same
  switch sat on a countdown timer written in BTRON's scripting language, and it is the piece the list was
  missing: a plan you are not running today is not a plan you want to throw away.
- **Resting is not deleting.** The × forgets a clock — the line goes, and it does not come back. A rest keeps
  the time exactly where it is written and simply stops it ringing, so one click brings it back at the same
  time. Skipping today's eye drops should not cost you the setting.
- The rest is written **in the text**, as `⏸` on the clock's own line, beside 🔒 and 👁. Keeping it anywhere
  else would mean the clock arms itself again the next time the file is opened.
- Ticking a clock back on **does not ask you for a time**: it uses the one already written. If that moment has
  gone, a repeating clock (`↻`) moves to its next round, and a one-off says so instead of guessing.
- The checkbox neither jumps nor closes the panel — it is there to pick several. 🔒 clocks cannot be rested,
  for the same reason they cannot be dropped.

### v4.1.23 (2026-08-30)
- **Repeating clocks.** `<!-- Mew!UFC ⏰ 2026-08-30 01:40 ↻05 -->` rings every five minutes. Several intervals
  alternate: `↻50/10` is fifty minutes, then ten, then fifty again. The order itself is the state — each time
  it rings, the first step moves to the back, so there is nothing else to keep track of.
- A repeating clock never gets a ✓; it is not finished. It keeps its time up to date and stays UFC.
- Away for a while? It skips the rounds you missed and sets the next one.
- **Seconds.** `09:30:15` as a time, and `↻30s` / `↻15s` as intervals — for the calls that come in the last
  minute. Written back only when there are seconds to write.

### v4.1.22 (2026-08-30)
- **The ✓ blinks in time with the button now.** It was drawn once a second, so a blink took two — while the
  button breathes in 0.8. The redraw runs faster while a clock is ringing, and goes back to its usual pace
  when the ringing stops.

### v4.1.21 (2026-08-30)
- **Fixed: folded comments that would not open again.** Click the membrane header and its comments should
  unfold. They did not, because the pass that folds them in bulk never told MeOS it had folded them — so MeOS
  went on believing they were open and never opened them. Only the editor’s own fold arrow could recover.

### v4.1.20 (2026-08-30)
- **The time left stands inside the comment**, just before the `-->`, the way the clock has always stood
  inside the comment field of a membrane line.
- **While a clock is ringing, its ✓ blinks** in step with the button — no new timer, just the beat that is
  already there.

### v4.1.19 (2026-08-30)
- **The ✓ is white — by making room for it, not by painting over it.** Two builds tried to win the colour
  fight; both lost, because whoever wins depends on which decoration was created first. The orange now skips
  that one character instead.
- **A spent clock folds away as it should.** Turning it back into an FC was not enough: the membrane still
  ended at its badge, so the comments below reached past it and a crossing pair of folds cannot fold. The
  membrane now ends where the folding comments end — and UFC, which never folds, stays outside.

### v4.1.18 (2026-08-29)
- **A clock that has rung becomes an FC again, and folds away.** UFC while it still has to be seen, FC once it
  is spent — the name carries the state. Clear the ✓, give it a new time, save: it starts again and takes its
  UFC back.
- The ✓ is white even on an orange line now. The orange was painted with `!important`, so white had to be too.
- **Dropping a clock from the history really drops it.** The line, the old entry in the file’s meta, and the
  remembered list — all three. One of them used to survive and put the clock back every time the file opened.
- The ⏰ and its ▾ grow together when a clock is ringing.

### v4.1.17 (2026-08-29)
- **UFC — a comment that does not fold.** `FC` is a Folding Comment; `UFC` is an Unfolding one. A clock is
  written as `<!-- Mew!UFC ⏰ 2026-09-01 20:05 -->` now, and the name itself says why it stays visible. It is
  a kind, not an exception for the clock: anything that has to stay in sight can wear it.
- Both are read. Clocks written by earlier builds as `Mew!FC ⏰` keep working, and keep staying open.

### v4.1.16 (2026-08-29)
- **The time left shows on the clock line itself.** A schedule earns its keep by being visible, so the ⏰ line
  is now one MeOS never folds — which is also what stops it from crossing the membrane fold that made the
  membrane collapse on its own. Folding hides the comments; the clock stays.
- Copying or duplicating a membrane still carries its clock along. What gets folded and what gets carried are
  two different questions, and they now have two different answers.

### v4.1.15 (2026-08-29)
- **Fixed: a membrane with a clock folded itself when you left it.** Its fold and the fold of the comments
  beneath it had come to overlap without nesting, and an overlap sends the fold outwards — onto the membrane.
  The clock line now belongs to the membrane, so the two nest again. It also means the clock travels with the
  membrane when you copy it.
- **One clock face, on the membrane header.** The time left was showing twice; and folding hides everything
  except the header, so the header is the one place that is always there.
- The ✓ turns white only while the cursor is in that membrane — where the line is showing raw in orange.

### v4.1.14 (2026-08-29)
- **The countdown now shows on the clock line as well.** Fold a membrane and its closing line goes with it,
  taking the time left along. The ⏰ line stays behind, so the clock now wears its face there too.
- **Past an hour, the time reads as hours.** `7:30.00` instead of `450:30` — a number you can picture.
- The ✓ on a clock that has rung is drawn in white, so it stands out on a line of orange raw text.

### v4.1.13 (2026-08-29)
- **The ⏰ button now writes the clock into the text.** Setting one leaves `<!-- Mew!FC ⏰ 2026-09-01 20:05 -->`
  under the membrane, where you can see it, search it and edit it by hand. The button writes an absolute time —
  "in 50 minutes" cannot survive being read back tomorrow. Written by hand, the short `23:00` still works.
- When it rings, a ✓ is written where the clock was. Dropping a clock removes the line.
- **Fixed: a clock was not attached to its membrane** when anything sat between them — a badge comment, for
  instance. Instructions stack under a block, so the search now steps over them to find the membrane.

### v4.1.12 (2026-08-29)
- **A clock can be written as text now.** `<!-- Mew!FC ⏰ 23:00 -->` under a membrane sets a clock on it —
  no Me Dock, no buttons. Write it in any editor, on any device, and MeOS picks it up when you open or save
  the file. Add 🔒 to lock it; a ✓ marks one that has already rung.
- Until now a clock lived inside the meta membrane, where you could neither see it nor search for it. In the
  text, it is visible where it applies, and `Mew!FC ⏰` finds every one you have set.
- Reading is generous, writing stays narrow: the line belongs to the membrane that closes just above it, but a
  clock written inside a membrane is understood too. Buttons still write to the old place for now.

### v4.1.11 (2026-08-29)
- **Both clock panels line up with the clock, by definition.** Their right edge is now declared to be the
  right edge of the ⏰▾ key itself, rather than worked out in arithmetic that depended on when it was measured.
  Nothing is computed, so nothing can drift — the history and the settings panel land in the same place.

### v4.1.10 (2026-08-29)
- **The history opens under the clock, not off to the left.** It was lining up with the ⏰ half rather than the
  whole key, and it was measured the instant it opened — before its contents were in it. It now lines up with
  the pair, and places itself again on the next frame, once it knows its real size.

### v4.1.9 (2026-08-29)
- **The clock now measures up to the sisters it stands with.** Their height comes from one shared rule that the
  clock was missing from, and their ▾ is a button — which does not inherit a font — while the clock's was a
  span, so the same character came out smaller. Both are fixed at the source rather than patched with numbers.
- **The hairline between a button and its ▾ is back.** It is the main button's own right edge, and the clock
  had been covering it — invisible while the fill was orange, and sorely missed once both halves went white.

### v4.1.8 (2026-08-29)
- **White under the clock.** A red ⏰ on an orange fill loses the very mark it is made of. The button is white
  now, like the reference group, and a running clock is said by the ring around it rather than by the fill.
- **The three ▾ menus are cut from one rule.** Same white, same glyph, same target — and the buttons they hang
  off share a height, so a ▾ can no longer come out smaller than its sisters'.

### v4.1.7 (2026-08-29)
- **The clock is no longer drawn faint.** Faint used to mean "no clock on the membrane you are standing in" —
  a leftover from when ⏰ was a mode tool. It is a doorway to your clocks now, and worth the same from
  anywhere. It lights up whenever a clock is running, wherever it was set.
- **It is shaped like its neighbours.** Same corners, size and fill as the four sisters it now stands with,
  in the clock's own orange.

### v4.1.6 (2026-08-29)
- **The clock moved into Hyper IDX, right of 🏠.** A clock is no longer a way to hold Pseudo👁 — it is a place
  you decided to come back to, which is what the four sisters are. ⏰ goes there, ▾ sets one, and the countdown
  travels with them.
- **A clock that has rung stays in the file.** It used to be deleted, so the list depended entirely on storage
  kept beside the app. Now the file remembers its last few, the way it already remembered the ones still
  running — open the file and the history comes back, whatever happened to the app.

### v4.1.5 (2026-08-28)
- **Any clock can be dropped — including one that is running.** Starting the wrong clock happens to everyone.
  × stops it first, then forgets it, and it takes you to the membrane before either.
- **A lock, for when you do mean a test paper.** 🔓/🔒 next to Set. Locked clocks cannot be dropped until the
  time is up, and their row shows 🔒 instead of ×. The choice applies to the clock you set next and goes back
  to off every time the panel opens, so a lock can never be left lying across your day.
- The × is drawn as a button now, not a faint mark.

### v4.1.4 (2026-08-28)
- **The clock history survives a restart.** It was kept in memory only, so closing the window — or installing
  the next build — emptied it. A list that dies is a state, not a history. It is stored with you now, not in
  the file: the file only carries a clock that has yet to ring.
- **× on a row forgets it — after taking you there.** You land on the membrane first, so if you did not mean
  it you are already standing where you can set it again. Running clocks have no ×: what you would want to
  drop there is the clock, not the memory of it, and a clock in progress has no way out by design.

### v4.1.3 (2026-08-28)
- **The date starts empty again, and clear works.** Drawing the summary line must not move the wheels: a big
  orange number on a wheel means *you chose this*, so putting the worked-out day there told a lie — and it
  overwrote clear the instant you pressed it.
- **The time is always orange.** A time is always used, so there is no unset state for it. Only the date can
  be empty, so only the date turns grey.
- Wider clock panel, so a selected year is not clipped. clear now looks like a button.

### v4.1.2 (2026-08-28)
- **One line at the bottom of the clock, instead of three places showing the same thing.** The date box, the
  time box and the echo line all carried the same value. Now a single line says what happens when you press
  Set — and you click that line to type it in, so the place you read is the place you write.
- **Orange is what you set, grey is what MeOS worked out.** Leave the date alone and it shows the day your
  time actually lands on — today, or tomorrow if that time has gone by — in grey. Touch a wheel and that
  half turns orange. (The old grey date was a sample string baked into the box, not a real date.)

### v4.1.1 (2026-08-28)
- **Going to a membrane opens it in the editor, not beside Me Dock.** Without naming a column, VS Code opens a
  document wherever you pressed — and you pressed inside the dock, which lives in the column next to the text.
  The column is not something to search for: the document is already open in one, or Me Dock is already watching
  one; failing both, the first.
- **⏰ shows the history, ▾ sets a clock.** They were opening the same panel, which left ▾ with nothing of its
  own to do. Now each has one job — and each gets the width its job needs (236 for names you can read, 172 for
  the wheels).
- **The panel stands away from Me Dock.** Its background was the dock's own dark, so the edge was invisible; it
  is lifted a step now, with a stronger border. Everything that is not the orange of a clock reads in the
  editor's own foreground instead of a faint grey, and the Date / Time headings take aqua — a different job from
  the clock values, so a different colour.

### v4.1.0 (2026-08-28)
- **⏰ opens inside Me Dock now, and it opens onto a list.** Up to five clocks you have set — the running ones
  first, in orange, then the rest in the order you set them. Click one and you are at that membrane. A clock you
  set marks a place you decided to come back to, so it keeps its worth after it has rung: what was there before
  was a *status*, this is a *history*.
- **The list says the time, not what is left of it.** A plan is remembered as "18:30"; the remaining time is a
  subtraction you do on the spot, and subtractions do not line up next to each other. The date appears only when
  it is not today — a date you already know adds nothing to read. (The face and the status bar keep counting
  down; those answer a different question — how long until I am wanted.)
- The panel is narrower: 190px instead of 236. What set the old width was the four digits of the year.


## v4.0 era — highlights (2026-08 →)

### v4.0.474 (2026-08-28)
- One more description of the superseded form removed from the feature list: MeOS reads its settings from a
  folding comment on the line below, not from the end of the line.

### v4.0.473 (2026-08-28)
- **The wheel follows your fingers again, and only lands when you let go.** The click-to-click feel came from
  snap points, which pulled every movement onto a row and left no in-between — so the picture disagreed with the
  hand. The snapping is gone; the numbers now move by pixels, the enlarged figure keeps up as they pass, and the
  nearest row is taken **when you lift your fingers**. Since the value is settled on release, the journey is free
  to be analogue.
- **The alarm can ring without a gap** — `laiMembrane.clockRepeatSeconds` takes decimals now, so 0.6 is
  effectively continuous. 0 still means one chime.
- The README's opening example gives a plain bullet its own folding comment too, so each line's instruction sits
  under it and says only what that line is.

### v4.0.472 (2026-08-28)
- **A careful stroke moves one row, not two.** The step threshold is raised — and raising it does not slow a fast
  sweep, because the operating system enlarges each scroll message *only* when your fingers move quickly. One
  threshold therefore gives both: crawl and it takes several messages to cross, sweep and every message crosses
  on its own. The same acceleration that caused the trouble in v4.0.467 is doing the work here.

### v4.0.471 (2026-08-28)
- **The clock rings loud enough to wake you.** Glass is a courtesy; an alarm has a job. The default is Sosumi now,
  and `laiMembrane.clockVolume` amplifies it past the file's own level (Basso, Funk and Submarine also carry;
  Ping and Tink stay gentle).
- **The README's opening example was teaching the superseded form.** It showed the instruction at the end of the
  line, which v4.0 moved *below* the line as a folding comment — the whole point being that a sentence keeps its
  own line and the page reads clean. The example and the sentence above it now show what MeOS actually writes.
- The two newest entries in the feature list carry the same `(v4.0)` mark as the rest of what is new.

### v4.0.470 (2026-08-28)
- **Lift your fingers and the number settles into the window by itself.** Until now the wheel repainted which row
  was chosen but never corrected where it sat, so the enlarged figure could come to rest half-way across the
  frame. It now glides into place, which is what makes "it landed" visible.
- The positions were being worked out from a hard-coded row height, so a border or a box-sizing difference of a
  pixel or two accumulated into exactly that drift. **Rows are counted by index now**, and each is placed from
  its own measured position, so any height of column centres correctly.
- The threshold for a step is lower, so a slow, careful stroke moves the wheel instead of feeling stuck.

### v4.0.469 (2026-08-28)
- **⏰ keeps ringing until you stop it**, the way an alarm clock does. A single chime can be missed and leaves
  nobody any the wiser; a sound that stops only when someone stops it *is* the proof that someone noticed. Press
  ⏰ — while it is ringing that is what the button does, and it does not open the menu, because what you want at
  that moment is quiet. The status bar entry stops it too. It gives up on its own after five minutes, so a
  machine left alone does not ring forever, and `laiMembrane.clockRepeatSeconds: 0` goes back to one chime.

### v4.0.468 (2026-08-28)
- **There were more than two paths that fold.** v4.0.466 fixed the two that the log caught in the act; counting
  every caller turned up a third that runs on the scroll signal — which is exactly what a click in the editor
  produces, and therefore the likeliest cause of the case reported as "just clicking in the editor". It now
  consults the same shared note, and writes to it before folding, like the other two. The hand-invoked "fold the
  spec lines" command was given the same courtesy, so pressing it twice cannot fold a membrane.

### v4.0.467 (2026-08-28)
- **One notch of the wheel moves one row, every time.** The same flick used to travel six rows or twenty-nine,
  because macOS inflates the size of each scroll message the faster your fingers move. Taking one row per message
  removes that entirely: acceleration swells what each message *says*, but not how many messages arrive, so
  distance now follows how far your fingers travelled rather than how fast. Sweeping from 00 to 59 in a couple of
  passes still works — a longer sweep simply sends more messages.

### v4.0.466 (2026-08-28)
- **The jump to the top of a membrane is fixed, and this time it was measured rather than guessed.** The log
  caught it: two folding paths folded the same block 2 ms apart. The first fold was correct; the second landed on
  a block that was already folded, and folding an already-folded block folds the **enclosing membrane** instead —
  which is why the view leapt three thousand lines to its head.
- The reason both ran is that **the guard only faced one way**: the batch path stood down while the per-caret
  path was working, but not the other way round. It faces both ways now.
- And the older guard — "only fold what is visible and actually open" — could not help here, because
  `visibleRanges` is still stale two milliseconds after a fold. Checking with your eyes cannot beat two
  milliseconds. So both paths now consult **a shared note of what was just folded**, written before folding
  rather than after; whichever path arrives second already knows.

### v4.0.465 (2026-08-28)
- **⏰ makes a sound.** Every other signal it had — the jump, the notice, the status bar — only reaches someone who
  is looking, and the whole reason to set a clock is that you are doing something else until it rings. MeOS
  borrows the operating system's own sound rather than shipping one (`laiMembrane.clockSound`: a name from
  /System/Library/Sounds on macOS, a beep on Windows; empty for silence).
- **The wheels stop when you touch them.** Snap points only take effect once scrolling has stopped, so a flick
  used to sail past them, and a click could not halt it because the momentum belongs to the OS, not to the page.
  Now each item is a hard stop, so a flick moves one step at a time — and touching a column writes its own
  position back, which cuts the momentum dead. Touch it and it stops.

### v4.0.464 (2026-08-28)
- **While the ⏰ panel is open, no tooltip appears at all.** The panel labels itself, so an explanation laid over
  it is only in the way. The JavaScript tips were already held back; the CSS ones fire on `:hover` alone and
  needed their own stop — a single marker on the document while the panel is open turns every one of them off,
  so nothing has to be listed button by button and a button added later is covered without thinking about it.

### v4.0.463 (2026-08-28)
- **⏰ and its ▾ are one piece again** — adjoining corners squared off, one line between them, like every other
  split button.
- **Two things that appeared miles from where they belonged now appear where they belong.** The view-mode tip and
  the clock panel were both being placed by measuring coordinates in JavaScript, and Me Dock lives under the
  host's CSS zoom, where those measurements do not line up. The house had already solved this once: **do not
  measure — let the thing be a child of the button and let CSS put it there.** The panel is now a child of ▾, and
  the mode tip joins the same `::after` family as ⚠️ and TOP. No coordinate arithmetic is left in either path.
- **The pickers are wheels now**: three rows, the middle one twice the size, and it is the middle row that is
  selected — so the frame you look at never moves and only the numbers travel under it. Scroll-snap does the
  work, so there is no inertia to tune, and a blank row above and below lets the first and last values reach the
  middle too.

### v4.0.462 (2026-08-28)
- **⏰ has a ▾ of its own**: a date on top (year · month · day), a time below (hour · minute), each a scrolling
  column **and** a box you can type into. The columns and the box read the same value, so choosing in one writes
  the other — there is never a second version of the truth. Leave the date empty and the time means today, or
  tomorrow if it has passed, which is the everyday case. `clear` empties it again. The four common durations
  stay one press away.
- It opens, positions and closes exactly like the table ▾ — the same furniture, not a new invention — but it
  keeps its own outside-click guard rather than riding on the other menu's state.

### v4.0.461 (2026-08-28)
- **The diagnostic log is off by default, and no longer carries a hard-coded path.** Two absolute paths from the
  author's own machine had been shipping inside the extension, so every install was firing failed file writes at
  a folder that does not exist on it. On the author's machine, where the path *does* exist, it was writing
  thousands of lines a week to a disk with 9 GiB free and keeping every one of them in the extension host's
  memory — the instrument was adding to the very slowness it was measuring. Set `laiMembrane.debugLogPath` to a
  file when you are chasing something; leave it empty and MeOS writes nothing and keeps nothing.

### v4.0.460 (2026-08-28)
- **A clock now survives a restart** — it is kept in the file's own mMETA membrane, beside the view modes, so it
  travels with the file and is still waiting on another machine. Until now it lived only in memory: closing the
  editor lost it, which meant it could not really be used as a plan.
- **What happens to a clock that ran out while you were away**: if it passed within the last five minutes it
  simply rings, as it would have. Older than that and it is quietly wound down — nothing stays held — and MeOS
  tells you which ones you missed. Nobody wants to be marched off to a membrane because of an alarm that went
  off three hours ago.

### v4.0.459 (2026-08-28)
- **⏰ grows as its time approaches.** The remaining time was already in three places, and all three had to be
  *read*. Size does not have to be read — it arrives on its own. Under five minutes the clock swells; under one
  minute it swells further and breathes. It grows with `transform`, so its **box never changes size** and the
  buttons beside it do not shift — a control that moves is a control you cannot hit.
- Nearness is measured in **actual time left**, not as a fraction: five minutes before the end is five minutes,
  whether the plan was ten minutes or next month.
- In the last minute the **status bar entry turns warning-coloured**, using VS Code's own colour — visible even
  with Me Dock closed.
- Fixed: the countdown was still gated on Pseudo-WYSIWYG, so **a plain bell showed no numbers at all** — left
  over from when ⏰ could be set from any view.

### v4.0.458 (2026-08-28)
- **⏰ takes a date as well as a time.** `18:30` · `9/1 18:30` · `2026-09-01 18:30` — and **how precisely you
  write it says what kind of plan it is**: a time alone means today, or tomorrow if it has passed; adding a day
  and month means this year; writing the year means that one day. So MeOS never has to ask whether you meant
  "every day" or "just once" — you already said. A date with no time means that day's 00:00, and a date that has
  already gone by is reported as a mistake rather than quietly moved to next year.
- A far-off plan is announced by **the date it points at**, not as mm:ss, which nobody can read.
- Long waits are armed in chunks: `setTimeout` overflows at about 24.8 days and fires **immediately**, which
  would have made every plan more than a month away go off at once.

### v4.0.457 (2026-08-28)
- **⏰ lists every clock you have running, and takes you to any of them.** A clock you set is a plan, and a plan
  you cannot see a list of is not a schedule — one is easy to hold in your head, three are not. The list sits at
  the top of the menu ⏰ already opened, soonest first, saying for each whether it is holding that membrane or
  only ringing; pick one and you are there, opening the file if it was closed. The ⏰ in the status bar opens the
  same menu, so there are two doors and one room.
- Choosing a membrane yourself does **not** put up the ↩ Back marker — that is reserved for when the bell moved
  you. When you went on purpose, you know where you came from, and the ◀ line history is already there.

### v4.0.456 (2026-08-28)
- **⏰ is its own button now**, standing beside 👁🥩 to the right of ⚠️. A 15px badge on a button's shoulder stays
  a 15px badge however you paint it — v4.0.448 made it white and it still sank. As a piece in its own right it
  is built like its neighbour ⚠️: grey while nothing is running, lit orange while it is.
- Splitting it settled something else: **one piece says one thing.** The face now reports only the view mode;
  the remaining time lives in ⏰, where it belongs. Until now the mode button carried both.

### v4.0.455 (2026-08-28)
- **The view-mode button and its ⏰ have moved to Navigate Me!, immediately right of ⚠️.** In Format Me every
  other control writes something — `==`, 👻, `A²`, `##`, ▦, 🐱 all put characters in the file — and this one
  writes nothing at all; that was the misfit. Next to ⚠️ it joins the row that reports **what the membrane you
  are in is like**: ⚠️ says it is broken, 🥩 says it is showing its raw data. The ⏰ travels with it, because the
  view you set it from is what decides whether it locks or merely rings — a link you can only read while the two
  stand together.

### v4.0.454 (2026-08-27)
- **MeOS carried you off, so MeOS hands you the way back.** After the bell takes you to a membrane, the status
  bar slot that was counting down turns into **↩ Back**, naming the membrane you were in. One press returns you
  to the exact line — reopening the file if you closed the tab. It stays until you press it, because "you can go
  back" stays true until you do. (The line history ◀ still works; it was simply never in front of your eyes at
  the moment you needed it.)

### v4.0.453 (2026-08-27)
- **The clock stops being only a lock and becomes a bell.** When the time comes, MeOS now takes you to the
  membrane. Write the next job inside a membrane, set a time on it, and it comes and finds you — the schedule
  lives in the place it is about, the way a 👻 note does, so there is nothing to remember about where you put it.
  Whatever you then write there is the record; no separate log is needed.
- **A clock time works as well as a duration** — "18:30", for the end of a period or a hand-over. A time already
  past means tomorrow.
- **What the clock does is decided by the view you set it from**: from Pseudo-WYSIWYG it holds the membrane (the
  test paper — no way out, then back to Normal when it rings); from anywhere else it is only a bell and touches
  nothing. So ⏰ is available in every view again — v4.0.449 hid it outside Pseudo, and this use outgrew that.
- Your position is pushed to the line history before the jump, so ◀ takes you back to what you were doing.

### v4.0.452 (2026-08-27)
- **A setting on an outer membrane already reaches everything inside it** — that is what lexical scope means, and
  setting the ground outside every membrane reproduces the old whole-file behaviour. **But the button was not
  saying so**: it read only a membrane's *own* setting, so standing inside a child that was showing Raw by
  inheritance it announced "Normal". The face now shows the mode that is actually in force, and clicking cycles
  from there.
- That raised the question the old face hid: **can a child be Normal inside a Raw parent?** It can now. The rule
  generalises "don't write the default" — **write only when it differs from what encloses it**. Choose the value
  you would have inherited and the entry is removed (back to following); choose a different one and it is
  written. So a membrane can opt out of its parent in either direction, and the file keeps no redundant entries.
- The tip says when a mode was handed down from outside.

### v4.0.451 (2026-08-27)
- **The countdown stands inside the closing comment**, right after the `//`: `▲name // ⏰ 0:33 comment2`. The
  space to the right of `//` is the part a person types into and rarely fills on a closing membrane — so the
  clock borrows it rather than claiming a place of its own, and lands in the same column whether that comment is
  long, short, or absent. v4.0.450 put it just left of the `//`, which was still outside the comment.

### v4.0.450 (2026-08-27)
- **The countdown now sits immediately after the membrane's name**, before its closing comment rather than after
  it. Put on the right, the clock drifts far out on a membrane with a long comment and sits close in on one with
  a short comment — its position tells you about the comment instead of about the timer. After the name it lands
  in the same place on every membrane.

### v4.0.449 (2026-08-27)
- **The remaining time now sits on the membrane's own closing line.** One status bar entry could not say *which*
  membrane it belonged to, and a second timer pushed the first one off. A membrane's things belong on the
  membrane — and the closing line is exactly where someone who has finished the questions arrives. The line is
  looked up by name each tick, so it follows the membrane as the file is edited. The status bar stays as the
  summary and now says how many other timers are running.
- **⏰ only appears while you are in a Pseudo-WYSIWYG membrane.** The timer belongs to that view; a button that
  cannot mean anything where it is standing should not be standing there.
- **When the time is up the membrane goes to Normal**, not back to whatever it was. With ⏰ living in Pseudo, "what
  it was" is always Pseudo — so the answers would never come back. The bell rings, and the answers show.
- **Clicking the `⋯` of a folded spec block in a Pseudo membrane re-folds immediately** instead of after a second.
  That `⋯` is VS Code's own "this is folded" marker and clicking it means unfold, so the flash cannot be removed
  entirely — but the wait was ours, and it is gone.

### v4.0.448 (2026-08-27)
- **The colour that was supposed to tell you the mode had never once appeared.** An old `#raw-toggle` id rule sat
  further down the stylesheet painting the button the same tan whatever mode it was in, and an id beats three
  classes — so v4.0.440's "the colour says which view you are in" was dead on arrival. CSS resolves by strength,
  not by order. The id rule is gone; the face is decided by one class rule, and Raw takes the tan that has meant
  Raw in MeOS all along.
- **When the time is up, the membrane goes back on its own.** Pressing ⏰ chooses *a fifty-minute test*, not
  *being in Pseudo-WYSIWYG* — the view was the timer's, not yours. So the timer now restores whatever the
  membrane was before it started, and there is no button left to forget. If you had deliberately set that
  membrane to Pseudo yourself, that is what it returns to.
- **The remaining time is visible from anywhere** — a status bar entry, not just the button face, which only
  showed while the caret sat inside that membrane. Click it to open the timer menu.
- The timer badge is ⏰ on white; a small emoji on a dark disc simply sinks.

### v4.0.447 (2026-08-27)
- **Raw draws nothing — including the membrane lanes.** The vertical membrane bars kept showing inside a Raw
  membrane. Raw promises that MeOS puts nothing on the page; the old whole-file Raw cleared the lanes with
  everything else, and when Raw became per-membrane this one path was left behind. A Raw line now yields its lane
  for exactly the reason the caret line already does: nothing decorative goes where the raw data is showing.
- **When the timer ends, the notice carries the way out.** Time running out unlocks the exit but deliberately
  does not change the view — which is right, except the notice was a piece of paper that vanishes: once you
  dismissed it, nothing on screen said you were still in Pseudo-WYSIWYG or how to see the answers. The notice now
  offers **Show the answers**, which returns that one membrane to Normal. What a person switched on, a person
  still switches off — this just hands them the handle.
- The timer glyph is now ⏳ instead of ⏱.

### v4.0.446 (2026-08-27)
- **The saved/unsaved dot now reacts to MeOS's own edits.** Setting a view mode writes to the mMETA membrane, so
  the file becomes dirty — but the dot stayed on the green × as if nothing had happened, and nothing prompted a
  ⌘S. The dot was being posted from below the gate that suppresses redraws during MeOS's own batch edits, so
  every edit MeOS made on its own left the mark behind. Whether a file is saved is a **fact**, not a redraw; it
  now goes out ahead of that gate, from a single place, no matter who did the writing.

### v4.0.445 (2026-08-27)
- **A membrane's view mode is saved in the file, in its mMETA membrane** — the same place Format colours and
  reference settings already live, so it travels with the file through Git and does not evaporate when you switch
  machines. Yesterday's test paper is still a test paper tomorrow.
- Calling Raw "temporary" was the wrong split. Anything temporary needs *someone* to decide when it ends, and a
  machine deciding that means you can never tell when it went back. **What a person switched on, a person switches
  off** — then what the button shows and what is remembered always agree. Only membranes you actually set are
  written; a membrane left on Normal writes nothing at all.
- **The tip now names both destinations.** Click and Option-click already went forward and backward round the
  three modes — so from Raw, one Option-click returns you to Normal — but the tip only said "goes round the other
  way", which does not tell you what you will get. It now reads `Click → Raw view Raw🥩` /
  `⌥ Opt-click → Normal view 👁🥩`, for the membrane you are in.

### v4.0.444 (2026-08-27)
- **A view mode is a property of a membrane, not a state of the editor.** Until now one session held a single
  "current mode" and worked out the range from where the caret happened to be — so the setting followed the caret
  around and one file could never say *this part is a test paper, this part is a draft*. Now each membrane keeps
  its own setting, and the rule is one line: **use this membrane's setting; if it has none, the membrane outside
  it; failing that, normal.** Lexical scope, so nesting is right for free — an inner membrane that says nothing
  inherits, and an inner membrane that speaks wins.
- **The button means one thing**: set the mode of the membrane the caret is in. Move to another membrane and the
  face shows *that* membrane's setting. Scroll all you like — nothing else changes.
- **The timer is per membrane too**, which is what makes the test paper work: hold one membrane in
  Pseudo-WYSIWYG for fifty minutes while the rest of the file stays perfectly writable.
- Internally this removed the last of the special cases. The two folding paths no longer track "what is open"
  in a sentinel that grows a new value per mode; they state the desired shape in full every time and apply only
  the difference. Zero branches on mode, so the class of bug behind v4.0.441–443 cannot recur.
- A file with no membrane set to anything builds no map at all — identical behaviour and cost to before.

### v4.0.443 (2026-08-27)
- **Three reported bugs, one hole.** When Raw became per-membrane in v4.0.441, only the place that answers
  *which lines show their raw data* learned the new meaning. The two paths that **fold and unfold the FC lines**
  were left speaking the old language — "if Raw, the whole file". So entering Raw threw every FC block in the
  file open (looked like other membranes had gone raw), the screen moved, the batch folder woke up and shut them
  again one at a time, and each fold that landed on an already-folded block folded the **membrane** instead and
  jumped to its head. Opening scope now follows the band, and the batch path asks the same single question.
- **No bare `fold(everything)` is left.** Folding a block that is already folded is what warps the caret to the
  top of a membrane (known since v4.0.188); every fold now goes through the "visible and actually open" guard.
- **Pressing the button now finishes the job on the spot.** Fold and unfold only work on the focused editor, so
  while focus sat in Me Dock the fold half of a mode change quietly did nothing and only happened on your next
  click. Switching a mode now returns focus to the editor first. (Not stealing focus is a rule about *startup* —
  when a person presses a button themselves, the whole result should happen at once.)

### v4.0.442 (2026-08-27)
- **A timer for Pseudo-WYSIWYG — the file becomes a test paper.** Hold the view for 10 / 25 / 50 / 90 minutes
  (or your own number) and there is no way out until the time is up. The answers are already in the file, hidden
  in 👻, so the moment it ends you mark your own work — and the same file can be sat again tomorrow, or used as a
  memory sheet. A ghost is an invisible sheet of scrap paper that never leaves the spot it was written on: unlike
  a separate notes pane, you cannot lose track of where an answer lives.
- **The time closes the exit, not the view.** When it ends, nothing switches on your behalf — the way out simply
  comes back, and checking your answers starts with your own click.
- **There is a way to stop it early, but not by accident**: ⏱ → pick → confirm. A lock its own owner cannot
  release is a promise the software cannot keep anyway.
- The remaining time is counted in the panel and shown on the button face (`Pseudo👁 49:12`), so nothing has to be
  opened to see it, and there is no per-second traffic.

### v4.0.441 (2026-08-27)
- **One button, three faces.** The two separate toggles turn out to have been a single three-way switch all along:
  👁🥩 Normal, Raw🥩, Pseudo👁. Normal is not "neither" — it is one of the three, so it gets a mark of its own.
  One axis runs through all three: *how much raw data you are shown* — a whole membrane, one line, or none.
  Click steps along it; Option-click steps back. Three clicks always bring you home.
- **Raw is now per-membrane, not per-file.** It used to flip the entire document, which was both wasteful and a
  second code path that bypassed the twelve per-line decorators. Raw is now a *band* added to the one place that
  already answers "which lines show their raw data" — so all twelve follow at once, and the whole-file shortcut
  (and the "remember to clear this decoration too" contract that came with it) is gone.
- **Pseudo-WYSIWYG hides plain strikethrough too**, the way 👻 already did. A strikethrough says "I removed this,
  and I am showing you that I removed it" — a writer's working mark. A reader has no use for it. `~~not` is left
  alone: it never claimed to be a strikethrough, it only carries a colour.

### v4.0.440 (2026-08-27)
- **Option-click on this button swaps which button it is, and nothing more.** Unlike the format buttons, this one is
  already a toggle in its own right — pressing enters a view, pressing again leaves it — so asking Option to also
  mean enter/leave made the gesture say two things at once. Plain click works the face that is showing; Option-click
  changes which face that is, stepping out of whatever view is on rather than jumping across to the other one.
- **The colour says which view you are in**: pale when neither, brown for Raw, blue for Reading.
- **Pasting in Reading view no longer reveals a folding comment.** v4.0.438 left the folding path entirely in
  reading view, so a comment arriving with pasted text had nobody to close it. Reading view now skips only the
  opening; the closing still runs.

### v4.0.439 (2026-08-27)
- **In Reading view, Option shows 👁 Raw again.** The face was decided by "reading *or* Option held", so once
  reading was on there was nothing left for Option to say. The other face is whatever the current one is not, so it
  is decided by one or the other, never both — and pressing the button now does exactly what its face says, in all
  four combinations.

### v4.0.438 (2026-08-27)
- **Reading view** — the finished text and nothing else. The caret stops opening the raw data as it moves, the
  folding comments stay closed, and anything commented out with 👻 stays gone. A draft can be read the way a reader
  will meet it, with the edits taken out of sight rather than out of the file.
- It is the other face of `👁 Raw`, reached with ⌥ Opt: Raw shows everything, Reading shows nothing. The two are
  opposites, so they cannot both be on.
- Also on the command palette as **MeOS: Toggle Reading View**, for anyone who wants it on a key.

### v4.0.437 (2026-08-27)
- **The `□ ~~` tip opens upward again** — below, it covered the panel it belongs to.
- **It is no longer see-through.** The tip was never transparent: an unchecked box is dimmed with `opacity`, and a
  pseudo-element cannot escape its parent's opacity. Only the label is dimmed now, so the tip is drawn at full
  strength while the box looks exactly as it did.

### v4.0.436 (2026-08-27)
- **Tips inside the ▾ panel appear at once.** The `□ ~~` was not in the family whose tips are drawn in CSS, so it
  fell back to the shared tooltip that has to be placed by arithmetic and takes a moment to arrive. It sits in the
  family now, and opens downward — it lives at the top of the panel, where there is no room above.

### v4.0.435 (2026-08-27)
- **The 👻 button wears the colour it will write.** It was appearing and disappearing because two different hands
  painted that button and one of them was wiping it clean — the same split fixed in v4.0.421, in a second place.
  Both now paint the same value, so it no longer matters which runs last. The glyph is an emoji and keeps its own
  colours, but the background is the one that was chosen.

### v4.0.434 (2026-08-27)
- **A ghost keeps its colour.** Deleting the 👻 from the folding comment now leaves a finished, coloured
  strikethrough — one edit, nothing to choose again. v4.0.416 dropped the colour on the grounds that something
  invisible has no use for one, which only considered the time it spends invisible.

### v4.0.433 (2026-08-27)
- **The explanation moved out of the ▾ panel and onto the `□ ~~` itself.** Wording that is always on screen stops
  being help and becomes part of the furniture — and it was running off the left edge besides. It is there when
  someone hovers the thing they are wondering about.
- The 👻 on the button is about a third larger, the same way 🚫 is.

### v4.0.432 (2026-08-27)
- **Strikethrough now hides by default.** The button is 👻; a `□ ~~` in its ▾ menu brings the classic behaviour
  back, and Option still gives whichever one you are not set to. Same shape as the highlight button's `□ 🔗`.
- Text struck out in a diary is text you have finished with — crossing it out keeps showing you what you are done
  looking at. Hidden is the better default; the file keeps every character, and outside MeOS it is a strikethrough
  as before.
- The ▾ is where someone meeting 👻 for the first time finds out what it is: `□ ~~` sitting beside it says which
  family it belongs to.

### v4.0.431 (2026-08-27)
- The ⚠️ on the button is about a third larger; the count keeps its size, so the pill stays the height it was.

### v4.0.430 (2026-08-27)
- **Two tips at once, for the third time — fixed as a rule instead of a list.** Twice before, a button whose tip is
  drawn in CSS was added to a list of names the JavaScript tooltip skips; every new button reopened the hole. The
  JavaScript now looks at the button in front of it: if CSS is already showing the same words, it stays quiet. No
  list to keep, and buttons added later are covered without anyone remembering to.

### v4.0.429 (2026-08-27)
- **The ⚠️ tip appears where the button is.** It had fallen back to the shared tooltip that is positioned by
  arithmetic, and landed a panel away. It now uses the same CSS the buttons beside it use, drawn as a child of the
  button itself — nothing to calculate, nothing to get wrong.
- The count is white.
- **The gutter ⚠️ is yellow, like the button.** Two marks for the same thing should be the same colour; red already
  has a job here — it is the bar showing how far the broken membrane reaches. Extent in red, mark in yellow.

### v4.0.428 (2026-08-27)
- **⚠️ carries its count** as a raised number, the way 🐱 does — shown from two upward, since one needs no counting.
- **A ⚠️ appears in the gutter** on the end that still exists, so the place to fix it is marked, not just tallied.
  The membrane lane yields that one line, the way it already does for a bookmark: the glyph margin holds one icon.
- The button is a wider, rounder pill, matching the pieces beside it.

### v4.0.427 (2026-08-26)
- **⚠️ moves next to Warp** in Navigate Me!. It is a way of getting somewhere, so it belongs among the things that
  move you, not beside the field that renames what you are standing in.

### v4.0.426 (2026-08-26)
- **A ⚠️ button next to Edit Me.** Live only when a membrane in this file is broken; each press walks to the next of
  its two ends. The hover added in v4.0.425 could never have worked — decoration hovers answer over the text, and
  the red bar people point at lives in the gutter, so the answer was parked where the question is not asked.
- **Both ends are always shown, even when only one is real.** A membrane with no closing half runs to the end of the
  file, one with no opening half runs back to the start; being taken there says how far the red bar reaches better
  than the word "missing" does.
- The warning cache is now written by the renderer that actually draws the bar, which is why v4.0.425 found nothing.

### v4.0.425 (2026-08-26)
- **The red warning bar now answers when you hover it.** A membrane missing its other half draws a thick red line
  down the gutter, but finding the break in a 150,000-line file was another matter. Hovering any line the red bar
  reaches names the membrane, gives the line number of the end that exists as a link to jump to, and says plainly
  that the other end is missing.
- **A notice you cannot read is no notice at all.** The depth-mismatch message announced itself and vanished before
  it could be read; it now stays until dismissed.

### v4.0.424 (2026-08-26)
- **The tip's first line says what the button currently is.** It was hard-wired to announce a heading, so a
  bullet-only preset was introduced as "Heading (H3)" while showing a dash. It now reads from the same three cases
  the face does: heading, heading with a bullet, or bullet alone.

### v4.0.423 (2026-08-26)
- **A bullet-only preset gains a heading under Option** — H2, the level most used. What it lacks is a heading, so
  that is its other answer.
- Option can only carry one answer, and a moment ago that looked like a reason to do nothing here. It is not: the
  instruction lives in the folding comment, so a different level is one edit away. Change the H2 there for H1 or H3.

### v4.0.422 (2026-08-26)
- **Option is always the other answer.** No bullet on the preset, and it adds one; a bullet already there, and it
  takes it away and writes the heading alone. One rule instead of two.
- **A bullet-only preset does not transform.** Take its bullet away and nothing is left, so there is no other answer
  to offer — and offering a heading instead would mean choosing H1, H2 or H3, which Option cannot say. A button that
  has nothing to switch to stays as it is.

### v4.0.421 (2026-08-26)
- **The tip belongs to the face.** A button that has changed into something else was still explaining its old self.
  Now the second face brings its own tip and hands the first one back on release — one function owning both, for the
  heading and for strikethrough.
- **The heading button keeps its colour.** Changing face cleared the button's colours and nothing put them back,
  because drawing the face and painting the colours were two different hands. Coming back now includes the repaint.

### v4.0.420 (2026-08-26)
- **A bullet keeps its space.** Pressing Opt-# on an empty line left `-` with nothing after it, so the first thing
  typed stuck to the dash. In Markdown the mark is `- `, space included — the space was never trailing whitespace to
  be tidied away. Fixed where it was being dropped rather than added back afterwards, and in both places that make
  the same decision.
- **The face shows the colour it will apply**: `- A`, with A wearing the preset's text and background colour. If the
  colour turns out not to be wanted, deleting the folding comment is the whole undo.

### v4.0.419 (2026-08-26)
- **Hold Option and the heading button becomes a bullet.** `#` offers `-`, `##` offers `1.`, `###` is held in
  reserve and does not transform — an empty promise is worse than none. Heading and bullet were already the two axes
  of this button, so this is the axis it already had, reached the quick way instead of through the menu.
- Option here is a one-shot: the preset stays a heading, which is what it is used for.
- Every Format button now has a second face under Option.

### v4.0.418 (2026-08-26)
- Shorter tip on the strikethrough button.

### v4.0.417 (2026-08-26)
- **Hold Option and the strikethrough button turns into 👻.** Option showing a button's other face is already the
  rule — the highlight button takes on a link, the superscript button becomes subscript. v4.0.416 taught the button
  the new job but not the new face, so what it would do was invisible until it was done. One watcher still, shared by
  every button.

### v4.0.416 (2026-08-26)
- **👻 Comment out.** Opt-click the strikethrough button and the text stays in the file but is not shown at all —
  for the passage you are not using today and will use tomorrow. Strikethrough crosses something out and still shows
  it; this is the other half of that choice.
- It rides the notation already there: the text is plain `~~…~~` and the folding comment below says `👻`. The symbol
  carries, the instruction decides — the same rule `not` follows. Outside MeOS it renders as a strikethrough, which
  is the honest reading of *set aside for now*.
- Two ways back: put the caret on the line and the raw text appears as written, and the `<!-- Mew!FC ~~👻 -->` line
  underneath stays visible, so nothing is hidden without a trace. `~~#3👻` names the third one on the line.

### v4.0.415 (2026-08-26)
- **The raw line carries no colour and no background.** v4.0.412 through v4.0.414 kept moving toward painting the
  mark; the line under the caret is there to show the data as written, and decoration does not belong on it. Killing
  the theme's two-tone treatment of `***` needs one thing only: paint the whole mark — markers and content alike — in
  the editor's own foreground. Not adding a colour, but removing the difference the theme added.
- Keeping a specified colour out of the raw line also keeps it readable: black text with its background taken away
  disappears into a dark editor.

### v4.0.414 (2026-08-26)
- **The background hugs the content; only the colour reaches the markers.** Painting the whole mark on the raw line
  stretched the highlight box past the text it highlights. A background says *this is lit up*, so it belongs to the
  content. The markers needed one thing only — to stop being split into two colours by the theme — and that is the
  colour, not the background.

### v4.0.413 (2026-08-26)
- **On the raw line the whole mark is painted, markers included.** The markers had never been given a colour because
  they are normally hidden — there was nothing to colour. Once the caret's line stopped hiding them, the theme's own
  split (outer `*` as italic punctuation, inner `**` as bold) showed through. The mark is one thing, so it is painted
  as one thing. Where the markers are hidden, painting the content alone is still enough.
- The older bracketed forms are widened the same way.

### v4.0.412 (2026-08-26)
- **A mark is painted in one colour on the raw line.** The odd white asterisk was not a gap left unpainted — the
  theme colours the two halves of `***` differently (the outer `*` is italic punctuation, the inner `**` is bold
  punctuation). Resetting the space between marks simply left that split exposed. Now the only thing the caret's
  line does differently is *show the symbols*; the colour comes from the same single path as everywhere else.
- **The second path added in v4.0.410 is gone.** With the ordinary pass now covering the caret's line, resetting the
  space between marks needs no separate route.
- **The boundary is the inside of the markers, on both ends.** Standing on either `***` counts as outside, so plain
  text and the orange pair meet back to back without a character of overlap.

### v4.0.411 (2026-08-26)
- **Outside a mark, nothing turns orange.** The orange says *these two belong together*, so it must not glow where no
  pair exists. In a paragraph the caret used to fall back to lighting the whole body line and the whole FC group —
  the same thing as turning an entire table orange because the caret sits in one cell. A table's unit really is the
  whole row; a paragraph's unit is one mark, and that is where the two differ.
- **The boundary now ends before the closing marker.** Being just past a highlight counted as being inside it. Inside
  runs from the head of the opening marker to the end of its content: you enter at the door and leave when the
  content ends, which is the direction the line is read in.

### v4.0.410 (2026-08-26)
- **The gap between two marks is plain on the raw line as well.** v4.0.409 wrote it back to plain only where MeOS
  renders; the line under the caret shows raw data and is skipped whole, so `、そして` stayed blue exactly where it
  was being looked at. MeOS already paints the orange pair on that line, so it is already a place where MeOS speaks
  about colour — the clean-up belongs there too. Only the gaps are touched; the marks themselves, brackets included,
  are left as written.
- **The reset does not shout.** Carrying `!important` on the colour would have made it fight the orange pair, which
  is the stronger signal — it says which two things belong together. A decoration already beats the theme's own
  colouring without it, so the reset now uses the editor's foreground plainly and yields to anything MeOS said on
  purpose.

### v4.0.409 (2026-08-26)
- **The deeper yellow is the old one again.** What was liked all along was the classic `rgba(255,230,0,.65)` as it
  composites over a dark editor — (176,160,10). The replacement, (161,133,2), carried more red (R/G 1.22 against the
  original 1.10) and read as ochre. That exact colour is now painted opaque, so it looks the same whatever it sits on,
  and the check watches the R/G ratio so a future tweak cannot drift back toward brown.
- **Text between two marks is written back to plain.** In `***A***、そして***B***` the words in the middle came out
  blue and italic. MeOS reads the marks correctly — measured, both spans exact — but VS Code's own Markdown grammar
  pairs asterisk runs loosely and takes the gap for emphasis. While the `***` are visible a reader can blame the
  grammar; once MeOS hides them it looks like MeOS got it wrong, so MeOS cleans up after it: the stretch between two
  marks belongs to no mark, and is reset to normal weight, normal style and the editor's own colour. A colour MeOS
  itself specified still wins.

### v4.0.408 (2026-08-26)
- **Only `(白/黄)` deepens now — the shade is decided where the colour is decided.** v4.0.406/407 looked for yellow
  backgrounds that overlapped a white foreground range, but a `***not (白/黄)` span is not painted through the
  highlight background layer at all: bold and italic have their own writer, `pushStyle`, with its own decoration
  types. Searching for an overlap there found nothing, so the deeper yellow never appeared. There are two writers,
  so there is now one function they both ask, called at the moment fg and bg are settled rather than after the fact.

### v4.0.407 (2026-08-26)
- **The highlighter yellow is actually yellow now, and the two yellows are told apart.** At 0.65 alpha the yellow
  composited over a dark editor to (176,160,10) — olive, not a highlighter. And the deeper yellow added in v4.0.406
  landed at (172,143,4), near enough to the first that moving a span between them changed nothing on screen: the
  routing worked, the colours did not. Both are now painted near-opaque and set far apart — black on (244,222,40) at
  15.3:1, white on (161,133,2) at 3.6:1, with the two backgrounds 2.9× apart in luminance. The check computes those
  numbers from the values themselves, so a future tweak that makes them converge again fails the test.

### v4.0.406 (2026-08-26)
- **A bare `==…==` finally gets its black text.** The auto-contrast rule — light background, black text — was written
  in the `=={…}==` branch and again in the branch that finds a spec comment, but a `==…==` carrying no spec at all
  left through a third path where the foreground was never decided, so the theme's own colour (white, in a dark theme)
  stayed on the yellow. The rule now sits once, after the branch, where every path must pass it.
- **Yellow deepens when white text sits on it.** With a `(白/黄)` preset the bright yellow is too close to the text;
  with `(黒/黄)` it should stay bright. The shade is chosen while reading, not written into the file — the raw data
  stays `(白/黄)` and nobody can spell the deeper yellow, because it has no name. The move happens once, just before
  the decorations are handed over, rather than at the eleven places a highlight background is collected.

### v4.0.405 (2026-08-26)
- **Backspace is only intercepted at the start of a line, Delete only at the end.** v4.0.400 gated the three keys on
  whether an FC line, membrane, table or list was near, but reading the handlers shows they are far narrower than
  that: `meosJoinSpecsOnBackspace` returns immediately unless the caret is at column 0, and the Delete handler only
  acts at a line end. So backspace in the middle of a paragraph that happens to carry an FC line still paid two round
  trips to do nothing — the one or two seconds that remained. Columns cannot be written in a `when` clause, so two
  more context keys carry them, with one column of slack because `setContext` is asynchronous and a key that flips
  exactly at column 0 would drop the first press.

### v4.0.404 (2026-08-26)
- **A plain highlight is now the full negation of bold-and-italic: `***…***` with `***not`.** "Plain" is only fully
  stated when both axes are denied — `**not` denies bold and says nothing about italic, so the declaration was half
  written. This reverses v4.0.263, which chose `**` because it is the mark one writes most often and reads as emphasis
  outside MeOS; the cost of the change is that outside MeOS the span now reads as bold *and* italic. It also separates
  three kinds that used to share two: a highlight and a real bold were both `**`, drawing from the same queue when a
  spec is matched to a mark; now highlight is `***`, bold is `**` and strike is `~~`, each with its own line. Both
  writers were changed (v4.0.246's lesson), and `**not` written before today still reads exactly as it did.

### v4.0.403 (2026-08-26)
- **In a paragraph the whole FC group belongs to the one body line.** "Row i pairs with FC line i" is the table's
  rule, where the two counts match; a paragraph is one body line against N FC lines, so looking for the i-th found
  only the first — the second box onward never turned orange. With the caret on undecorated text, or anywhere in the
  group, the body line and every FC line now light together. Tables still pair row to row.
- **The orange wins the colour again.** The 1:1 pairing was computing the right span all along, but the body's own
  mark is painted `color: … !important` (v4.0.137), and the orange carried no `!important`, so from inside an FC box
  the body text kept its own colour. It only looked right with the caret on the body line, because that line renders
  raw and nothing was competing. Same hole for the fifth time — v4.0.15, v4.0.135, v4.0.137, v4.0.239 — whenever two
  decorations set the same CSS property, the one applied later needs `!important`.

### v4.0.402 (2026-08-26)
- **A paragraph's FC group is one box per line.** The same idea as the table, one step finer: a table row is a row,
  and in a paragraph one decoration is the row. Boxes packed onto a single line can wrap out of sight at a narrower
  width, the pairing has to be counted rather than seen, and editing one of them means picking it out of a crowded
  line. More lines fold away, and all three problems go. The reader already took FC lines "as long as they continue"
  in document order, so splitting changes nothing about what the file means. Tables keep their row on one line.
- **The orange pair repaints the moment the caret moves.** It was painted only from `refresh`, which by design does
  not run on a plain cursor move, so the pairing sat stale until something else happened — the three or four seconds.
  It is now painted from the selection handler as well; measured at 0.002–0.010 ms on the 190,380-line diary, since it
  only ever looks around the caret.

### v4.0.401 (2026-08-26)
- **In a paragraph the orange pairing is per decoration, not per line.** A table pairs a row with its FC line and that
  reads well; a wrapped paragraph turned the whole line orange, so with three marks and three FC lines nothing said
  which went with which. Put the caret in one highlight and only that `**…**` and its one FC box turn orange — and
  from inside an FC box, only its own mark in the body. Undecorated text stays its normal colour, which is what makes
  the pair legible. The pairing is decided the same way the writer decides it — the next box of the same kind — so the
  colour cannot disagree with what the file means, and `not` placeholders are skipped because nothing points at them.
  Tables keep pairing row to row, and a caret on undecorated text still falls back to the whole-line orange that says
  "these two lines are showing raw data".

### v4.0.400 (2026-08-26)
- **Backspace, Enter and Delete are only intercepted where MeOS has something to do.** Those three keys are exactly
  the three MeOS binds, and their conditions named no language and no place, so every press anywhere went renderer →
  extension host → MeOS's check → back to the renderer for `deleteLeft`: **two round trips before the character moves**,
  which is why a single press hurt more than a repeat (a repeat gets coalesced). A `meos.fcKeys` context key now gates
  all three; on an ordinary prose line with no FC line, membrane line, table or list within two lines, the key never
  reaches the extension at all. The predicate is deliberately generous — two lines of radius, and true whenever it
  cannot tell — because `setContext` is asynchronous and a value that flips on a single cursor move would drop the
  first keystroke.
- Measured on the real 190,380-line diary with the extension activated: the synchronous path is 0.0–0.8 ms per key
  (key intercept, document change, cursor), and `refresh` is 21–28 ms — the earlier "refresh is innocent" reading came
  from a harness that never called `activate`, so most decorations were never built.
- The decoration signature cache stays off. Re-enabling it for everything but the membrane lane was tried and
  withdrawn the same hour: `check_fold.js` caught that decorations cleared outside the cache — Raw mode,
  `clearMembraneVisualDecorations`, a re-render — never come back, which is the very reason v0.9.636 switched it off.
  Re-enabling requires routing every clearing site through the cache first.

### v4.0.399 (2026-08-26)
- **One missing null-check stopped the whole extension from starting.** Headings stayed as `##`, the spells did
  nothing, and Backspace and Enter reported `command 'laiMembrane.backspaceJoinSpecLines' not found`. All three were
  the same event: `activate` calls `refresh`, `applyPrettyLabels` threw, and every command registered after that point
  never existed — 44 of 64. The extension host log named it exactly: `TypeError: Cannot read properties of null
  (reading '1') at applyPrettyLabels`. `mP` comes from a regex that requires a non-space character, so it is null on a
  blank line, while `dir` can arrive from the FC line *below*; a blank body line under an FC line declaring a heading
  or a bullet reached the null. The line eight below already guarded `mP` — the guard was missing in exactly one spot.
- **A decoration failure can no longer take the extension down with it.** `refresh` now catches, records the stack in
  the profile log and a status-bar note, and returns; everything else keeps working. Reproduced against the previous
  build (44 commands, both reported commands absent) and verified on this one (64, both present), by `check_activate.js`.
- **The structure shift builds one object per membrane, not one per membrane per keystroke.** v4.0.394 rebuilt the
  arrays once per accumulated shift: measured on the real diary (1,787 membranes) a 300-shift burst created 536,100
  objects in a single call. The line numbers are now summed as numbers and wrapped once — 1,787.

### v4.0.398 (2026-08-24)
- **Decorating a table row now writes the whole FC group, placeholders and all.** Highlighting a cell on the third
  row produced a single FC line, so the group no longer matched the table row for row and the orange pairing went
  quiet. Testing on the first row hides this — index 0 lines up with the first FC line by accident. The cause: when
  v4.0.210 moved highlight, strike, bold/italic and links onto the no-intermediate-state writer, that writer did not
  know about blocks and emitted one line, while the older push-out path already had `meosSpecGroupPerLine` to split
  a group across the rows of a block. One job was written twice. The writer now builds the merged form and hands it
  to that same function, which fills in the `not` placeholders for rows with no marks. Placeholders are stripped
  before the insertion index is applied — they are boxes too, and counting them shifted every later spec by one.

### v4.0.397 (2026-08-23)
- **No tooltip while the ΔChar settings panel is open.** Moving onto the panel brought a tooltip across it. The table
  menu already had this guard, but it lets tooltips show inside itself because its items need explaining; this panel
  is three buttons and a field, so there is nothing to read and the tooltip is only in the way — it is suppressed
  inside and outside alike, before the tooltip is even assembled.

### v4.0.396 (2026-08-23)
- **Typing does not schedule the bulk fold at all — deferring it was the wrong answer.** Backspace and forward-delete
  create no FC blocks, so there was never a reason to tie folding to a keystroke. v4.0.395 only postponed the work,
  and postponed work lands **in the gap between two key repeats** — which is what "backspace repeat, then forward
  delete, then backspace again, and it stops for a second or two" was. The request is now dropped rather than
  re-armed, in three places: the guard inside the function, the scroll signal (a visible range that moved because
  lines shifted is not scrolling), and the selection signal, which now fires only for a file whose first fold has not
  happened yet — the one case v4.0.141 added it for. A block created while typing still folds when the caret leaves
  it, through the per-cursor path that already exists.

### v4.0.395 (2026-08-23)
- **The bulk FC fold no longer runs on the keystroke path.** v4.0.329 put a "not while typing" guard on the scroll
  trigger, but `onDidChangeTextEditorSelection` called `meosAutoFoldSpecLines` directly with no guard — and a keystroke
  moves the caret, so every key ran it. It walks the whole document (`meosDefBlocks`), then awaits up to three 150 ms
  rounds and a fold command. Keys 2..n of a burst are turned away by the in-progress flag, so **only the first key of
  a burst pays for all of it** — which is why backspace repeat felt clean but starting a new repeat right after it
  stalled for about half a second. The guard now lives inside the function, so it holds for every caller, and instead
  of dropping the request it comes back on its own once typing settles.

### v4.0.394 (2026-08-23)
- **A keystroke no longer throws away the membrane structure.** The cache was keyed on `document.version`, so every
  key killed it and the next "which membrane am I in?" walked all 183,000 lines — which is exactly why this delay came
  back each time a new feature asked that question. Editing a membrane's *comment* changes no opening line, no closing
  line and no name, so the structure is identical; only line numbers move. Two one-line tests decide it: an edit that
  keeps the line count carries over when that line's signature (open/close + name) is unchanged, and an edit that
  adds or removes lines carries over when no membrane line sits in the moved range. The previous structure is then
  shifted, which costs the number of membranes, not the length of the file. Measured against a from-scratch rescan
  over 300 random edits including edits on membrane lines: **identical every time, 0.16 ms instead of 14.7 ms.**
- **Nothing synchronous is left on the keystroke path.** v4.0.393 still ran the cursor-follow work inline whenever
  120 ms had passed, so pausing mid-burst and resuming paid it on the next key — the 0.2 s hitch. While the document
  is being edited it is now always deferred; a plain caret move still updates immediately.

### v4.0.393 (2026-08-23)
- **Typing no longer pays for a full-document scan on every key.** Measured on the real 182,940-line diary, per
  keystroke: the eleven follow handlers cost 0.03–1.0 ms, `refresh` 1.3–7.3 ms, and re-slicing the line array 0.0 ms —
  all innocent. The selection handler cost **16–50 ms**, and it alone walked all 183,000 lines. A keystroke moves the
  caret too, so `updateMeDockMode`, `updateMembraneStatusBar` and `recordMeCursor` each asked "which membrane am I in?"
  on every key. Those three now collapse a burst into one run (a lone caret move still updates immediately).
  The deeper cause is recorded here for the next person: the membrane-structure cache is keyed on `document.version`,
  so **one keystroke always kills it** — which is why this delay comes back whenever a new feature asks that question.
  The next version removes the question's cost instead of its callers.

### v4.0.392 (2026-08-23)
- **The exception list is gone; only "no base" remains.** Stopping the arrow after punctuation or an opening bracket
  was a list I had counted up, and a list has to be memorised before the notation can be used — `not` already says
  "do not read this mark as such" for `H2not`, `***not` and `↑not`, so it says it here too. What stays is not an
  exception: a superscript rides on the character before it, and after a space or at the start of a line there is
  nothing to ride on. That is the rule MeOS already set — a superscript is a relation, so it requires a base; allowing
  it to stand alone puts appearance above structure. The whole rule is now one sentence: **a superscript rides the
  character before it; with no character there, nothing happens; to stop it, say `not`.**

### v4.0.391 (2026-08-23)
- **Anything can carry a superscript now — the allow-list is gone.** `^` in ordinary maths notation puts no condition
  on what it attaches to, and MeOS had been growing a list of permitted base characters one kind at a time
  (alphanumerics, then closing brackets, then big operators); counting characters guarantees the next one is always
  missing. What the list actually protected was an arrow written as an arrow. Measured on the real 182,940-line diary,
  outside code spans and fences, dropping the restriction newly raises 138 spots — and the 29 that genuinely hurt all
  share one shape: the arrow follows a space, a line start, or a punctuation mark, i.e. **there is no base under it**.
  So the rule is inverted: only characters that cannot be a base are listed. `🐱↑3` works; `- ↑OK` stays an arrow.

### v4.0.390 (2026-08-23)
- **🐱 converts old notation all the way to FC form, in one press.** v4.0.192 settled that MeOS writes only FC, and
  the format buttons have gone through `meosFormatWritesFC()` ever since — but the 🐱 legacy conversion still wrote a
  trailing comment, the shape it had back in v4.0.62–93. So one press produced a line that was "new form" by signature
  yet a different shape from what a button writes, and a second press moved only headings out (v4.0.293 limited that
  step to headings), leaving highlights and bold inline forever while 🐱 fell silent. The judgement of whether a line's
  specs can go out to an FC line now lives in one place, `meosFcSplitForLine`, and the legacy conversion, the heading
  extraction and the 💡 quick fix all read it. Lines that cannot take an FC line — table rows, a line whose next line is
  already a spec line — keep their trailing comment exactly as before.

### v4.0.389 (2026-08-23)
- **Create stamps the moment you press it.** The timestamp names when the membrane was born, not when the default
  name happened to appear in the box. Leave the cursor still for a while and the box keeps an old time, which then
  got written into the membrane. Create now refreshes the trailing timestamp at the instant it runs — the part a
  person wrote is untouched, and a name carrying no timestamp does not grow one (that only happens when copying).
- **The selected name is readable on a bright membrane colour.** The selection background follows the membrane's
  colour and the text was always white, so a yellow membrane left white letters on near-white. The text colour is
  now chosen from the background's luminance, the same way the submarine depth badge already did it.

### v4.0.388 (2026-08-23)
- **What you see in the name box is the tint layer, not the input.** v4.0.367 made the input text transparent and
  painted a coloured copy underneath, but the copy was only repainted when a person typed, on Reset, and at startup —
  never when the cursor changed the value. v4.0.386 made the value follow the cursor, so the disagreement became
  visible: a fresh default name selected in yellow with the tail of the old copy sticking out, a stale membrane name
  after stepping outside, and nothing picked up after a restart. All three were this one gap. The value is now written
  in a single place that always repaints the copy, and a late reply that no longer matches the value is dropped.
- **The cursor lands on the opener line after Create.** The opener's line number was guessed as `+1`, but the block
  gains a leading blank line only sometimes, so the cursor fell one line *inside* the membrane and Edit Me correctly
  reported New Me — with a default name nobody asked for. `findNewMembraneOpenerLineAfterInsert`, written for exactly
  this in v0.9.391 and never once called, now decides it, for all three sites that were counting on their own.

### v4.0.387 (2026-08-23)
- **One range, not a new judgment.** v4.0.381 added a dedicated function that walked up from an FC badge line to
  find its parent membrane. That was a second kind of judgment, and it was unnecessary: what makes a line a membrane
  line has always been `mCN`, never the badge — the badge is just trailing text, and FC form only moved it to the
  next line. The range is now the single span `▼ … meosPairBlockEnd`, and "is this line in this membrane?" stays the
  plain `start <= line <= end` it always was. The end is only recomputed when the cursor actually sits on a badge
  line, so the typing path still ends at one line test.

### v4.0.386 (2026-08-23)
- **The name field follows the cursor again.** "Is the person typing right now?" was measured with
  `document.activeElement` alone, but that keeps pointing at the last focused element even after the document
  loses focus. Create sends focus into the name box (v0.9.391), so from then on the panel believed the user was
  still in the box and stopped mirroring the membrane under the cursor — walking into another membrane showed the
  old name. The question now needs two answers: this document has focus, and the box is the focused element inside
  it. One helper, used by both the name field and the line field. Typed text is still guarded by `draftDirty`.

### v4.0.385 (2026-08-23)
- **🐱 now catches old-form membranes and moves their badge to an FC line.** Read-both means MeOS never rewrites the
  past on its own — it does not mean the past cannot be fixed. A person presses the button, so only the membrane on
  screen moves. The badge leaves the `▼` line and lands one line under `▲`, written by the same
  `meosPairBadgeLineText` that creates a new membrane, so a converted membrane and a fresh one are identical.
  It stays out of ambiguous cases: plain `mCN` membranes only, never a membrane that already has an FC badge line,
  never an unpaired membrane line, and never a line another fix is already touching this round.

### v4.0.384 (2026-08-23)
- **No timestamp, or an incomplete one, gets a full-spec one — but only in the copy.** A timestamp is not decoration;
  it is what makes the name a proper noun, so "it has none, therefore leave it" was backwards. Copy Me, Copy My contents
  and Duplicate Me now restamp every membrane name in the block: a name with no timestamp gains a full one, and an old
  partial form (`_143052.J07`, or a date with no time) is replaced by `YYYYMMDD<weekday>HHMMSS<TZ>`. The original
  document is never touched — past membranes nobody reads stay exactly as they are.

### v4.0.383 (2026-08-23)
- **A copy is a different membrane, so it gets a fresh timestamp.** A membrane name is an address you warp to;
  two identical names and nothing can decide where the jump lands. Finder asks "keep both or rename?" — MeOS can
  answer without asking, because the machine-written half of the name is exactly the part that may change. Copy Me,
  Copy My contents and Duplicate Me now restamp every membrane name in the block: the human-written stem is untouched,
  open and close lines get the same new name, nested membranes are restamped too, and colliding names step one second
  apart. Names that carry no timestamp are left alone — there is nothing to restamp, and MeOS does not grow one.

### v4.0.382 (2026-08-23)
- **Copy Me, Duplicate Me and Shed Me now reach the FC badge line too.** The badge belongs to the membrane, so
  carrying the membrane without it drops depth, colour and fold state at the paste site — and shedding the shell
  without it leaves a spec line whose owner is gone. All three read `meosPairBlockEnd`, the same ruler folding and
  Edit Me use. Copy My contents / Select My contents are unchanged: the badge is shell, not contents.

### v4.0.381 (2026-08-23)
- **A membrane's FC badge line belongs to that membrane.** Since v4.0.330 the fold range has run
  `▼ … ▲` plus the trailing FC badge line(s), but the pair range used by every "am I in this membrane?"
  question still stopped at `▲`. Sitting on the badge line therefore lost the membrane: Edit Me fell back to
  New Me and showed a fresh default name instead of the name to re-set. The block end is now decided in one
  place (`meosPairBlockEnd`), and folding, `isCursorOnMembraneLine`, `currentMembranePairForRename` and the depth
  meter all read it. Old-form membranes (badge on the `▼` line) are untouched.

### v4.0.380 (2026-08-23)
- **A colour code inside backticks gets no swatch, so it is no longer counted.** Code spans are "the characters
  themselves" — VS Code does not read them as colours, and MeOS has held the same rule since v4.0.58 so that tables
  explaining notation do not collapse. The width-stripping honoured it; the counting added today did not.

### v4.0.379 (2026-08-23)
- **The colour swatch counts as two characters, not one.** Measured against the real editor: the square plus the
  space around it takes about two half-widths, so one was never going to close the gap.

### v4.0.378 (2026-08-23)
- **Table alignment now counts VS Code's colour swatches.** Writing `#dc2626` makes the editor draw a small colour
  square before it — nothing in the file, but real width on screen, the same species as the ▼ glyph that cost a day
  earlier. Table formatting measures *visible* width (v4.0.74), so it has always subtracted the markers MeOS hides;
  it simply never added the things the editor draws. Now it does: one square per colour code, 3/4/6/8 hex digits,
  and nothing counted when `editor.colorDecorators` is off.
- A residual 0.35-character offset on rows with many CJK characters is not this, and is not fixable by padding: CJK
  is measured at 1.67 (a real measurement for the font pairing), and a fraction of a character cannot be filled with
  whole spaces. `laiMembrane.tableCjkWidth` exists for anyone whose font wants a different ratio.

### v4.0.377 (2026-08-22)
- **One colour table instead of two.** Measured, the dock's copy sat one Tailwind step off the membrane colours —
  O by 32, P by 42, N by 27, W by 79 in RGB distance. Close enough to look right, far enough that grepping one value
  never finds the other, which is the real cost: *"if the values are the same, they're easy to search."* The dock's
  table is gone; the membrane colours are converted to hex and handed to it, so changing a membrane colour in one
  place moves the ball, the letter and the colour menu together.

### v4.0.376 (2026-08-22)
- **Mepy's own ball is yellow when it says (Y).** The seventh definition of yellow — `colorHex()` in the dock, where
  `Y` was `#d97706` (amber-600), an orange. What I fixed last round was the colour *menu*; this is the colour the
  membrane itself is shown in. Notably R, G and B in that table already match the membrane colours exactly — only O
  and Y drifted, which is the signature of one side being edited alone. Y is aligned now; O still differs.

### v4.0.375 (2026-08-22)
- **A colour name is shown in its colour.** In an FC comment, `(白/黄)` means "text colour / background colour", so
  the first is drawn as text in that colour and the second as a patch of it — the specification looks like what it
  specifies. Only lines carrying the `Mew!` signature are examined, and a word that is not a colour name is left
  alone rather than being rounded to yellow.
- **Mepy's palette now agrees with the membrane it paints.** The colour you pick and the colour that gets drawn were
  two separate values (a sixth definition of yellow); yellow is now shared. The remaining colours still differ —
  unifying the two lists is v4.1 work.

### v4.0.374 (2026-08-22)
- **The highlight button and the highlight are the same yellow now.** The editor's yellow goes from 55% to 65% opacity
  — enough to read as yellow, still under the point where white text on it stops being legible (#b3a40c, luminance
  0.593) — and the button drops from a fully opaque `#ffe600`, which was too bright to read white text on, to that
  same resolved colour. A button is a preview of a result; showing a brighter colour than the result was a false
  preview. (A fifth definition of "yellow" lived in the webview's palette; it is the one that changed.)

### v4.0.373 (2026-08-22)
- **Yellow looks yellow.** "Yellow" was defined in four places with four different values, and two of them were not
  yellow: the membrane/badge `Y` was `#CA8A04` — an orange — and the text/heading yellow was an olive `(180,150,0)`.
  Both are now a colour a person would call yellow, and the text and heading share one value instead of two.
- Worth recording why the highlight button looks brighter than the highlight does: that yellow is 55% opaque, so on
  Monokai's background it resolves to `(158,144,15)`. Same value, different ground, different colour. Left alone for
  now — white text is written on top of it in existing notes, and raising the opacity would make those unreadable.

### v4.0.372 (2026-08-22)
- **The colour letter is a chip, so every colour reads equally.** Painting the glyph itself meant dark colours sank
  into a dark background — the one thing you are trying to show is the colour, and it was the colour that decided
  whether you could see it. The letter now sits on a patch of its own colour with black or white ink chosen by
  luminance. Yellow reads as clearly as red.

### v4.0.371 (2026-08-22)
- **A colour code is drawn in the colour it names.** The badge's interior splits into three — state+count, depth, and
  the colour letter — the first two joining the tile cycle, and the letter shown *in that colour*. `Y` appears yellow,
  so the notation and what you see agree; you no longer read a letter and translate it.
- **"Copied" is green again.** It was losing to the tooltip background defined later in the stylesheet — same
  specificity, so the last one wins. Fixed by stacking a class rather than reordering.

### v4.0.370 (2026-08-22)
- **The badge's contents are yours too.** I had filed the open-count under "MeOS counts this, editing it is
  meaningless" — wrong: writing `∞` stops the counting, so the number is a specification like the rest. State, count,
  depth and colour all belong to you; only the brackets and the 📊 are notation. Which leaves one rule for the whole
  line: **orange means don't touch, everything else is yours** — the user's own phrasing, widened from the membrane
  name to every character.

### v4.0.369 (2026-08-22)
- **"Copied" appears in the tooltip itself.** Clicking the timestamp happens while the tooltip is open showing exactly
  what will be copied, so the tooltip is where the confirmation belongs — *that* is what was copied. The separate
  badge beside it is gone: two signals for one act is two mouths.

### v4.0.368 (2026-08-22)
- **Orange now means "don't touch this", and the line says which parts you may.** With the caret on a membrane line,
  the raw source is split by role: the shell (`<!-- {* ▼mCN=`, `//`, `*} -->`) stays orange, the **name** you gave it
  is shown in the plain foreground, the **comment** in its own colour, and the timestamp stays tiled. The user's own
  framing, and the reason it is possible now: the name only became safe to edit in v4.0.351, when the closing
  membrane started following it. The behaviour changed first; the colour follows.
- One place decides the split, so the orange, the tiles, the name and the comment can never disagree about where a
  boundary is — and every character of the line belongs to exactly one role (asserted in the tests).
- **Copy feedback appears where you pressed.** "Copied" flashes next to the timestamp instead of only in the status
  bar at the bottom edge of the window.

### v4.0.367 (2026-08-22)
- **The tiles survive the orange line — by not fighting for it.** Two decorations were painting the same characters
  and `!important` was not settling it reliably. The orange (which marks "this line is showing raw source") now paints
  *around* the timestamp instead. A date is read as a date before it is read as raw source, and the orange's message
  is about the line, not each character.
- **Tooltips show the content, not a description.** The file name and the update time are set in small type, so their
  tooltips now repeat them at a readable size — a tooltip as a magnifier, not a caption.
- **Click the update time to copy** "filename + UD…" to the clipboard. A CSS `::after` tooltip cannot hold a button
  (a pseudo-element is not clickable), so the thing you press is the text itself.
- **Edit Me's name field is tiled inside the box.** An `<input>`'s value is a string and cannot hold per-character
  colour — `::selection` looks like an exception but is a browser-drawn state, not an addressable range. So the input's
  own glyphs are made transparent and the same string is laid underneath in colour, copying the field's font, padding
  and horizontal scroll. Selecting text still reveals it normally. The splitting is done in the one place that already
  does it; the webview does not get a second copy of the rule.

### v4.0.366 (2026-08-22)
- **The colour tiles now survive the orange raw-source line.** Measuring showed the ranges were being produced all
  along (16 either way) — what failed was the colour contest against the full-line orange. The colour is now poured
  through both taps: the ordinary `color` and an `!important` one on `textDecoration`.
- **Readable timestamps get tiled too.** `H2_2026.08.22(s)pm07:07.59JST` is not packed, but a date is read the same
  way wherever it appears, so it is painted the same way — separators left alone, only the units you actually read.
  Consistency is what teaches the eye that a tiled thing is a date.
- **The Me Dock header is two rows.** The top row was getting crowded enough to make the panel hard to resize, so the
  file name and update time moved down one line, indented to the version number and set on a tight line-height — the
  header grows by one small row, no more. That timestamp is tiled as well, so the same lesson is visible in the place
  you look most often. The colours come from the single list in the extension; the webview is not given its own copy.

### v4.0.365 (2026-08-22)
- **The saved marker was the wrong way round.** Now **● orange = unsaved** (danger — same direction as VS Code's own
  tab marker, which is already in your hands) and **× green = saved** (safe — nothing left to write).
- **One tooltip, not two.** Elements drawn with the CSS `::after` tooltip must be excluded from the JavaScript one —
  the rule set for `.big-action` back in v3.1.32. I added the CSS half and left the JS half firing, so both appeared.
  Two tooltips means two mouths.
- The tooltip sits closer to what it labels, and opens from the left edge instead of the right.

### v4.0.364 (2026-08-22)
- **The UD tooltip no longer covers the timestamp it describes.** MeOS shows tooltips with `data-tip` + a CSS
  `::after` that opens *above* the element — the house solution since v3.1.32, precisely to avoid this. I used a
  plain `title` instead, so the OS tooltip landed on top of the date. It now rides the existing tooltip, and says
  **"Last updated"** to match the `UD` it labels — "Last written to disk" was my wording, not the user's.

### v4.0.363 (2026-08-22)
- **Membrane-name timestamps are colour-tiled so you can read them.** `_20260822s174435JST` is packed tight because
  *writing* wants it short, but *reading* wants a date and a time. Adding separators would throw away the compactness,
  so the separation is shown in colour instead: year / month / day / weekday / hour / minute / second / zone each take
  the next colour in a three-colour cycle, so neighbouring fields never share one. Variable precision is handled
  (`Kt_19580126S08JST` splits into five), and a name without the weekday letter is not treated as a timestamp at all —
  the same guard that keeps `table_143052` from reading as "year 1430, month 52". The colours are applied with
  `!important` so they survive on top of the orange raw-source rendering, which is where they matter most.
- **The file menu says whether the file is saved, and when it last was.** `[Kt_1958…▾] ● UD2026.08.22(s)pm05:58.01JST`
  — a green ● for saved, an orange × the moment you type, and UD = the file's mtime, i.e. the last time it actually
  reached the disk. The timestamp comes from the same single formatter the headings and membrane names use.

### v4.0.362 (2026-08-22)
- **Press ▼ twice in a row.** Clicking the glyph put the caret on that line, and "the line under the caret shows raw
  source" (v4.0.345) turned the mark into plain characters — so the second press had nothing to aim at. The result of
  pressing was erasing the thing you press next. Clicking a button is not "I came here to edit this line", so the
  click no longer counts as landing on the membrane: it reuses the existing landing-suppression (`setRefNoRaw`,
  v1.0.11), which holds only while the caret stays on that line. The mark stays visible and takes press after press,
  exactly like Me Dock's ▼⇄▼▲ — and moving away and coming back still shows the raw source for editing.

### v4.0.361 (2026-08-22)
- **A folded membrane's tip says `Toggle ▼▲-Button!`.** The mark changes when you fold, so the words change with it.
  More to the point, the glyph is now decided in **one function** that both the rendering and the tip read, with both
  asking the same `isPairFolded` — the split between "what is drawn" and "what is described" is exactly the kind of
  gap that produced today's earlier mismatches.

### v4.0.360 (2026-08-22)
- **The tip now names the thing you press.** "Toggle Me!" is an imperative, so it reads as the press target — and
  tips cannot be pressed. It now says **"Toggle ▼-Button!"** (and "▲" on a closing line), pointing at the mark that
  actually responds. The mark's own hit area was widened in v4.0.359; the wording was the other half of the problem.
- **Removed a tip that described a feature that no longer exists.** Hovering a membrane name promised "double-click
  to jump between the opening and closing membrane" — that route became the raw-view toggle back in v0.9.584. An
  explanation that is not true is worth deleting, not rewording.
- **Body double-click no longer enters raw view.** It entered in complete silence, which read as "the membrane got
  stuck as a comment" with no way back. Raw view keeps its one deliberate entrance: Me Dock's 👁Raw. Single-click
  jump (open ⇄ close) is untouched.

### v4.0.359 (2026-08-22)
- **The ▼ is clickable again — the target was one column wide.** Six logged clicks landed on columns 9, 11, 12, 15,
  16 and 20; the hit test accepted only column 13. Worse, the column *moves with the rendering*: while decorated, the
  ▼ is a decoration and the click lands on `idStart`; while the line shows raw source, the ▼ is a real character
  several columns to the left. Same mark, same apparent place, different target. The hit area is now **the ▼ through
  to just before the membrane name**, which is the mark's territory under either rendering. The name and comment to
  its right keep belonging to jump, unchanged.
- **Reverted a mistake of mine from v4.0.354.** `showFoldingControls: "never"` in the workspace is not leftover
  debris — it is the user's own choice, written by Me Dock's `Standards > v` toggle, and MeOS restoring it at startup
  is correct behaviour. I misread it, deleted the line from their settings, and added a notice offering to turn the
  arrows back on. The notice is gone. The answer to "I can't fold from the gutter" is to make MeOS's own ▼ clickable,
  not to switch on chevrons someone deliberately turned off.
- **Raw view says when it turns on, and how to leave.** Double-clicking a membrane name toggles raw view; it used to
  do so in complete silence, so it read as breakage with no way back. It now says so, and names the way out.

### v4.0.358 (2026-08-22)
- **Focus returns to the editor after a restore — this time for real.** v4.0.357 *awaited* `showTextDocument`, and
  while focus sits in a webview that promise can simply not come back, taking the `refresh()` behind it with it. The
  log proved it: `[sel] activeEditor was empty` still firing 1.7s after the restore finished. Refresh now runs first
  and focus is handed back without waiting, followed by an explicit focus-editor-group command.
- **The tip and the click now agree.** Hovering accepted two columns (`idStart` and `idStart - 1`) while the toggle
  accepted only one — so part of the area that says "Toggle Me!" did nothing when clicked. Both now ask the same
  function.
- The `[arrow]` log records the text under the click, and startup records the effective `showFoldingControls` /
  `folding` / `foldingStrategy` — if the gutter arrows are off, that line says so before anyone blames the membranes.

### v4.0.357 (2026-08-22)
- **"The gutter menu still does nothing" was MeOS being asleep, not the membrane machinery.** The instrumentation
  added in v4.0.356 logged the ▼ click **zero times**, and the screenshot showed a membrane line rendering as raw
  source with no caret on it — decorations had never run either. Cause: right after a restart the focus sits in Me
  Dock (a webview), so `vscode.window.activeTextEditor` is `undefined`; `refresh()` with no argument then burns that
  `undefined` in, and every selection event is dropped by the `e.textEditor !== activeEditor` guard on line one.
  Startup now works from the *visible* editor, and a selection event from a visible editor is adopted when the
  remembered one is empty.
- **The editor gets focus back after a restore**, as requested — you are handed the restored position ready to type.
- **Fixed the "did the fold take?" measurement.** It asked whether the membrane's body *overlaps* the viewport, so a
  60,000-line membrane answered "still open" no matter what — visible in the log as `fold=142 rounds=1
  stillOpenOnScreen=142`. It now asks whether the line after the opening line is hidden, the same yardstick the ▼▲
  glyph uses, and does not chase membranes it cannot see.

### v4.0.356 (2026-08-22)
- **Instrumenting the ▼ click.** "The tip appears but clicking does nothing" — and five guesses in a row failed to
  explain it, so clicking a membrane line with the mouse now records the three things that decide the outcome: the
  column the caret landed on, the column the ▼ occupies, and whether a suppression window swallowed the event. If
  `caretCh` and `idStart` differ, the click is not landing on the glyph; if `suppressed=true`, something ate it.
  Only fires on membrane lines touched by the mouse, so it costs nothing on the typing path.

### v4.0.355 (2026-08-22)
- **The restart lands on your line again.** v4.0.353 made the restore actually fold — and folding *shortens the
  document above you*, so the scroll position VS Code restored was pointing somewhere else entirely. The caret was on
  the right line the whole time; only the view was wrong. The restore now re-centres on the caret **after** the folds
  land, instead of trusting a position decided before them.
- **The Line box responds even when you are already on that line.** It used to return silently when the target
  equalled the current line — which is exactly the case above: right line, wrong view, and pressing Enter appeared to
  do nothing. Naming a line is a request to *see* it, so it now reveals regardless.

### v4.0.354 (2026-08-22)
- **The real cause of folded membranes re-opening after a restart: MeOS was rewriting its own `⊖` back to `⊕`.**
  The badge moved to the FC line after ▲ in v4.0.330, but `isPairFolded` still read the *opening* line only — so a
  membrane marked `⊖` looked badge-less and fell through to the default "open". From there it is one road: restore
  folds it (that path reads the new location), refresh asks "is it folded?", hears *no*, and writes `⊖` → `⊕` — and
  because the badge sits inside the fold, that write makes VS Code recompute folding and open it (v0.9.906). The
  caret was never involved. Both readers now ask the same one place, `meosPairBadgeAt`.
- **The missing folding arrows in the gutter were a leftover setting, not FC.** A workspace `.vscode/settings.json`
  still carried `"editor.showFoldingControls": "never"` from when MeOS used to write it; a workspace value overrides
  the user's `"mouseover"`, so the arrows vanish in that folder only. The old cleanup only ever inspected the *global*
  value, so it could not reach it. MeOS now says so once, with a button that turns them back on — it does not rewrite
  the setting behind your back.

### v4.0.353 (2026-08-22)
- **Folded membranes stay folded across a restart.** A month-old complaint, and the reporter's own aside pointed
  straight at it: *"when the jump back to the original line fails, it stays folded."* VS Code always reveals the line
  the caret is on — so when the restored caret landed inside a membrane, folding it immediately un-folded it again.
  When the jump failed, the caret never landed inside, and the fold survived. This is the same hole v0.9.905 closed
  for the toggle path; the restore path never got the patch.
- Restore now (1) **unfolds first, then folds** — it was the other way round, so re-opening a child `⊕` re-opened the
  `⊖` parent that had just been folded (Me All has said "unfold first" since v0.9.345); (2) **moves the caret out of
  every range about to be folded**, to the *outermost* opening line — and re-checks each round, because VS Code's own
  caret restore can arrive after ours; (3) **keeps trying until the fold takes** (up to 6s), since on a 140k-line file
  the folding provider is not ready 250ms in and a single `editor.fold` silently does nothing.
- The restore writes one line to the debug log — how many were folded, how many rounds it took, how many were still
  open on screen at the end.

### v4.0.352 (2026-08-22)
- **A measurement, not a fix.** A membrane folded right after being created once showed decorated text with the caret
  on it, where raw source was due — and it did not reproduce. Rather than guess, folding now writes one line to the
  MeOS Debug log (and `meos-debug.log`): which line was folded, where the caret ended up, and whether that line was
  counted as a raw-source line. If the two disagree, the next occurrence will say so instead of us re-deriving it.
  Folding is a rare action, so the line costs nothing on the typing path.

### v4.0.351 (2026-08-22)
- **Rename a membrane by just typing over its name.** No Edit Me needed: type the new name on the opening line, and
  when you leave that line MeOS carries it to the closing line in **one** edit (one undo). Renaming used to break the
  pair, because pairs are matched *by name* — so the moment you changed it, the closing line was orphaned. The fix is
  to note the old name and the closing line's number **on entry**, while the pair is still intact.
- Only the line you left is touched, and only if the closing line still holds the noted name — if something else
  already changed it, MeOS keeps its hands off. If the membrane was folded, it is folded back after the edit
  (writing inside a fold makes VS Code recompute folding and pop it open — v0.9.906).
- **The FC echo is blue now.** It is a picture, not text: the real FC line lives after ▲, inside the fold, so no
  arrow key reaches it. Orange means "these characters are yours to edit"; the echo is aqua to say the opposite
  before you try.

### v4.0.350 (2026-08-22)
- **Put the caret in a folded membrane and it no longer looks open.** The opening line shows raw source while the
  caret sits on it (v4.0.345), and raw source carries a single ▼ — so a folded membrane read as an open one. Two
  marks are now *added* on top of the raw line, hiding nothing: a **▼▲** at the head, and an echo of the **FC
  comment** at the end of the line.
- The echo is needed because the FC line lives after ▲ — inside the fold — so while a membrane is folded its badge is
  invisible. Now the folded look and the caret-on-it look say the same thing. The echo is italic: it is a copy, not
  the editable line (open the fold to edit it).

### v4.0.349 (2026-08-22)
- **A folded membrane's head now reads ▼▲, whoever folded it.** MeOS only ever remembered the folds *it* made, so a
  membrane collapsed from the gutter arrow stayed marked ▼ — open. (This membrane's badge lives on the FC line after
  ▲, inside the fold, so the mSTAT fallback that reads the opening line never saw it either.) The rendered mark and
  the toggle button now come from one answer: what the screen can actually prove.
- Only *proof* is used. A gap between two visible ranges happens when — and only when — something is folded, so
  "the next line is hidden" means folded and "the next line is visible" means open. The last visible line stays
  **unknown** (it may just be the bottom of the window) and falls back to memory/badge as before. v0.9.216's rule —
  the viewport must not decide membrane state — was about reading *offscreen* as folded; that cannot happen here.
- The raw file is left alone: the ⊕/⊖ badge is still written only for folds MeOS itself performs. A badge write
  inside a folded range would make VS Code recompute folding and pop the membrane open again (v0.9.906).
- `check_fold.js` (dev only) drives the real `applyPrettyLabels` with a gapped visible range and asserts the glyph.

### v4.0.348 (2026-08-22)
- **A spec group folds again when you leave it.** v4.0.343 stopped folding from the caret path to break a chain of
  misbehaviour — but that was blunt first aid: the real cause was hidden bytes sitting under the caret, and v4.0.344/345
  removed that exception entirely. So the behaviour comes back.
  What was actually being seen in between is worth recording: a group left open only closed when you entered *another*
  heading, because opening the new one shifted the visible range, which woke the bulk fold pass, which folded every
  visible open group except the cursor's. It was closing by a different route, late and in batches.
- Folding still waits for the caret to settle (700ms) while opening happens sooner (260ms), so passing through a group
  costs nothing — a held arrow key keeps resetting the timer and never changes the fold state at all.

### v4.0.347 (2026-08-22)
- **Highlight and super/subscript step aside for the caret too.** Only strikethrough started working in v4.0.346
  because "which lines show raw source" was written out separately in **eight** places — the main decoration pass plus
  table fit / merge / calc / row-lines, MeTeX, note links, highlight and function membranes — and only the first was
  changed. All eight now ask the same function. Which one worked and which did not was itself the clue.
- **Every decoration pass is now timed.** They had no measurement at all, while refresh, folding ranges and document
  links did — so a slow one could never show up in the log. Anything over 300ms writes a line naming the pass.
- The harness now fails if any pass goes back to counting cursor lines for itself, or loses its timer.

### v4.0.346 (2026-08-22)
- **Standing on a spec line really does show its heading, highlight and strikethrough as raw now.** v4.0.338 claimed
  this and did not deliver: the six places switched to the new measure were the ones that pre-mask the text, while the
  six that actually decide whether to draw the decoration still asked "is this the caret's line". Both sets now go
  through one judgment, and a multi-line highlight or strikethrough steps aside if any line it covers is raw.
- **The test that let it through has been replaced by one that counts the users.** v4.0.338's check only proved the
  pair mapping was right; it never looked at who consumed the answer, so it passed while nothing changed on screen.
  The harness now fails if any decoration gate is left on the old measure.

### v4.0.345 (2026-08-22)
- **The whole membrane goes raw together.** With the caret on the opening line, the closing line and the badge stay
  decorated — but those three lines are one thing, so all three now show raw source. Selecting a membrane name to
  copy it is ordinary text selection again.
- **The way back is closed** (at the user's request). Everything built to walk the caret over hidden bytes is gone:
  the guard's membrane branch, five keybindings, four context keys, and the constant that could have restored the old
  look. None of it was solving a problem that existed on its own — it was all paying for one exception to the rule
  that the line under the caret shows raw source.

### v4.0.344 (2026-08-22)
- **A membrane line now shows raw source when the caret is on it, like everything else.** This was the one place that
  did not follow MeOS's oldest promise — headings, highlights, strikethrough, tables and folding comments all step
  aside for the caret; membrane lines kept their decoration on. That is why hidden bytes existed *under* the caret at
  all, and why a guard, five keybindings and four context keys had to exist to walk over them. Removing the exception
  removes the need for all of it, and arrow keys are plain VS Code again.
  The guard and the keys are still in the source, switched off by one constant, so the old look can be restored.
- The original reason appears to have been wanting the membrane to look tidy while the caret sat on it — which was
  never a reason to outrank the promise.

### v4.0.343 (2026-08-22)
- **Moving the caret no longer changes how the document is folded.** That was the reason plain arrowing kept finding
  new ways to misbehave: folding and unfolding are commands to VS Code that take hundreds of milliseconds on a
  178,000-line file, and while they run the view, the caret and the selection all move. An ordinary editor feels
  simple because moving the caret changes nothing; MeOS was touching the fold state on every crossing. Closing the
  patches one at a time (v4.0.336–342) never removed the cause.
  A spec group still **opens** when the caret settles in it — that is the promise that the line under the caret shows
  raw source — but it is never folded shut again from the caret path, because the default shape only needs making
  once, when the file is read. Re-fold by hand with **MeOS: Fold the spec lines (Mew!FC)**; leaving raw mode still
  restores the folded shape as before.
- Opening waits for the caret to stop, so a held arrow key changes nothing at all on the way through.
- When MeOS moves the caret itself, it now records one line in the debug log saying which key did it and from where.

### v4.0.342 (2026-08-22)
- **Held arrow keys move straight through a membrane line.** A keybinding's `when` clause reads a context value MeOS
  sets from the *previous* selection change, and key repeat is faster than that round trip — so during a held key the
  edge commands were firing from positions that were no longer edges, which is what sent the caret two lines on or
  back. Each command now checks the real caret position itself and hands the key to plain `cursorLeft` / `cursorRight`
  / `cursorHome` / `cursorEnd` when the precondition does not hold, so a stale context can only ever produce ordinary
  movement. The context is a hint; correctness lives in the command.
- No timers are involved in caret movement any more, in either the keys or the guard.

### v4.0.341 (2026-08-22)
- **Entering a membrane line from above is direct too.** v4.0.340 fixed leaving but not arriving, so `→` from the end
  of the line above still touched down left of `▼` before being moved. Leaving and arriving land in the same place,
  so they are now the same command, and it reads the visible left edge from the same function `Cmd+←` uses.
- **No more pause on the way out.** Stepping off a block was folding its spec group immediately, and the first
  `editor.fold` on a 178,000-line file takes a few hundred milliseconds while VS Code rebuilds its folding ranges —
  which is exactly why the pause disappeared after a few tries. Opening still happens at once, because "the line under
  the cursor shows raw source" cannot wait; closing now waits for the cursor to settle, because passing through is not
  leaving. Walking `▼` → body → `▲` used to cost two folds and now costs none.

### v4.0.340 (2026-08-21)
- **Leaving a membrane line is direct too.** From the visible left edge, `←` goes straight to the end of the line
  above; from the visible right edge, `→` goes straight to the start of the line below. Neither touches down in the
  hidden bytes on the way. That completes the set: arriving at each edge, and leaving from each edge, all four now
  pick their destination up front — the guard is left to catch arrow-up/down and anything a key cannot decide.
- All four destinations are computed from the same two functions the guard uses, so a key and the guard can never
  disagree about where an edge is.

### v4.0.339 (2026-08-21)
- **Both edges of a membrane line now have a destination, not just the right one.** `Cmd+←` lands on the head of the
  name, and arrowing left back from the line below lands on the visible right edge instead of touching down past the
  hidden tail first. A membrane line has two visible edges; v4.0.338 gave a destination to one of them.
- The left and right edges come out of the same pair of functions the guard uses, so the key and the guard can never
  disagree about where the edge is.

### v4.0.338 (2026-08-21)
- **Standing on a spec line shows the line it describes as raw again.** Which lines turn orange and which lines show
  raw source were being decided by two different measures: orange had moved to the pair (body line *i* ↔ spec line
  *i*), while raw was still just "the line the caret is on". So editing a heading's spec left the heading itself
  decorated — you could not see the thing you were changing. Both now come from the same judgment, which is what the
  colour was announcing all along: **an orange line is a line showing raw source**. A table still shows only the pair,
  never the whole block.
- **Right-arrow off the closing line enters the badge comment**, the same place down-arrow lands. v4.0.336 stepped
  over the folded group to stop the caret bouncing across `▲`, but the bouncing was the fold restore fixed in
  v4.0.337, so stepping over is no longer needed — and one destination should not depend on which key you pressed.
- **Cmd+→ on a membrane line goes straight to the visible edge.** It used to land past the hidden tail and get moved
  back, which is visible as a flicker whenever the extension host is busy. Anything that corrects after the fact is
  visible at least once, so that key now picks the right destination up front, the same way table cell movement
  already does. The general guard stays as the catch-all for arrow-up/down.

### v4.0.337 (2026-08-21)
- **The caret stops being dragged back after a fold.** v4.0.326 narrowed the "put the caret back" window to a single
  fold command, but on a 178,000-line file one such command takes hundreds of milliseconds — long enough for several
  arrow presses, all of which were then undone. Folding only moves the caret when the caret was *inside* what got
  folded, and then it lands on the block's first line, so that is now the only case restored. Any other difference is
  someone moving the caret on purpose, and it is left alone.
- **The seven invisible characters at the end of a membrane line are no longer a place to stand.** They are ` *} -->`
  — the count was exactly right. Arrow-up/down in VS Code preserves the column, so coming from a longer line lands the
  caret inside that hidden tail, which reads as landing a couple of characters past the comment. v4.0.336 closed the
  head of the line but not the tail; both ends are now handled the same way. Pressing right *past* the edge still
  moves to the next line as before.

### v4.0.336 (2026-08-21)
- **Holding the right arrow on a membrane line behaves again.** Three things were stacked here.
  - The caret guard, which repositions the caret out of the hidden `<!-- {* ▼mCN=` zone, has to ignore the selection
    change **it itself** causes — and it did that by ignoring everything for 25–35ms. Key repeat is faster than that,
    so held keys slipped through the window, walked into the hidden zone unguarded, and left the "which way did we
    come from" record lying, which is what sent the caret backwards. It now remembers the exact position it set and
    ignores only that, so repeat cannot slip past.
  - Past the closing line's right edge, the caret was being put on the **next** line — which is now the folded badge
    line. Landing in a folded region makes VS Code open it and MeOS fold it again: the bouncing across `▲`. The badge
    group is now stepped over.
  - The hidden zone was guarded only on its inside, so the caret could still rest at the line head, left of `▼` —
    where a selection picks up `<!-- {* ▼mCN=…` as raw text. The whole zone is now one place the caret is moved out
    of, and arrowing left from the name goes straight to the previous line's visible edge.
- Shift-arrow was never affected because the guard deliberately never touches a non-empty selection — that is why
  selecting felt natural while plain arrowing did not.

### v4.0.335 (2026-08-21)
- **Membrane colour follows the badge to its new home.** v4.0.330 moved the badge but left the drawing and the colour
  writer reading the opening line, so a new-form membrane had no colour code there, fell back to colour-by-depth, and
  came out purple — and setting a colour from Mepy wrote it to a line nothing reads. Every place that asks for a
  membrane's colour now asks by the **opening line's number**, through one entry point that knows the badge may live
  under the close; the writer edits whichever line actually holds it. Old-form membranes read from the opening line
  exactly as before.

### v4.0.334 (2026-08-21)
- **Wrapping membranes in another membrane corrects the depths inside.** That is the case where a depth actually goes
  stale, and it is the one moment where correcting it costs nothing: wrapping makes everything inside exactly one
  level deeper, so there is no counting to do and the range is precisely the selection — never the whole file. The
  gauge stays right without the typing path ever paying for it.
- **Except when the new membrane becomes the file's envelope.** A single membrane wrapping the whole file is already
  depth-transparent (v0.9.874), so its chapters stay at 0 — wrap everything and nothing inside moves.

### v4.0.333 (2026-08-21)
- **Depth is a declaration, not a derived value.** Recomputing it from the nesting would mean walking 178,000 lines,
  which is the very thing that makes backspace stutter — so MeOS does not recompute. What is written is what the
  writer meant ("I know there is a membrane outside me"), and MeOS's job is to **check** it, not to overwrite it.
  A check runs once a day in the background, and on demand via **MeOS: Check membrane depths against the nesting**;
  mismatches are reported with the option to jump to the first or fix them all. Nothing is rewritten silently.
- **Measurement for the backspace stutter.** The log already showed `[host-blocked] 700–2000ms` with no MeOS timing at
  the same moment and the heap swinging up to 3GB, which points at garbage collection rather than MeOS's own work.
  The largest thing MeOS allocates is the split of the whole document into lines; the typing path is supposed to patch
  that array in place instead. It now counts how often it re-splits anyway, with the memory figures, so the next log
  says plainly whether that is the source.

### v4.0.332 (2026-08-21)
- **The opening line, the closing line and the badge are one thing.** Put the cursor on any of the three and all three
  turn orange and the badge opens. The body is deliberately not part of it — a membrane's block is its two structure
  lines, the way a table's block is its rows.
- **The badge line no longer repeats the membrane name.** `<!-- Mew!FC mCN (📊⊕0+0D-2Y) -->` — `mCN` only names what
  kind of thing this is. The name is already on the closing line right above it, and writing it twice would mean a
  rename has to fix both, which is a way for them to disagree. Old `mCN=name` badges are still read.

### v4.0.331 (2026-08-21)
- **Create Me now writes the badge line too.** There are four ways to make a membrane — Add Membrane, Create Me, the
  first membrane in a new .md, and wrapping a table — and v4.0.330 only taught one of them. The fix is not to teach
  the other three: **the closing line and its badge now come out of one function together**, because as long as they
  can be written separately, sooner or later one caller writes only half. The opening line also stopped defaulting to
  a badge of its own, which was quietly reviving the old form.

### v4.0.330 (2026-08-21)
- **A membrane is a block, so its badge goes under it.** Tables and lists already put their spec on the line after the
  block; a membrane is a block too, so its mSTAT badge moves from the opening line to a folding comment on the line
  after the close:

  ```
  // {▼mCN=3129_20260821 // work log}
  body…
  // {▲mCN=3129_20260821 //}
  <!-- Mew!FC mCN=3129_20260821 (⊖9+1D-1W) -->
  ```

  The placement is not a new decision — it falls out of a rule that was already there, so there is no exception to
  remember. Directly *under* the opening line would not work: an FC fold range starts at the body line above the
  comment, so two ranges would start on the very same line and `editor.fold` would have to choose between them. After
  the close, the two nest cleanly — the membrane's range now runs `[▼ .. ▲+n]` and contains the FC's `[▲ .. ▲+n]` —
  which also means folding the membrane hides the badge, and copying a folded membrane carries the badge with it.
- **Old files are not touched.** The badge is read from wherever it is, through one entry point; only new membranes
  are written the new way, and `📊0` is no longer written at all — hiding is the fold's job now, not a setting's.
- The badge line is deliberately *not* a line spec, so v4.0.325's "delete the body, delete its spec" leaves it alone.
- Groundwork only: the rendering side (colour, `N0`/`N1`, alias, stealth) still reads the opening line, so `📊0/📊1`
  stays supported until that is joined up.

### v4.0.329 (2026-08-21)
- **Clicking the tab you are already on adds the file back — for real this time.** Recording it and showing it are two
  different jobs, and v4.0.326 only fixed the first: the list is sent to the Me Dock only when the file changes, so
  returning to the same tab recorded the file and never sent the list. It looked fixed with two files open because the
  file happened to differ. Recording now always sends.
- **The bulk fold stays off the typing path.** Backspacing shifts lines, which moves the visible range, which was
  ringing the signal added in v4.0.327 — and the block list is rebuilt whenever the document version changes, so every
  keystroke could re-scan the file. It now waits for typing to stop, using the same quiet-period measure as the
  per-cursor pass rather than a second one of its own.

### v4.0.328 (2026-08-21)
- **The spec no longer folds itself away a second after you reach it.** The signal added in v4.0.327 was being rung by
  the thing it then undid: the cursor enters a block, the per-cursor pass opens its specs (the standing promise that
  the line under the cursor shows raw data), opening changes what is on screen, that fires "visible range changed",
  and 320ms later the bulk pass folded the group that had just been opened for you. **The bulk pass now leaves the
  cursor's own block alone**, and stands aside entirely while the per-cursor pass is working.

### v4.0.327 (2026-08-21)
- **No more jump to the top of the membrane after a fresh install.** `editor.fold` folds the *innermost* range at a
  line — and when that range is already folded, there is no inner one left, so it folds the next one out: the membrane.
  v4.0.188 named this and put a guard on the per-cursor path, but the bulk pass never got one, and a fresh install is
  exactly when it bites: VS Code remembers fold state per file, so the first pass meets a document full of
  already-folded blocks. The bulk pass now folds **only blocks that are on screen and actually open** — nothing
  off screen is touched, so nothing can scroll — and blocks fold as you scroll them into view.
- **The menu hint is a tip again.** A line that is always there stops being a hint and becomes something else to read;
  the value of a tip is that it answers only when asked. It now appears on hover of `📌` or `×` — and appears *below*
  the menu, outside it, so it still covers nothing. The `▾` has its tip back too, placed directly above the button,
  where the menu hanging below it can never reach.

### v4.0.326 (2026-08-21)
- **The caret stops being yanked back.** The fold sync remembered where the caret was **when it started**, then put it
  back afterwards — so anything you did during the wait (fold and unfold are slow in a 160k-line file) was mistaken for
  the fold's doing and undone. That is why it happened sometimes and not always: only when the wait ran long. It now
  takes its snapshot **immediately before each fold command** and restores only what changed during that one command.
  On the way out it puts back the scroll position and nothing else — the caret is yours.
- **A pinned row's `●` stays a `●`.** The rule that makes a dirty dot turn into `×` on hover sat *after* the rule for
  the un-pressable dot, and at equal specificity the later rule wins, so the dot turned into a close button you could
  not press. The un-pressable rule now comes last.
- **The hint moved out of the tooltip and into the menu.** Both a MeOS tip and a native `title` pop up under the
  pointer, which is what was covering the `▾` and the `×` — swapping one for the other in v4.0.325 changed the styling,
  not the position. A small line at the foot of the menu says what `📌` and `×` do and covers nothing.
- **Clicking the tab you are already on adds the file back to the list.** Adding was tied to "a different file
  appeared", so re-choosing the current tab was silent. It now also listens for the editor becoming active, which is
  what actually fires when you click back from the Me Dock.

### v4.0.325 (2026-08-21)
- **Orange marks the pair again — the line and the spec that belongs to it.** Body line *i* pairs with spec line *i*,
  in a table, in a list, or on a single heading; the rule reads the same from either side. One line alone could not
  show a pair, which is half of what the colour is for (the other half being "these two are showing you raw data").
- **Delete the body and its spec goes with it; delete the spec and the body stays, plain.** The rule is not symmetric
  on purpose: the spec belongs to the line, not the other way round. In a table or a list, removing one row takes out
  **one** spec line, not the group; and removing a spec line puts a `not` placeholder back so the count still lines up
  row for row.
- **This actually fires now.** v4.0.324 only watched for "a whole line vanished in one edit", but the ordinary way to
  delete a line is two edits — clear the characters, then backspace the blank line — and neither one matched. A body
  line going empty now counts as deleted.
- **`×` in the file menu no longer closes the tab.** The list is a set of bookmarks; throwing one away is no reason to
  close the file. The tab's own `×` still closes. Removing a file and then clicking its tab puts it back in the list.
- **The `▾` tip no longer covers the menu button** it describes.

### v4.0.324 (2026-08-21)
- **Delete the line, and its spec goes with it.** An FC group belongs to the body line above it. Remove that line and
  the specs were left behind — and, because each one looks at the line directly below itself, they silently re-attached
  to whatever line had moved up into the gap: colours and tips appearing on text that never asked for them. Now, when
  whole lines are removed and an FC line is sitting at the spot, the run of specs starting there goes too.
  **Tables and lists are the exception**: the group belongs to the whole block, so deleting one row leaves the owner
  standing.
- **Orange means "this line is showing you raw data", and only the cursor's line is orange.** It used to paint the
  body line and its FC lines together, which said "these two are a pair" — true, but not the thing worth saying every
  time. What the colour is actually marking is the one line MeOS has stopped rendering so you can edit it. In a table,
  every other row keeps its proper rendering, which is exactly why the rule reads the same there.
- **The file menu can be emptied.** Re-posting the Me Dock state no longer re-adds the current file; a file joins the
  list when you click its tab. Removing the last entry now leaves it empty instead of pulling one back in.
- **The `▾` tip no longer covers the menu button** it was describing.

### v4.0.323 (2026-08-21)
- **Backspace responds again** — the orange pairing added in v4.0.301 asked for the FC blocks on every redraw, and
  that answer comes from scanning the whole file; the cache is keyed by document version, so every keystroke rebuilt
  it. Same hole as v4.0.320, in a different place: fixing one caller is not the same as checking them all. The pair is
  the body line (or its whole table/list) plus the FC lines under it — a few steps either way. 29ms per keystroke → 0.
- **One rule decides the pin: if the menu holds a single entry, that entry is it.** The first file, the last one left,
  and one re-added after emptying the list all pin for the same reason instead of each needing its own condition.
  Releasing a pin still sticks, because pressing 📌 no longer re-records the file.

### v4.0.322 (2026-08-21)
- **`×` removes the file from the menu** — it used to only close the tab, so the list never shrank and "the last one
  left" could never happen. The list is meant to grow and shrink with what you are working on, so `×` takes the entry
  out (closing the tab too, if it is open) and appears on every row rather than only the open ones.
- **When one entry remains it becomes the pin**, as with the first file. Releasing a pin still sticks, so unpin then
  `×` empties the menu — the flow does not dead-end.

### v4.0.321 (2026-08-21)
- **A pin can be removed again** — v4.0.320's auto-pin fired whenever nothing was pinned, so releasing one instantly
  pinned it back and the last remaining file could never be closed. Auto-pinning is a starting value, not a rule: it
  happens once, and after that the pin is whatever you last decided.
- Moving the pin stays a single click on the other row. Having decided there is only one pin, choosing a different one
  should not take two steps, and releasing is still there when you want it.

### v4.0.320 (2026-08-21)
- **The heading button is instant again** — last night's check-time watcher asked for the FC block on every cursor
  move, and that answer is computed by scanning the whole file. The cache is keyed by document version, so every
  keystroke threw it away: 28ms per scan, paid over and over (169ms across five moves in a 140k-line test). The block
  is the body line plus the FC lines under it, which is a few steps up and down — no full scan needed. Measured at 0ms.
- **The first file you open is pinned for you** — and since a pin never falls out of the list, the last one left is
  the pinned one. Neither end needs pinning by hand. To close the last one, unpin it first, then `×`.

### v4.0.319 (2026-08-21)
- **The check time lands when you leave, not while you type** — v4.0.318 stamped on the first keystroke, which with
  an IME means the first *kana*: typing 済 produced `[す 2026…]`. Waiting for Cmd+S was too late and nobody remembers
  it; stamping per keystroke is too early. The right moment was already MeOS's own rule — **raw under the cursor,
  settled once you leave** — so the time goes in when the cursor leaves the block. Moving between the heading and its
  FC line is still inside, and the box is re-checked before writing, in case you typed a time yourself on the way out.

### v4.0.318 (2026-08-21)
- **Checking a box stamps the time immediately** — it used to wait for Cmd+S, which is correct behaviour nobody can
  be expected to remember; the author had forgotten it himself. Write anything into `//[…]tip=` and the time goes in
  as you type, like the other instructions that make the text follow. The save-time pass stays for anything that
  arrives by paste or bulk edit, and it is idempotent, so nothing is written twice.
- **The tip drops the word "Checked"** — the ✅ already says it. `✅ 2026.08.21(F)am01:10.56JST [済]`.

### v4.0.317 (2026-08-21)
- **Checked is written in the same format as Created** — `2026.08.21(F)am00:55.41JST` rather than the old
  `2026-08-21 00:55`. The two sit on the same FC line, so they should read the same way. Records already written in
  the old format are still read, and are not rewritten. One expression decides what counts as a recorded time, and
  both the hover and the injector ask it.

### v4.0.316 (2026-08-21)
- **`✅` is display only, everywhere** — it is drawn in the hover and written nowhere. That was already true of the
  v4.0 form, but the legacy shell path still stamped a literal `✅` into the raw text on save (and removed it again
  when unchecked), quietly editing lines written long ago. v4.0 never writes shells, so the only files it could touch
  were old ones — the worst thing to change silently. Both paths now record the time and nothing else. A `✅`
  already written stays where it is.

### v4.0.315 (2026-08-21)
- **Checking a box records the time again** — write anything into `//[…]tip=` and saving injects the timestamp, so the
  hover reads `✅ Checked: 2026-08-21 00:34`, matching H-TOC's Checked. Nothing about this feature had changed: it
  looks inside the old shells (`##[…]##`, `=={…}==`, `~~{…}~~`), and when v4.0 dropped the shells, headings written
  the new way stopped matching any of them. The reading half never broke — only the writing half was left behind.
- On the v4.0 form only the timestamp is injected. The `✅` that used to be prepended to the body stays out of it:
  the body is plain Markdown and gets nothing added, so the whole record lives in the comment.

### v4.0.314 (2026-08-21)
- **The heading timestamp is Created, and Created is written once** — it is the day the writer made this heading, the
  same thing H-TOC calls Created, and Bird-EV ToDo needs it. Pressing the heading button again now keeps the original
  time instead of stamping today's.
- **One line-level instruction per line** — pressing again used to leave the old directive in place and append a new
  one, so a single heading ended up carrying `H2_2020…` and `H3_2026…` side by side. The new one replaces the old, and
  the old one's Created is carried across first, so replacing loses nothing.
- v4.0.313 called the timestamp "just a label for grep". That was wrong. Being forgiving about its *shape* is still
  right — a bad stamp must not kill a heading — but its *content* is data and is never rewritten on its own.

### v4.0.313 (2026-08-21)
- **A malformed timestamp no longer kills the heading** — v4.0.312 matched it against an exact pattern, so deleting one
  bracket from the weekday left the whole instruction unreadable and the heading lost its colour. But the timestamp is
  not something MeOS reads: it is a label for `grep`. Anything up to the next space (or `//`) is accepted now, and only
  a trailing `not` is handed back to the parser. Same question as the unclosed code fence in v4.0.106 — can it stay
  standing on broken input?
- The strict pattern stays where it belongs: stripping an old timestamp out of body text, where matching only the real
  thing is the point. The same value can deserve different strictness when read and when deleted.

### v4.0.312 (2026-08-20)
- **A heading's timestamp moves into the instruction** — `## Heading` stays plain Markdown and the time is written as
  `H2_2026.08.20(t)pm11:29.35JST` in the FC line. It was put in the body back when there was no FC line and a comment
  really would have hidden it; now the comment opens under the cursor, so the reason is gone — and "not a millimetre"
  should mean it. One word, so `grep H2_2026.08.20` finds it. It is not placed after `//`, where the tip runs to the
  end of the line and the date would surface as a tooltip.
- The stamp's shape is defined once and used by both the parser and the stripper. Written generically first, it broke
  on the `(t)` in the weekday — the directive stopped at the bracket and the remainder was read as a colour. Measured,
  then fixed at the source.

### v4.0.311 (2026-08-20)
- **Selecting text no longer gets yanked away** — folding an FC group takes real time on a 140k-line file, and if you
  began selecting during that wait, MeOS put the cursor back where it had been, assuming the fold had moved it. It
  cannot tell the two apart by watching the cursor, but it can by looking at what is there: **a selection is always
  something a person made** — folding only collapses to a point, it never creates one. So a selection is now left
  alone, the fold/unfold bails out the moment one appears, and the bulk folder honours the same rule.
- The pinned row's `●` was drawn larger because it was a different element: buttons do not inherit fonts, so the same
  14px produced a different glyph. Both are the same component now, the pinned one simply disabled.

### v4.0.310 (2026-08-20)
- **A pinned file has no close button** — pinning says "keep this one", so a `×` sitting next to it contradicts the
  gesture. Only the unsaved `●` remains, and on a pinned row it is a plain marker: it does not turn into a `×` and
  cannot be clicked.
- **The startup jump says so** — the status bar reports the line for three seconds, because landing on the line you
  were already looking at is indistinguishable from not moving at all. Still no popup: startup should not startle.

### v4.0.309 (2026-08-20)
- **Returning to your last line actually works now** — the recorder was running before the restorer and overwriting
  the very number it was meant to preserve: a cursor event fires as the editor opens, MeOS wrote down line 0, and two
  seconds later the restore read a 0 and quietly did nothing. When one value is both remembered and restored, order
  matters: nothing is recorded until the restore has had its turn (with a 20-second backstop).
- **Pin one file in the ▾ menu** — 📌 keeps it at the top and out of reach of the five-file cutoff. One pin only, so
  there is nothing to choose: pinning another moves it, pinning the same one releases it.

### v4.0.308 (2026-08-20)
- **The last exception is gone: tables and lists write in one edit too** — they used to put the instruction at the end
  of the line and move it afterwards, because that is how the mover learned what had just been added: it read it back
  out of the document. It is now handed the line instead, so body and FC group are written together and the halfway
  form never reaches the file. Every format button now measures one edit in the fake editor.
- The fake editor had a bug of its own: every document it made was called `rig.md` at version 1, so the line cache
  handed back the *previous* test's document. Each one gets its own name now — and its cases are serialised, because
  the "one click, one action" guard is measured in milliseconds and a rig fires faster than a person can.

### v4.0.307 (2026-08-20)
- **The heading button no longer flashes a line-end comment** — v4.0.210 abolished writing the instruction at the end
  of the line and moving it afterwards, and v4.0.235 rebuilt the other buttons around a single edit, but the heading
  and bullet paths were never converted. They are now: the finished line is assembled in memory and body plus FC line
  are written together, so the document never holds the halfway form. Verified in the fake editor — one edit, and the
  only snapshot is the final shape.

### v4.0.306 (2026-08-20)
- **The file name is a control, and looks like one** — it sits in a rounded box with the ▾, the whole box opens the
  menu, and the box hides itself when there is no file. The name stays small because the header has no room to spare.
- **The menu itself is set larger** — a list you read deserves readable type, and it has room to be generous where
  the header does not.

### v4.0.305 (2026-08-20)
- **Picking a file from ▾ goes back to where that file already lives** — MeOS looks up its tab and reuses that
  editor group instead of opening a second copy somewhere else. Tab groups are consulted rather than visible editors,
  so a file sitting behind another tab is still found.
- **No more tooltips over the menu** — the native `title` popups sat right on top of the list they were describing.
  Gone; the rows say what they are, and the ▾ uses MeOS's own tip, which is dismissed when the menu opens.
- **Startup returns you to the line you were last on** — instead of pressing Ⓣ for you. It works in any file, needs no
  date parsing, and opens whatever membrane that line is inside, which is what the Ⓣ trick was really for. One line
  number per file, written out only once the cursor has been still. The Ⓣ button itself is unchanged.

### v4.0.304 (2026-08-20)
- **The recent-files menu behaves like tabs** — an open file carries a `×` to close it, and an unsaved one shows `●`
  instead, turning back into `×` when you point at it. Files that are not open carry no glyph, because there is
  nothing to close. The file you are in is the bold one.
- Open/unsaved state is counted **when the ▾ is opened**, not tracked continuously — the menu asks for a fresh answer
  on each open, so nothing extra runs on the paths that fire while you type.

### v4.0.303 (2026-08-20)
- **The file name lives in Me Dock, next to the version** — editor tabs get buried under every other tool's panes,
  so the one thing you need to know (which file am I in?) now sits somewhere permanently visible. A ▾ beside it lists
  the last five files you worked in; pick one to open it.
- **Orange bars mean "you are in the FC line"** — sitting on a body row tints its text but leaves the `|` alone, so
  the two cases are told apart at a glance. And the bar tint actually renders now: `color` only accepts a colour, and
  the `!important` glued onto it made the whole decoration type silently do nothing.

### v4.0.302 (2026-08-20)
- **Change the symbol in the FC line and the text follows** — turn a `==` box into `**` and `==apple==` becomes
  `**apple**` in the row above. Instructions live in the comment, so the comment is what you edit. It finds the change
  without knowing what it used to be: line up the row's marks against that FC line's boxes and act only when exactly
  one pair disagrees. Half-typed states simply do not match, so nothing happens until the symbol is whole.
- **The pair is always orange together** — sit on a row and both that row and its FC line are tinted; sit on the FC
  line and it stays tinted while the row it belongs to gets its `|` bars tinted instead. The row keeps its own
  colours: the cursor line is raw text and safe to paint, a decorated row is not, so it is marked without being
  overwritten.

### v4.0.301 (2026-08-20)
- **Any line of the block opens the group** — the FC group belongs to the whole table or list, so put the cursor on
  any row and it opens, with only that row showing its raw text. Previously only the last row triggered it, which was
  the one line nobody thinks to click. The *folding* range is unchanged, so the table itself is never folded away.
- **The matching FC line is coloured** — sit on the *n*-th row and the *n*-th line below is tinted, so "they line up"
  is something you see rather than something you count.
- **A spec line is never a body line** — with multi-line FC groups each FC line suddenly had another FC line beneath
  it, so the "read the spec below" path picked up its own neighbour and drew a list number on the comment. One guard
  fixes it. (What looked like "the last comment is missing its `1.`" was the other three wrongly having one.)
- **Enter inside a block-formed list adds the item inside the block** — the new item lands right under the current
  one and a matching FC line is inserted at its position in the group, instead of both being appended after the whole
  group. Ending the list on an empty item drops just that item and its one line.

### v4.0.300 (2026-08-20)
- **The FC group mirrors the shape of the block** — one FC line per table row, one per list item, so the *n*-th line
  below matches the *n*-th line above. You do not count boxes any more; you line the two up and read. Lines with
  nothing to say get a spacer, `<!-- Mew!FC not -->` — the same `not` already used by `H2not`, `***not` and `↑not`,
  raised one level to mean "nothing to declare about this line". No new word was added to the notation.
- Reading needed no change at all: FC lines have been read "as far as they continue" since v4.0.147, and matching has
  always been by document order, so the multi-line form already resolved correctly — measured before writing any code.
  The single-line form keeps working and is only rewritten when you touch that block.
- The table writer keeps every bit of its ordering machinery (v4.0.205–208); the new layout is a final, pure step that
  splits the finished single line into per-row lines. Making it and splitting it stay separate jobs.

### v4.0.299 (2026-08-20)
- **A list is one block, like a table** — put a single FC line under the whole list and its instructions are dealt
  out to the items in order, so `-1.` / `-1.1` / `-1a` finally produce `1.` / `1.1` / `1a` instead of a column of
  `1.`s. One comment below the list also keeps the list *one list* in external renderers, which a comment between
  items does not. Writing follows the same rule: a line-level instruction lands in the block's FC line at the item's
  position, padding the others with the form they already have.
- Instructions are dealt out **only when the number of boxes equals the number of items**. Anything else is left
  alone, so documents written the old way (an FC line under each item — which now counts correctly too) keep working
  byte for byte, and the writer can open the FC line and simply count.
- The block is measured **once**, not once per item: walking up and down for every item cost 41ms on a 140k-line
  document with 5-item lists and 1.2s with 500-item ones — on the pass that visits every line. It is flat now.

### v4.0.298 (2026-08-20)
- **The underline remembers what you chose** — ⌥Option+Click now writes the last underline style you actually
  decided on. It learns from two places, because both are the same act: correcting the `(N)` by hand in an FC line,
  and setting it in ▾ on a preset that declares `□ Link`. One value, one store, and the button face previews it, so
  what you see before pressing is what gets written. A preset that declares the link still wins for its own clicks —
  the rule from v4.0.297 is unchanged, only the fallback got a memory.

### v4.0.297 (2026-08-20)
- **The underline belongs to the preset that asked for it** — a preset with `□ Link` unchecked is not in the link
  business, so the underline value still sitting in it is just an old setting. ⌥Option+Click now writes `(0)`, a plain
  underline, and you change the digit inline if you want another. Want a fixed style instead? Tick `□ Link` and pick
  it in ▾ — that path already existed, so the rule stays single: *the preset's value when it declares the link,
  otherwise the default.* The button face previews the underline that will actually be written.
- **The limits follow the lean** — now that `∫` is slanted, the stacked upper limit sits ~1.5px further right and the
  lower one ~2.5px further left, matching where the head and the foot of the sign have moved. Measured in the
  script's own `ch`, not pixels, so it holds at any zoom.

### v4.0.296 (2026-08-20)
- **The target comes from the clipboard** — copy a URL, select the words, ⌥Option+Click, done. MeOS writes the
  target into the FC line for you and tells you what it wrote in the status bar. It only does this when the
  clipboard content is *verifiable*: an http(s) URL, or a membrane name that actually exists in this document
  (checked against the same name set the renderer uses). Anything else — prose, multiple lines, unbalanced
  brackets — is left alone and you get the empty `()` with the cursor waiting in it, exactly as before. Writing an
  unverified target would leave a dead link the writer never noticed, which is the worst way for this to break.

### v4.0.295 (2026-08-20)
- **Option is the button's other face — now a rule, not a one-off** — ⌥Option+Click on the highlight button adds a
  link this once, flipping the preset's `□ Link` without changing the preset. Beginners tick `□ Link` in the ▾ panel;
  once it is muscle memory, leave all three presets link-free and reach for Option instead. The button shows the
  underline *before* you press, so you always know which one you are getting.
- The Option watcher is now **one** shared piece (`fmtAltWatch`) used by both the highlight and the super/subscript
  buttons; each button only remembers whether the pointer is over it. Two watchers would eventually disagree about
  what the face is promising.

### v4.0.294 (2026-08-20)
- **Integrals lean — for real this time** — `font-style: italic` never moved the `∫`, and measuring said why:
  Menlo-Italic's integral is the *same glyph* as Menlo-Regular's (symbols are not slanted in an italic face), while
  `f` and `A` genuinely differ. Asking the font was the wrong move, so MeOS now slants it itself with `skewX(-12°)`
  about the glyph's centre — head to the right, foot to the left, matching where the two limits sit. `transform`
  changes no layout at all, so widths, columns and hit-testing are untouched.

### v4.0.293 (2026-08-20)
- **Integrals lean** — an `∫` that carries limits (either `∫↑(5)↓(0)` or the `👒` form) is now rendered
  slanted, the way maths is set. A bare `∫` in prose is untouched: the base character declares whether it is a
  formula. The stacked lower limit also shifts slightly left, since a slanted sign puts its foot to the left of its head.
- **The height follows the direction** — flip `↑` to `↓` in an FC line and the `{N%}` is rewritten to that
  direction's configured default. 150% ("top of the base character") and 50% ("on the baseline") are one-way words;
  carrying one across the flip always looked wrong.
- **Swap the limits with one arrow** — a big operator's two limits must point opposite ways. Make them match and the
  other one moves to the free slot, so fixing an upside-down `Σ` is a single-character edit.
- **🐱 finds headings that are not FC** — a heading whose spec still sits at the end of the line wraps, and a
  wrapped line breaks the membrane's vertical rule. The cat now marks those lines and moves the spec down to a folded
  FC line, leaving plain Markdown on the heading itself.

### v4.0.239 (2026-08-16)
- **Accents, with the recipe** — `a↑<(..)>` + superscript button → the real letter `ä`. Names draw the shape
  (`<(..)>` `<(.)>` `<(--)>` `<(^)>` `<(o)>` `<(v)>` `<(~)>` `<(')>`), and the recipe stays in the comment
  so you can redo it later. Prime `a↑'`, degree `x↑o`, negative exponents `10↑-3` remain ordinary superscripts.
- **Highlight rides on `***`** — the button now writes `***text***` + `***not (white/yellow)`. Inside MeOS a
  highlight, outside bold+italic. `==` is still read but no longer written; it was the last mark that leaked
  out of MeOS, because CommonMark and GFM have no highlight.
- **`not` across the family** — `*not` `**not` `***not` (and `↑not` as before): *do not let this mark claim its
  usual meaning*. Turns bold into plain without touching the text.
- Old-notation membrane names are Cmd+Click targets again (a trailing `.608` was mistaken for a file extension).
- Superscript instructions are written in **one edit** — the line-end comment never appears in the document,
  and one undo takes it back.
- 🚫 removes **only the instruction**; the characters you typed stay.

- **斜体は `*` で書く（v4.0.169）.** Markdownの `_斜体_` は**語中で閉じられない** —— CommonMarkの規則で、
  閉じの `_` の後ろが文字だと斜体にならない。日本語は助詞が続くので `_イタリック_の後に…` は
  **MeOSの外で `_` が字のまま見えていた**。`*` にその制限は無いので、これからは `*斜体*` と書く ——
  **MeOSの中でも外でも本物の斜体**。`_斜体_` はこれまでどおり読み続ける（**すでに書かれたものは救わない／そのまま描く**）。
  指定行では `<!-- Mew!FC * (白/黄) -->` と名乗る。
- **長いものは行の外へ出し、外へ出したものは畳む.** 行末のコメントは隠れていても**桁は食う**ので、
  指定を書くほど自分の文が次の画面行へ追い出される。so指定は**真下の行**へ出す —
  `<!-- Mew!FC … -->`。**FC = Folding Comment** で、MeOSは既定でその行を畳む。
  **カーソルを置けば開き、Rawなら全部開く。** 行番号が飛ぶのは、行が消えたからではなく畳まれているから —
  **飛んだ番号は、ファイルが手つかずである証拠**。
- **同期させるものが無い.** 命令が名乗るのは**種類**であって実物ではない —
  `A↑1(白/緑)` は「上付きが1つ」という意味で、`-1.` が「番号付きの項目」を意味するのと同じ。
  同じ種類が並んだら**出現順**で結ぶ。なので**本文を書き換えても命令は壊れない**し、
  ファイルは**腐りうるラベルも番号も持たない**。2つめを指したい時だけ `A↑1#2(…)` と書く。
  どちらの形で書くかは **Me Dock の「Format ▼」→ `□ Folding Comment(FC) below`** の1つのチェックで決まる。
  チェックが決めるのは**これから書くもの**だけで、**すでに書かれたものはそのまま**。
  過去を救うのは🐱(旧記法→新記法の移行)の役目so、**移行の道は1本しか作らない**(v4.0.164)。
  指定行は**ただのテキスト**なので、並べ替えや一部削除は**その行で直接**できる。
  指定行は**その行が持つもの全部**を受けられる —— 見出しも、上付きも、そして**文の途中にいる**
  ハイライトや取消線も。**1つの命令につき1つのコメント**なので、
  **箱の数がそのまま命令の数**になる —— `<!-- Mew!FC ~~(赤/) --><!-- Mew!FC ==(白/黄) -->`。
  **文の途中のものほど値打ちがある**。行末と違って、そこから後ろの文字が全部ずれるからだ。
  行き来はパレットの2つで自由 —— **外へ出す**／**行末に戻す**。並べ替えや一部削除をしたい時は
  一旦戻して、済んだらまた外へ出せばいい。**戻す方は自己検証つき**で、
  戻した結果をもう一度FC化して元と一致しなければ**実行しない**（行が壊れない）。
- **上付きが散文に不意打ちしない.** `x↑2` や `(a+b)↑2` は上付きになるが、`、↑2` や `🐱↑3` は**ただの字**のまま。
  上付きは「載る相手」があってのものだから。それでも上付きにしたければ、真下の行で名乗る —
  `<!-- Mew!FC A↑1(白/緑) -->`。
  逆に、本物の上付きの隣に**素の矢印**を置きたい時は **`not`** と言う —
  `<!-- Mew!FC A↑1(白/緑) ↑↓not -->` で「1つめは緑、2つめは素のまま」。順番に効くので番号は要らない。
  MeOSの他と同じ規則（**素はただの字・命令はコメントに書く**）なので、**エスケープ文字は要らない**。

### v4.0.110 → 4.0.123 — 階層番号・表の収まり・速度

- **番号付きリストの階層.** `-1.` = 第1階層、`-1.1` = 第2階層（数字）、`-1a` = 第2階層（英字＝「図1a・図1b」の形）。
  同じ階層の行には**常に同じ命令**を書く。数えるのは MeOS なので、番号はファイルのどこにも書かれず、腐らない。
  インデントも MeOS が描くので、生データは平らな `1. ` のまま。区切りは**空行だけ**（間に文が挟まってもリストは続く）。
- **命令に行頭マーカーを追従させる（v5.0へ見送り）.** コメントの `-1.` を `-` に書き換えたら行頭の `1. ` も直す、という自動書き換えは作ったが封印した。**編集イベントを受けて自分で編集する**仕掛けは、条件次第で編集のループになりうる（8/10の固着バグを追う過程で危険が見えた）。v5.0で真因から作り直す。
- **広い表をペインに収める（v5.0へ見送り）.** 収まらない表を列ごとに小さく描く機能は作ったが、**スクロールしただけで字が縮む**のは「整形はボタンを押した時だけ」という MeOS の約束に反するので封印した。
  そもそも縮めても折り返しは止められない（折り返しはモデルの桁数で決まり、装飾は描画にしか効かない）。v5.0で、テーブルボタンを押した時に効く形として作り直す。
- **速度（14万行の日記で計測）.** 膜の縦線を描く処理が全行×全膜の総当たりになっていたのを掃引に変え、
  可視範囲の外は作らないようにした（**747ms → 9ms**、生成する装飾 149,696個 → 301個）。
  あわせて 11MB の全文を1描画で何度も作り直していたのをやめ、文書の版ごとに1回だけに（GC が秒単位で止める原因）。
- **🐱 の取りこぼし修正.** Me Dock のボタンは押した瞬間フォーカスが webview に移るため、
  対象エディタを取り違えて何も起きないことがあった（変換・数え直し・印の消去）。
- **コードスパンを飲み込まない.** `- ` の直後にコードスパンがある箇条書きで、行頭マーカーの判定が
  コードスパンまで巻き込んで隠していたのを修正。

### v4.0 — Plain Markdown, plus a comment (記法の大転換)
- **Everything you write is real Markdown.** Headings, ordered/unordered lists, bold, italic, highlight,
  strikethrough and links are plain Markdown; MeOS keeps its colours, tips and instructions in an HTML
  comment at the **end of the line**. A MeOS document renders correctly with or without MeOS.
- **Warp anywhere.** `[label]()` plus `<!-- Mew! [](target) -->` turns any word into a jump — to a membrane
  by name, or to a URL. The destination never sits between your words, so the sentence keeps flowing.
  Markdown reference links (`[label][ref]`) are supported too, for long URLs.
- **Mew! 🐱 — a signature, and a way home.** Every MeOS comment starts with `Mew!`, so one `grep` finds them all.
  Old notation is marked with a cat in the gutter; **↻** shows the marks for five seconds, **🐱** converts what is
  on screen — one click, one undo. Nothing is ever converted behind your back.
- **Numbers that never rot.** Ordered lists are stored as `1.` on every line; MeOS numbers them on screen.
  Insert a line anywhere and the file does not change.
- **Membrane timestamps in full.** New membranes are named `name_YYYYMMDD<weekday>HHMMSS<TZ>` — sortable,
  grep-able, and honest about where you were when you wrote it.
- **GitHub token, watched.** The days left on your access token sit at the right edge of the GitHub push row —
  visible **even when the panel is folded**. MeOS warns before it runs out, and turns the disconnect button
  into a one-press fix when it expires.

## v3.1 era — highlights (2026-08 →)

### v3.1 — Spreadsheet totals without cell addresses (座標からの解放)
- **Table math with no cell addresses.** Sum and product by direction, not coordinates: `<!--Σ↑-->` sums the column above, `<!--Π←2-->` multiplies the two cells to the left. No `SUM`, no `B2:B4`. Insert a column and nothing breaks — the markers follow.
- **Calc membrane `Σ→…Σ←`.** Sum across a row by wrapping it between an opening wall and a result; the wall auto-excludes the row-number cell.
- **Function membrane / calculator.** Define `name(a,b) = expr` once in a membrane, then call it anywhere — in a table or in prose — as `<!--f(←1,←2)_TS-->`, with arrows for arguments instead of addresses. Your formulas become a personal library, in plain Markdown.
- **Auto / Manual calc modes.** Auto (default): totals update live on screen as you type, and are baked into the file on save (Cmd+S). Manual: totals show the last baked value and recompute on ▦ (Excel manual calc + F9). Either way, **changed cells flash green**, and **Re-calculate all** bakes every table in a membrane at once.
- **Numbers stay plain text.** The formula hides in an HTML comment; the result is plain text in the cell — readable on GitHub, in any Markdown preview, with `grep`. The cell count never changes: still valid GFM.
- **Vertical-merge row rules.** A thin row rule under every cell, dropped under merged cells, so a value spanning two rows reads as one — matching how `Σ` counts it once.
- **Merge membrane `→…←` / `↓…↑`.** Merge by wrapping the range between start/end markers — no count to write; it grows and shrinks as you insert rows or columns.
- Plus **MeTeX** superscript / subscript, **Me Dock zoom**, and a hardened **Octopush (🐙)** GitHub backup (loud, actionable errors when a token expires, and a token check the moment you arm it).

## v3.0 era — highlights (2026-07 →)

### v3.0 — Tables that never touch your data (Phase 3)
- **Cell merge, without touching the file.** GFM has no `colspan` / `rowspan`; MeOS adds them with one HTML comment — `<!--🤝→2-->` (merge right) / `<!--🤝↓2-->` (merge down). The cell count never changes, so the file stays valid GFM and the marker is **invisible on GitHub and every Markdown preview**. MeOS shows the merge in the **main editor** — not a preview pane. Put the cursor on the row and the raw marker reappears for inline editing.
- **Format Table, CJK & emoji aware.** One press of the ▦ button aligns the columns. MeOS knows the editor's default font draws a full-width character at ~1.67× the ASCII width (not 2×) and pads with a carry method, so Japanese tables actually line up; `laiMembrane.tableCjkWidth = 2` gives a pixel-perfect grid on a duospaced font.
- **Cell navigation** (Tab / ⌘→ / ⌘← / ↑ ↓), **duplicate & delete row / column** (merge-aware), and a **table membrane** to wrap a long table so Current Me can jump to its tail.

### v3.0.3–3.0.4 — Wrapping a table is your call now
- **A table never wraps itself in a membrane.** The old rule ("tables of 8+ rows wrap automatically on format") is gone — no more membrane comments appearing around a table you only wanted aligned.
- **One checkable menu item instead of two.** The ▾ menu shows **✓ Membrane this table**: a green check when the table the cursor is in is wrapped, empty when it isn't. Click to toggle wrap ⇄ unwrap.
- Opening the ▾ menu no longer leaves a tooltip covering it.

### v3.0.1–3.0.2 — Sharper column alignment
- **CJK columns line up tighter.** Padding is computed from each row's running position instead of rounding every cell on its own, so the drift that used to build up toward the right edge is gone. Set `laiMembrane.tableCjkWidth = 2` for a perfectly even grid in a fixed-width font.
- **A merged cell's overflow is shared across the columns it spans**, so no single column balloons while its neighbours stay narrow.

### v3.0.0 — Tables (phased release · Phase 3)
- **Markdown tables you can actually work in.** The grid button in Me Dock formats the table under your cursor; **Tab / Shift+Tab** and **↑ / ↓** walk cell to cell instead of dropping you into raw pipes.
- **Merged cells that survive as plain Markdown.** A merge is recorded in a comment, so the file stays valid GFM everywhere else — the merge is drawn in the editor, never baked into the text.
- **Duplicate or delete a whole row or column** in one command, merges included.
- Third of the weekly phased-release unlocks: everything ships in one build, and each week opens one more feature at the door.

## v2.0 era — highlights (2026-07 →)

_Curated, user-facing highlights. Exhaustive per-version notes live in the source header._

### v2.0.73 — The diary title rule, made visible
- **Say how your entries are named, and watch the rule work.** The Ⓝ panel takes a template — `W` a weekday letter (S-M-T-W-t-F-s), `MM` / `DD` exactly two zero-padded digits, `M` / `D` one or two, and a trailing **`?`** to make *just the element before it* optional (`✴️?` the mark may be missing, `W?` the weekday may be missing).
- **Brackets are literal.** `(W)` means a weekday *in brackets*, as in `7/20(M)` — the way dates are actually written, and the way MeOS writes its own heading timestamps.
- **The panel counts what your rule really finds** — this month (exactly what Ⓣday will list) and in the whole file — *before* you save it. Tighten a rule and watch the number: the drop is how many entries break your own convention, which makes it the fastest way to find your own typos.

### v2.0.60–63 — One button, one job
- **🔓 rides on 🔐's shoulder** — the unlock badge lights blue only on an encrypted membrane.
- **EOF folded into TOP** as a circled **E** on its hip: the circle is the O of EOF, E is for End, and it sits low because that is where the end of a file is.

### v2.0.46 — Pasted folds stay folded
- Copy a folded membrane, paste it, and it stays folded — the fold state travels in the text (the `⊖` in the badge), not in the editor.

### v2.0 — Lifelong Diary · the [Ⓣ|Ⓣday] gate (Hyper IDX)
- **One button drives a whole-life diary kept in a single Markdown file.** Left **Ⓣ** jumps straight back to today's entry — landing on the exact line you were last writing. Right **Ⓣday** is the dial: **↻** cycles the scope **Day → Week → Month → Year**, and each scope's sub-menu lists the matching entries, so you pick a date by scrolling alone without moving the pointer.
- **Double-click Ⓣday for one polymorphic input**: type `6/4` to make that date the base point, type words to search membrane names and comments (space-separated AND), or `T` to return to today. Zero matches simply reopens the field with a hint — never a dead end.
- **Year scope is the ten-year diary, without its straitjacket.** Entries are found by **name**, not by position, so the membrane structure stays entirely yours — nested, flat, or scattered, with years left blank if you like. Structure lives in comments, so the prose itself is never touched.

### v2.0.0 — Hyper TOC sub-menu (phased release · Phase 2)
- **Right-click any Hyper TOC item to fly out its child membranes** — one level down (e.g. a lifelong diary's month → its days). The list opens centered on your cursor; move with **↑ / ↓**, confirm with **Enter**, dismiss with **Esc**, or click to jump.
- Second of the weekly phased-release unlocks: everything ships in one build, and each week opens one more feature at the door.

## v1.0 era — highlights (2026-06 → 2026-07)

_Curated, user-facing highlights. Exhaustive per-version notes live in the source header._

### v1.0.20–1.0.30 — Action badges on the three bookmarks
- **F / H shoulder badges** on the Bookmark / Reference / Home buttons: one click makes the cursor line the Front (**F**) — or, for Home, the single ribbon (**H**). No menu needed.
- Every "return spot" now shows its **jump destination as a one-line, colored tooltip**: Reference in blue with the mark's position (e.g. `¶6`), Bookmark in red, Home in green.
- Fix: highlights could occasionally stop rendering until a restart (the refresh gate could get stuck); it now self-heals.

### v1.0.0 — Reference Groups (phased release)
- **Reference groups**: named, grep-able in-text anchors. One click warps to the group's Front mark; click again to cycle every mark. Each group remembers its own Front, so switching groups returns you to that draft's last spot.
- **Marks / Annotated / Pending.** Annotated marks carry a footnote; ⌘/Ctrl-click jumps to the note (Annotated) or straight to the Front (Marks / Pending).
- Marks are stored as **HTML comments** — invisible in GitHub and Markdown preview, so your text stays clean.
- Pick from 7 preset symbols (`※ † ‡ ∗ § ‖ ¶`) plus 2 custom.

### v0.9.999 — Markdown tables
- **Format Table** (CJK & emoji width aware), **cell navigation** (Tab / Cmd+arrows), **cell merge** (stored as invisible comments so the GFM table stays valid), and **row / column duplicate & delete**.

### v0.9.999147 — Format ring
- ↻ toggles and cycles highlight / strikethrough / heading presets with just the cursor inside the decoration.

### v0.9.999123 — Reference Membranes, the Three Bookmark Treasures & the Aiming Menu
- 🏠 Home (one ribbon per file), 🔖 Bookmarks (up to 3), and reference marks — each with a Front you can jump to.

### v0.9.99957 — Done-checkbox
- Any heading / highlight / list item can become a searchable checklist item.

### v0.9.99940 — Format three-brothers
- ↻ color palette for highlight / strike / heading, with per-file color memory.

### v0.9.99935 — Navigate Me minimap scrollbar

### v0.9.99922 — ⌘/Ctrl-click to warp in the Hyper TOC

### v0.9.99921 — 🔐 Encrypt Me
- Encrypt a membrane's contents in place.

### v0.9.986–0.9.988 — 🐙 Octopush
- One-shot, git-aware GitHub backup / sync.

### v0.9.971 — Membrane OS · Markdown⊕
- Rebrand to **MeOS** (Membrane OS).

## Original Notes

# VSCodiuM - Fold Membrane v0.9.312

- mSTATS ver0 sync retained from v0.9.99.
- Added editor title/context command: Fold Membrane: Add Membrane.
- Open/close/Enter handling fixes retained from v0.9.225.
- Membrane logo ver12 integrated: yellow ▼/▲ marker alignment with the yellow code-core layer.

## v0.9.228 Menu Cleanup

The editor context menu is now consolidated under **MeOS - Membrane**.

Top MeOS actions:

1. Control Me!
2. New Me / Rename Me
3. Delete Me (excluding Contents)
4. Copy Me
5. Copy My contents


## v0.9.229 Me Dock Prototype

Added **Me Dock On/Off** to the **MeOS - Membrane** context submenu.

The first prototype opens a shape-only **Me Dock** panel:

- A ∨
- New Me ∨
- Add to Hyper TOC
- Toggle Me ∨


## v0.9.230 Open Me Dock Menu

Renamed the context menu item to **Open Me Dock >** so it reads as a dock/panel opener rather than a simple toggle command.


## v0.9.231 Open Me Dock Submenu

Changed **Open Me Dock** into a real submenu so VSCodium renders the arrow at the right edge.

- Open Me Dock >
  - Show / Hide Me Dock


## v0.9.232 Open Me Dock…

Changed **Open Me Dock >** back to a direct command named **Open Me Dock…**.

The ellipsis indicates that a separate Me Dock panel opens.


## v0.9.233 Me Dock New Me Dropdown

Implemented the first active Me Dock split button:

- **New Me ∨**
- Select **Rename Me** from ∨ to change the parent label
- Left side runs the currently selected action

`New Me` is wired to the existing Add Membrane routine. `Rename Me` is a UI-ready placeholder for the next implementation step.


## v0.9.235 Rename Me Fix

Rebased on the working v0.9.233 Me Dock implementation and safely added **Rename Me**.

- `Open Me Dock…` works again.
- `Rename Me` updates start/end membrane names together.
- Rename range detection supports `mCN=`, `CN=`, `H1=`, `H2=`, `H3=` without changing the core parser.


## v0.9.236 New Me Guard

Fixed a New Me insertion bug.

- If the cursor is inside an existing membrane name, **New Me** is blocked.
- A warning appears: use **Rename Me** instead.
- This protects membrane names as structural IDs.


## v0.9.237 New / Rename Me One Button

Changed Me Dock from the selector-style **New Me ∨ / Rename Me ∨** to one safer button:

- **New / Rename Me…**

Behavior:

- Cursor inside a membrane name → **Rename Me**
- Cursor elsewhere → **New Me**

The InputBox title confirms whether the operation is New or Rename before execution.


## v0.9.238 New / Rename Color Cue

Added visual color cues in Me Dock:

- **New** = red
- **Rename** = blue

Note: native VSCode/VSCodium context menu labels cannot be partially colored by extension API, so the color cue is applied inside Me Dock.


## v0.9.239 Crux Statement Update

Inserted the finalized Membrane notation core statement into the extension description and README.

## v0.9.240 Crux Structure Update

Updated the crux statement to include the core idea: **comments create structure**.

## v0.9.241 Semantic Metadata Crux Update

Updated the crux statement to: **comments (semantic metadata) create structure**.

## v0.9.242 Inline New/Rename Me Panel

Me Dock now switches **New Me… / Rename Me…** by cursor position and opens the input directly under the button.

## v0.9.243 Inline New/Rename Fix

Fixed inline Me Dock New/Rename:

- `Open Me Dock…` works when the cursor is outside membranes.
- `Set` keeps the target editor and applies Rename/New even after Webview focus moves.


## v0.9.244 IME-safe Set

Inline New/Rename Me input is now IME-safe:

- Enter no longer triggers Set.
- Set is click-only to avoid accidental execution during Japanese kana-kanji conversion.
- Escape still closes the inline input panel.

## v0.9.245 Always-visible New/Rename Input

Me Dock now always shows the New/Rename input box.

- Removed the extra New/Rename Me button.
- The title automatically switches between **New Me** and **Rename Me** by cursor position.
- Set remains click-only for IME safety.
- Reset restores the context-derived name.

## v0.9.246 Input Border and Timestamp Refresh

Me Dock improvements:

- Input border remains visible while editing the document.
- Added **↻** timestamp refresh button for **New Me**.
- The refresh button is hidden in **Rename Me** mode.

## v0.9.247 Rename Timestamp Refresh

The **↻** button is now available in Rename Me mode too.

- New Me: refreshes the whole default membrane name.
- Rename Me: preserves the name body and replaces/appends the trailing timestamp.

## v0.9.248 Refresh Button Fix

Fixed the **↻** timestamp refresh button.

- Refresh now updates the input even while the input is focused.
- New Me refreshes the whole default membrane name.
- Rename Me preserves the body and refreshes/appends the trailing timestamp.

## v0.9.249 Timestamp Replace Fix

Fixed Rename Me timestamp refresh duplication.

- Existing trailing timestamp forms are removed before adding the new timestamp.
- Supports `_HHMMSS.MDD` and `_HHMMSS_MDD` style suffixes.

## v0.9.250 Tooltip Polish

- Updated ↻ button hover text to: `Time Stamp`

## v0.9.251 Rename Whole Membrane Line

Me Dock now treats the whole membrane line as a Rename target.

- Cursor on the left side of ▼/▲ → Rename Me
- Cursor inside membrane name → Rename Me
- Cursor outside membrane lines → New Me

## v0.9.252 Precise Membrane Line Rename

Fixed over-relaxed Rename detection.

- Cursor on a physical line containing a real ▼/▲ membrane marker → Rename Me
- Cursor on the left side of ▼/▲ on that same line → Rename Me
- Cursor on non-membrane lines → New Me

## v0.9.253 Me Dock Current Line Marker

When Me Dock is open, the target editor line is highlighted so the left-pane context remains visible while operating right-pane controls.

## v0.9.254 Visible Current Line Marker

Made the Me Dock target line marker visibly stronger.

- Gold whole-line background
- Gold line border
- Left-side `▶` marker
- Right overview-ruler mark

## v0.9.255 Line Button Marker Toggle

Me Dock layout now puts the membrane name first and line number second.

- `Line` button toggles the right-side `⇦` marker.
- Removed full-line gold highlight/border.
- Line number is displayed in a separate input field.
- Set/Reset returns focus to the target editor.

## v0.9.256 Right Marker and Line Jump

- Moved marker from left-side `➡` to right-side `⇦` to avoid shifting membrane lines.
- Enter in the Line box jumps to the specified line.
- Set also honors the Line box before running New/Rename.

## v0.9.257 Live Line Jump

- Line input now live-jumps when its value changes.
- Enter in Line jumps but keeps focus in Me Dock for continuous navigation.
- Only Set returns focus to the editor.
- Reset restores panel values without stealing focus.

## v0.9.258 Set Same-Line Stability

- Set no longer re-jumps when the Line box already points to the current line.
- Set returns focus to the intended target line after New/Rename.
- Live Line edits no longer warn while the input is temporarily empty.

## v0.9.259 Jump Select Full Name

- Start/end membrane jump no longer depends on double-click word selection.
- The membrane name is parsed from the whole line.
- Jump operations select the full membrane name, making copy easier.

## v0.9.260 Actual W-click Jump Fix

- Patched the actual W-click jump route: `tryActivateSelectedNameJump`.
- Jump now parses the whole membrane line instead of relying on selected word text.
- W-click on any part of a membrane line selects the full membrane name and jumps to the paired membrane.

## v0.9.261 Per-file Line History

- Added per-file Line history for Me Dock.
- Added `←` and `→` buttons beside Line.
- Line jumps and W-click membrane jumps are stored by document URI.
- Switching files preserves each file's navigation stack during the session.

## v0.9.262 Cmd+G Line History

- Added `Cmd+G` = Line History Forward (Mac)
- Added `Shift+Cmd+G` = Line History Back (Mac)
- Works directly from the editor pane using Me Dock history instead of default Go to Line.

## v0.9.263 Right Pane Cmd+G

- Added `Cmd+G` / `Shift+Cmd+G` inside Me Dock (right pane)
- Right pane now controls Line History directly without search panel conflicts
- Works while typing in Me Dock inputs

## v0.9.264 Right Pane Cmd+G Blur

- `Cmd+G` / `Shift+Cmd+G` inside Me Dock now exits input mode first
- Line input value updates correctly after history navigation
- Navigation takes priority over editing when the shortcut is pressed

## v0.9.265 Insert-style Line History

Changed Me Dock Line History from browser-style truncation to insertion-style history.

Example:

```text
A → B → C
Back to B
Jump to D
Result: A → B → D → C
```

Forward history is preserved instead of being destroyed.
