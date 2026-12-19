(function () {
  window.BUNDLED_EXAMS = window.BUNDLED_EXAMS || { exams: [] };

  var payload = {
  "exams": [
    {
      "id": "week-12",
      "title": "Week 12 (Maths + Physics + Chemistry)",
      "date": "2026-12-18",
      "durationMinutes": 180,
      "marksPerQuestion": 1,
      "negativeMark": 0,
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
          "id": "w12-math-1",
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
          "id": "w12-math-2",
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
          "id": "w12-math-3",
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
          "id": "w12-math-4",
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
          "id": "w12-math-5",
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
          "id": "w12-math-6",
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
          "id": "w12-math-7",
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
          "id": "w12-math-8",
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
          "id": "w12-math-9",
          "section": "Mathematics",
          "text": "Match Column I with Column II for $3\times3$ invertible matrices:\n(P) $|A^{-1}|$  (Q) $\\det(\\operatorname{adj}A)$  (R) $\\operatorname{adj}(kA)$  (S) $A(\\operatorname{adj}A)$\n(1) $|A|^2$  (2) $\\dfrac1{|A|}$  (3) $k^2\\operatorname{adj}A$  (4) $|A|I$",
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
          "text": "If $z_1,z_2$ are the roots of $z^2-(2+3i)z+(-1+3i)=0$, then $|z_1|^2+|z_2|^2+|\\bar z_1z_2|$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$7+\\sqrt{10}$"
            },
            {
              "id": "B",
              "text": "$17$"
            },
            {
              "id": "C",
              "text": "$5+\\sqrt{10}$"
            },
            {
              "id": "D",
              "text": "$10+\\sqrt7$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] The discriminant is $(2+3i)^2-4(-1+3i)=-1$, so the roots are $z=1+2i$ and $z=1+i$. Hence $|z_1|^2=5$, $|z_2|^2=2$, and $|\\bar z_1z_2|=|z_1||z_2|=\\sqrt{10}$. Sum $=7+\\sqrt{10}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-12",
          "section": "Mathematics",
          "text": "The value of $(1+i\\sqrt3)^{10}+(1-i\\sqrt3)^{10}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$-1024$"
            },
            {
              "id": "B",
              "text": "$1024$"
            },
            {
              "id": "C",
              "text": "$-512$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $1\\pm i\\sqrt3=2(\\cos(\\pm\\pi/3)+i\\sin(\\pm\\pi/3))$. By De Moivre, the sum is $2^{10}\\cdot2\\cos(10\\pi/3)=2048\\cos(4\\pi/3)=-1024$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-13",
          "section": "Mathematics",
          "text": "The locus of $z$ satisfying $\\arg\\left(\\dfrac{z-1}{z+1}\\right)=\\dfrac\\pi2$ is:",
          "options": [
            {
              "id": "A",
              "text": "The upper semicircle $x^2+y^2=1$, $y>0$, excluding $\\pm1$"
            },
            {
              "id": "B",
              "text": "The lower semicircle $x^2+y^2=1$, $y<0$"
            },
            {
              "id": "C",
              "text": "The line $x=0$"
            },
            {
              "id": "D",
              "text": "The circle $x^2+y^2=4$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] Writing $z=x+iy$, $\\frac{z-1}{z+1}=\\frac{(x^2+y^2-1)+2iy}{(x+1)^2+y^2}$. Zero real part gives $x^2+y^2=1$, and positive imaginary part gives $y>0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-14",
          "section": "Mathematics",
          "text": "If $z=x+iy$ satisfies $\\dfrac{|z-1|}{|z-i|}=2$, then the locus is a circle with centre and radius:",
          "options": [
            {
              "id": "A",
              "text": "$\\left(-\\dfrac13,\\dfrac43\\right)$ and $\\dfrac{2\\sqrt2}{3}$"
            },
            {
              "id": "B",
              "text": "$\\left(\\dfrac13,-\\dfrac43\\right)$ and $\\dfrac{2\\sqrt2}{3}$"
            },
            {
              "id": "C",
              "text": "$(1,-1)$ and $2$"
            },
            {
              "id": "D",
              "text": "$\\left(-\\dfrac13,\\dfrac43\\right)$ and $\\dfrac{4}{3}$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $(x-1)^2+y^2=4\\left(x^2+(y-1)^2\\right)$ gives $3x^2+3y^2+2x-8y+3=0$. Completing squares gives centre $(-1/3,4/3)$ and radius $2\\sqrt2/3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-15",
          "section": "Mathematics",
          "text": "If $|z-2+3i|=4$, then the maximum value of $|z|$ is:",
          "options": [
            {
              "id": "A",
              "text": "$4+\\sqrt{13}$"
            },
            {
              "id": "B",
              "text": "$4-\\sqrt{13}$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$\\sqrt{13}$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] The circle has centre $(2,-3)$ and radius $4$. Its centre is at distance $\\sqrt{13}$ from the origin, so the farthest point has modulus $4+\\sqrt{13}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-16",
          "section": "Mathematics",
          "text": "The value of $\\sum_{r=0}^{2024}\\left(\\dfrac{1+i}{1-i}\\right)^r$ is:",
          "options": [
            {
              "id": "A",
              "text": "1"
            },
            {
              "id": "B",
              "text": "0"
            },
            {
              "id": "C",
              "text": "$i$"
            },
            {
              "id": "D",
              "text": "$-i$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $\\frac{1+i}{1-i}=i$. Powers of $i$ repeat in blocks of four with sum $0$. Since $2025=4\\cdot506+1$, the remaining first term is $1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-17",
          "section": "Mathematics",
          "text": "If $z_k=\\cos\\frac{2k\\pi}{9}+i\\sin\\frac{2k\\pi}{9}$ for $k=1,2,\\ldots,9$, then $\\sum_{k=1}^{9}z_k^3$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$9$"
            },
            {
              "id": "C",
              "text": "$-1$"
            },
            {
              "id": "D",
              "text": "$3$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] $z_k^3=\\cos\\frac{2k\\pi}{3}+i\\sin\\frac{2k\\pi}{3}$, which cycles through the three cube roots of unity three times. Since $1+\\omega+\\omega^2=0$, the total sum is $3(1+\\omega+\\omega^2)=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-18",
          "section": "Mathematics",
          "text": "If $\\omega$ is a primitive cube root of unity, then $(1+\\omega-\\omega^2)^3$ equals:",
          "options": [
            {
              "id": "A",
              "text": "-8"
            },
            {
              "id": "B",
              "text": "8"
            },
            {
              "id": "C",
              "text": "0"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] Since $1+\\omega=-\\omega^2$, we get $1+\\omega-\\omega^2=-2\\omega^2$. Hence $(-2\\omega^2)^3=-8\\omega^6=-8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-19",
          "section": "Mathematics",
          "text": "The value of $(1+i)^{2024}+(1-i)^{2024}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$2^{1013}$"
            },
            {
              "id": "B",
              "text": "$2^{1012}$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$-2^{1013}$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] $1\\pm i=\\sqrt2(\\cos(\\pm\\pi/4)+i\\sin(\\pm\\pi/4))$. Raising to $2024$ gives $2^{1012}(\\cos(506\\pi)\\pm i\\sin(506\\pi))=2^{1012}$. Sum $=2^{1013}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-20",
          "section": "Mathematics",
          "text": "If $\\omega$ is a primitive cube root of unity, then the real part of $\\sum_{k=0}^{100}\\omega^{k^2}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac12$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac12$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] Squares modulo 3 give residue $0$ for $k\\equiv0$ and residue $1$ otherwise. In $0\\le k\\le100$, there are 34 multiples of 3 and 67 non-multiples, so the sum is $34+67\\omega$, whose real part is $34-\\frac{67}{2}=\\frac12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-21",
          "section": "Mathematics",
          "text": "If $1,\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ are the 5th roots of unity, then $\\sum_{k=1}^{4}\\dfrac1{1-\\alpha_k}$ equals:",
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
              "text": "0"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] Pairing conjugate roots gives $\\frac1{1-\\zeta}+\\frac1{1-\\bar\\zeta}=1$. The four nontrivial roots form two such pairs, so the sum is $2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-22",
          "section": "Mathematics",
          "text": "The number of five-digit even numbers divisible by $3$ that can be formed using the digits $0,1,2,3,4,5$ without repetition is:",
          "options": [
            {
              "id": "A",
              "text": "108"
            },
            {
              "id": "B",
              "text": "96"
            },
            {
              "id": "C",
              "text": "120"
            },
            {
              "id": "D",
              "text": "144"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] Divisibility by 3 requires the excluded digit to be $0$ or $3$. If $0$ is excluded, the last digit can be $2$ or $4$, giving $2\\cdot4!=48$. If $3$ is excluded, ending in $0$ gives $4!=24$; ending in $2$ or $4$ gives $2(4!-3!)=36$. Total $=48+24+36=108$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-23",
          "section": "Mathematics",
          "text": "Five boys and four girls are seated in a row so that no two girls sit together and boys $B_1,B_2$ are not adjacent. The number of arrangements is:",
          "options": [
            {
              "id": "A",
              "text": "25920"
            },
            {
              "id": "B",
              "text": "1728"
            },
            {
              "id": "C",
              "text": "12960"
            },
            {
              "id": "D",
              "text": "8640"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] Arrange boys with $B_1,B_2$ not adjacent: $5!-2\\cdot4!=72$. This creates 6 gaps; choose 4 gaps and arrange the 4 girls in ${}^6C_4\\cdot4!=360$ ways. Total $=72\\cdot360=25920$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-24",
          "section": "Mathematics",
          "text": "Six persons are seated around a circular table. If C and D must sit together but A and B must not sit together, the number of arrangements is:",
          "options": [
            {
              "id": "A",
              "text": "24"
            },
            {
              "id": "B",
              "text": "48"
            },
            {
              "id": "C",
              "text": "72"
            },
            {
              "id": "D",
              "text": "96"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] Treat C,D as one block: 5 objects around a circle give $(5-1)!=24$ arrangements and 2 internal orders, total 48. Subtract arrangements where A,B are also a block: 4 objects around a circle give $(4-1)!=6$, with $2\\cdot2$ internal orders, subtract 24. Hence $48-24=24$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-25",
          "section": "Mathematics",
          "text": "The number of arrangements of the letters of MISSISSIPPI in which no two S's are adjacent is:",
          "options": [
            {
              "id": "A",
              "text": "7350"
            },
            {
              "id": "B",
              "text": "34650"
            },
            {
              "id": "C",
              "text": "5040"
            },
            {
              "id": "D",
              "text": "11760"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] Arrange the 7 non-S letters M,I,I,I,I,P,P in $\\frac{7!}{4!2!}=105$ ways. These create 8 gaps; choose 4 gaps for the S's in ${}^8C_4=70$ ways. Total $=105\\cdot70=7350$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-26",
          "section": "Mathematics",
          "text": "The value of $\\sum_{k=0}^{10}{}^5C_k\\,{}^7C_{10-k}$ is:",
          "options": [
            {
              "id": "A",
              "text": "66"
            },
            {
              "id": "B",
              "text": "55"
            },
            {
              "id": "C",
              "text": "120"
            },
            {
              "id": "D",
              "text": "210"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] By Vandermonde's identity, the sum equals ${}^{5+7}C_{10}={}^{12}C_{10}={}^{12}C_2=66$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-27",
          "section": "Mathematics",
          "text": "From 7 men and 4 women, a committee of 6 is formed with at least 3 women, and woman $W_1$ and man $M_1$ cannot both be selected. The number of committees is:",
          "options": [
            {
              "id": "A",
              "text": "110"
            },
            {
              "id": "B",
              "text": "155"
            },
            {
              "id": "C",
              "text": "126"
            },
            {
              "id": "D",
              "text": "98"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] For 3 women: ${}^4C_3{}^7C_3-{}^3C_2{}^6C_2=140-45=95$. For 4 women: ${}^4C_4{}^7C_2-{}^6C_1=21-6=15$. Total $=95+15=110$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-28",
          "section": "Mathematics",
          "text": "If a convex polygon has 126 intersection points inside it formed by its diagonals, with no three diagonals concurrent, then the number of sides is:",
          "options": [
            {
              "id": "A",
              "text": "9"
            },
            {
              "id": "B",
              "text": "10"
            },
            {
              "id": "C",
              "text": "11"
            },
            {
              "id": "D",
              "text": "12"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] Each set of 4 vertices determines one intersection of two diagonals, so ${}^nC_4=126$. Since ${}^9C_4=126$, $n=9$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-29",
          "section": "Mathematics",
          "text": "If $\\dfrac{2x^3+3x^2+5x+7}{(x-1)(x^2+1)^2}=\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^2+1}+\\dfrac{Dx+E}{(x^2+1)^2}$, then $A+B+C+D+E$ is:",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{25}{4}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{25}{4}$"
            },
            {
              "id": "C",
              "text": "$-7$"
            },
            {
              "id": "D",
              "text": "$7$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] Solving the coefficient equations gives $A=\\frac{17}{4}$, $B=-\\frac{17}{4}$, $C=-\\frac{9}{4}$, $D=-\\frac{7}{2}$, $E=-\\frac12$. Hence the sum is $-\\frac{25}{4}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-30",
          "section": "Mathematics",
          "text": "If $\\dfrac{3x^2+5x+7}{(x-1)^2(x+2)}=\\dfrac{A}{x-1}+\\dfrac{B}{(x-1)^2}+\\dfrac{C}{x+2}$, then $A+B+C$ is:",
          "options": [
            {
              "id": "A",
              "text": "8"
            },
            {
              "id": "B",
              "text": "5"
            },
            {
              "id": "C",
              "text": "10"
            },
            {
              "id": "D",
              "text": "4"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] Multiplying through gives $3x^2+5x+7=A(x-1)(x+2)+B(x+2)+C(x-1)^2$. Putting $x=1$ gives $B=5$, putting $x=-2$ gives $C=1$, and comparing $x^2$ coefficients gives $A=2$. Hence $A+B+C=8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-31",
          "section": "Mathematics",
          "text": "The correct form of the decomposition of $\\dfrac{x^5+2x^3-1}{(x-1)(x^2+1)}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$Q(x)+\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^2+1}$, where $Q$ is quadratic"
            },
            {
              "id": "B",
              "text": "$\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^2+1}$"
            },
            {
              "id": "C",
              "text": "$Q(x)+\\dfrac{A}{x-1}+\\dfrac{B}{(x^2+1)^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{Ax+B}{x-1}+\\dfrac{Cx+D}{x^2+1}$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] Since the numerator degree 5 exceeds denominator degree 3, first divide to get a quadratic quotient; the remaining proper fraction has factors $(x-1)$ and irreducible $(x^2+1)$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w12-math-32",
          "section": "Mathematics",
          "text": "If $\\dfrac{5x^2+3x+2}{x(x+1)^2}=\\dfrac{A}{x}+\\dfrac{B}{x+1}+\\dfrac{C}{(x+1)^2}$, then $A^2+B^2+C^2$ is:",
          "options": [
            {
              "id": "A",
              "text": "29"
            },
            {
              "id": "B",
              "text": "21"
            },
            {
              "id": "C",
              "text": "14"
            },
            {
              "id": "D",
              "text": "25"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] Multiplying through and substituting $x=0$ gives $A=2$, while $x=-1$ gives $C=-4$. Comparing $x^2$ coefficients gives $A+B=5$, so $B=3$. Hence $4+9+16=29$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-33",
          "section": "Mathematics",
          "text": "The fundamental period of $f(x)=\\sin2x\\cos3x+\\cos^25x$ is:",
          "options": [
            {
              "id": "A",
              "text": "$2\\pi$"
            },
            {
              "id": "B",
              "text": "$\\pi$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{2\\pi}{5}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac\\pi2$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometric Ratios] $\\sin2x\\cos3x=\\frac12(\\sin5x-\\sin x)$ has fundamental period $2\\pi$, while $\\cos^25x=\\frac{1+\\cos10x}{2}$ has period $\\frac\\pi5$. Their least common period is $2\\pi$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-34",
          "section": "Mathematics",
          "text": "The exact value of $\\sin18^\\circ$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{\\sqrt5-1}{4}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\sqrt5+1}{4}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt3-1}{4}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\sqrt{10-2\\sqrt5}}4$"
            }
          ],
          "correct": "A",
          "explanation": "[Multiple Angles] Using $\\sin18^\\circ=\\cos72^\\circ$ and the golden-ratio relation from a regular pentagon gives $\\sin18^\\circ=(\\sqrt5-1)/4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-35",
          "section": "Mathematics",
          "text": "The number of solutions of $\\sin x+\\sin3x+\\sin5x=0$ in $0<x<\\pi$ is:",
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
              "text": "3"
            },
            {
              "id": "D",
              "text": "4"
            }
          ],
          "correct": "A",
          "explanation": "[Multiple Angles] $\\sin x+\\sin5x=2\\sin3x\\cos2x$, so the equation becomes $\\sin3x(2\\cos2x+1)=0$. In $(0,\\pi)$, both branches give $x=\\pi/3$ and $x=2\\pi/3$; hence there are 2 distinct solutions.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-36",
          "section": "Mathematics",
          "text": "If $\\tan A$ and $\\tan B$ are the roots of $2x^2-3x-2=0$, then $\\tan(A+B)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac34$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac34$"
            },
            {
              "id": "C",
              "text": "$\\dfrac43$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac43$"
            }
          ],
          "correct": "A",
          "explanation": "[Compound Angles] The roots are $2$ and $-\\frac12$, so $\\tan A+\\tan B=\\frac32$ and $\\tan A\\tan B=-1$. Hence $\\tan(A+B)=\\frac{3/2}{1-(-1)}=\\frac34$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-37",
          "section": "Mathematics",
          "text": "The exact value of $4\\sin15^\\circ\\sin75^\\circ$ is:",
          "options": [
            {
              "id": "A",
              "text": "1"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "$\\sqrt3$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "A",
          "explanation": "[Transformations] $2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)$, so $4\\sin15^\\circ\\sin75^\\circ=2(\\cos60^\\circ-\\cos90^\\circ)=1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-38",
          "section": "Mathematics",
          "text": "The value of $8\\sin10^\\circ\\sin50^\\circ\\sin70^\\circ$ is:",
          "options": [
            {
              "id": "A",
              "text": "1"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "$\\sqrt3$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "A",
          "explanation": "[Transformations] Using $\\sin70^\\circ=\\cos20^\\circ$ repeatedly with product-to-sum identities gives $\\sin10^\\circ\\sin50^\\circ\\sin70^\\circ=\\frac18$, hence the value is $1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-39",
          "section": "Mathematics",
          "text": "The maximum value of $3\\sin^2x+4\\cos^2x+2\\sin x\\cos x$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{7+\\sqrt5}{2}$"
            },
            {
              "id": "B",
              "text": "$5$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{7+\\sqrt2}{2}$"
            },
            {
              "id": "D",
              "text": "$7$"
            }
          ],
          "correct": "A",
          "explanation": "[Transformations] The expression equals $\\frac72+\\frac12\\cos2x+\\sin2x$, whose maximum is $\\frac72+\\sqrt{\\left(\\frac12\\right)^2+1^2}=\\frac{7+\\sqrt5}{2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-40",
          "section": "Mathematics",
          "text": "Match Column I with Column II:\n(P) $\\sin3x$  (Q) $\\cos3x$  (R) $\\tan3x$  (S) $\\sin x+\\sin3x+\\sin5x$\n(1) $4\\cos^3x-3\\cos x$  (2) $\\dfrac{3\\tan x-\\tan^3x}{1-3\\tan^2x}$  (3) $3\\sin x-4\\sin^3x$  (4) $\\sin3x(1+2\\cos2x)$",
          "options": [
            {
              "id": "A",
              "text": "P-3, Q-1, R-2, S-4"
            },
            {
              "id": "B",
              "text": "P-1, Q-3, R-4, S-2"
            },
            {
              "id": "C",
              "text": "P-2, Q-4, R-1, S-3"
            },
            {
              "id": "D",
              "text": "P-3, Q-2, R-1, S-4"
            }
          ],
          "correct": "A",
          "explanation": "[Transformations] The triple-angle formulas and $\\sin x+\\sin5x=2\\sin3x\\cos2x$ give the matching P-3, Q-1, R-2, S-4.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-math-41",
          "section": "Mathematics",
          "text": "Points $A,B,C$ have position vectors $\\mathbf a=\\mathbf i+2\\mathbf j-\\mathbf k$, $\\mathbf b=3\\mathbf i-\\mathbf j+2\\mathbf k$ and $\\mathbf c=2\\mathbf i+3\\mathbf j+4\\mathbf k$. Point $P$ divides $AB$ internally in ratio $2:1$, and $Q$ divides $CP$ internally in ratio $3:1$. The position vector of $Q$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac94\\mathbf i+\\dfrac34\\mathbf j+\\dfrac74\\mathbf k$"
            },
            {
              "id": "B",
              "text": "$\\dfrac94\\mathbf i+\\dfrac54\\mathbf j+\\dfrac94\\mathbf k$"
            },
            {
              "id": "C",
              "text": "$\\dfrac74\\mathbf i+\\dfrac34\\mathbf j+\\dfrac94\\mathbf k$"
            },
            {
              "id": "D",
              "text": "$\\dfrac52\\mathbf i+\\mathbf j+2\\mathbf k$"
            }
          ],
          "correct": "A",
          "explanation": "[Addition of Vectors] $P=\\frac{\\mathbf a+2\\mathbf b}{3}$, and $Q=\\frac{\\mathbf c+3P}{4}=\\frac{\\mathbf a+2\\mathbf b+\\mathbf c}{4}=\\frac94\\mathbf i+\\frac34\\mathbf j+\\frac74\\mathbf k$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-42",
          "section": "Mathematics",
          "text": "If $|\\mathbf a|=3$, $|\\mathbf b|=5$ and $|\\mathbf a+\\mathbf b|=7$, then the angle between $\\mathbf a$ and $\\mathbf b$ is:",
          "options": [
            {
              "id": "A",
              "text": "$60^\\circ$"
            },
            {
              "id": "B",
              "text": "$45^\\circ$"
            },
            {
              "id": "C",
              "text": "$90^\\circ$"
            },
            {
              "id": "D",
              "text": "$120^\\circ$"
            }
          ],
          "correct": "A",
          "explanation": "[Addition of Vectors] $|\\mathbf a+\\mathbf b|^2=|\\mathbf a|^2+|\\mathbf b|^2+2|\\mathbf a||\\mathbf b|\\cos\\theta$. Thus $49=9+25+30\\cos\\theta$, so $\\cos\\theta=\\frac12$ and $\\theta=60^\\circ$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-43",
          "section": "Mathematics",
          "text": "The shortest distance between the lines $\\mathbf r=(\\mathbf i+\\mathbf j-\\mathbf k)+\\lambda(2\\mathbf i-\\mathbf j+\\mathbf k)$ and $\\mathbf r=(2\\mathbf i-\\mathbf j+2\\mathbf k)+\\mu(\\mathbf i+2\\mathbf j-3\\mathbf k)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{2}{5\\sqrt3}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{5\\sqrt3}{2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{\\sqrt3}$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Addition of Vectors] With $A=(1,1,-1)$, $B=(2,-1,2)$, $u=(2,-1,1)$, $v=(1,2,-3)$, $|u\\times v|=5\\sqrt3$ and $|(B-A)\\cdot(u\\times v)|=2$. Hence distance $=\\frac{2}{5\\sqrt3}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-44",
          "section": "Mathematics",
          "text": "The equation of the plane through $(1,0,0)$, $(0,2,0)$ and $(0,0,3)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$6x+3y+2z=6$"
            },
            {
              "id": "B",
              "text": "$x+2y+3z=6$"
            },
            {
              "id": "C",
              "text": "$3x+6y+2z=6$"
            },
            {
              "id": "D",
              "text": "$x+y+z=1$"
            }
          ],
          "correct": "A",
          "explanation": "[Addition of Vectors] The intercept form is $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1$, which becomes $6x+3y+2z=6$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-45",
          "section": "Mathematics",
          "text": "For $\\mathbf a=\\mathbf i+2\\mathbf j-2\\mathbf k$ and $\\mathbf b=3\\mathbf i-\\mathbf j+4\\mathbf k$, the component of $\\mathbf a$ perpendicular to $\\mathbf b$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac1{26}(47\\mathbf i+45\\mathbf j-24\\mathbf k)$"
            },
            {
              "id": "B",
              "text": "$\\dfrac1{26}(-47\\mathbf i-45\\mathbf j+24\\mathbf k)$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{-7}{26}(3\\mathbf i-\\mathbf j+4\\mathbf k)$"
            },
            {
              "id": "D",
              "text": "$\\mathbf i+2\\mathbf j-2\\mathbf k$"
            }
          ],
          "correct": "A",
          "explanation": "[Dot Product] Projection of $\\mathbf a$ on $\\mathbf b$ is $\\frac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf b|^2}\\mathbf b=-\\frac7{26}\\mathbf b$. Perpendicular component is $\\mathbf a-\\left(-\\frac7{26}\\mathbf b\\right)=\\frac1{26}(47,45,-24)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-46",
          "section": "Mathematics",
          "text": "The vectors $(1,2,3)$, $(2,k,4)$ and $(3,4,k)$ are coplanar when:",
          "options": [
            {
              "id": "A",
              "text": "$k=\\dfrac{13\\pm\\sqrt{41}}2$"
            },
            {
              "id": "B",
              "text": "$k=2$"
            },
            {
              "id": "C",
              "text": "$k=4$"
            },
            {
              "id": "D",
              "text": "$k=1$"
            }
          ],
          "correct": "A",
          "explanation": "[Addition of Vectors] Coplanarity requires determinant zero: $\\begin{vmatrix}1&2&3\\\\2&k&4\\\\3&4&k\\end{vmatrix}=k^2-13k+32=0$. Hence $k=\\frac{13\\pm\\sqrt{41}}2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-47",
          "section": "Mathematics",
          "text": "If $\\mathbf a=\\mathbf i+\\mathbf j$, $\\mathbf b=\\mathbf j+\\mathbf k$ and $\\mathbf c=\\mathbf k+\\mathbf i$, then $\\mathbf a\\times(\\mathbf b\\times\\mathbf c)$ equals:",
          "options": [
            {
              "id": "A",
              "text": "$-\\mathbf i+\\mathbf j$"
            },
            {
              "id": "B",
              "text": "$\\mathbf i-\\mathbf j$"
            },
            {
              "id": "C",
              "text": "$\\mathbf j+\\mathbf k$"
            },
            {
              "id": "D",
              "text": "$\\mathbf 0$"
            }
          ],
          "correct": "A",
          "explanation": "[Product of Vectors] Using $\\mathbf a\\times(\\mathbf b\\times\\mathbf c)=\\mathbf b(\\mathbf a\\cdot\\mathbf c)-\\mathbf c(\\mathbf a\\cdot\\mathbf b)$ and $\\mathbf a\\cdot\\mathbf b=\\mathbf a\\cdot\\mathbf c=1$, the result is $\\mathbf b-\\mathbf c=-\\mathbf i+\\mathbf j$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-48",
          "section": "Mathematics",
          "text": "If the angle between $\\mathbf a=(1,1,k)$ and $\\mathbf b=(1,k,1)$ is $60^\\circ$, then $k$ is:",
          "options": [
            {
              "id": "A",
              "text": "$0$ or $4$"
            },
            {
              "id": "B",
              "text": "$1$ or $3$"
            },
            {
              "id": "C",
              "text": "$2$ only"
            },
            {
              "id": "D",
              "text": "$-4$ or $0$"
            }
          ],
          "correct": "A",
          "explanation": "[Dot Product] $\\cos60^\\circ=\\frac{1+2k}{2+k^2}$, so $2+4k=2+k^2$, giving $k(k-4)=0$. Hence $k=0$ or $4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-49",
          "section": "Mathematics",
          "text": "The area of the triangle whose two sides are represented by $\\mathbf a=\\mathbf i+2\\mathbf j+3\\mathbf k$ and $\\mathbf b=4\\mathbf i-\\mathbf j+2\\mathbf k$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{\\sqrt{230}}2$"
            },
            {
              "id": "B",
              "text": "$\\sqrt{230}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt{110}}2$"
            },
            {
              "id": "D",
              "text": "$23$"
            }
          ],
          "correct": "A",
          "explanation": "[Cross Product] $\\mathbf a\\times\\mathbf b=(7,10,-9)$, so $|\\mathbf a\\times\\mathbf b|=\\sqrt{49+100+81}=\\sqrt{230}$. Triangle area is half this magnitude.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-50",
          "section": "Mathematics",
          "text": "Consider the following statements:\n1. $[\\mathbf a\\ \\mathbf b\\ \\mathbf c]=0$ implies at least one of the vectors is zero.\n2. $\\mathbf a\\times(\\mathbf b\\times\\mathbf c)$ lies in the plane of $\\mathbf b$ and $\\mathbf c$.\n3. If $\\mathbf a\\cdot\\mathbf b=\\mathbf a\\cdot\\mathbf c$ and $\\mathbf a\\ne0$, then $\\mathbf b=\\mathbf c$.\n4. The shortest distance between skew lines with direction vectors $\\mathbf u,\\mathbf v$ and joining vector $\\mathbf d$ is $\\dfrac{|\\mathbf d\\cdot(\\mathbf u\\times\\mathbf v)|}{|\\mathbf u\\times\\mathbf v|}$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "2 and 4 only"
            },
            {
              "id": "B",
              "text": "1 and 3 only"
            },
            {
              "id": "C",
              "text": "1, 2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Product of Vectors] Statement 1 is false because coplanar nonzero vectors also give zero scalar triple product. Statement 3 is false because $\\mathbf a\\cdot(\\mathbf b-\\mathbf c)=0$ only makes $\\mathbf b-\\mathbf c$ perpendicular to $\\mathbf a$. Statements 2 and 4 are true.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-math-51",
          "section": "Mathematics",
          "text": "Urn I contains 4 white and 3 black balls; Urn II contains 2 white and 5 black balls. One ball is transferred at random from Urn I to Urn II, and then a ball drawn from Urn II is white. The probability that the transferred ball was white is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac23$"
            },
            {
              "id": "B",
              "text": "$\\dfrac37$"
            },
            {
              "id": "C",
              "text": "$\\dfrac47$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "A",
          "explanation": "[Baye's Theorem] $P(T_w)=\\frac47$, $P(W\\mid T_w)=\\frac38$, $P(T_b)=\\frac37$, $P(W\\mid T_b)=\\frac28$. Hence $P(T_w\\mid W)=\\frac{(4/7)(3/8)}{(4/7)(3/8)+(3/7)(2/8)}=\\frac23$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-52",
          "section": "Mathematics",
          "text": "If $P(A)=0.6$, $P(B)=0.5$ and $P(A\\cup B)=0.8$, then $P(A\\mid B)$ is:",
          "options": [
            {
              "id": "A",
              "text": "0.6"
            },
            {
              "id": "B",
              "text": "0.3"
            },
            {
              "id": "C",
              "text": "0.5"
            },
            {
              "id": "D",
              "text": "0.8"
            }
          ],
          "correct": "A",
          "explanation": "[Conditional Probability] $P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=0.6+0.5-0.8=0.3$. Hence $P(A\\mid B)=0.3/0.5=0.6$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-53",
          "section": "Mathematics",
          "text": "Boxes I, II and III are chosen with probabilities $\\dfrac12,\\dfrac14,\\dfrac14$. Their probabilities of containing a red ball are $\\dfrac12,\\dfrac13,\\dfrac34$ respectively. If a red ball is drawn, the probability that Box I was chosen is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{12}{25}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac13$"
            },
            {
              "id": "C",
              "text": "$\\dfrac14$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{25}{48}$"
            }
          ],
          "correct": "A",
          "explanation": "[Baye's Theorem] Numerator $=\\frac12\\cdot\\frac12=\\frac14$. Denominator $=\\frac14+\\frac1{12}+\\frac3{16}=\\frac{25}{48}$. Hence posterior probability $=\\frac{1/4}{25/48}=\\frac{12}{25}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-54",
          "section": "Mathematics",
          "text": "If $A,B,C$ are independent with $P(A)=\\dfrac12$, $P(B)=\\dfrac13$, $P(C)=\\dfrac14$, then the probability that exactly two of them occur is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac14$"
            },
            {
              "id": "B",
              "text": "$\\dfrac18$"
            },
            {
              "id": "C",
              "text": "$\\dfrac5{12}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "A",
          "explanation": "[Independent Events] Exactly two means $AB\\bar C$, $A\\bar B C$, or $\\bar A B C$, with probabilities $\\frac18,\\frac1{12},\\frac1{24}$. Their sum is $\\frac14$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-55",
          "section": "Mathematics",
          "text": "If $P(A)=0.4$, $P(B)=0.5$ and $P(A\\cap B)=0.1$, then the probability that exactly one of $A,B$ occurs is:",
          "options": [
            {
              "id": "A",
              "text": "0.7"
            },
            {
              "id": "B",
              "text": "0.8"
            },
            {
              "id": "C",
              "text": "0.6"
            },
            {
              "id": "D",
              "text": "0.9"
            }
          ],
          "correct": "A",
          "explanation": "[Addition Theorem] Exactly one occurs with probability $P(A)+P(B)-2P(A\\cap B)=0.4+0.5-0.2=0.7$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-56",
          "section": "Mathematics",
          "text": "Two fair dice are thrown. Given that the sum is 8, the probability that one of the dice shows 3 is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac25$"
            },
            {
              "id": "B",
              "text": "$\\dfrac13$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac15$"
            }
          ],
          "correct": "A",
          "explanation": "[Conditional Probability] Sum 8 occurs as $(2,6),(3,5),(4,4),(5,3),(6,2)$, five equally likely outcomes. Two of them contain a 3, so the probability is $2/5$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-57",
          "section": "Mathematics",
          "text": "The circle passing through $(0,0)$, $(4,0)$ and $(0,6)$ has centre and radius:",
          "options": [
            {
              "id": "A",
              "text": "$(2,3)$ and $\\sqrt{13}$"
            },
            {
              "id": "B",
              "text": "$(2,3)$ and $5$"
            },
            {
              "id": "C",
              "text": "$(3,2)$ and $\\sqrt{13}$"
            },
            {
              "id": "D",
              "text": "$(4,6)$ and $2\\sqrt{13}$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Let $x^2+y^2+Dx+Ey+F=0$. Passing through $(0,0)$ gives $F=0$; through $(4,0)$ gives $D=-4$; through $(0,6)$ gives $E=-6$. Centre $=(2,3)$ and radius $=\\sqrt{2^2+3^2}=\\sqrt{13}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-58",
          "section": "Mathematics",
          "text": "The length of the tangent from $P(5,6)$ to the circle $x^2+y^2=50$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt{11}$"
            },
            {
              "id": "B",
              "text": "$11$"
            },
            {
              "id": "C",
              "text": "$\\sqrt{61}$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "A",
          "explanation": "[Circle] Tangent length from $(x_1,y_1)$ to $x^2+y^2=a^2$ is $\\sqrt{x_1^2+y_1^2-a^2}=\\sqrt{25+36-50}=\\sqrt{11}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-59",
          "section": "Mathematics",
          "text": "If the line $y=mx+c$ is tangent to $x^2+y^2=4$ and passes through $(0,6)$, then $m$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\pm2\\sqrt2$"
            },
            {
              "id": "B",
              "text": "$\\pm\\sqrt2$"
            },
            {
              "id": "C",
              "text": "$\\pm2$"
            },
            {
              "id": "D",
              "text": "$\\pm\\sqrt5$"
            }
          ],
          "correct": "A",
          "explanation": "[Tangent] Passing through $(0,6)$ gives $c=6$. Tangency requires $c^2=4(1+m^2)$, so $36=4(1+m^2)$ and $m=\\pm2\\sqrt2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-60",
          "section": "Mathematics",
          "text": "The length of the chord of contact of tangents from $(5,0)$ to the circle $x^2+y^2=9$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{24}{5}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{12}{5}$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{18}{5}$"
            }
          ],
          "correct": "A",
          "explanation": "[Chord of Contact] With centre distance $d=5$ and radius $a=3$, chord length is $\\frac{2a\\sqrt{d^2-a^2}}{d}=\\frac{2\\cdot3\\cdot4}{5}=\\frac{24}{5}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-61",
          "section": "Mathematics",
          "text": "The number of common tangents to the circles $x^2+y^2=9$ and $(x-10)^2+y^2=4$ is:",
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
          "explanation": "[Relative Position of Circles] Distance between centres is $10$, radii are $3$ and $2$. Since $10>3+2$, the circles are externally separated, so there are 4 common tangents.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-62",
          "section": "Mathematics",
          "text": "The pole of the line $3x+4y-25=0$ with respect to the circle $x^2+y^2=16$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\left(\\dfrac{48}{25},\\dfrac{64}{25}\\right)$"
            },
            {
              "id": "B",
              "text": "$\\left(-\\dfrac{48}{25},-\\dfrac{64}{25}\\right)$"
            },
            {
              "id": "C",
              "text": "$(3,4)$"
            },
            {
              "id": "D",
              "text": "$\\left(\\dfrac{25}{3},\\dfrac{25}{4}\\right)$"
            }
          ],
          "correct": "A",
          "explanation": "[Polar] For $x^2+y^2=a^2$, the pole of $lx+my+n=0$ is $\\left(-\\frac{a^2l}{n},-\\frac{a^2m}{n}\\right)$. Here $a^2=16$, giving $(48/25,64/25)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-63",
          "section": "Mathematics",
          "text": "The value of $\\lim_{x\\to0}\\dfrac{\\sqrt{1+3x}-\\sqrt{1-2x}}{x}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac52$"
            },
            {
              "id": "B",
              "text": "$\\dfrac56$"
            },
            {
              "id": "C",
              "text": "$\\dfrac32$"
            },
            {
              "id": "D",
              "text": "Does not exist"
            }
          ],
          "correct": "A",
          "explanation": "[Limits] Rationalising gives $\\frac{5x}{x(\\sqrt{1+3x}+\\sqrt{1-2x})}$, whose limit is $\\frac5{1+1}=\\frac52$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-64",
          "section": "Mathematics",
          "text": "If $f(x)=\\dfrac{\\sin3x-3x}{x^3}$ for $x\\ne0$ and $f(0)=k$, then continuity at $0$ requires:",
          "options": [
            {
              "id": "A",
              "text": "$k=-\\dfrac92$"
            },
            {
              "id": "B",
              "text": "$k=0$"
            },
            {
              "id": "C",
              "text": "$k=\\dfrac92$"
            },
            {
              "id": "D",
              "text": "$k=-3$"
            }
          ],
          "correct": "A",
          "explanation": "[Continuity] Using $\\sin3x=3x-\\frac{(3x)^3}{3!}+O(x^5)$, the limit is $-\\frac{27}{6}=-\\frac92$. Hence $k=-\\frac92$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-65",
          "section": "Mathematics",
          "text": "The value of $\\lim_{x\\to1}\\dfrac{x^n-1}{x^m-1}$, where $m,n$ are positive integers, is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{n}{m}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{m}{n}$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$nm$"
            }
          ],
          "correct": "A",
          "explanation": "[Limits] Using $\\lim_{x\\to1}\\frac{x^r-1}{x-1}=r$, the limit is $\\frac{n}{m}$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w12-math-66",
          "section": "Mathematics",
          "text": "The value of $\\lim_{x\\to0}\\dfrac{\\cos x-\\cos3x}{x^2}$ is:",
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
              "text": "-4"
            },
            {
              "id": "D",
              "text": "0"
            }
          ],
          "correct": "A",
          "explanation": "[Standard Limits] $\\cos x-\\cos3x=2\\sin2x\\sin x$, so the limit is $2\\cdot2\\cdot1=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-67",
          "section": "Mathematics",
          "text": "Match Column I with Column II:\n(P) $\\lim_{x\\to0}\\dfrac{\\sin ax}{\\sin bx}$  (Q) $\\lim_{x\\to0}\\dfrac{1-\\cos ax}{x^2}$  (R) $\\lim_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^3}$  (S) $\\lim_{x\\to0}\\dfrac{\\tan x}{x}$\n(1) $\\dfrac12$  (2) $\\dfrac{a^2}{2}$  (3) $\\dfrac{a}{b}$  (4) $1$",
          "options": [
            {
              "id": "A",
              "text": "P-3, Q-2, R-1, S-4"
            },
            {
              "id": "B",
              "text": "P-1, Q-2, R-3, S-4"
            },
            {
              "id": "C",
              "text": "P-3, Q-4, R-1, S-2"
            },
            {
              "id": "D",
              "text": "P-2, Q-3, R-4, S-1"
            }
          ],
          "correct": "A",
          "explanation": "[Limits] The limits are $a/b$, $a^2/2$, $1/2$, and $1$ respectively.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-math-68",
          "section": "Mathematics",
          "text": "Consider the following statements:\n1. If $\\lim_{x\\to a}f(x)$ exists but $f(a)$ is undefined, then $f$ is not continuous at $a$.\n2. If $f$ and $g$ are continuous at $a$, then $f/g$ is continuous at $a$ provided $g(a)\\ne0$.\n3. If $|f|$ is continuous at $a$, then $f$ is continuous at $a$.\n4. If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 4 only"
            },
            {
              "id": "B",
              "text": "1 and 3 only"
            },
            {
              "id": "C",
              "text": "2 and 3 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Continuity] Statement 3 is false, for example $f(x)=1$ for rational $x$ and $-1$ for irrational $x$; then $|f|$ is constant but $f$ is nowhere continuous. Statements 1, 2 and 4 are true.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-math-69",
          "section": "Mathematics",
          "text": "If $y=\\tan^{-1}\\left(\\dfrac{\\sqrt{1+x^2}-1}{x}\\right)$, then $\\dfrac{dy}{dx}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac1{2(1+x^2)}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac1{1+x^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{x}{2(1+x^2)}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac1{2\\sqrt{1+x^2}}$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] Put $x=\\tan\\theta$. Then $\\frac{\\sqrt{1+x^2}-1}{x}=\\tan(\\theta/2)$, so $y=\\theta/2=\\frac12\\tan^{-1}x$. Hence $y'=\\frac1{2(1+x^2)}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-70",
          "section": "Mathematics",
          "text": "If $y=\\sinh^{-1}(x^2+1)$, then $\\dfrac{dy}{dx}$ is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{2x}{\\sqrt{1+(x^2+1)^2}}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2x}{\\sqrt{1+x^2}}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{\\sqrt{1+(x^2+1)^2}}$"
            },
            {
              "id": "D",
              "text": "$2x\\cosh(x^2+1)$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] Using $\\frac{d}{dx}\\sinh^{-1}u=\\frac{u'}{\\sqrt{1+u^2}}$ with $u=x^2+1$ gives $\\frac{dy}{dx}=\\frac{2x}{\\sqrt{1+(x^2+1)^2}}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-71",
          "section": "Mathematics",
          "text": "If $y=x^x$, then $\\dfrac{d^2y}{dx^2}$ at $x=1$ is:",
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
              "text": "0"
            },
            {
              "id": "D",
              "text": "3"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $\\ln y=x\\ln x$, so $y'=x^x(\\ln x+1)$. Differentiating again gives $y''=x^x[(\\ln x+1)^2+1/x]$, hence $y''(1)=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-72",
          "section": "Mathematics",
          "text": "If $x^2+y^2=25$, then $\\dfrac{d^2y}{dx^2}$ at $(3,4)$ is:",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{25}{64}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{25}{64}$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac34$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{3}{4}$"
            }
          ],
          "correct": "A",
          "explanation": "[Implicit Differentiation] $y'=-x/y$. Differentiating $1+(y')^2+yy''=0$ gives $y''=-\\frac{1+(x/y)^2}{y}=-\\frac{25}{y^3}$, so at $(3,4)$ it is $-25/64$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-73",
          "section": "Mathematics",
          "text": "If $x=a\\cos t$, $y=a\\sin t$, then $\\dfrac{d^2y}{dx^2}$ at $t=\\dfrac\\pi4$ is:",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{2\\sqrt2}{a}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2\\sqrt2}{a}$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac1a$"
            },
            {
              "id": "D",
              "text": "$-\\cot t$"
            }
          ],
          "correct": "A",
          "explanation": "[Parametric Differentiation] $\\frac{dy}{dx}=-\\cot t$ and $\\frac{d^2y}{dx^2}=\\frac{d(-\\cot t)/dt}{dx/dt}=-\\frac{1}{a\\sin^3t}$. At $t=\\pi/4$, this is $-2\\sqrt2/a$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-74",
          "section": "Mathematics",
          "text": "Match Column I with Column II:\n(P) $\\dfrac{d}{dx}\\sin^{-1}(2x)$  (Q) $\\dfrac{d}{dx}\\tan^{-1}(1/x)$  (R) $\\dfrac{d}{dx}\\cosh^{-1}x$  (S) $\\dfrac{d}{dx}\\tanh x$\n(1) $\\dfrac1{\\sqrt{x^2-1}}$  (2) $\\dfrac2{\\sqrt{1-4x^2}}$  (3) $\\operatorname{sech}^2x$  (4) $-\\dfrac1{1+x^2}$",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-4, R-1, S-3"
            },
            {
              "id": "B",
              "text": "P-4, Q-2, R-3, S-1"
            },
            {
              "id": "C",
              "text": "P-2, Q-1, R-4, S-3"
            },
            {
              "id": "D",
              "text": "P-1, Q-4, R-2, S-3"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] The derivatives are respectively $2/\\sqrt{1-4x^2}$, $-1/(1+x^2)$, $1/\\sqrt{x^2-1}$, and $\\operatorname{sech}^2x$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-math-75",
          "section": "Mathematics",
          "text": "For $y=x^2-4x+3$, the tangent at $x=1$ and the normal at $x=3$ intersect at:",
          "options": [
            {
              "id": "A",
              "text": "$\\left(\\dfrac13,\\dfrac43\\right)$"
            },
            {
              "id": "B",
              "text": "$(1,0)$"
            },
            {
              "id": "C",
              "text": "$(3,0)$"
            },
            {
              "id": "D",
              "text": "$\\left(\\dfrac12,1\\right)$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] At $x=1$, slope $=-2$, so tangent is $y=-2x+2$. At $x=3$, slope $=2$, so normal slope is $-\\frac12$ and normal is $y=-\\frac12(x-3)$. Solving gives $x=\\frac13$, $y=\\frac43$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-76",
          "section": "Mathematics",
          "text": "Using differentials, the approximate value of $\\sin31^\\circ$ (take $1^\\circ\\approx0.01745$ radian) is:",
          "options": [
            {
              "id": "A",
              "text": "0.515"
            },
            {
              "id": "B",
              "text": "0.5"
            },
            {
              "id": "C",
              "text": "0.52"
            },
            {
              "id": "D",
              "text": "0.498"
            }
          ],
          "correct": "A",
          "explanation": "[Errors and Approximations] Let $y=\\sin x$, $x=30^\\circ$, $dx=1^\\circ=0.01745$. Then $dy=\\cos30^\\circ\\,dx\\approx0.866\\times0.01745=0.0151$, so $\\sin31^\\circ\\approx0.5+0.0151=0.515$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-77",
          "section": "Mathematics",
          "text": "For $f(x)=|x|$ on $[-1,1]$, Rolle's theorem:",
          "options": [
            {
              "id": "A",
              "text": "Does not apply because $f$ is not differentiable at $0$"
            },
            {
              "id": "B",
              "text": "Applies and gives $c=0$"
            },
            {
              "id": "C",
              "text": "Applies and gives $c=\\dfrac12$"
            },
            {
              "id": "D",
              "text": "Does not apply because $f(-1)\\neq f(1)$"
            }
          ],
          "correct": "A",
          "explanation": "[Rolle's Theorem] $f$ is continuous on $[-1,1]$ and $f(-1)=f(1)=1$, but it is not differentiable at $x=0$, so the theorem's hypothesis fails.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w12-math-78",
          "section": "Mathematics",
          "text": "For $f(x)=x^3+ax^2+3x+1$ to be increasing for all real $x$, the parameter $a$ must satisfy:",
          "options": [
            {
              "id": "A",
              "text": "$|a|\\le3$"
            },
            {
              "id": "B",
              "text": "$|a|\\ge3$"
            },
            {
              "id": "C",
              "text": "$a>0$"
            },
            {
              "id": "D",
              "text": "$a<0$"
            }
          ],
          "correct": "A",
          "explanation": "[Increasing and Decreasing Functions] $f'(x)=3x^2+2ax+3$ must be nonnegative for all $x$, so its discriminant must satisfy $4a^2-36\\le0$, giving $|a|\\le3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-79",
          "section": "Mathematics",
          "text": "For $f(x)=x^4-8x^2+5$, the sum of its local maximum value and local minimum values is:",
          "options": [
            {
              "id": "A",
              "text": "$-17$"
            },
            {
              "id": "B",
              "text": "$-11$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$-6$"
            }
          ],
          "correct": "A",
          "explanation": "[Maxima and Minima] $f'(x)=4x(x^2-4)$, so stationary points are $x=0,\\pm2$. Since $f''(0)=-16<0$, local maximum value is $f(0)=5$; since $f''(\\pm2)=32>0$, local minimum value is $f(\\pm2)=-11$. Sum $=5-11-11=-17$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-math-80",
          "section": "Mathematics",
          "text": "Consider the following statements:\n1. If $f'(c)=0$, then $c$ must be a local extremum.\n2. If $f''(x)>0$ on an interval, then $f'$ is increasing there.\n3. If $f$ has a local maximum at $c$, then $f'(c)$ always exists and equals zero.\n4. If $x=x(t)$ and $y=y(t)$, then $\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "2 and 4 only"
            },
            {
              "id": "B",
              "text": "1 and 3 only"
            },
            {
              "id": "C",
              "text": "1, 2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] Statement 1 is false, e.g. $f(x)=x^3$ at $0$. Statement 3 is false because extrema can occur at non-differentiable points. Statements 2 and 4 are true.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-1",
          "section": "Physics",
          "text": "The dimensional formula of Planck's constant $h$ is:",
          "options": [
            {
              "id": "A",
              "text": "$[ML^2T^{-1}]$"
            },
            {
              "id": "B",
              "text": "$[ML^2T^{-2}]$"
            },
            {
              "id": "C",
              "text": "$[MLT^{-1}]$"
            },
            {
              "id": "D",
              "text": "$[ML^2T^{-3}]$"
            }
          ],
          "correct": "A",
          "explanation": "[Units & Measurements] From $E=h\\nu$, $[h]=[E]/[\\nu]=[ML^2T^{-2}]/[T^{-1}]=[ML^2T^{-1}]$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-2",
          "section": "Physics",
          "text": "A physical quantity $X$ is given by $X=\\dfrac{A^2 B^{1/2}}{C^3 D}$. The percentage errors in $A,B,C,D$ are $1\\%$, $2\\%$, $3\\%$ and $4\\%$ respectively. The maximum percentage error in $X$ is:",
          "options": [
            {
              "id": "A",
              "text": "$12\\%$"
            },
            {
              "id": "B",
              "text": "$16\\%$"
            },
            {
              "id": "C",
              "text": "$18\\%$"
            },
            {
              "id": "D",
              "text": "$20\\%$"
            }
          ],
          "correct": "B",
          "explanation": "[Units & Measurements] $\\frac{\\Delta X}{X}\\times 100 = 2(1\\%) + \\frac{1}{2}(2\\%) + 3(3\\%) + 1(4\\%) = 2 + 1 + 9 + 4 = 16\\%$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-3",
          "section": "Physics",
          "text": "Match Column I (Quantity/Rule) with Column II (Description):\n(P) Least count error  (Q) Systematic errors  (R) Significant figures rule (multiplication/division)  (S) Dimensional analysis limitation\n(1) Result retains as many significant figures as the number with least significant figures  (2) Errors that tend to be in one direction, positive or negative  (3) Associated with resolution of the instrument  (4) Cannot determine dimensionless constants and fails for trigonometric/exponential relations",
          "options": [
            {
              "id": "A",
              "text": "P-3, Q-2, R-1, S-4"
            },
            {
              "id": "B",
              "text": "P-2, Q-3, R-4, S-1"
            },
            {
              "id": "C",
              "text": "P-3, Q-1, R-2, S-4"
            },
            {
              "id": "D",
              "text": "P-4, Q-2, R-1, S-3"
            }
          ],
          "correct": "A",
          "explanation": "[Units & Measurements] Least count error relates to instrument resolution. Systematic errors bias measurements in one direction. In multiplication/division, result keeps least number of significant figures. Dimensional analysis cannot give dimensionless constants and is not usable for trig/exponential/log relations.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-phy-4",
          "section": "Physics",
          "text": "Consider the following statements:\n1. The number of significant figures in $0.002308$ is 4.\n2. The number of significant figures in $2.300$ is 4.\n3. When $2.735$ is rounded off to three significant figures (rule: if dropped digit is 5 and preceding digit is odd, raise it by 1), the result is $2.74$.\n4. A measurement reported as $5.00\\,\\mathrm{cm}$ implies an instrument least count of $0.01\\,\\mathrm{cm}$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 4 only"
            },
            {
              "id": "B",
              "text": "1 and 3 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Units & Measurements] (1) Leading zeros are not significant: 2,3,0,8 → 4 significant figures. (2) Trailing zeros after decimal are significant: 2,3,0,0 → 4. (3) $2.735$ to 3 significant figures: dropped digit is 5, preceding digit 3 is odd, so raise to $2.74$. (4) $5.00$ cm means value is reliable up to hundredths place, implying least count $0.01$ cm. All are correct.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-5",
          "section": "Physics",
          "text": "A car travels from A to B at $40\\,\\mathrm{km/h}$ and returns from B to A at $60\\,\\mathrm{km/h}$. The average speed for the whole journey is:",
          "options": [
            {
              "id": "A",
              "text": "$48\\,\\mathrm{km/h}$"
            },
            {
              "id": "B",
              "text": "$50\\,\\mathrm{km/h}$"
            },
            {
              "id": "C",
              "text": "$52\\,\\mathrm{km/h}$"
            },
            {
              "id": "D",
              "text": "$45\\,\\mathrm{km/h}$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] For equal distances, average speed $= \\frac{2v_1v_2}{v_1+v_2} = \\frac{2\\times 40\\times 60}{40+60} = \\frac{4800}{100}=48\\,\\mathrm{km/h}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-6",
          "section": "Physics",
          "text": "A particle starts from rest and moves along a straight line with constant acceleration $2\\,\\mathrm{m/s^2}$ for 10 s, then moves with constant velocity for 10 s, and finally decelerates uniformly at $4\\,\\mathrm{m/s^2}$ to rest. The total distance covered is:",
          "options": [
            {
              "id": "A",
              "text": "$250\\,\\mathrm{m}$"
            },
            {
              "id": "B",
              "text": "$300\\,\\mathrm{m}$"
            },
            {
              "id": "C",
              "text": "$350\\,\\mathrm{m}$"
            },
            {
              "id": "D",
              "text": "$400\\,\\mathrm{m}$"
            }
          ],
          "correct": "C",
          "explanation": "[Motion in a Straight Line] Phase 1: $u=0,a=2,t=10$, $v=20\\,\\mathrm{m/s}$, $s_1=\\frac{1}{2}at^2=100\\,\\mathrm{m}$. Phase 2: constant $v=20$ for 10 s, $s_2=200\\,\\mathrm{m}$. Phase 3: $0=400-8s_3 \\Rightarrow s_3=50\\,\\mathrm{m}$. Total $=100+200+50=350\\,\\mathrm{m}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-7",
          "section": "Physics",
          "text": "Two trains A and B, each 100 m long, are running on parallel tracks. A moves at $72\\,\\mathrm{km/h}$ and B at $54\\,\\mathrm{km/h}$ in the same direction, with A behind B. The time taken by A to completely overtake B is:",
          "options": [
            {
              "id": "A",
              "text": "20 s"
            },
            {
              "id": "B",
              "text": "30 s"
            },
            {
              "id": "C",
              "text": "40 s"
            },
            {
              "id": "D",
              "text": "50 s"
            }
          ],
          "correct": "C",
          "explanation": "[Motion in a Straight Line] Relative speed (same direction) $=72-54=18\\,\\mathrm{km/h}=5\\,\\mathrm{m/s}$. For complete overtaking, relative distance $=100+100=200\\,\\mathrm{m}$. Time $=200/5=40\\,\\mathrm{s}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-8",
          "section": "Physics",
          "text": "A projectile is fired with speed $20\\,\\mathrm{m/s}$ at $30^\\circ$ above horizontal. Taking $g=10\\,\\mathrm{m/s^2}$, the time of flight is:",
          "options": [
            {
              "id": "A",
              "text": "1 s"
            },
            {
              "id": "B",
              "text": "2 s"
            },
            {
              "id": "C",
              "text": "3 s"
            },
            {
              "id": "D",
              "text": "4 s"
            }
          ],
          "correct": "B",
          "explanation": "[Motion in a Plane] Time of flight $T=\\frac{2u\\sin\\theta}{g}=\\frac{2\\times 20\\times \\sin 30^\\circ}{10}=\\frac{40\\times 0.5}{10}=2\\,\\mathrm{s}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-9",
          "section": "Physics",
          "text": "A projectile is launched with velocity $u$ at angle $\\theta$ with horizontal. Consider the following statements:\n1. The horizontal range is $R=\\frac{u^2\\sin 2\\theta}{g}$.\n2. Maximum height is $H=\\frac{u^2\\sin^2\\theta}{2g}$.\n3. For a given speed, the range is maximum at $\\theta=45^\\circ$.\n4. Two complementary angles of projection give the same range for the same speed.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1 and 3 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Motion in a Plane] All four are standard projectile results: $R=u^2\\sin2\\theta/g$, $H=u^2\\sin^2\\theta/(2g)$, maximum range at $45^\\circ$ since $\\sin2\\theta$ is maximum, and $\\theta$ and $90^\\circ-\\theta$ give same $\\sin2\\theta$.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-10",
          "section": "Physics",
          "text": "A ball is projected with speed $40\\,\\mathrm{m/s}$ at $60^\\circ$ to the horizontal. Taking $g=10\\,\\mathrm{m/s^2}$, the maximum height, time of flight, and horizontal range are respectively:",
          "options": [
            {
              "id": "A",
              "text": "$60\\,\\mathrm{m},\\ 4\\sqrt{3}\\,\\mathrm{s},\\ 80\\sqrt{3}\\,\\mathrm{m}$"
            },
            {
              "id": "B",
              "text": "$30\\,\\mathrm{m},\\ 2\\sqrt{3}\\,\\mathrm{s},\\ 80\\sqrt{3}\\,\\mathrm{m}$"
            },
            {
              "id": "C",
              "text": "$60\\,\\mathrm{m},\\ 2\\sqrt{3}\\,\\mathrm{s},\\ 160\\sqrt{3}\\,\\mathrm{m}$"
            },
            {
              "id": "D",
              "text": "$60\\,\\mathrm{m},\\ 4\\sqrt{3}\\,\\mathrm{s},\\ 160\\,\\mathrm{m}$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $u_x=40\\cos60^\\circ=20$, $u_y=40\\sin60^\\circ=20\\sqrt{3}$. $H=u_y^2/(2g)=(1200)/20=60\\,\\mathrm{m}$. $T=2u_y/g=40\\sqrt{3}/10=4\\sqrt{3}\\,\\mathrm{s}$. $R=u_x T=20\\times 4\\sqrt{3}=80\\sqrt{3}\\,\\mathrm{m}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-11",
          "section": "Physics",
          "text": "A particle moves in a circle of radius $0.5\\,\\mathrm{m}$ with constant speed such that it completes one revolution in 2 s. Its centripetal acceleration is:",
          "options": [
            {
              "id": "A",
              "text": "$\\pi^2\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "B",
              "text": "$2\\pi^2\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "C",
              "text": "$4\\pi^2\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\pi^2}{2}\\,\\mathrm{m/s^2}$"
            }
          ],
          "correct": "D",
          "explanation": "[Motion in a Plane] $v=\\frac{2\\pi r}{T}=\\frac{2\\pi\\times 0.5}{2}=\\frac{\\pi}{2}\\,\\mathrm{m/s}$. $a_c=\\frac{v^2}{r}=\\frac{\\pi^2/4}{0.5}=\\frac{\\pi^2}{2}\\,\\mathrm{m/s^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-12",
          "section": "Physics",
          "text": "A block of mass $5\\,\\mathrm{kg}$ rests on a rough horizontal surface ($\\mu_s=0.4$, $g=10\\,\\mathrm{m/s^2}$). The minimum horizontal force required to just start moving the block is:",
          "options": [
            {
              "id": "A",
              "text": "10 N"
            },
            {
              "id": "B",
              "text": "20 N"
            },
            {
              "id": "C",
              "text": "40 N"
            },
            {
              "id": "D",
              "text": "50 N"
            }
          ],
          "correct": "B",
          "explanation": "[Laws of Motion] Limiting friction $f_s^{max}=\\mu_s N=\\mu_s mg=0.4\\times 5\\times 10=20\\,\\mathrm{N}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-13",
          "section": "Physics",
          "text": "Assertion (A): A passenger in a bus falls forward when the bus suddenly stops.\nReason (R): Due to inertia of motion, the lower part of the passenger's body comes to rest with the bus while the upper part continues to move forward.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] This is Newton's first law (inertia). Feet stop with the bus, but upper body continues moving due to inertia of motion, so the passenger falls forward. R correctly explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-phy-14",
          "section": "Physics",
          "text": "A $2\\,\\mathrm{kg}$ block is placed on a $30^\\circ$ incline. The coefficient of static friction is $0.7$. ($g=10\\,\\mathrm{m/s^2}$, $\\sin30^\\circ=0.5$, $\\cos30^\\circ=0.866$). Which statement is correct?",
          "options": [
            {
              "id": "A",
              "text": "The block slides down because $mg\\sin\\theta > \\mu_s mg\\cos\\theta$"
            },
            {
              "id": "B",
              "text": "The block remains at rest because $mg\\sin\\theta < \\mu_s mg\\cos\\theta$"
            },
            {
              "id": "C",
              "text": "The block slides down with acceleration $g\\sin30^\\circ$"
            },
            {
              "id": "D",
              "text": "The block moves up the incline"
            }
          ],
          "correct": "B",
          "explanation": "[Laws of Motion] Down-plane component $=mg\\sin30^\\circ=2\\times10\\times0.5=10\\,\\mathrm{N}$. Max static friction $=\\mu_s mg\\cos30^\\circ=0.7\\times2\\times10\\times0.866=12.124\\,\\mathrm{N}$. Since $10 < 12.124$, the block remains at rest.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-15",
          "section": "Physics",
          "text": "A car of mass $1000\\,\\mathrm{kg}$ moves on a banked road of radius $50\\,\\mathrm{m}$ banked at angle $\\theta$ where $\\tan\\theta=0.2$. Taking $g=10\\,\\mathrm{m/s^2}$, the maximum safe speed without relying on friction is:",
          "options": [
            {
              "id": "A",
              "text": "$5\\,\\mathrm{m/s}$"
            },
            {
              "id": "B",
              "text": "$10\\,\\mathrm{m/s}$"
            },
            {
              "id": "C",
              "text": "$15\\,\\mathrm{m/s}$"
            },
            {
              "id": "D",
              "text": "$20\\,\\mathrm{m/s}$"
            }
          ],
          "correct": "B",
          "explanation": "[Laws of Motion] For a banked road without friction, $v=\\sqrt{rg\\tan\\theta}=\\sqrt{50\\times 10\\times 0.2}=\\sqrt{100}=10\\,\\mathrm{m/s}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-16",
          "section": "Physics",
          "text": "A wire of length $L$ and radius $r$ is stretched by a force $F$. If the Young's modulus of the material is $Y$, the extension produced is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{FL}{\\pi r^2 Y}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{FY}{\\pi r^2 L}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\pi r^2 F L}{Y}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{F L}{2\\pi r Y}$"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] $Y=\\frac{F/A}{\\Delta L/L}=\\frac{FL}{A\\Delta L}$. With $A=\\pi r^2$, $\\Delta L=\\frac{FL}{\\pi r^2 Y}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-17",
          "section": "Physics",
          "text": "A steel wire of length $2\\,\\mathrm{m}$ and cross-sectional area $1\\,\\mathrm{mm^2}=10^{-6}\\,\\mathrm{m^2}$ is stretched by $1\\,\\mathrm{mm}$ by a load. If $Y_{steel}=2\\times 10^{11}\\,\\mathrm{N/m^2}$, the force applied and the elastic potential energy stored in the wire are:",
          "options": [
            {
              "id": "A",
              "text": "$100\\,\\mathrm{N}$ and $0.05\\,\\mathrm{J}$"
            },
            {
              "id": "B",
              "text": "$200\\,\\mathrm{N}$ and $0.1\\,\\mathrm{J}$"
            },
            {
              "id": "C",
              "text": "$100\\,\\mathrm{N}$ and $0.1\\,\\mathrm{J}$"
            },
            {
              "id": "D",
              "text": "$50\\,\\mathrm{N}$ and $0.025\\,\\mathrm{J}$"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] $F=\\frac{YA\\Delta L}{L}=\\frac{2\\times10^{11}\\times10^{-6}\\times10^{-3}}{2}=100\\,\\mathrm{N}$. Elastic energy $U=\\frac{1}{2}F\\Delta L=\\frac{1}{2}\\times100\\times10^{-3}=0.05\\,\\mathrm{J}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-18",
          "section": "Physics",
          "text": "Consider the following statements about elastic moduli:\n1. Young's modulus relates longitudinal stress to longitudinal strain.\n2. Shear modulus relates shear stress to shear strain (change in shape without change in volume).\n3. Bulk modulus is the ratio of hydraulic stress to volumetric strain.\n4. Poisson's ratio is the ratio of longitudinal strain to lateral strain and has no units.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1 and 4 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] Statements 1-3 are correct. Statement 4 is incorrect: Poisson's ratio is lateral strain divided by longitudinal strain ($\\sigma = -\\frac{\\Delta d/d}{\\Delta L/L}$), not the other way around; it is dimensionless but the ratio stated is inverted.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-19",
          "section": "Physics",
          "text": "Two point charges $+q$ and $+4q$ are placed at distance $r$ apart. The distance from charge $+q$ (on the line joining them, between the charges) at which the electric field is zero is:",
          "options": [
            {
              "id": "A",
              "text": "$r/2$"
            },
            {
              "id": "B",
              "text": "$r/3$"
            },
            {
              "id": "C",
              "text": "$2r/3$"
            },
            {
              "id": "D",
              "text": "$r/4$"
            }
          ],
          "correct": "B",
          "explanation": "[Electric Charges and Fields] Let point be at distance $x$ from $+q$: $\\frac{kq}{x^2}=\\frac{k(4q)}{(r-x)^2}\\Rightarrow \\frac{1}{x}=\\frac{2}{r-x}\\Rightarrow r-x=2x\\Rightarrow x=r/3$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-20",
          "section": "Physics",
          "text": "Three charges $+q$, $+q$ and $-q$ are placed at the vertices of an equilateral triangle of side $a$. The magnitude of net electric force on the charge $-q$ is ($k=\\frac{1}{4\\pi\\epsilon_0}$):",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{kq^2}{a^2}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\sqrt{2}\\,kq^2}{a^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt{3}\\,kq^2}{a^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2kq^2}{a^2}$"
            }
          ],
          "correct": "C",
          "explanation": "[Electric Charges and Fields] Each $+q$ attracts $-q$ with force $F=kq^2/a^2$ along the two sides. Angle between these two forces is $60^\\circ$. Resultant $=\\sqrt{F^2+F^2+2F^2\\cos60^\\circ}=\\sqrt{3}F=\\frac{\\sqrt{3}kq^2}{a^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-21",
          "section": "Physics",
          "text": "Assertion (A): Electric field lines never intersect each other.\nReason (R): If two field lines intersected, there would be two directions of electric field at the point of intersection, which is impossible.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] Electric field at a point has a unique direction (tangent to field line). Intersection would imply two tangents/two directions at one point, which is physically impossible. R correctly explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-phy-22",
          "section": "Physics",
          "text": "A uniformly charged infinite plane sheet has surface charge density $\\sigma$. Which of the following statements are correct?\n1. The field near the sheet is $E=\\frac{\\sigma}{2\\epsilon_0}$ and is independent of distance from the sheet.\n2. For a uniformly charged thin spherical shell (radius $R$, total charge $Q$), $E=0$ for $r<R$ and $E=\\frac{1}{4\\pi\\epsilon_0}\\frac{Q}{r^2}$ for $r\\ge R$.\n3. For an infinitely long uniformly charged wire with linear charge density $\\lambda$, $E=\\frac{\\lambda}{2\\pi\\epsilon_0 r}$ radially outward.\n4. Electric flux through a closed surface depends on the shape of the surface even if enclosed charge is same.",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1 and 4 only"
            },
            {
              "id": "C",
              "text": "2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] 1-3 are direct applications of Gauss's law. Statement 4 is false: by Gauss's law $\\Phi=q_{enc}/\\epsilon_0$, flux depends only on enclosed charge, not on shape/size of the Gaussian surface.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-23",
          "section": "Physics",
          "text": "For a short electric dipole of dipole moment $p$ at distance $r$ ($r\\gg a$) on its axial line, the electric potential is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{p}{r}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{p}{r^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{2p}{r^3}$"
            },
            {
              "id": "D",
              "text": "Zero"
            }
          ],
          "correct": "B",
          "explanation": "[Electrostatic Potential and Capacitance] On the axial line of a short dipole, $V=\\frac{1}{4\\pi\\epsilon_0}\\frac{p\\cos 0^\\circ}{r^2}=\\frac{1}{4\\pi\\epsilon_0}\\frac{p}{r^2}$. (On the equatorial line it is zero.)",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-24",
          "section": "Physics",
          "text": "Three capacitors of $2\\,\\mu\\mathrm{F}$, $3\\,\\mu\\mathrm{F}$ and $6\\,\\mu\\mathrm{F}$ are connected in series across a $90\\,\\mathrm{V}$ supply. The equivalent capacitance and the charge on each capacitor are:",
          "options": [
            {
              "id": "A",
              "text": "$1\\,\\mu\\mathrm{F}$ and $90\\,\\mu\\mathrm{C}$"
            },
            {
              "id": "B",
              "text": "$11\\,\\mu\\mathrm{F}$ and $990\\,\\mu\\mathrm{C}$"
            },
            {
              "id": "C",
              "text": "$1\\,\\mu\\mathrm{F}$ and $30\\,\\mu\\mathrm{C}$"
            },
            {
              "id": "D",
              "text": "$3.67\\,\\mu\\mathrm{F}$ and $330\\,\\mu\\mathrm{C}$"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] Series: $\\frac{1}{C_{eq}}=\\frac{1}{2}+\\frac{1}{3}+\\frac{1}{6}=1$, so $C_{eq}=1\\,\\mu\\mathrm{F}$. In series, charge is same on each: $Q=C_{eq}V=1\\times 90=90\\,\\mu\\mathrm{C}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-25",
          "section": "Physics",
          "text": "A parallel plate capacitor has capacitance $C_0$ in air. A dielectric slab of dielectric constant $K=5$ and thickness equal to half the plate separation is inserted between the plates. The new capacitance is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{5C_0}{3}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{3C_0}{5}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{5C_0}{2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{10C_0}{3}$"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] With dielectric of thickness $t=d/2$, $C=\\frac{\\epsilon_0 A}{(d-t)+t/K}=\\frac{\\epsilon_0 A}{d/2 + d/(2K)}=\\frac{C_0}{(1+1/K)/2}=\\frac{2K C_0}{K+1}=\\frac{10C_0}{6}=\\frac{5C_0}{3}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-26",
          "section": "Physics",
          "text": "Match Column I with Column II:\n(P) Equipotential surfaces for a point charge  (Q) Relation between field and potential  (R) Energy stored in a capacitor  (S) Van de Graaff generator\n(1) $E = -\\dfrac{dV}{dr}$ (along field direction)  (2) Concentric spheres  (3) $U=\\dfrac{1}{2}CV^2=\\dfrac{Q^2}{2C}=\\dfrac{1}{2}QV$  (4) Device used to build up very high potential using electrostatic principles",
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
          "explanation": "[Electrostatic Potential and Capacitance] Point charge equipotentials are concentric spheres. Field is negative potential gradient: $E=-dV/dr$. Capacitor energy has three equivalent forms. Van de Graaff generator produces very high electrostatic potential.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-phy-27",
          "section": "Physics",
          "text": "The drift velocity of electrons in a conductor carrying current $I$ is $v_d=\\dfrac{I}{nAe}$. If the current is doubled and the cross-sectional area is halved (same material), the drift velocity becomes:",
          "options": [
            {
              "id": "A",
              "text": "$v_d/2$"
            },
            {
              "id": "B",
              "text": "$v_d$"
            },
            {
              "id": "C",
              "text": "$2v_d$"
            },
            {
              "id": "D",
              "text": "$4v_d$"
            }
          ],
          "correct": "D",
          "explanation": "[Current Electricity] $v_d \\propto \\frac{I}{A}$. New drift velocity $v_d' \\propto \\frac{2I}{A/2}=4\\frac{I}{A}=4v_d$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-28",
          "section": "Physics",
          "text": "A $10\\,\\mathrm{V}$ battery with internal resistance $1\\,\\Omega$ is connected to two resistors $6\\,\\Omega$ and $3\\,\\Omega$ in parallel. The total current drawn from the battery and the current through the $3\\,\\Omega$ resistor are:",
          "options": [
            {
              "id": "A",
              "text": "$3\\,\\mathrm{A}$ and $2\\,\\mathrm{A}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{10}{3}\\,\\mathrm{A}$ and $\\dfrac{20}{9}\\,\\mathrm{A}$"
            },
            {
              "id": "C",
              "text": "$3\\,\\mathrm{A}$ and $1\\,\\mathrm{A}$"
            },
            {
              "id": "D",
              "text": "$5\\,\\mathrm{A}$ and $\\dfrac{10}{3}\\,\\mathrm{A}$"
            }
          ],
          "correct": "B",
          "explanation": "[Current Electricity] $R_p=\\frac{6\\times3}{6+3}=2\\,\\Omega$. Total resistance $=2+1=3\\,\\Omega$. Total current $I=10/3\\,\\mathrm{A}$. Terminal voltage $V=I R_p=20/3\\,\\mathrm{V}$. Current through $3\\,\\Omega = V/3 = 20/9\\,\\mathrm{A}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-29",
          "section": "Physics",
          "text": "A potentiometer wire of length $10\\,\\mathrm{m}$ has resistance $20\\,\\Omega$. It is connected in series with an $80\\,\\Omega$ resistor and a $2\\,\\mathrm{V}$ battery of negligible internal resistance. The potential gradient along the wire and the balancing length for a cell of emf $0.12\\,\\mathrm{V}$ are:",
          "options": [
            {
              "id": "A",
              "text": "$0.04\\,\\mathrm{V/m}$ and $3\\,\\mathrm{m}$"
            },
            {
              "id": "B",
              "text": "$0.02\\,\\mathrm{V/m}$ and $6\\,\\mathrm{m}$"
            },
            {
              "id": "C",
              "text": "$0.4\\,\\mathrm{V/m}$ and $0.3\\,\\mathrm{m}$"
            },
            {
              "id": "D",
              "text": "$0.04\\,\\mathrm{V/m}$ and $0.3\\,\\mathrm{m}$"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] Current $I=\\frac{2}{80+20}=\\frac{2}{100}=0.02\\,\\mathrm{A}$. Potential drop across wire $=IR_{wire}=0.02\\times 20=0.4\\,\\mathrm{V}$. Potential gradient $k=0.4/10=0.04\\,\\mathrm{V/m}$. Balancing length $l=E/k=0.12/0.04=3\\,\\mathrm{m}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-30",
          "section": "Physics",
          "text": "Consider the following statements about current electricity:\n1. Kirchhoff's junction rule is based on conservation of charge.\n2. Kirchhoff's loop rule is based on conservation of energy.\n3. In a meter bridge, the balanced condition is $\\dfrac{R}{S}=\\dfrac{l}{100-l}$, where $l$ is the balancing length from the left end.\n4. For $n$ identical cells connected in parallel, the equivalent emf is $E$ and equivalent internal resistance is $r/n$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1 and 2 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Current Electricity] All are correct. Junction rule: charge conservation ($\\sum I_{in}=\\sum I_{out}$). Loop rule: energy conservation ($\\sum \\Delta V=0$). Meter bridge uses Wheatstone bridge principle giving $R/S=l/(100-l)$. For $n$ identical cells in parallel, $E_{eq}=E$, $r_{eq}=r/n$.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-phy-31",
          "section": "Physics",
          "text": "The work function of a metal is $2.0\\,\\mathrm{eV}$. Light of wavelength $400\\,\\mathrm{nm}$ is incident on it. The maximum kinetic energy of emitted photoelectrons is approximately ($hc=1240\\,\\mathrm{eV\\,nm}$):",
          "options": [
            {
              "id": "A",
              "text": "0.1 eV"
            },
            {
              "id": "B",
              "text": "1.1 eV"
            },
            {
              "id": "C",
              "text": "2.1 eV"
            },
            {
              "id": "D",
              "text": "3.1 eV"
            }
          ],
          "correct": "B",
          "explanation": "[Dual Nature] Photon energy $E=\\frac{hc}{\\lambda}=\\frac{1240}{400}=3.1\\,\\mathrm{eV}$. $K_{max}=E-\\phi=3.1-2.0=1.1\\,\\mathrm{eV}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-phy-32",
          "section": "Physics",
          "text": "In a photoelectric experiment, the stopping potential is $1.5\\,\\mathrm{V}$ for light of wavelength $400\\,\\mathrm{nm}$. When the wavelength is changed to $300\\,\\mathrm{nm}$, the stopping potential becomes ($hc=1240\\,\\mathrm{eV\\,nm}$):",
          "options": [
            {
              "id": "A",
              "text": "1.03 V"
            },
            {
              "id": "B",
              "text": "2.53 V"
            },
            {
              "id": "C",
              "text": "3.63 V"
            },
            {
              "id": "D",
              "text": "0.53 V"
            }
          ],
          "correct": "B",
          "explanation": "[Dual Nature] $eV_s = hc/\\lambda - \\phi$. For $400\\,\\mathrm{nm}$: $1.5 = 1240/400 - \\phi = 3.1 - \\phi \\Rightarrow \\phi=1.6\\,\\mathrm{eV}$. For $300\\,\\mathrm{nm}$: $eV_s' = 1240/300 - 1.6 = 4.133 - 1.6 = 2.533\\,\\mathrm{eV}$, so $V_s'\\approx 2.53\\,\\mathrm{V}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-33",
          "section": "Physics",
          "text": "Assertion (A): The photoelectric current increases with increase in intensity of incident light (of frequency above threshold).\nReason (R): Increasing intensity increases the number of photons incident per second, thereby increasing the number of photoelectrons emitted per second.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] For $\\nu>\\nu_0$, each photon can eject one electron (one-to-one interaction). Higher intensity means more photons per second, hence more emitted electrons per second and larger photocurrent. R correctly explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-phy-34",
          "section": "Physics",
          "text": "An electron is accelerated through a potential difference of $150\\,\\mathrm{V}$. The de Broglie wavelength associated with it is approximately ($h=6.63\\times10^{-34}\\,\\mathrm{J\\,s}$, $m_e=9.1\\times10^{-31}\\,\\mathrm{kg}$, $e=1.6\\times10^{-19}\\,\\mathrm{C}$):",
          "options": [
            {
              "id": "A",
              "text": "$0.1\\,\\mathrm{nm}$"
            },
            {
              "id": "B",
              "text": "$1\\,\\mathrm{nm}$"
            },
            {
              "id": "C",
              "text": "$10\\,\\mathrm{nm}$"
            },
            {
              "id": "D",
              "text": "$0.01\\,\\mathrm{nm}$"
            }
          ],
          "correct": "A",
          "explanation": "[Dual Nature] $\\lambda = \\frac{h}{\\sqrt{2m_e eV}} = \\frac{6.63\\times10^{-34}}{\\sqrt{2\\times 9.1\\times10^{-31}\\times1.6\\times10^{-19}\\times150}} = \\frac{6.63\\times10^{-34}}{6.609\\times10^{-24}} \\approx 1.0\\times10^{-10}\\,\\mathrm{m}=0.1\\,\\mathrm{nm}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-35",
          "section": "Physics",
          "text": "According to Bohr's model of hydrogen atom, the angular momentum of an electron in the $n$th orbit is:",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{nh}{2\\pi}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{h}{2\\pi n}$"
            },
            {
              "id": "C",
              "text": "$n h$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2\\pi}{nh}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Bohr's second postulate (quantisation condition): angular momentum $L = mvr = \\frac{nh}{2\\pi}$, where $n=1,2,3,\\ldots$",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-phy-36",
          "section": "Physics",
          "text": "For a hydrogen atom, $E_n = -\\dfrac{13.6}{n^2}\\,\\mathrm{eV}$. The energy required to excite an electron from $n=1$ to $n=3$ and the ionization energy of hydrogen from ground state are respectively:",
          "options": [
            {
              "id": "A",
              "text": "$12.09\\,\\mathrm{eV}$ and $13.6\\,\\mathrm{eV}$"
            },
            {
              "id": "B",
              "text": "$10.2\\,\\mathrm{eV}$ and $13.6\\,\\mathrm{eV}$"
            },
            {
              "id": "C",
              "text": "$12.09\\,\\mathrm{eV}$ and $10.2\\,\\mathrm{eV}$"
            },
            {
              "id": "D",
              "text": "$1.51\\,\\mathrm{eV}$ and $13.6\\,\\mathrm{eV}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] $E_1=-13.6\\,\\mathrm{eV}$, $E_3=-13.6/9=-1.511\\,\\mathrm{eV}$. Excitation energy $=E_3-E_1=-1.511+13.6=12.089\\approx 12.09\\,\\mathrm{eV}$. Ionization energy from ground state $=0-E_1=13.6\\,\\mathrm{eV}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-37",
          "section": "Physics",
          "text": "Match Column I (Hydrogen spectral series) with Column II (Region / $n_1$ value):\n(P) Lyman series  (Q) Balmer series  (R) Paschen series  (S) Brackett series\n(1) $n_1=3$, infrared  (2) $n_1=4$, infrared  (3) $n_1=1$, ultraviolet  (4) $n_1=2$, visible",
          "options": [
            {
              "id": "A",
              "text": "P-3, Q-4, R-1, S-2"
            },
            {
              "id": "B",
              "text": "P-4, Q-3, R-2, S-1"
            },
            {
              "id": "C",
              "text": "P-3, Q-1, R-4, S-2"
            },
            {
              "id": "D",
              "text": "P-1, Q-4, R-3, S-2"
            }
          ],
          "correct": "A",
          "explanation": "[Atoms] Lyman: transitions to $n_1=1$ (UV). Balmer: to $n_1=2$ (visible). Paschen: to $n_1=3$ (IR). Brackett: to $n_1=4$ (IR).",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-phy-38",
          "section": "Physics",
          "text": "The mass defect for a helium nucleus ($^4_2\\mathrm{He}$) is $0.0303\\,\\mathrm{u}$. The binding energy of the nucleus is approximately ($1\\,\\mathrm{u}=931.5\\,\\mathrm{MeV}/c^2$):",
          "options": [
            {
              "id": "A",
              "text": "$7.07\\,\\mathrm{MeV}$"
            },
            {
              "id": "B",
              "text": "$14.1\\,\\mathrm{MeV}$"
            },
            {
              "id": "C",
              "text": "$28.2\\,\\mathrm{MeV}$"
            },
            {
              "id": "D",
              "text": "$56.4\\,\\mathrm{MeV}$"
            }
          ],
          "correct": "C",
          "explanation": "[Nuclei] Binding energy $=\\Delta m\\, c^2 = 0.0303\\times 931.5\\,\\mathrm{MeV} \\approx 28.22\\,\\mathrm{MeV}$. (Binding energy per nucleon $\\approx 7.06\\,\\mathrm{MeV}$.)",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-39",
          "section": "Physics",
          "text": "A radioactive sample has half-life $T_{1/2}=10\\,\\mathrm{days}$. The fraction of the original sample remaining undecayed after 30 days and the fraction decayed are respectively:",
          "options": [
            {
              "id": "A",
              "text": "$1/4$ and $3/4$"
            },
            {
              "id": "B",
              "text": "$1/8$ and $7/8$"
            },
            {
              "id": "C",
              "text": "$1/16$ and $15/16$"
            },
            {
              "id": "D",
              "text": "$1/3$ and $2/3$"
            }
          ],
          "correct": "B",
          "explanation": "[Nuclei] Number of half-lives $n=t/T_{1/2}=30/10=3$. Fraction remaining $=(1/2)^n=(1/2)^3=1/8$. Fraction decayed $=1-1/8=7/8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-phy-40",
          "section": "Physics",
          "text": "Consider the following statements about nuclear physics:\n1. Nuclear force is short-ranged, strongest among fundamental forces, and approximately charge-independent.\n2. In $\\alpha$-decay, mass number decreases by 4 and atomic number decreases by 2.\n3. In $\\beta^-$-decay, a neutron converts into a proton with emission of an electron and antineutrino.\n4. Nuclear fission of a heavy nucleus and fusion of light nuclei both can release energy because products have higher binding energy per nucleon in the favourable region.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1 and 2 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Nuclei] All are correct. Nuclear force is short range (~fm), very strong and nearly charge-independent. $\\alpha$-decay: $^A_Z X \\to ^{A-4}_{Z-2}Y + ^4_2He$. $\\beta^-$-decay: $n\\to p+e^-+\\bar{\\nu}$. Both fission of heavy nuclei and fusion of light nuclei move products toward higher binding energy per nucleon, releasing energy.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-1",
          "section": "Chemistry",
          "text": "Which conclusion of Rutherford's $\\alpha$-particle scattering experiment is correctly matched with its observation?",
          "options": [
            {
              "id": "A",
              "text": "Most of the atom is empty space — most $\\alpha$-particles passed through the foil undeflected"
            },
            {
              "id": "B",
              "text": "Electrons occupy the nucleus — a few $\\alpha$-particles were deflected by $180^\\circ$"
            },
            {
              "id": "C",
              "text": "Mass of atom is uniformly distributed — some $\\alpha$-particles were deflected by small angles"
            },
            {
              "id": "D",
              "text": "Nucleus carries negative charge — $\\alpha$-particles were attracted to the centre"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] Rutherford observed that most $\\alpha$-particles passed through undeflected (atom mostly empty space), a few deflected at small angles (positive charge concentrated), and very few rebounded (mass/positive charge in tiny nucleus). Options B, C, D misstate the conclusions.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-2",
          "section": "Chemistry",
          "text": "An element has electronic configuration $[\\mathrm{Ar}]\\,3d^{10}4s^2 4p^5$. Its period, group and block respectively are:",
          "options": [
            {
              "id": "A",
              "text": "Period 4, Group 17, p-block"
            },
            {
              "id": "B",
              "text": "Period 3, Group 17, p-block"
            },
            {
              "id": "C",
              "text": "Period 4, Group 15, p-block"
            },
            {
              "id": "D",
              "text": "Period 4, Group 7, d-block"
            }
          ],
          "correct": "A",
          "explanation": "[Periodicity] Highest principal quantum number $n=4$ ⇒ period 4. Outermost configuration $4s^2 4p^5$ (p-block) with 7 valence electrons ⇒ group 17 (halogens). The element is bromine (Z=35).",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-3",
          "section": "Chemistry",
          "text": "The formal charge on the central oxygen atom in ozone ($\\mathrm{O_3}$) is:",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$+1$"
            },
            {
              "id": "D",
              "text": "$+2$"
            }
          ],
          "correct": "C",
          "explanation": "[Chemical Bonding] In the Lewis structure of $\\mathrm{O_3}$, the central O forms one double bond and one single bond and has one lone pair. Formal charge $= 6 - 2 - \\frac{1}{2}(6) = +1$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-4",
          "section": "Chemistry",
          "text": "What is the mass of $\\mathrm{NaCl}$ required to prepare 500 mL of 0.2 M solution? (Molar mass of $\\mathrm{NaCl}=58.5\\,\\mathrm{g\\,mol^{-1}}$)",
          "options": [
            {
              "id": "A",
              "text": "2.925 g"
            },
            {
              "id": "B",
              "text": "5.85 g"
            },
            {
              "id": "C",
              "text": "11.7 g"
            },
            {
              "id": "D",
              "text": "58.5 g"
            }
          ],
          "correct": "B",
          "explanation": "[Stoichiometry] $n = M \\times V = 0.2 \\times 0.500 = 0.1$ mol. Mass $= n \\times M_{molar} = 0.1 \\times 58.5 = 5.85$ g.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-5",
          "section": "Chemistry",
          "text": "The correct order of hydration enthalpy for alkali metal ions is:",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Li^+ > Na^+ > K^+ > Rb^+ > Cs^+}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Cs^+ > Rb^+ > K^+ > Na^+ > Li^+}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Na^+ > Li^+ > K^+ > Rb^+ > Cs^+}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{K^+ > Na^+ > Li^+ > Rb^+ > Cs^+}$"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block] Hydration enthalpy decreases down the group as ionic size increases: $\\mathrm{Li^+}$ is smallest and has highest charge density, so it has maximum hydration enthalpy.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-6",
          "section": "Chemistry",
          "text": "Which of the following correctly distinguishes classical smog from photochemical smog?",
          "options": [
            {
              "id": "A",
              "text": "Classical smog occurs in cool humid climate and is reducing; photochemical smog occurs in warm dry sunny climate and is oxidising"
            },
            {
              "id": "B",
              "text": "Classical smog is oxidising and contains ozone; photochemical smog is reducing and contains $\\mathrm{SO_2}$"
            },
            {
              "id": "C",
              "text": "Both occur only in winter and are reducing in nature"
            },
            {
              "id": "D",
              "text": "Photochemical smog is mainly caused by $\\mathrm{SO_2}$ and smoke particles"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] Classical (London) smog: cool, humid, smoke + $\\mathrm{SO_2}$, reducing. Photochemical (Los Angeles) smog: warm, sunny, $\\mathrm{NO_x}$ + hydrocarbons + sunlight → $\\mathrm{O_3}$, PAN, aldehydes, oxidising.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-7",
          "section": "Chemistry",
          "text": "Which of the following species acts as an electrophile?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{NH_3}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{H_2O}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{BF_3}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{OH^-}$"
            }
          ],
          "correct": "C",
          "explanation": "[Organic Principles] $\\mathrm{BF_3}$ is electron-deficient (only 6 electrons around B) and accepts an electron pair, so it is an electrophile. $\\mathrm{NH_3}$, $\\mathrm{H_2O}$ and $\\mathrm{OH^-}$ are electron-rich nucleophiles.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-8",
          "section": "Chemistry",
          "text": "The major product formed when propene reacts with HBr in the presence of peroxide is:",
          "options": [
            {
              "id": "A",
              "text": "2-bromopropane"
            },
            {
              "id": "B",
              "text": "1-bromopropane"
            },
            {
              "id": "C",
              "text": "1,2-dibromopropane"
            },
            {
              "id": "D",
              "text": "2-bromopropene"
            }
          ],
          "correct": "B",
          "explanation": "[Hydrocarbons] In presence of peroxide, HBr adds to propene via free-radical mechanism (Kharasch/peroxide effect, anti-Markovnikov): $\\mathrm{CH_3CH{=}CH_2 + HBr \\xrightarrow{peroxide} CH_3CH_2CH_2Br}$ (1-bromopropane).",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-9",
          "section": "Chemistry",
          "text": "Which drug acts as a non-narcotic analgesic and antipyretic by inhibiting prostaglandin synthesis?",
          "options": [
            {
              "id": "A",
              "text": "Morphine"
            },
            {
              "id": "B",
              "text": "Aspirin"
            },
            {
              "id": "C",
              "text": "Codeine"
            },
            {
              "id": "D",
              "text": "Heroin"
            }
          ],
          "correct": "B",
          "explanation": "[Chemistry in Everyday Life] Aspirin (acetylsalicylic acid) is a non-narcotic analgesic; it inhibits prostaglandin synthesis, reducing pain and fever. Morphine, codeine and heroin are narcotic analgesics.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-10",
          "section": "Chemistry",
          "text": "In the nitration of benzene using conc. $\\mathrm{HNO_3}$ and conc. $\\mathrm{H_2SO_4}$, the electrophile and the role of $\\mathrm{H_2SO_4}$ are respectively:",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{NO_2^+}$; $\\mathrm{H_2SO_4}$ acts as an acid to generate $\\mathrm{NO_2^+}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{NO_3^-}$; $\\mathrm{H_2SO_4}$ acts as a solvent only"
            },
            {
              "id": "C",
              "text": "$\\mathrm{NO^+}$; $\\mathrm{H_2SO_4}$ acts as a base"
            },
            {
              "id": "D",
              "text": "$\\mathrm{NO_2}$; $\\mathrm{H_2SO_4}$ acts as a catalyst only"
            }
          ],
          "correct": "A",
          "explanation": "[Aromatic Hydrocarbons] $\\mathrm{H_2SO_4}$ protonates $\\mathrm{HNO_3}$ and helps generate the electrophile nitronium ion ($\\mathrm{NO_2^+}$): $\\mathrm{HNO_3 + 2H_2SO_4 \\rightarrow NO_2^+ + H_3O^+ + 2HSO_4^-}$. This then attacks benzene in electrophilic substitution.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-11",
          "section": "Chemistry",
          "text": "The radius of the 2nd Bohr orbit of hydrogen atom is ($a_0 = 0.529\\,\\mathring{\\mathrm{A}}$):",
          "options": [
            {
              "id": "A",
              "text": "$0.529\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "B",
              "text": "$1.058\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "C",
              "text": "$2.116\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "D",
              "text": "$4.761\\,\\mathring{\\mathrm{A}}$"
            }
          ],
          "correct": "C",
          "explanation": "[Atomic Structure] For hydrogen, $r_n = a_0 n^2 = 0.529 \\times 2^2 = 0.529 \\times 4 = 2.116\\,\\mathring{\\mathrm{A}}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-12",
          "section": "Chemistry",
          "text": "Match Column I (Block) with Column II (Characteristic):\n(P) s-block  (Q) p-block  (R) d-block  (S) f-block\n(1) General configuration $(n-1)d^{1-10}\\,ns^{0-2}$  (2) General configuration $ns^{1-2}$  (3) General configuration $ns^2\\,np^{1-6}$  (4) Filling of $(n-2)f$ orbitals; inner transition elements",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-3, R-1, S-4"
            },
            {
              "id": "B",
              "text": "P-1, Q-2, R-3, S-4"
            },
            {
              "id": "C",
              "text": "P-2, Q-1, R-3, S-4"
            },
            {
              "id": "D",
              "text": "P-3, Q-2, R-4, S-1"
            }
          ],
          "correct": "A",
          "explanation": "[Periodicity] s-block: $ns^{1-2}$; p-block: $ns^2np^{1-6}$; d-block: $(n-1)d^{1-10}ns^{0-2}$; f-block: filling of $(n-2)f$ orbitals (inner transition elements).",
          "difficulty": "medium",
          "type": "match"
        },
        {
          "id": "w12-chem-13",
          "section": "Chemistry",
          "text": "According to VSEPR theory, the shape and bond angle of $\\mathrm{NH_3}$ are:",
          "options": [
            {
              "id": "A",
              "text": "Tetrahedral, $109.5^\\circ$"
            },
            {
              "id": "B",
              "text": "Trigonal pyramidal, $\\sim 107^\\circ$"
            },
            {
              "id": "C",
              "text": "Trigonal planar, $120^\\circ$"
            },
            {
              "id": "D",
              "text": "Bent, $104.5^\\circ$"
            }
          ],
          "correct": "B",
          "explanation": "[Chemical Bonding] $\\mathrm{NH_3}$ has 3 bond pairs and 1 lone pair (4 electron pairs). Electron geometry is tetrahedral, but molecular shape is trigonal pyramidal with bond angle $\\sim 107^\\circ$ due to lp-bp repulsion.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-14",
          "section": "Chemistry",
          "text": "A compound contains 40% C, 6.67% H and 53.33% O by mass. Its empirical formula is (Atomic masses: C=12, H=1, O=16):",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{CHO}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{CH_2O}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{C_2H_4O_2}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{CH_3O}$"
            }
          ],
          "correct": "B",
          "explanation": "[Stoichiometry] Moles: C = 40/12 = 3.33, H = 6.67/1 = 6.67, O = 53.33/16 = 3.33. Ratio = 1:2:1, so empirical formula is $\\mathrm{CH_2O}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w12-chem-15",
          "section": "Chemistry",
          "text": "Assertion (A): Lithium shows anomalous properties compared to other alkali metals.\nReason (R): Lithium has exceptionally small size and high polarising power.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block] Li is anomalous due to its very small size, high ionization enthalpy and high polarising power (high charge/radius ratio), leading to greater covalent character. R correctly explains A.",
          "difficulty": "medium",
          "type": "assertion-reason"
        },
        {
          "id": "w12-chem-16",
          "section": "Chemistry",
          "text": "Consider the following statements about stratospheric ozone:\n1. Ozone in the stratosphere is formed by the action of UV radiation on $\\mathrm{O_2}$.\n2. Chlorofluorocarbons (CFCs) release chlorine radicals that catalytically deplete ozone.\n3. Ozone hole increases the amount of harmful UV-B radiation reaching the earth.\n4. Ozone depletion is mainly a tropospheric phenomenon.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1 and 4 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] Statements 1-3 are correct. Ozone depletion is a stratospheric phenomenon (not tropospheric), so statement 4 is incorrect.",
          "difficulty": "medium",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-17",
          "section": "Chemistry",
          "text": "Match Column I (Effect) with Column II (Description):\n(P) Inductive effect  (Q) Resonance effect  (R) Electromeric effect  (S) Hyperconjugation\n(1) Complete transfer of $\\pi$-electrons to one atom under attacking reagent  (2) Permanent displacement of $\\sigma$-electrons along a chain due to electronegativity difference  (3) Delocalisation of $\\pi$-electrons in a conjugated system  (4) Delocalisation of $\\sigma$ (C–H) electrons of alkyl group with adjacent $\\pi$-system or empty p-orbital",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-3, R-1, S-4"
            },
            {
              "id": "B",
              "text": "P-1, Q-3, R-2, S-4"
            },
            {
              "id": "C",
              "text": "P-2, Q-4, R-1, S-3"
            },
            {
              "id": "D",
              "text": "P-3, Q-2, R-4, S-1"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Principles] Inductive: permanent $\\sigma$-electron displacement. Resonance: $\\pi$-electron delocalisation. Electromeric: complete temporary $\\pi$-electron transfer in presence of reagent. Hyperconjugation: $\\sigma$ (C–H) delocalisation with adjacent $\\pi$/empty p orbital.",
          "difficulty": "medium",
          "type": "match"
        },
        {
          "id": "w12-chem-18",
          "section": "Chemistry",
          "text": "When ethyne is passed through dilute $\\mathrm{H_2SO_4}$ in the presence of $\\mathrm{HgSO_4}$ at 333 K, the major product formed is:",
          "options": [
            {
              "id": "A",
              "text": "Ethanol"
            },
            {
              "id": "B",
              "text": "Ethanal (acetaldehyde)"
            },
            {
              "id": "C",
              "text": "Acetic acid"
            },
            {
              "id": "D",
              "text": "Ethene"
            }
          ],
          "correct": "B",
          "explanation": "[Hydrocarbons] Hydration of ethyne gives vinyl alcohol (enol) which tautomerises to ethanal: $\\mathrm{HC{\\equiv}CH + H_2O \\xrightarrow{H^+/Hg^{2+}} CH_3CHO}$.",
          "difficulty": "medium",
          "type": "theory"
        },
        {
          "id": "w12-chem-19",
          "section": "Chemistry",
          "text": "Regarding hybridisation, which statements are correct?\n1. In $sp^3$ hybridisation, four equivalent orbitals are formed with tetrahedral orientation.\n2. In $sp^2$ hybridisation, the bond angle is approximately $120^\\circ$.\n3. In $sp$ hybridisation, the geometry is linear.\n4. Hybridisation involves mixing of orbitals of different atoms.",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1 and 4 only"
            },
            {
              "id": "C",
              "text": "2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding] Statements 1-3 are correct. Hybridisation is mixing of orbitals of the same atom (not different atoms), so statement 4 is incorrect.",
          "difficulty": "medium",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-20",
          "section": "Chemistry",
          "text": "Match Column I (Drug/Class) with Column II (Use/Example):\n(P) Antihistamines  (Q) Tranquilizers  (R) Analgesics (non-narcotic)  (S) Antibiotics\n(1) Reduce fever/pain (e.g., paracetamol)  (2) Treat allergies (e.g., brompheniramine)  (3) Treatment of stress and mild mental diseases (e.g., equanil)  (4) Inhibit/destroy microorganisms (e.g., penicillin)",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-3, R-1, S-4"
            },
            {
              "id": "B",
              "text": "P-3, Q-2, R-4, S-1"
            },
            {
              "id": "C",
              "text": "P-2, Q-1, R-3, S-4"
            },
            {
              "id": "D",
              "text": "P-4, Q-3, R-1, S-2"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Antihistamines treat allergies; tranquilizers treat stress/mental diseases; non-narcotic analgesics reduce pain/fever; antibiotics inhibit/destroy microbes.",
          "difficulty": "medium",
          "type": "match"
        },
        {
          "id": "w12-chem-21",
          "section": "Chemistry",
          "text": "For a $\\mathrm{He}^+$ ion ($Z=2$), calculate the energy of the electron in the $n=2$ orbit and the wavelength of radiation emitted when the electron falls from $n=4$ to $n=2$. (Given: $E_n = -13.6\\,Z^2/n^2\\,\\mathrm{eV}$; $hc = 12400\\,\\mathrm{eV\\cdot\\mathring{\\mathrm{A}}}$)",
          "options": [
            {
              "id": "A",
              "text": "$E_2 = -13.6\\,\\mathrm{eV};\\ \\lambda \\approx 1215\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "B",
              "text": "$E_2 = -3.4\\,\\mathrm{eV};\\ \\lambda \\approx 4862\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "C",
              "text": "$E_2 = -13.6\\,\\mathrm{eV};\\ \\lambda \\approx 4862\\,\\mathring{\\mathrm{A}}$"
            },
            {
              "id": "D",
              "text": "$E_2 = -54.4\\,\\mathrm{eV};\\ \\lambda \\approx 1215\\,\\mathring{\\mathrm{A}}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] $E_2 = -13.6\\times 2^2/2^2 = -13.6\\,\\mathrm{eV}$. $E_4 = -13.6\\times 4/16 = -3.4\\,\\mathrm{eV}$. $\\Delta E = E_4-E_2 = 10.2\\,\\mathrm{eV}$. $\\lambda = hc/\\Delta E = 12400/10.2 \\approx 1216\\,\\mathring{\\mathrm{A}}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-22",
          "section": "Chemistry",
          "text": "Consider the following statements about quantum numbers and orbitals:\n1. For a given value of $n$, $l$ can have values from 0 to $(n-1)$.\n2. For $l=2$ (d-orbital), the number of possible $m_l$ values is 5.\n3. The 2p orbitals have dumb-bell shape and are oriented along $x, y, z$ axes.\n4. Two electrons in the same orbital must have the same spin quantum number as per Pauli's exclusion principle.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1 and 4 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] 1-3 are correct. Pauli's exclusion principle states no two electrons in an atom can have the same set of four quantum numbers; hence two electrons in the same orbital must have opposite spins, so statement 4 is incorrect.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-23",
          "section": "Chemistry",
          "text": "Assertion (A): The first ionization enthalpy of boron ($Z=5$) is less than that of beryllium ($Z=4$).\nReason (R): In boron, the electron is removed from a 2p orbital which is higher in energy and better shielded than the 2s electron removed from beryllium.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Periodicity] Be: $1s^2 2s^2$ (stable fully filled 2s). B: $1s^2 2s^2 2p^1$; the 2p electron is higher in energy and more shielded by 2s electrons, so it is easier to remove. Hence IE of B < Be and R explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-chem-24",
          "section": "Chemistry",
          "text": "Arrange the following isoelectronic species in increasing order of ionic radius: $\\mathrm{N^{3-}, O^{2-}, F^-, Na^+, Mg^{2+}}$.",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Mg^{2+} < Na^+ < F^- < O^{2-} < N^{3-}}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{N^{3-} < O^{2-} < F^- < Na^+ < Mg^{2+}}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Na^+ < Mg^{2+} < F^- < O^{2-} < N^{3-}}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{F^- < O^{2-} < N^{3-} < Mg^{2+} < Na^+}$"
            }
          ],
          "correct": "A",
          "explanation": "[Periodicity] All have 10 electrons (isoelectronic). As nuclear charge increases (Mg=12 > Na=11 > F=9 > O=8 > N=7), electrons are pulled closer and radius decreases. Thus $\\mathrm{Mg^{2+}}$ is smallest and $\\mathrm{N^{3-}}$ largest.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-25",
          "section": "Chemistry",
          "text": "Match Column I (Molecule) with Column II (Hybridisation & Shape):\n(P) $\\mathrm{BeCl_2}$  (Q) $\\mathrm{BF_3}$  (R) $\\mathrm{CH_4}$  (S) $\\mathrm{PCl_5}$\n(1) $sp^3$, tetrahedral  (2) $sp$, linear  (3) $sp^3d$, trigonal bipyramidal  (4) $sp^2$, trigonal planar",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-4, R-1, S-3"
            },
            {
              "id": "B",
              "text": "P-4, Q-2, R-3, S-1"
            },
            {
              "id": "C",
              "text": "P-2, Q-1, R-4, S-3"
            },
            {
              "id": "D",
              "text": "P-3, Q-4, R-1, S-2"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding] $\\mathrm{BeCl_2}$: 2 bp, sp, linear. $\\mathrm{BF_3}$: 3 bp, $sp^2$, trigonal planar. $\\mathrm{CH_4}$: 4 bp, $sp^3$, tetrahedral. $\\mathrm{PCl_5}$: 5 bp, $sp^3d$, trigonal bipyramidal.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-chem-26",
          "section": "Chemistry",
          "text": "Based on Molecular Orbital Theory, consider the following statements:\n1. $\\mathrm{O_2}$ has two unpaired electrons in $\\pi^*2p$ orbitals and is paramagnetic.\n2. The bond order of $\\mathrm{N_2}$ is 3.\n3. $\\mathrm{He_2}$ has bond order zero and therefore does not exist as a stable molecule.\n4. Bond order of $\\mathrm{O_2^+}$ is greater than that of $\\mathrm{O_2}$.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1 and 2 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Chemical Bonding] All are correct. $\\mathrm{O_2}$ has 2 unpaired $\\pi^*2p$ electrons (paramagnetic, BO=2). $\\mathrm{N_2}$ BO=$(10-4)/2=3$. $\\mathrm{He_2}$ BO=$(2-2)/2=0$. $\\mathrm{O_2^+}$ removes one antibonding electron, BO=$(10-5)/2=2.5 > 2$.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-27",
          "section": "Chemistry",
          "text": "For the reaction $\\mathrm{N_2(g) + 3H_2(g) \\rightarrow 2NH_3(g)}$, 28 g of $\\mathrm{N_2}$ is reacted with 10 g of $\\mathrm{H_2}$. (Atomic masses: N=14, H=1). Which of the following is correct?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{N_2}$ is limiting; 34 g $\\mathrm{NH_3}$ is formed; 4 g $\\mathrm{H_2}$ remains"
            },
            {
              "id": "B",
              "text": "$\\mathrm{H_2}$ is limiting; 56.7 g $\\mathrm{NH_3}$ is formed; no $\\mathrm{N_2}$ remains"
            },
            {
              "id": "C",
              "text": "$\\mathrm{N_2}$ is limiting; 17 g $\\mathrm{NH_3}$ is formed; 4 g $\\mathrm{H_2}$ remains"
            },
            {
              "id": "D",
              "text": "$\\mathrm{H_2}$ is limiting; 34 g $\\mathrm{NH_3}$ is formed; 14 g $\\mathrm{N_2}$ remains"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $n(\\mathrm{N_2})=28/28=1$ mol; $n(\\mathrm{H_2})=10/2=5$ mol. 1 mol $\\mathrm{N_2}$ needs 3 mol $\\mathrm{H_2}$, so $\\mathrm{N_2}$ is limiting. $\\mathrm{NH_3}$ formed = 2 mol = 34 g. $\\mathrm{H_2}$ left = $5-3=2$ mol = 4 g.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-28",
          "section": "Chemistry",
          "text": "Balance the following redox reaction in acidic medium using the ion-electron (half-reaction) method:\n$\\mathrm{MnO_4^- + Fe^{2+} \\rightarrow Mn^{2+} + Fe^{3+}}$\nThe correctly balanced equation is:",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \\rightarrow Mn^{2+} + 5Fe^{3+} + 4H_2O}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{MnO_4^- + Fe^{2+} + 4H^+ \\rightarrow Mn^{2+} + Fe^{3+} + 2H_2O}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{2MnO_4^- + 5Fe^{2+} + 16H^+ \\rightarrow 2Mn^{2+} + 5Fe^{3+} + 8H_2O}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{MnO_4^- + 3Fe^{2+} + 8H^+ \\rightarrow Mn^{2+} + 3Fe^{3+} + 4H_2O}$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry/Redox] Reduction: $\\mathrm{MnO_4^- + 8H^+ + 5e^- \\rightarrow Mn^{2+} + 4H_2O}$. Oxidation: $\\mathrm{Fe^{2+} \\rightarrow Fe^{3+} + e^-}$ (×5). Adding gives option A.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-29",
          "section": "Chemistry",
          "text": "Consider the following statements about s-block elements and their compounds:\n1. Washing soda is $\\mathrm{Na_2CO_3\\cdot 10H_2O}$ and is prepared by the Solvay process.\n2. Sodium hydroxide is manufactured by the electrolysis of brine (Castner-Kellner/cell process).\n3. Plaster of Paris is $\\mathrm{CaSO_4\\cdot \\tfrac{1}{2}H_2O}$ and is obtained by heating gypsum.\n4. Beryllium shows diagonal relationship with aluminium due to similar ionic size and charge/radius ratio.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "2 and 4 only"
            },
            {
              "id": "C",
              "text": "1, 3 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[s-Block] All four statements are correct: washing soda ($\\mathrm{Na_2CO_3\\cdot 10H_2O}$, Solvay process), NaOH by electrolysis of brine, Plaster of Paris from gypsum on heating, and Be-Al diagonal relationship due to similar ionic size and polarising power.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-30",
          "section": "Chemistry",
          "text": "Match Column I (Compound) with Column II (Formula/Use/Property):\n(P) Baking soda  (Q) Slaked lime  (R) Milk of magnesia  (S) Plaster of Paris\n(1) $\\mathrm{Ca(OH)_2}$; used in whitewash and preparation of bleaching powder  (2) $\\mathrm{NaHCO_3}$; mild antiseptic and used in baking  (3) $\\mathrm{CaSO_4\\cdot \\tfrac{1}{2}H_2O}$; used for setting fractured bones  (4) $\\mathrm{Mg(OH)_2}$ suspension; used as antacid",
          "options": [
            {
              "id": "A",
              "text": "P-2, Q-1, R-4, S-3"
            },
            {
              "id": "B",
              "text": "P-1, Q-2, R-3, S-4"
            },
            {
              "id": "C",
              "text": "P-2, Q-4, R-1, S-3"
            },
            {
              "id": "D",
              "text": "P-4, Q-1, R-2, S-3"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block] Baking soda = $\\mathrm{NaHCO_3}$. Slaked lime = $\\mathrm{Ca(OH)_2}$. Milk of magnesia = $\\mathrm{Mg(OH)_2}$ suspension (antacid). Plaster of Paris = $\\mathrm{CaSO_4\\cdot 1/2H_2O}$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-chem-31",
          "section": "Chemistry",
          "text": "Assertion (A): Chloroacetic acid is a stronger acid than acetic acid.\nReason (R): The $-\\mathrm{Cl}$ group exerts a $-I$ (electron-withdrawing inductive) effect, stabilising the chloroacetate ion by dispersing its negative charge.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Principles] $-\\mathrm{Cl}$ shows $-I$ effect, pulling electron density away and stabilising the conjugate base ($\\mathrm{ClCH_2COO^-}$) by dispersing negative charge. This increases acidity; R correctly explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-chem-32",
          "section": "Chemistry",
          "text": "Identify $X$ and $Y$ in the following sequence:\n$\\mathrm{CaC_2 + 2H_2O \\rightarrow X + Ca(OH)_2}$\n$X \\xrightarrow{H_2,\\,Pd/BaSO_4,\\,quinoline} Y$\nAlso choose the correct statement about $X$.",
          "options": [
            {
              "id": "A",
              "text": "$X=\\mathrm{C_2H_4},\\ Y=\\mathrm{C_2H_6}$; $X$ decolourises bromine water"
            },
            {
              "id": "B",
              "text": "$X=\\mathrm{C_2H_2},\\ Y=\\mathrm{C_2H_4}$; $X$ gives a red precipitate with ammoniacal $\\mathrm{Cu_2Cl_2}$"
            },
            {
              "id": "C",
              "text": "$X=\\mathrm{C_2H_2},\\ Y=\\mathrm{C_2H_6}$; $X$ does not show addition reactions"
            },
            {
              "id": "D",
              "text": "$X=\\mathrm{CH_4},\\ Y=\\mathrm{C_2H_6}$; $X$ undergoes ozonolysis to give glyoxal"
            }
          ],
          "correct": "B",
          "explanation": "[Hydrocarbons] $\\mathrm{CaC_2+2H_2O \\rightarrow C_2H_2 (acetylene) + Ca(OH)_2}$. Partial hydrogenation with Lindlar's catalyst ($\\mathrm{Pd/BaSO_4}$, quinoline) gives ethene: $\\mathrm{C_2H_2 \\rightarrow C_2H_4}$. Terminal alkyne $\\mathrm{C_2H_2}$ shows acidic character and gives red precipitate of copper acetylide with ammoniacal $\\mathrm{Cu_2Cl_2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-33",
          "section": "Chemistry",
          "text": "Calculate the wavelength of the spectral line emitted when an electron in a hydrogen atom falls from $n=3$ to $n=2$ (Balmer series). (Given: $R_H = 1.097\\times 10^7\\,\\mathrm{m^{-1}}$; $\\frac{1}{\\lambda}=R_H\\left(\\frac{1}{n_1^2}-\\frac{1}{n_2^2}\\right)$)",
          "options": [
            {
              "id": "A",
              "text": "434 nm"
            },
            {
              "id": "B",
              "text": "486 nm"
            },
            {
              "id": "C",
              "text": "656 nm"
            },
            {
              "id": "D",
              "text": "121 nm"
            }
          ],
          "correct": "C",
          "explanation": "[Atomic Structure] $\\frac{1}{\\lambda}=1.097\\times10^7\\left(\\frac{1}{4}-\\frac{1}{9}\\right)=1.097\\times10^7\\times\\frac{5}{36}=1.524\\times10^6\\,\\mathrm{m^{-1}}$. $\\lambda = 6.56\\times10^{-7}\\,\\mathrm{m}=656\\,\\mathrm{nm}$ (H-alpha line).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-34",
          "section": "Chemistry",
          "text": "Consider the following statements:\n1. Elements of the second period show anomalous properties due to small size, high electronegativity and absence of d-orbitals.\n2. Lithium shows diagonal relationship with magnesium.\n3. Across a period, atomic radius generally decreases due to increase in effective nuclear charge.\n4. Electron gain enthalpy of chlorine is more negative than that of fluorine.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1 and 3 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2 and 4 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3 and 4"
            }
          ],
          "correct": "D",
          "explanation": "[Periodicity] All are correct. 2nd period anomalies: small size, high EN, no d-orbitals (max covalency 4). Li-Mg show diagonal relationship. Atomic radius decreases across a period due to increasing $Z_{eff}$. Cl has more negative electron gain enthalpy than F due to smaller size and strong inter-electronic repulsions in compact 2p of F.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-35",
          "section": "Chemistry",
          "text": "Which of the following statements is correct regarding polarity and dipole moment?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{CO_2}$ has zero dipole moment because it is linear and the two C=O bond dipoles cancel each other"
            },
            {
              "id": "B",
              "text": "$\\mathrm{H_2O}$ has zero dipole moment because it is symmetrical"
            },
            {
              "id": "C",
              "text": "$\\mathrm{BF_3}$ has a net dipole moment because B–F bonds are polar"
            },
            {
              "id": "D",
              "text": "$\\mathrm{NH_3}$ has lower dipole moment than $\\mathrm{NF_3}$ because N–H bonds are less polar"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding] $\\mathrm{CO_2}$ is linear ($180^\\circ$); two equal and opposite bond dipoles cancel, net $\\mu=0$. $\\mathrm{H_2O}$ is bent so $\\mu\\neq 0$. $\\mathrm{BF_3}$ is trigonal planar and symmetric so $\\mu=0$. $\\mathrm{NH_3}$ has higher dipole moment than $\\mathrm{NF_3}$ (in $\\mathrm{NF_3}$, bond dipoles oppose the lone-pair contribution).",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w12-chem-36",
          "section": "Chemistry",
          "text": "Assertion (A): o-Nitrophenol has lower boiling point than p-nitrophenol.\nReason (R): o-Nitrophenol forms intramolecular hydrogen bonding, whereas p-nitrophenol forms intermolecular hydrogen bonding leading to molecular association.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "C",
              "text": "A is true but R is false"
            },
            {
              "id": "D",
              "text": "A is false but R is true"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding/Hydrogen bonding] Intramolecular H-bonding in o-nitrophenol prevents association between molecules, lowering boiling point. p-Nitrophenol forms intermolecular H-bonds causing association and higher boiling point. R correctly explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "w12-chem-37",
          "section": "Chemistry",
          "text": "A solution is prepared by dissolving 4.0 g of NaOH (Molar mass = 40 g mol$^{-1}$) in water to make 250 mL of solution. Calculate the molarity and normality of the solution. If 25 mL of this solution is completely neutralised by $\\mathrm{H_2SO_4}$, the moles of $\\mathrm{H_2SO_4}$ required are:",
          "options": [
            {
              "id": "A",
              "text": "Molarity = 0.4 M; Normality = 0.4 N; moles of $\\mathrm{H_2SO_4}=0.005$ mol"
            },
            {
              "id": "B",
              "text": "Molarity = 0.4 M; Normality = 0.4 N; moles of $\\mathrm{H_2SO_4}=0.0025$ mol"
            },
            {
              "id": "C",
              "text": "Molarity = 0.2 M; Normality = 0.4 N; moles of $\\mathrm{H_2SO_4}=0.005$ mol"
            },
            {
              "id": "D",
              "text": "Molarity = 0.4 M; Normality = 0.8 N; moles of $\\mathrm{H_2SO_4}=0.01$ mol"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $n(\\mathrm{NaOH})=4/40=0.1$ mol. $M=0.1/0.250=0.4\\,\\mathrm{M}$. For NaOH, n-factor=1 so $N=0.4\\,\\mathrm{N}$. Moles NaOH in 25 mL = $0.4\\times0.025=0.01$ mol. $\\mathrm{2NaOH + H_2SO_4 \\rightarrow Na_2SO_4 + 2H_2O}$, so moles $\\mathrm{H_2SO_4}=0.01/2=0.005$ mol.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w12-chem-38",
          "section": "Chemistry",
          "text": "Match Column I (Pollutant/Issue) with Column II (Cause/Effect):\n(P) Acid rain  (Q) Global warming / Greenhouse effect  (R) Photochemical smog  (S) Eutrophication / Water pollution\n(1) Excessive $\\mathrm{CO_2}$, $\\mathrm{CH_4}$, CFCs trap infrared radiation  (2) Oxides of S and N dissolve in rainwater forming $\\mathrm{H_2SO_4/HNO_3}$  (3) $\\mathrm{NO_x}$ and hydrocarbons in sunlight form PAN, ozone, aldehydes  (4) Nutrient enrichment (nitrates/phosphates) causing algal bloom and oxygen depletion",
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
              "text": "P-3, Q-1, R-2, S-4"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] Acid rain: SOx/NOx form acids. Greenhouse effect: CO2/CH4/CFCs trap IR. Photochemical smog: NOx + hydrocarbons + sunlight → PAN/ozone/aldehydes. Eutrophication: nutrient enrichment causes algal bloom and O2 depletion.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w12-chem-39",
          "section": "Chemistry",
          "text": "Consider the following statements about benzene and its reactions:\n1. Benzene undergoes electrophilic substitution reactions rather than addition reactions due to resonance stability.\n2. In nitration of benzene, the electrophile is $\\mathrm{NO_2^+}$ (nitronium ion), generated from conc. $\\mathrm{HNO_3}$ + conc. $\\mathrm{H_2SO_4}$.\n3. $-\\mathrm{OH}$ group in phenol is an activating, ortho/para-directing group due to $+R$ effect.\n4. $-\\mathrm{NO_2}$ group in nitrobenzene is deactivating and meta-directing.\n5. Polynuclear aromatic hydrocarbons like benzo[a]pyrene are carcinogenic.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "B",
              "text": "1, 2, 4 and 5 only"
            },
            {
              "id": "C",
              "text": "2, 3 and 5 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3, 4 and 5"
            }
          ],
          "correct": "D",
          "explanation": "[Aromatic Hydrocarbons] All five statements are correct as per the syllabus: resonance stability favours substitution; nitration uses $\\mathrm{NO_2^+}$; $-\\mathrm{OH}$ is activating o/p-directing (+R); $-\\mathrm{NO_2}$ is deactivating m-directing; polynuclear aromatics like benzo[a]pyrene are carcinogenic/toxic.",
          "difficulty": "hard",
          "type": "multiple-statement"
        },
        {
          "id": "w12-chem-40",
          "section": "Chemistry",
          "text": "Consider the following statements:\n1. Drugs are classified on the basis of pharmacological effect, drug action, chemical structure and molecular targets.\n2. Aspirin inhibits synthesis of prostaglandins and acts as a non-narcotic analgesic and antipyretic.\n3. Detergents with highly branched hydrocarbon chains are biodegradable and preferred over soaps.\n4. Sodium benzoate and BHT/BHA are used as food preservative and antioxidants respectively.\n5. Cationic detergents (e.g., cetyltrimethylammonium bromide) are quaternary ammonium salts used as germicides.\nWhich statements are correct?",
          "options": [
            {
              "id": "A",
              "text": "1, 2, 4 and 5 only"
            },
            {
              "id": "B",
              "text": "1, 2 and 3 only"
            },
            {
              "id": "C",
              "text": "2, 3, 4 and 5 only"
            },
            {
              "id": "D",
              "text": "1, 2, 3, 4 and 5"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] 1,2,4,5 are correct. Statement 3 is incorrect: detergents with highly branched hydrocarbon chains are non-biodegradable and cause pollution; straight-chain detergents are biodegradable.",
          "difficulty": "hard",
          "type": "multiple-statement"
        }
      ]
    }
  ]
};

  var target = window.BUNDLED_EXAMS;
  if (!Array.isArray(target.exams)) target.exams = [];
  payload.exams.forEach(function (exam) {
    var exists = target.exams.some(function (e) { return e && e.id === exam.id; });
    if (!exists) target.exams.push(exam);
  });
})();
