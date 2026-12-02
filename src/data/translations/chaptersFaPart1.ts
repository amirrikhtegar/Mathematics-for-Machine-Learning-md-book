import { ChapterTranslation } from '../../types/book';
import { ACRONYMS_DATA, SYMBOLS_DATA } from '../symbols';
import { ACRONYMS_FA, SYMBOLS_FA } from './symbolsFa';

export const CHAPTERS_FA_PART1: Record<string, ChapterTranslation> = {
  foreword: {
    partLabel: 'بخش آغازین (Front Matter)',
    title: 'پیشگفتار و راهنمای کتاب (Foreword)',
    subtitle: 'مارک پیتر دایزنروت، آ. آلدو فیصل و چنگ سون اونگ',
    summary:
      'چرا کتابی دیگر درباره یادگیری ماشین؟ مروری بر ساختار دو بخشی کتاب، مخاطبان هدف و شیوه مطالعه بخش‌های اول و دوم.',
    sections: {
      'sec-foreword-why': { title: 'چرا کتابی دیگر درباره یادگیری ماشین؟' },
      'sec-foreword-audience': { title: 'مخاطبان هدف کتاب چه کسانی هستند؟' },
      'sec-foreword-structure': { title: 'ساختار و سازمان‌دهی کتاب' },
    },
    blocks: {
      'fw-p1': {
        text: 'یادگیری ماشین (Machine Learning) تازه‌ترین حلقه در زنجیره طولانی تلاش‌های بشر برای تقطیر دانش و استدلال انسانی در قالبی مناسب جهت ساخت ماشین‌ها و مهندسی سامانه‌های خودکار است. با فراگیر شدن یادگیری ماشین و ساده‌تر شدن بسته‌های نرم‌افزاری، درک سازوکار ریاضی زیربنایی آن—به‌جای برخورد صرفاً جعبه‌سیاه (Black Box) با الگوریتم‌ها—اهمیتی روزافزون پیدا کرده است.',
      },
      'fw-p2': {
        text: 'این کتاب شکاف میان آموزش‌های سطح بالای کاربردی یادگیری ماشین و کتب درسی پیشرفته ریاضیات را پر می‌کند. تمرکز ما بر **ارکان بنیادین ریاضی** یادگیری ماشین—جبر خطی (Linear Algebra)، هندسه تحلیلی (Analytic Geometry)، تجزیه ماتریس‌ها (Matrix Decompositions)، حساب برداری (Vector Calculus)، احتمال (Probability) و بهینه‌سازی (Optimization)—است و سپس نشان می‌دهیم که همین ابزارها چگونه **چهار مسئله محوری یادگیری ماشین** را حل می‌کنند: رگرسیون خطی (Linear Regression)، کاهش بُعد (Dimensionality Reduction / PCA)، تخمین چگالی (Density Estimation / GMM) و دسته‌بندی (Classification / SVM).',
      },
      'fw-remark-edition': {
        title: 'نسخه کتاب و فایل PDF همراه',
        paragraphs: [
          'منتشرشده توسط انتشارات دانشگاه کمبریج (Cambridge University Press، ۲۰۲۰)؛ پیش‌نویس ویرایش‌شده مورخ ۱۵ ژانویه ۲۰۲۴. هر فصل در این کتاب‌خوان شامل پیوند مستقیم به شماره صفحه دقیق PDF اصلی است تا در هر لحظه بتوانید صفحه‌آرایی و تمرین‌های نسخه چاپی را مشاهده کنید.',
        ],
      },
      'fw-aud-intro': {
        text: 'با بهره‌گیری از یک تشبیه موسیقایی، دست‌کم سه گروه از خوانندگان از مبانی ریاضی در یادگیری ماشین بهره می‌برند:',
      },
      'fw-aud-list': {
        items: [
          '**شنونده تیزبین (The Astute Listener)**: متخصصانی که از کتابخانه‌های آماده یادگیری ماشین استفاده می‌کنند و می‌خواهند دلیل موفقیت روش‌ها، خطاهای عددی و مفروضات مدل را به شکل نقادانه درک کنند.',
          '**هنرمند باتجربه (The Experienced Artist)**: مهندسان و پژوهشگرانی که الگوریتم‌ها را با حوزه‌های جدید تطبیق می‌دهند و برای تغییر امن تابع هدف (Objective Function) به تسلط بر گرادیان‌ها، تجزیه ماتریس و استنتاج احتمالاتی نیاز دارند.',
          '**آهنگ‌ساز نوآور (The Fledgling Composer)**: دانشجویان و دانشمندانی که قصد ابداع روش‌های نوین یادگیری ماشین و اثبات کران‌ها و برآوردگرهای دقیق از اصول اولیه (First Principles) را دارند.',
        ],
      },
      'fw-org-1': {
        text: 'این کتاب به دو بخشِ به‌هم‌پیوسته تقسیم شده است. **بخش اول (فصل‌های ۱ تا ۷)** مفاهیم ریاضی را بدون حاشیه‌روی در جزئیات کاربردی معرفی کرده و شهود هندسی و نمادگذاری را گام‌به‌گام می‌سازد. **بخش دوم (فصل‌های ۸ تا ۱۲)** دقیقاً همان مفاهیم ریاضی را مستقیماً در حل مسائل یادگیری ماشین به کار می‌گیرد.',
      },
      'fw-org-table': {
        caption: 'نگاشت پایه‌های ریاضی بخش اول به مسائل یادگیری ماشین بخش دوم',
        headers: ['مسئله یادگیری ماشین', 'فصل', 'مبانی ریاضی اصلی'],
        rows: [
          ['رگرسیون خطی (Linear Regression)', 'فصل ۹', 'جبر خطی (فصل ۲)، تصویر متعامد (فصل ۳)، حساب دیفرانسیل (فصل ۵)، درست‌نمایی گاؤسی (فصل ۶)'],
          ['کاهش بُعد (PCA)', 'فصل ۱۰', 'مقادیر ویژه و SVD (فصل ۴)، تصویربرداری (فصل ۳)، ضرایب لاگرانژ (فصل ۷)'],
          ['تخمین چگالی (GMM)', 'فصل ۱۱', 'احتمال و بیز (فصل ۶)، نامساوی جنسن و بهینه‌سازی (فصل ۷)'],
          ['دسته‌بندی (SVM)', 'فصل ۱۲', 'هندسه تحلیلی و ابرصفحه‌ها (فصل ۳)، دوگانگی محدب و KKT (فصل ۷)'],
        ],
      },
    },
  },

  'notation-symbols': {
    partLabel: 'بخش آغازین (Front Matter)',
    title: 'نمادگذاری، علائم و سرواژه‌ها (Notation & Symbols)',
    subtitle: 'قراردادهای استاندارد ریاضی به‌کاررفته در سراسر کتاب',
    summary:
      'مرجع کامل نمادهای نرده‌ای، برداری، ماتریسی، حساب دیفرانسیل، احتمال و یادگیری ماشین به همراه سرواژه‌های پرکاربرد.',
    sections: {
      'sec-notation-conventions': { title: 'قراردادهای نگارشی (Typographic Conventions)' },
      'sec-notation-symbols-table': { title: 'جدول نمادها (Table of Symbols)' },
      'sec-notation-acronyms-table': { title: 'اختصارات و سرواژه‌ها (Abbreviations & Acronyms)' },
    },
    blocks: {
      'not-p1': {
        text: 'در سراسر کتاب *ریاضیات برای یادگیری ماشین*، کمیت‌های نرده‌ای با حروف کوچک مورب ($a, b, \\lambda$)، بردارهای ستونی (Column Vectors) با حروف کوچک ضخیم ($\\mathbf{x}, \\mathbf{y}$) و ماتریس‌ها با حروف بزرگ ضخیم ($\\mathbf{A}, \\mathbf{B}$) نمایش داده می‌شوند. در حساب برداری از **قرارداد صورت کسر (Numerator Layout)** استفاده می‌شود؛ بنابراین مشتق یک تابع نرده‌ای $f: \\mathbb{R}^D \\to \\mathbb{R}$ نسبت به بردار ستونی $\\mathbf{x} \\in \\mathbb{R}^D$ یک بردار سطری $\\frac{\\mathrm{d}f}{\\mathrm{d}\\mathbf{x}} \\in \\mathbb{R}^{1 \\times D}$ است که با ضرب ماتریسی قاعده زنجیره‌ای سازگار است.',
      },
      'not-sym-table': {
        caption: 'نمادگذاری محوری ریاضی (با زدن کلید N در هر صفحه به کشوی نمادها دسترسی دارید)',
        headers: ['نماد', 'نام', 'معنی و توضیح'],
        rows: SYMBOLS_DATA.slice(0, 18).map((s) => {
          const fa = SYMBOLS_FA[s.id];
          return [
            `$${s.latex}$`,
            fa?.name ?? s.name,
            `${fa?.meaning ?? s.meaning} ([${fa?.chapterLabel ?? s.chapterLabel}](#${s.chapterId}/${s.sectionId}))`,
          ];
        }),
      },
      'not-acr-table': {
        caption: 'سرواژه‌های استاندارد در ریاضیات و یادگیری ماشین',
        headers: ['سرواژه', 'معنی کامل', 'فصل اصلی'],
        rows: ACRONYMS_DATA.map((a) => {
          const fa = ACRONYMS_FA[a.id];
          return [
            `**${a.acronym}**`,
            fa?.meaning ?? a.meaning,
            a.chapterId && (fa?.chapterLabel ?? a.chapterLabel)
              ? `[${fa?.chapterLabel ?? a.chapterLabel}](#${a.chapterId})`
              : 'عمومی',
          ];
        }),
      },
    },
  },

  'ch-1-introduction': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'مقدمه و انگیزش (Introduction and Motivation)',
    subtitle: 'یافتن واژگان دقیق برای شهود و ساخت ابزارهای ریاضی یادگیری ماشین',
    summary:
      'تبیین چرایی نیاز یادگیری ماشین به انتزاع‌های دقیق ریاضی—نمایش داده‌ها به عنوان بردار، یادگیری به عنوان کشف الگوها و چهار رکن اصلی یادگیری ماشین.',
    sections: {
      'sec-1-1': { title: 'یافتن واژگان برای شهود (Finding Words for Intuition)' },
      'sec-1-2': { title: 'دو روش برای خواندن این کتاب' },
      'sec-1-3': { title: 'تمرین‌ها و مرور مفاهیم' },
    },
    blocks: {
      'ch1-p1': {
        text: 'یادگیری ماشین (Machine Learning) اساساً به طراحی الگوریتم‌هایی می‌پردازد که به صورت خودکار ساختار معنادار را از دل داده‌ها استخراج می‌کنند. در نگاه نخست، واژگانی مانند *داده (Data)*، *مدل (Model)* و *یادگیری (Learning)* شهودی به نظر می‌رسند: داده شامل مشاهدات اندازه‌گیری‌شده است، مدل روابط میان این مشاهدات را ثبت می‌کند و یادگیری پارامترهای مدل را با مشاهدات هماهنگ می‌سازد.',
      },
      'ch1-p2': {
        text: 'برای تبدیل شهود به نرم‌افزار مطمئن، به زبان دقیق ریاضی نیاز داریم. نمایش هر شیء به صورت نقطه‌ای مانند $\\mathbf{x} \\in \\mathbb{R}^D$ باعث می‌شود مفهوم شباهت (Similarity) به هندسه، عدم قطعیت (Uncertainty) به توزیع احتمال و تنظیم پارامترها به بهینه‌سازی پیوسته (Continuous Optimization) تبدیل شود.',
      },
      'ch1-ways': {
        text: 'می‌توانید این کتاب را **از پایین به بالا (Bottom-Up)** یعنی از مبانی ریاضی (فصل‌های ۲ تا ۷) به سوی کاربردهای یادگیری ماشین (فصل‌های ۸ تا ۱۲) بخوانید، یا **از بالا به پایین (Top-Down)** با یک روش یادگیری ماشین در بخش دوم آغاز کرده و هر جا به مفهومی ناآشنا مانند مقادیر ویژه (Eigenvalues)، ژاکوبین (Jacobian) یا دوگانگی لاگرانژ برخوردید به بخش اول مراجعه کنید.',
      },
      'ch1-remark': {
        title: 'چهار رکن ریاضی یادگیری ماشین',
        paragraphs: [
          'تقریباً هر روش کلاسیک و مدرن در یادگیری ماشین به چهار مسئله بنیادین تجزیه می‌شود: **رگرسیون (Regression)** برای پیش‌بینی مقادیر پیوسته، **کاهش بُعد (Dimensionality Reduction)** برای یافتن نمایش فشرده داده‌ها، **تخمین چگالی (Density Estimation)** برای مدل‌سازی توزیع داده‌ها و **دسته‌بندی (Classification)** برای تفکیک رده‌های گسسته.',
        ],
      },
      'ch1-ex-1': {
        title: 'نمایش اشیاء ساختاریافته به صورت بردار',
        prompt: [
          'فرض کنید هر قطعه تصویر سطح خاکستری (Grayscale Image Patch) دارای وضوح $28 \\times 28$ پیکسل با شدت روشنایی در بازه $[0, 1]$ است. توضیح دهید چگونه می‌توان مجموعه‌داده‌ای شامل $N = 1000$ تصویر را با نمادگذاری استاندارد برداری و ماتریسی اقلیدسی این کتاب نمایش داد.',
        ],
        hint: [
          'ابتدا شبکه دو‌بعدی پیکسل‌های هر تصویر را به یک بردار ستونی $\\mathbf{x}_n \\in \\mathbb{R}^D$ مسطح (Flatten) کنید و سپس $N$ بردار را در یک ماتریس طرح (Design Matrix) کنار هم بچینید.',
        ],
        solution: [
          'هر تصویر دارای $D = 28 \\times 28 = 784$ مقدار شدت پیکسل است؛ بنابراین هر تصویر به صورت یک بردار ستونی $\\mathbf{x}_n \\in \\mathbb{R}^{784}$ نمایش داده می‌شود. قرار دادن $N = 1000$ تصویر به عنوان سطرهای یک ماتریس، ماتریس داده $\\mathbf{X} \\in \\mathbb{R}^{1000 \\times 784}$ (یا $\\mathbb{R}^{784 \\times 1000}$ در حالت ستونی) را تشکیل می‌دهد.',
        ],
      },
    },
  },

  'ch-2-linear-algebra': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'جبر خطی (Linear Algebra)',
    subtitle: 'دستگاه معادلات خطی، ماتریس‌ها، فضاهای برداری و نگاشت‌های خطی',
    summary:
      'ستون فقرات جبری یادگیری ماشین: حل دستگاه‌های خطی با حذف گاؤسی، وارون ماتریس، فضاهای برداری، پایه و رتبه، نگاشت‌های خطی و فضاهای آفین.',
    sections: {
      'sec-2-1': { title: 'دستگاه معادلات خطی (Systems of Linear Equations)' },
      'sec-2-2': { title: 'ماتریس‌ها (Matrices)' },
      'sec-2-3': { title: 'حل دستگاه معادلات خطی' },
      'sec-2-4': { title: 'فضاهای برداری (Vector Spaces)' },
      'sec-2-5': { title: 'استقلال خطی (Linear Independence)' },
      'sec-2-6': { title: 'پایه و رتبه (Basis and Rank)' },
      'sec-2-7': { title: 'نگاشت‌های خطی (Linear Mappings)' },
      'sec-2-8': { title: 'فضاهای آفین (Affine Spaces) و تمرین‌ها' },
    },
    blocks: {
      'ch2-p1': {
        text: 'دستگاه معادلات خطی (Systems of Linear Equations) نقشی محوری در جبر خطی دارد و پایه رگرسیون، بازسازی سیگنال و تحلیل مدارهاست. با داشتن ضرایب حقیقی $a_{ij}$ و مقادیر هدف $b_i$، به دنبال مجهولات $x_1, \\dots, x_n \\in \\mathbb{R}$ هستیم که همزمان در $m$ معادله زیر صدق کنند:',
      },
      'ch2-p2': {
        text: 'یک دستگاه خطی می‌تواند **هیچ جوابی نداشته باشد**، **دقیقاً یک جواب یکتا** داشته باشد، یا **بی‌نهایت جواب** بپذیرد. از نظر هندسی در $\\mathbb{R}^2$ یا $\\mathbb{R}^3$، هر معادله یک خط یا صفحه تعریف می‌کند و مجموعه جواب برابر اشتراک تمام آن ابرصفحه‌ها (Hyperplanes) است.',
      },
      'ch2-def-matrix': {
        title: 'ماتریس و ضرب ماتریسی (Matrix & Matrix Multiplication)',
        paragraphs: [
          'برای $m, n \\in \\mathbb{N}$، یک $(m, n)$-ماتریس حقیقی $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ آرایه‌ای با $m$ سطر و $n$ ستون است. برای دو ماتریس $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ و $\\mathbf{B} \\in \\mathbb{R}^{n \\times k}$، حاصل‌ضرب $\\mathbf{C} = \\mathbf{A}\\mathbf{B} \\in \\mathbb{R}^{m \\times k}$ دارای درایه‌های زیر است:',
        ],
      },
      'ch2-def-inverse': {
        title: 'وارون و ترانهاده (Inverse and Transpose)',
        paragraphs: [
          'ماتریس مربعی $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ **وارون‌پذیر (Invertible / Nonsingular)** است اگر ماتریس $\\mathbf{B} \\in \\mathbb{R}^{n \\times n}$ وجود داشته باشد به‌طوری‌که $\\mathbf{A}\\mathbf{B} = \\mathbf{I}_n = \\mathbf{B}\\mathbf{A}$ که با $\\mathbf{B} = \\mathbf{A}^{-1}$ نمایش داده می‌شود. **ترانهاده (Transpose)** $\\mathbf{A}^\\top \\in \\mathbb{R}^{n \\times m}$ در $(\\mathbf{A}^\\top)_{ij} = A_{ji}$ صدق می‌کند. اگر $\\mathbf{A} = \\mathbf{A}^\\top$ باشد، ماتریس **متقارن (Symmetric)** نامیده می‌شود.',
        ],
      },
      'ch2-p3': {
        text: 'با نوشتن فشرده دستگاه خطی به صورت $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$، جواب عمومی از جمع یک **جواب خصوصی (Particular Solution)** $\\mathbf{x}_p$ (در رابطه $\\mathbf{A}\\mathbf{x}_p = \\mathbf{b}$) با تمام **جواب‌های همگن (Homogeneous Solutions)** $\\mathbf{x}_h$ (در رابطه $\\mathbf{A}\\mathbf{x}_h = \\mathbf{0}$) به دست می‌آید.',
      },
      'ch2-remark-minus1': {
        title: 'حذف گاؤسی (Gaussian Elimination)، فرم پلکانی RREF و ترفند منفی-۱',
        paragraphs: [
          'عملیات سطری مقدماتی (جابه‌جایی دو سطر، ضرب سطر در اسکالر ناصفر و جمع مضربی از یک سطر با سطر دیگر) مجموعه جواب را تغییر نداده و ماتریس افزوده $[\\mathbf{A} \\mid \\mathbf{b}]$ را به **شکل سطری پلکانی کاهش‌یافته (RREF)** می‌رساند. برای خواندن سریع پایه هسته $\\ker(\\mathbf{A})$ از یک ماتریس $m \\times n$ در فرم RREF، **ترفند منفی-۱ (Minus-1 Trick)** سطرهایی شامل $-1$ روی درایه‌های قطری فاقد لولا (Pivot) درج می‌کند تا ستون‌های غیرلولایی مستقیماً پایه فضای پوچ را به دست دهند.',
        ],
      },
      'ch2-def-vs': {
        title: 'فضای برداری حقیقی (Real Vector Space)',
        paragraphs: [
          'فضای برداری حقیقی $V = (\\mathcal{V}, +, \\cdot)$ مجموعه‌ای است مجهز به عملگر جمع برداری $+: \\mathcal{V} \\times \\mathcal{V} \\to \\mathcal{V}$ و ضرب اسکالر $\\cdot: \\mathbb{R} \\times \\mathcal{V} \\to \\mathcal{V}$ به‌طوری‌که $(\\mathcal{V}, +)$ یک گروه آبلی (Abelian Group) باشد، ضرب اسکالر نسبت به جمع برداری و اسکالر پخش‌پذیر باشد، $\\lambda(\\psi \\mathbf{x}) = (\\lambda\\psi)\\mathbf{x}$ و $1 \\cdot \\mathbf{x} = \\mathbf{x}$ برقرار باشد.',
        ],
      },
      'ch2-def-subspace': {
        title: 'زیرفضای برداری (Vector Subspace)',
        paragraphs: [
          'زیرمجموعه ناتهی $U \\subseteq V$ یک **زیرفضای برداری** است اگر شامل بردار صفر $\\mathbf{0}$ بوده و نسبت به جمع ($\\mathbf{x}, \\mathbf{y} \\in U \\implies \\mathbf{x} + \\mathbf{y} \\in U$) و ضرب اسکالر ($\\lambda \\in \\mathbb{R}, \\mathbf{x} \\in U \\implies \\lambda \\mathbf{x} \\in U$) بسته باشد.',
        ],
      },
      'ch2-def-linind': {
        title: 'استقلال خطی (Linear Independence)',
        paragraphs: [
          'بردارهای $\\mathbf{x}_1, \\dots, \\mathbf{x}_k \\in V$ **مستقل خطی (Linearly Independent)** هستند اگر تنها جواب معادله همگن زیر، جواب بدیهی $\\lambda_1 = \\dots = \\lambda_k = 0$ باشد:',
        ],
      },
      'ch2-fig-subspace': {
        caption: 'دو بردار مستقل خطی $\\mathbf{b}_1, \\mathbf{b}_2$ کل صفحه $\\mathbb{R}^2$ را می‌پوشانند (Span)، در حالی که بردارهای هم‌راستا تنها یک خط یک‌بعدی می‌سازند.',
      },
      'ch2-def-basis': {
        title: 'مجموعه مولد، گستره و پایه (Generating Set, Span, and Basis)',
        paragraphs: [
          'مجموعه $\\mathcal{A} = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_k\\}$ یک **مجموعه مولد (Generating Set)** برای $V$ است اگر هر $\\mathbf{v} \\in V$ به صورت ترکیب خطی از $\\mathcal{A}$ قابل نوشتن باشد؛ مجموعه تمام این ترکیب‌ها **گستره خطی (Span)** نامیده می‌شود. **پایه (Basis)** $B$ کوچک‌ترین مجموعه مولد (و معادلاً بزرگ‌ترین زیرمجموعه مستقل خطی) در $V$ است. تمام پایه‌های یک فضای برداری متناهی‌بعد تعداد اعضای یکسانی دارند که **بُعد (Dimension)** $\\dim(V)$ نام دارد.',
        ],
      },
      'ch2-p-rank': {
        text: 'برای هر ماتریس $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$، بُعد فضای ستونی برابر با بُعد فضای سطری است و به عنوان **رتبه (Rank)** $\\operatorname{rk}(\\mathbf{A}) \\le \\min(m, n)$ تعریف می‌شود.',
      },
      'ch2-def-linmap': {
        title: 'نگاشت خطی (Linear Mapping)',
        paragraphs: [
          'نگاشت $\\Phi: V \\to W$ **خطی** است اگر برای تمام $\\mathbf{x}, \\mathbf{y} \\in V$ و $\\lambda, \\psi \\in \\mathbb{R}$ داشته باشیم:',
        ],
      },
      'ch2-thm-ranknullity': {
        title: 'قضیه رتبه-پوچی (Rank-Nullity Theorem)',
        paragraphs: [
          'برای یک نگاشت خطی $\\Phi: V \\to W$ میان فضاهای برداری متناهی‌بعد، بُعد هسته (Kernel) $\\ker(\\Phi) = \\Phi^{-1}(\\mathbf{0})$ و بُعد تصویر (Image) $\\operatorname{Im}(\\Phi) = \\Phi(V)$ در رابطه زیر صدق می‌کنند:',
        ],
      },
      'ch2-p-basischange': {
        text: 'با انتخاب پایه‌های $B$ برای $V$ و $C$ برای $W$، هر نگاشت خطی $\\Phi$ به صورت یکتا با یک ماتریس تبدیل $\\mathbf{A}_\\Phi$ نمایش داده می‌شود. تحت تغییر پایه به $\\tilde{B}$ و $\\tilde{C}$ از طریق ماتریس‌های تغییر پایه وارون‌پذیر $\\mathbf{S}$ و $\\mathbf{T}$، ماتریس تبدیل به صورت $\\tilde{\\mathbf{A}}_\\Phi = \\mathbf{T}^{-1} \\mathbf{A}_\\Phi \\mathbf{S}$ دگرگون می‌شود.',
      },
      'ch2-def-affine': {
        title: 'زیرفضای آفین (Affine Subspace)',
        paragraphs: [
          'فرض کنید $V$ یک فضای برداری، $\\mathbf{x}_0 \\in V$ یک نقطه اتکا (Support Point) و $U \\subseteq V$ یک زیرفضای برداری (فضای جهت) باشد. آن‌گاه $L = \\mathbf{x}_0 + U = \\{\\mathbf{x}_0 + \\mathbf{u} : \\mathbf{u} \\in U\\}$ یک **زیرفضای آفین (Affine Subspace)** است. برخلاف زیرفضای برداری، زیرفضای آفین لزوماً از مبدأ مختصات عبور نمی‌کند.',
        ],
      },
      'ch2-ex-1': {
        title: 'حل دستگاه خطی و یافتن پایه هسته (Kernel Basis)',
        prompt: [
          'مجموعه تمام جواب‌های دستگاه خطی $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ را برای ماتریس و بردار زیر بیابید:',
        ],
        hint: [
          'روش حذف گاؤسی را روی ماتریس افزوده $[\\mathbf{A} \\mid \\mathbf{b}]$ انجام دهید تا به شکل سطری پلکانی کاهش‌یافته (RREF) برسید، سپس یک جواب خصوصی را از جهت‌های فضای پوچ جدا کنید.',
        ],
        solution: [
          'با کم کردن $2$ برابر سطر ۱ از سطر ۲ به سطر $[0, 1, 1, -2 \\mid -1]$ می‌رسیم که با سطر ۳ یکسان است. پس از حذف سطر ۳، فرم RREF دارای ستون‌های لولایی $1$ و $2$ و متغیرهای آزاد $x_3, x_4$ است. با قرار دادن $x_3 = x_4 = 0$ جواب خصوصی $\\mathbf{x}_p = [3, -1, 0, 0]^\\top$ به دست می‌آید.',
        ],
      },
    },
  },

  'ch-3-analytic-geometry': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'هندسه تحلیلی (Analytic Geometry)',
    subtitle: 'نُرم‌ها، ضرب داخلی، طول، زاویه، پایه‌های یکه‌متعامد و تصویر متعامد',
    summary:
      'افزودن ساختار هندسی به فضاهای برداری انتزاعی برای اندازه‌گیری طول، فاصله، زاویه، تعامد، تصویر روی زیرفضاها و چرخش‌ها.',
    sections: {
      'sec-3-1': { title: 'نُرم‌ها (Norms)' },
      'sec-3-2': { title: 'ضرب داخلی (Inner Products)' },
      'sec-3-3': { title: 'طول‌ها و فاصله‌ها (Lengths and Distances)' },
      'sec-3-4': { title: 'زاویه‌ها و تعامد (Angles and Orthogonality)' },
      'sec-3-5': { title: 'پایه یکه‌متعامد (Orthonormal Basis)' },
      'sec-3-6': { title: 'متمم متعامد (Orthogonal Complement)' },
      'sec-3-7': { title: 'ضرب داخلی توابع (Inner Product of Functions)' },
      'sec-3-8': { title: 'تصویرهای متعامد (Orthogonal Projections)' },
      'sec-3-9': { title: 'چرخش‌ها (Rotations) و تمرین‌ها' },
    },
    blocks: {
      'ch3-def-norm': {
        title: 'نُرم برداری (Vector Norm)',
        paragraphs: [
          'یک **نُرم (Norm)** روی فضای برداری $V$ تابعی مانند $\\|\\cdot\\|: V \\to \\mathbb{R}$ است که برای همه $\\lambda \\in \\mathbb{R}$ و $\\mathbf{x}, \\mathbf{y} \\in V$ در اصول همگنی مطلق، نامساوی مثلثی و مثبت بودن اکید صدق کند:',
        ],
      },
      'ch3-p-norms': {
        text: 'نمونه‌های رایج در $\\mathbb{R}^n$ شامل **نُرم منهتن ($\\ell_1$)** با تعریف $\\|\\mathbf{x}\\|_1 = \\sum_{i=1}^n |x_i|$ و **نُرم اقلیدسی ($\\ell_2$)** با تعریف $\\|\\mathbf{x}\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2} = \\sqrt{\\mathbf{x}^\\top \\mathbf{x}}$ است.',
      },
      'ch3-def-inner': {
        title: 'ضرب داخلی و ماتریس‌های متقارن معین مثبت (SPD)',
        paragraphs: [
          'یک **ضرب داخلی (Inner Product)** $\\langle \\cdot, \\cdot \\rangle: V \\times V \\to \\mathbb{R}$ نگاشتی دوخطی، متقارن و معین مثبت است. در فضای $\\mathbb{R}^n$ هر ضرب داخلی را می‌توان به صورت $\\langle \\mathbf{x}, \\mathbf{y} \\rangle = \\mathbf{x}^\\top \\mathbf{A} \\mathbf{y}$ با یک ماتریس یکتای **متقارن معین مثبت (Symmetric Positive Definite / SPD)** $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ (که برای هر $\\mathbf{x} \\neq \\mathbf{0}$ داریم $\\mathbf{x}^\\top \\mathbf{A} \\mathbf{x} > 0$) نمایش داد.',
        ],
      },
      'ch3-p-dist': {
        text: 'هر ضرب داخلی یک نُرم را از طریق $\\|\\mathbf{x}\\| := \\sqrt{\\langle \\mathbf{x}, \\mathbf{x} \\rangle}$ و یک فاصله متریک $d(\\mathbf{x}, \\mathbf{y}) := \\|\\mathbf{x} - \\mathbf{y}\\|$ القا می‌کند. بر اساس **نامساوی کوشی-شوارتز (Cauchy-Schwarz Inequality)** همواره داریم $|\\langle \\mathbf{x}, \\mathbf{y} \\rangle| \\le \\|\\mathbf{x}\\| \\|\\mathbf{y}\\|$.',
      },
      'ch3-def-orthmat': {
        title: 'ماتریس متعامد (Orthogonal Matrix)',
        paragraphs: [
          'ماتریس مربعی $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ **متعامد (Orthogonal)** است اگر ستون‌های آن دو‌به‌دو یکه‌متعامد باشند، یعنی $\\mathbf{A}^\\top \\mathbf{A} = \\mathbf{I}_n = \\mathbf{A}\\mathbf{A}^\\top$ یا به طور معادل $\\mathbf{A}^{-1} = \\mathbf{A}^\\top$. تبدیل‌های متعامد طول‌ها و زوایا را حفظ می‌کنند.',
        ],
      },
      'ch3-p-onb': {
        text: 'پایه $\\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$ در یک فضای ضرب داخلی $n$-بعدی یک **پایه یکه‌متعامد (Orthonormal Basis / ONB)** است اگر $\\langle \\mathbf{b}_i, \\mathbf{b}_j \\rangle = \\delta_{ij}$ ($1$ وقتی $i=j$ و $0$ در غیر این صورت). هر مجموعه بردار مستقل خطی را می‌توان با **الگوریتم گرام-اشمیت (Gram-Schmidt Orthogonalization)** به یک ONB تبدیل کرد.',
      },
      'ch3-p-comp': {
        text: 'برای زیرفضای $U \\subseteq V$، **متمم متعامد (Orthogonal Complement)** $U^\\perp = \\{\\mathbf{v} \\in V : \\langle \\mathbf{v}, \\mathbf{u} \\rangle = 0 \\; \\forall \\mathbf{u} \\in U\\}$ در رابطه $\\dim(U) + \\dim(U^\\perp) = \\dim(V)$ صدق کرده و اجازه می‌دهد هر $\\mathbf{x} \\in V$ به شکل یکتا به صورت $\\mathbf{x} = \\mathbf{u} + \\mathbf{u}^\\perp$ تجزیه شود.',
      },
      'ch3-p-func': {
        text: 'مفهوم ضرب داخلی به طور طبیعی به فضاهای تابعی بی‌نهایت‌بعد نیز تعمیم می‌یابد: $\\langle u, v \\rangle = \\int_a^b u(x)v(x)\\,\\mathrm{d}x$ که اساس سری‌های فوریه (Fourier Series) و روش‌های کرنل است.',
      },
      'ch3-fig-proj': {
        caption: 'تصویر متعامد $\\pi_U(\\mathbf{x})$ فاصله $\\|\\mathbf{x} - \\mathbf{u}\\|$ را روی $\\mathbf{u} \\in U$ کمینه کرده و بردار باقیمانده $\\mathbf{x} - \\pi_U(\\mathbf{x}) \\perp U$ را بر جای می‌گذارد.',
      },
      'ch3-thm-proj': {
        title: 'ماتریس تصویر روی یک زیرفضای عمومی (Projection Matrix)',
        paragraphs: [
          'فرض کنید $U = \\operatorname{span}[\\mathbf{b}_1, \\dots, \\mathbf{b}_m] \\subseteq \\mathbb{R}^n$ با ماتریس پایه $\\mathbf{B} = [\\mathbf{b}_1, \\dots, \\mathbf{b}_m] \\in \\mathbb{R}^{n \\times m}$ باشد. تحت ضرب نقطه‌ای استاندارد، تصویر متعامد $\\pi_U(\\mathbf{x}) = \\mathbf{P}_\\pi \\mathbf{x}$ برابر است با:',
        ],
      },
      'ch3-p-rot': {
        text: 'یک **چرخش (Rotation)** تبدیل خطی متعامدی مانند $\\mathbf{R}$ با دترمینان $\\det(\\mathbf{R}) = +1$ (عضو گروه متعامد خاص $SO(n)$) است. در $\\mathbb{R}^2$، چرخش پادساعتگرد به اندازه زاویه $\\theta$ دارای ماتریس $\\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}$ است.',
      },
      'ch3-ex-1': {
        title: 'تصویر متعامد روی یک خط یک‌بعدی',
        prompt: [
          'تصویر متعامد بردار $\\mathbf{x} = [1, 2, 2]^\\top$ را روی زیرفضای یک‌بعدی $U = \\operatorname{span}[[1, 1, 1]^\\top]$ با استفاده از ضرب نقطه‌ای محاسبه کنید.',
        ],
        hint: [
          'برای زیرفضای یک‌بعدی تولیدشده توسط بردار $\\mathbf{b}$، از فرمول $\\pi_U(\\mathbf{x}) = \\frac{\\mathbf{b}^\\top \\mathbf{x}}{\\|\\mathbf{b}\\|^2} \\mathbf{b}$ استفاده کنید.',
        ],
        solution: [
          'اینجا $\\mathbf{b} = [1, 1, 1]^\\top$ است؛ پس $\\mathbf{b}^\\top \\mathbf{x} = 1 + 2 + 2 = 5$ و $\\|\\mathbf{b}\\|^2 = 1^2 + 1^2 + 1^2 = 3$ خواهد بود.',
        ],
      },
    },
  },

  'ch-4-matrix-decompositions': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'تجزیه ماتریس‌ها (Matrix Decompositions)',
    subtitle: 'دترمینان، مقادیر ویژه، تجزیه چولسکی، قطری‌سازی و تجزیه مقادیر منفرد (SVD)',
    summary:
      'شکستن ماتریس‌های پیچیده به اجزای ساختاری قابل تفسیر: دترمینان، مقادیر و بردارهای ویژه، چولسکی برای ماتریس‌های SPD، قطری‌سازی طیفی و تجزیه جهانی SVD.',
    sections: {
      'sec-4-1': { title: 'دترمینان و اَثر (Determinant and Trace)' },
      'sec-4-2': { title: 'مقادیر ویژه و بردارهای ویژه (Eigenvalues and Eigenvectors)' },
      'sec-4-3': { title: 'تجزیه چولسکی (Cholesky Decomposition)' },
      'sec-4-4': { title: 'تجزیه مقدار ویژه و قطری‌سازی (Eigendecomposition)' },
      'sec-4-5': { title: 'تجزیه مقادیر منفرد (Singular Value Decomposition)' },
      'sec-4-6': { title: 'تقریب ماتریس (Matrix Approximation)' },
      'sec-4-7': { title: 'تبارشناسی ماتریس‌ها (Matrix Phylogeny) و تمرین‌ها' },
    },
    blocks: {
      'ch4-p1': {
        text: '**دترمینان (Determinant)** $\\det(\\mathbf{A})$ عامل مقیاس‌دهی علامت‌دار حجم تحت نگاشت خطی $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ است: $\\mathbf{A}$ وارون‌پذیر است اگر و تنها اگر $\\det(\\mathbf{A}) \\neq 0$. **اَثر (Trace)** $\\operatorname{tr}(\\mathbf{A}) = \\sum_{i=1}^n a_{ii}$ نسبت به جایگشت‌های دوری (Cyclic Permutations) ناورداست: $\\operatorname{tr}(\\mathbf{A}\\mathbf{B}\\mathbf{C}) = \\operatorname{tr}(\\mathbf{C}\\mathbf{A}\\mathbf{B})$.',
      },
      'ch4-def-eig': {
        title: 'مقدار ویژه و بردار ویژه (Eigenvalue and Eigenvector)',
        paragraphs: [
          'فرض کنید $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ باشد. عدد $\\lambda \\in \\mathbb{R}$ یک **مقدار ویژه (Eigenvalue)** و بردار ناصفر $\\mathbf{x} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$ **بردار ویژه (Eigenvector)** متناظر آن است اگر:',
        ],
      },
      'ch4-p-eigprops': {
        text: 'مقادیر ویژه ریشه‌های چندجمله‌ای مشخصه (Characteristic Polynomial) $p_{\\mathbf{A}}(\\lambda) = \\det(\\mathbf{A} - \\lambda\\mathbf{I}_n) = 0$ هستند. به شکل جالبی، $\\det(\\mathbf{A}) = \\prod_{i=1}^n \\lambda_i$ و $\\operatorname{tr}(\\mathbf{A}) = \\sum_{i=1}^n \\lambda_i$ برقرار است.',
      },
      'ch4-thm-chol': {
        title: 'تجزیه چولسکی (Cholesky Decomposition)',
        paragraphs: [
          'هر ماتریس متقارن معین مثبت (SPD) $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ به طور یکتا به صورت $\\mathbf{A} = \\mathbf{L}\\mathbf{L}^\\top$ تجزیه می‌شود که در آن $\\mathbf{L}$ یک ماتریس پایین‌مثلثی (Lower-Triangular) با درایه‌های قطری اکیداً مثبت است. تجزیه چولسکی برای نمونه‌گیری از توزیع‌های گاؤسی چندمتغیره و حل بهینه دستگاه‌های SPD کاربرد گسترده‌ای دارد.',
        ],
      },
      'ch4-thm-spectral': {
        title: 'قضیه طیفی (Spectral Theorem)',
        paragraphs: [
          'اگر ماتریس $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ **متقارن (Symmetric)** ($\\mathbf{A} = \\mathbf{A}^\\top$) باشد، آن‌گاه تمام مقادیر ویژه آن حقیقی بوده و یک پایه یکه‌متعامد از بردارهای ویژه به صورت ماتریس متعامد $\\mathbf{P} \\in \\mathbb{R}^{n \\times n}$ ($\\mathbf{P}^{-1} = \\mathbf{P}^\\top$) وجود دارد به‌طوری‌که:',
        ],
      },
      'ch4-thm-svd': {
        title: 'تجزیه مقادیر منفرد (Singular Value Decomposition / SVD)',
        paragraphs: [
          'برای **هر** ماتریس مستطیلی $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ با رتبه $r$، ماتریس‌های متعامد $\\mathbf{U} \\in \\mathbb{R}^{m \\times m}$ (بردارهای منفرد چپ) و $\\mathbf{V} \\in \\mathbb{R}^{n \\times n}$ (بردارهای منفرد راست) و ماتریس شبه‌قطری $\\boldsymbol{\\Sigma} \\in \\mathbb{R}^{m \\times n}$ با مقادیر منفرد نامنفی $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$ وجود دارند به‌طوری‌که:',
        ],
      },
      'ch4-fig-svd': {
        caption: 'تفسیر هندسی SVD: ابتدا چرخش/بازتاب با $\\mathbf{V}^\\top$، سپس کشیدگی محورها با مقادیر منفرد $\\sigma_1, \\sigma_2$ و در نهایت چرخش با $\\mathbf{U}$.',
      },
      'ch4-thm-eckart': {
        title: 'قضیه اکارت-یانگ (Eckart-Young Theorem)',
        paragraphs: [
          'برش دادن تجزیه SVD به $k < r$ مؤلفه نخست یعنی $\\hat{\\mathbf{A}}(k) = \\sum_{i=1}^k \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top$، بهترین تقریب رتبه-$k$ برای ماتریس $\\mathbf{A}$ است که هم نُرم طیفی و هم نُرم فروبنیوس (Frobenius Norm) خطا را کمینه می‌کند: $\\|\\mathbf{A} - \\hat{\\mathbf{A}}(k)\\|_2 = \\sigma_{k+1}$.',
        ],
      },
      'ch4-p-phy': {
        text: 'هر ماتریسی دارای تجزیه SVD است؛ ماتریس‌های مربعی در صورت نقص‌نداشتن تجزیه مقدار ویژه می‌پذیرند؛ ماتریس‌های متقارن پایه ویژه متعامد را تضمین می‌کنند (قضیه طیفی)؛ و ماتریس‌های متقارن معین مثبت (SPD) علاوه بر آن تجزیه چولسکی $\\mathbf{L}\\mathbf{L}^\\top$ نیز دارند.',
      },
      'ch4-ex-1': {
        title: 'مقادیر ویژه یک ماتریس متقارن $2 \\times 2$',
        prompt: [
          'مقادیر ویژه و یک پایه ویژه یکه‌متعامد برای ماتریس $\\mathbf{A} = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$ را بیابید.',
        ],
        hint: [
          'معادله $\\det(\\mathbf{A} - \\lambda\\mathbf{I}_2) = (3 - \\lambda)^2 - 1 = 0$ را حل کرده و سپس هر بردار ویژه را نرمال‌سازی کنید.',
        ],
        solution: [
          'معادله مشخصه $(3-\\lambda)^2 - 1 = 0$ ریشه‌های $\\lambda_1 = 4$ و $\\lambda_2 = 2$ را می‌دهد. با جایگذاری در $(\\mathbf{A} - \\lambda \\mathbf{I})\\mathbf{x} = \\mathbf{0}$ و نرمال‌سازی، بردارهای ویژه متعامد واحد زیر حاصل می‌شوند:',
        ],
      },
    },
  },
};
