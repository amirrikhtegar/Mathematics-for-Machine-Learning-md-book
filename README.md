# Mathematics for Machine Learning — Interactive Book Reader
# کتاب تعاملی ریاضیات برای یادگیری ماشین

An mdBook-inspired interactive web reader for *Mathematics for Machine Learning* (Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong), featuring **English**, **Persian (RTL)**, and **Side-by-Side Bilingual** reading modes, KaTeX mathematical typesetting, five color themes, categorized bilingual search, notation lookup, bookmarks, progress tracking, collapsible exercise hints/solutions, and direct PDF page viewing.

نسخه وب تعاملی کتاب *ریاضیات برای یادگیری ماشین* با الهام از کتاب آنلاین Rust (`mdBook`)، شامل پشتیبانی کامل از **انگلیسی**، **فارسی (راست‌به‌چپ)** و **نمایش دوزبانه کنار هم**، رندر فرمول‌های ریاضی با KaTeX، پنج پوسته رنگی، جستجوی دوزبانه دسته‌بندی‌شده، کشوی مرجع نمادها، نشانک‌ها و تمرین‌ها با راهنما و راه‌حل تشریحی.

---

## Live Deployment on GitHub Pages / انتشار روی GitHub Pages

This repository includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`) and `VITE_BASE_PATH` / relative-base configuration so the site works cleanly on both user domains (`https://<username>.github.io/`) and project repositories (`https://<username>.github.io/<repo-name>/`).

### Steps to Publish / مراحل انتشار در گیت‌هاب:

1. Push this project to a GitHub repository (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "Publish Mathematics for Machine Learning interactive book"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub and go to **Settings → Pages** (در مخزن گیت‌هاب به بخش **Settings → Pages** بروید).
3. Under **Build and deployment → Source**, select **GitHub Actions** (گزینه **Source** را روی **GitHub Actions** قرار دهید).
4. Once the **Deploy to GitHub Pages** workflow finishes in the **Actions** tab, your live website URL will appear in **Settings → Pages**.

---

## Local Development / اجرای محلی

```bash
npm install
npm run dev
```

Type-check and build production static files (`dist/`):

```bash
npm run lint
npm run build
npm run preview
```
