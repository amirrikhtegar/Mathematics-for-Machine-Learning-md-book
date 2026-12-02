import { Chapter } from '../types/book';
import { ACRONYMS_DATA, SYMBOLS_DATA } from './symbols';

export const FRONT_MATTER_CHAPTERS: Chapter[] = [
  {
    id: 'foreword',
    slug: 'foreword',
    part: 'front',
    partLabel: 'Front Matter',
    title: 'Foreword & Guide to the Book',
    subtitle: 'Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong',
    summary:
      'Why another book on machine learning? Overview of the book’s two-part structure, target audience personas, and how to read Part I and Part II.',
    pdfPageStart: 11,
    pdfPageEnd: 15,
    readTimeMinutes: 7,
    sections: [
      {
        id: 'sec-foreword-why',
        title: 'Why Another Book on Machine Learning?',
        pdfPage: 11,
        blocks: [
          {
            id: 'fw-p1',
            type: 'paragraph',
            text: 'Machine learning is the latest in a long line of attempts to distill human knowledge and reasoning into a form that is suitable for constructing machines and engineering automated systems. As machine learning becomes more ubiquitous and its software packages become easier to use, it is increasingly important to understand the underlying mathematical machinery rather than treating algorithms purely as black boxes.',
          },
          {
            id: 'fw-p2',
            type: 'paragraph',
            text: 'This book bridges the gap between high-level applied machine learning tutorials and advanced mathematical textbooks. We focus on the **fundamental mathematical pillars** of machine learning—linear algebra, analytic geometry, matrix decompositions, vector calculus, probability, and optimization—and then demonstrate how those exact tools power **four central machine learning problems**: linear regression, dimensionality reduction (PCA), density estimation (GMMs), and classification (SVMs).',
          },
          {
            id: 'fw-remark-edition',
            type: 'callout',
            variant: 'remark',
            title: 'Edition & Companion PDF',
            paragraphs: [
              'Published by Cambridge University Press (2020), updated draft dated January 15, 2024. Every chapter in this web reader includes direct page references to the companion PDF so you can inspect original page layouts, margin notes, and exercises at any time.',
            ],
          },
        ],
      },
      {
        id: 'sec-foreword-audience',
        title: 'Who Is the Target Audience?',
        pdfPage: 12,
        blocks: [
          {
            id: 'fw-aud-intro',
            type: 'paragraph',
            text: 'Using an analogy to music, there are at least three profiles of readers who benefit from mathematical foundations in machine learning:',
          },
          {
            id: 'fw-aud-list',
            type: 'list',
            items: [
              '**The Astute Listener**: Practitioners who use existing machine learning libraries and wish to understand why certain choices work, diagnose numerical failures, and interpret model assumptions critically.',
              '**The Experienced Artist**: Engineers and researchers adapting algorithms to new domains who need fluency in gradients, matrix factorizations, and probabilistic inference to customize objectives safely.',
              '**The Fledgling Composer**: Students and scientists aiming to invent new machine learning methods and derive rigorous bounds, estimators, and learning rules from first principles.',
            ],
          },
        ],
      },
      {
        id: 'sec-foreword-structure',
        title: 'How the Book Is Organized',
        pdfPage: 13,
        blocks: [
          {
            id: 'fw-org-1',
            type: 'paragraph',
            text: 'The textbook is split into two tightly coupled parts. **Part I (Chapters 1–7)** introduces mathematical concepts largely without distraction from machine learning applications, building notation and geometric intuition step by step. **Part II (Chapters 8–12)** puts those mathematical concepts to work directly.',
          },
          {
            id: 'fw-org-table',
            type: 'table',
            caption: 'Mapping Part I mathematical pillars to Part II machine learning methods',
            headers: ['ML Problem', 'Chapter', 'Primary Mathematical Foundations'],
            rows: [
              ['Linear Regression', 'Ch. 9', 'Linear Algebra (Ch. 2), Orthogonal Projections (Ch. 3), Calculus (Ch. 5), Gaussian Likelihood (Ch. 6)'],
              ['Dimensionality Reduction (PCA)', 'Ch. 10', 'Eigenvalues & SVD (Ch. 4), Projections (Ch. 3), Lagrange Multipliers (Ch. 7)'],
              ['Density Estimation (GMM)', 'Ch. 11', 'Probability & Bayes (Ch. 6), Jensen’s Inequality & Optimization (Ch. 7)'],
              ['Classification (SVM)', 'Ch. 12', 'Analytic Geometry & Hyperplanes (Ch. 3), Convex Duality & KKT (Ch. 7)'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'notation-symbols',
    slug: 'notation',
    part: 'front',
    partLabel: 'Front Matter',
    title: 'Notation, Symbols & Acronyms',
    subtitle: 'Standard mathematical conventions used throughout the book',
    summary:
      'Complete reference of scalar, vector, matrix, calculus, probability, and machine learning symbols alongside standard abbreviations.',
    pdfPageStart: 16,
    pdfPageEnd: 17,
    readTimeMinutes: 5,
    sections: [
      {
        id: 'sec-notation-conventions',
        title: 'Typographic Conventions',
        pdfPage: 16,
        blocks: [
          {
            id: 'not-p1',
            type: 'paragraph',
            text: 'Throughout *Mathematics for Machine Learning*, scalars are written in lowercase italics ($a, b, \\lambda$), column vectors in lowercase boldface ($\\mathbf{x}, \\mathbf{y}$), and matrices in uppercase boldface ($\\mathbf{A}, \\mathbf{B}$). Vector calculus uses **numerator layout** so the derivative of a scalar $f: \\mathbb{R}^D \\to \\mathbb{R}$ with respect to a column vector $\\mathbf{x} \\in \\mathbb{R}^D$ is a row vector $\\frac{\\mathrm{d}f}{\\mathrm{d}\\mathbf{x}} \\in \\mathbb{R}^{1 \\times D}$, matching standard chain-rule matrix multiplication.',
          },
        ],
      },
      {
        id: 'sec-notation-symbols-table',
        title: 'Table of Symbols',
        pdfPage: 16,
        blocks: [
          {
            id: 'not-sym-table',
            type: 'table',
            caption: 'Core mathematical notation (use the Symbol Drawer anytime with key N)',
            headers: ['Symbol', 'Name', 'Meaning'],
            rows: SYMBOLS_DATA.slice(0, 18).map((s) => [
              `$${s.latex}$`,
              s.name,
              `${s.meaning} ([${s.chapterLabel}](#${s.chapterId}/${s.sectionId}))`,
            ]),
          },
        ],
      },
      {
        id: 'sec-notation-acronyms-table',
        title: 'Abbreviations and Acronyms',
        pdfPage: 17,
        blocks: [
          {
            id: 'not-acr-table',
            type: 'table',
            caption: 'Standard machine learning and mathematical acronyms',
            headers: ['Acronym', 'Expansion', 'Primary Chapter'],
            rows: ACRONYMS_DATA.map((a) => [
              `**${a.acronym}**`,
              a.meaning,
              a.chapterId && a.chapterLabel ? `[${a.chapterLabel}](#${a.chapterId})` : 'General',
            ]),
          },
        ],
      },
    ],
  },
];

export const BACK_MATTER_CHAPTERS: Chapter[] = [
  {
    id: 'references',
    slug: 'references',
    part: 'back',
    partLabel: 'Back Matter',
    title: 'References',
    subtitle: 'Foundational textbooks, monographs, and research papers cited in the book',
    summary:
      'Key literature across linear algebra, matrix computations, convex optimization, Bayesian statistics, and statistical learning theory.',
    pdfPageStart: 405,
    pdfPageEnd: 415,
    readTimeMinutes: 6,
    sections: [
      {
        id: 'sec-refs-math',
        title: 'Mathematical Foundations Literature',
        pdfPage: 405,
        blocks: [
          {
            id: 'ref-math-list',
            type: 'list',
            items: [
              '**Axler, S.** (2015). *Linear Algebra Done Right* (3rd ed.). Springer — Basis-free conceptual treatment of vector spaces and linear operators.',
              '**Strang, G.** (2016). *Introduction to Linear Algebra* (5th ed.). Wellesley-Cambridge Press — Four fundamental subspaces, Gaussian elimination, and SVD.',
              '**Golub, G. H., & Van Loan, C. F.** (2013). *Matrix Computations* (4th ed.). Johns Hopkins University Press — Numerical stability, Cholesky, QR, and SVD algorithms.',
              '**Boyd, S., & Vandenberghe, L.** (2004). *Convex Optimization*. Cambridge University Press — Convex sets, Lagrange duality, KKT conditions, and interior-point methods.',
              '**Nocedal, J., & Wright, S. J.** (2006). *Numerical Optimization* (2nd ed.). Springer — Line search, gradient descent, quasi-Newton, and constrained methods.',
            ],
          },
        ],
      },
      {
        id: 'sec-refs-ml',
        title: 'Machine Learning & Probabilistic Modeling',
        pdfPage: 410,
        blocks: [
          {
            id: 'ref-ml-list',
            type: 'list',
            items: [
              '**Bishop, C. M.** (2006). *Pattern Recognition and Machine Learning*. Springer — Probabilistic models, graphical models, EM, PCA, and kernel methods.',
              '**Murphy, K. P.** (2012). *Machine Learning: A Probabilistic Perspective*. MIT Press — Comprehensive statistical treatment of inference and graphical models.',
              '**Hastie, T., Tibshirani, R., & Friedman, J.** (2009). *The Elements of Statistical Learning* (2nd ed.). Springer — Linear methods, regularization, and SVMs.',
              '**MacKay, D. J. C.** (2003). *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press — Bayesian inference, entropy, and variational methods.',
              '**Schölkopf, B., & Smola, A. J.** (2002). *Learning with Kernels*. MIT Press — Reproducing kernel Hilbert spaces and support vector machines.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'book-index',
    slug: 'index',
    part: 'back',
    partLabel: 'Back Matter',
    title: 'Index',
    subtitle: 'Cross-referenced index of key concepts, theorems, and methods',
    summary:
      'Alphabetical topic directory linking concepts directly to the chapters and sections where they are defined and applied.',
    pdfPageStart: 417,
    pdfPageEnd: 421,
    readTimeMinutes: 4,
    sections: [
      {
        id: 'sec-index-a-l',
        title: 'Concepts A–L',
        pdfPage: 417,
        blocks: [
          {
            id: 'idx-al-table',
            type: 'table',
            headers: ['Term', 'Chapter Reference'],
            rows: [
              ['Affine space & subspace', '[Ch. 2 · Sec. 2.8](#ch-2-linear-algebra/sec-2-8)'],
              ['Automatic differentiation & backpropagation', '[Ch. 5 · Sec. 5.6](#ch-5-vector-calculus/sec-5-6)'],
              ['Basis & dimension', '[Ch. 2 · Sec. 2.6](#ch-2-linear-algebra/sec-2-6)'],
              ['Bayes’ theorem', '[Ch. 6 · Sec. 6.3](#ch-6-probability/sec-6-3)'],
              ['Bayesian linear regression', '[Ch. 9 · Sec. 9.3](#ch-9-linear-regression/sec-9-3)'],
              ['Chain rule (multivariate)', '[Ch. 5 · Sec. 5.3](#ch-5-vector-calculus/sec-5-3)'],
              ['Cholesky decomposition', '[Ch. 4 · Sec. 4.3](#ch-4-matrix-decompositions/sec-4-3)'],
              ['Convex function & Jensen’s inequality', '[Ch. 7 · Sec. 7.3](#ch-7-continuous-optimization/sec-7-3)'],
              ['Covariance matrix', '[Ch. 6 · Sec. 6.4](#ch-6-probability/sec-6-4)'],
              ['Cross-validation & model selection', '[Ch. 8 · Sec. 8.6](#ch-8-models-meet-data/sec-8-6)'],
              ['Determinant & trace', '[Ch. 4 · Sec. 4.1](#ch-4-matrix-decompositions/sec-4-1)'],
              ['Eigenvalues & eigenvectors', '[Ch. 4 · Sec. 4.2](#ch-4-matrix-decompositions/sec-4-2)'],
              ['Empirical risk minimization', '[Ch. 8 · Sec. 8.2](#ch-8-models-meet-data/sec-8-2)'],
              ['Expectation maximization (EM)', '[Ch. 11 · Sec. 11.3](#ch-11-gmm/sec-11-3)'],
              ['Exponential family & conjugacy', '[Ch. 6 · Sec. 6.6](#ch-6-probability/sec-6-6)'],
              ['Gaussian distribution (multivariate)', '[Ch. 6 · Sec. 6.5](#ch-6-probability/sec-6-5)'],
              ['Gaussian mixture model (GMM)', '[Ch. 11 · Sec. 11.1](#ch-11-gmm/sec-11-1)'],
              ['Gaussian elimination & minus-1 trick', '[Ch. 2 · Sec. 2.3](#ch-2-linear-algebra/sec-2-3)'],
              ['Gradient descent & momentum', '[Ch. 7 · Sec. 7.1](#ch-7-continuous-optimization/sec-7-1)'],
              ['Gram-Schmidt orthogonalization', '[Ch. 3 · Sec. 3.8](#ch-3-analytic-geometry/sec-3-8)'],
              ['Graphical models (directed)', '[Ch. 8 · Sec. 8.5](#ch-8-models-meet-data/sec-8-5)'],
              ['Hessian & Taylor series', '[Ch. 5 · Sec. 5.7](#ch-5-vector-calculus/sec-5-7)'],
              ['Inner product & Cauchy-Schwarz', '[Ch. 3 · Sec. 3.2](#ch-3-analytic-geometry/sec-3-2)'],
              ['Jacobian matrix', '[Ch. 5 · Sec. 5.3](#ch-5-vector-calculus/sec-5-3)'],
              ['Kernel trick & Mercer kernels', '[Ch. 12 · Sec. 12.4](#ch-12-svm/sec-12-4)'],
              ['KKT conditions & Lagrange duality', '[Ch. 7 · Sec. 7.2](#ch-7-continuous-optimization/sec-7-2)'],
              ['Linear independence & rank', '[Ch. 2 · Sec. 2.5](#ch-2-linear-algebra/sec-2-5)'],
              ['Linear mapping & transformation matrix', '[Ch. 2 · Sec. 2.7](#ch-2-linear-algebra/sec-2-7)'],
            ],
          },
        ],
      },
      {
        id: 'sec-index-m-z',
        title: 'Concepts M–Z',
        pdfPage: 419,
        blocks: [
          {
            id: 'idx-mz-table',
            type: 'table',
            headers: ['Term', 'Chapter Reference'],
            rows: [
              ['Maximum a posteriori (MAP)', '[Ch. 8 · Sec. 8.3](#ch-8-models-meet-data/sec-8-3)'],
              ['Maximum likelihood estimation (MLE)', '[Ch. 9 · Sec. 9.2](#ch-9-linear-regression/sec-9-2)'],
              ['Norms (Manhattan, Euclidean, $\\ell_p$)', '[Ch. 3 · Sec. 3.1](#ch-3-analytic-geometry/sec-3-1)'],
              ['Orthogonal complement & projections', '[Ch. 3 · Sec. 3.6](#ch-3-analytic-geometry/sec-3-6)'],
              ['Orthonormal basis (ONB)', '[Ch. 3 · Sec. 3.5](#ch-3-analytic-geometry/sec-3-5)'],
              ['Overfitting & regularization', '[Ch. 9 · Sec. 9.2](#ch-9-linear-regression/sec-9-2)'],
              ['Principal component analysis (PCA)', '[Ch. 10 · Sec. 10.1](#ch-10-pca/sec-10-1)'],
              ['Probabilistic PCA', '[Ch. 10 · Sec. 10.7](#ch-10-pca/sec-10-7)'],
              ['Probability space & random variables', '[Ch. 6 · Sec. 6.1](#ch-6-probability/sec-6-1)'],
              ['Rank-nullity theorem', '[Ch. 2 · Sec. 2.7](#ch-2-linear-algebra/sec-2-7)'],
              ['Rotations & Givens matrices', '[Ch. 3 · Sec. 3.9](#ch-3-analytic-geometry/sec-3-9)'],
              ['Singular value decomposition (SVD)', '[Ch. 4 · Sec. 4.5](#ch-4-matrix-decompositions/sec-4-5)'],
              ['Soft-margin & slack variables', '[Ch. 12 · Sec. 12.2](#ch-12-svm/sec-12-2)'],
              ['Spectral theorem', '[Ch. 4 · Sec. 4.4](#ch-4-matrix-decompositions/sec-4-4)'],
              ['Support vector machine (SVM)', '[Ch. 12 · Sec. 12.1](#ch-12-svm/sec-12-1)'],
              ['Vector space axioms', '[Ch. 2 · Sec. 2.4](#ch-2-linear-algebra/sec-2-4)'],
            ],
          },
        ],
      },
    ],
  },
];
