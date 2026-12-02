import { ChapterTranslation } from '../../types/book';

export const CHAPTERS_FA_PART2: Record<string, ChapterTranslation> = {
  'ch-5-vector-calculus': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'حساب برداری (Vector Calculus)',
    subtitle: 'گرادیان‌ها، ماتریس ژاکوبین، مشتق ماتریس‌ها، پس‌انتشار (Backpropagation) و سری تیلور',
    summary:
      'تدوین قواعد مشتق‌گیری برای توابع نرده‌ای، برداری و ماتریسی؛ پایه‌گذاری الگوریتم پس‌انتشار خطا و تقریب‌های انحنای مرتبه دوم.',
    sections: {
      'sec-5-1': { title: 'مشتق‌گیری توابع تک‌متغیره (Univariate Differentiation)' },
      'sec-5-2': { title: 'مشتق جزئی و گرادیان (Partial Differentiation and Gradients)' },
      'sec-5-3': { title: 'گرادیان توابع برداری‌مقدار (Gradients of Vector-Valued Functions)' },
      'sec-5-4': { title: 'گرادیان ماتریس‌ها (Gradients of Matrices)' },
      'sec-5-5': { title: 'اتحادهای مفید برای محاسبه گرادیان' },
      'sec-5-6': { title: 'پس‌انتشار و مشتق‌گیری خودکار (Backpropagation & AutoDiff)' },
      'sec-5-7': { title: 'مشتق‌های مرتبه بالاتر (Higher-Order Derivatives)' },
      'sec-5-8': { title: 'خطی‌سازی و سری تیلور چندمتغیره و تمرین‌ها' },
    },
    blocks: {
      'ch5-p1': {
        text: 'برای تابع $f: \\mathbb{R} \\to \\mathbb{R}$، مشتق $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ شیب لحظه‌ای و تقریب خطی محلی را می‌سنجد. قواعد استاندارد—جمع، ضرب، تقسیم و قاعده زنجیره‌ای تک‌متغیره $(f \\circ g)\'(x) = f\'(g(x))g\'(x)$—به‌سادگی به فضاهای با ابعاد بالا تعمیم می‌یابند.',
      },
      'ch5-def-grad': {
        title: 'گرادیان در قرارداد صورت کسر (Gradient · Numerator Layout)',
        paragraphs: [
          'برای تابع مشتق‌پذیر $f: \\mathbb{R}^n \\to \\mathbb{R}$ که بردار $\\mathbf{x} = [x_1, \\dots, x_n]^\\top$ را به یک اسکالر می‌نگارد، **گرادیان (Gradient)** به صورت یک بردار سطری $1 \\times n$ گردآوری می‌شود:',
        ],
      },
      'ch5-p-chain': {
        text: 'با قرارداد صورت کسر (Numerator Layout)، قاعده زنجیره‌ای چندمتغیره برای $f(\\mathbf{x}(t))$ به یک ضرب ماتریسی مستقیم تبدیل می‌شود: $\\frac{\\mathrm{d}f}{\\mathrm{d}t} = \\frac{\\partial f}{\\partial \\mathbf{x}} \\frac{\\partial \\mathbf{x}}{\\partial t}$.',
      },
      'ch5-def-jac': {
        title: 'ماتریس ژاکوبین (Jacobian Matrix)',
        paragraphs: [
          'برای یک تابع برداری‌مقدار $\\mathbf{f}: \\mathbb{R}^n \\to \\mathbb{R}^m$، گردآوری تمام مشتق‌های جزئی مرتبه اول تشکیل‌دهنده **ماتریس ژاکوبین (Jacobian Matrix)** $\\mathbf{J}$ با ابعاد $m \\times n$ است:',
        ],
      },
      'ch5-p-matgrad': {
        text: 'هنگام مشتق‌گیری از یک نگاشت ماتریسی‌مقدار $\\mathbf{F}(\\mathbf{X})$ نسبت به ماتریس $\\mathbf{X} \\in \\mathbb{R}^{p \\times q}$، مشتق یک تانسور (Tensor) مرتبه بالاتر است مگر آن‌که به شکل بردار درآید. در عمل، محاسبه مشتق جزئی درایه‌به‌درایه $\\frac{\\partial F_{ij}}{\\partial X_{kl}}$ یا استفاده از اتحادهای اَثر (Trace Identities) ابعاد دقیق را بدون ابهام حفظ می‌کند.',
      },
      'ch5-ident-table': {
        caption: 'اتحادهای کلیدی حساب ماتریسی (در فرم درجه دوم، تقارن ماتریس $\\mathbf{A}$ فرض شده است)',
        headers: ['عبارت', 'مشتق نسبت به $\\mathbf{x}$ یا $\\mathbf{X}$'],
        rows: [
          ['$\\frac{\\partial}{\\partial \\mathbf{x}}(\\mathbf{a}^\\top \\mathbf{x})$', '$\\mathbf{a}^\\top$'],
          ['$\\frac{\\partial}{\\partial \\mathbf{x}}(\\mathbf{x}^\\top \\mathbf{A} \\mathbf{x})$', '$2\\mathbf{x}^\\top \\mathbf{A}$ (برای $\\mathbf{A}$ متقارن)'],
          ['$\\frac{\\partial}{\\partial \\mathbf{X}}\\operatorname{tr}(\\mathbf{A}\\mathbf{X})$', '$\\mathbf{A}^\\top$'],
          ['$\\frac{\\partial}{\\partial \\mathbf{X}}\\log|\\det(\\mathbf{X})|$', '$(\\mathbf{X}^{-1})^\\top$'],
          ['$\\frac{\\partial}{\\partial \\mathbf{X}}(\\mathbf{X}^{-1})$', '$-\\mathbf{X}^{-1} (\\partial \\mathbf{X}) \\mathbf{X}^{-1}$'],
        ],
      },
      'ch5-p-backprop': {
        text: 'شبکه‌های عصبی عمیق $K$ لایه پارامتری $\\mathbf{x}_k = f_k(\\mathbf{x}_{k-1}, \\boldsymbol{\\theta}_k)$ را ترکیب کرده و به یک تابع زیان نرده‌ای (Scalar Loss) $L$ می‌رسند. **مشتق‌گیری خودکار معکوس (Reverse-Mode Automatic Differentiation)** یا **پس‌انتشار (Backpropagation)** حساسیت را از خروجی نرده‌ای به عقب با ضرب‌های بردار-ژاکوبین منتشر کرده و گرادیان تمام لایه‌ها را در یک گذر رو‌به‌عقب محاسبه می‌کند.',
      },
      'ch5-p-hessian': {
        text: 'گردآوری تمام مشتق‌های جزئی مرتبه دوم یک تابع نرده‌ای $f: \\mathbb{R}^n \\to \\mathbb{R}$ ماتریس $n \\times n$ **هسین (Hessian Matrix)** $\\mathbf{H}_{ij} = \\frac{\\partial^2 f}{\\partial x_i \\partial x_j}$ را می‌سازد. بنا بر قضیه شوارتز، در صورت پیوستگی مشتق‌های مرتبه دوم، $\\mathbf{H}$ متقارن است.',
      },
      'ch5-def-taylor': {
        title: 'سری تیلور چندمتغیره (Multivariate Taylor Series)',
        paragraphs: [
          'برای تابع هموار $f: \\mathbb{R}^n \\to \\mathbb{R}$، بسط تیلور مرتبه دوم حول نقطه $\\mathbf{x}_0$ با گام $\\boldsymbol{\\delta} = \\mathbf{x} - \\mathbf{x}_0$ عبارت است از:',
        ],
      },
      'ch5-ex-1': {
        title: 'گرادیان تابع هدف کمترین مربعات (Least-Squares)',
        prompt: [
          'گرادیان $\\frac{\\mathrm{d}L}{\\mathrm{d}\\boldsymbol{\\theta}}$ را برای تابع زیان درجه دوم $L(\\boldsymbol{\\theta}) = \\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}\\|_2^2$ محاسبه کنید.',
        ],
        hint: [
          'عبارت $(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta})$ را بسط دهید یا قاعده زنجیره‌ای را روی $g(\\mathbf{e}) = \\mathbf{e}^\\top \\mathbf{e}$ با $\\mathbf{e} = \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}$ اعمال کنید.',
        ],
        solution: [
          'با استفاده از قاعده زنجیره‌ای و تعریف $\\mathbf{e}(\\boldsymbol{\\theta}) = \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}$، داریم $\\frac{\\mathrm{d}g}{\\mathrm{d}\\mathbf{e}} = 2\\mathbf{e}^\\top$ و $\\frac{\\mathrm{d}\\mathbf{e}}{\\mathrm{d}\\boldsymbol{\\theta}} = -\\mathbf{X}$. ضرب این دو عبارت نتیجه می‌دهد:',
        ],
      },
    },
  },

  'ch-6-probability': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'احتمال و توزیع‌ها (Probability and Distributions)',
    subtitle: 'فضاهای احتمال، قضیه بیز، توزیع گاؤسی، هم‌یوغی (Conjugacy) و تغییر متغیر',
    summary:
      'صورت‌بندی استدلال تحت عدم قطعیت: توزیع‌های گسسته و پیوسته، قواعد جمع و ضرب، قضیه بیز، گشتاورها، توزیع گاؤسی چندمتغیره، خانواده نمایی و تبدیل متغیرهای تصادفی.',
    sections: {
      'sec-6-1': { title: 'ساخت فضای احتمال (Construction of a Probability Space)' },
      'sec-6-2': { title: 'احتمال‌های گسسته و پیوسته (Discrete & Continuous Probabilities)' },
      'sec-6-3': { title: 'قاعده جمع، قاعده ضرب و قضیه بیز (Sum/Product Rules & Bayes)' },
      'sec-6-4': { title: 'آماره‌های خلاصه و استقلال (Summary Statistics & Independence)' },
      'sec-6-5': { title: 'توزیع گاؤسی (Gaussian Distribution)' },
      'sec-6-6': { title: 'هم‌یوغی و خانواده نمایی (Conjugacy & Exponential Family)' },
      'sec-6-7': { title: 'تغییر متغیرها (Change of Variables) و تمرین‌ها' },
    },
    blocks: {
      'ch6-p1': {
        text: 'یک فضای احتمال $(\\Omega, \\mathcal{A}, P)$ شامل فضای نمونه $\\Omega$ از پیشامدهای ممکن، فضای پیشامد ($\\sigma$-جبر) $\\mathcal{A}$ و اندازه احتمال $P: \\mathcal{A} \\to [0, 1]$ با شرط $P(\\Omega) = 1$ است. **متغیر تصادفی (Random Variable)** $X: \\Omega \\to \\mathcal{T}$ پیشامدها را به یک فضای هدف مانند $\\mathbb{R}^D$ می‌نگارد.',
      },
      'ch6-p2': {
        text: 'متغیرهای تصادفی گسسته با **تابع جرم احتمال (PMF)** که مجموع مقادیرش $1$ است توصیف می‌شوند. متغیرهای پیوسته دارای **تابع چگالی احتمال (PDF)** نامنفی $f(x) \\ge 0$ هستند به‌طوری‌که $\\int_{-\\infty}^{\\infty} f(x)\\,\\mathrm{d}x = 1$ و احتمال روی بازه‌ها با انتگرال‌گیری به دست می‌آید.',
      },
      'ch6-thm-rules': {
        title: 'دو قانون بنیادین و قضیه بیز (Bayes’ Theorem)',
        paragraphs: [
          'تمام استنتاج احتمالاتی تنها از دو قانون—**قاعده جمع (Sum Rule / حاشیه‌سازی)** و **قاعده ضرب (Product Rule / تجزیه)**—نتیجه می‌شود که بلافاصله **قضیه بیز (Bayes’ Theorem)** را به دست می‌دهند:',
        ],
      },
      'ch6-p-bayes': {
        text: 'در قضیه بیز، $p(\\mathbf{x})$ **توزیع پیشین (Prior)**، $p(\\mathbf{y} \\mid \\mathbf{x})$ **درست‌نمایی (Likelihood)**، $p(\\mathbf{y})$ **درست‌نمایی حاشیه‌ای یا شواهد (Marginal Likelihood / Evidence)** و $p(\\mathbf{x} \\mid \\mathbf{y})$ **توزیع پسین (Posterior)** نامیده می‌شود.',
      },
      'ch6-p-stats': {
        text: '**امید ریاضی (Expected Value)** $\\mathbb{E}_X[g(X)] = \\int g(\\mathbf{x}) p(\\mathbf{x})\\,\\mathrm{d}\\mathbf{x}$ عملگری خطی است. **ماتریس کوواریانس (Covariance Matrix)** $\\operatorname{Cov}[\\mathbf{x}] = \\mathbb{E}[(\\mathbf{x} - \\boldsymbol{\\mu})(\\mathbf{x} - \\boldsymbol{\\mu})^\\top]$ متقارن نیمه‌معین مثبت است. دو متغیر **مستقل آماری (Statistically Independent)** هستند ($X \\perp\\!\\!\\!\\perp Y$) اگر و تنها اگر $p(x, y) = p(x)p(y)$.',
      },
      'ch6-def-gauss': {
        title: 'توزیع گاؤسی چندمتغیره (Multivariate Gaussian Distribution)',
        paragraphs: [
          'بردار تصادفی $D$-بعدی $\\mathbf{x} \\sim \\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ با میانگین $\\boldsymbol{\\mu} \\in \\mathbb{R}^D$ و ماتریس کوواریانس SPD برابر $\\boldsymbol{\\Sigma} \\in \\mathbb{R}^{D \\times D}$ دارای تابع چگالی زیر است:',
        ],
      },
      'ch6-fig-gauss': {
        caption: 'ترازهای هم‌چگالی بیضوی یک توزیع گاؤسی دو‌بعدی $\\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ هم‌راستا با بردارهای ویژه $\\boldsymbol{\\Sigma}$.',
      },
      'ch6-p-gauss-props': {
        text: 'توزیع‌های گاؤسی تحت **حاشیه‌سازی (Marginalization)**، **شرطی‌سازی (Conditioning)**، **تبدیل‌های آفین** ($\\mathbf{A}\\mathbf{x} + \\mathbf{b} \\sim \\mathcal{N}(\\mathbf{A}\\boldsymbol{\\mu} + \\mathbf{b}, \\mathbf{A}\\boldsymbol{\\Sigma}\\mathbf{A}^\\top)$) و **ضرب دو چگالی گاؤسی** بسته هستند.',
      },
      'ch6-p-expfam': {
        text: 'یک توزیع متعلق به **خانواده نمایی (Exponential Family)** است اگر به شکل $p(\\mathbf{x} \\mid \\boldsymbol{\\theta}) = h(\\mathbf{x})\\exp(\\langle \\boldsymbol{\\theta}, \\boldsymbol{\\phi}(\\mathbf{x}) \\rangle - A(\\boldsymbol{\\theta}))$ نوشته شود، که در آن $\\boldsymbol{\\phi}(\\mathbf{x})$ **آماره بسنده (Sufficient Statistics)**، $\\boldsymbol{\\theta}$ پارامترهای طبیعی و $A(\\boldsymbol{\\theta})$ تابع لگاریتم افراز است. درست‌نمایی‌های خانواده نمایی همواره **پیشین‌های هم‌یوغ (Conjugate Priors)** با به‌روزرسانی بیزی بسته دارند.',
      },
      'ch6-thm-covar': {
        title: 'تغییر متغیر برای چگالی‌های احتمال (Change of Variables)',
        paragraphs: [
          'اگر $\\mathbf{y} = U(\\mathbf{x})$ یک تناظر دوسویه (Bijection) با وارون مشتق‌پذیر $\\mathbf{x} = U^{-1}(\\mathbf{y})$ باشد، چگالی تبدیل‌شده با قدرمطلق دترمینان ژاکوبین مقیاس‌بندی می‌شود:',
        ],
      },
      'ch6-ex-1': {
        title: 'تبدیل آفین یک متغیر تصادفی گاؤسی',
        prompt: [
          'فرض کنید $\\mathbf{x} \\sim \\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ و $\\mathbf{y} = \\mathbf{A}\\mathbf{x} + \\mathbf{b}$. میانگین و ماتریس کوواریانس $\\mathbf{y}$ را به دست آورید.',
        ],
        hint: [
          'از خطی بودن امید ریاضی $\\mathbb{E}[\\mathbf{A}\\mathbf{x} + \\mathbf{b}]$ و تعریف $\\operatorname{Cov}[\\mathbf{y}] = \\mathbb{E}[(\\mathbf{y} - \\mathbb{E}[\\mathbf{y}])(\\mathbf{y} - \\mathbb{E}[\\mathbf{y}])^\\top]$ استفاده کنید.',
        ],
        solution: [
          'با خطی بودن امید ریاضی داریم $\\mathbb{E}[\\mathbf{y}] = \\mathbf{A}\\mathbb{E}[\\mathbf{x}] + \\mathbf{b} = \\mathbf{A}\\boldsymbol{\\mu} + \\mathbf{b}$. پس $\\mathbf{y} - \\mathbb{E}[\\mathbf{y}] = \\mathbf{A}(\\mathbf{x} - \\boldsymbol{\\mu})$ است.',
        ],
      },
    },
  },

  'ch-7-continuous-optimization': {
    partLabel: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    title: 'بهینه‌سازی پیوسته (Continuous Optimization)',
    subtitle: 'کاهش گرادیان، ضرایب لاگرانژ، دوگانگی KKT و بهینه‌سازی محدب',
    summary:
      'صورت‌بندی آموزش مدل و تخمین پارامتر به عنوان یافتن کمینه توابع پیوسته: کاهش گرادیان بدون قید، دوگانگی مقید و تضمین‌های تحدب.',
    sections: {
      'sec-7-1': { title: 'بهینه‌سازی با کاهش گرادیان (Gradient Descent)' },
      'sec-7-2': { title: 'بهینه‌سازی مقید و ضرایب لاگرانژ (Lagrange Multipliers)' },
      'sec-7-3': { title: 'بهینه‌سازی محدب (Convex Optimization) و تمرین‌ها' },
    },
    blocks: {
      'ch7-p1': {
        text: 'برای کمینه‌سازی تابع هدف مشتق‌پذیر $f(\\mathbf{x})$ روی $\\mathbb{R}^D$، جهت منفی گرادیان $-(\\nabla f(\\mathbf{x}))^\\top$ بیشترین شیب نزول محلی را دارد. با شروع از $\\mathbf{x}_0$، الگوریتم **کاهش گرادیان (Gradient Descent)** با نرخ یادگیری (Step Size) $\\gamma_i > 0$ به‌روزرسانی زیر را تکرار می‌کند:',
      },
      'ch7-fig-gd': {
        caption: 'مسیر کاهش گرادیان عمود بر خم‌های تراز (Level Sets) تابع $f(\\mathbf{x})$ به سوی نقطه کمینه $\\mathbf{x}^*$.',
      },
      'ch7-p-sgd': {
        text: 'برای عبور از دره‌های کشیده و بدحالت (Ill-Conditioned)، روش **تکانه / مومنتوم (Momentum)** سرعت هموارشده را حفظ می‌کند. برای مجموعه‌داده‌های بزرگ با تابع هدف $L(\\boldsymbol{\\theta}) = \\frac{1}{N}\\sum_{n=1}^N L_n(\\boldsymbol{\\theta})$، **کاهش گرادیان تصادفی (SGD)** گرادیان را به‌صرفه روی دسته‌های کوچک تصادفی (Mini-Batches) تخمین می‌زند.',
      },
      'ch7-def-lag': {
        title: 'تابع لاگرانژین و مسئله دوگان (Lagrangian & Dual Problem)',
        paragraphs: [
          'برای کمینه‌سازی $f(\\mathbf{x})$ مقید به نامساوی‌های $g_i(\\mathbf{x}) \\le 0$ ($i = 1, \\dots, m$) و تساوی‌های $h_j(\\mathbf{x}) = 0$، **لاگرانژین (Lagrangian)** ضرایب دوگان $\\lambda_i \\ge 0$ و $\\nu_j$ را به تابع می‌افزاید:',
        ],
      },
      'ch7-p-duality': {
        text: '**مسئله دوگان لاگرانژ (Lagrangian Dual)** به دنبال بیشینه‌سازی $\\mathfrak{D}(\\boldsymbol{\\lambda}, \\boldsymbol{\\nu}) = \\inf_{\\mathbf{x}} \\mathfrak{L}(\\mathbf{x}, \\boldsymbol{\\lambda}, \\boldsymbol{\\nu})$ تحت قید $\\boldsymbol{\\lambda} \\ge \\mathbf{0}$ است. در صورت برقراری **دوگانگی قوی (Strong Duality)**، مقدار بهینه اولیه و دوگان برابر بوده و در **شرایط کاروش-کوهن-تاکر (KKT)** صدق می‌کنند: شدنی‌بودن اولیه، شدنی‌بودن دوگان، ایستایی (Stationarity) و لغزش مکمل (Complementary Slackness) $\\lambda_i g_i(\\mathbf{x}^*) = 0$.',
      },
      'ch7-def-convex': {
        title: 'تابع محدب (Convex Function)',
        paragraphs: [
          'تابع $f: \\mathcal{C} \\to \\mathbb{R}$ روی یک دامنه محدب $\\mathcal{C}$ **محدب (Convex)** است اگر برای همه $\\mathbf{x}, \\mathbf{y} \\in \\mathcal{C}$ و $\\theta \\in [0, 1]$ داشته باشیم:',
        ],
      },
      'ch7-fig-conv': {
        caption: 'برای یک تابع محدب، هر وتر واصل دو نقطه همواره بالای نمودار و هر خط مماس همواره زیر نمودار قرار می‌گیرد.',
      },
      'ch7-thm-jensen': {
        title: 'بهینگی سراسری و نامساوی جنسن (Jensen’s Inequality)',
        paragraphs: [
          'هر کمینه محلی در یک مسئله بهینه‌سازی محدب، **کمینه سراسری (Global Minimum)** است. علاوه بر این، برای هر تابع محدب $f$ و متغیر تصادفی $X$، **نامساوی جنسن** بیان می‌کند $f(\\mathbb{E}[X]) \\le \\mathbb{E}[f(X)]$ (که در فصل ۱۱ پایه استنتاج ELBO است).',
        ],
      },
      'ch7-ex-1': {
        title: 'کمینه‌سازی تحت قید نُرم اقلیدسی',
        prompt: [
          'تابع خطی $f(\\mathbf{x}) = \\mathbf{c}^\\top \\mathbf{x}$ را تحت قید $\\|\\mathbf{x}\\|_2^2 \\le 1$ با استفاده از ضرایب لاگرانژ کمینه کنید (با فرض $\\mathbf{c} \\neq \\mathbf{0}$).',
        ],
        hint: [
          'لاگرانژین $\\mathfrak{L}(\\mathbf{x}, \\lambda) = \\mathbf{c}^\\top \\mathbf{x} + \\lambda(\\|\\mathbf{x}\\|_2^2 - 1)$ را با $\\lambda \\ge 0$ بنویسید و نسبت به $\\mathbf{x}$ مشتق بگیرید.',
        ],
        solution: [
          'قرار دادن $\\nabla_{\\mathbf{x}}\\mathfrak{L} = \\mathbf{c}^\\top + 2\\lambda \\mathbf{x}^\\top = \\mathbf{0}^\\top$ می‌دهد $\\mathbf{x} = -\\frac{\\mathbf{c}}{2\\lambda}$ (که مستلزم $\\lambda > 0$ است). لغزش مکمل ایجاب می‌کند $\\|\\mathbf{x}\\|_2 = 1$ باشد، بنابراین $2\\lambda = \\|\\mathbf{c}\\|_2$ خواهد بود.',
        ],
      },
    },
  },

  'ch-8-models-meet-data': {
    partLabel: 'بخش دوم · مسائل محوری یادگیری ماشین',
    title: 'وقتی مدل‌ها با داده ملاقات می‌کنند (When Models Meet Data)',
    subtitle: 'کمینه‌سازی ریسک تجربی، تخمین پارامتر، مدل‌های گرافیکی و انتخاب مدل',
    summary:
      'پیوند نظریه ریاضی با یادگیری ماشین عملی: چارچوب‌های یادگیری، بیش‌برازش در برابر تعمیم‌پذیری، تخمین MLE و MAP، مدل‌های گرافیکی جهت‌دار و اعتبارسنجی متقابل.',
    sections: {
      'sec-8-1': { title: 'داده، مدل‌ها و یادگیری (Data, Models, and Learning)' },
      'sec-8-2': { title: 'کمینه‌سازی ریسک تجربی (Empirical Risk Minimization)' },
      'sec-8-3': { title: 'تخمین پارامتر (Parameter Estimation)' },
      'sec-8-4': { title: 'مدل‌سازی احتمالاتی و استنتاج (Probabilistic Modeling & Inference)' },
      'sec-8-5': { title: 'مدل‌های گرافیکی جهت‌دار (Directed Graphical Models)' },
      'sec-8-6': { title: 'انتخاب مدل (Model Selection) و تمرین‌ها' },
    },
    blocks: {
      'ch8-p1': {
        text: 'در یادگیری ماشین، مشاهدات را به صورت عددی در قالب بردارهای ویژگی (Feature Vectors) $\\mathbf{x}_n \\in \\mathbb{R}^D$ نمایش می‌دهیم، یک **مدل (Model)** پارامتری $f(\\mathbf{x}; \\boldsymbol{\\theta})$ یا توزیع احتمال $p(\\mathbf{x}; \\boldsymbol{\\theta})$ تعریف می‌کنیم و پارامترهای $\\boldsymbol{\\theta}$ را از داده **یاد می‌گیریم (Learn)** تا مدل روی ورودی‌های نادیده تعمیم (Generalize) مناسبی داشته باشد.',
      },
      'ch8-def-erm': {
        title: 'کمینه‌سازی ریسک تجربی (Empirical Risk Minimization / ERM)',
        paragraphs: [
          'با داشتن مجموعه‌داده آموزش $\\{(\\mathbf{x}_n, y_n)\\}_{n=1}^N$ و تابع زیان $\\ell(y_n, f(\\mathbf{x}_n; \\boldsymbol{\\theta}))$، از آن‌جا که توزیع واقعی داده‌ها ناشناخته است، ERM میانگین خطای آموزش را به همراه یک جریمه تنظیم‌کننده (Regularizer) $\\Omega(\\boldsymbol{\\theta})$ کمینه می‌کند:',
        ],
      },
      'ch8-p-mle-map': {
        text: '**تخمین درست‌نمایی بیشینه (Maximum Likelihood Estimation / MLE)** به دنبال $\\boldsymbol{\\theta}_{\\text{ML}} = \\arg\\max_{\\boldsymbol{\\theta}} \\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta})$ است. **تخمین بیشینه پسین (Maximum A Posteriori / MAP)** یک توزیع پیشین $p(\\boldsymbol{\\theta})$ وارد کرده و لگاریتم پسین $\\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta}) + \\log p(\\boldsymbol{\\theta})$ را بیشینه می‌سازد که به‌طور طبیعی به تنظیم‌سازی (Regularization) متصل می‌شود.',
      },
      'ch8-p-bayesian': {
        text: 'به‌جای بسنده‌کردن به یک تخمین نقطه‌ای $\\boldsymbol{\\theta}^*$، **استنتاج بیزی کامل (Full Bayesian Inference)** کل توزیع پسین $p(\\boldsymbol{\\theta} \\mid \\mathcal{D})$ را نگه داشته و پیش‌بینی را با انتگرال‌گیری روی عدم قطعیت پارامترها انجام می‌دهد: $p(y_* \\mid \\mathbf{x}_*, \\mathcal{D}) = \\int p(y_* \\mid \\mathbf{x}_*, \\boldsymbol{\\theta}) p(\\boldsymbol{\\theta} \\mid \\mathcal{D})\\,\\mathrm{d}\\boldsymbol{\\theta}$.',
      },
      'ch8-p-dgm': {
        text: 'یک **مدل گرافیکی جهت‌دار (Directed Graphical Model / شبکه بیزی)** استقلال‌های شرطی یک توزیع مشترک را در یک گراف جهت‌دار غیرمدور (DAG) نمایش می‌دهد که در آن هر گره $x_k$ تنها به والدینش $\\operatorname{Pa}_k$ وابسته است: $p(\\mathbf{x}) = \\prod_{k=1}^K p(x_k \\mid \\operatorname{Pa}_k)$.',
      },
      'ch8-p-cv': {
        text: 'انتخاب ظرفیت مدل مستلزم توازن میان **بایاس (Bias / کم‌برازش)** و **واریانس (Variance / بیش‌برازش)** است. **اعتبارسنجی متقابل تودرتو (Nested Cross-Validation)** داده‌ها را به بخش‌های آموزش، اعتبارسنجی و آزمون جداگانه تقسیم می‌کند، در حالی که مقایسه مدل بیزی از **درست‌نمایی حاشیه‌ای (Model Evidence)** برای پیاده‌سازی خودکار تیغ اوکام (Occam’s Razor) بهره می‌برد.',
      },
      'ch8-ex-1': {
        title: 'هم‌ارزی پیشین گاؤسی و تنظیم‌سازی $\\ell_2$',
        prompt: [
          'نشان دهید بیشینه‌سازی لگاریتم پسین تحت یک پیشین گاؤسی همسانگرد با میانگین صفر $p(\\boldsymbol{\\theta}) = \\mathcal{N}(\\mathbf{0}, \\tau^2 \\mathbf{I})$ معادل افزودن یک جریمه $\\ell_2$ به منفی لگاریتم درست‌نمایی است.',
        ],
        hint: [
          'عبارت $-\\log p(\\boldsymbol{\\theta} \\mid \\mathcal{D}) = -\\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta}) - \\log p(\\boldsymbol{\\theta}) + \\text{const}$ را بنویسید.',
        ],
        solution: [
          'چون $\\log p(\\boldsymbol{\\theta}) = -\\frac{1}{2\\tau^2}\\|\\boldsymbol{\\theta}\\|_2^2 + \\text{const}$ است، کمینه‌سازی منفی لگاریتم پسین عبارت زیر را کمینه می‌کند:',
        ],
      },
    },
  },

  'ch-9-linear-regression': {
    partLabel: 'بخش دوم · مسائل محوری یادگیری ماشین',
    title: 'رگرسیون خطی (Linear Regression)',
    subtitle: 'صورت‌بندی مسئله، تخمین MLE و MAP، رگرسیون خطی بیزی و تصویر هندسی',
    summary:
      'به‌کارگیری جبر خطی، حساب دیفرانسیل، تصویر متعامد و احتمال گاؤسی برای حل رگرسیون خطی به روش‌های MLE، رگرسیون ستیغی (Ridge/MAP) و پسین پیش‌بینی بیزی.',
    sections: {
      'sec-9-1': { title: 'صورت‌بندی مسئله (Problem Formulation)' },
      'sec-9-2': { title: 'تخمین پارامتر (MLE و MAP)' },
      'sec-9-3': { title: 'رگرسیون خطی بیزی (Bayesian Linear Regression)' },
      'sec-9-4': { title: 'تخمین MLE به عنوان تصویر متعامد و تمرین‌ها' },
    },
    blocks: {
      'ch9-p1': {
        text: 'در رگرسیون خطی، مشاهدات نویزی $y_n \\in \\mathbb{R}$ از ورودی‌های $\\mathbf{x}_n \\in \\mathbb{R}^D$ را به صورت ترکیب خطی از پارامترهای $\\boldsymbol{\\theta} \\in \\mathbb{R}^K$ و ویژگی‌های غیرخطی احتمالی $\\boldsymbol{\\phi}(\\mathbf{x}_n)$ مدل‌سازی می‌کنیم:',
      },
      'ch9-thm-mle': {
        title: 'معادلات نرمال برای MLE و رگرسیون ستیغی (Ridge Regression)',
        paragraphs: [
          'فرض کنید $\\boldsymbol{\\Phi} \\in \\mathbb{R}^{N \\times K}$ ماتریس طرح با سطرهای $\\boldsymbol{\\phi}(\\mathbf{x}_n)^\\top$ باشد. بیشینه‌سازی درست‌نمایی گاؤسی مجموع مربعات خطا $\\|\\mathbf{y} - \\boldsymbol{\\Phi}\\boldsymbol{\\theta}\\|_2^2$ را کمینه کرده و به دست می‌دهد:',
        ],
      },
      'ch9-p-blr': {
        text: 'انتخاب پیشین گاؤسی $p(\\boldsymbol{\\theta}) = \\mathcal{N}(\\mathbf{m}_0, \\mathbf{S}_0)$ یک توزیع پسین گاؤسی بسته $p(\\boldsymbol{\\theta} \\mid \\mathcal{X}, \\mathcal{Y}) = \\mathcal{N}(\\mathbf{m}_N, \\mathbf{S}_N)$ و یک **توزیع پیش‌بینی پسین (Posterior Predictive Distribution)** در نقطه آزمون $\\mathbf{x}_*$ می‌سازد که واریانس آن $\\boldsymbol{\\phi}_*^\\top \\mathbf{S}_N \\boldsymbol{\\phi}_* + \\sigma^2$ با دور شدن از داده‌های آموزشی به طور طبیعی افزایش می‌یابد.',
      },
      'ch9-fig-proj': {
        caption: 'پیش‌بینی‌های درست‌نمایی بیشینه $\\hat{\\mathbf{y}} = \\boldsymbol{\\Phi}\\boldsymbol{\\theta}_{\\text{ML}}$ دقیقاً برابر با تصویر متعامد بردار $\\mathbf{y}$ روی $\\operatorname{span}(\\boldsymbol{\\Phi})$ است.',
      },
      'ch9-ex-1': {
        title: 'برازش فرم بسته رگرسیون ستیغی (Ridge / MAP)',
        prompt: [
          'با داشتن $\\boldsymbol{\\Phi} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$، $\\mathbf{y} = [1, 2, 2]^\\top$ و $\\lambda = 1$، مقدار $\\boldsymbol{\\theta}_{\\text{MAP}} = (\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} + \\lambda\\mathbf{I}_2)^{-1}\\boldsymbol{\\Phi}^\\top \\mathbf{y}$ را محاسبه کنید.',
        ],
        hint: [
          'ماتریس $\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$ را محاسبه کرده، با $\\mathbf{I}_2$ جمع کنید و ماتریس $2 \\times 2$ را وارون نمایید.',
        ],
        solution: [
          'ماتریس $\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} + \\mathbf{I}_2 = \\begin{bmatrix} 4 & 3 \\\\ 3 & 6 \\end{bmatrix}$ با دترمینان $24 - 9 = 15$ و بردار $\\boldsymbol{\\Phi}^\\top \\mathbf{y} = [5, 6]^\\top$ حاصل می‌شود.',
        ],
      },
    },
  },

  'ch-10-pca': {
    partLabel: 'بخش دوم · مسائل محوری یادگیری ماشین',
    title: 'کاهش بُعد با تحلیل مؤلفه‌های اصلی (PCA)',
    subtitle: 'دیدگاه بیشینه واریانس، کمینه خطای بازسازی، ارتباط با SVD و PPCA',
    summary:
      'استنتاج تحلیل مؤلفه‌های اصلی (PCA) از دو دیدگاه هم‌ارز—بیشینه‌سازی واریانس تصویرشده و کمینه‌سازی خطای بازسازی—به همراه محاسبه با SVD در ابعاد بالا و PPCA.',
    sections: {
      'sec-10-1': { title: 'تعریف مسئله (Problem Setting)' },
      'sec-10-2': { title: 'دیدگاه بیشینه واریانس (Maximum Variance Perspective)' },
      'sec-10-3': { title: 'دیدگاه کمینه خطای بازسازی (Minimum Reconstruction Error)' },
      'sec-10-4': { title: 'دیدگاه متغیر پنهان و PCA در ابعاد بالا' },
    },
    blocks: {
      'ch10-p1': {
        text: 'با داشتن داده‌های مرکزشده با ابعاد بالا $\\{\\mathbf{x}_1, \\dots, \\mathbf{x}_N\\} \\subset \\mathbb{R}^D$، روش PCA به دنبال یک زیرفضای خطی $M$-بعدی ($M \\ll D$) تولیدشده توسط ماتریس پایه یکه‌متعامد $\\mathbf{B} \\in \\mathbb{R}^{D \\times M}$ ($\\mathbf{B}^\\top \\mathbf{B} = \\mathbf{I}_M$) است تا کدهای کم‌بعد $\\mathbf{z}_n = \\mathbf{B}^\\top \\mathbf{x}_n \\in \\mathbb{R}^M$ و بازسازی‌های $\\tilde{\\mathbf{x}}_n = \\mathbf{B}\\mathbf{z}_n$ به دست آیند.',
      },
      'ch10-thm-var': {
        title: 'مؤلفه‌های اصلی به عنوان بردارهای ویژه برتر ماتریس کوواریانس',
        paragraphs: [
          'بیشینه‌سازی واریانس $\\mathbf{b}_1^\\top \\mathbf{S} \\mathbf{b}_1$ تصویر داده‌ها روی بردار واحد $\\mathbf{b}_1$ ($\mathbf{b}_1^\\top \\mathbf{b}_1 = 1$)—که در آن $\\mathbf{S} = \\frac{1}{N}\\sum_{n=1}^N \\mathbf{x}_n \\mathbf{x}_n^\\top$ ماتریس کوواریانس نمونه است—به مسئله مقدار ویژه زیر منجر می‌شود:',
        ],
      },
      'ch10-fig-pca': {
        caption: 'زیرفضای PCA واریانس تصویرشده در امتداد $\\mathbf{b}_1$ را بیشینه کرده و همزمان مجموع مربعات خطای بازسازی متعامد را کمینه می‌سازد.',
      },
      'ch10-p-recon': {
        text: 'کمینه‌سازی میانگین مربعات خطا $J = \\frac{1}{N}\\sum_{n=1}^N \\|\\mathbf{x}_n - \\tilde{\\mathbf{x}}_n\\|^2$ دقیقاً به همان زیرفضای بهینه تولیدشده توسط $M$ بردار ویژه متناظر با بزرگ‌ترین مقادیر ویژه $\\mathbf{S}$ می‌رسد، و کمینه خطا برابر مجموع مقادیر ویژه حذف‌شده $\\sum_{j=M+1}^D \\lambda_j$ است.',
      },
      'ch10-p-highd': {
        text: 'وقتی $D \\gg N$ است (مانند تصاویر)، تشکیل ماتریس $D \\times D$ کوواریانس $\\mathbf{S}$ بسیار پرهزینه است. در عوض یا بردارهای ویژه ماتریس کوچک‌تر $N \\times N$ گرام $\\frac{1}{N}\\mathbf{X}^\\top \\mathbf{X}$ را می‌یابیم یا مستقیماً از **SVD** روی ماتریس داده مرکزشده $\\mathbf{X}$ استفاده می‌کنیم (بخش ۱۰.۶). **PCA احتمالاتی (PPCA)** نیز PCA را به صورت یک مدل متغیر پنهان خطی-گاؤسی $\\mathbf{x} = \\mathbf{B}\\mathbf{z} + \\boldsymbol{\\mu} + \\boldsymbol{\\epsilon}$ صورت‌بندی می‌کند.',
      },
      'ch10-ex-1': {
        title: 'نسبت واریانس حفظ‌شده (Captured Variance Ratio)',
        prompt: [
          'یک مجموعه‌داده چهاربعدی دارای مقادیر ویژه کوواریانس نمونه $\\lambda = [6.2, 2.8, 0.7, 0.3]$ است. با نگه داشتن $M = 2$ مؤلفه اصلی نخست، چه کسری از کل واریانس حفظ می‌شود؟',
        ],
        hint: [
          'کل واریانس برابر است با $\\operatorname{tr}(\\mathbf{S}) = \\sum_{d=1}^D \\lambda_d$.',
        ],
        solution: [
          'کل واریانس برابر $6.2 + 2.8 + 0.7 + 0.3 = 10.0$ است. نگه داشتن $M = 2$ مؤلفه نخست مقدار $6.2 + 2.8 = 9.0$ یا $90\\%$ از کل واریانس را حفظ می‌کند.',
        ],
      },
    },
  },

  'ch-11-gmm': {
    partLabel: 'بخش دوم · مسائل محوری یادگیری ماشین',
    title: 'تخمین چگالی با مدل‌های مخلوط گاؤسی (GMM)',
    subtitle: 'درست‌نمایی مخلوط، مسئولیت‌های پنهان (Responsibilities)، الگوریتم EM و ELBO',
    summary:
      'مدل‌سازی توزیع‌های چندمدی با ترکیب محدب گاؤسی‌ها و استنتاج الگوریتم امید-بیشینه‌سازی (EM) از طریق گرادیان مستقیم و کران پایین شواهد (ELBO).',
    sections: {
      'sec-11-1': { title: 'مدل مخلوط گاؤسی (Gaussian Mixture Model)' },
      'sec-11-2': { title: 'یادگیری پارامترها با درست‌نمایی بیشینه (MLE)' },
      'sec-11-3': { title: 'الگوریتم EM و حد پایین شواهد (ELBO) و تمرین‌ها' },
    },
    blocks: {
      'ch11-def-gmm': {
        title: 'مدل مخلوط گاؤسی (Gaussian Mixture Model / GMM)',
        paragraphs: [
          'یک مدل GMM با $K$ مؤلفه، تابع چگالی $p(\\mathbf{x})$ را به عنوان ترکیب محدب از گاؤسی‌های چندمتغیره با وزن‌های اختلاط $\\pi_k \\ge 0$ ($\\sum_{k=1}^K \\pi_k = 1$) مدل‌سازی می‌کند:',
        ],
      },
      'ch11-p-r': {
        text: 'چون لگاریتم درست‌نمایی $\\log p(\\mathcal{X} \\mid \\boldsymbol{\\theta}) = \\sum_{n=1}^N \\log \\sum_{k=1}^K \\pi_k \\mathcal{N}(\\mathbf{x}_n \\mid \\boldsymbol{\\mu}_k, \\boldsymbol{\\Sigma}_k)$ شامل یک جمع *درون* لگاریتم است، بیشینه‌سازی به شکل بسته ممکن نیست. صفر قرار دادن مشتق‌ها مفهوم **مسئولیت‌ها (Responsibilities)** $r_{nk} = p(z_n = k \\mid \\mathbf{x}_n)$ را تعریف می‌کند:',
      },
      'ch11-thm-em': {
        title: 'الگوریتم امید-بیشینه‌سازی (Expectation-Maximization / EM) و ELBO',
        paragraphs: [
          'با اعمال نامساوی جنسن روی هر توزیع تغییری (Variational Distribution) $q(\\mathbf{z})$، لگاریتم درست‌نمایی حاشیه‌ای توسط **حد پایین شواهد (Evidence Lower Bound / ELBO)** $\\mathcal{L}(q, \\boldsymbol{\\theta})$ کران‌دار می‌شود:',
        ],
      },
      'ch11-list-em': {
        items: [
          '**گام امید (E-step)**: با ثابت نگه داشتن $\\boldsymbol{\\theta}$، قرار دادن $q(z_n = k) = r_{nk}$ باعث صفر شدن واگرایی KL شده و ELBO را دقیقاً بر لگاریتم درست‌نمایی منطبق می‌کند.',
          '**گام بیشینه‌سازی (M-step)**: با ثابت نگه داشتن $r_{nk}$، پارامترهای $\\boldsymbol{\\mu}_k$، $\\boldsymbol{\\Sigma}_k$ و $\\pi_k = N_k / N$ ($N_k = \\sum_n r_{nk}$) به شکل بسته برای بیشینه‌کردن ELBO به‌روز می‌شوند که غیرنزولی بودن لگاریتم درست‌نمایی را تضمین می‌کند.',
        ],
      },
      'ch11-ex-1': {
        title: 'به‌روزرسانی گام M برای وزن‌های اختلاط',
        prompt: [
          'تحقیق کنید چرا در گام M، به‌روزرسانی ضرایب اختلاط برابر $\\pi_k^{\\text{new}} = \\frac{1}{N} \\sum_{n=1}^N r_{nk}$ است.',
        ],
        hint: [
          'عبارت $\\sum_{n=1}^N \\sum_{k=1}^K r_{nk} \\log \\pi_k + \\lambda(\\sum_{k=1}^K \\pi_k - 1)$ را نسبت به $\\pi_k$ بیشینه کنید.',
        ],
        solution: [
          'مشتق‌گیری نسبت به $\\pi_k$ نتیجه می‌دهد $\\frac{\\sum_n r_{nk}}{\\pi_k} + \\lambda = 0 \\implies \\sum_n r_{nk} = -\\lambda \\pi_k$. با جمع بستن روی $k$ و استفاده از $\\sum_k \\pi_k = 1$ و $\\sum_k r_{nk} = 1$ به $-\\lambda = N$ می‌رسیم، پس $\\pi_k^{\\text{new}} = \\frac{N_k}{N}$.',
        ],
      },
    },
  },

  'ch-12-svm': {
    partLabel: 'بخش دوم · مسائل محوری یادگیری ماشین',
    title: 'دسته‌بندی با ماشین‌های بردار پشتیبان (SVM)',
    subtitle: 'ابرصفحه‌های جداکننده، حاشیه بیشینه، مسئله دوگان و ترفند کرنل',
    summary:
      'ساخت دسته‌بندهای دودویی به صورت هندسی از طریق بیشینه‌سازی حاشیه اطراف ابرصفحه جداکننده، بهره‌گیری از دوگانگی لاگرانژ و کرنل‌های معین مثبت برای مرزهای غیرخطی.',
    sections: {
      'sec-12-1': { title: 'ابرصفحه‌های جداکننده و حاشیه بیشینه (Maximum Margin)' },
      'sec-12-2': { title: 'SVM با حاشیه نرم (Soft-Margin) و زیان لولا (Hinge Loss)' },
      'sec-12-3': { title: 'ماشین بردار پشتیبان دوگان (Dual SVM)' },
      'sec-12-4': { title: 'کرنل‌ها (Kernels) و تمرین‌ها' },
    },
    blocks: {
      'ch12-p1': {
        text: 'برای برچسب‌های دودویی $y_n \\in \\{-1, +1\\}$، یک ابرصفحه آفین $\\{\\mathbf{x} \\in \\mathbb{R}^D : \\mathbf{w}^\\top \\mathbf{x} + b = 0\\}$ دو کلاس خطی‌جداپذیر را زمانی تفکیک می‌کند که $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) \\ge 1$. نرمال‌سازی حاشیه تابعی به $1$ باعث می‌شود نزدیک‌ترین نقاط—یعنی **بردارهای پشتیبان (Support Vectors)**—در فاصله هندسی $r = \\frac{1}{\\|\\mathbf{w}\\|_2}$ از مرز قرار بگیرند.',
      },
      'ch12-fig-svm': {
        caption: 'ابرصفحه حاشیه بیشینه $\\mathbf{w}^\\top \\mathbf{x} + b = 0$ به عرض حاشیه کل $\\frac{2}{\\|\\mathbf{w}\\|}$ دست می‌یابد که صرفاً توسط بردارهای پشتیبان روی خطوط حاشیه تعیین می‌شود.',
      },
      'ch12-p-hinge': {
        text: 'متغیرهای کمکی نامنفی (Slack Variables) $\\xi_n$ نقض کنترل‌شده حاشیه را برای داده‌های غیرجداپذیر مجاز می‌سازند که معادل کمینه‌سازی **زیان لولا (Hinge Loss)** تنظیم‌شده $\\max(0, 1 - y_n f(\\mathbf{x}_n))$ است.',
      },
      'ch12-thm-dual': {
        title: 'فرمول‌بندی دوگان SVM و بسط نمایشگر',
        paragraphs: [
          'با اعمال دوگانگی لاگرانژ و شرط ایستایی KKT داریم $\\mathbf{w} = \\sum_{n=1}^N \\alpha_n y_n \\mathbf{x}_n$ و بهینه‌سازی به یک برنامه درجه دوم مقعر صرفاً بر حسب ضرب‌های داخلی $\\langle \\mathbf{x}_i, \\mathbf{x}_j \\rangle$ تبدیل می‌شود:',
        ],
      },
      'ch12-def-kernel': {
        title: 'کرنل معین مثبت و ترفند کرنل (Kernel Trick)',
        paragraphs: [
          'جایگزینی $\\langle \\mathbf{x}_i, \\mathbf{x}_j \\rangle$ در فرم دوگان SVM با یک **کرنل (Kernel)** متقارن نیمه‌معین مثبت $k(\\mathbf{x}_i, \\mathbf{x}_j) = \\langle \\phi(\\mathbf{x}_i), \\phi(\\mathbf{x}_j) \\rangle$—مانند کرنل گاؤسی RBF برابر $k(\\mathbf{x}, \\mathbf{x}\') = \\exp(-\\frac{\\|\\mathbf{x} - \\mathbf{x}\'\\|^2}{2\\ell^2})$—مرزهای تصمیم غیرخطی را بدون نیاز به محاسبه صریح نگاشت $\\phi(\\mathbf{x})$ یاد می‌گیرد.',
        ],
      },
      'ch12-ex-1': {
        title: 'تنکی بردارهای پشتیبان از طریق شرایط KKT',
        prompt: [
          'در یک SVM حاشیه نرم، درباره ضریب $\\alpha_n$ برای یک داده آموزشی که کاملاً بیرون از حاشیه قرار دارد ($y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) > 1$) چه نتیجه‌ای می‌گیریم؟',
        ],
        hint: [
          'شرط لغزش مکمل $\\alpha_n(y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) - 1 + \\xi_n) = 0$ و مقدار $\\xi_n = 0$ را بررسی کنید.',
        ],
        solution: [
          'از آن‌جا که $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) > 1$ است، متغیر کمکی باید $\\xi_n = 0$ باشد (در غیر این صورت کاهش $\\xi_n$ تابع هدف اولیه را کم می‌کند). بنابراین $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) - 1 + \\xi_n > 0$ بوده و لغزش مکمل حکم می‌کند $\\alpha_n = 0$: نقاط بیرون حاشیه هیچ تأثیری بر $\\mathbf{w}$ ندارند.',
        ],
      },
    },
  },

  references: {
    partLabel: 'بخش پایانی (Back Matter)',
    title: 'منابع و مراجع (References)',
    subtitle: 'کتاب‌های مرجع بنیادین، تک‌نگاشت‌ها و مقالات پژوهشی استنادشده در کتاب',
    summary:
      'ادبیات اصلی در حوزه‌های جبر خطی، محاسبات ماتریسی، بهینه‌سازی محدب، آمار بیزی و نظریه یادگیری آماری.',
    sections: {
      'sec-refs-math': { title: 'مراجع مبانی ریاضی (Mathematical Foundations Literature)' },
      'sec-refs-ml': { title: 'مراجع یادگیری ماشین و مدل‌سازی احتمالاتی' },
    },
    blocks: {
      'ref-math-list': {
        items: [
          '**Axler, S.** (2015). *Linear Algebra Done Right* (3rd ed.). Springer — نگرش مفهومی بدون وابستگی به پایه در فضاهای برداری و عملگرهای خطی.',
          '**Strang, G.** (2016). *Introduction to Linear Algebra* (5th ed.). Wellesley-Cambridge Press — چهار زیرفضای بنیادین، حذف گاؤسی و SVD.',
          '**Golub, G. H., & Van Loan, C. F.** (2013). *Matrix Computations* (4th ed.). Johns Hopkins University Press — پایداری عددی، چولسکی، QR و الگوریتم‌های SVD.',
          '**Boyd, S., & Vandenberghe, L.** (2004). *Convex Optimization*. Cambridge University Press — مجموعه‌های محدب، دوگانگی لاگرانژ و شرایط KKT.',
          '**Nocedal, J., & Wright, S. J.** (2006). *Numerical Optimization* (2nd ed.). Springer — جستجوی خطی، کاهش گرادیان، روش‌های شبه‌نیوتن و بهینه‌سازی مقید.',
        ],
      },
      'ref-ml-list': {
        items: [
          '**Bishop, C. M.** (2006). *Pattern Recognition and Machine Learning*. Springer — مدل‌های احتمالاتی، مدل‌های گرافیکی، EM، PCA و روش‌های کرنل.',
          '**Murphy, K. P.** (2012). *Machine Learning: A Probabilistic Perspective*. MIT Press — پوشش جامع آماری استنتاج و مدل‌های گرافیکی.',
          '**Hastie, T., Tibshirani, R., & Friedman, J.** (2009). *The Elements of Statistical Learning* (2nd ed.). Springer — روش‌های خطی، تنظیم‌سازی و SVM.',
          '**MacKay, D. J. C.** (2003). *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press — استنتاج بیزی، آنتروپی و روش‌های تغییری.',
          '**Schölkopf, B., & Smola, A. J.** (2002). *Learning with Kernels*. MIT Press — فضاهای هیلبرت کرنل بازتولیدکننده (RKHS) و ماشین‌های بردار پشتیبان.',
        ],
      },
    },
  },

  'book-index': {
    partLabel: 'بخش پایانی (Back Matter)',
    title: 'نمایه موضوعی (Index)',
    subtitle: 'فهرست ارجاع‌دار مفاهیم کلیدی، قضایا و روش‌ها',
    summary:
      'راهنمای موضوعی که مفاهیم اصلی را مستقیماً به فصل‌ها و بخش‌های تعریف و کاربرد آن‌ها متصل می‌کند.',
    sections: {
      'sec-index-a-l': { title: 'مفاهیم A–L' },
      'sec-index-m-z': { title: 'مفاهیم M–Z' },
    },
    blocks: {
      'idx-al-table': {
        headers: ['اصطلاح (Term)', 'مرجع در کتاب'],
        rows: [
          ['فضا و زیرفضای آفین (Affine Space)', '[فصل ۲ · بخش ۲.۸](#ch-2-linear-algebra/sec-2-8)'],
          ['مشتق‌گیری خودکار و پس‌انتشار (Backpropagation)', '[فصل ۵ · بخش ۵.۶](#ch-5-vector-calculus/sec-5-6)'],
          ['پایه و بُعد (Basis & Dimension)', '[فصل ۲ · بخش ۲.۶](#ch-2-linear-algebra/sec-2-6)'],
          ['قضیه بیز (Bayes’ Theorem)', '[فصل ۶ · بخش ۶.۳](#ch-6-probability/sec-6-3)'],
          ['رگرسیون خطی بیزی (Bayesian Linear Regression)', '[فصل ۹ · بخش ۹.۳](#ch-9-linear-regression/sec-9-3)'],
          ['قاعده زنجیره‌ای چندمتغیره (Chain Rule)', '[فصل ۵ · بخش ۵.۳](#ch-5-vector-calculus/sec-5-3)'],
          ['تجزیه چولسکی (Cholesky Decomposition)', '[فصل ۴ · بخش ۴.۳](#ch-4-matrix-decompositions/sec-4-3)'],
          ['تابع محدب و نامساوی جنسن (Convexity & Jensen)', '[فصل ۷ · بخش ۷.۳](#ch-7-continuous-optimization/sec-7-3)'],
          ['ماتریس کوواریانس (Covariance Matrix)', '[فصل ۶ · بخش ۶.۴](#ch-6-probability/sec-6-4)'],
          ['اعتبارسنجی متقابل و انتخاب مدل (Cross-Validation)', '[فصل ۸ · بخش ۸.۶](#ch-8-models-meet-data/sec-8-6)'],
          ['دترمینان و اَثر (Determinant & Trace)', '[فصل ۴ · بخش ۴.۱](#ch-4-matrix-decompositions/sec-4-1)'],
          ['مقادیر و بردارهای ویژه (Eigenvalues & Eigenvectors)', '[فصل ۴ · بخش ۴.۲](#ch-4-matrix-decompositions/sec-4-2)'],
          ['کمینه‌سازی ریسک تجربی (ERM)', '[فصل ۸ · بخش ۸.۲](#ch-8-models-meet-data/sec-8-2)'],
          ['الگوریتم امید-بیشینه‌سازی (EM)', '[فصل ۱۱ · بخش ۱۱.۳](#ch-11-gmm/sec-11-3)'],
          ['خانواده نمایی و هم‌یوغی (Exponential Family)', '[فصل ۶ · بخش ۶.۶](#ch-6-probability/sec-6-6)'],
          ['توزیع گاؤسی چندمتغیره (Gaussian Distribution)', '[فصل ۶ · بخش ۶.۵](#ch-6-probability/sec-6-5)'],
          ['مدل مخلوط گاؤسی (GMM)', '[فصل ۱۱ · بخش ۱۱.۱](#ch-11-gmm/sec-11-1)'],
          ['حذف گاؤسی و ترفند منفی-۱ (Gaussian Elimination)', '[فصل ۲ · بخش ۲.۳](#ch-2-linear-algebra/sec-2-3)'],
          ['کاهش گرادیان و مومنتوم (Gradient Descent)', '[فصل ۷ · بخش ۷.۱](#ch-7-continuous-optimization/sec-7-1)'],
          ['متعامدسازی گرام-اشمیت (Gram-Schmidt)', '[فصل ۳ · بخش ۳.۸](#ch-3-analytic-geometry/sec-3-8)'],
          ['مدل‌های گرافیکی جهت‌دار (Directed Graphical Models)', '[فصل ۸ · بخش ۸.۵](#ch-8-models-meet-data/sec-8-5)'],
          ['هسین و سری تیلور (Hessian & Taylor Series)', '[فصل ۵ · بخش ۵.۷](#ch-5-vector-calculus/sec-5-7)'],
          ['ضرب داخلی و کوشی-شوارتز (Inner Product)', '[فصل ۳ · بخش ۳.۲](#ch-3-analytic-geometry/sec-3-2)'],
          ['ماتریس ژاکوبین (Jacobian Matrix)', '[فصل ۵ · بخش ۵.۳](#ch-5-vector-calculus/sec-5-3)'],
          ['ترفند کرنل (Kernel Trick)', '[فصل ۱۲ · بخش ۱۲.۴](#ch-12-svm/sec-12-4)'],
          ['شرایط KKT و دوگانگی لاگرانژ', '[فصل ۷ · بخش ۷.۲](#ch-7-continuous-optimization/sec-7-2)'],
          ['استقلال خطی و رتبه (Linear Independence & Rank)', '[فصل ۲ · بخش ۲.۵](#ch-2-linear-algebra/sec-2-5)'],
          ['نگاشت خطی (Linear Mapping)', '[فصل ۲ · بخش ۲.۷](#ch-2-linear-algebra/sec-2-7)'],
        ],
      },
      'idx-mz-table': {
        headers: ['اصطلاح (Term)', 'مرجع در کتاب'],
        rows: [
          ['تخمین بیشینه پسین (MAP)', '[فصل ۸ · بخش ۸.۳](#ch-8-models-meet-data/sec-8-3)'],
          ['تخمین درست‌نمایی بیشینه (MLE)', '[فصل ۹ · بخش ۹.۲](#ch-9-linear-regression/sec-9-2)'],
          ['نُرم‌های منهتن، اقلیدسی و $\\ell_p$', '[فصل ۳ · بخش ۳.۱](#ch-3-analytic-geometry/sec-3-1)'],
          ['متمم متعامد و تصویربرداری (Orthogonal Projections)', '[فصل ۳ · بخش ۳.۶](#ch-3-analytic-geometry/sec-3-6)'],
          ['پایه یکه‌متعامد (ONB)', '[فصل ۳ · بخش ۳.۵](#ch-3-analytic-geometry/sec-3-5)'],
          ['بیش‌برازش و تنظیم‌سازی (Overfitting & Regularization)', '[فصل ۹ · بخش ۹.۲](#ch-9-linear-regression/sec-9-2)'],
          ['تحلیل مؤلفه‌های اصلی (PCA)', '[فصل ۱۰ · بخش ۱۰.۱](#ch-10-pca/sec-10-1)'],
          ['PCA احتمالاتی (PPCA)', '[فصل ۱۰ · بخش ۱۰.۴](#ch-10-pca/sec-10-4)'],
          ['فضای احتمال و متغیر تصادفی (Probability Space)', '[فصل ۶ · بخش ۶.۱](#ch-6-probability/sec-6-1)'],
          ['قضیه رتبه-پوچی (Rank-Nullity Theorem)', '[فصل ۲ · بخش ۲.۷](#ch-2-linear-algebra/sec-2-7)'],
          ['چرخش‌ها (Rotations)', '[فصل ۳ · بخش ۳.۹](#ch-3-analytic-geometry/sec-3-9)'],
          ['تجزیه مقادیر منفرد (SVD)', '[فصل ۴ · بخش ۴.۵](#ch-4-matrix-decompositions/sec-4-5)'],
          ['حاشیه نرم و متغیرهای کمکی (Soft-Margin SVM)', '[فصل ۱۲ · بخش ۱۲.۲](#ch-12-svm/sec-12-2)'],
          ['قضیه طیفی (Spectral Theorem)', '[فصل ۴ · بخش ۴.۴](#ch-4-matrix-decompositions/sec-4-4)'],
          ['ماشین بردار پشتیبان (SVM)', '[فصل ۱۲ · بخش ۱۲.۱](#ch-12-svm/sec-12-1)'],
          ['اصول فضای برداری (Vector Space Axioms)', '[فصل ۲ · بخش ۲.۴](#ch-2-linear-algebra/sec-2-4)'],
        ],
      },
    },
  },
};
