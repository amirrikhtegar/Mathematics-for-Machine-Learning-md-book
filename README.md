# Mathematics for Machine Learning — Interactive Book Reader
# کتاب تعاملی ریاضیات برای یادگیری ماشین

An mdBook-inspired interactive web reader for *Mathematics for Machine Learning* (Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong), featuring **English (`EN`)**, **Persian RTL (`IR`)**, and **Side-by-Side Bilingual (`Both`)** reading modes, offline-bundled KaTeX typesetting and fonts, five color themes, categorized bilingual search, notation lookup, bookmarks, progress tracking, collapsible exercise hints/solutions, and local PDF page viewing.

نسخه وب تعاملی کتاب *ریاضیات برای یادگیری ماشین* با الهام از کتاب آنلاین Rust (`mdBook`)، شامل پشتیبانی کامل آفلاین و لوکال بدون نیاز به اینترنت، سه حالت مطالعه **انگلیسی (`EN`)**، **فارسی راست‌به‌چپ (`IR`)** و **دوزبانه کنار هم**، رندر فرمول‌های ریاضی با KaTeX، پنج پوسته رنگی، جستجوی دوزبانه، کشوی مرجع نمادها، نشانک‌ها و تمرین‌ها با راهنما و راه‌حل تشریحی.

---

## Local & Offline Usage / اجرای لوکال و آفلاین (بدون نیاز به اینترنت)

All fonts (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`, `Vazirmatn`), KaTeX stylesheets, textbook chapters, search index, and the companion PDF are bundled directly inside the project.

### 1. Build & Launch Offline Local Server / ساخت و اجرای سرور لوکال:
```bash
npm install
npm run local
```
Then open `http://localhost:4173` in your browser. If `dist/` is already built, you can run directly without rebuilding:
```bash
npm run serve
```

### 2. Development Mode / حالت توسعه:
```bash
npm run dev
```
Runs at `http://localhost:3000`.

---

## Deploy to GitHub Pages / انتشار روی GitHub Pages

This repository includes an automated GitHub Actions workflow (`.github/workflows/static.yml`) and dynamic `VITE_BASE_PATH` / relative-base configuration so the site works cleanly on both user domains (`https://<username>.github.io/`) and project repositories (`https://<username>.github.io/<repo-name>/`).

1. Push this project to a GitHub repository (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "Publish Mathematics for Machine Learning interactive book"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy to GitHub Pages** workflow in **Actions** to finish—your live site URL will appear at the top of **Settings → Pages**.
