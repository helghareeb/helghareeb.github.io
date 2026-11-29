# Alukah sync — 2026-11-29

Owner request: update the personal website with the newly published Alukah books and articles, in Arabic and English. The author page https://www.alukah.net/authors/view/home/16869/ listed three items newer than the 2026-11-18 batch (newest on the site was 186103).

## Content added
- Mizan 10 — «سلسلة الميزان كيف نزن الشبهات (10) الحج والطواف وشبهة الأصل الوثني» (alukah 186162, 2026-11-21): Arabic source text with 5 footnotes; complete English translation (33/33 blocks, 5/5 notes). Series order 10, so it appears on both series pages.
- «الكلمة الطيبة وثمرات التوحيد (خطبة)» (alukah 186273, 2026-11-25): Arabic source text with 18 footnotes; complete English translation (104/104 blocks, 18/18 notes, 29/29 Qur'an citations).
- Book «الصحيح يصحح الصحيح: قاعدة في نقد ألفاظ صحيح البخاري بثمانية أمثلة من التوضيح للأوهام الواقعة في الصحيح» (alukah library 186322, 2026-11-28; 84 pp.), Arabic and English entries with the Alukah description, method and contents. The PDF is shown in a `.book-embed` frame directly from Alukah (`https://www.alukah.net/books/files/book_18010/bookfile/rightandright.pdf`, SHA-256 9da6fca5…0c84), with download and Alukah links. It is not stored in this repository (owner, 2026-11-29: save GitHub space); the first push of this batch had committed a copy, which the follow-up commit removed. Both entries link to the al-Tawdih critical edition page and its introduction article.

## How the text was taken
- Pages fetched from alukah.net on 2026-11-29; dates are the pages' `datePublished` values.
- Arabic bodies are the Alukah text as published: only heading markup (`##`) and footnote markup (`[^n]`) were added. Spacing artifacts between inline spans (`( (`) were removed; no words were changed. Qur'an quotations keep the source wording (no QPC overlay, as in the 2026-11-18 batch).
- The Arabic sermon text has a slip on Alukah itself, «وقد روينا عن صلى الله عليه وسلم» (missing «النبي»). At the owner's request (2026-11-29) the site text reads «عن النبي صلى الله عليه وسلم»; this is the one place where the site differs from the Alukah text.
- The Drive folder used for the Fa'lam volumes belongs to another account and is read-only from here; the Alukah PDF URL serves `application/pdf` with no frame restrictions, so the page embeds it from Alukah.

## Site changes
- Arabic books page: new group «الحديث وعلومه» (`#hadith`) after Qur'an studies; page lead mentions hadith. English books page lead mentions hadith; the English entry sits under Islamic Studies.

## Checks
- `npm run check`: 0 errors, 0 warnings, 5 hints (all in files this batch did not touch). `npm run build`: passed.
- Generated pages: all six routes exist; footnote references and notes 5/5 and 18/18 in both languages; `hreflang` pairs point to each other; Mizan 10 is listed on the Arabic and English series pages; the six routes are in `sitemap.xml`; the new books group shows «الحديث وعلومه (1)».
- Browser: Arabic article at 390 px and book page at 1263 px render correctly; the PDF frame shows all 84 pages with its outline in Firefox, loaded cross-origin from the Alukah URL. Headless Chromium has no PDF viewer, so it shows an empty frame; the page carries an "open in a new window" link for phones.
- English translations were made by the assistant and checked block by block against the Arabic by a second, independent assistant pass. It found no omissions, additions or meaning errors and confirmed every Qur'an reference, hadith number, book/chapter name and narrator. Its minor wording points were applied: *marfu‘* in Mizan 10 note 4, "jabbing at" for يطعنها, "tracing it back" for ردّها, al-Tirmidhi named as the grader in the sermon's note 3, "grant him a good life" (16:97), "his deeds are raised up", and *ittihad al-makhraj* on the book page. No human review is claimed.
