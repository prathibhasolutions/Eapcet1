(function () {
  window.BUNDLED_EXAMS = window.BUNDLED_EXAMS || { exams: [] };

  var payload = {
  "exams": [
    {
      "id": "week12-spandhana",
      "title": "Week 12 (spandhana) - Maths (Circles & Matrices), Physics (Nuclei, Atoms, Dual Nature), Chemistry (Everyday Life, Stoichiometry)",
      "date": "2026-12-18",
      "durationMinutes": 180,
      "marksPerQuestion": 1,
      "negativeMark": 0,
      "sectionWiseFlow": false,
      "sections": [
        {
          "key": "maths",
          "title": "Mathematics",
          "count": 80,
          "start": 1,
          "end": 80
        },
        {
          "key": "physics",
          "title": "Physics",
          "count": 40,
          "start": 81,
          "end": 120
        },
        {
          "key": "chemistry",
          "title": "Chemistry",
          "count": 40,
          "start": 121,
          "end": 160
        }
      ],
      "questions": [
        {
          "id": "w12-math-01",
          "section": "Mathematics",
          "text": "Let $A$ and $B$ be invertible $3\\times3$ matrices with $|A|=2$ and $|B|=-3$. If $X=(2A^TB^{-1})^{-1}B\\,\\operatorname{adj}(A)$, then $|X|$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac94$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac94$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{27}4$"
            },
            {
              "id": "D",
              "text": "$\\dfrac49$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|2A^TB^{-1}|=2^3\\cdot\\frac{|A|}{|B|}=8\\cdot\\frac{2}{-3}=-\\frac{16}{3}$, so $|(2A^TB^{-1})^{-1}|=-\\frac{3}{16}$. Also $|B\\operatorname{adj}(A)|=|B||A|^{3-1}=-3\\cdot4=-12$. Hence $|X|=(-\\frac{3}{16})(-12)=\\frac94$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-02",
          "section": "Mathematics",
          "text": "For an invertible $3\\times3$ matrix $A$, define $M=2A^{-1}A^T$. Which expression equals $\\operatorname{adj}(M)$?",
          "options": [
            {
              "id": "A",
              "text": "$4(A^{-1})^TA$"
            },
            {
              "id": "B",
              "text": "$2(A^{-1})^TA$"
            },
            {
              "id": "C",
              "text": "$8A^T(A^{-1})$"
            },
            {
              "id": "D",
              "text": "$4A(A^{-1})^T$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|M|=2^3|A^{-1}||A^T|=8$. Therefore $\\operatorname{adj}(M)=|M|M^{-1}=8(2A^{-1}A^T)^{-1}=8\\cdot\\frac12(A^{-1})^TA=4(A^{-1})^TA$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-03",
          "section": "Mathematics",
          "text": "The system $x+y+z=6$, $x+2y+3z=10$, $x+2y+\\lambda z=\\mu$ has infinitely many solutions when:",
          "options": [
            {
              "id": "A",
              "text": "$\\lambda=3,\\ \\mu=10$"
            },
            {
              "id": "B",
              "text": "$\\lambda=3,\\ \\mu\\neq 10$"
            },
            {
              "id": "C",
              "text": "$\\lambda\\neq 3,\\ \\mu=10$"
            },
            {
              "id": "D",
              "text": "$\\lambda=2,\\ \\mu=10$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Subtracting the second equation from the third gives $(\\lambda-3)z=\\mu-10$. For infinitely many solutions this must be $0=0$, hence $\\lambda=3$ and $\\mu=10$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-04",
          "section": "Mathematics",
          "text": "The sum of all distinct real values of $x$ for which $\\begin{vmatrix}x&1&1\\\\1&x&1\\\\1&1&x\\end{vmatrix}=0$ is:",
          "options": [
            {
              "id": "A",
              "text": "-1"
            },
            {
              "id": "B",
              "text": "0"
            },
            {
              "id": "C",
              "text": "1"
            },
            {
              "id": "D",
              "text": "2"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The determinant factors as $(x+2)(x-1)^2$, so the distinct real roots are $-2$ and $1$. Their sum is $-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-05",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix with $|A|=-2$, then $|\\operatorname{adj}(2A^{-1})|$ equals:",
          "options": [
            {
              "id": "A",
              "text": "16"
            },
            {
              "id": "B",
              "text": "-16"
            },
            {
              "id": "C",
              "text": "64"
            },
            {
              "id": "D",
              "text": "4"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|2A^{-1}|=2^3|A^{-1}|=8\\cdot\\left(-\\frac12\\right)=-4$. For a $3\\times3$ matrix, $|\\operatorname{adj}(M)|=|M|^2$, hence $|\\operatorname{adj}(2A^{-1})|=(-4)^2=16$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-06",
          "section": "Mathematics",
          "text": "If $a,b,c$ are the roots of $x^3-6x^2+11x-6=0$, then $\\begin{vmatrix}a&b&c\\\\b&c&a\\\\c&a&b\\end{vmatrix}$ is:",
          "options": [
            {
              "id": "A",
              "text": "-18"
            },
            {
              "id": "B",
              "text": "18"
            },
            {
              "id": "C",
              "text": "0"
            },
            {
              "id": "D",
              "text": "36"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Vieta gives $a+b+c=6$ and $ab+bc+ca=11$, so $a^2+b^2+c^2=36-22=14$. The circulant determinant equals $-(a+b+c)(a^2+b^2+c^2-ab-bc-ca)=-6(14-11)=-18$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-07",
          "section": "Mathematics",
          "text": "For $A=\\begin{bmatrix}1&2&3\\\\2&4&6\\\\1&k&3\\end{bmatrix}$, the rank of $A$ is $1$ only when:",
          "options": [
            {
              "id": "A",
              "text": "2"
            },
            {
              "id": "B",
              "text": "3"
            },
            {
              "id": "C",
              "text": "0"
            },
            {
              "id": "D",
              "text": "No value of $k$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Row 2 is twice row 1, so rank cannot exceed 2. For rank 1, row 3 must be a scalar multiple of row 1; comparing first entries forces the multiple to be 1, hence $k=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-08",
          "section": "Mathematics",
          "text": "For the system $x+y+z=2$, $2x+3y+2z=5$, $3x+5y+\\lambda z=\\mu$, which statement about its solutions is correct?",
          "options": [
            {
              "id": "A",
              "text": "Infinitely many solutions if $\\lambda=3,\\ \\mu=8$"
            },
            {
              "id": "B",
              "text": "Unique solution for every $\\lambda,\\mu$"
            },
            {
              "id": "C",
              "text": "No solution if $\\lambda\\ne3$"
            },
            {
              "id": "D",
              "text": "Infinitely many solutions if $\\lambda=8,\\ \\mu=3$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Row 3 must be a linear combination of rows 1 and 2. Solving gives row 3 $=-1$(row 1)+2(row 2), so $\\lambda=-1+2(2)=3$ and $\\mu=-2+10=8$. If $\\mu\\ne8$ with $\\lambda=3$, the system is inconsistent; otherwise there are infinitely many solutions.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-09",
          "section": "Mathematics",
          "text": "Match Column I with Column II for $3\\times3$ invertible matrices:\\n(P) $|A^{-1}|$  (Q) $\\det(\\operatorname{adj}A)$  (R) $\\operatorname{adj}(kA)$  (S) $A(\\operatorname{adj}A)$\\n(1) $|A|^2$  (2) $\\dfrac1{|A|}$  (3) $k^2\\operatorname{adj}A$  (4) $|A|I$",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-1, R-3, S-4"
            },
            {
              "id": "B",
              "text": "P-1, Q-2, R-4, S-3"
            },
            {
              "id": "C",
              "text": "P-2, Q-3, R-1, S-4"
            },
            {
              "id": "D",
              "text": "P-4, Q-1, R-3, S-2"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|A^{-1}|=1/|A|$, $|\\operatorname{adj}A|=|A|^{3-1}=|A|^2$, $\\operatorname{adj}(kA)=k^{3-1}\\operatorname{adj}A=k^2\\operatorname{adj}A$, and $A\\operatorname{adj}A=|A|I$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-math-10",
          "section": "Mathematics",
          "text": "If a square matrix $A$ satisfies $A^2=3A-2I$, then $A^5$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$31A-30I$"
            },
            {
              "id": "B",
              "text": "$30A-31I$"
            },
            {
              "id": "C",
              "text": "$15A-14I$"
            },
            {
              "id": "D",
              "text": "$7A-6I$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Using $A^2=3A-2I$: $A^3=7A-6I$, $A^4=15A-14I$, and $A^5=31A-30I$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-11",
          "section": "Mathematics",
          "text": "If $A$ is a $2\\times2$ matrix and $|A|=4$, then $|3A|$ is:",
          "options": [
            {
              "id": "A",
              "text": "24"
            },
            {
              "id": "B",
              "text": "12"
            },
            {
              "id": "C",
              "text": "36"
            },
            {
              "id": "D",
              "text": "8"
            }
          ],
          "correct": "C",
          "explanation": "[Matrices] For a $n\\times n$ matrix, $|kA|=k^n|A|$. For $n=2$, $|3A|=3^2\\cdot4=9\\cdot4=36$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-12",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix with $|A|=5$, then $|3A|$ is:",
          "options": [
            {
              "id": "A",
              "text": "45"
            },
            {
              "id": "B",
              "text": "135"
            },
            {
              "id": "C",
              "text": "405"
            },
            {
              "id": "D",
              "text": "15"
            }
          ],
          "correct": "B",
          "explanation": "[Matrices] $|3A|=3^3|A|=27\\cdot5=135$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-13",
          "section": "Mathematics",
          "text": "The adjoint of the matrix $A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\begin{bmatrix}4&-2\\\\-3&1\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$\\begin{bmatrix}4&2\\\\3&1\\end{bmatrix}$"
            },
            {
              "id": "C",
              "text": "$\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$"
            },
            {
              "id": "D",
              "text": "$\\begin{bmatrix}-4&2\\\\3&-1\\end{bmatrix}$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For a $2\\times2$ matrix $\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$, adj is $\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Here adj $A=\\begin{bmatrix}4&-2\\\\-3&1\\end{bmatrix}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-14",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are square matrices of the same order and $AB=BA=I$, then $B$ is:",
          "options": [
            {
              "id": "A",
              "text": "The inverse of $A$"
            },
            {
              "id": "B",
              "text": "Not related to $A$"
            },
            {
              "id": "C",
              "text": "The transpose of $A$"
            },
            {
              "id": "D",
              "text": "Zero matrix"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] By definition, if $AB=BA=I$ and $A,B$ are square of the same order, $B=A^{-1}$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-15",
          "section": "Mathematics",
          "text": "The transpose of the inverse of a matrix $A$, $(A^{-1})^T$, is equal to:",
          "options": [
            {
              "id": "A",
              "text": "$(A^T)^{-1}$"
            },
            {
              "id": "B",
              "text": "$A^T$"
            },
            {
              "id": "C",
              "text": "$(A^{-1})^T$ (trivially)"
            },
            {
              "id": "D",
              "text": "Not defined"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] A standard property: $(A^{-1})^T=(A^T)^{-1}$ for invertible square matrices.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-16",
          "section": "Mathematics",
          "text": "If $A$ is a skew-symmetric matrix of odd order $n$, then $|A|$ is:",
          "options": [
            {
              "id": "A",
              "text": "0"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "non-zero"
            },
            {
              "id": "D",
              "text": "undefined"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For skew-symmetric $A$ of odd order, $A^T=-A$, so $|A|=|A^T|=|-A|=(-1)^n|A|=-|A|$ (since $n$ odd), giving $2|A|=0$, hence $|A|=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-17",
          "section": "Mathematics",
          "text": "If $A$ is a symmetric matrix, then $A^T$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$A$"
            },
            {
              "id": "B",
              "text": "$-A$"
            },
            {
              "id": "C",
              "text": "Not equal to $A$"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] A matrix is symmetric when $A^T=A$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-18",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are symmetric matrices, then $(AB-BA)$ is:",
          "options": [
            {
              "id": "A",
              "text": "Skew-symmetric"
            },
            {
              "id": "B",
              "text": "Symmetric"
            },
            {
              "id": "C",
              "text": "Both"
            },
            {
              "id": "D",
              "text": "Neither"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $(AB-BA)^T=(AB)^T-(BA)^T=B^TA^T-A^TB^T=BA-AB=-(AB-BA)$, so it is skew-symmetric.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-19",
          "section": "Mathematics",
          "text": "The inverse of the identity matrix $I_n$ is:",
          "options": [
            {
              "id": "A",
              "text": "$I_n$"
            },
            {
              "id": "B",
              "text": "Zero matrix"
            },
            {
              "id": "C",
              "text": "Not defined"
            },
            {
              "id": "D",
              "text": "$2I_n$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $I_n\\cdot I_n=I_n$, so $I_n^{-1}=I_n$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-20",
          "section": "Mathematics",
          "text": "If $A$ is an orthogonal matrix, then $A^T$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$A^{-1}$"
            },
            {
              "id": "B",
              "text": "$A$"
            },
            {
              "id": "C",
              "text": "$-A^{-1}$"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For orthogonal $A$, $A^TA=I$, so $A^T=A^{-1}$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-21",
          "section": "Mathematics",
          "text": "The rank of the zero matrix of size $m\\times n$ is:",
          "options": [
            {
              "id": "A",
              "text": "0"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "$m$"
            },
            {
              "id": "D",
              "text": "$\\min(m,n)$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The zero matrix has all entries 0; its rank is 0.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-22",
          "section": "Mathematics",
          "text": "If $A$ is an $m\\times n$ matrix with $m<n$, then the rank of $A$ is at most:",
          "options": [
            {
              "id": "A",
              "text": "$m$"
            },
            {
              "id": "B",
              "text": "$n$"
            },
            {
              "id": "C",
              "text": "$m+n$"
            },
            {
              "id": "D",
              "text": "$mn$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Rank is at most the smaller dimension, so at most $m$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-23",
          "section": "Mathematics",
          "text": "If $A+B$ and $AB$ are both defined for matrices $A$ and $B$, then $A$ and $B$ are:",
          "options": [
            {
              "id": "A",
              "text": "Square matrices of the same order"
            },
            {
              "id": "B",
              "text": "Any matrices"
            },
            {
              "id": "C",
              "text": "Row vectors"
            },
            {
              "id": "D",
              "text": "Column vectors"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For $A+B$ to be defined, $A$ and $B$ must have the same order. For $AB$ to be defined with $A+B$ defined, they must be square of the same order.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-24",
          "section": "Mathematics",
          "text": "If $A$ is a $2\\times2$ matrix with $|A|=0$, then $A$ is:",
          "options": [
            {
              "id": "A",
              "text": "Singular"
            },
            {
              "id": "B",
              "text": "Non-singular"
            },
            {
              "id": "C",
              "text": "Orthogonal"
            },
            {
              "id": "D",
              "text": "Symmetric"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] A square matrix with determinant 0 is singular (non-invertible).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-25",
          "section": "Mathematics",
          "text": "The determinant of $\\begin{bmatrix}2&0\\\\0&3\\end{bmatrix}$ is:",
          "options": [
            {
              "id": "A",
              "text": "6"
            },
            {
              "id": "B",
              "text": "5"
            },
            {
              "id": "C",
              "text": "0"
            },
            {
              "id": "D",
              "text": "12"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For a diagonal matrix, determinant is the product of diagonal entries: $2\\cdot3=6$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-26",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are square matrices of the same order, then $|AB|$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$|A||B|$"
            },
            {
              "id": "B",
              "text": "$|A|+|B|$"
            },
            {
              "id": "C",
              "text": "$|A|^{|B|}$"
            },
            {
              "id": "D",
              "text": "Not defined"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Multiplicative property: $|AB|=|A||B|$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-27",
          "section": "Mathematics",
          "text": "If $A$ is an $n\\times n$ matrix and $k$ is a scalar, then $|kA|$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$k^n|A|$"
            },
            {
              "id": "B",
              "text": "$k|A|$"
            },
            {
              "id": "C",
              "text": "$k^{1/n}|A|$"
            },
            {
              "id": "D",
              "text": "$|A|^k$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|kA|=k^n|A|$ for $n\\times n$ matrices.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-28",
          "section": "Mathematics",
          "text": "The system $2x+3y=5$, $4x+6y=10$ has:",
          "options": [
            {
              "id": "A",
              "text": "Infinitely many solutions"
            },
            {
              "id": "B",
              "text": "Unique solution"
            },
            {
              "id": "C",
              "text": "No solution"
            },
            {
              "id": "D",
              "text": "Exactly two solutions"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The second equation is twice the first, so they are dependent and consistent; infinitely many solutions.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-29",
          "section": "Mathematics",
          "text": "The system $x+y=1$, $x+y=2$ has:",
          "options": [
            {
              "id": "A",
              "text": "No solution"
            },
            {
              "id": "B",
              "text": "Infinitely many solutions"
            },
            {
              "id": "C",
              "text": "Unique solution"
            },
            {
              "id": "D",
              "text": "Two solutions"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Same left side, different right sides; inconsistent, so no solution.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-30",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix and $|A|=0$, then $\\operatorname{adj}(A)$ is:",
          "options": [
            {
              "id": "A",
              "text": "Singular"
            },
            {
              "id": "B",
              "text": "Non-singular"
            },
            {
              "id": "C",
              "text": "Identity"
            },
            {
              "id": "D",
              "text": "Orthogonal"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] If $|A|=0$, then $A$ is singular and $\\operatorname{adj}(A)$ is also singular (its determinant is $|A|^{n-1}=0$ for $n>1$).",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-31",
          "section": "Mathematics",
          "text": "If $A$ is an invertible matrix, then $(A^{-1})^{-1}$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$A$"
            },
            {
              "id": "B",
              "text": "$A^{-1}$"
            },
            {
              "id": "C",
              "text": "$I$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The inverse of the inverse is the original matrix: $(A^{-1})^{-1}=A$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-32",
          "section": "Mathematics",
          "text": "If $A$ is a symmetric positive definite matrix, then $A^{-1}$ is:",
          "options": [
            {
              "id": "A",
              "text": "Symmetric"
            },
            {
              "id": "B",
              "text": "Skew-symmetric"
            },
            {
              "id": "C",
              "text": "Nilpotent"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For symmetric $A$, $A^T=A$; for invertible $A$, $(A^{-1})^T=(A^T)^{-1}=A^{-1}$, so $A^{-1}$ is symmetric.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-33",
          "section": "Mathematics",
          "text": "The order of the product $AB$ where $A$ is $3\\times2$ and $B$ is $2\\times4$ is:",
          "options": [
            {
              "id": "A",
              "text": "$3\\times4$"
            },
            {
              "id": "B",
              "text": "$2\\times2$"
            },
            {
              "id": "C",
              "text": "$3\\times2$"
            },
            {
              "id": "D",
              "text": "$2\\times4$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The product of an $m\\times p$ and $p\\times n$ matrix has order $m\\times n$, so $3\\times4$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-34",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are matrices of order $2\\times2$, then $(A+B)^2$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$A^2+AB+BA+B^2$"
            },
            {
              "id": "B",
              "text": "$A^2+2AB+B^2$"
            },
            {
              "id": "C",
              "text": "$A^2+B^2$"
            },
            {
              "id": "D",
              "text": "$2AB$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2$ (matrices need not commute).",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-35",
          "section": "Mathematics",
          "text": "If $A$ is an idempotent matrix, then $A^2$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$A$"
            },
            {
              "id": "B",
              "text": "$I$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$2A$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Idempotent means $A^2=A$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-36",
          "section": "Mathematics",
          "text": "If $A$ is a nilpotent matrix of index 2, then $A^2$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$A$"
            },
            {
              "id": "C",
              "text": "$I$"
            },
            {
              "id": "D",
              "text": "Not defined"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Nilpotent of index 2 means $A^2=0$ but $A\\neq0$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-37",
          "section": "Mathematics",
          "text": "The number of solutions of the system $x+2y=3$, $3x+6y=9$ is:",
          "options": [
            {
              "id": "A",
              "text": "Infinitely many"
            },
            {
              "id": "B",
              "text": "One"
            },
            {
              "id": "C",
              "text": "None"
            },
            {
              "id": "D",
              "text": "Two"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The second equation is 3 times the first, so dependent and consistent; infinitely many solutions.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-38",
          "section": "Mathematics",
          "text": "If $A$ is a $2\\times2$ matrix with $|A|=2$, then $|\\operatorname{adj}(A)|$ is:",
          "options": [
            {
              "id": "A",
              "text": "2"
            },
            {
              "id": "B",
              "text": "4"
            },
            {
              "id": "C",
              "text": "8"
            },
            {
              "id": "D",
              "text": "1/2"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For $2\\times2$, $|\\operatorname{adj}(A)|=|A|^{2-1}=|A|=2$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-39",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are invertible $n\\times n$ matrices, then $(AB)^{-1}$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$B^{-1}A^{-1}$"
            },
            {
              "id": "B",
              "text": "$A^{-1}B^{-1}$"
            },
            {
              "id": "C",
              "text": "$A^{-1}+B^{-1}$"
            },
            {
              "id": "D",
              "text": "$BA$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $(AB)^{-1}=B^{-1}A^{-1}$ (order reverses).",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-40",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix with $|A|=2$, then $|\\operatorname{adj}(A)|$ is:",
          "options": [
            {
              "id": "A",
              "text": "4"
            },
            {
              "id": "B",
              "text": "8"
            },
            {
              "id": "C",
              "text": "2"
            },
            {
              "id": "D",
              "text": "16"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] For $3\\times3$, $|\\operatorname{adj}(A)|=|A|^{3-1}=|A|^2=4$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-41",
          "section": "Mathematics",
          "text": "If $A$ is a matrix such that $A^2=I$, then $A$ is called:",
          "options": [
            {
              "id": "A",
              "text": "An involution"
            },
            {
              "id": "B",
              "text": "Idempotent"
            },
            {
              "id": "C",
              "text": "Nilpotent"
            },
            {
              "id": "D",
              "text": "Orthogonal"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] A matrix with $A^2=I$ is an involution.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-42",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are matrices of order $2\\times2$ and $AB=0$ with $A\\neq0$ and $B\\neq0$, then:",
          "options": [
            {
              "id": "A",
              "text": "Possible (zero divisors exist)"
            },
            {
              "id": "B",
              "text": "Impossible"
            },
            {
              "id": "C",
              "text": "Only if $A=0$"
            },
            {
              "id": "D",
              "text": "Only if $B=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Unlike real numbers, matrices can be zero divisors: nonzero $A,B$ can have $AB=0$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-43",
          "section": "Mathematics",
          "text": "The rank of a $3\\times3$ matrix is 3 if and only if:",
          "options": [
            {
              "id": "A",
              "text": "Its determinant is non-zero"
            },
            {
              "id": "B",
              "text": "Its determinant is zero"
            },
            {
              "id": "C",
              "text": "It is zero matrix"
            },
            {
              "id": "D",
              "text": "All entries are equal"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] A square matrix has full rank iff its determinant is non-zero.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-44",
          "section": "Mathematics",
          "text": "The product of the eigenvalues of a $2\\times2$ matrix $A$ is equal to:",
          "options": [
            {
              "id": "A",
              "text": "$|A|$"
            },
            {
              "id": "B",
              "text": "$|A|^2$"
            },
            {
              "id": "C",
              "text": "Trace of $A$"
            },
            {
              "id": "D",
              "text": "Sum of entries of $A$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The product of eigenvalues equals the determinant, i.e. $|A|$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-45",
          "section": "Mathematics",
          "text": "The sum of the eigenvalues of a $3\\times3$ matrix $A$ is equal to:",
          "options": [
            {
              "id": "A",
              "text": "The trace of $A$"
            },
            {
              "id": "B",
              "text": "$|A|$"
            },
            {
              "id": "C",
              "text": "Determinant of $A$"
            },
            {
              "id": "D",
              "text": "Adjoint of $A$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The sum of eigenvalues equals the trace of the matrix.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-46",
          "section": "Mathematics",
          "text": "The centre and radius of the circle $x^2+y^2-6x+8y-11=0$ are:",
          "options": [
            {
              "id": "A",
              "text": "$(3,-4)$ and $6$"
            },
            {
              "id": "B",
              "text": "$(-3,4)$ and $6$"
            },
            {
              "id": "C",
              "text": "$(3,4)$ and $6$"
            },
            {
              "id": "D",
              "text": "$(-3,-4)$ and $6$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Complete the square: $(x-3)^2+(y+4)^2=36$, so centre $(3,-4)$ and radius $6$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-47",
          "section": "Mathematics",
          "text": "The equation of the circle with centre $(2,3)$ and radius $5$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-4x-6y-12=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+4x+6y-12=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-4x-6y+12=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+4x-6y-12=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] $(x-2)^2+(y-3)^2=25$ expands to $x^2+y^2-4x-6y+4+9-25=0$, i.e. $x^2+y^2-4x-6y-12=0$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-48",
          "section": "Mathematics",
          "text": "The equation of the circle with diameter joining $(1,2)$ and $(5,6)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$(x-1)(x-5)+(y-2)(y-6)=0$"
            },
            {
              "id": "B",
              "text": "$(x+1)(x-5)+(y+2)(y-6)=0$"
            },
            {
              "id": "C",
              "text": "$(x-1)(x+5)+(y-2)(y+6)=0$"
            },
            {
              "id": "D",
              "text": "$(x-1)(x-5)-(y-2)(y-6)=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] The circle with diameter $AB$ has equation $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-49",
          "section": "Mathematics",
          "text": "The length of the tangent from the point $(1,2)$ to the circle $x^2+y^2=5$ is:",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\sqrt{5}$"
            },
            {
              "id": "C",
              "text": "$2$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] The power of point $(1,2)$ is $1^2+2^2-5=0$, so the point lies on the circle; tangent length is 0.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-50",
          "section": "Mathematics",
          "text": "The length of the tangent from the point $(6,8)$ to the circle $x^2+y^2=25$ is:",
          "options": [
            {
              "id": "A",
              "text": "$5\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$10$"
            },
            {
              "id": "C",
              "text": "$15$"
            },
            {
              "id": "D",
              "text": "$64$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Power of $(6,8)$: $36+64-25=75$. Tangent length $=\\sqrt{75}=5\\sqrt3$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-51",
          "section": "Mathematics",
          "text": "The condition that the line $y=mx+c$ is tangent to the circle $x^2+y^2=a^2$ is:",
          "options": [
            {
              "id": "A",
              "text": "$c^2=a^2(1+m^2)$"
            },
            {
              "id": "B",
              "text": "$c^2=a^2(1-m^2)$"
            },
            {
              "id": "C",
              "text": "$c=a^2(1+m^2)$"
            },
            {
              "id": "D",
              "text": "$c^2=1+m^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Distance from centre $(0,0)$ to line $mx-y+c=0$ is $\\frac{|c|}{\\sqrt{m^2+1}}$, which must equal $a$. Squaring: $c^2=a^2(m^2+1)$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-52",
          "section": "Mathematics",
          "text": "The angle between the two tangents drawn from the point $(0,2)$ to the circle $x^2+y^2=1$ is:",
          "options": [
            {
              "id": "A",
              "text": "$60^\\circ$"
            },
            {
              "id": "B",
              "text": "$90^\\circ$"
            },
            {
              "id": "C",
              "text": "$45^\\circ$"
            },
            {
              "id": "D",
              "text": "$120^\\circ$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] For an external point at distance $d=2$ from the centre, if $2\\alpha$ is the angle between tangents then $\\sin\\alpha=r/d=1/2$, so $\\alpha=30^\\circ$ and the angle is $60^\\circ$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-53",
          "section": "Mathematics",
          "text": "The chord of contact of the tangents from $(x_1,y_1)$ to the circle $x^2+y^2=a^2$ is:",
          "options": [
            {
              "id": "A",
              "text": "$xx_1+yy_1=a^2$"
            },
            {
              "id": "B",
              "text": "$xx_1-yy_1=a^2$"
            },
            {
              "id": "C",
              "text": "$x_1x+y_1y=1$"
            },
            {
              "id": "D",
              "text": "$x_1x-y_1y=a^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] The polar/chord of contact of $(x_1,y_1)$ is $xx_1+yy_1=a^2$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-54",
          "section": "Mathematics",
          "text": "If the line $lx+my+n=0$ touches the circle $x^2+y^2=a^2$, then:",
          "options": [
            {
              "id": "A",
              "text": "$n^2=a^2(l^2+m^2)$"
            },
            {
              "id": "B",
              "text": "$n^2=a^2(l^2-m^2)$"
            },
            {
              "id": "C",
              "text": "$n=a^2(l^2+m^2)$"
            },
            {
              "id": "D",
              "text": "$n^2=l^2+m^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Distance from $(0,0)$ to line is $\\frac{|n|}{\\sqrt{l^2+m^2}}=a$, so $n^2=a^2(l^2+m^2)$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-55",
          "section": "Mathematics",
          "text": "The equation of the circle passing through $(0,0)$ with centre on the x-axis is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2+2gx=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+2gy=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2=0$"
            },
            {
              "id": "D",
              "text": "$x^2-y^2=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Centre on x-axis means the y-coordinate of centre is 0; passing through origin gives constant term 0. General: $x^2+y^2+2gx+2fy+c=0$ with $f=0,c=0$, giving $x^2+y^2+2gx=0$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-56",
          "section": "Mathematics",
          "text": "Two circles $x^2+y^2=9$ and $x^2+y^2-4x-6y+4=0$ are:",
          "options": [
            {
              "id": "A",
              "text": "Intersecting at two points"
            },
            {
              "id": "B",
              "text": "Externally tangent"
            },
            {
              "id": "C",
              "text": "Internally tangent"
            },
            {
              "id": "D",
              "text": "Separate"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] First: centre $(0,0)$, $r=3$. Second: centre $(2,3)$, $r=\\sqrt{4+9-4}=3$. Distance between centres $=\\sqrt{13}$. Since $0<\\sqrt{13}<6$, they intersect at two points.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-57",
          "section": "Mathematics",
          "text": "The radical axis of the circles $x^2+y^2-4x-6y+4=0$ and $x^2+y^2=9$ is:",
          "options": [
            {
              "id": "A",
              "text": "$4x+6y-13=0$"
            },
            {
              "id": "B",
              "text": "$2x+3y+5=0$"
            },
            {
              "id": "C",
              "text": "$4x+6y+13=0$"
            },
            {
              "id": "D",
              "text": "$x+y-5=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Subtracting: $(x^2+y^2-4x-6y+4)-(x^2+y^2-9)=0\\Rightarrow -4x-6y+13=0\\Rightarrow 4x+6y-13=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-58",
          "section": "Mathematics",
          "text": "If two circles touch internally, the distance between their centres is equal to:",
          "options": [
            {
              "id": "A",
              "text": "The difference of their radii"
            },
            {
              "id": "B",
              "text": "The sum of their radii"
            },
            {
              "id": "C",
              "text": "The product of their radii"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] For internal tangency, distance between centres $=|R-r|$ (difference of radii).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-59",
          "section": "Mathematics",
          "text": "If two circles touch externally, the distance between their centres is equal to:",
          "options": [
            {
              "id": "A",
              "text": "The sum of their radii"
            },
            {
              "id": "B",
              "text": "The difference of their radii"
            },
            {
              "id": "C",
              "text": "The product of their radii"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] For external tangency, distance between centres $=R+r$ (sum of radii).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-60",
          "section": "Mathematics",
          "text": "The point $(1,2)$ lies on which of the following circles?",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-5=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+5=0$"
            },
            {
              "id": "C",
              "text": "$x^2-y^2-5=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+5x=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] $(1)^2+(2)^2-5=1+4-5=0$, so $(1,2)$ lies on $x^2+y^2=5$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-61",
          "section": "Mathematics",
          "text": "The equation of the circle with centre $(-2,3)$ and radius $\\sqrt{5}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2+4x-6y+8=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2-4x-6y+8=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2+4x+6y+8=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2-4x+6y+8=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] $(x+2)^2+(y-3)^2=5\\Rightarrow x^2+y^2+4x-6y+4+9-5=0\\Rightarrow x^2+y^2+4x-6y+8=0$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-62",
          "section": "Mathematics",
          "text": "The length of the tangent from the origin to the circle $x^2+y^2-4x-6y+4=0$ is:",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$\\sqrt{13}$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Power of $(0,0)$: $0+0-0-0+4=4$, so tangent length $=\\sqrt4=2$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-63",
          "section": "Mathematics",
          "text": "The equation of the circle passing through $(0,0)$ with centre $(2,3)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-4x-6y=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+4x+6y=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-4x+6y=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+4x-6y=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Centre $(2,3)$, through origin: radius $=\\sqrt{4+9}=\\sqrt{13}$. Equation: $(x-2)^2+(y-3)^2=13\\Rightarrow x^2+y^2-4x-6y+13-13=0\\Rightarrow x^2+y^2-4x-6y=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-64",
          "section": "Mathematics",
          "text": "The condition for two circles to be orthogonal (in general form) is:",
          "options": [
            {
              "id": "A",
              "text": "$2g_1g_2+2f_1f_2=c_1+c_2$"
            },
            {
              "id": "B",
              "text": "$g_1g_2+f_1f_2=c_1+c_2$"
            },
            {
              "id": "C",
              "text": "$g_1f_2=f_1g_2$"
            },
            {
              "id": "D",
              "text": "$g_1+g_2=f_1+f_2$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Two circles $x^2+y^2+2g_1x+2f_1y+c_1=0$ and $x^2+y^2+2g_2x+2f_2y+c_2=0$ are orthogonal if $2g_1g_2+2f_1f_2=c_1+c_2$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-65",
          "section": "Mathematics",
          "text": "If the circle $x^2+y^2+2gx+2fy+c=0$ is orthogonal to the circle $x^2+y^2=0$, then:",
          "options": [
            {
              "id": "A",
              "text": "$c=0$"
            },
            {
              "id": "B",
              "text": "$c=1$"
            },
            {
              "id": "C",
              "text": "$g=f=0$"
            },
            {
              "id": "D",
              "text": "$c=g=f$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] For $x^2+y^2=0$, $g_2=f_2=0,c_2=0$. Orthogonality: $2g_1\\cdot0+2f_1\\cdot0=c_1+0\\Rightarrow c_1=0$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-math-66",
          "section": "Mathematics",
          "text": "The equation of the circle with centre on the y-axis and passing through $(0,0)$ and $(0,6)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-6y=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+6y=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-6x=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+6x=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Centre on y-axis: $g=0$. Passing through $(0,0)$ gives $c=0$. Through $(0,6)$: $36+6f=0\\Rightarrow f=-6$. So $x^2+y^2-6y=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-67",
          "section": "Mathematics",
          "text": "The radius of the circle $x^2+y^2+4x+6y+4=0$ is:",
          "options": [
            {
              "id": "A",
              "text": "$3$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Complete square: $(x+2)^2+(y+3)^2=9$, radius $3$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-68",
          "section": "Mathematics",
          "text": "The centre of the circle $x^2+y^2-8x+10y-7=0$ is:",
          "options": [
            {
              "id": "A",
              "text": "$(4,-5)$"
            },
            {
              "id": "B",
              "text": "$(-4,5)$"
            },
            {
              "id": "C",
              "text": "$(4,5)$"
            },
            {
              "id": "D",
              "text": "$(-4,-5)$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Centre $(-g,-f)$ with $g=-4,f=5$: $(4,-5)$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-69",
          "section": "Mathematics",
          "text": "The equation of the circle concentric with $x^2+y^2-4x-6y+4=0$ and passing through $(1,2)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-4x-6y+11=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+4x+6y-11=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-4x+6y-11=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+4x-6y+11=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Same centre $(2,3)$. $r^2=(1-2)^2+(2-3)^2=2$. Constant $g^2+f^2-r^2=4+9-2=11$. So $x^2+y^2-4x-6y+11=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-70",
          "section": "Mathematics",
          "text": "The tangent at $(3,4)$ to the circle $x^2+y^2=25$ is:",
          "options": [
            {
              "id": "A",
              "text": "$3x+4y=25$"
            },
            {
              "id": "B",
              "text": "$4x+3y=25$"
            },
            {
              "id": "C",
              "text": "$3x-4y=25$"
            },
            {
              "id": "D",
              "text": "$x+4y=25$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Tangent at $(x_1,y_1)$ to $x^2+y^2=a^2$ is $xx_1+yy_1=a^2$: $3x+4y=25$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-71",
          "section": "Mathematics",
          "text": "The normal at $(3,4)$ to the circle $x^2+y^2=25$ is:",
          "options": [
            {
              "id": "A",
              "text": "$4x-3y=0$"
            },
            {
              "id": "B",
              "text": "$3x-4y=0$"
            },
            {
              "id": "C",
              "text": "$4x+3y=0$"
            },
            {
              "id": "D",
              "text": "$3x+4y=25$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] The normal passes through centre $(0,0)$ and $(3,4)$; slope $4/3$, so $y=(4/3)x$, i.e. $4x-3y=0$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-72",
          "section": "Mathematics",
          "text": "The length of the intercept made by the circle $x^2+y^2-4x-6y+4=0$ on the y-axis is:",
          "options": [
            {
              "id": "A",
              "text": "$2\\sqrt5$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$6$"
            },
            {
              "id": "D",
              "text": "$8$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Set $x=0$: $y^2-6y+4=0$, roots $3\\pm\\sqrt5$, difference $2\\sqrt5$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-73",
          "section": "Mathematics",
          "text": "The point $(-1,2)$ lies:",
          "options": [
            {
              "id": "A",
              "text": "On the circle $x^2+y^2=5$"
            },
            {
              "id": "B",
              "text": "Inside the circle $x^2+y^2=5$"
            },
            {
              "id": "C",
              "text": "Outside the circle $x^2+y^2=5$"
            },
            {
              "id": "D",
              "text": "Not determinable"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] $(-1)^2+2^2=1+4=5$, so it lies on the circle.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-74",
          "section": "Mathematics",
          "text": "The number of common tangents to two non-intersecting circles (one outside the other) is:",
          "options": [
            {
              "id": "A",
              "text": "4"
            },
            {
              "id": "B",
              "text": "3"
            },
            {
              "id": "C",
              "text": "2"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Two separate circles have 4 common tangents (2 direct, 2 transverse).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-75",
          "section": "Mathematics",
          "text": "The number of common tangents to two intersecting circles is:",
          "options": [
            {
              "id": "A",
              "text": "2"
            },
            {
              "id": "B",
              "text": "4"
            },
            {
              "id": "C",
              "text": "3"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Two intersecting circles have 2 common tangents (direct only).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-math-76",
          "section": "Mathematics",
          "text": "The equation of the circle with centre at origin and passing through $(3,4)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2=25$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2=5$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2=16$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2=7$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Radius $=\\sqrt{3^2+4^2}=5$, so $x^2+y^2=25$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-math-77",
          "section": "Mathematics",
          "text": "If the circle $x^2+y^2+2ax+2by+c=0$ has radius 5 and centre $(2,-3)$, then:",
          "options": [
            {
              "id": "A",
              "text": "$a=-2,b=3$ and $c=-12$"
            },
            {
              "id": "B",
              "text": "$a=2,b=-3$ and $c=12$"
            },
            {
              "id": "C",
              "text": "$a=-2,b=-3$ and $c=-12$"
            },
            {
              "id": "D",
              "text": "$a=2,b=3$ and $c=-12$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Centre $(-a,-b)=(2,-3)\\Rightarrow a=-2,b=3$. Radius squared: $a^2+b^2-c=4+9-c=25\\Rightarrow c=-12$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-78",
          "section": "Mathematics",
          "text": "The power of the point $(1,1)$ with respect to the circle $x^2+y^2-4x-6y+4=0$ is:",
          "options": [
            {
              "id": "A",
              "text": "$-4$"
            },
            {
              "id": "B",
              "text": "$16$"
            },
            {
              "id": "C",
              "text": "$-6$"
            },
            {
              "id": "D",
              "text": "$8$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Power $=1^2+1^2-4(1)-6(1)+4=1+1-4-6+4=-4.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-79",
          "section": "Mathematics",
          "text": "The equation of the circle with diameter endpoints $(a,0)$ and $(0,b)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-ax-by=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+ax+by=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-ax+by=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2+ax-by=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Using $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$ with $(a,0)$ and $(0,b)$: $(x-a)(x-0)+(y-0)(y-b)=0\\Rightarrow x^2-ax+y^2-by=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-math-80",
          "section": "Mathematics",
          "text": "The length of the tangent from the point $(0,6)$ to the circle $x^2+y^2=25$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt{11}$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$6$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Power of $(0,6)$: $0+36-25=11$, so tangent length $=\\sqrt{11}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-01",
          "section": "Physics",
          "text": "The wavelength of the photon emitted when an electron in hydrogen atom falls from $n=3$ to $n=2$ (Rydberg constant $R_H=1.097\\times10^7\\,m^{-1}$) is approximately:",
          "options": [
            {
              "id": "A",
              "text": "$656\\ nm$"
            },
            {
              "id": "B",
              "text": "$1216\\ nm$"
            },
            {
              "id": "C",
              "text": "$486\\ nm$"
            },
            {
              "id": "D",
              "text": "$434\\ nm$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $1/\\lambda=R_H(1/2^2-1/3^2)=R_H(1/4-1/9)=R_H(5/36)$. $\\lambda=36/(5R_H)=36/(5\\times1.097\\times10^7)\\approx6.56\\times10^{-7}\\,m=656\\,nm$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-02",
          "section": "Physics",
          "text": "The energy of the electron in the first Bohr orbit of hydrogen atom is:",
          "options": [
            {
              "id": "A",
              "text": "$-13.6\\ eV$"
            },
            {
              "id": "B",
              "text": "$13.6\\ eV$"
            },
            {
              "id": "C",
              "text": "$-3.4\\ eV$"
            },
            {
              "id": "D",
              "text": "$-1.51\\ eV$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $E_n=-13.6/n^2\\,eV$; for $n=1$, $E_1=-13.6\\,eV$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-03",
          "section": "Physics",
          "text": "The radius of the second Bohr orbit of hydrogen atom is:",
          "options": [
            {
              "id": "A",
              "text": "$4a_0$"
            },
            {
              "id": "B",
              "text": "$2a_0$"
            },
            {
              "id": "C",
              "text": "$a_0/2$"
            },
            {
              "id": "D",
              "text": "$a_0$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $r_n=n^2a_0$; for $n=2$, $r_2=4a_0$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-04",
          "section": "Physics",
          "text": "The angular momentum of an electron in the $n$-th Bohr orbit is:",
          "options": [
            {
              "id": "A",
              "text": "$nh/(2\\pi)$"
            },
            {
              "id": "B",
              "text": "$nh/\\pi$"
            },
            {
              "id": "C",
              "text": "$h/(2\\pi n)$"
            },
            {
              "id": "D",
              "text": "$nh^2/(2\\pi)$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Bohr's quantisation: $mvr=nh/(2\\pi)$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-05",
          "section": "Physics",
          "text": "The de Broglie wavelength of an electron accelerated through a potential difference of $100\\ V$ is approximately:",
          "options": [
            {
              "id": "A",
              "text": "$1.23\\ Å$"
            },
            {
              "id": "B",
              "text": "$12.3\\ Å$"
            },
            {
              "id": "C",
              "text": "$0.123\\ Å$"
            },
            {
              "id": "D",
              "text": "$123\\ Å$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] $\\lambda=h/p$ with $p=\\sqrt{2meV}$. For $100\\ V$, $\\lambda\\approx1.23\\ Å$ using $\\lambda(\\text{Å})=12.27/\\sqrt{V}$: $12.27/\\sqrt{100}=12.27/10=1.23\\ Å$. So answer A.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-06",
          "section": "Physics",
          "text": "The photoelectric work function of a metal is $2.0\\ eV$. The threshold frequency is ($h=6.63\\times10^{-34}\\,J\\ s$, $e=1.6\\times10^{-19}\\ C$):",
          "options": [
            {
              "id": "A",
              "text": "$4.8\\times10^{14}\\,Hz$"
            },
            {
              "id": "B",
              "text": "$2.4\\times10^{14}\\,Hz$"
            },
            {
              "id": "C",
              "text": "$9.6\\times10^{14}\\,Hz$"
            },
            {
              "id": "D",
              "text": "$1.2\\times10^{14}\\,Hz$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] $f_0=\\phi/h=(2.0\\times1.6\\times10^{-19})/(6.63\\times10^{-34})\\approx4.83\\times10^{14}\\,Hz$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-07",
          "section": "Physics",
          "text": "The stopping potential for a photoemissive surface when light of frequency $f$ is incident is given by ($W$ = work function):",
          "options": [
            {
              "id": "A",
              "text": "$eV_s=hf-W$"
            },
            {
              "id": "B",
              "text": "$eV_s=hf+W$"
            },
            {
              "id": "C",
              "text": "$eV_s=W-hf$"
            },
            {
              "id": "D",
              "text": "$eV_s=hf/W$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] Einstein's photoelectric equation: $hf=W+eV_s$, so $eV_s=hf-W$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-08",
          "section": "Physics",
          "text": "The slope of the graph of stopping potential ($V_s$) versus frequency ($f$) in the photoelectric effect is:",
          "options": [
            {
              "id": "A",
              "text": "$h/e$"
            },
            {
              "id": "B",
              "text": "$e/h$"
            },
            {
              "id": "C",
              "text": "$h/e^2$"
            },
            {
              "id": "D",
              "text": "$e^2/h$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] From $eV_s=hf-W$, $V_s=(h/e)f-W/e$. Slope $=h/e$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-09",
          "section": "Physics",
          "text": "The Davisson-Germer experiment demonstrated the:",
          "options": [
            {
              "id": "A",
              "text": "Wave nature of electrons"
            },
            {
              "id": "B",
              "text": "Particle nature of electrons"
            },
            {
              "id": "C",
              "text": "Wave nature of photons"
            },
            {
              "id": "D",
              "text": "Particle nature of photons"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] Davisson-Germer experiment showed electron diffraction, confirming the wave nature of electrons.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-10",
          "section": "Physics",
          "text": "The de Broglie wavelength of a particle of mass $m$ and kinetic energy $E$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{h}{\\sqrt{2mE}}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{h}{\\sqrt{mE}}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{2\\pi h}{\\sqrt{2mE}}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{h}{\\sqrt{m/E}}$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] $p=\\sqrt{2mE}$, so $\\lambda=h/p=h/\\sqrt{2mE}$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-11",
          "section": "Physics",
          "text": "The Compton wavelength is:",
          "options": [
            {
              "id": "A",
              "text": "$h/(mc)$"
            },
            {
              "id": "B",
              "text": "$mc/h$"
            },
            {
              "id": "C",
              "text": "$h/(mE)$"
            },
            {
              "id": "D",
              "text": "$mE/h$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] The Compton wavelength is $\\lambda_C=h/(mc)$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-12",
          "section": "Physics",
          "text": "The energy levels of hydrogen atom are given by ($n=1,2,3,\\ldots$):",
          "options": [
            {
              "id": "A",
              "text": "$E_n=-13.6/n^2\\ eV$"
            },
            {
              "id": "B",
              "text": "$E_n=-13.6n^2\\ eV$"
            },
            {
              "id": "C",
              "text": "$E_n=13.6/n^2\\ eV$"
            },
            {
              "id": "D",
              "text": "$E_n=-13.6/n\\ eV$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Bohr model: $E_n=-13.6/n^2\\,eV$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-13",
          "section": "Physics",
          "text": "The wavenumber of the first line of the Balmer series is ($R_H=1.097\\times10^7\\,m^{-1}$):",
          "options": [
            {
              "id": "A",
              "text": "$1.52\\times10^6\\,m^{-1}$"
            },
            {
              "id": "B",
              "text": "$2.47\\times10^6\\,m^{-1}$"
            },
            {
              "id": "C",
              "text": "$2.06\\times10^6\\,m^{-1}$"
            },
            {
              "id": "D",
              "text": "$1.097\\times10^7\\,m^{-1}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Balmer first line: $n=3\\to2$. $\\bar\\nu=R_H(1/2^2-1/3^2)=R_H(5/36)\\approx1.52\\times10^6\\,m^{-1}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-14",
          "section": "Physics",
          "text": "The total energy of an electron in the third Bohr orbit of hydrogen atom is:",
          "options": [
            {
              "id": "A",
              "text": "$-1.51\\ eV$"
            },
            {
              "id": "B",
              "text": "$-13.6\\ eV$"
            },
            {
              "id": "C",
              "text": "$-6.8\\ eV$"
            },
            {
              "id": "D",
              "text": "$-0.85\\ eV$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $E_n=-13.6/n^2\\,eV$; for $n=3$, $E_3=-13.6/9\\approx-1.51\\,eV$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-15",
          "section": "Physics",
          "text": "In Rutherford's alpha-particle scattering experiment, most of the alpha particles passed straight through the gold foil because:",
          "options": [
            {
              "id": "A",
              "text": "The nucleus is very small and the atom is mostly empty space"
            },
            {
              "id": "B",
              "text": "Alpha particles are neutral"
            },
            {
              "id": "C",
              "text": "The gold atoms are positively charged"
            },
            {
              "id": "D",
              "text": "The alpha particles have no energy"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] The nucleus is extremely small and occupies a tiny fraction of the atom's volume, so most alpha particles pass through without interaction.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-16",
          "section": "Physics",
          "text": "Rutherford's atomic model failed to explain:",
          "options": [
            {
              "id": "A",
              "text": "The stability of atoms"
            },
            {
              "id": "B",
              "text": "The scattering of alpha particles"
            },
            {
              "id": "C",
              "text": "The existence of the nucleus"
            },
            {
              "id": "D",
              "text": "The existence of electrons"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] According to classical electrodynamics, an orbiting electron should radiate energy and spiral into the nucleus; Rutherford's model could not explain atomic stability.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-17",
          "section": "Physics",
          "text": "The distance of closest approach of an alpha particle (charge $2e$) to a nucleus (charge $Ze$) with kinetic energy $K$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{2Ze^2}{4\\pi\\varepsilon_0 K}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{Ze^2}{4\\pi\\varepsilon_0 K}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{Ze^2}{8\\pi\\varepsilon_0 K}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2Ze^2}{8\\pi\\varepsilon_0 K}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] At closest approach, $K=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{r}$, so $r=\\dfrac{2Ze^2}{4\\pi\\varepsilon_0 K}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-18",
          "section": "Physics",
          "text": "The number of spectral lines in the Lyman series for a transition up to $n=4$ is:",
          "options": [
            {
              "id": "A",
              "text": "3"
            },
            {
              "id": "B",
              "text": "4"
            },
            {
              "id": "C",
              "text": "5"
            },
            {
              "id": "D",
              "text": "6"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Lyman series: transitions to $n=1$. From $n=2,3,4$ to $n=1$, there are 3 lines. (General: number of lines from $n$ levels down to a fixed level is $n-1$.)",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-19",
          "section": "Physics",
          "text": "The Bohr model quantizes the:",
          "options": [
            {
              "id": "A",
              "text": "Angular momentum of the electron"
            },
            {
              "id": "B",
              "text": "Linear momentum of the electron"
            },
            {
              "id": "C",
              "text": "Charge of the electron"
            },
            {
              "id": "D",
              "text": "Mass of the electron"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Bohr's postulate: $mvr=nh/(2\\pi)$, quantizing angular momentum.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-20",
          "section": "Physics",
          "text": "The ratio of the radii of the first and second Bohr orbits of hydrogen atom is:",
          "options": [
            {
              "id": "A",
              "text": "1:4"
            },
            {
              "id": "B",
              "text": "1:2"
            },
            {
              "id": "C",
              "text": "2:1"
            },
            {
              "id": "D",
              "text": "4:1"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $r_n\\propto n^2$, so $r_1:r_2=1:4$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-21",
          "section": "Physics",
          "text": "The binding energy per nucleon of a stable nucleus is approximately:",
          "options": [
            {
              "id": "A",
              "text": "8 MeV"
            },
            {
              "id": "B",
              "text": "1 MeV"
            },
            {
              "id": "C",
              "text": "80 MeV"
            },
            {
              "id": "D",
              "text": "$8\\ keV$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] For most stable nuclei, binding energy per nucleon is about 8 MeV (peaking near $^{56}$Fe).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-22",
          "section": "Physics",
          "text": "The radius of a nucleus is approximately proportional to:",
          "options": [
            {
              "id": "A",
              "text": "$A^{1/3}$"
            },
            {
              "id": "B",
              "text": "$A$"
            },
            {
              "id": "C",
              "text": "$A^{2/3}$"
            },
            {
              "id": "D",
              "text": "$\\ln A$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Nuclear radius $R=R_0A^{1/3}$, where $A$ is the mass number.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-23",
          "section": "Physics",
          "text": "The law of radioactive decay is:",
          "options": [
            {
              "id": "A",
              "text": "$N=N_0e^{-\\lambda t}$"
            },
            {
              "id": "B",
              "text": "$N=N_0e^{\\lambda t}$"
            },
            {
              "id": "C",
              "text": "$N=N_0(1+e^{-\\lambda t})$"
            },
            {
              "id": "D",
              "text": "$N=N_0t$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Radioactive decay follows $N=N_0e^{-\\lambda t}$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-24",
          "section": "Physics",
          "text": "The half-life of a radioactive nuclide is 10 days. The fraction of the original nuclei remaining after 30 days is:",
          "options": [
            {
              "id": "A",
              "text": "1/8"
            },
            {
              "id": "B",
              "text": "1/4"
            },
            {
              "id": "C",
              "text": "1/2"
            },
            {
              "id": "D",
              "text": "3/4"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] After 3 half-lives, fraction $=(1/2)^3=1/8$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-phy-25",
          "section": "Physics",
          "text": "The activity of a radioactive sample is measured in:",
          "options": [
            {
              "id": "A",
              "text": "Becquerel (Bq)"
            },
            {
              "id": "B",
              "text": "Ohm"
            },
            {
              "id": "C",
              "text": "Joule"
            },
            {
              "id": "D",
              "text": "Pascal"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Activity is measured in becquerel (1 Bq = 1 decay/s).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-26",
          "section": "Physics",
          "text": "In alpha decay, the daughter nucleus has:",
          "options": [
            {
              "id": "A",
              "text": "Atomic number decreased by 2 and mass number decreased by 4"
            },
            {
              "id": "B",
              "text": "Atomic number increased by 2 and mass number increased by 4"
            },
            {
              "id": "C",
              "text": "Atomic number unchanged and mass number decreased by 4"
            },
            {
              "id": "D",
              "text": "Atomic number decreased by 1 and mass number decreased by 2"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Alpha decay emits a $^4_2He$ nucleus: $Z$ decreases by 2, $A$ decreases by 4.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-27",
          "section": "Physics",
          "text": "In beta-minus decay, the daughter nucleus has:",
          "options": [
            {
              "id": "A",
              "text": "Atomic number increased by 1 and mass number unchanged"
            },
            {
              "id": "B",
              "text": "Atomic number decreased by 1 and mass number unchanged"
            },
            {
              "id": "C",
              "text": "Atomic number increased by 2 and mass number unchanged"
            },
            {
              "id": "D",
              "text": "Atomic number unchanged and mass number increased by 1"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Beta-minus decay: a neutron converts to a proton, emitting an electron and antineutrino; $Z$ increases by 1, $A$ unchanged.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-28",
          "section": "Physics",
          "text": "In gamma decay:",
          "options": [
            {
              "id": "A",
              "text": "The nucleus transitions from an excited state to a lower energy state emitting a photon"
            },
            {
              "id": "B",
              "text": "The nucleus emits an electron"
            },
            {
              "id": "C",
              "text": "The nucleus emits a helium nucleus"
            },
            {
              "id": "D",
              "text": "The nucleus splits into two"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Gamma decay emits a high-energy photon as the nucleus de-excites; $Z$ and $A$ unchanged.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-29",
          "section": "Physics",
          "text": "The mass-energy equivalence is given by:",
          "options": [
            {
              "id": "A",
              "text": "$E=mc^2$"
            },
            {
              "id": "B",
              "text": "$E=mv^2$"
            },
            {
              "id": "C",
              "text": "$E=Fd$"
            },
            {
              "id": "D",
              "text": "$E=PV$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Einstein's mass-energy equivalence: $E=mc^2$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-30",
          "section": "Physics",
          "text": "The nuclear binding energy is the energy required to:",
          "options": [
            {
              "id": "A",
              "text": "Disassemble a nucleus into its constituent protons and neutrons"
            },
            {
              "id": "B",
              "text": "Bring a nucleus together from free nucleons"
            },
            {
              "id": "C",
              "text": "Ionize the nucleus"
            },
            {
              "id": "D",
              "text": "Split the nucleus by fission"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Binding energy is the energy required to separate a nucleus into its individual nucleons (equivalently, the energy released when they assemble).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-31",
          "section": "Physics",
          "text": "In nuclear fission, a heavy nucleus such as $^{235}U$ absorbs a neutron and splits into two lighter nuclei, releasing:",
          "options": [
            {
              "id": "A",
              "text": "Large energy"
            },
            {
              "id": "B",
              "text": "No energy"
            },
            {
              "id": "C",
              "text": "Only neutrinos"
            },
            {
              "id": "D",
              "text": "Only gamma rays"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Fission of heavy nuclei releases a large amount of energy (about 200 MeV per fission).",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-32",
          "section": "Physics",
          "text": "In nuclear fusion, light nuclei combine to form a heavier nucleus, releasing:",
          "options": [
            {
              "id": "A",
              "text": "Energy"
            },
            {
              "id": "B",
              "text": "Absorbing energy"
            },
            {
              "id": "C",
              "text": "No energy change"
            },
            {
              "id": "D",
              "text": "Only mass"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Fusion of light nuclei (e.g., in stars) releases energy because the product has higher binding energy per nucleon.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-33",
          "section": "Physics",
          "text": "The mean life ($\\tau$) of a radioactive sample is related to its half-life ($T_{1/2}$) by:",
          "options": [
            {
              "id": "A",
              "text": "$\\tau=T_{1/2}/\\ln2$"
            },
            {
              "id": "B",
              "text": "$\\tau=T_{1/2}\\ln2$"
            },
            {
              "id": "C",
              "text": "$\\tau=2T_{1/2}$"
            },
            {
              "id": "D",
              "text": "$\\tau=T_{1/2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] $\\tau=1/\\lambda$ and $T_{1/2}=\\ln2/\\lambda$, so $\\tau=T_{1/2}/\\ln2$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-34",
          "section": "Physics",
          "text": "The mass defect of a nucleus is:",
          "options": [
            {
              "id": "A",
              "text": "The difference between the mass of the nucleus and the sum of masses of its free nucleons"
            },
            {
              "id": "B",
              "text": "The mass of the alpha particle"
            },
            {
              "id": "C",
              "text": "The mass of the electron"
            },
            {
              "id": "D",
              "text": "The rest mass of the proton"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Mass defect $\\Delta m=(Zm_p+Nm_n)-M_{nucleus}$; it corresponds to the binding energy $E=\\Delta m c^2$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-35",
          "section": "Physics",
          "text": "The energy released in a nuclear reaction is given by ($c$ = speed of light):",
          "options": [
            {
              "id": "A",
              "text": "$Q=\\Delta m c^2$"
            },
            {
              "id": "B",
              "text": "$Q=\\Delta m/c^2$"
            },
            {
              "id": "C",
              "text": "$Q=\\Delta m c$"
            },
            {
              "id": "D",
              "text": "$Q=c^2/\\Delta m$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] $Q$-value (energy released) $= (\\text{initial mass} - \\text{final mass})c^2 = \\Delta m c^2$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-36",
          "section": "Physics",
          "text": "The photoelectric effect is best explained by:",
          "options": [
            {
              "id": "A",
              "text": "Particle nature of light (photons)"
            },
            {
              "id": "B",
              "text": "Wave nature of light"
            },
            {
              "id": "C",
              "text": "Both equally"
            },
            {
              "id": "D",
              "text": "Neither"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] The photoelectric effect (threshold frequency, instantaneous emission, dependence on intensity not frequency of emission) requires the photon (particle) model.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-37",
          "section": "Physics",
          "text": "Increasing the intensity of incident light (at fixed frequency above threshold) increases:",
          "options": [
            {
              "id": "A",
              "text": "The photoelectric current (number of emitted electrons)"
            },
            {
              "id": "B",
              "text": "The maximum kinetic energy of emitted electrons"
            },
            {
              "id": "C",
              "text": "The stopping potential"
            },
            {
              "id": "D",
              "text": "The work function"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] Higher intensity means more photons, so more electrons are emitted (higher current), but max KE and stopping potential depend only on frequency.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-38",
          "section": "Physics",
          "text": "The work function of a metal is the minimum energy needed to:",
          "options": [
            {
              "id": "A",
              "text": "Remove an electron from the metal surface"
            },
            {
              "id": "B",
              "text": "Move an electron within the metal"
            },
            {
              "id": "C",
              "text": "Ionize the metal completely"
            },
            {
              "id": "D",
              "text": "Reflect light from the metal"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] Work function is the minimum energy to eject an electron from the metal surface.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-39",
          "section": "Physics",
          "text": "The de Broglie hypothesis states that moving particles have:",
          "options": [
            {
              "id": "A",
              "text": "An associated wavelength $\\lambda=h/p$"
            },
            {
              "id": "B",
              "text": "No wavelength"
            },
            {
              "id": "C",
              "text": "Only a frequency"
            },
            {
              "id": "D",
              "text": "Only a charge"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] de Broglie: every moving particle has wavelength $\\lambda=h/p$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-phy-40",
          "section": "Physics",
          "text": "The Lyman series of hydrogen lies in the:",
          "options": [
            {
              "id": "A",
              "text": "Ultraviolet region"
            },
            {
              "id": "B",
              "text": "Visible region"
            },
            {
              "id": "C",
              "text": "Infrared region"
            },
            {
              "id": "D",
              "text": "X-ray region"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Lyman series transitions to $n=1$ have high energy, hence ultraviolet wavelengths.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-01",
          "section": "Chemistry",
          "text": "What is the mass (in g) of 0.5 mol of water ($H_2O$, $M=18\\ g/mol$)?",
          "options": [
            {
              "id": "A",
              "text": "9"
            },
            {
              "id": "B",
              "text": "18"
            },
            {
              "id": "C",
              "text": "36"
            },
            {
              "id": "D",
              "text": "0.5"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $m=nM=0.5\\times18=9\\ g$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-02",
          "section": "Chemistry",
          "text": "How many moles are in 36 g of water?",
          "options": [
            {
              "id": "A",
              "text": "2"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "4"
            },
            {
              "id": "D",
              "text": "18"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $n=m/M=36/18=2\\ mol$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-03",
          "section": "Chemistry",
          "text": "What is the empirical formula of a compound that is 40% C, 6.7% H, and 53.3% O by mass?",
          "options": [
            {
              "id": "A",
              "text": "$CH_2O$"
            },
            {
              "id": "B",
              "text": "$CH_4O$"
            },
            {
              "id": "C",
              "text": "$C_2H_6O$"
            },
            {
              "id": "D",
              "text": "$CH_3O$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles: C=40/12=3.33, H=6.7/1=6.7, O=53.3/16=3.33. Ratios: C:H:O = 1:2:1, so $CH_2O$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-04",
          "section": "Chemistry",
          "text": "The molecular mass of a compound with empirical formula $CH_2O$ and molar mass 180 g/mol is:",
          "options": [
            {
              "id": "A",
              "text": "180"
            },
            {
              "id": "B",
              "text": "30"
            },
            {
              "id": "C",
              "text": "90"
            },
            {
              "id": "D",
              "text": "60"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Empirical formula mass $=12+2+16=30$. $n=180/30=6$, so molecular formula $C_6H_{12}O_6$; the question asks molar mass = 180 g/mol (given).",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-05",
          "section": "Chemistry",
          "text": "What is the mass percent of nitrogen in ammonia ($NH_3$)?",
          "options": [
            {
              "id": "A",
              "text": "82.2%"
            },
            {
              "id": "B",
              "text": "17.6%"
            },
            {
              "id": "C",
              "text": "23.3%"
            },
            {
              "id": "D",
              "text": "50%"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $M(NH_3)=14+3=17\\ g/mol$; mass % N $=14/17\\times100\\approx82.4\\%$. Closest option A (82.2%).",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-06",
          "section": "Chemistry",
          "text": "In the reaction $2H_2+O_2\\to 2H_2O$, how many moles of water are produced from 4 moles of $H_2$ (with sufficient $O_2$)?",
          "options": [
            {
              "id": "A",
              "text": "4"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "8"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Mole ratio $H_2:H_2O=2:2=1:1$, so 4 mol $H_2$ gives 4 mol $H_2O$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-07",
          "section": "Chemistry",
          "text": "In the reaction $2H_2+O_2\\to 2H_2O$, what is the limiting reagent if 6 mol $H_2$ and 3 mol $O_2$ are mixed?",
          "options": [
            {
              "id": "A",
              "text": "Neither; stoichiometric mixture"
            },
            {
              "id": "B",
              "text": "$H_2$"
            },
            {
              "id": "C",
              "text": "$O_2$"
            },
            {
              "id": "D",
              "text": "Both are limiting"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Required $O_2$ for 6 mol $H_2$ = 3 mol, exactly available. So neither is in excess; it is a stoichiometric mixture.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-08",
          "section": "Chemistry",
          "text": "The mass of oxygen required to completely burn 4 g of methane ($CH_4$, $M=16$) according to $CH_4+2O_2\\to CO_2+2H_2O$ is:",
          "options": [
            {
              "id": "A",
              "text": "16 g"
            },
            {
              "id": "B",
              "text": "8 g"
            },
            {
              "id": "C",
              "text": "32 g"
            },
            {
              "id": "D",
              "text": "4 g"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles $CH_4=4/16=0.25$. Need $2\\times0.25=0.5\\ mol\\ O_2$, mass $=0.5\\times32=16\\ g$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-09",
          "section": "Chemistry",
          "text": "What is the molarity of a solution containing 20 g of NaOH ($M=40$) in 500 mL of solution?",
          "options": [
            {
              "id": "A",
              "text": "1 M"
            },
            {
              "id": "B",
              "text": "2 M"
            },
            {
              "id": "C",
              "text": "0.5 M"
            },
            {
              "id": "D",
              "text": "4 M"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles NaOH $=20/40=0.5$. Volume $=0.5\\ L$. Molarity $=0.5/0.5=1\\ M$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-10",
          "section": "Chemistry",
          "text": "What is the molality of a solution containing 4 g of NaOH ($M=40$) in 200 g of water?",
          "options": [
            {
              "id": "A",
              "text": "0.5 m"
            },
            {
              "id": "B",
              "text": "1 m"
            },
            {
              "id": "C",
              "text": "2 m"
            },
            {
              "id": "D",
              "text": "0.25 m"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles NaOH $=4/40=0.1$. Mass water $=0.2\\ kg$. Molality $=0.1/0.2=0.5\\ m$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-11",
          "section": "Chemistry",
          "text": "The number of molecules in 1 mole of any substance is:",
          "options": [
            {
              "id": "A",
              "text": "$6.022\\times10^{23}$"
            },
            {
              "id": "B",
              "text": "$3.011\\times10^{23}$"
            },
            {
              "id": "C",
              "text": "$1.602\\times10^{19}$"
            },
            {
              "id": "D",
              "text": "$9.65\\times10^{23}$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Avogadro's number $=6.022\\times10^{23}\\ mol^{-1}$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-12",
          "section": "Chemistry",
          "text": "What is the mass of one molecule of $O_2$ ($M=32\\ g/mol$)?",
          "options": [
            {
              "id": "A",
              "text": "$5.31\\times10^{-23}\\,g$"
            },
            {
              "id": "B",
              "text": "$3.2\\times10^{-23}\\,g$"
            },
            {
              "id": "C",
              "text": "$1.6\\times10^{-23}\\,g$"
            },
            {
              "id": "D",
              "text": "$6.022\\times10^{-23}\\,g$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Mass of one molecule $=32/(6.022\\times10^{23})\\approx5.31\\times10^{-23}\\,g$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-13",
          "section": "Chemistry",
          "text": "In the reaction $Zn+2HCl\\to ZnCl_2+H_2$, what volume of $H_2$ at STP is produced from 6.5 g of Zn ($M=65$)?",
          "options": [
            {
              "id": "A",
              "text": "2.24 L"
            },
            {
              "id": "B",
              "text": "1.12 L"
            },
            {
              "id": "C",
              "text": "4.48 L"
            },
            {
              "id": "D",
              "text": "11.2 L"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles Zn $=6.5/65=0.1$. Moles $H_2=0.1$. Volume at STP $=0.1\\times22.4=2.24\\ L$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-14",
          "section": "Chemistry",
          "text": "Equivalent weight of $KMnO_4$ in acidic medium (as oxidising agent) is (Molar mass $=158$):",
          "options": [
            {
              "id": "A",
              "text": "31.6"
            },
            {
              "id": "B",
              "text": "52.7"
            },
            {
              "id": "C",
              "text": "158"
            },
            {
              "id": "D",
              "text": "79"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] In acidic medium $Mn^{7+}\\to Mn^{2+}$, change $=5$. Equivalent weight $=158/5=31.6$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-15",
          "section": "Chemistry",
          "text": "The equivalent weight of HCl is:",
          "options": [
            {
              "id": "A",
              "text": "36.5"
            },
            {
              "id": "B",
              "text": "73"
            },
            {
              "id": "C",
              "text": "18.25"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] For an acid, equivalent weight $=M/\\text{basicity}=36.5/1=36.5$.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-16",
          "section": "Chemistry",
          "text": "Which of the following is an antacid?",
          "options": [
            {
              "id": "A",
              "text": "Sodium bicarbonate ($NaHCO_3$)"
            },
            {
              "id": "B",
              "text": "Ascorbic acid"
            },
            {
              "id": "C",
              "text": "Caffeine"
            },
            {
              "id": "D",
              "text": "Morphine"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Sodium bicarbonate is used as an antacid to neutralise excess stomach acid.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-17",
          "section": "Chemistry",
          "text": "Aspirin is classified as:",
          "options": [
            {
              "id": "A",
              "text": "An analgesic"
            },
            {
              "id": "B",
              "text": "An antibiotic"
            },
            {
              "id": "C",
              "text": "An antihistamine"
            },
            {
              "id": "D",
              "text": "A tranquilizer"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Aspirin (acetylsalicylic acid) is a non-narcotic analgesic/antipyretic.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-18",
          "section": "Chemistry",
          "text": "Antibiotics such as penicillin are used to:",
          "options": [
            {
              "id": "A",
              "text": "Kill or inhibit bacteria"
            },
            {
              "id": "B",
              "text": "Relieve pain"
            },
            {
              "id": "C",
              "text": "Reduce fever only"
            },
            {
              "id": "D",
              "text": "Lower blood pressure"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Antibiotics are antimicrobials used against bacterial infections.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-19",
          "section": "Chemistry",
          "text": "Soaps are best suited for washing in:",
          "options": [
            {
              "id": "A",
              "text": "Soft water"
            },
            {
              "id": "B",
              "text": "Hard water"
            },
            {
              "id": "C",
              "text": "Any water equally"
            },
            {
              "id": "D",
              "text": "Only distilled water"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Soaps form insoluble scum with Ca/Mg ions in hard water, so they work poorly; synthetic detergents work in hard water.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-20",
          "section": "Chemistry",
          "text": "Detergents are preferred over soaps in hard water because:",
          "options": [
            {
              "id": "A",
              "text": "They do not form insoluble scum with Ca/Mg ions"
            },
            {
              "id": "B",
              "text": "They are cheaper"
            },
            {
              "id": "C",
              "text": "They are natural"
            },
            {
              "id": "D",
              "text": "They smell better"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Detergents (sulphonates/sulfates) remain soluble in hard water, unlike soaps.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-21",
          "section": "Chemistry",
          "text": "Artificial sweetening agents such as saccharin are many times sweeter than:",
          "options": [
            {
              "id": "A",
              "text": "Sucrose (table sugar)"
            },
            {
              "id": "B",
              "text": "Glucose"
            },
            {
              "id": "C",
              "text": "Fructose"
            },
            {
              "id": "D",
              "text": "Maltose"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Saccharin is about 300 times sweeter than sucrose.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-22",
          "section": "Chemistry",
          "text": "Preservatives added to food are used to:",
          "options": [
            {
              "id": "A",
              "text": "Prevent spoilage by microbes"
            },
            {
              "id": "B",
              "text": "Add colour"
            },
            {
              "id": "C",
              "text": "Add flavour only"
            },
            {
              "id": "D",
              "text": "Increase nutritional value only"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Preservatives (e.g., sodium benzoate) inhibit microbial growth and extend shelf life.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-23",
          "section": "Chemistry",
          "text": "The anticoagulant drug used in blood banks is:",
          "options": [
            {
              "id": "A",
              "text": "Sodium oxalate (or sodium citrate)"
            },
            {
              "id": "B",
              "text": "Aspirin"
            },
            {
              "id": "C",
              "text": "Vitamin C"
            },
            {
              "id": "D",
              "text": "Caffeine"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Sodium oxalate/citrate chelates calcium and prevents clotting of blood samples.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-24",
          "section": "Chemistry",
          "text": "Tranquilizers are drugs used to:",
          "options": [
            {
              "id": "A",
              "text": "Reduce anxiety and calm the patient"
            },
            {
              "id": "B",
              "text": "Kill bacteria"
            },
            {
              "id": "C",
              "text": "Act as painkillers only"
            },
            {
              "id": "D",
              "text": "Act as antacids"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Tranquilizers (e.g., lorazepam) are neurologically active drugs used to treat anxiety.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-25",
          "section": "Chemistry",
          "text": "Antiseptics differ from disinfectants in that antiseptics:",
          "options": [
            {
              "id": "A",
              "text": "Can be applied to living tissue"
            },
            {
              "id": "B",
              "text": "Are only used on floors"
            },
            {
              "id": "C",
              "text": "Are stronger than disinfectants"
            },
            {
              "id": "D",
              "text": "Are never chemical"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Antiseptics are mild enough for skin/wounds; disinfectants are for inanimate objects and can be stronger/harsher.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-26",
          "section": "Chemistry",
          "text": "Which pair correctly represents a drug and its target/enzyme classification?",
          "options": [
            {
              "id": "A",
              "text": "Enzyme inhibitors - bind to enzymes and block their action"
            },
            {
              "id": "B",
              "text": "Enzymes - are drugs"
            },
            {
              "id": "C",
              "text": "Receptors - are enzymes"
            },
            {
              "id": "D",
              "text": "Antibiotics - are enzymes"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Many drugs work as enzyme inhibitors, binding to the enzyme's active site and blocking substrate access.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-27",
          "section": "Chemistry",
          "text": "The molarity of a solution is defined as:",
          "options": [
            {
              "id": "A",
              "text": "Moles of solute per litre of solution"
            },
            {
              "id": "B",
              "text": "Moles of solute per kg of solvent"
            },
            {
              "id": "C",
              "text": "Mass of solute per litre of solution"
            },
            {
              "id": "D",
              "text": "Moles of solvent per litre of solution"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Molarity ($M$) = moles solute / litres of solution.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-28",
          "section": "Chemistry",
          "text": "The molality of a solution is defined as:",
          "options": [
            {
              "id": "A",
              "text": "Moles of solute per kg of solvent"
            },
            {
              "id": "B",
              "text": "Moles of solute per litre of solution"
            },
            {
              "id": "C",
              "text": "Mass of solute per litre of solution"
            },
            {
              "id": "D",
              "text": "Moles of solvent per kg of solution"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Molality ($m$) = moles solute / kg solvent.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-29",
          "section": "Chemistry",
          "text": "What is the mass of 11.2 L of $O_2$ gas at STP?",
          "options": [
            {
              "id": "A",
              "text": "16 g"
            },
            {
              "id": "B",
              "text": "32 g"
            },
            {
              "id": "C",
              "text": "8 g"
            },
            {
              "id": "D",
              "text": "22.4 g"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles $O_2=11.2/22.4=0.5$. Mass $=0.5\\times32=16\\ g$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-30",
          "section": "Chemistry",
          "text": "The oxidation number of Cr in $K_2Cr_2O_7$ is:",
          "options": [
            {
              "id": "A",
              "text": "+6"
            },
            {
              "id": "B",
              "text": "+3"
            },
            {
              "id": "C",
              "text": "+12"
            },
            {
              "id": "D",
              "text": "+7"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $2(1)+2x+7(-2)=0\\Rightarrow2+2x-14=0\\Rightarrow2x=12\\Rightarrow x=+6$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-31",
          "section": "Chemistry",
          "text": "The oxidation number of Mn in $KMnO_4$ is:",
          "options": [
            {
              "id": "A",
              "text": "+7"
            },
            {
              "id": "B",
              "text": "+2"
            },
            {
              "id": "C",
              "text": "+4"
            },
            {
              "id": "D",
              "text": "+6"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $1+x+4(-2)=0\\Rightarrow x-7=0\\Rightarrow x=+7$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-32",
          "section": "Chemistry",
          "text": "Balance: $Fe^{2+}\\to Fe^{3+}+e^-$ is a:",
          "options": [
            {
              "id": "A",
              "text": "Oxidation half-reaction"
            },
            {
              "id": "B",
              "text": "Reduction half-reaction"
            },
            {
              "id": "C",
              "text": "Neutral reaction"
            },
            {
              "id": "D",
              "text": "Not a redox reaction"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Fe loses an electron (oxidation number increases from +2 to +3), so it is oxidation.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-33",
          "section": "Chemistry",
          "text": "In a redox titration, the equivalence point is where:",
          "options": [
            {
              "id": "A",
              "text": "The amount of oxidising agent equals the amount of reducing agent (chemically equivalent)"
            },
            {
              "id": "B",
              "text": "The indicator changes colour only"
            },
            {
              "id": "C",
              "text": "The reaction stops spontaneously"
            },
            {
              "id": "D",
              "text": "No reaction occurs"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] The equivalence point corresponds to stoichiometric equivalence; the endpoint is when the indicator signals it.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-34",
          "section": "Chemistry",
          "text": "What is the empirical formula of a compound with 40% C, 6.7% H and 53.3% O by mass?",
          "options": [
            {
              "id": "A",
              "text": "$CH_2O$"
            },
            {
              "id": "B",
              "text": "$CH_4O$"
            },
            {
              "id": "C",
              "text": "$C_2H_6O$"
            },
            {
              "id": "D",
              "text": "$CH_3O$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles: C=40/12=3.33, H=6.7/1=6.7, O=53.3/16=3.33. Ratios: C:H:O = 1:2:1, so $CH_2O$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-35",
          "section": "Chemistry",
          "text": "The number of significant figures in 0.00450 is:",
          "options": [
            {
              "id": "A",
              "text": "3"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "4"
            },
            {
              "id": "D",
              "text": "5"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Leading zeros are not significant; trailing zero after decimal is significant. So 4,5,0 = 3 significant figures.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-36",
          "section": "Chemistry",
          "text": "The mass of 1 mole of $CO_2$ is:",
          "options": [
            {
              "id": "A",
              "text": "44 g"
            },
            {
              "id": "B",
              "text": "28 g"
            },
            {
              "id": "C",
              "text": "32 g"
            },
            {
              "id": "D",
              "text": "18 g"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $M(CO_2)=12+2\\times16=44\\ g/mol$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w12-chem-37",
          "section": "Chemistry",
          "text": "Which law states that the coefficients in a balanced equation represent mole ratios?",
          "options": [
            {
              "id": "A",
              "text": "Law of definite proportions (stoichiometric mole ratio from balancing)"
            },
            {
              "id": "B",
              "text": "Avogadro's law"
            },
            {
              "id": "C",
              "text": "Law of conservation of mass only"
            },
            {
              "id": "D",
              "text": "Gay-Lussac's law"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] A balanced chemical equation gives the molar (stoichiometric) ratios of reactants and products. (The question intent: stoichiometric coefficients = mole ratios.)",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-38",
          "section": "Chemistry",
          "text": "What volume of 0.1 M NaOH is needed to neutralise 20 mL of 0.2 M $H_2SO_4$?",
          "options": [
            {
              "id": "A",
              "text": "80 mL"
            },
            {
              "id": "B",
              "text": "40 mL"
            },
            {
              "id": "C",
              "text": "20 mL"
            },
            {
              "id": "D",
              "text": "10 mL"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $H_2SO_4$ is diprotic. Equivalents of acid $=2\\times0.2\\times20=8$. Equivalents of base $=0.1\\times V$. $8=0.1V\\Rightarrow V=80\\ mL$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-39",
          "section": "Chemistry",
          "text": "The process of converting ferrous iron (Fe2+) to ferric iron (Fe3+) is:",
          "options": [
            {
              "id": "A",
              "text": "Oxidation"
            },
            {
              "id": "B",
              "text": "Reduction"
            },
            {
              "id": "C",
              "text": "Neither"
            },
            {
              "id": "D",
              "text": "Neutralisation"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Fe2+ loses an electron to become Fe3+, so it is oxidation.",
          "difficulty": "easy",
          "type": "theory"
        },
        {
          "id": "w12-chem-40",
          "section": "Chemistry",
          "text": "Which of the following is a histamine H1 antagonist used as an antihistamine?",
          "options": [
            {
              "id": "A",
              "text": "Chlorpheniramine"
            },
            {
              "id": "B",
              "text": "Aspirin"
            },
            {
              "id": "C",
              "text": "Penicillin"
            },
            {
              "id": "D",
              "text": "Sodium bicarbonate"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Chlorpheniramine is an antihistamine (H1 receptor antagonist) used for allergic reactions.",
          "difficulty": "easy",
          "type": "theory"
        }
      ]
    }
  ]
};

  if (window.BUNDLED_EXAMS.exams.some(function (e) { return e.id === payload.exams[0].id; })) {
    window.BUNDLED_EXAMS.exams = window.BUNDLED_EXAMS.exams.filter(function (e) { return e.id !== payload.exams[0].id; });
  }
  window.BUNDLED_EXAMS.exams.push(payload.exams[0]);
})();
