import { Chapter } from '../types/book';

export const PART1_CHAPTERS_1_TO_4: Chapter[] = [
  {
    id: 'ch-1-introduction',
    slug: 'ch-1-introduction',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '1',
    title: 'Introduction and Motivation',
    subtitle: 'Finding words for intuition and building mathematical machinery for ML',
    summary:
      'Sets the stage for why machine learning relies on formal mathematical abstractions—data as vectors, learning as finding patterns, and the four core pillars of ML.',
    pdfPageStart: 19,
    pdfPageEnd: 26,
    readTimeMinutes: 8,
    sections: [
      {
        id: 'sec-1-1',
        number: '1.1',
        title: 'Finding Words for Intuition',
        pdfPage: 19,
        blocks: [
          {
            id: 'ch1-p1',
            type: 'paragraph',
            text: 'Machine learning is fundamentally concerned with designing algorithms that automatically extract meaningful structure from data. At first glance, terms like *data*, *model*, and *learning* feel intuitive: data consists of observed measurements, a model captures relationships among those measurements, and learning adjusts the model to agree with observations.',
          },
          {
            id: 'ch1-p2',
            type: 'paragraph',
            text: 'To turn intuition into reliable software, we need precise mathematical language. Representing an object as a point $\\mathbf{x} \\in \\mathbb{R}^D$ turns similarity into geometry, uncertainty into probability distributions, and parameter tuning into continuous optimization.',
          },
        ],
      },
      {
        id: 'sec-1-2',
        number: '1.2',
        title: 'Two Ways to Read This Book',
        pdfPage: 21,
        blocks: [
          {
            id: 'ch1-ways',
            type: 'paragraph',
            text: 'You can progress **bottom-up** from mathematical foundations (Chapters 2–7) toward machine learning applications (Chapters 8–12), or **top-down** by starting with a specific ML method in Part II and jumping backward into Part I whenever you encounter an unfamiliar concept such as eigenvalues, Jacobians, or Lagrange duality.',
          },
          {
            id: 'ch1-remark',
            type: 'callout',
            variant: 'remark',
            title: 'The Four Pillars of Mathematical Machine Learning',
            paragraphs: [
              'Nearly every classical and modern machine learning method decomposes cleanly into four mathematical ingredients: **Regression** (predicting continuous targets), **Dimensionality Reduction** (finding compact structure), **Density Estimation** (modeling data distributions), and **Classification** (separating discrete categories).',
            ],
          },
        ],
      },
      {
        id: 'sec-1-3',
        number: '1.3',
        title: 'Exercises and Further Practice',
        pdfPage: 25,
        blocks: [
          {
            id: 'ch1-ex-1',
            type: 'exercise',
            number: '1.1',
            title: 'Representing Structured Objects as Vectors',
            prompt: [
              'Suppose each grayscale image patch has resolution $28 \\times 28$ pixels with intensities in $[0, 1]$. Explain how to represent a dataset of $N = 1000$ patches in standard Euclidean vector and matrix notation used in this book.',
            ],
            hint: [
              'Flatten each 2D grid of pixels into a single column vector $\\mathbf{x}_n \\in \\mathbb{R}^D$, then stack the $N$ vectors into a design matrix.',
            ],
            solution: [
              'Each patch has $D = 28 \\times 28 = 784$ scalar intensities, so one image is represented as a column vector $\\mathbf{x}_n \\in \\mathbb{R}^{784}$. Stacking $N = 1000$ images as rows yields a data matrix $\\mathbf{X} \\in \\mathbb{R}^{1000 \\times 784}$ (or $\\mathbb{R}^{784 \\times 1000}$ when stacked as columns).',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-2-linear-algebra',
    slug: 'ch-2-linear-algebra',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '2',
    title: 'Linear Algebra',
    subtitle: 'Systems of linear equations, matrices, vector spaces, and linear mappings',
    summary:
      'Establishes the algebraic backbone of machine learning: solving linear systems via Gaussian elimination, matrix inverses, vector spaces, basis and rank, linear mappings, and affine spaces.',
    pdfPageStart: 27,
    pdfPageEnd: 79,
    readTimeMinutes: 32,
    sections: [
      {
        id: 'sec-2-1',
        number: '2.1',
        title: 'Systems of Linear Equations',
        pdfPage: 28,
        blocks: [
          {
            id: 'ch2-p1',
            type: 'paragraph',
            text: 'Systems of linear equations play a central role in linear algebra and underpin regression, signal reconstruction, and circuit equilibrium. Given real coefficients $a_{ij}$ and targets $b_i$, we seek unknowns $x_1, \\dots, x_n \\in \\mathbb{R}$ satisfying $m$ simultaneous equations:',
          },
          {
            id: 'ch2-eq-sys',
            type: 'math',
            latex: '\\begin{aligned} a_{11}x_1 + a_{12}x_2 + \\dots + a_{1n}x_n &= b_1 \\\\ &\\;\\vdots \\\\ a_{m1}x_1 + a_{m2}x_2 + \\dots + a_{mn}x_n &= b_m \\end{aligned}',
            label: '(2.1)',
          },
          {
            id: 'ch2-p2',
            type: 'paragraph',
            text: 'A linear system can have **no solution**, **exactly one solution**, or **infinitely many solutions**. Geometrically in $\\mathbb{R}^2$ or $\\mathbb{R}^3$, each equation defines a line or plane, and the solution set is the intersection of all such hyperplanes.',
          },
        ],
      },
      {
        id: 'sec-2-2',
        number: '2.2',
        title: 'Matrices',
        pdfPage: 31,
        blocks: [
          {
            id: 'ch2-def-matrix',
            type: 'callout',
            variant: 'definition',
            number: '2.1',
            title: 'Matrix & Matrix Multiplication',
            paragraphs: [
              'With $m, n \\in \\mathbb{N}$, a real-valued $(m, n)$-matrix $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ is an $m$-tuple of $n$-tuples arranged in $m$ rows and $n$ columns. For $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ and $\\mathbf{B} \\in \\mathbb{R}^{n \\times k}$, the product $\\mathbf{C} = \\mathbf{A}\\mathbf{B} \\in \\mathbb{R}^{m \\times k}$ has entries:',
            ],
            mathBlocks: [
              {
                latex: 'c_{ij} = \\sum_{l=1}^{n} a_{il} b_{lj}, \\quad i = 1, \\dots, m, \\; j = 1, \\dots, k',
                label: '(2.13)',
              },
            ],
          },
          {
            id: 'ch2-def-inverse',
            type: 'callout',
            variant: 'definition',
            number: '2.3',
            title: 'Inverse and Transpose',
            paragraphs: [
              'A square matrix $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ is **invertible** (regular/nonsingular) if there exists $\\mathbf{B} \\in \\mathbb{R}^{n \\times n}$ such that $\\mathbf{A}\\mathbf{B} = \\mathbf{I}_n = \\mathbf{B}\\mathbf{A}$, written $\\mathbf{B} = \\mathbf{A}^{-1}$. The **transpose** $\\mathbf{A}^\\top \\in \\mathbb{R}^{n \\times m}$ satisfies $(\\mathbf{A}^\\top)_{ij} = A_{ji}$. If $\\mathbf{A} = \\mathbf{A}^\\top$, $\\mathbf{A}$ is **symmetric**.',
            ],
          },
        ],
      },
      {
        id: 'sec-2-3',
        number: '2.3',
        title: 'Solving Systems of Linear Equations',
        pdfPage: 36,
        blocks: [
          {
            id: 'ch2-p3',
            type: 'paragraph',
            text: 'Writing a linear system compactly as $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$, we find the general solution as the sum of a **particular solution** $\\mathbf{x}_p$ (satisfying $\\mathbf{A}\\mathbf{x}_p = \\mathbf{b}$) and all **homogeneous solutions** $\\mathbf{x}_h$ (satisfying $\\mathbf{A}\\mathbf{x}_h = \\mathbf{0}$).',
          },
          {
            id: 'ch2-remark-minus1',
            type: 'callout',
            variant: 'remark',
            title: 'Gaussian Elimination, RREF, and the Minus-1 Trick',
            paragraphs: [
              'Elementary row operations (swapping rows, scaling by $\\lambda \\neq 0$, adding a scalar multiple of one row to another) preserve the solution set and reduce $[\\mathbf{A} \\mid \\mathbf{b}]$ to **reduced row-echelon form (RREF)**. To read off the kernel of an $m \\times n$ RREF matrix quickly, the **Minus-1 Trick** inserts rows containing $-1$ on missing pivot diagonals so the non-pivot columns directly give a basis for $\\ker(\\mathbf{A})$.',
            ],
          },
        ],
      },
      {
        id: 'sec-2-4',
        number: '2.4',
        title: 'Vector Spaces',
        pdfPage: 44,
        blocks: [
          {
            id: 'ch2-def-vs',
            type: 'callout',
            variant: 'definition',
            number: '2.9',
            title: 'Real Vector Space',
            paragraphs: [
              'A real-valued vector space $V = (\\mathcal{V}, +, \\cdot)$ is a set $\\mathcal{V}$ equipped with vector addition $+: \\mathcal{V} \\times \\mathcal{V} \\to \\mathcal{V}$ and scalar multiplication $\\cdot: \\mathbb{R} \\times \\mathcal{V} \\to \\mathcal{V}$ such that $(\\mathcal{V}, +)$ is an Abelian group, scalar multiplication distributes over vector and scalar addition, $\\lambda(\\psi \\mathbf{x}) = (\\lambda\\psi)\\mathbf{x}$, and $1 \\cdot \\mathbf{x} = \\mathbf{x}$.',
            ],
          },
          {
            id: 'ch2-def-subspace',
            type: 'callout',
            variant: 'definition',
            number: '2.10',
            title: 'Vector Subspace',
            paragraphs: [
              'A nonempty subset $U \\subseteq V$ is a **vector subspace** if $U$ contains $\\mathbf{0}$ and is closed under addition ($\\mathbf{x}, \\mathbf{y} \\in U \\implies \\mathbf{x} + \\mathbf{y} \\in U$) and scalar multiplication ($\\lambda \\in \\mathbb{R}, \\mathbf{x} \\in U \\implies \\lambda \\mathbf{x} \\in U$).',
            ],
          },
        ],
      },
      {
        id: 'sec-2-5',
        number: '2.5',
        title: 'Linear Independence',
        pdfPage: 48,
        blocks: [
          {
            id: 'ch2-def-linind',
            type: 'callout',
            variant: 'definition',
            number: '2.11',
            title: 'Linear Independence',
            paragraphs: [
              'Vectors $\\mathbf{x}_1, \\dots, \\mathbf{x}_k \\in V$ are **linearly independent** if the only solution to the homogeneous equation',
            ],
            mathBlocks: [
              {
                latex: '\\sum_{i=1}^{k} \\lambda_i \\mathbf{x}_i = \\mathbf{0}',
                label: '(2.66)',
              },
            ],
          },
          {
            id: 'ch2-fig-subspace',
            type: 'figure',
            figureId: 'vectors-subspace',
            number: '2.1',
            caption: 'Two linearly independent vectors $\\mathbf{b}_1, \\mathbf{b}_2$ span $\\mathbb{R}^2$, whereas collinear vectors span only a 1D line.',
          },
        ],
      },
      {
        id: 'sec-2-6',
        number: '2.6',
        title: 'Basis and Rank',
        pdfPage: 53,
        blocks: [
          {
            id: 'ch2-def-basis',
            type: 'callout',
            variant: 'definition',
            number: '2.13',
            title: 'Generating Set, Span, and Basis',
            paragraphs: [
              'A set $\\mathcal{A} = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_k\\}$ is a **generating set** of $V$ if every $\\mathbf{v} \\in V$ can be written as a linear combination of $\\mathcal{A}$; the set of all such combinations is $\\operatorname{span}[\\mathcal{A}]$. A **basis** $B$ is a minimal generating set (equivalently, a maximal linearly independent subset of $V$). Every basis of a finite-dimensional vector space $V$ has the exact same cardinality, called the **dimension** $\\dim(V)$.',
            ],
          },
          {
            id: 'ch2-p-rank',
            type: 'paragraph',
            text: 'For any matrix $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$, the dimension of the column space equals the dimension of the row space and is defined as the **rank** $\\operatorname{rk}(\\mathbf{A}) \\le \\min(m, n)$.',
          },
        ],
      },
      {
        id: 'sec-2-7',
        number: '2.7',
        title: 'Linear Mappings',
        pdfPage: 58,
        blocks: [
          {
            id: 'ch2-def-linmap',
            type: 'callout',
            variant: 'definition',
            number: '2.15',
            title: 'Linear Mapping',
            paragraphs: [
              'A mapping $\\Phi: V \\to W$ is **linear** if for all $\\mathbf{x}, \\mathbf{y} \\in V$ and $\\lambda, \\psi \\in \\mathbb{R}$:',
            ],
            mathBlocks: [
              {
                latex: '\\Phi(\\lambda \\mathbf{x} + \\psi \\mathbf{y}) = \\lambda \\Phi(\\mathbf{x}) + \\psi \\Phi(\\mathbf{y})',
                label: '(2.86)',
              },
            ],
          },
          {
            id: 'ch2-thm-ranknullity',
            type: 'callout',
            variant: 'theorem',
            number: '2.24',
            title: 'Rank-Nullity Theorem',
            paragraphs: [
              'For a linear mapping $\\Phi: V \\to W$ between finite-dimensional vector spaces, the dimensions of the kernel $\\ker(\\Phi) = \\Phi^{-1}(\\mathbf{0})$ and image $\\operatorname{Im}(\\Phi) = \\Phi(V)$ satisfy:',
            ],
            mathBlocks: [
              {
                latex: '\\dim(\\ker(\\Phi)) + \\dim(\\operatorname{Im}(\\Phi)) = \\dim(V)',
                label: '(2.121)',
              },
            ],
          },
          {
            id: 'ch2-p-basischange',
            type: 'paragraph',
            text: 'Once bases $B$ of $V$ and $C$ of $W$ are chosen, any linear map $\\Phi$ is uniquely represented by a transformation matrix $\\mathbf{A}_\\Phi$. Under a basis change to $\\tilde{B}$ and $\\tilde{C}$ via invertible change-of-basis matrices $\\mathbf{S}$ and $\\mathbf{T}$, the matrix transforms as $\\tilde{\\mathbf{A}}_\\Phi = \\mathbf{T}^{-1} \\mathbf{A}_\\Phi \\mathbf{S}$.',
          },
        ],
      },
      {
        id: 'sec-2-8',
        number: '2.8',
        title: 'Affine Spaces & Exercises',
        pdfPage: 70,
        blocks: [
          {
            id: 'ch2-def-affine',
            type: 'callout',
            variant: 'definition',
            number: '2.25',
            title: 'Affine Subspace',
            paragraphs: [
              'Let $V$ be a vector space, $\\mathbf{x}_0 \\in V$ a support point, and $U \\subseteq V$ a vector subspace (the direction space). Then $L = \\mathbf{x}_0 + U = \\{\\mathbf{x}_0 + \\mathbf{u} : \\mathbf{u} \\in U\\}$ is an **affine subspace**. Unlike vector subspaces, affine subspaces need not pass through the origin.',
            ],
          },
          {
            id: 'ch2-ex-1',
            type: 'exercise',
            number: '2.5',
            title: 'Solving a System & Finding Kernel Basis',
            prompt: [
              'Find the set of all solutions to the linear system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ where:',
            ],
            math: '\\mathbf{A} = \\begin{bmatrix} 1 & 0 & 2 & 1 \\\\ 2 & 1 & 5 & 0 \\\\ 0 & 1 & 1 & -2 \\end{bmatrix}, \\quad \\mathbf{b} = \\begin{bmatrix} 3 \\\\ 5 \\\\ -1 \\end{bmatrix}',
            hint: [
              'Perform Gaussian elimination on the augmented matrix $[\\mathbf{A} \\mid \\mathbf{b}]$ to obtain reduced row-echelon form, then separate one particular solution from the null-space directions.',
            ],
            solution: [
              'Subtracting $2 \\times \\text{row } 1$ from $\\text{row } 2$ gives $[0, 1, 1, -2 \\mid -1]$, which is identical to $\\text{row } 3$. Eliminating $\\text{row } 3$ gives RREF with pivot columns $1$ and $2$ and free variables $x_3, x_4$. Setting $x_3 = x_4 = 0$ yields particular solution $\\mathbf{x}_p = [3, -1, 0, 0]^\\top$.',
            ],
            solutionMath: '\\mathbf{x} = \\begin{bmatrix} 3 \\\\ -1 \\\\ 0 \\\\ 0 \\end{bmatrix} + \\lambda_1 \\begin{bmatrix} -2 \\\\ -1 \\\\ 1 \\\\ 0 \\end{bmatrix} + \\lambda_2 \\begin{bmatrix} -1 \\\\ 2 \\\\ 0 \\\\ 1 \\end{bmatrix}, \\quad \\lambda_1, \\lambda_2 \\in \\mathbb{R}',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-3-analytic-geometry',
    slug: 'ch-3-analytic-geometry',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '3',
    title: 'Analytic Geometry',
    subtitle: 'Norms, inner products, lengths, angles, orthonormal bases, and projections',
    summary:
      'Adds geometric structure to abstract vector spaces so we can measure vector lengths, distances, angles, orthogonality, projections onto subspaces, and rotations.',
    pdfPageStart: 80,
    pdfPageEnd: 107,
    readTimeMinutes: 24,
    sections: [
      {
        id: 'sec-3-1',
        number: '3.1',
        title: 'Norms',
        pdfPage: 81,
        blocks: [
          {
            id: 'ch3-def-norm',
            type: 'callout',
            variant: 'definition',
            number: '3.1',
            title: 'Vector Norm',
            paragraphs: [
              'A **norm** on a vector space $V$ is a function $\\|\\cdot\\|: V \\to \\mathbb{R}$ satisfying for all $\\lambda \\in \\mathbb{R}$ and $\\mathbf{x}, \\mathbf{y} \\in V$:',
            ],
            mathBlocks: [
              {
                latex: '\\|\\lambda \\mathbf{x}\\| = |\\lambda|\\|\\mathbf{x}\\|, \\quad \\|\\mathbf{x} + \\mathbf{y}\\| \\le \\|\\mathbf{x}\\| + \\|\\mathbf{y}\\|, \\quad \\|\\mathbf{x}\\| \\ge 0 \\; (\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0})',
                label: '(3.1)',
              },
            ],
          },
          {
            id: 'ch3-p-norms',
            type: 'paragraph',
            text: 'Common examples in $\\mathbb{R}^n$ include the **Manhattan ($\ell_1$) norm** $\\|\\mathbf{x}\\|_1 = \\sum_{i=1}^n |x_i|$ and the **Euclidean ($\ell_2$) norm** $\\|\\mathbf{x}\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2} = \\sqrt{\\mathbf{x}^\\top \\mathbf{x}}$.',
          },
        ],
      },
      {
        id: 'sec-3-2',
        number: '3.2',
        title: 'Inner Products',
        pdfPage: 83,
        blocks: [
          {
            id: 'ch3-def-inner',
            type: 'callout',
            variant: 'definition',
            number: '3.3',
            title: 'Inner Product & Symmetric Positive Definite Matrices',
            paragraphs: [
              'An **inner product** $\\langle \\cdot, \\cdot \\rangle: V \\times V \\to \\mathbb{R}$ is a bilinear, symmetric, positive-definite mapping. In $\\mathbb{R}^n$, every inner product can be written as $\\langle \\mathbf{x}, \\mathbf{y} \\rangle = \\mathbf{x}^\\top \\mathbf{A} \\mathbf{y}$ for a unique **symmetric positive definite (SPD)** matrix $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ (satisfying $\\mathbf{x}^\\top \\mathbf{A} \\mathbf{x} > 0$ for all $\\mathbf{x} \\neq \\mathbf{0}$).',
            ],
          },
        ],
      },
      {
        id: 'sec-3-3',
        number: '3.3',
        title: 'Lengths and Distances',
        pdfPage: 86,
        blocks: [
          {
            id: 'ch3-p-dist',
            type: 'paragraph',
            text: 'Every inner product induces a norm via $\\|\\mathbf{x}\\| := \\sqrt{\\langle \\mathbf{x}, \\mathbf{x} \\rangle}$, and a metric distance $d(\\mathbf{x}, \\mathbf{y}) := \\|\\mathbf{x} - \\mathbf{y}\\|$. By the **Cauchy-Schwarz inequality**, $|\\langle \\mathbf{x}, \\mathbf{y} \\rangle| \\le \\|\\mathbf{x}\\| \\|\\mathbf{y}\\|$ always holds.',
          },
        ],
      },
      {
        id: 'sec-3-4',
        number: '3.4',
        title: 'Angles and Orthogonality',
        pdfPage: 87,
        blocks: [
          {
            id: 'ch3-eq-angle',
            type: 'math',
            latex: '\\cos\\omega = \\frac{\\langle \\mathbf{x}, \\mathbf{y} \\rangle}{\\|\\mathbf{x}\\|\\|\\mathbf{y}\\|}, \\qquad \\mathbf{x} \\perp \\mathbf{y} \\iff \\langle \\mathbf{x}, \\mathbf{y} \\rangle = 0',
            label: '(3.25)',
          },
          {
            id: 'ch3-def-orthmat',
            type: 'callout',
            variant: 'definition',
            number: '3.7',
            title: 'Orthogonal Matrix',
            paragraphs: [
              'A square matrix $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ is **orthogonal** if its columns are mutually orthonormal, meaning $\\mathbf{A}^\\top \\mathbf{A} = \\mathbf{I}_n = \\mathbf{A}\\mathbf{A}^\\top$, or equivalently $\\mathbf{A}^{-1} = \\mathbf{A}^\\top$. Orthogonal transformations preserve lengths and angles.',
            ],
          },
        ],
      },
      {
        id: 'sec-3-5',
        number: '3.5',
        title: 'Orthonormal Basis',
        pdfPage: 90,
        blocks: [
          {
            id: 'ch3-p-onb',
            type: 'paragraph',
            text: 'A basis $\\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$ of an $n$-dimensional inner product space is an **orthonormal basis (ONB)** if $\\langle \\mathbf{b}_i, \\mathbf{b}_j \\rangle = \\delta_{ij}$ ($1$ if $i=j$, $0$ otherwise). Any set of linearly independent vectors can be converted into an ONB via **Gram-Schmidt orthogonalization**.',
          },
        ],
      },
      {
        id: 'sec-3-6',
        number: '3.6',
        title: 'Orthogonal Complement',
        pdfPage: 92,
        blocks: [
          {
            id: 'ch3-p-comp',
            type: 'paragraph',
            text: 'For a subspace $U \\subseteq V$, the **orthogonal complement** $U^\\perp = \\{\\mathbf{v} \\in V : \\langle \\mathbf{v}, \\mathbf{u} \\rangle = 0 \\; \\forall \\mathbf{u} \\in U\\}$ satisfies $\\dim(U) + \\dim(U^\\perp) = \\dim(V)$ and allows every $\\mathbf{x} \\in V$ to be decomposed uniquely as $\\mathbf{x} = \\mathbf{u} + \\mathbf{u}^\\perp$.',
          },
        ],
      },
      {
        id: 'sec-3-7',
        number: '3.7',
        title: 'Inner Product of Functions',
        pdfPage: 93,
        blocks: [
          {
            id: 'ch3-p-func',
            type: 'paragraph',
            text: 'Inner products extend seamlessly to infinite-dimensional function spaces via integration: $\\langle u, v \\rangle = \\int_a^b u(x)v(x)\\,\\mathrm{d}x$, underpinning Fourier series and kernel methods.',
          },
        ],
      },
      {
        id: 'sec-3-8',
        number: '3.8',
        title: 'Orthogonal Projections',
        pdfPage: 94,
        blocks: [
          {
            id: 'ch3-fig-proj',
            type: 'figure',
            figureId: 'orthogonal-projection',
            number: '3.10',
            caption: 'Orthogonal projection $\\pi_U(\\mathbf{x})$ minimizes distance $\\|\\mathbf{x} - \\mathbf{u}\\|$ over $\\mathbf{u} \\in U$, leaving residual $\\mathbf{x} - \\pi_U(\\mathbf{x}) \\perp U$.',
          },
          {
            id: 'ch3-thm-proj',
            type: 'callout',
            variant: 'theorem',
            number: '3.9',
            title: 'Projection Matrix onto a General Subspace',
            paragraphs: [
              'Let $U = \\operatorname{span}[\\mathbf{b}_1, \\dots, \\mathbf{b}_m] \\subseteq \\mathbb{R}^n$ with basis matrix $\\mathbf{B} = [\\mathbf{b}_1, \\dots, \\mathbf{b}_m] \\in \\mathbb{R}^{n \\times m}$. Under the dot product, the orthogonal projection $\\pi_U(\\mathbf{x}) = \\mathbf{P}_\\pi \\mathbf{x}$ is given by:',
            ],
            mathBlocks: [
              {
                latex: '\\pi_U(\\mathbf{x}) = \\mathbf{B}(\\mathbf{B}^\\top \\mathbf{B})^{-1}\\mathbf{B}^\\top \\mathbf{x}, \\qquad \\mathbf{P}_\\pi^2 = \\mathbf{P}_\\pi',
                label: '(3.62)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-3-9',
        number: '3.9',
        title: 'Rotations & Exercises',
        pdfPage: 102,
        blocks: [
          {
            id: 'ch3-p-rot',
            type: 'paragraph',
            text: 'A **rotation** is an orthogonal linear transformation $\\mathbf{R}$ with $\\det(\\mathbf{R}) = +1$ (belonging to the special orthogonal group $SO(n)$). In $\\mathbb{R}^2$, a counterclockwise rotation by $\\theta$ has matrix $\\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}$.',
          },
          {
            id: 'ch3-ex-1',
            type: 'exercise',
            number: '3.8',
            title: 'Projection onto a 1D Line',
            prompt: [
              'Compute the orthogonal projection of $\\mathbf{x} = [1, 2, 2]^\\top$ onto the 1D subspace $U = \\operatorname{span}[[1, 1, 1]^\\top]$ using the dot product.',
            ],
            hint: [
              'For a 1D subspace spanned by $\\mathbf{b}$, use $\\pi_U(\\mathbf{x}) = \\frac{\\mathbf{b}^\\top \\mathbf{x}}{\\|\\mathbf{b}\\|^2} \\mathbf{b}$.',
            ],
            solution: [
              'Here $\\mathbf{b} = [1, 1, 1]^\\top$, so $\\mathbf{b}^\\top \\mathbf{x} = 1 + 2 + 2 = 5$ and $\\|\\mathbf{b}\\|^2 = 1^2 + 1^2 + 1^2 = 3$.',
            ],
            solutionMath: '\\pi_U(\\mathbf{x}) = \\frac{5}{3}\\begin{bmatrix}1 \\\\ 1 \\\\ 1\\end{bmatrix} = \\begin{bmatrix} 5/3 \\\\ 5/3 \\\\ 5/3 \\end{bmatrix}',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-4-matrix-decompositions',
    slug: 'ch-4-matrix-decompositions',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '4',
    title: 'Matrix Decompositions',
    subtitle: 'Determinants, eigenvalues, Cholesky, diagonalization, and SVD',
    summary:
      'Factorizes complex matrices into interpretable structural components: determinants, eigenvalues/eigenvectors, Cholesky for SPD matrices, spectral diagonalization, and the universal Singular Value Decomposition.',
    pdfPageStart: 108,
    pdfPageEnd: 145,
    readTimeMinutes: 30,
    sections: [
      {
        id: 'sec-4-1',
        number: '4.1',
        title: 'Determinant and Trace',
        pdfPage: 109,
        blocks: [
          {
            id: 'ch4-p1',
            type: 'paragraph',
            text: 'The **determinant** $\\det(\\mathbf{A})$ measures the signed volume scaling factor of the linear map $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$: $\\mathbf{A}$ is invertible if and only if $\\det(\\mathbf{A}) \\neq 0$. The **trace** $\\operatorname{tr}(\\mathbf{A}) = \\sum_{i=1}^n a_{ii}$ is invariant under cyclic permutations: $\\operatorname{tr}(\\mathbf{A}\\mathbf{B}\\mathbf{C}) = \\operatorname{tr}(\\mathbf{C}\\mathbf{A}\\mathbf{B})$.',
          },
        ],
      },
      {
        id: 'sec-4-2',
        number: '4.2',
        title: 'Eigenvalues and Eigenvectors',
        pdfPage: 114,
        blocks: [
          {
            id: 'ch4-def-eig',
            type: 'callout',
            variant: 'definition',
            number: '4.6',
            title: 'Eigenvalue and Eigenvector',
            paragraphs: [
              'Let $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$. Then $\\lambda \\in \\mathbb{R}$ is an **eigenvalue** of $\\mathbf{A}$ and $\\mathbf{x} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$ is a corresponding **eigenvector** if:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{A}\\mathbf{x} = \\lambda \\mathbf{x} \\iff (\\mathbf{A} - \\lambda\\mathbf{I}_n)\\mathbf{x} = \\mathbf{0}',
                label: '(4.22)',
              },
            ],
          },
          {
            id: 'ch4-p-eigprops',
            type: 'paragraph',
            text: 'Eigenvalues are roots of the characteristic polynomial $p_{\\mathbf{A}}(\\lambda) = \\det(\\mathbf{A} - \\lambda\\mathbf{I}_n) = 0$. Remarkably, $\\det(\\mathbf{A}) = \\prod_{i=1}^n \\lambda_i$ and $\\operatorname{tr}(\\mathbf{A}) = \\sum_{i=1}^n \\lambda_i$.',
          },
        ],
      },
      {
        id: 'sec-4-3',
        number: '4.3',
        title: 'Cholesky Decomposition',
        pdfPage: 123,
        blocks: [
          {
            id: 'ch4-thm-chol',
            type: 'callout',
            variant: 'theorem',
            number: '4.18',
            title: 'Cholesky Decomposition',
            paragraphs: [
              'Every symmetric, positive definite matrix $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ can be uniquely factored as $\\mathbf{A} = \\mathbf{L}\\mathbf{L}^\\top$, where $\\mathbf{L}$ is a lower-triangular matrix with strictly positive diagonal entries. Cholesky factorization is widely used to sample from multivariate Gaussians and solve SPD linear systems efficiently.',
            ],
          },
        ],
      },
      {
        id: 'sec-4-4',
        number: '4.4',
        title: 'Eigendecomposition and Diagonalization',
        pdfPage: 124,
        blocks: [
          {
            id: 'ch4-thm-spectral',
            type: 'callout',
            variant: 'theorem',
            number: '4.15',
            title: 'Spectral Theorem',
            paragraphs: [
              'If $\\mathbf{A} \\in \\mathbb{R}^{n \\times n}$ is **symmetric** ($\\mathbf{A} = \\mathbf{A}^\\top$), then all its eigenvalues are real and there exists an orthonormal basis of eigenvectors $\\mathbf{P} \\in \\mathbb{R}^{n \\times n}$ ($\\mathbf{P}^{-1} = \\mathbf{P}^\\top$) such that:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{A} = \\mathbf{P}\\mathbf{D}\\mathbf{P}^\\top',
                label: '(4.39)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-4-5',
        number: '4.5',
        title: 'Singular Value Decomposition',
        pdfPage: 128,
        blocks: [
          {
            id: 'ch4-thm-svd',
            type: 'callout',
            variant: 'theorem',
            number: '4.22',
            title: 'Singular Value Decomposition (SVD)',
            paragraphs: [
              'For **any** rectangular matrix $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ of rank $r$, there exist orthogonal matrices $\\mathbf{U} \\in \\mathbb{R}^{m \\times m}$ (left singular vectors) and $\\mathbf{V} \\in \\mathbb{R}^{n \\times n}$ (right singular vectors), and a diagonal-like matrix $\\boldsymbol{\\Sigma} \\in \\mathbb{R}^{m \\times n}$ with non-negative singular values $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$ such that:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{A} = \\mathbf{U}\\boldsymbol{\\Sigma}\\mathbf{V}^\\top = \\sum_{i=1}^{r} \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top',
                label: '(4.56)',
              },
            ],
          },
          {
            id: 'ch4-fig-svd',
            type: 'figure',
            figureId: 'svd-geometry',
            number: '4.7',
            caption: 'Geometric action of SVD: rotate/reflect via $\\mathbf{V}^\\top$, scale along axes by singular values $\\sigma_1, \\sigma_2$, then rotate via $\\mathbf{U}$.',
          },
        ],
      },
      {
        id: 'sec-4-6',
        number: '4.6',
        title: 'Matrix Approximation',
        pdfPage: 138,
        blocks: [
          {
            id: 'ch4-thm-eckart',
            type: 'callout',
            variant: 'theorem',
            number: '4.25',
            title: 'Eckart-Young Theorem',
            paragraphs: [
              'Truncating the SVD to its top $k < r$ singular triplets gives $\\hat{\\mathbf{A}}(k) = \\sum_{i=1}^k \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^\\top$, which is the globally optimal rank-$k$ approximation of $\\mathbf{A}$ minimizing both spectral and Frobenius norms: $\\|\\mathbf{A} - \\hat{\\mathbf{A}}(k)\\|_2 = \\sigma_{k+1}$.',
            ],
          },
        ],
      },
      {
        id: 'sec-4-7',
        number: '4.7',
        title: 'Matrix Phylogeny & Exercises',
        pdfPage: 141,
        blocks: [
          {
            id: 'ch4-p-phy',
            type: 'paragraph',
            text: 'All matrices admit an SVD; square matrices allow eigendecomposition when non-defective; symmetric matrices guarantee an orthogonal eigenbasis (Spectral Theorem); and symmetric positive definite matrices additionally admit Cholesky factorization $\\mathbf{L}\\mathbf{L}^\\top$.',
          },
          {
            id: 'ch4-ex-1',
            type: 'exercise',
            number: '4.3',
            title: 'Eigenvalues of a Symmetric $2 \\times 2$ Matrix',
            prompt: [
              'Find the eigenvalues and an orthonormal eigenbasis of $\\mathbf{A} = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$.',
            ],
            hint: [
              'Solve $\\det(\\mathbf{A} - \\lambda\\mathbf{I}_2) = (3 - \\lambda)^2 - 1 = 0$, then normalize each eigenvector.',
            ],
            solution: [
              'The characteristic equation $(3-\\lambda)^2 - 1 = 0$ yields $\\lambda_1 = 4$ and $\\lambda_2 = 2$. Substituting into $(\\mathbf{A} - \\lambda \\mathbf{I})\\mathbf{x} = \\mathbf{0}$ and normalizing gives unit orthogonal eigenvectors:',
            ],
            solutionMath: '\\mathbf{v}_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1 \\\\ 1\\end{bmatrix}, \\quad \\mathbf{v}_2 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1 \\\\ -1\\end{bmatrix}',
          },
        ],
      },
    ],
  },
];
