import { Chapter } from '../types/book';

export const PART1_CHAPTERS_5_TO_7: Chapter[] = [
  {
    id: 'ch-5-vector-calculus',
    slug: 'ch-5-vector-calculus',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '5',
    title: 'Vector Calculus',
    subtitle: 'Gradients, Jacobians, matrix derivatives, backpropagation, and Taylor series',
    summary:
      'Develops differentiation rules for scalar-, vector-, and matrix-valued functions, laying the groundwork for backpropagation and second-order curvature approximations.',
    pdfPageStart: 146,
    pdfPageEnd: 181,
    readTimeMinutes: 27,
    sections: [
      {
        id: 'sec-5-1',
        number: '5.1',
        title: 'Differentiation of Univariate Functions',
        pdfPage: 147,
        blocks: [
          {
            id: 'ch5-p1',
            type: 'paragraph',
            text: 'For $f: \\mathbb{R} \\to \\mathbb{R}$, the derivative $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ measures the instantaneous slope and local linear approximation. Standard rules—sum, product, quotient, and the univariate chain rule $(f \\circ g)\'(x) = f\'(g(x))g\'(x)$—generalize cleanly to high-dimensional spaces.',
          },
        ],
      },
      {
        id: 'sec-5-2',
        number: '5.2',
        title: 'Partial Differentiation and Gradients',
        pdfPage: 151,
        blocks: [
          {
            id: 'ch5-def-grad',
            type: 'callout',
            variant: 'definition',
            number: '5.1',
            title: 'Gradient (Numerator Layout)',
            paragraphs: [
              'For a differentiable function $f: \\mathbb{R}^n \\to \\mathbb{R}$ mapping $\\mathbf{x} = [x_1, \\dots, x_n]^\\top$ to a scalar, the **gradient** is collected as a $1 \\times n$ row vector:',
            ],
            mathBlocks: [
              {
                latex: '\\nabla_{\\mathbf{x}} f = \\frac{\\mathrm{d}f}{\\mathrm{d}\\mathbf{x}} = \\begin{bmatrix} \\frac{\\partial f}{\\partial x_1} & \\frac{\\partial f}{\\partial x_2} & \\cdots & \\frac{\\partial f}{\\partial x_n} \\end{bmatrix} \\in \\mathbb{R}^{1 \\times n}',
                label: '(5.42)',
              },
            ],
          },
          {
            id: 'ch5-p-chain',
            type: 'paragraph',
            text: 'With numerator layout, the multivariable chain rule for $f(\\mathbf{x}(t))$ becomes a direct matrix product: $\\frac{\\mathrm{d}f}{\\mathrm{d}t} = \\frac{\\partial f}{\\partial \\mathbf{x}} \\frac{\\partial \\mathbf{x}}{\\partial t}$.',
          },
        ],
      },
      {
        id: 'sec-5-3',
        number: '5.3',
        title: 'Gradients of Vector-Valued Functions',
        pdfPage: 155,
        blocks: [
          {
            id: 'ch5-def-jac',
            type: 'callout',
            variant: 'definition',
            number: '5.2',
            title: 'Jacobian Matrix',
            paragraphs: [
              'For a vector-valued function $\\mathbf{f}: \\mathbb{R}^n \\to \\mathbb{R}^m$, the collection of all first-order partial derivatives forms the $m \\times n$ **Jacobian matrix** $\\mathbf{J}$:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{J} = \\frac{\\mathrm{d}\\mathbf{f}}{\\mathrm{d}\\mathbf{x}} = \\begin{bmatrix} \\frac{\\partial f_1}{\\partial x_1} & \\cdots & \\frac{\\partial f_1}{\\partial x_n} \\\\ \\vdots & \\ddots & \\vdots \\\\ \\frac{\\partial f_m}{\\partial x_1} & \\cdots & \\frac{\\partial f_m}{\\partial x_n} \\end{bmatrix} \\in \\mathbb{R}^{m \\times n}',
                label: '(5.58)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-5-4',
        number: '5.4',
        title: 'Gradients of Matrices',
        pdfPage: 162,
        blocks: [
          {
            id: 'ch5-p-matgrad',
            type: 'paragraph',
            text: 'When differentiating a matrix-valued mapping $\\mathbf{F}(\\mathbf{X})$ with respect to a matrix $\\mathbf{X} \\in \\mathbb{R}^{p \\times q}$, the derivative is a higher-order tensor unless vectorized. In practice, computing entrywise partial derivatives $\\frac{\\partial F_{ij}}{\\partial X_{kl}}$ or using trace identities preserves exact tensor dimensions without ambiguity.',
          },
        ],
      },
      {
        id: 'sec-5-5',
        number: '5.5',
        title: 'Useful Identities for Computing Gradients',
        pdfPage: 165,
        blocks: [
          {
            id: 'ch5-ident-table',
            type: 'table',
            caption: 'Essential matrix calculus identities (symmetric $\\mathbf{A}$ assumed in quadratic form)',
            headers: ['Expression', 'Derivative with respect to $\\mathbf{x}$ or $\\mathbf{X}$'],
            rows: [
              ['$\\frac{\\partial}{\\partial \\mathbf{x}}(\\mathbf{a}^\\top \\mathbf{x})$', '$\\mathbf{a}^\\top$'],
              ['$\\frac{\\partial}{\\partial \\mathbf{x}}(\\mathbf{x}^\\top \\mathbf{A} \\mathbf{x})$', '$2\\mathbf{x}^\\top \\mathbf{A}$ (for symmetric $\\mathbf{A}$)'],
              ['$\\frac{\\partial}{\\partial \\mathbf{X}}\\operatorname{tr}(\\mathbf{A}\\mathbf{X})$', '$\\mathbf{A}^\\top$'],
              ['$\\frac{\\partial}{\\partial \\mathbf{X}}\\log|\\det(\\mathbf{X})|$', '$(\\mathbf{X}^{-1})^\\top$'],
              ['$\\frac{\\partial}{\\partial \\mathbf{X}}(\\mathbf{X}^{-1})$', '$-\\mathbf{X}^{-1} (\\partial \\mathbf{X}) \\mathbf{X}^{-1}$'],
            ],
          },
        ],
      },
      {
        id: 'sec-5-6',
        number: '5.6',
        title: 'Backpropagation and Automatic Differentiation',
        pdfPage: 167,
        blocks: [
          {
            id: 'ch5-p-backprop',
            type: 'paragraph',
            text: 'Deep neural networks compose $K$ parametrized layers $\\mathbf{x}_k = f_k(\\mathbf{x}_{k-1}, \\boldsymbol{\\theta}_k)$ leading to a scalar loss $L$. **Reverse-mode automatic differentiation (backpropagation)** propagates sensitivity from the scalar output backward using vector-Jacobian products, computing gradients with respect to *all* parameter layers in a single backward pass.',
          },
          {
            id: 'ch5-eq-bp',
            type: 'math',
            latex: '\\frac{\\partial L}{\\partial \\boldsymbol{\\theta}_i} = \\frac{\\partial L}{\\partial \\mathbf{x}_K} \\frac{\\partial \\mathbf{x}_K}{\\partial \\mathbf{x}_{K-1}} \\cdots \\frac{\\partial \\mathbf{x}_{i+1}}{\\partial \\mathbf{x}_i} \\frac{\\partial \\mathbf{x}_i}{\\partial \\boldsymbol{\\theta}_i}',
            label: '(5.125)',
          },
        ],
      },
      {
        id: 'sec-5-7',
        number: '5.7',
        title: 'Higher-Order Derivatives',
        pdfPage: 172,
        blocks: [
          {
            id: 'ch5-p-hessian',
            type: 'paragraph',
            text: 'Collecting all second-order partial derivatives of a scalar function $f: \\mathbb{R}^n \\to \\mathbb{R}$ yields the $n \\times n$ **Hessian matrix** $\\mathbf{H}_{ij} = \\frac{\\partial^2 f}{\\partial x_i \\partial x_j}$. By Schwarz’s theorem, $\\mathbf{H}$ is symmetric whenever second partials are continuous.',
          },
        ],
      },
      {
        id: 'sec-5-8',
        number: '5.8',
        title: 'Linearization and Multivariate Taylor Series',
        pdfPage: 173,
        blocks: [
          {
            id: 'ch5-def-taylor',
            type: 'callout',
            variant: 'definition',
            number: '5.7',
            title: 'Multivariate Taylor Series',
            paragraphs: [
              'For a smooth function $f: \\mathbb{R}^n \\to \\mathbb{R}$, the second-order Taylor expansion around $\\mathbf{x}_0$ with step $\\boldsymbol{\\delta} = \\mathbf{x} - \\mathbf{x}_0$ is:',
            ],
            mathBlocks: [
              {
                latex: 'f(\\mathbf{x}_0 + \\boldsymbol{\\delta}) \\approx f(\\mathbf{x}_0) + (\\nabla f(\\mathbf{x}_0))\\boldsymbol{\\delta} + \\frac{1}{2}\\boldsymbol{\\delta}^\\top \\mathbf{H}(\\mathbf{x}_0)\\boldsymbol{\\delta}',
                label: '(5.146)',
              },
            ],
          },
          {
            id: 'ch5-ex-1',
            type: 'exercise',
            number: '5.4',
            title: 'Gradient of a Least-Squares Objective',
            prompt: [
              'Compute the gradient $\\frac{\\mathrm{d}L}{\\mathrm{d}\\boldsymbol{\\theta}}$ of the quadratic loss $L(\\boldsymbol{\\theta}) = \\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}\\|_2^2$.',
            ],
            hint: [
              'Expand $(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta})$ or apply the chain rule to $g(\\mathbf{e}) = \\mathbf{e}^\\top \\mathbf{e}$ with $\\mathbf{e} = \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}$.',
            ],
            solution: [
              'Using the chain rule with $\\mathbf{e}(\\boldsymbol{\\theta}) = \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta}$, we have $\\frac{\\mathrm{d}g}{\\mathrm{d}\\mathbf{e}} = 2\\mathbf{e}^\\top$ and $\\frac{\\mathrm{d}\\mathbf{e}}{\\mathrm{d}\\boldsymbol{\\theta}} = -\\mathbf{X}$. Multiplying yields:',
            ],
            solutionMath: '\\frac{\\mathrm{d}L}{\\mathrm{d}\\boldsymbol{\\theta}} = -2(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\theta})^\\top \\mathbf{X}',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-6-probability',
    slug: 'ch-6-probability',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '6',
    title: 'Probability and Distributions',
    subtitle: 'Probability spaces, Bayes’ theorem, Gaussians, conjugacy, and change of variables',
    summary:
      'Formalizes reasoning under uncertainty: discrete and continuous distributions, sum/product rules, Bayes’ theorem, moments, multivariate Gaussians, exponential families, and variable transformations.',
    pdfPageStart: 182,
    pdfPageEnd: 234,
    readTimeMinutes: 34,
    sections: [
      {
        id: 'sec-6-1',
        number: '6.1',
        title: 'Construction of a Probability Space',
        pdfPage: 184,
        blocks: [
          {
            id: 'ch6-p1',
            type: 'paragraph',
            text: 'A probability space $(\\Omega, \\mathcal{A}, P)$ comprises a sample space $\\Omega$ of outcomes, an event space ($\\sigma$-algebra) $\\mathcal{A}$, and a probability measure $P: \\mathcal{A} \\to [0, 1]$ satisfying $P(\\Omega) = 1$. A **random variable** $X: \\Omega \\to \\mathcal{T}$ maps outcomes into a target space such as $\\mathbb{R}^D$.',
          },
        ],
      },
      {
        id: 'sec-6-2',
        number: '6.2',
        title: 'Discrete and Continuous Probabilities',
        pdfPage: 188,
        blocks: [
          {
            id: 'ch6-p2',
            type: 'paragraph',
            text: 'Discrete random variables are governed by a **probability mass function (PMF)** summing to $1$. Continuous random variables are described by a nonnegative **probability density function (PDF)** $f(x) \\ge 0$ integrating to $\\int_{-\\infty}^{\\infty} f(x)\\,\\mathrm{d}x = 1$, where probabilities correspond to integrals over intervals.',
          },
        ],
      },
      {
        id: 'sec-6-3',
        number: '6.3',
        title: 'Sum Rule, Product Rule, and Bayes’ Theorem',
        pdfPage: 194,
        blocks: [
          {
            id: 'ch6-thm-rules',
            type: 'callout',
            variant: 'theorem',
            number: '6.1',
            title: 'The Two Fundamental Rules & Bayes’ Theorem',
            paragraphs: [
              'All of probabilistic inference follows from just two laws—the **Sum Rule** (marginalization) and the **Product Rule** (factorization)—from which **Bayes’ Theorem** immediately emerges:',
            ],
            mathBlocks: [
              {
                latex: 'p(\\mathbf{x}) = \\int p(\\mathbf{x}, \\mathbf{y})\\,\\mathrm{d}\\mathbf{y}, \\qquad p(\\mathbf{x}, \\mathbf{y}) = p(\\mathbf{y} \\mid \\mathbf{x}) p(\\mathbf{x})',
                label: '(6.18)',
              },
              {
                latex: 'p(\\mathbf{x} \\mid \\mathbf{y}) = \\frac{p(\\mathbf{y} \\mid \\mathbf{x}) p(\\mathbf{x})}{p(\\mathbf{y})}',
                label: '(6.23)',
              },
            ],
          },
          {
            id: 'ch6-p-bayes',
            type: 'paragraph',
            text: 'In Bayes’ theorem, $p(\\mathbf{x})$ is the **prior**, $p(\\mathbf{y} \\mid \\mathbf{x})$ is the **likelihood**, $p(\\mathbf{y})$ is the **marginal likelihood (evidence)**, and $p(\\mathbf{x} \\mid \\mathbf{y})$ is the **posterior**.',
          },
        ],
      },
      {
        id: 'sec-6-4',
        number: '6.4',
        title: 'Summary Statistics and Independence',
        pdfPage: 199,
        blocks: [
          {
            id: 'ch6-p-stats',
            type: 'paragraph',
            text: 'The **expected value** $\\mathbb{E}_X[g(X)] = \\int g(\\mathbf{x}) p(\\mathbf{x})\\,\\mathrm{d}\\mathbf{x}$ is linear. The **covariance matrix** $\\operatorname{Cov}[\\mathbf{x}] = \\mathbb{E}[(\\mathbf{x} - \\boldsymbol{\\mu})(\\mathbf{x} - \\boldsymbol{\\mu})^\\top]$ is symmetric positive semidefinite. Two variables are **statistically independent** ($X \\perp\\!\\!\\!\\perp Y$) iff $p(x, y) = p(x)p(y)$.',
          },
        ],
      },
      {
        id: 'sec-6-5',
        number: '6.5',
        title: 'Gaussian Distribution',
        pdfPage: 207,
        blocks: [
          {
            id: 'ch6-def-gauss',
            type: 'callout',
            variant: 'definition',
            number: '6.5',
            title: 'Multivariate Gaussian Distribution',
            paragraphs: [
              'A $D$-dimensional random vector $\\mathbf{x} \\sim \\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ with mean $\\boldsymbol{\\mu} \\in \\mathbb{R}^D$ and SPD covariance $\\boldsymbol{\\Sigma} \\in \\mathbb{R}^{D \\times D}$ has density:',
            ],
            mathBlocks: [
              {
                latex: 'p(\\mathbf{x} \\mid \\boldsymbol{\\mu}, \\boldsymbol{\\Sigma}) = (2\\pi)^{-D/2}|\\boldsymbol{\\Sigma}|^{-1/2} \\exp\\!\\left(-\\frac{1}{2}(\\mathbf{x} - \\boldsymbol{\\mu})^\\top \\boldsymbol{\\Sigma}^{-1}(\\mathbf{x} - \\boldsymbol{\\mu})\\right)',
                label: '(6.62)',
              },
            ],
          },
          {
            id: 'ch6-fig-gauss',
            type: 'figure',
            figureId: 'gaussian-contours',
            number: '6.6',
            caption: 'Elliptical iso-density contours of a 2D Gaussian $\\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ aligned with the eigenvectors of $\\boldsymbol{\\Sigma}$.',
          },
          {
            id: 'ch6-p-gauss-props',
            type: 'paragraph',
            text: 'Gaussians are closed under **marginalization**, **conditioning**, **affine transformations** ($\\mathbf{A}\\mathbf{x} + \\mathbf{b} \\sim \\mathcal{N}(\\mathbf{A}\\boldsymbol{\\mu} + \\mathbf{b}, \\mathbf{A}\\boldsymbol{\\Sigma}\\mathbf{A}^\\top)$), and **products of Gaussian densities**.',
          },
        ],
      },
      {
        id: 'sec-6-6',
        number: '6.6',
        title: 'Conjugacy and the Exponential Family',
        pdfPage: 217,
        blocks: [
          {
            id: 'ch6-p-expfam',
            type: 'paragraph',
            text: 'A distribution belongs to the **exponential family** if it can be written as $p(\\mathbf{x} \\mid \\boldsymbol{\\theta}) = h(\\mathbf{x})\\exp(\\langle \\boldsymbol{\\theta}, \\boldsymbol{\\phi}(\\mathbf{x}) \\rangle - A(\\boldsymbol{\\theta}))$, where $\\boldsymbol{\phi}(\\mathbf{x})$ are **sufficient statistics**, $\\boldsymbol{\\theta}$ are natural parameters, and $A(\\boldsymbol{\\theta})$ is the log-partition function. Exponential family likelihoods always admit **conjugate priors** yielding closed-form Bayesian updates.',
          },
        ],
      },
      {
        id: 'sec-6-7',
        number: '6.7',
        title: 'Change of Variables / Inverse Transform & Exercises',
        pdfPage: 224,
        blocks: [
          {
            id: 'ch6-thm-covar',
            type: 'callout',
            variant: 'theorem',
            number: '6.16',
            title: 'Change of Variables for Densities',
            paragraphs: [
              'If $\\mathbf{y} = U(\\mathbf{x})$ is a bijection with differentiable inverse $\\mathbf{x} = U^{-1}(\\mathbf{y})$, the transformed density adjusts by the absolute determinant of the Jacobian:',
            ],
            mathBlocks: [
              {
                latex: 'p_y(\\mathbf{y}) = p_x(U^{-1}(\\mathbf{y})) \\left| \\det\\!\\left( \\frac{\\partial U^{-1}(\\mathbf{y})}{\\partial \\mathbf{y}} \\right) \\right|',
                label: '(6.135)',
              },
            ],
          },
          {
            id: 'ch6-ex-1',
            type: 'exercise',
            number: '6.7',
            title: 'Affine Transformation of a Gaussian',
            prompt: [
              'Let $\\mathbf{x} \\sim \\mathcal{N}(\\boldsymbol{\\mu}, \\boldsymbol{\\Sigma})$ and $\\mathbf{y} = \\mathbf{A}\\mathbf{x} + \\mathbf{b}$. Derive the mean and covariance of $\\mathbf{y}$.',
            ],
            hint: [
              'Use linearity of expectation $\\mathbb{E}[\\mathbf{A}\\mathbf{x} + \\mathbf{b}]$ and the definition $\\operatorname{Cov}[\\mathbf{y}] = \\mathbb{E}[(\\mathbf{y} - \\mathbb{E}[\\mathbf{y}])(\\mathbf{y} - \\mathbb{E}[\\mathbf{y}])^\\top]$.',
            ],
            solution: [
              'By linearity of expectation, $\\mathbb{E}[\\mathbf{y}] = \\mathbf{A}\\mathbb{E}[\\mathbf{x}] + \\mathbf{b} = \\mathbf{A}\\boldsymbol{\\mu} + \\mathbf{b}$. Then $\\mathbf{y} - \\mathbb{E}[\\mathbf{y}] = \\mathbf{A}(\\mathbf{x} - \\boldsymbol{\\mu})$.',
            ],
            solutionMath: '\\operatorname{Cov}[\\mathbf{y}] = \\mathbb{E}[\\mathbf{A}(\\mathbf{x}-\\boldsymbol{\\mu})(\\mathbf{x}-\\boldsymbol{\\mu})^\\top \\mathbf{A}^\\top] = \\mathbf{A}\\boldsymbol{\\Sigma}\\mathbf{A}^\\top',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-7-continuous-optimization',
    slug: 'ch-7-continuous-optimization',
    part: 'part1',
    partLabel: 'Part I · Mathematical Foundations',
    number: '7',
    title: 'Continuous Optimization',
    subtitle: 'Gradient descent, Lagrange multipliers, KKT duality, and convex optimization',
    summary:
      'Formulates training and parameter estimation as finding minima of continuous functions—covering unconstrained gradient descent, constrained duality, and convexity guarantees.',
    pdfPageStart: 235,
    pdfPageEnd: 258,
    readTimeMinutes: 23,
    sections: [
      {
        id: 'sec-7-1',
        number: '7.1',
        title: 'Optimization Using Gradient Descent',
        pdfPage: 237,
        blocks: [
          {
            id: 'ch7-p1',
            type: 'paragraph',
            text: 'To minimize a differentiable objective $f(\\mathbf{x})$ over $\\mathbb{R}^D$, the negative gradient $-(\\nabla f(\\mathbf{x}))^\\top$ points in the direction of steepest local descent. Starting from $\\mathbf{x}_0$, **gradient descent** iterates with step size (learning rate) $\\gamma_i > 0$:',
          },
          {
            id: 'ch7-eq-gd',
            type: 'math',
            latex: '\\mathbf{x}_{i+1} = \\mathbf{x}_i - \\gamma_i (\\nabla f(\\mathbf{x}_i))^\\top',
            label: '(7.3)',
          },
          {
            id: 'ch7-fig-gd',
            type: 'figure',
            figureId: 'gradient-contours',
            number: '7.2',
            caption: 'Gradient descent trajectory orthogonal to level sets of $f(\\mathbf{x})$ converging toward the minimum.',
          },
          {
            id: 'ch7-p-sgd',
            type: 'paragraph',
            text: 'To handle ill-conditioned ravines, **momentum** maintains a smoothed velocity update. For massive datasets where $L(\\boldsymbol{\\theta}) = \\frac{1}{N}\\sum_{n=1}^N L_n(\\boldsymbol{\\theta})$, **stochastic gradient descent (SGD)** estimates gradients cheaply over random mini-batches.',
          },
        ],
      },
      {
        id: 'sec-7-2',
        number: '7.2',
        title: 'Constrained Optimization and Lagrange Multipliers',
        pdfPage: 243,
        blocks: [
          {
            id: 'ch7-def-lag',
            type: 'callout',
            variant: 'definition',
            number: '7.1',
            title: 'Lagrangian & Dual Problem',
            paragraphs: [
              'For minimizing $f(\\mathbf{x})$ subject to inequality constraints $g_i(\\mathbf{x}) \\le 0$ ($i = 1, \\dots, m$) and equality constraints $h_j(\\mathbf{x}) = 0$, the **Lagrangian** introduces dual multipliers $\\lambda_i \\ge 0$ and $\\nu_j$:',
            ],
            mathBlocks: [
              {
                latex: '\\mathfrak{L}(\\mathbf{x}, \\boldsymbol{\\lambda}, \\boldsymbol{\\nu}) = f(\\mathbf{x}) + \\sum_{i=1}^m \\lambda_i g_i(\\mathbf{x}) + \\sum_{j=1}^k \\nu_j h_j(\\mathbf{x})',
                label: '(7.14)',
              },
            ],
          },
          {
            id: 'ch7-p-duality',
            type: 'paragraph',
            text: 'The **Lagrangian dual problem** maximizes $\\mathfrak{D}(\\boldsymbol{\\lambda}, \\boldsymbol{\\nu}) = \\inf_{\\mathbf{x}} \\mathfrak{L}(\\mathbf{x}, \\boldsymbol{\\lambda}, \\boldsymbol{\\nu})$ subject to $\\boldsymbol{\\lambda} \\ge \\mathbf{0}$. Under **strong duality**, primal and dual optima coincide and satisfy the **Karush-Kuhn-Tucker (KKT)** conditions: primal feasibility, dual feasibility, stationarity, and complementary slackness $\\lambda_i g_i(\\mathbf{x}^*) = 0$.',
          },
        ],
      },
      {
        id: 'sec-7-3',
        number: '7.3',
        title: 'Convex Optimization & Exercises',
        pdfPage: 247,
        blocks: [
          {
            id: 'ch7-def-convex',
            type: 'callout',
            variant: 'definition',
            number: '7.3',
            title: 'Convex Function',
            paragraphs: [
              'A function $f: \\mathcal{C} \\to \\mathbb{R}$ on a convex domain $\\mathcal{C}$ is **convex** if for all $\\mathbf{x}, \\mathbf{y} \\in \\mathcal{C}$ and $\\theta \\in [0, 1]$:',
            ],
            mathBlocks: [
              {
                latex: 'f(\\theta\\mathbf{x} + (1 - \\theta)\\mathbf{y}) \\le \\theta f(\\mathbf{x}) + (1 - \\theta)f(\\mathbf{y})',
                label: '(7.25)',
              },
            ],
          },
          {
            id: 'ch7-fig-conv',
            type: 'figure',
            figureId: 'convex-epigraph',
            number: '7.6',
            caption: 'For a convex function, every secant chord lies on or above the graph, and every tangent hyperplane lies below it.',
          },
          {
            id: 'ch7-thm-jensen',
            type: 'callout',
            variant: 'theorem',
            number: '7.6',
            title: 'Global Optimality & Jensen’s Inequality',
            paragraphs: [
              'Every local minimum of a convex optimization problem is a **global minimum**. Moreover, for any convex function $f$ and random variable $X$, **Jensen’s inequality** states $f(\\mathbb{E}[X]) \\le \\mathbb{E}[f(X)]$ (used crucially to derive the ELBO in Chapter 11).',
            ],
          },
          {
            id: 'ch7-ex-1',
            type: 'exercise',
            number: '7.4',
            title: 'Minimizing Subject to a Norm Constraint',
            prompt: [
              'Minimize $f(\\mathbf{x}) = \\mathbf{c}^\\top \\mathbf{x}$ subject to $\\|\\mathbf{x}\\|_2^2 \\le 1$ using Lagrange multipliers (assuming $\\mathbf{c} \\neq \\mathbf{0}$).',
            ],
            hint: [
              'Write $\\mathfrak{L}(\\mathbf{x}, \\lambda) = \\mathbf{c}^\\top \\mathbf{x} + \\lambda(\\|\\mathbf{x}\\|_2^2 - 1)$ with $\\lambda \\ge 0$ and differentiate with respect to $\\mathbf{x}$.',
            ],
            solution: [
              'Setting $\\nabla_{\\mathbf{x}}\\mathfrak{L} = \\mathbf{c}^\\top + 2\\lambda \\mathbf{x}^\\top = \\mathbf{0}^\\top$ yields $\\mathbf{x} = -\\frac{\\mathbf{c}}{2\\lambda}$ (requiring $\\lambda > 0$). Complementary slackness forces $\\|\\mathbf{x}\\|_2 = 1$, giving $2\\lambda = \\|\\mathbf{c}\\|_2$.',
            ],
            solutionMath: '\\mathbf{x}^* = -\\frac{\\mathbf{c}}{\\|\\mathbf{c}\\|_2}, \\qquad f(\\mathbf{x}^*) = -\\|\\mathbf{c}\\|_2',
          },
        ],
      },
    ],
  },
];
