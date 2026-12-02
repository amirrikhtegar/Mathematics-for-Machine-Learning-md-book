import { Chapter } from '../types/book';

export const PART2_CHAPTERS_8_TO_12: Chapter[] = [
  {
    id: 'ch-8-models-meet-data',
    slug: 'ch-8-models-meet-data',
    part: 'part2',
    partLabel: 'Part II · Central Machine Learning Problems',
    number: '8',
    title: 'When Models Meet Data',
    subtitle: 'Empirical risk minimization, parameter estimation, graphical models, and model selection',
    summary:
      'Bridges mathematical theory with practical machine learning: learning frameworks, overfitting vs. generalization, MLE and MAP estimation, directed graphical models, and cross-validation.',
    pdfPageStart: 259,
    pdfPageEnd: 298,
    readTimeMinutes: 25,
    sections: [
      {
        id: 'sec-8-1',
        number: '8.1',
        title: 'Data, Models, and Learning',
        pdfPage: 261,
        blocks: [
          {
            id: 'ch8-p1',
            type: 'paragraph',
            text: 'In machine learning, we represent observations numerically as feature vectors $\\mathbf{x}_n \\in \\mathbb{R}^D$, specify a parametrized **model** $f(\\mathbf{x}; \\boldsymbol{\\theta})$ or probability distribution $p(\\mathbf{x}; \\boldsymbol{\\theta})$, and **learn** parameters $\\boldsymbol{\\theta}$ from data so the model generalizes reliably to unseen inputs.',
          },
        ],
      },
      {
        id: 'sec-8-2',
        number: '8.2',
        title: 'Empirical Risk Minimization',
        pdfPage: 266,
        blocks: [
          {
            id: 'ch8-def-erm',
            type: 'callout',
            variant: 'definition',
            number: '8.1',
            title: 'Empirical Risk Minimization (ERM)',
            paragraphs: [
              'Given a training set $\\{(\\mathbf{x}_n, y_n)\\}_{n=1}^N$ and a loss function $\\ell(y_n, f(\\mathbf{x}_n; \\boldsymbol{\\theta}))$, since we cannot evaluate the true expected risk over the unknown data distribution, ERM minimizes the average training loss plus optional regularization $\\Omega(\\boldsymbol{\\theta})$:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{R}_{\\text{emp}}(f) = \\frac{1}{N} \\sum_{n=1}^{N} \\ell\\!\\left(y_n, f(\\mathbf{x}_n; \\boldsymbol{\\theta})\\right) + \\lambda \\Omega(\\boldsymbol{\\theta})',
                label: '(8.11)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-8-3',
        number: '8.3',
        title: 'Parameter Estimation',
        pdfPage: 274,
        blocks: [
          {
            id: 'ch8-p-mle-map',
            type: 'paragraph',
            text: '**Maximum Likelihood Estimation (MLE)** finds $\\boldsymbol{\\theta}_{\\text{ML}} = \\arg\\max_{\\boldsymbol{\\theta}} \\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta})$. **Maximum A Posteriori (MAP)** estimation introduces a prior $p(\\boldsymbol{\\theta})$ and maximizes the log-posterior $\\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta}) + \\log p(\\boldsymbol{\\theta})$, naturally connecting priors to regularization.',
          },
        ],
      },
      {
        id: 'sec-8-4',
        number: '8.4',
        title: 'Probabilistic Modeling and Inference',
        pdfPage: 280,
        blocks: [
          {
            id: 'ch8-p-bayesian',
            type: 'paragraph',
            text: 'Rather than committing to a single point estimate $\\boldsymbol{\\theta}^*$, **full Bayesian inference** maintains the entire posterior distribution $p(\\boldsymbol{\\theta} \\mid \\mathcal{D})$ and makes predictions by marginalizing over parameter uncertainty: $p(y_* \\mid \\mathbf{x}_*, \\mathcal{D}) = \\int p(y_* \\mid \\mathbf{x}_*, \\boldsymbol{\\theta}) p(\\boldsymbol{\\theta} \\mid \\mathcal{D})\\,\\mathrm{d}\\boldsymbol{\\theta}$.',
          },
        ],
      },
      {
        id: 'sec-8-5',
        number: '8.5',
        title: 'Directed Graphical Models',
        pdfPage: 285,
        blocks: [
          {
            id: 'ch8-p-dgm',
            type: 'paragraph',
            text: 'A **directed graphical model (Bayesian network)** represents conditional independence assumptions in a joint distribution as a directed acyclic graph where each node $x_k$ depends only on its parents $\\operatorname{Pa}_k$: $p(\\mathbf{x}) = \\prod_{k=1}^K p(x_k \\mid \\operatorname{Pa}_k)$.',
          },
        ],
      },
      {
        id: 'sec-8-6',
        number: '8.6',
        title: 'Model Selection & Exercises',
        pdfPage: 291,
        blocks: [
          {
            id: 'ch8-p-cv',
            type: 'paragraph',
            text: 'Choosing model capacity requires balancing **bias** (underfitting) against **variance** (overfitting). **Nested cross-validation** partitions data into training, validation, and held-out test folds, while Bayesian model comparison uses the **marginal likelihood (model evidence)** to embody Occam’s razor automatically.',
          },
          {
            id: 'ch8-ex-1',
            type: 'exercise',
            number: '8.2',
            title: 'Equivalence of Gaussian Prior and $\\ell_2$ Regularization',
            prompt: [
              'Show that maximizing the log-posterior under a zero-mean isotropic Gaussian prior $p(\\boldsymbol{\\theta}) = \\mathcal{N}(\\mathbf{0}, \\tau^2 \\mathbf{I})$ adds an $\\ell_2$ penalty to the negative log-likelihood.',
            ],
            hint: [
              'Take $-\\log p(\\boldsymbol{\\theta} \\mid \\mathcal{D}) = -\\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta}) - \\log p(\\boldsymbol{\\theta}) + \\text{const}$.',
            ],
            solution: [
              'Since $\\log p(\\boldsymbol{\\theta}) = -\\frac{1}{2\\tau^2}\\|\\boldsymbol{\\theta}\\|_2^2 + \\text{const}$, minimizing the negative log-posterior minimizes:',
            ],
            solutionMath: '-\\log p(\\mathcal{D} \\mid \\boldsymbol{\\theta}) + \\frac{1}{2\\tau^2}\\|\\boldsymbol{\\theta}\\|_2^2',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-9-linear-regression',
    slug: 'ch-9-linear-regression',
    part: 'part2',
    partLabel: 'Part II · Central Machine Learning Problems',
    number: '9',
    title: 'Linear Regression',
    subtitle: 'Problem formulation, MLE, MAP, Bayesian linear regression, and geometric projection',
    summary:
      'Applies linear algebra, calculus, projections, and Gaussian probability to solve linear regression via MLE, ridge regression (MAP), and full Bayesian predictive posteriors.',
    pdfPageStart: 299,
    pdfPageEnd: 326,
    readTimeMinutes: 26,
    sections: [
      {
        id: 'sec-9-1',
        number: '9.1',
        title: 'Problem Formulation',
        pdfPage: 300,
        blocks: [
          {
            id: 'ch9-p1',
            type: 'paragraph',
            text: 'In linear regression, we model noisy observations $y_n \\in \\mathbb{R}$ from inputs $\\mathbf{x}_n \\in \\mathbb{R}^D$ as a linear combination of parameters $\\boldsymbol{\\theta} \\in \\mathbb{R}^K$ and possibly nonlinear basis features $\\boldsymbol{\\phi}(\\mathbf{x}_n)$:',
          },
          {
            id: 'ch9-eq-model',
            type: 'math',
            latex: 'y_n = \\boldsymbol{\\phi}(\\mathbf{x}_n)^\\top \\boldsymbol{\\theta} + \\epsilon_n, \\qquad \\epsilon_n \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, \\sigma^2)',
            label: '(9.3)',
          },
        ],
      },
      {
        id: 'sec-9-2',
        number: '9.2',
        title: 'Parameter Estimation (MLE & MAP)',
        pdfPage: 303,
        blocks: [
          {
            id: 'ch9-thm-mle',
            type: 'callout',
            variant: 'theorem',
            number: '9.1',
            title: 'Normal Equations for Maximum Likelihood & Ridge Regression',
            paragraphs: [
              'Let $\\boldsymbol{\\Phi} \\in \\mathbb{R}^{N \\times K}$ be the design matrix with rows $\\boldsymbol{\\phi}(\\mathbf{x}_n)^\\top$. Maximizing the Gaussian likelihood minimizes the sum of squared errors $\\|\\mathbf{y} - \\boldsymbol{\\Phi}\\boldsymbol{\\theta}\\|_2^2$, yielding:',
            ],
            mathBlocks: [
              {
                latex: '\\boldsymbol{\\theta}_{\\text{ML}} = (\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi})^{-1}\\boldsymbol{\\Phi}^\\top \\mathbf{y}',
                label: '(9.16)',
              },
              {
                latex: '\\boldsymbol{\\theta}_{\\text{MAP}} = \\left(\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} + \\frac{\\sigma^2}{b^2}\\mathbf{I}\\right)^{-1}\\boldsymbol{\\Phi}^\\top \\mathbf{y}',
                label: '(9.27)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-9-3',
        number: '9.3',
        title: 'Bayesian Linear Regression',
        pdfPage: 313,
        blocks: [
          {
            id: 'ch9-p-blr',
            type: 'paragraph',
            text: 'Assigning a Gaussian prior $p(\\boldsymbol{\\theta}) = \\mathcal{N}(\\mathbf{m}_0, \\mathbf{S}_0)$ yields a closed-form Gaussian parameter posterior $p(\\boldsymbol{\\theta} \\mid \\mathcal{X}, \\mathcal{Y}) = \\mathcal{N}(\\mathbf{m}_N, \\mathbf{S}_N)$ and a **posterior predictive distribution** at a test point $\\mathbf{x}_*$ whose variance $\\boldsymbol{\\phi}_*^\\top \\mathbf{S}_N \\boldsymbol{\\phi}_* + \\sigma^2$ grows naturally far from training data.',
          },
        ],
      },
      {
        id: 'sec-9-4',
        number: '9.4',
        title: 'Maximum Likelihood as Orthogonal Projection & Exercises',
        pdfPage: 322,
        blocks: [
          {
            id: 'ch9-fig-proj',
            type: 'figure',
            figureId: 'linear-regression-proj',
            number: '9.12',
            caption: 'Maximum likelihood predictions $\\hat{\\mathbf{y}} = \\boldsymbol{\\Phi}\\boldsymbol{\\theta}_{\\text{ML}}$ equal the orthogonal projection of $\\mathbf{y}$ onto $\\operatorname{span}(\\boldsymbol{\\Phi})$.',
          },
          {
            id: 'ch9-ex-1',
            type: 'exercise',
            number: '9.3',
            title: 'Closed-Form Ridge Regression Fit',
            prompt: [
              'Given $\\boldsymbol{\\Phi} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $\\mathbf{y} = [1, 2, 2]^\\top$, and $\\lambda = 1$, compute $\\boldsymbol{\\theta}_{\\text{MAP}} = (\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} + \\lambda\\mathbf{I}_2)^{-1}\\boldsymbol{\\Phi}^\\top \\mathbf{y}$.',
            ],
            hint: [
              'Compute $\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$, add $\\mathbf{I}_2$, and invert the $2 \\times 2$ matrix.',
            ],
            solution: [
              'We get $\\boldsymbol{\\Phi}^\\top \\boldsymbol{\\Phi} + \\mathbf{I}_2 = \\begin{bmatrix} 4 & 3 \\\\ 3 & 6 \\end{bmatrix}$ with determinant $24 - 9 = 15$, and $\\boldsymbol{\\Phi}^\\top \\mathbf{y} = [5, 6]^\\top$.',
            ],
            solutionMath: '\\boldsymbol{\\theta}_{\\text{MAP}} = \\frac{1}{15}\\begin{bmatrix} 6 & -3 \\\\ -3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix} = \\begin{bmatrix} 4/5 \\\\ 3/5 \\end{bmatrix}',
          },
        ],
      },
    ],
  },
  {
    id: 'ch-10-pca',
    slug: 'ch-10-pca',
    part: 'part2',
    partLabel: 'Part II · Central Machine Learning Problems',
    number: '10',
    title: 'Dimensionality Reduction with Principal Component Analysis',
    subtitle: 'Maximum variance, minimum reconstruction error, SVD link, and Probabilistic PCA',
    summary:
      'Derives Principal Component Analysis (PCA) from two equivalent perspectives—maximizing projected variance and minimizing reconstruction error—plus high-dimensional SVD computation and PPCA.',
    pdfPageStart: 327,
    pdfPageEnd: 358,
    readTimeMinutes: 26,
    sections: [
      {
        id: 'sec-10-1',
        number: '10.1',
        title: 'Problem Setting',
        pdfPage: 328,
        blocks: [
          {
            id: 'ch10-p1',
            type: 'paragraph',
            text: 'Given centered high-dimensional data $\\{\\mathbf{x}_1, \\dots, \\mathbf{x}_N\\} \\subset \\mathbb{R}^D$, PCA seeks an $M$-dimensional linear subspace ($M \\ll D$) spanned by orthonormal basis matrix $\\mathbf{B} \\in \\mathbb{R}^{D \\times M}$ ($\\mathbf{B}^\\top \\mathbf{B} = \\mathbf{I}_M$) yielding low-dimensional codes $\\mathbf{z}_n = \\mathbf{B}^\\top \\mathbf{x}_n \\in \\mathbb{R}^M$ and reconstructions $\\tilde{\\mathbf{x}}_n = \\mathbf{B}\\mathbf{z}_n$.',
          },
        ],
      },
      {
        id: 'sec-10-2',
        number: '10.2',
        title: 'Maximum Variance Perspective',
        pdfPage: 331,
        blocks: [
          {
            id: 'ch10-thm-var',
            type: 'callout',
            variant: 'theorem',
            number: '10.1',
            title: 'Principal Components as Covariances’ Top Eigenvectors',
            paragraphs: [
              'Maximizing the variance $\\mathbf{b}_1^\\top \\mathbf{S} \\mathbf{b}_1$ of projections onto unit vector $\\mathbf{b}_1$ ($\mathbf{b}_1^\\top \\mathbf{b}_1 = 1$), where $\\mathbf{S} = \\frac{1}{N}\\sum_{n=1}^N \\mathbf{x}_n \\mathbf{x}_n^\\top$ is the sample covariance matrix, yields the eigenvalue problem:',
            ],
            mathBlocks: [
              {
                latex: '\\mathbf{S}\\mathbf{b}_m = \\lambda_m \\mathbf{b}_m, \\qquad \\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_D \\ge 0',
                label: '(10.12)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-10-3',
        number: '10.3',
        title: 'Minimum Reconstruction Error Perspective',
        pdfPage: 335,
        blocks: [
          {
            id: 'ch10-fig-pca',
            type: 'figure',
            figureId: 'pca-projection',
            number: '10.4',
            caption: 'PCA subspace maximizes projected variance along $\\mathbf{b}_1$ while simultaneously minimizing orthogonal squared reconstruction residuals.',
          },
          {
            id: 'ch10-p-recon',
            type: 'paragraph',
            text: 'Minimizing average squared error $J = \\frac{1}{N}\\sum_{n=1}^N \\|\\mathbf{x}_n - \\tilde{\\mathbf{x}}_n\\|^2$ arrives at the exact same optimal subspace spanned by the eigenvectors corresponding to the $M$ largest eigenvalues of $\\mathbf{S}$, with minimum error equal to the sum of discarded eigenvalues $\\sum_{j=M+1}^D \\lambda_j$.',
          },
        ],
      },
      {
        id: 'sec-10-4',
        number: '10.4',
        title: 'Latent Variable Perspective & PCA in High Dimensions',
        pdfPage: 344,
        blocks: [
          {
            id: 'ch10-p-highd',
            type: 'paragraph',
            text: 'When $D \\gg N$ (such as images), forming the $D \\times D$ matrix $\\mathbf{S}$ is prohibitive. Instead, we either compute eigenvectors of the smaller $N \\times N$ Gram matrix $\\frac{1}{N}\\mathbf{X}^\\top \\mathbf{X}$ or directly apply the **SVD** of the centered data matrix $\\mathbf{X}$ (Section 10.6). **Probabilistic PCA (PPCA)** (Section 10.7) frames PCA as a linear-Gaussian latent variable model $\\mathbf{x} = \\mathbf{B}\\mathbf{z} + \\boldsymbol{\\mu} + \\boldsymbol{\\epsilon}$.',
          },
          {
            id: 'ch10-ex-1',
            type: 'exercise',
            number: '10.2',
            title: 'Captured Variance Ratio',
            prompt: [
              'A 4D dataset has sample covariance eigenvalues $\\lambda = [6.2, 2.8, 0.7, 0.3]$. What fraction of total variance is retained by keeping the top $M = 2$ principal components?',
            ],
            hint: [
              'Total variance equals $\\operatorname{tr}(\\mathbf{S}) = \\sum_{d=1}^D \\lambda_d$.',
            ],
            solution: [
              'Total variance is $6.2 + 2.8 + 0.7 + 0.3 = 10.0$. Retaining $M = 2$ components preserves $6.2 + 2.8 = 9.0$, or $90\\%$ of total variance.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-11-gmm',
    slug: 'ch-11-gmm',
    part: 'part2',
    partLabel: 'Part II · Central Machine Learning Problems',
    number: '11',
    title: 'Density Estimation with Gaussian Mixture Models',
    subtitle: 'Mixture likelihood, latent responsibilities, EM algorithm, and ELBO derivation',
    summary:
      'Models multimodal data distributions using convex combinations of Gaussians, and derives the Expectation-Maximization (EM) algorithm from both direct gradients and the latent-variable ELBO.',
    pdfPageStart: 359,
    pdfPageEnd: 379,
    readTimeMinutes: 22,
    sections: [
      {
        id: 'sec-11-1',
        number: '11.1',
        title: 'Gaussian Mixture Model',
        pdfPage: 360,
        blocks: [
          {
            id: 'ch11-def-gmm',
            type: 'callout',
            variant: 'definition',
            number: '11.1',
            title: 'Gaussian Mixture Model (GMM)',
            paragraphs: [
              'A GMM with $K$ components models density $p(\\mathbf{x})$ as a convex combination of multivariate Gaussians with mixing weights $\\pi_k \\ge 0$ ($\\sum_{k=1}^K \\pi_k = 1$):',
            ],
            mathBlocks: [
              {
                latex: 'p(\\mathbf{x} \\mid \\boldsymbol{\\theta}) = \\sum_{k=1}^{K} \\pi_k \\mathcal{N}(\\mathbf{x} \\mid \\boldsymbol{\\mu}_k, \\boldsymbol{\\Sigma}_k)',
                label: '(11.1)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-11-2',
        number: '11.2',
        title: 'Parameter Learning via Maximum Likelihood',
        pdfPage: 362,
        blocks: [
          {
            id: 'ch11-p-r',
            type: 'paragraph',
            text: 'Because the log-likelihood $\\log p(\\mathcal{X} \\mid \\boldsymbol{\\theta}) = \\sum_{n=1}^N \\log \\sum_{k=1}^K \\pi_k \\mathcal{N}(\\mathbf{x}_n \\mid \\boldsymbol{\\mu}_k, \\boldsymbol{\\Sigma}_k)$ contains a sum *inside* the logarithm, closed-form maximization is unavailable. Setting derivatives to zero introduces **responsibilities** $r_{nk} = p(z_n = k \\mid \\mathbf{x}_n)$:',
          },
          {
            id: 'ch11-eq-resp',
            type: 'math',
            latex: 'r_{nk} = \\frac{\\pi_k \\mathcal{N}(\\mathbf{x}_n \\mid \\boldsymbol{\\mu}_k, \\boldsymbol{\\Sigma}_k)}{\\sum_{j=1}^K \\pi_j \\mathcal{N}(\\mathbf{x}_n \\mid \\boldsymbol{\\mu}_j, \\boldsymbol{\\Sigma}_j)}',
            label: '(11.16)',
          },
        ],
      },
      {
        id: 'sec-11-3',
        number: '11.3',
        title: 'EM Algorithm & Latent-Variable ELBO',
        pdfPage: 367,
        blocks: [
          {
            id: 'ch11-thm-em',
            type: 'callout',
            variant: 'theorem',
            number: '11.2',
            title: 'Expectation-Maximization (EM) & the ELBO',
            paragraphs: [
              'By Jensen’s inequality on any variational distribution $q(\\mathbf{z})$, the log marginal likelihood is lower-bounded by the **Evidence Lower Bound (ELBO)** $\\mathcal{L}(q, \\boldsymbol{\\theta})$:',
            ],
            mathBlocks: [
              {
                latex: '\\log p(\\mathbf{x} \\mid \\boldsymbol{\\theta}) = \\mathcal{L}(q, \\boldsymbol{\\theta}) + \\operatorname{KL}(q(\\mathbf{z}) \\,\\|\\, p(\\mathbf{z} \\mid \\mathbf{x}, \\boldsymbol{\\theta}))',
                label: '(11.53)',
              },
            ],
          },
          {
            id: 'ch11-list-em',
            type: 'list',
            ordered: true,
            items: [
              '**E-step**: Holding $\\boldsymbol{\\theta}$ fixed, set $q(z_n = k) = r_{nk}$, making the KL divergence zero and tightening the ELBO to match the log-likelihood.',
              '**M-step**: Holding $r_{nk}$ fixed, update $\\boldsymbol{\\mu}_k$, $\\boldsymbol{\\Sigma}_k$, and $\\pi_k = N_k / N$ ($N_k = \\sum_n r_{nk}$) in closed form to maximize the ELBO, guaranteeing non-decreasing log-likelihood.',
            ],
          },
          {
            id: 'ch11-ex-1',
            type: 'exercise',
            number: '11.1',
            title: 'M-Step Update for Mixture Weights',
            prompt: [
              'Verify why the M-step update for mixing coefficients is $\\pi_k^{\\text{new}} = \\frac{1}{N} \\sum_{n=1}^N r_{nk}$.',
            ],
            hint: [
              'Maximize $\\sum_{n=1}^N \\sum_{k=1}^K r_{nk} \\log \\pi_k + \\lambda(\\sum_{k=1}^K \\pi_k - 1)$ with respect to $\\pi_k$.',
            ],
            solution: [
              'Differentiating with respect to $\\pi_k$ gives $\\frac{\\sum_n r_{nk}}{\\pi_k} + \\lambda = 0 \\implies \\sum_n r_{nk} = -\\lambda \\pi_k$. Summing over $k$ and using $\\sum_k \\pi_k = 1$ and $\\sum_k r_{nk} = 1$ gives $-\\lambda = N$, hence $\\pi_k^{\\text{new}} = \\frac{N_k}{N}$.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-12-svm',
    slug: 'ch-12-svm',
    part: 'part2',
    partLabel: 'Part II · Central Machine Learning Problems',
    number: '12',
    title: 'Classification with Support Vector Machines',
    subtitle: 'Separating hyperplanes, maximum margin, dual problem, and the kernel trick',
    summary:
      'Constructs binary classifiers geometrically by maximizing the margin around a separating hyperplane, using Lagrange duality and positive-definite kernels for nonlinear decision boundaries.',
    pdfPageStart: 380,
    pdfPageEnd: 404,
    readTimeMinutes: 24,
    sections: [
      {
        id: 'sec-12-1',
        number: '12.1',
        title: 'Separating Hyperplanes & Maximum Margin',
        pdfPage: 381,
        blocks: [
          {
            id: 'ch12-p1',
            type: 'paragraph',
            text: 'For binary labels $y_n \\in \\{-1, +1\\}$, an affine hyperplane $\\{\\mathbf{x} \\in \\mathbb{R}^D : \\mathbf{w}^\\top \\mathbf{x} + b = 0\\}$ cleanly separates linearly separable classes when $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) \\ge 1$. Normalizing the functional margin to $1$ places the closest examples—the **support vectors**—at geometric distance $r = \\frac{1}{\\|\\mathbf{w}\\|_2}$ from the boundary.',
          },
          {
            id: 'ch12-fig-svm',
            type: 'figure',
            figureId: 'svm-margin',
            number: '12.4',
            caption: 'Maximum-margin hyperplane $\\mathbf{w}^\\top \\mathbf{x} + b = 0$ achieves total margin $\\frac{2}{\\|\\mathbf{w}\\|}$ determined solely by support vectors on the dashed gutters.',
          },
        ],
      },
      {
        id: 'sec-12-2',
        number: '12.2',
        title: 'Soft-Margin SVM & Hinge Loss',
        pdfPage: 388,
        blocks: [
          {
            id: 'ch12-eq-primal',
            type: 'math',
            latex: '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}} \\; \\frac{1}{2}\\|\\mathbf{w}\\|_2^2 + C\\sum_{n=1}^{N} \\xi_n \\quad \\text{s.t.} \\quad y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) \\ge 1 - \\xi_n, \\; \\xi_n \\ge 0',
            label: '(12.26)',
          },
          {
            id: 'ch12-p-hinge',
            type: 'paragraph',
            text: 'Nonnegative slack variables $\\xi_n$ allow controlled margin violations for non-separable data, equivalently corresponding to minimizing regularized **hinge loss** $\\max(0, 1 - y_n f(\\mathbf{x}_n))$.',
          },
        ],
      },
      {
        id: 'sec-12-3',
        number: '12.3',
        title: 'Dual Support Vector Machine',
        pdfPage: 392,
        blocks: [
          {
            id: 'ch12-thm-dual',
            type: 'callout',
            variant: 'theorem',
            number: '12.1',
            title: 'SVM Dual Formulation & Representer Expansion',
            paragraphs: [
              'Applying Lagrangian duality and KKT stationarity gives $\\mathbf{w} = \\sum_{n=1}^N \\alpha_n y_n \\mathbf{x}_n$ and turns optimization into a concave quadratic program solely in inner products $\\langle \\mathbf{x}_i, \\mathbf{x}_j \\rangle$:',
            ],
            mathBlocks: [
              {
                latex: '\\max_{\\boldsymbol{\\alpha}} \\; \\sum_{n=1}^{N} \\alpha_n - \\frac{1}{2}\\sum_{i=1}^N \\sum_{j=1}^N y_i y_j \\alpha_i \\alpha_j \\langle \\mathbf{x}_i, \\mathbf{x}_j \\rangle \\quad \\text{s.t.} \\; 0 \\le \\alpha_n \\le C, \\; \\sum_{n=1}^N \\alpha_n y_n = 0',
                label: '(12.42)',
              },
            ],
          },
        ],
      },
      {
        id: 'sec-12-4',
        number: '12.4',
        title: 'Kernels & Exercises',
        pdfPage: 396,
        blocks: [
          {
            id: 'ch12-def-kernel',
            type: 'callout',
            variant: 'definition',
            number: '12.3',
            title: 'Positive-Definite Kernel & Kernel Trick',
            paragraphs: [
              'Replacing $\\langle \\mathbf{x}_i, \\mathbf{x}_j \\rangle$ in the dual SVM with a symmetric positive-semidefinite **kernel** $k(\\mathbf{x}_i, \\mathbf{x}_j) = \\langle \\phi(\\mathbf{x}_i), \\phi(\\mathbf{x}_j) \\rangle$—such as the Gaussian RBF kernel $k(\\mathbf{x}, \\mathbf{x}\') = \\exp(-\\frac{\\|\\mathbf{x} - \\mathbf{x}\'\\|^2}{2\\ell^2})$—learns nonlinear decision boundaries without ever computing $\\phi(\\mathbf{x})$ explicitly.',
            ],
          },
          {
            id: 'ch12-ex-1',
            type: 'exercise',
            number: '12.2',
            title: 'Sparsity of Support Vectors via KKT',
            prompt: [
              'In a soft-margin SVM, what can we conclude about $\\alpha_n$ for a training point lying strictly outside the margin ($y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) > 1$)?',
            ],
            hint: [
              'Check complementary slackness $\\alpha_n(y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) - 1 + \\xi_n) = 0$ and $\\xi_n = 0$.',
            ],
            solution: [
              'Since $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) > 1$, the slack variable must be $\\xi_n = 0$ (otherwise lowering $\\xi_n$ reduces the primal objective). Then $y_n(\\mathbf{w}^\\top \\mathbf{x}_n + b) - 1 + \\xi_n > 0$, forcing $\\alpha_n = 0$ by complementary slackness: non-margin points have zero influence on $\\mathbf{w}$.',
            ],
          },
        ],
      },
    ],
  },
];
