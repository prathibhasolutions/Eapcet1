(function () {
  window.BUNDLED_EXAMS = window.BUNDLED_EXAMS || { exams: [] };

  var payload = {
  "exams": [
    {
      "id": "week-11",
      "title": "Week 11",
      "date": "2026-12-06",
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
          "id": "w11-math-1",
          "section": "Mathematics",
          "text": "Let $a,b,c$ be distinct reals. The determinant $\\begin{vmatrix}a&b&c\\\\a^2&b^2&c^2\\\\a^3&b^3&c^3\\end{vmatrix}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$abc\\,(b-a)(c-a)(c-b)$"
            },
            {
              "id": "B",
              "text": "$abc\\,(a-b)(b-c)(c-a)$"
            },
            {
              "id": "C",
              "text": "$(b-a)(c-a)(c-b)$"
            },
            {
              "id": "D",
              "text": "$abc\\,(a-b)(a-c)(b-c)$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Factor $abc$ from the three columns: the determinant becomes $abc\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix}=abc(b-a)(c-a)(c-b)$ by the Vandermonde formula (note the sign/order of factors matters).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-2",
          "section": "Mathematics",
          "text": "Let $A=\\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}$. Using the Cayley-Hamilton theorem ($A^2-(\\operatorname{tr}A)A+(\\det A)I=0$), $A^{-1}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac17\\begin{bmatrix}3&-1\\\\-2&4\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac1{10}\\begin{bmatrix}3&-1\\\\-2&4\\end{bmatrix}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac1{10}\\begin{bmatrix}4&-2\\\\-1&3\\end{bmatrix}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac1{10}\\begin{bmatrix}3&1\\\\2&4\\end{bmatrix}$"
            }
          ],
          "correct": "B",
          "explanation": "[Matrices] $\\operatorname{tr}A=7$ and $\\det A=12-2=10$, so $A^2-7A+10I=0$. Multiplying by $A^{-1}$ gives $A-7I+10A^{-1}=0$, i.e. $A^{-1}=\\frac{7I-A}{10}=\\frac1{10}\\begin{bmatrix}3&-1\\\\-2&4\\end{bmatrix}$ (agreeing with the adjugate formula).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-3",
          "section": "Mathematics",
          "text": "The system\n$x+y+z=6$\n$2x-y+z=3$\n$3x+2z=9$\nis",
          "options": [
            {
              "id": "A",
              "text": "consistent with infinitely many solutions $x=3-\\dfrac{2t}{3},\\ y=3-\\dfrac{t}{3},\\ z=t$"
            },
            {
              "id": "B",
              "text": "inconsistent (no solution)"
            },
            {
              "id": "C",
              "text": "consistent with $x=y=z=2$ only"
            },
            {
              "id": "D",
              "text": "consistent with the unique solution $x=3,y=3,z=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] The third equation is the sum of the first two, so the system is dependent. Put $z=t$; adding the first two equations gives $3x+2z=9$, so $x=3-\\frac{2t}{3}$, and then $y=6-z-x=3-\\frac{t}{3}$. Hence a one-parameter family.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-4",
          "section": "Mathematics",
          "text": "$\\begin{vmatrix}x&1&2\\\\1&x&1\\\\2&1&x\\end{vmatrix}=0$ exactly when $x$ is",
          "options": [
            {
              "id": "A",
              "text": "$2,\\ 1+\\sqrt3,\\ 1-\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$1,-1,2$"
            },
            {
              "id": "C",
              "text": "$2,\\ -1+\\sqrt3,\\ -1-\\sqrt3$"
            },
            {
              "id": "D",
              "text": "$2,-2,1$"
            }
          ],
          "correct": "C",
          "explanation": "[Matrices] Expanding: $x(x^2-1)-(x-2)+2(1-2x)=x^3-6x+4$. Since $x=2$ is a root, $x^3-6x+4=(x-2)(x^2+2x-2)$, giving $x=2,-1\\pm\\sqrt3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-5",
          "section": "Mathematics",
          "text": "If $\\operatorname{adj}A=\\begin{bmatrix}4&1\\\\-2&3\\end{bmatrix}$ for a $2\\times2$ matrix $A$, then $A$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\begin{bmatrix}3&1\\\\-2&4\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$\\begin{bmatrix}4&1\\\\-2&3\\end{bmatrix}$"
            },
            {
              "id": "C",
              "text": "$\\begin{bmatrix}4&-1\\\\2&3\\end{bmatrix}$"
            },
            {
              "id": "D",
              "text": "$\\begin{bmatrix}3&-1\\\\2&4\\end{bmatrix}$"
            }
          ],
          "correct": "D",
          "explanation": "[Matrices] For $2\\times2$ matrices $\\operatorname{adj}(\\operatorname{adj}A)=A$, and $\\operatorname{adj}\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Applying this to $\\begin{bmatrix}4&1\\\\-2&3\\end{bmatrix}$ gives $\\begin{bmatrix}3&-1\\\\2&4\\end{bmatrix}$ (check: its adjugate is $\\begin{bmatrix}4&1\\\\-2&3\\end{bmatrix}$).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-6",
          "section": "Mathematics",
          "text": "For $A=\\begin{bmatrix}1&2\\\\0&3\\end{bmatrix}$ and $B=\\begin{bmatrix}2&0\\\\1&1\\end{bmatrix}$, the matrix $AB-BA$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\begin{bmatrix}2&-2\\\\2&-2\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$\\begin{bmatrix}1&4\\\\3&3\\end{bmatrix}$"
            },
            {
              "id": "C",
              "text": "$\\begin{bmatrix}0&0\\\\0&0\\end{bmatrix}$"
            },
            {
              "id": "D",
              "text": "$\\begin{bmatrix}2&2\\\\-2&-2\\end{bmatrix}$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $AB=\\begin{bmatrix}4&2\\\\3&3\\end{bmatrix}$ and $BA=\\begin{bmatrix}2&4\\\\1&5\\end{bmatrix}$; subtracting, $AB-BA=\\begin{bmatrix}2&-2\\\\2&-2\\end{bmatrix}\\ne0$, showing matrix multiplication is non-commutative.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-7",
          "section": "Mathematics",
          "text": "Match the following for an invertible $3\\times3$ matrix $A$ ($|A|\\ne0$).\nList I: A) $|\\operatorname{adj}A|$ &nbsp; B) $(A^{-1})^{-1}$ &nbsp; C) $|A^T|$ &nbsp; D) $(kA)^{-1}$, $k\\ne0$\nList II: I) $|A|$ &nbsp; II) $\\dfrac1kA^{-1}$ &nbsp; III) $A$ &nbsp; IV) $|A|^2$",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-I, C-III, D-II"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-IV, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "D",
              "text": "A-IV, B-III, C-I, D-II"
            }
          ],
          "correct": "D",
          "explanation": "[Matrices] For $3\\times3$, $|\\operatorname{adj}A|=|A|^{3-1}=|A|^2$; the inverse of the inverse is $A$ itself; $|A^T|=|A|$; and $(kA)^{-1}=\\frac1kA^{-1}$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-8",
          "section": "Mathematics",
          "text": "Assertion (A): If $A,B$ are invertible $n\\times n$ matrices, then $|(AB)^{-1}|=\\dfrac{1}{|A||B|}$.\nReason (R): $|XY|=|X||Y|$ for square matrices and $|X^{-1}|=\\dfrac1{|X|}$.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R is the correct explanation of A"
            },
            {
              "id": "B",
              "text": "A is false but R is true"
            },
            {
              "id": "C",
              "text": "Both A and R are true but R is not the correct explanation of A"
            },
            {
              "id": "D",
              "text": "A is true but R is false"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $(AB)^{-1}=B^{-1}A^{-1}$, so $|(AB)^{-1}|=|B^{-1}||A^{-1}|=\\frac1{|B||A|}$, using the determinant properties in R.",
          "difficulty": "medium",
          "type": "assertion-reason"
        },
        {
          "id": "w11-math-9",
          "section": "Mathematics",
          "text": "The value of $w=\\dfrac{3+4i}{1-i}$ in the form $a+ib$ is",
          "options": [
            {
              "id": "A",
              "text": "$w=-\\dfrac12-\\dfrac72i$"
            },
            {
              "id": "B",
              "text": "$w=-\\dfrac12+\\dfrac72i$"
            },
            {
              "id": "C",
              "text": "$w=\\dfrac12+\\dfrac72i$"
            },
            {
              "id": "D",
              "text": "$w=-1+7i$"
            }
          ],
          "correct": "B",
          "explanation": "[Complex Numbers] Multiply numerator and denominator by $1+i$: $w=\\frac{(3+4i)(1+i)}{2}=\\frac{3+3i+4i+4i^2}{2}=\\frac{-1+7i}{2}=-\\frac12+\\frac72i$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w11-math-10",
          "section": "Mathematics",
          "text": "The modulus of $z=\\dfrac{(1+i)^{10}}{(1-i)^8}$ is",
          "options": [
            {
              "id": "A",
              "text": "$16$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$2$"
            },
            {
              "id": "D",
              "text": "$\\sqrt2$"
            }
          ],
          "correct": "C",
          "explanation": "[Complex Numbers] $|1+i|=|1-i|=\\sqrt2$, so $|z|=\\frac{(\\sqrt2)^{10}}{(\\sqrt2)^8}=(\\sqrt2)^2=2$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w11-math-11",
          "section": "Mathematics",
          "text": "If $|z|=1$ and $\\operatorname{Re}z=\\dfrac13$, then $z^2+\\dfrac1{z^2}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{4}{9}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{14}{9}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{4}{9}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{14}{9}$"
            }
          ],
          "correct": "D",
          "explanation": "[Complex Numbers] For $|z|=1$, $\\bar z=1/z$, so $z+\\frac1z=z+\\bar z=2\\operatorname{Re}z=\\frac23$. Squaring: $z^2+\\frac1{z^2}=(z+\\frac1z)^2-2=\\frac49-2=-\\frac{14}{9}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-12",
          "section": "Mathematics",
          "text": "If $z$ lies on the circle $|z-3-4i|=2$, the maximum value of $|z-1-i|$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt{13}-2$"
            },
            {
              "id": "B",
              "text": "$2+\\sqrt{13}$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$2+\\sqrt5$"
            }
          ],
          "correct": "B",
          "explanation": "[Complex Numbers] The distance between the centres $3+4i$ and $1+i$ is $\\sqrt{(2)^2+(3)^2}=\\sqrt{13}$. By the triangle inequality, $|z-1-i|\\le |z-(3+4i)|+|(3+4i)-(1+i)|=2+\\sqrt{13}$, attained at the farthest point of the circle.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-13",
          "section": "Mathematics",
          "text": "Match the following.\nList I: A) $\\dfrac{(1+i)^4}{(1-i)^2}$ &nbsp; B) $i^{39}+i^{40}+i^{41}$ &nbsp; C) $|(2+3i)^2|$ &nbsp; D) $\\dfrac{(1-i)^2}{(1+i)^2}$\nList II: I) $-1$ &nbsp; II) $-2i$ &nbsp; III) $1$ &nbsp; IV) $13$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-IV, D-II"
            },
            {
              "id": "C",
              "text": "A-II, B-IV, C-I, D-III"
            },
            {
              "id": "D",
              "text": "A-II, B-III, C-IV, D-I"
            }
          ],
          "correct": "D",
          "explanation": "[Complex Numbers] A: $(1+i)^4=(2i)^2=-4$ and $(1-i)^2=-2i$, ratio $=\\frac{-4}{-2i}=\\frac2i=-2i$. B: $i^{39}=-i,\\ i^{40}=1,\\ i^{41}=i$, sum $1$. C: $|2+3i|^2=13$. D: $\\frac{-2i}{2i}=-1$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-14",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $|z_1z_2|=|z_1||z_2|$\nII) For principal arguments, $\\arg(z_1z_2)=\\arg z_1+\\arg z_2$ always\nIII) $|z+w|\\le|z|+|w|$\nIV) If $|z|=1$ then $z^{-1}=\\bar z$",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "I, II and IV only"
            },
            {
              "id": "D",
              "text": "I, III and IV only"
            }
          ],
          "correct": "D",
          "explanation": "[Complex Numbers] Modulus is multiplicative (I), the triangle inequality holds (III), and $z\\bar z=|z|^2=1$ gives IV. II is false for principal arguments: the sum may need correction by $\\pm2\\pi$ to bring it into $(-\\pi,\\pi]$.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-15",
          "section": "Mathematics",
          "text": "If $\\omega\\ne1$ is a cube root of unity ($1+\\omega+\\omega^2=0$), then $(1-\\omega+\\omega^2)(1+\\omega-\\omega^2)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$4\\omega$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$-4$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "B",
          "explanation": "[Complex Numbers] Since $1+\\omega^2=-\\omega$, the first factor is $-\\omega-\\omega=-2\\omega$. Since $1+\\omega=-\\omega^2$, the second factor is $-\\omega^2-\\omega^2=-2\\omega^2$. Their product is $4\\omega^3=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-16",
          "section": "Mathematics",
          "text": "Let $u=\\cos\\dfrac{\\pi}{9}+i\\sin\\dfrac{\\pi}{9}$. Then $u^9+\\bar u^{\\,9}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$-2$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "C",
          "explanation": "[De Moivre's Theorem] $u^9=\\cos\\pi+i\\sin\\pi=-1$ and $\\bar u=\\cos\\frac\\pi9-i\\sin\\frac\\pi9$, so $\\bar u^{\\,9}=-1$ as well. The sum is $-2$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w11-math-17",
          "section": "Mathematics",
          "text": "The principal value of $\\left(\\dfrac{\\sqrt3+i}{2}\\right)^{2/3}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\cos20^\\circ+i\\sin20^\\circ$"
            },
            {
              "id": "B",
              "text": "$\\cos10^\\circ+i\\sin10^\\circ$"
            },
            {
              "id": "C",
              "text": "$\\cos120^\\circ+i\\sin120^\\circ$"
            },
            {
              "id": "D",
              "text": "$\\cos40^\\circ+i\\sin40^\\circ$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] $\\frac{\\sqrt3+i}{2}=\\cos30^\\circ+i\\sin30^\\circ$. Raising to the power $2/3$ (principal branch) multiplies the argument by $2/3$: $\\cos20^\\circ+i\\sin20^\\circ$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-18",
          "section": "Mathematics",
          "text": "The sum of the squares of all the seven seventh roots of unity is",
          "options": [
            {
              "id": "A",
              "text": "$7$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$-1$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "B",
          "explanation": "[De Moivre's Theorem] The seventh roots are the roots of $x^7-1=0$. Squaring permutes them (since $\\gcd(2,7)=1$), so the sum of squares equals the sum of roots, which is $-$(coefficient of $x^6$)$=0$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-math-19",
          "section": "Mathematics",
          "text": "If $\\tan\\theta=\\dfrac12$ ($\\theta$ acute), then $\\tan4\\theta$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac45$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{24}{7}$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac{24}{7}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{12}{5}$"
            }
          ],
          "correct": "C",
          "explanation": "[De Moivre's Theorem] First $\\tan2\\theta=\\frac{2(1/2)}{1-1/4}=\\frac43$. Then $\\tan4\\theta=\\frac{2\\tan2\\theta}{1-\\tan^22\\theta}=\\frac{8/3}{1-16/9}=\\frac{8/3}{-7/9}=-\\frac{24}{7}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-20",
          "section": "Mathematics",
          "text": "The product of all six sixth roots of unity is",
          "options": [
            {
              "id": "A",
              "text": "$-i$"
            },
            {
              "id": "B",
              "text": "$i$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$-1$"
            }
          ],
          "correct": "D",
          "explanation": "[De Moivre's Theorem] The roots are $e^{2k\\pi i/6}$ for $k=0,\\dots,5$. Their product is $e^{i(\\pi/3)(0+1+2+3+4+5)}=e^{5\\pi i}=-1$ (equivalently $(-1)^{n+1}$ for $n=6$).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-21",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $(\\cos\\theta+i\\sin\\theta)^{1/2}=\\cos\\dfrac\\theta2+i\\sin\\dfrac\\theta2$ for every real $\\theta$\nII) The $n$-th roots of unity have arguments $\\dfrac{2k\\pi}{n}$, $k=0,\\dots,n-1$\nIII) $\\cos n\\theta=\\operatorname{Re}(\\cos\\theta+i\\sin\\theta)^n$\nIV) $i^n$ is periodic with period $4$ in $n$",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "II, III and IV only"
            },
            {
              "id": "D",
              "text": "I, III and IV only"
            }
          ],
          "correct": "C",
          "explanation": "[De Moivre's Theorem] II, III, IV are standard. I fails in general: the square root has two opposite values, and $\\cos\\frac\\theta2+i\\sin\\frac\\theta2$ gives only one branch (the correct one only for restricted $\\theta$).",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-22",
          "section": "Mathematics",
          "text": "A committee of $5$ is chosen from $6$ boys and $7$ girls. The committee must contain at least $2$ girls, and two particular boys, $B_1$ and $B_2$, must not both be chosen. The number of committees is",
          "options": [
            {
              "id": "A",
              "text": "$1057$"
            },
            {
              "id": "B",
              "text": "$1036$"
            },
            {
              "id": "C",
              "text": "$1176$"
            },
            {
              "id": "D",
              "text": "$966$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] At least $2$ girls: $(g,b)=(2,3)$: $\\binom72\\binom63=420$; $(3,2)$: $35\\times15=525$; $(4,1)$: $35\\times6=210$; $(5,0)$: $21$; total $1176$. Bad cases (both $B_1,B_2$ chosen): choose $3$ more from the remaining $4$ boys and $7$ girls with at least $2$ girls: $(2,1)$: $21\\times4=84$; $(3,0)$: $35$; bad $=119$. Allowed $=1176-119=1057$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-23",
          "section": "Mathematics",
          "text": "In how many distinct arrangements of the letters of EQUATION do all the vowels occur together?",
          "options": [
            {
              "id": "A",
              "text": "$1440$"
            },
            {
              "id": "B",
              "text": "$2880$"
            },
            {
              "id": "C",
              "text": "$40320$"
            },
            {
              "id": "D",
              "text": "$5760$"
            }
          ],
          "correct": "B",
          "explanation": "[Permutations and Combinations] EQUATION has vowels $E,U,A,I,O$ ($5$) and consonants $Q,T,N$ ($3$), all distinct. Treat the vowel block as a single unit with the $3$ consonants: the $4$ units can be arranged in $4!$ ways and the block internally in $5!$ ways. Total $=4!\\times5!=2880$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-24",
          "section": "Mathematics",
          "text": "$10$ people sit around a round table (rotations considered identical). In how many ways can two particular persons, $P$ and $Q$, be seated diametrically opposite to each other?",
          "options": [
            {
              "id": "A",
              "text": "$362880$"
            },
            {
              "id": "B",
              "text": "$40320$"
            },
            {
              "id": "C",
              "text": "$80640$"
            },
            {
              "id": "D",
              "text": "$20160$"
            }
          ],
          "correct": "B",
          "explanation": "[Permutations and Combinations] Fix $P$'s seat to remove rotational symmetry. $Q$ must occupy the unique opposite seat ($1$ choice). The remaining $8$ people can be arranged in $8!=40320$ ways.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-25",
          "section": "Mathematics",
          "text": "Using each of the digits $0,2,3,5,7$ at most once, the number of $4$-digit numbers greater than $7000$ and divisible by $5$ is",
          "options": [
            {
              "id": "A",
              "text": "$24$"
            },
            {
              "id": "B",
              "text": "$18$"
            },
            {
              "id": "C",
              "text": "$66$"
            },
            {
              "id": "D",
              "text": "$12$"
            }
          ],
          "correct": "D",
          "explanation": "[Permutations and Combinations] Divisible by $5$ means the unit digit is $0$ or $5$; exceeding $7000$ forces the thousands digit to be $7$. Unit digit $0$: the two middle digits are an ordered choice from the remaining digits $2,3,5$: $3\\times2=6$. Unit digit $5$: middle digits from $0,2,3$: $3\\times2=6$. Total $=12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-26",
          "section": "Mathematics",
          "text": "Match the following.\nList I: A) ${}^{12}C_4$ &nbsp; B) Distinct permutations of ABRACADABRA &nbsp; C) Circular arrangements of $9$ distinct persons &nbsp; D) ${}^9C_3$\nList II: I) $84$ &nbsp; II) $40320$ &nbsp; III) $495$ &nbsp; IV) $83160$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "B",
              "text": "A-IV, B-II, C-I, D-III"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "D",
              "text": "A-I, B-IV, C-II, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations and Combinations] ${}^{12}C_4=495$; ABRACADABRA has $11$ letters ($A\\times5,B\\times2,R\\times2,C,D$): $\\frac{11!}{5!\\,2!\\,2!}=83160$; circular $=(9-1)!=40320$; ${}^9C_3=84$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-27",
          "section": "Mathematics",
          "text": "If $\\dfrac{{}^{n-1}C_2}{{}^nC_3}=\\dfrac14$, then $n$ equals",
          "options": [
            {
              "id": "A",
              "text": "$10$"
            },
            {
              "id": "B",
              "text": "$12$"
            },
            {
              "id": "C",
              "text": "$8$"
            },
            {
              "id": "D",
              "text": "$16$"
            }
          ],
          "correct": "B",
          "explanation": "[Permutations and Combinations] ${}^{n-1}C_2=\\frac{(n-1)(n-2)}2$ and ${}^nC_3=\\frac{n(n-1)(n-2)}6$, whose ratio is $\\frac3n$. Setting $\\frac3n=\\frac14$ gives $n=12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-28",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $n$ distinct objects around a circle can be arranged in $(n-1)!$ ways\nII) $n$ distinct beads on a necklace (flipping over identified, $n\\ge3$) can be arranged in $\\dfrac{(n-1)!}{2}$ ways\nIII) ${}^nC_r=\\dfrac{n!}{r!(n-r)!}$\nIV) In combinations, the order of selection matters",
          "options": [
            {
              "id": "A",
              "text": "II, III and IV only"
            },
            {
              "id": "B",
              "text": "I, II and III only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "B",
          "explanation": "[Permutations and Combinations] I and II are the standard circle/necklace counts ($n\\ge3$ for the necklace). III is the combination formula. IV is false: combinations disregard order (permutations take order into account).",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-29",
          "section": "Mathematics",
          "text": "The decomposition of $\\dfrac{x^2+3x+7}{(x-1)(x+2)}$ is",
          "options": [
            {
              "id": "A",
              "text": "$x+\\dfrac{11}{3(x-1)}-\\dfrac{5}{3(x+2)}$"
            },
            {
              "id": "B",
              "text": "$1+\\dfrac{11}{3(x-1)}-\\dfrac{5}{3(x+2)}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{11}{3(x-1)}-\\dfrac{5}{3(x+2)}$"
            },
            {
              "id": "D",
              "text": "$1+\\dfrac{5}{3(x-1)}-\\dfrac{11}{3(x+2)}$"
            }
          ],
          "correct": "B",
          "explanation": "[Partial Fractions] The fraction is improper (degrees equal), so divide first: $x^2+3x+7=(x^2+x-2)+(2x+9)$. Then $\\frac{2x+9}{(x-1)(x+2)}=\\frac{A}{x-1}+\\frac{B}{x+2}$ with $A+B=2,\\ 2A-B=9$, giving $A=\\frac{11}3,\\ B=-\\frac53$. Add the quotient $1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-30",
          "section": "Mathematics",
          "text": "If $\\dfrac{x+1}{(x-1)^2(x+2)}=\\dfrac{A}{x-1}+\\dfrac{B}{(x-1)^2}+\\dfrac{C}{x+2}$, then $A,B,C$ are",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac19,\\ \\dfrac23,\\ -\\dfrac19$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac19,\\ \\dfrac23,\\ \\dfrac19$"
            },
            {
              "id": "C",
              "text": "$\\dfrac23,\\ \\dfrac19,\\ -\\dfrac19$"
            },
            {
              "id": "D",
              "text": "$\\dfrac19,\\ -\\dfrac23,\\ -\\dfrac19$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] Cover-up: $x=1$ gives $2=3B$, so $B=\\frac23$; $x=-2$ gives $-1=9C$, so $C=-\\frac19$. Comparing $x^2$ coefficients in $(Ax+B)(x+2)+C(x-1)^2=x+1$ gives $A+C=0$, so $A=\\frac19$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-31",
          "section": "Mathematics",
          "text": "The decomposition of $\\dfrac{2x+5}{(x^2+4)(x-2)}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{-\\frac98x-\\frac14}{x^2+4}+\\dfrac{1}{8(x-2)}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{-\\frac98x-\\frac14}{x^2+4}+\\dfrac{9}{8(x-2)}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{-\\frac98x+\\frac14}{x^2+4}-\\dfrac{9}{8(x-2)}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\frac98x-\\frac14}{x^2+4}+\\dfrac{9}{8(x-2)}$"
            }
          ],
          "correct": "B",
          "explanation": "[Partial Fractions] Write $\\frac{Ax+B}{x^2+4}+\\frac{C}{x-2}$. At $x=2$: $9=8C$, so $C=\\frac98$. Comparing the $x^2$ coefficient gives $A+C=0$, so $A=-\\frac98$; comparing constants, $-2B+4C=5$ gives $B=-\\frac14$ (the $x$-coefficient check: $-2A+B=2$).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-32",
          "section": "Mathematics",
          "text": "If $\\dfrac{x^2-4x+13}{(x+1)(x-2)^2}=\\dfrac{A}{x+1}+\\dfrac{B}{x-2}+\\dfrac{C}{(x-2)^2}$, then $A+B+C$ equals",
          "options": [
            {
              "id": "A",
              "text": "$6$"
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
              "text": "$-4$"
            }
          ],
          "correct": "C",
          "explanation": "[Partial Fractions] Cover-up at $x=-1$: numerator $=1+4+13=18$, $(x-2)^2=9$, so $A=2$. At $x=2$: numerator $=4-8+13=9$, $(x+1)=3$, so $C=3$. Comparing $x^2$ coefficients in $A(x-2)^2+B(x+1)(x-2)+C(x+1)$ gives $A+B=1$, so $B=-1$. Hence $A+B+C=2-1+3=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-33",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) An improper fraction must be divided before partial fractions are applied\nII) A repeated irreducible quadratic factor $(x^2+1)^2$ needs two terms $\\dfrac{Ax+B}{x^2+1}+\\dfrac{Cx+D}{(x^2+1)^2}$\nIII) For a proper fraction, the total number of arbitrary constants equals the degree of the denominator\nIV) Over an irreducible quadratic factor, the partial-fraction numerator is always a constant",
          "options": [
            {
              "id": "A",
              "text": "I, II and IV only"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "I, II and III only"
            }
          ],
          "correct": "D",
          "explanation": "[Partial Fractions] I and II are standard rules; III holds because each linear factor contributes $1$ constant and each irreducible quadratic contributes $2$ ($Ax+B$). IV is false: the numerator over an irreducible quadratic is linear, $Ax+B$, not merely constant.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-34",
          "section": "Mathematics",
          "text": "If $\\theta$ is acute and $\\sin\\theta-\\cos\\theta=\\dfrac13$, then $\\sin2\\theta$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac19$"
            },
            {
              "id": "B",
              "text": "$\\dfrac19$"
            },
            {
              "id": "C",
              "text": "$\\dfrac89$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac89$"
            }
          ],
          "correct": "C",
          "explanation": "[Trigonometry] Squaring: $\\sin^2\\theta-2\\sin\\theta\\cos\\theta+\\cos^2\\theta=\\frac19$, i.e. $1-\\sin2\\theta=\\frac19$, so $\\sin2\\theta=\\frac89$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-35",
          "section": "Mathematics",
          "text": "If $\\tan\\theta=\\dfrac23$ ($\\theta$ acute), then $\\tan4\\theta$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{12}{5}$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac{24}{25}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{120}{119}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{120}{119}$"
            }
          ],
          "correct": "D",
          "explanation": "[Trigonometry] $\\tan2\\theta=\\frac{2(2/3)}{1-4/9}=\\frac{4/3}{5/9}=\\frac{12}5$. Then $\\tan4\\theta=\\frac{2(12/5)}{1-144/25}=\\frac{24/5}{-119/25}=-\\frac{120}{119}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-36",
          "section": "Mathematics",
          "text": "The product $\\sin10^\\circ\\sin50^\\circ\\sin70^\\circ$ equals",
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
              "text": "$\\dfrac{1}{2\\sqrt3}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\sqrt3}{8}$"
            }
          ],
          "correct": "B",
          "explanation": "[Trigonometry] Write $\\sin50^\\circ=\\cos40^\\circ$ and $\\sin70^\\circ=\\cos20^\\circ$. Multiplying numerator and denominator by $\\cos10^\\circ$ and repeatedly using $2\\sin A\\cos A=\\sin2A$: the product $=\\frac{\\sin10^\\circ\\cos10^\\circ\\cos20^\\circ\\cos40^\\circ}{\\cos10^\\circ}=\\frac{\\frac18\\sin80^\\circ}{\\cos10^\\circ}=\\frac18$, since $\\sin80^\\circ=\\cos10^\\circ$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-37",
          "section": "Mathematics",
          "text": "$\\dfrac{\\sin5\\theta+\\sin3\\theta}{\\cos5\\theta+\\cos3\\theta}$ simplifies to",
          "options": [
            {
              "id": "A",
              "text": "$\\tan\\theta$"
            },
            {
              "id": "B",
              "text": "$\\cot4\\theta$"
            },
            {
              "id": "C",
              "text": "$\\tan4\\theta$"
            },
            {
              "id": "D",
              "text": "$\\sin4\\theta$"
            }
          ],
          "correct": "C",
          "explanation": "[Trigonometry] Numerator $=2\\sin4\\theta\\cos\\theta$ and denominator $=2\\cos4\\theta\\cos\\theta$ by the sum-to-product formulae; cancelling $2\\cos\\theta$ gives $\\tan4\\theta$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-38",
          "section": "Mathematics",
          "text": "If $A$ is in quadrant II with $\\sin A=\\dfrac5{13}$ and $B$ is in quadrant IV with $\\cos B=\\dfrac35$, then $\\tan(A+B)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{16}{63}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{33}{56}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{63}{16}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{63}{16}$"
            }
          ],
          "correct": "D",
          "explanation": "[Trigonometry] In QII, $\\cos A=-\\frac{12}{13}$; in QIV, $\\sin B=-\\frac45$. Hence $\\sin(A+B)=\\frac5{13}\\cdot\\frac35+\\left(-\\frac{12}{13}\\right)\\left(-\\frac45\\right)=\\frac{15+48}{65}=\\frac{63}{65}$ and $\\cos(A+B)=\\left(-\\frac{12}{13}\\right)\\frac35-\\frac5{13}\\left(-\\frac45\\right)=\\frac{-36+20}{65}=-\\frac{16}{65}$. Therefore $\\tan(A+B)=-\\frac{63}{16}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-39",
          "section": "Mathematics",
          "text": "Match the following.\nList I: A) $\\sin75^\\circ-\\sin15^\\circ$ &nbsp; B) $\\cos75^\\circ-\\cos15^\\circ$ &nbsp; C) $\\sin75^\\circ+\\sin15^\\circ$ &nbsp; D) $\\tan75^\\circ+\\tan15^\\circ$\nList II: I) $\\dfrac{\\sqrt6}{2}$ &nbsp; II) $4$ &nbsp; III) $\\dfrac{\\sqrt2}{2}$ &nbsp; IV) $-\\dfrac{\\sqrt2}{2}$",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-III, C-I, D-II"
            },
            {
              "id": "B",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-I, B-IV, C-III, D-II"
            }
          ],
          "correct": "C",
          "explanation": "[Trigonometry] Sum-to-product: $\\sin75^\\circ-\\sin15^\\circ=2\\cos45^\\circ\\sin30^\\circ=\\frac{\\sqrt2}2$; $\\cos75^\\circ-\\cos15^\\circ=-2\\sin45^\\circ\\sin30^\\circ=-\\frac{\\sqrt2}2$; $\\sin75^\\circ+\\sin15^\\circ=2\\sin45^\\circ\\cos30^\\circ=\\frac{\\sqrt6}2$; $\\tan75^\\circ+\\tan15^\\circ=(2+\\sqrt3)+(2-\\sqrt3)=4$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-40",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $\\sin(A+B)\\sin(A-B)=\\sin^2A-\\sin^2B$\nII) $\\cos(A+B)\\cos(A-B)=\\cos^2A-\\sin^2B$\nIII) $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$\nIV) $\\sin(A-B)=\\sin A\\cos B+\\cos A\\sin B$",
          "options": [
            {
              "id": "A",
              "text": "II, III and IV only"
            },
            {
              "id": "B",
              "text": "I, II and IV only"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "I, II, III and IV"
            }
          ],
          "correct": "C",
          "explanation": "[Trigonometry] I follows by expanding with the compound-angle formulae (or product-to-sum); II is the companion identity; III is the triple-angle formula. IV has the wrong sign: $\\sin(A-B)=\\sin A\\cos B-\\cos A\\sin B$.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-41",
          "section": "Mathematics",
          "text": "$\\cos36^\\circ-\\sin18^\\circ$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac12$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\sqrt5+1}{4}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt5-1}{4}$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] The standard exact values are $\\cos36^\\circ=\\frac{\\sqrt5+1}{4}$ and $\\sin18^\\circ=\\frac{\\sqrt5-1}{4}$. Their difference is $\\frac{(\\sqrt5+1)-(\\sqrt5-1)}{4}=\\frac24=\\frac12$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-42",
          "section": "Mathematics",
          "text": "If $|\\bar a|=3$, $|\\bar b|=5$ and $|\\bar a+\\bar b|=7$, then $|\\bar a-\\bar b|$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt{61}$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$\\sqrt{19}$"
            },
            {
              "id": "D",
              "text": "$9$"
            }
          ],
          "correct": "C",
          "explanation": "[Vector Algebra] Parallelogram law: $|\\bar a+\\bar b|^2+|\\bar a-\\bar b|^2=2(|\\bar a|^2+|\\bar b|^2)=2(9+25)=68$. Hence $|\\bar a-\\bar b|^2=68-49=19$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-43",
          "section": "Mathematics",
          "text": "If $\\bar a=2\\bar i+\\bar j-2\\bar k$ and $\\bar b=\\bar i-2\\bar j+2\\bar k$, the unit vector along $\\bar a+\\bar b$ is",
          "options": [
            {
              "id": "A",
              "text": "$3\\bar i-\\bar j$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{3\\bar i-\\bar j}{\\sqrt{10}}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{3\\bar i-\\bar j}{10}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\bar i-2\\bar j+2\\bar k}{3}$"
            }
          ],
          "correct": "B",
          "explanation": "[Vector Algebra] $\\bar a+\\bar b=3\\bar i-\\bar j$, of modulus $\\sqrt{9+1}=\\sqrt{10}$. Dividing gives the unit vector $\\frac{3\\bar i-\\bar j}{\\sqrt{10}}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-44",
          "section": "Mathematics",
          "text": "If $\\bar a=p\\bar i+3\\bar j+2\\bar k$ and $\\bar b=4\\bar i+6\\bar j+q\\bar k$ are collinear, then $p+q$ equals",
          "options": [
            {
              "id": "A",
              "text": "$8$"
            },
            {
              "id": "B",
              "text": "$6$"
            },
            {
              "id": "C",
              "text": "$10$"
            },
            {
              "id": "D",
              "text": "$4$"
            }
          ],
          "correct": "B",
          "explanation": "[Vector Algebra] Collinearity means $\\bar b=\\lambda\\bar a$. Comparing $\\bar j$ components: $6=3\\lambda$, so $\\lambda=2$. Then $4=2p$ gives $p=2$, and $q=2\\lambda=4$. Hence $p+q=6$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-45",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) A non-zero vector has a unique unit vector in its direction\nII) $|\\bar a+\\bar b|\\le|\\bar a|+|\\bar b|$\nIII) $\\bar a+\\bar b+\\bar c=\\bar0$ is possible with all of $\\bar a,\\bar b,\\bar c$ non-zero\nIV) If $\\bar a+\\bar b=\\bar0$ then $\\bar a=\\bar b=\\bar0$",
          "options": [
            {
              "id": "A",
              "text": "I, II, III and IV"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "C",
          "explanation": "[Vector Algebra] I is $\\bar a/|\\bar a|$; II is the triangle inequality; III holds for three vectors forming a closed triangle (e.g. at $120^\\circ$). IV is false: $\\bar a+\\bar b=\\bar0$ means $\\bar b=-\\bar a$, not that both vanish.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-46",
          "section": "Mathematics",
          "text": "If $\\bar a=\\bar i+2\\bar j+2\\bar k$ and $\\bar b=2\\bar i-\\bar j+2\\bar k$, then $\\bar a\\times\\bar b$ equals",
          "options": [
            {
              "id": "A",
              "text": "$6\\bar i+2\\bar j-5\\bar k$"
            },
            {
              "id": "B",
              "text": "$6\\bar i+2\\bar j+5\\bar k$"
            },
            {
              "id": "C",
              "text": "$6\\bar i-2\\bar j-5\\bar k$"
            },
            {
              "id": "D",
              "text": "$-6\\bar i+2\\bar j+5\\bar k$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] $\\bar a\\times\\bar b=\\begin{vmatrix}\\bar i&\\bar j&\\bar k\\\\1&2&2\\\\2&-1&2\\end{vmatrix}=\\bar i(4+2)-\\bar j(2-4)+\\bar k(-1-4)=6\\bar i+2\\bar j-5\\bar k$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-47",
          "section": "Mathematics",
          "text": "The area of the triangle with vertices $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{3}{2}$ sq. units"
            },
            {
              "id": "B",
              "text": "$\\dfrac72$ sq. units"
            },
            {
              "id": "C",
              "text": "$\\dfrac{11}{2}$ sq. units"
            },
            {
              "id": "D",
              "text": "$7$ sq. units"
            }
          ],
          "correct": "B",
          "explanation": "[Vector Algebra] $\\overrightarrow{AB}=-\\bar i+2\\bar j$, $\\overrightarrow{AC}=-\\bar i+3\\bar k$; their cross product is $6\\bar i+3\\bar j+2\\bar k$ of modulus $7$. Area $=\\frac12|\\overrightarrow{AB}\\times\\overrightarrow{AC}|=\\frac72$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-48",
          "section": "Mathematics",
          "text": "If $\\bar a=\\bar i+\\bar j+\\bar k$, $\\bar b=2\\bar i-\\bar j+\\bar k$ and $\\bar c=\\bar i+2\\bar j+\\lambda\\bar k$ are coplanar, then $\\lambda$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac34$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac43$"
            },
            {
              "id": "D",
              "text": "$\\dfrac43$"
            }
          ],
          "correct": "D",
          "explanation": "[Vector Algebra] Coplanarity means $[\\bar a\\ \\bar b\\ \\bar c]=0$: $\\begin{vmatrix}1&1&1\\\\2&-1&1\\\\1&2&\\lambda\\end{vmatrix}=1(-\\lambda-2)-1(2\\lambda-1)+1(4+1)=4-3\\lambda=0$, so $\\lambda=\\frac43$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-49",
          "section": "Mathematics",
          "text": "The scalar projection of $\\bar a=2\\bar i+3\\bar j+6\\bar k$ on $\\bar b=\\bar i+2\\bar j-2\\bar k$ is",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac43$"
            },
            {
              "id": "B",
              "text": "$-4$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{20}{3}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac43$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] Scalar projection $=\\frac{\\bar a\\cdot\\bar b}{|\\bar b|}=\\frac{2+6-12}{3}=-\\frac43$ (negative, meaning the projection points opposite to $\\bar b$).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-50",
          "section": "Mathematics",
          "text": "Match the following for $\\bar a=\\bar i+2\\bar j+2\\bar k$, $\\bar b=2\\bar i-\\bar j+2\\bar k$, $\\bar c=\\bar j+\\bar k$ ($|\\bar a|=|\\bar b|=3$).\nList I: A) $\\bar a\\cdot\\bar b$ &nbsp; B) $|\\bar a\\times\\bar b|$ &nbsp; C) $\\cos\\theta$ between $\\bar a,\\bar b$ &nbsp; D) $[\\bar a\\ \\bar b\\ \\bar c]$\nList II: I) $\\dfrac49$ &nbsp; II) $-3$ &nbsp; III) $4$ &nbsp; IV) $\\sqrt{65}$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "B",
              "text": "A-IV, B-III, C-II, D-I"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-I, B-IV, C-III, D-II"
            }
          ],
          "correct": "C",
          "explanation": "[Vector Algebra] $\\bar a\\cdot\\bar b=2-2+4=4$; $|\\bar a\\times\\bar b|=\\sqrt{|\\bar a|^2|\\bar b|^2-(\\bar a\\cdot\\bar b)^2}=\\sqrt{81-16}=\\sqrt{65}$; $\\cos\\theta=\\frac4{3\\times3}=\\frac49$; $[\\bar a\\ \\bar b\\ \\bar c]=\\begin{vmatrix}1&2&2\\\\2&-1&2\\\\0&1&1\\end{vmatrix}=1(-1-2)-2(2-0)+2(2-0)=-3$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-51",
          "section": "Mathematics",
          "text": "The shortest distance between the skew lines $\\bar r=t(\\bar i+\\bar j)$ and $\\bar r=(\\bar i+\\bar j+\\bar k)+s(\\bar i-\\bar j)$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$ units"
            },
            {
              "id": "B",
              "text": "$\\sqrt2$ units"
            },
            {
              "id": "C",
              "text": "$1$ unit"
            },
            {
              "id": "D",
              "text": "$\\dfrac{1}{\\sqrt2}$ unit"
            }
          ],
          "correct": "C",
          "explanation": "[Vector Algebra] With $\\bar a_1=\\bar0$, $\\bar a_2=\\bar i+\\bar j+\\bar k$, $\\bar b_1=\\bar i+\\bar j$, $\\bar b_2=\\bar i-\\bar j$: $\\bar b_1\\times\\bar b_2=-2\\bar k$. Distance $=\\frac{|(\\bar a_2-\\bar a_1)\\cdot(\\bar b_1\\times\\bar b_2)|}{|\\bar b_1\\times\\bar b_2|}=\\frac{|{-2}|}{2}=1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-52",
          "section": "Mathematics",
          "text": "Two cards are drawn without replacement from a well-shuffled pack. Given that at least one card is an ace, the probability that both cards are aces is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{221}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2}{33}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{3}{99}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac1{33}$"
            }
          ],
          "correct": "D",
          "explanation": "[Probability] Both aces: $\\binom42=6$ pairs. At least one ace: $\\binom{52}2-\\binom{48}2=1326-1128=198$ pairs. Conditional probability $=6/198=1/33$ (the unconditioned probability $1/221$ is the common trap).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-53",
          "section": "Mathematics",
          "text": "Two dice are thrown. Given that the sum is prime, the probability that the sum equals $7$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac16$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{3}{5}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{5}{36}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac25$"
            }
          ],
          "correct": "D",
          "explanation": "[Probability] Prime sums and their counts: $2{:}1,\\ 3{:}2,\\ 5{:}4,\\ 7{:}6,\\ 11{:}2$; total $15$. Favourable (sum $7$) $=6$. Probability $=6/15=2/5$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-54",
          "section": "Mathematics",
          "text": "Urn I contains $3$ red and $2$ black balls; urn II contains $1$ red and $4$ black balls. An urn is chosen at random and two balls are drawn from it with replacement; both are red. The probability that urn I was chosen is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac12$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{18}{19}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac35$"
            },
            {
              "id": "D",
              "text": "$\\dfrac9{10}$"
            }
          ],
          "correct": "D",
          "explanation": "[Probability] By Bayes: numerator $\\frac12(\\frac35)^2=\\frac9{50}$; denominator $\\frac12(\\frac35)^2+\\frac12(\\frac15)^2=\\frac9{50}+\\frac1{50}=\\frac{10}{50}$. Ratio $=9/10$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-55",
          "section": "Mathematics",
          "text": "A fair coin is tossed $5$ times. The probability of getting at least $4$ heads is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac3{16}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{15}{32}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac5{16}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac1{16}$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P=\\frac{\\binom54+\\binom55}{2^5}=\\frac{5+1}{32}=\\frac3{16}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-56",
          "section": "Mathematics",
          "text": "Match the following.\nList I: A) Both aces, $2$ cards without replacement &nbsp; B) Sum $8$ with two dice &nbsp; C) Exactly $2$ heads in $3$ tosses &nbsp; D) At least one head in $2$ tosses\nList II: I) $\\dfrac34$ &nbsp; II) $\\dfrac{5}{36}$ &nbsp; III) $\\dfrac38$ &nbsp; IV) $\\dfrac1{221}$",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-III, C-II, D-I"
            },
            {
              "id": "B",
              "text": "A-II, B-IV, C-I, D-III"
            },
            {
              "id": "C",
              "text": "A-IV, B-II, C-III, D-I"
            },
            {
              "id": "D",
              "text": "A-I, B-II, C-III, D-IV"
            }
          ],
          "correct": "C",
          "explanation": "[Probability] A: $\\frac{\\binom42}{\\binom{52}2}=\\frac6{1326}=\\frac1{221}$. B: outcomes $(2,6),(3,5),(4,4),(5,3),(6,2)$: $5/36$. C: $\\binom32/2^3=3/8$. D: $1-(1/2)^2=3/4$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-57",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $P(A\\mid B)=P(A)$ (with $P(B)>0$) iff $A,B$ are independent\nII) $P(A\\cap B)=P(A\\mid B)P(B)$\nIII) Two mutually exclusive events with positive probabilities are independent\nIV) $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ for all events",
          "options": [
            {
              "id": "A",
              "text": "II, III and IV only"
            },
            {
              "id": "B",
              "text": "I, II and III only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "D",
          "explanation": "[Probability] I and II are the definition/multiplication theorem (I is actually the characterisation of independence). IV is the addition theorem. III is false: mutually exclusive with $P(A),P(B)>0$ gives $P(A\\cap B)=0\\ne P(A)P(B)$, the opposite of independence.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-58",
          "section": "Mathematics",
          "text": "$\\displaystyle\\lim_{x\\to0}\\frac{\\sin3x-\\sin x}{\\sin2x}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\dfrac32$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "C",
          "explanation": "[Limits and Continuity] Factor: $\\sin3x-\\sin x=2\\cos2x\\sin x$ and $\\sin2x=2\\sin x\\cos x$, so the ratio is $\\frac{\\cos2x}{\\cos x}\\to\\frac11=1$ as $x\\to0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-59",
          "section": "Mathematics",
          "text": "$\\displaystyle\\lim_{x\\to0}\\frac{e^x-e^{-x}-2x}{x^3}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\dfrac16$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "D",
          "explanation": "[Limits and Continuity] Series: $e^x-e^{-x}=2\\left(x+\\frac{x^3}{6}+\\cdots\\right)$, so the numerator is $\\frac{x^3}{3}+\\cdots$ and the limit is $\\frac13$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-60",
          "section": "Mathematics",
          "text": "$\\displaystyle\\lim_{x\\to\\infty}\\left(\\sqrt{4x^2+3x}-2x\\right)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac34$"
            },
            {
              "id": "B",
              "text": "$\\dfrac32$"
            },
            {
              "id": "C",
              "text": "$\\infty$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] Rationalise: $\\frac{3x}{\\sqrt{4x^2+3x}+2x}$; dividing numerator and denominator by $x$ gives $\\frac{3}{\\sqrt{4+3/x}+2}\\to\\frac34$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-61",
          "section": "Mathematics",
          "text": "Let $f(x)=\\dfrac{1-\\cos ax}{x\\sin x}$ for $x\\ne0$ and $f(0)=2$. If $f$ is continuous at $0$ and $a>0$, then $a$ equals",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$\\sqrt2$"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] $\\lim_{x\\to0}\\frac{1-\\cos ax}{x\\sin x}=\\lim\\frac{a^2x^2/2}{x\\cdot x}=\\frac{a^2}2$. Continuity requires $\\frac{a^2}2=2$, so $a=2$ (positive).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-62",
          "section": "Mathematics",
          "text": "$\\displaystyle\\lim_{x\\to0}\\frac{\\sin7x-\\sin2x}{\\sin4x-\\sin x}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac53$"
            },
            {
              "id": "B",
              "text": "$\\dfrac72$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{7}{4}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac53$"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] Divide numerator and denominator by $x$: the numerator becomes $\\frac{\\sin7x}{x}-\\frac{\\sin2x}{x}\\to7-2=5$ and the denominator $\\frac{\\sin4x}{x}-\\frac{\\sin x}{x}\\to4-1=3$, using $\\lim_{x\\to0}\\frac{\\sin mx}{x}=m$. Hence the limit is $\\frac53$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-63",
          "section": "Mathematics",
          "text": "For $-1<x<1$, $\\dfrac{d}{dx}\\left[\\tan^{-1}\\left(\\dfrac{1+x}{1-x}\\right)\\right]$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{-1}{1+x^2}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2}{1+x^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{1+x^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{1}{(1-x)^2}$"
            }
          ],
          "correct": "C",
          "explanation": "[Differentiation] Note $\\tan^{-1}\\frac{1+x}{1-x}=\\frac\\pi4+\\tan^{-1}x$ for $-1<x<1$ (addition formula), so the derivative is $\\frac1{1+x^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-64",
          "section": "Mathematics",
          "text": "If $y=(\\sin x)^{\\cos x}$, then $\\left.\\dfrac{dy}{dx}\\right|_{x=\\pi/2}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$1$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$\\dfrac\\pi2$"
            },
            {
              "id": "D",
              "text": "$-1$"
            }
          ],
          "correct": "B",
          "explanation": "[Differentiation] Logarithmic differentiation: $\\ln y=\\cos x\\ln\\sin x$, so $\\frac{y'}y=-\\sin x\\ln\\sin x+\\cos x\\cot x$. At $x=\\frac\\pi2$: $y=1$, $-\\sin x\\ln\\sin x=0$ (since $\\ln1=0$) and $\\cos x\\cot x=0$, hence $y'=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-65",
          "section": "Mathematics",
          "text": "If $y=\\tan^{-1}x+\\tanh^{-1}x$, then $\\left.\\dfrac{dy}{dx}\\right|_{x=1/\\sqrt3}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac94$"
            },
            {
              "id": "B",
              "text": "$\\dfrac32$"
            },
            {
              "id": "C",
              "text": "$\\dfrac34$"
            },
            {
              "id": "D",
              "text": "$\\dfrac54$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $y'=\\frac1{1+x^2}+\\frac1{1-x^2}$. At $x=\\frac1{\\sqrt3}$ ($x^2=\\frac13$): $\\frac1{4/3}+\\frac1{2/3}=\\frac34+\\frac32=\\frac94$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-66",
          "section": "Mathematics",
          "text": "If $y=(x^2+1)^{3/2}$, then $\\left.\\dfrac{dy}{dx}\\right|_{x=2}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$12\\sqrt5$"
            },
            {
              "id": "B",
              "text": "$6$"
            },
            {
              "id": "C",
              "text": "$3\\sqrt5$"
            },
            {
              "id": "D",
              "text": "$6\\sqrt5$"
            }
          ],
          "correct": "D",
          "explanation": "[Differentiation] $y'=\\frac32(x^2+1)^{1/2}(2x)=3x\\sqrt{x^2+1}$; at $x=2$: $6\\sqrt5$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-67",
          "section": "Mathematics",
          "text": "For $-1<x<1$, $\\dfrac{d}{dx}\\left[\\sin^{-1}\\left(\\dfrac{2x}{1+x^2}\\right)\\right]$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{\\sqrt{1-x^2}}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2}{1+x^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{1+x^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2}{\\sqrt{1+x^2}}$"
            }
          ],
          "correct": "B",
          "explanation": "[Differentiation] Put $x=\\tan\\theta$ ($-\\frac\\pi4<\\theta<\\frac\\pi4$): $\\sin^{-1}\\frac{2\\tan\\theta}{1+\\tan^2\\theta}=\\sin^{-1}(\\sin2\\theta)=2\\theta=2\\tan^{-1}x$, whose derivative is $\\frac2{1+x^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-68",
          "section": "Mathematics",
          "text": "Match the following.\nList I: A) $\\tan^{-1}\\frac{1+x}{1-x}$ &nbsp; B) $\\sin^{-1}\\frac{2x}{1+x^2}$ &nbsp; C) $\\log(\\sec x+\\tan x)$ &nbsp; D) $\\sinh^{-1}3x$\nList II: I) $\\sec x$ &nbsp; II) $\\dfrac{3}{\\sqrt{9x^2+1}}$ &nbsp; III) $\\dfrac1{1+x^2}$ &nbsp; IV) $\\dfrac2{1+x^2}$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "B",
              "text": "A-IV, B-III, C-II, D-I"
            },
            {
              "id": "C",
              "text": "A-I, B-IV, C-III, D-II"
            },
            {
              "id": "D",
              "text": "A-III, B-I, C-IV, D-II"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] A reduces to $\\frac\\pi4+\\tan^{-1}x$ (derivative $\\frac1{1+x^2}$); B reduces to $2\\tan^{-1}x$ ($\\frac2{1+x^2}$); C differentiates to $\\sec x$; D gives $\\frac3{\\sqrt{9x^2+1}}$ by the chain rule.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-math-69",
          "section": "Mathematics",
          "text": "The curve $x^2+xy+y^2=7$ at the point $(2,1)$ has slope $\\dfrac{dy}{dx}$ equal to",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac54$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac{5}{2}$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac54$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac45$"
            }
          ],
          "correct": "C",
          "explanation": "[Differentiation] Differentiating implicitly: $2x+y+x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0$. At $(2,1)$: $4+1+(2+2)\\frac{dy}{dx}=0$, so $\\frac{dy}{dx}=-\\frac54$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-70",
          "section": "Mathematics",
          "text": "For the parametric curve $x=t^2$, $y=t^3$, $\\left.\\dfrac{d^2y}{dx^2}\\right|_{t=2}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac32$"
            },
            {
              "id": "B",
              "text": "$\\dfrac34$"
            },
            {
              "id": "C",
              "text": "$\\dfrac38$"
            },
            {
              "id": "D",
              "text": "$3$"
            }
          ],
          "correct": "C",
          "explanation": "[Differentiation] $\\frac{dy}{dx}=\\frac{3t^2}{2t}=\\frac{3t}2$. Then $\\frac{d^2y}{dx^2}=\\frac{d/dt\\,(dy/dx)}{dx/dt}=\\frac{3/2}{2t}=\\frac3{4t}$; at $t=2$ this is $\\frac38$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-71",
          "section": "Mathematics",
          "text": "If $y=(\\tan x)^{\\cot x}$, then $\\left.\\dfrac{dy}{dx}\\right|_{x=\\pi/4}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $\\ln y=\\cot x\\ln\\tan x$, so $\\frac{y'}y=-\\csc^2x\\ln\\tan x+\\cot x\\cdot\\frac{\\sec^2x}{\\tan x}$. At $x=\\frac\\pi4$: $y=1^{1}=1$, $\\ln\\tan x=0$, and the second term is $1\\times\\frac21=2$. Hence $y'=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-72",
          "section": "Mathematics",
          "text": "If $y=e^{\\sin x}$, then $\\left.\\dfrac{d^2y}{dx^2}\\right|_{x=0}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "D",
          "explanation": "[Differentiation] $y'=\\cos x\\,e^{\\sin x}$; $y''=e^{\\sin x}(\\cos^2x-\\sin x)$. At $x=0$: $y''=1\\times(1-0)=1$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-73",
          "section": "Mathematics",
          "text": "If $y=\\dfrac1{x-1}$, then $\\left.\\dfrac{d^3y}{dx^3}\\right|_{x=3}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac38$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac38$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{3}{16}$"
            }
          ],
          "correct": "C",
          "explanation": "[Differentiation] $y'=-(x-1)^{-2}$, $y''=2(x-1)^{-3}$, $y'''=-6(x-1)^{-4}$. At $x=3$ ($x-1=2$): $-6/16=-3/8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-74",
          "section": "Mathematics",
          "text": "Which of the following statements are correct?\nI) $\\dfrac{d}{dx}[f^{-1}(x)]=\\dfrac{1}{f'(f^{-1}(x))}$ (under standard hypotheses)\nII) $\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)\\Big/\\dfrac{dx}{dt}$ for parametric curves\nIII) Logarithmic differentiation is valid for $y=f(x)^{g(x)}$ with $f(x)>0$\nIV) For parametric curves, $\\dfrac{d^2y}{dx^2}=\\dfrac{d^2y/dt^2}{d^2x/dt^2}$",
          "options": [
            {
              "id": "A",
              "text": "I, II and IV only"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "I, II, III and IV"
            }
          ],
          "correct": "C",
          "explanation": "[Differentiation] I is the inverse-function rule applied via the chain rule; II is the correct parametric second-derivative formula (differentiate $dy/dx$ with respect to $t$, then divide by $dx/dt$); III is the condition for taking $\\ln y$. IV is false — that quotient is not the second derivative in general.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-math-75",
          "section": "Mathematics",
          "text": "Equal squares of side $x$ cm are cut from the corners of a $24\\text{ cm}\\times24\\text{ cm}$ sheet and the flaps are folded to make an open box. The maximum volume of the box is",
          "options": [
            {
              "id": "A",
              "text": "$1024\\text{ cm}^3$"
            },
            {
              "id": "B",
              "text": "$512\\text{ cm}^3$"
            },
            {
              "id": "C",
              "text": "$1250\\text{ cm}^3$"
            },
            {
              "id": "D",
              "text": "$768\\text{ cm}^3$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $V=x(24-2x)^2$. Then $V'=(24-2x)^2-4x(24-2x)=(24-2x)(24-6x)=0$, giving $x=4$ cm (the other root $x=12$ gives zero volume). Maximum volume $V=4(24-8)^2=4\\times16^2=1024\\text{ cm}^3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-76",
          "section": "Mathematics",
          "text": "A ladder of length $5\\text{ m}$ leans against a wall. Its foot slides away from the wall at $3\\text{ m/s}$. When the foot is $3\\text{ m}$ from the wall, the top of the ladder slides down at the rate of",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac94\\text{ m/s}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{16}{9}\\text{ m/s}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{12}{5}\\text{ m/s}$"
            },
            {
              "id": "D",
              "text": "$3\\text{ m/s}$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] With $x$ = foot distance, $y$ = height: $x^2+y^2=25$, so $x\\dot x+y\\dot y=0$. At $x=3$, $y=4$, $\\dot x=3$: $\\dot y=-\\frac{x\\dot x}{y}=-\\frac94\\text{ m/s}$ (the minus sign denotes downward motion; magnitude $9/4$).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-math-77",
          "section": "Mathematics",
          "text": "The equation of the normal to $y=x^3$ at $(1,1)$ is",
          "options": [
            {
              "id": "A",
              "text": "$x+3y=4$"
            },
            {
              "id": "B",
              "text": "$x+3y=6$"
            },
            {
              "id": "C",
              "text": "$3x+y=4$"
            },
            {
              "id": "D",
              "text": "$3x-y=2$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] Tangent slope $=3x^2|_{x=1}=3$, so the normal slope is $-1/3$. Normal: $y-1=-\\frac13(x-1)$, i.e. $x+3y=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-78",
          "section": "Mathematics",
          "text": "Lagrange's mean value theorem for $f(x)=x^3$ on $[-1,1]$ holds with $c=$",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\pm\\dfrac1{\\sqrt3}$"
            },
            {
              "id": "C",
              "text": "$\\pm1$ (endpoints)"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$ only"
            }
          ],
          "correct": "B",
          "explanation": "[Applications of Derivatives] Secant slope $=\\frac{f(1)-f(-1)}{1-(-1)}=\\frac{2}{2}=1$. $f'(c)=3c^2=1$ gives $c=\\pm1/\\sqrt3$, both inside $(-1,1)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-79",
          "section": "Mathematics",
          "text": "For $f(x)=x^4-4x^3+4x^2$, the local maximum value is",
          "options": [
            {
              "id": "A",
              "text": "$1$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$-4$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $f'(x)=4x^3-12x^2+8x=4x(x-1)(x-2)$; critical points $0,1,2$. $f''(x)=12x^2-24x+8$, $f''(1)=-4<0$, so $x=1$ is a local maximum with $f(1)=1-4+4=1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-math-80",
          "section": "Mathematics",
          "text": "Match the following for $f(x)=x^2-6x+5$.\nList I: A) Point of local minimum &nbsp; B) Local minimum value &nbsp; C) Tangent slope at $x=5$ &nbsp; D) Normal slope at $x=5$\nList II: I) $-\\dfrac14$ &nbsp; II) $-4$ &nbsp; III) $x=3$ &nbsp; IV) $4$",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-II, C-III, D-I"
            },
            {
              "id": "B",
              "text": "A-III, B-II, C-IV, D-I"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "D",
              "text": "A-II, B-III, C-I, D-IV"
            }
          ],
          "correct": "B",
          "explanation": "[Applications of Derivatives] $f'(x)=2x-6=0$ at $x=3$ (minimum, since $f''=2>0$), value $f(3)=-4$. At $x=5$: tangent slope $f'(5)=4$, normal slope $-1/4$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-phy-81",
          "section": "Physics",
          "text": "The side of a cube is measured as $2.00\\pm0.02\\text{ cm}$ and its mass as $16.0\\pm0.16\\text{ g}$. The maximum percentage error in the density ($m/a^3$) is",
          "options": [
            {
              "id": "A",
              "text": "$6\\%$"
            },
            {
              "id": "B",
              "text": "$4\\%$"
            },
            {
              "id": "C",
              "text": "$2\\%$"
            },
            {
              "id": "D",
              "text": "$3\\%$"
            }
          ],
          "correct": "B",
          "explanation": "[Units and Measurements] Side error $=0.02/2.00=1\\%$, cubed gives $3\\%$ in volume. Mass error $=0.16/16.0=1\\%$. For a quotient, percentage errors add: density error $=1\\%+3\\%=4\\%$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-82",
          "section": "Physics",
          "text": "Assuming the period $T$ of a simple pendulum depends only on length $l$, acceleration due to gravity $g$ and bob mass $m$ ($T\\propto l^ag^bm^c$), dimensional analysis gives",
          "options": [
            {
              "id": "A",
              "text": "$T\\propto m\\sqrt{l/g}$"
            },
            {
              "id": "B",
              "text": "$T\\propto\\sqrt{lg}$"
            },
            {
              "id": "C",
              "text": "$T\\propto l^2/g$"
            },
            {
              "id": "D",
              "text": "$T\\propto\\sqrt{l/g}$, independent of $m$"
            }
          ],
          "correct": "D",
          "explanation": "[Units and Measurements] $[T]=[L]^a[LT^{-2}]^b[M]^c$ gives $a+b=0$, $-2b=1$, $c=0$, so $b=-1/2$, $a=1/2$, $c=0$: $T\\propto\\sqrt{l/g}$, with no dependence on mass.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-83",
          "section": "Physics",
          "text": "A vernier caliper has $10$ vernier divisions equal to $9\\text{ mm}$ (least count $0.1\\text{ mm}$). The main-scale reading is $2.3\\text{ cm}$ and the $6^{\\text{th}}$ vernier division coincides with a main-scale division. The measurement is",
          "options": [
            {
              "id": "A",
              "text": "$2.30\\text{ cm}$"
            },
            {
              "id": "B",
              "text": "$2.06\\text{ cm}$"
            },
            {
              "id": "C",
              "text": "$2.42\\text{ cm}$"
            },
            {
              "id": "D",
              "text": "$2.36\\text{ cm}$"
            }
          ],
          "correct": "D",
          "explanation": "[Units and Measurements] Vernier contribution $=6\\times0.1\\text{ mm}=0.6\\text{ mm}=0.06\\text{ cm}$. Total $=2.3+0.06=2.36\\text{ cm}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-84",
          "section": "Physics",
          "text": "Match the following.\nList I: A) Force &nbsp; B) Impulse &nbsp; C) Pressure &nbsp; D) Power\nList II: I) $[ML^2T^{-3}]$ &nbsp; II) $[ML^{-1}T^{-2}]$ &nbsp; III) $[MLT^{-1}]$ &nbsp; IV) $[MLT^{-2}]$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-III, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-IV, B-II, C-III, D-I"
            },
            {
              "id": "C",
              "text": "A-IV, B-III, C-II, D-I"
            },
            {
              "id": "D",
              "text": "A-III, B-IV, C-II, D-I"
            }
          ],
          "correct": "C",
          "explanation": "[Units and Measurements] Force $=[MLT^{-2}]$; impulse $=F\\Delta t=[MLT^{-1}]$; pressure $=$ force/area $=[ML^{-1}T^{-2}]$; power $=$ energy/time $=[ML^2T^{-3}]$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-phy-85",
          "section": "Physics",
          "text": "Which of the following statements are correct?\nI) In a product/quotient, the maximum percentage error equals the sum of the percentage errors of the factors\nII) The trailing zeros in $0.004500$ are significant (4 significant figures)\nIII) The radian is dimensionless, being a ratio of lengths\nIV) The leading zeros in $0.004500$ are significant",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "I, II and IV only"
            },
            {
              "id": "C",
              "text": "II, III and IV only"
            },
            {
              "id": "D",
              "text": "I, II, III and IV"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] I is the standard error-propagation rule; II: significant digits are $4,5,0,0$; III: angle $=$ arc/radius. IV is false: leading zeros only fix the decimal position and are not significant.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-phy-86",
          "section": "Physics",
          "text": "Particle $A$ starts from rest with acceleration $2\\text{ m/s}^2$. Particle $B$ starts $60\\text{ m}$ ahead of $A$ moving in the same direction at constant $4\\text{ m/s}$. $A$ catches up with $B$ after",
          "options": [
            {
              "id": "A",
              "text": "$10\\text{ s}$"
            },
            {
              "id": "B",
              "text": "$20\\text{ s}$"
            },
            {
              "id": "C",
              "text": "$15\\text{ s}$"
            },
            {
              "id": "D",
              "text": "$6\\text{ s}$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] $A$ travels $\\frac12(2)t^2=t^2$; $B$ travels $60+4t$. Setting equal: $t^2-4t-60=0$, i.e. $(t-10)(t+6)=0$. The physical root is $t=10\\text{ s}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-87",
          "section": "Physics",
          "text": "A body's velocity rises uniformly from $0$ to $20\\text{ m/s}$ in $4\\text{ s}$, remains constant at $20\\text{ m/s}$ for $3\\text{ s}$, then falls uniformly to $0$ in $5\\text{ s}$ (all in one direction). The total displacement is",
          "options": [
            {
              "id": "A",
              "text": "$180\\text{ m}$"
            },
            {
              "id": "B",
              "text": "$100\\text{ m}$"
            },
            {
              "id": "C",
              "text": "$120\\text{ m}$"
            },
            {
              "id": "D",
              "text": "$150\\text{ m}$"
            }
          ],
          "correct": "D",
          "explanation": "[Motion in a Straight Line] Displacement $=$ area under the $v$-$t$ graph: triangle $\\frac12(4)(20)=40$ m, rectangle $(3)(20)=60$ m, triangle $\\frac12(5)(20)=50$ m; total $150\\text{ m}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-88",
          "section": "Physics",
          "text": "Two trains of lengths $200\\text{ m}$ and $300\\text{ m}$ run toward each other at $20\\text{ m/s}$ and $30\\text{ m/s}$. The time taken for them to cross each other completely is",
          "options": [
            {
              "id": "A",
              "text": "$20\\text{ s}$"
            },
            {
              "id": "B",
              "text": "$10\\text{ s}$"
            },
            {
              "id": "C",
              "text": "$12.5\\text{ s}$"
            },
            {
              "id": "D",
              "text": "$25\\text{ s}$"
            }
          ],
          "correct": "B",
          "explanation": "[Motion in a Straight Line] Relative speed $=20+30=50\\text{ m/s}$. Distance to cover $=$ sum of lengths $=500\\text{ m}$. Time $=500/50=10\\text{ s}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-89",
          "section": "Physics",
          "text": "A particle moves with $u=2\\text{ m/s}$ and uniform acceleration $4\\text{ m/s}^2$. The distance it travels between $t=2\\text{ s}$ and $t=5\\text{ s}$ is",
          "options": [
            {
              "id": "A",
              "text": "$60\\text{ m}$"
            },
            {
              "id": "B",
              "text": "$36\\text{ m}$"
            },
            {
              "id": "C",
              "text": "$20\\text{ m}$"
            },
            {
              "id": "D",
              "text": "$48\\text{ m}$"
            }
          ],
          "correct": "D",
          "explanation": "[Motion in a Straight Line] $s(t)=ut+\\frac12at^2$: $s(5)=10+50=60\\text{ m}$, $s(2)=4+8=12\\text{ m}$; distance in the interval $=60-12=48\\text{ m}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-90",
          "section": "Physics",
          "text": "Which of the following statements are correct?\nI) The slope of a displacement-time graph gives velocity\nII) The slope of a velocity-time graph gives acceleration\nIII) The area under a velocity-time graph gives displacement\nIV) A horizontal velocity-time graph means the velocity is zero",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "I, II and IV only"
            },
            {
              "id": "D",
              "text": "II, III and IV only"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] I, II, III are the standard graphical relations. IV is false: a horizontal $v$-$t$ graph means constant (possibly non-zero) velocity, i.e. zero acceleration.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-phy-91",
          "section": "Physics",
          "text": "For a projectile launched at angle $\\theta$ (acute) to the horizontal, the maximum height $H$ equals the horizontal range $R$. Then $\\tan\\theta$ equals",
          "options": [
            {
              "id": "A",
              "text": "$4$"
            },
            {
              "id": "B",
              "text": "$2$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$\\dfrac14$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $\\frac{H}{R}=\\frac{u^2\\sin^2\\theta/(2g)}{u^2\\sin2\\theta/g}=\\frac{\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}=\\frac{\\tan\\theta}{4}$. Setting $H/R=1$ gives $\\tan\\theta=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-92",
          "section": "Physics",
          "text": "A projectile is launched at $20\\text{ m/s}$ at $45^\\circ$ ($g=10\\text{ m/s}^2$). Its height when its horizontal distance from the launch point is half the range is",
          "options": [
            {
              "id": "A",
              "text": "$10\\text{ m}$"
            },
            {
              "id": "B",
              "text": "$5\\text{ m}$"
            },
            {
              "id": "C",
              "text": "$7.5\\text{ m}$"
            },
            {
              "id": "D",
              "text": "$20\\text{ m}$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] Range $=u^2\\sin90^\\circ/g=40\\text{ m}$, so half-range is $20\\text{ m}$. $v_x=10\\sqrt2$, $v_y=10\\sqrt2$; time to reach $x=20$ m is $\\sqrt2$ s. Height $=v_yt-\\frac12gt^2=20-10=10\\text{ m}$ (the maximum height, occurring above the mid-range point).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-93",
          "section": "Physics",
          "text": "Rain falls vertically at $5\\text{ m/s}$. A man runs horizontally at $8\\text{ m/s}$. The apparent direction of the rain to the man makes an angle $\\phi$ with the vertical given by",
          "options": [
            {
              "id": "A",
              "text": "$\\tan\\phi=1$"
            },
            {
              "id": "B",
              "text": "$\\tan\\phi=\\dfrac85$"
            },
            {
              "id": "C",
              "text": "$\\tan\\phi=\\dfrac58$"
            },
            {
              "id": "D",
              "text": "$\\tan\\phi=\\dfrac{13}{5}$"
            }
          ],
          "correct": "B",
          "explanation": "[Motion in a Plane] Relative velocity of rain w.r.t. man has vertical component $5\\text{ m/s}$ (down) and horizontal component $8\\text{ m/s}$ (opposite the man's motion). Hence $\\tan\\phi=\\frac{\\text{horizontal}}{\\text{vertical}}=\\frac85$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-94",
          "section": "Physics",
          "text": "A projectile is launched at $30\\text{ m/s}$ at $30^\\circ$ to the horizontal ($g=10\\text{ m/s}^2$). Its horizontal range is",
          "options": [
            {
              "id": "A",
              "text": "$30\\sqrt3\\text{ m}$"
            },
            {
              "id": "B",
              "text": "$45\\sqrt3\\text{ m}$"
            },
            {
              "id": "C",
              "text": "$90\\text{ m}$"
            },
            {
              "id": "D",
              "text": "$45\\text{ m}$"
            }
          ],
          "correct": "B",
          "explanation": "[Motion in a Plane] $v_x=30\\cos30^\\circ=15\\sqrt3$, $v_y=15$. Time of flight $=2v_y/g=3\\text{ s}$. Range $=v_xT=45\\sqrt3\\text{ m}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-95",
          "section": "Physics",
          "text": "For a projectile in free flight (air resistance neglected), which of the following statements are correct?\nI) The horizontal component of velocity remains constant\nII) At the highest point the velocity is purely horizontal and non-zero\nIII) The trajectory is a parabola\nIV) The time of flight depends only on the horizontal component of velocity",
          "options": [
            {
              "id": "A",
              "text": "I, II, III and IV"
            },
            {
              "id": "B",
              "text": "I, II and III only"
            },
            {
              "id": "C",
              "text": "II, III and IV only"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "B",
          "explanation": "[Motion in a Plane] Only gravity acts (vertically), so $v_x$ is constant, the topmost point has $v_y=0$ but $v_x\\ne0$, and eliminating $t$ gives a parabola. IV is false: time of flight $=2u\\sin\\theta/g$ depends on the vertical component.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-phy-96",
          "section": "Physics",
          "text": "A block slides down a rough incline of angle $30^\\circ$ with coefficient of kinetic friction $0.2$ ($g=10\\text{ m/s}^2$). Its acceleration down the plane is",
          "options": [
            {
              "id": "A",
              "text": "$10-\\sqrt3\\text{ m/s}^2$"
            },
            {
              "id": "B",
              "text": "$5-\\sqrt3\\text{ m/s}^2$"
            },
            {
              "id": "C",
              "text": "$5+\\sqrt3\\text{ m/s}^2$"
            },
            {
              "id": "D",
              "text": "$5\\text{ m/s}^2$ (friction ignored)"
            }
          ],
          "correct": "B",
          "explanation": "[Laws of Motion] $a=g(\\sin30^\\circ-\\mu_k\\cos30^\\circ)=10\\left(\\frac12-0.2\\cdot\\frac{\\sqrt3}2\\right)=5-\\sqrt3\\text{ m/s}^2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-97",
          "section": "Physics",
          "text": "A $3\\text{ kg}$ hanging mass is connected by a light inextensible string over a frictionless pulley to a $5\\text{ kg}$ block on a smooth horizontal surface ($g=10\\text{ m/s}^2$). The tension in the string is",
          "options": [
            {
              "id": "A",
              "text": "$30\\text{ N}$"
            },
            {
              "id": "B",
              "text": "$50\\text{ N}$"
            },
            {
              "id": "C",
              "text": "$15\\text{ N}$"
            },
            {
              "id": "D",
              "text": "$18.75\\text{ N}$"
            }
          ],
          "correct": "D",
          "explanation": "[Laws of Motion] System acceleration $a=\\frac{3g}{3+5}=\\frac{30}8=3.75\\text{ m/s}^2$. Tension $=$ force accelerating the horizontal block $=5a=18.75\\text{ N}$ (equivalently $3(g-a)=3(6.25)$).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-98",
          "section": "Physics",
          "text": "A road curve of radius $30\\text{ m}$ is banked at angle $\\theta$ with $\\tan\\theta=0.5$, and the coefficient of friction is $0.5$ ($g=10\\text{ m/s}^2$). The maximum safe speed (with friction acting down the bank) is",
          "options": [
            {
              "id": "A",
              "text": "$20\\text{ m/s}$"
            },
            {
              "id": "B",
              "text": "$16\\text{ m/s}$"
            },
            {
              "id": "C",
              "text": "$24\\text{ m/s}$"
            },
            {
              "id": "D",
              "text": "$\\sqrt{150}\\text{ m/s}$ (friction ignored)"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] $v_{\\max}^2=rg\\,\\frac{\\tan\\theta+\\mu}{1-\\mu\\tan\\theta}=30\\times10\\times\\frac{0.5+0.5}{1-0.5\\times0.5}=\\frac{300}{0.75}=400$, so $v_{\\max}=20\\text{ m/s}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-99",
          "section": "Physics",
          "text": "A $2\\text{ kg}$ body moving at $12\\text{ m/s}$ collides with a stationary $4\\text{ kg}$ body and sticks to it. The loss in kinetic energy in the collision is",
          "options": [
            {
              "id": "A",
              "text": "$144\\text{ J}$"
            },
            {
              "id": "B",
              "text": "$96\\text{ J}$"
            },
            {
              "id": "C",
              "text": "$48\\text{ J}$"
            },
            {
              "id": "D",
              "text": "$72\\text{ J}$"
            }
          ],
          "correct": "B",
          "explanation": "[Laws of Motion] Momentum: $v=\\frac{2\\times12}{6}=4\\text{ m/s}$. KE initial $=\\frac12(2)(12^2)=144$ J; KE final $=\\frac12(6)(4^2)=48$ J; loss $=96$ J (momentum is conserved, kinetic energy is not, in a perfectly inelastic collision).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-100",
          "section": "Physics",
          "text": "Match the following.\nList I: A) A force acts for a very short time on a moving body &nbsp; B) Two bodies collide and move together as one &nbsp; C) A block is pushed gently on a rough floor but does not move &nbsp; D) A car rounds a curve at constant speed\nList II: I) Static friction adjusts itself up to a maximum $\\mu_sN$ &nbsp; II) A centre-seeking force $mv^2/r$ is required &nbsp; III) Linear momentum is conserved (no external impulse) &nbsp; IV) Impulse $=$ change in momentum, $J=\\Delta p$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-I, B-IV, C-III, D-II"
            },
            {
              "id": "C",
              "text": "A-IV, B-I, C-II, D-III"
            },
            {
              "id": "D",
              "text": "A-IV, B-III, C-I, D-II"
            }
          ],
          "correct": "D",
          "explanation": "[Laws of Motion] Short force $\\Rightarrow$ impulse-momentum theorem; sticking collision $\\Rightarrow$ momentum conservation; unmoved pushed block $\\Rightarrow$ self-adjusting static friction; constant-speed cornering $\\Rightarrow$ centripetal force.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-phy-101",
          "section": "Physics",
          "text": "Two wires are joined end-to-end (in series) and stretched by a $100\\text{ N}$ force. Wire 1: $L=1\\text{ m}$, $A=1\\text{ mm}^2$, $Y=2\\times10^{11}\\text{ N/m}^2$. Wire 2: $L=1\\text{ m}$, $A=2\\text{ mm}^2$, $Y=1\\times10^{11}\\text{ N/m}^2$. The total extension is",
          "options": [
            {
              "id": "A",
              "text": "$2\\text{ mm}$"
            },
            {
              "id": "B",
              "text": "$0.5\\text{ mm}$"
            },
            {
              "id": "C",
              "text": "$1\\text{ mm}$"
            },
            {
              "id": "D",
              "text": "$1.5\\text{ mm}$"
            }
          ],
          "correct": "C",
          "explanation": "[Mechanical Properties of Solids] Each wire carries the same $100$ N tension. $\\Delta L_1=\\frac{100\\times1}{10^{-6}\\times2\\times10^{11}}=5\\times10^{-4}\\text{ m}$; $\\Delta L_2=\\frac{100\\times1}{2\\times10^{-6}\\times1\\times10^{11}}=5\\times10^{-4}\\text{ m}$. Total $=10^{-3}\\text{ m}=1\\text{ mm}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-102",
          "section": "Physics",
          "text": "The stress-strain graph of a metal is straight up to a stress of $3\\times10^8\\text{ N/m}^2$ at a strain of $0.002$, after which the curve bends over. Young's modulus of the metal is",
          "options": [
            {
              "id": "A",
              "text": "$1.5\\times10^{8}\\text{ N/m}^2$"
            },
            {
              "id": "B",
              "text": "$3\\times10^{11}\\text{ N/m}^2$"
            },
            {
              "id": "C",
              "text": "$1.5\\times10^{11}\\text{ N/m}^2$"
            },
            {
              "id": "D",
              "text": "$6\\times10^{10}\\text{ N/m}^2$"
            }
          ],
          "correct": "C",
          "explanation": "[Mechanical Properties of Solids] $Y=$ slope of the linear (Hookean) portion $=\\frac{3\\times10^8}{0.002}=1.5\\times10^{11}\\text{ N/m}^2$. Beyond the proportional/elastic limit Hooke's law fails and permanent set appears on unloading.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-103",
          "section": "Physics",
          "text": "A metal sphere of radius $10\\text{ cm}$ under a pressure increase of $3\\times10^7\\text{ N/m}^2$ shrinks in radius by $0.01\\text{ cm}$. The bulk modulus of the metal is approximately",
          "options": [
            {
              "id": "A",
              "text": "$1\\times10^{10}\\text{ N/m}^2$"
            },
            {
              "id": "B",
              "text": "$3\\times10^{10}\\text{ N/m}^2$"
            },
            {
              "id": "C",
              "text": "$3\\times10^{9}\\text{ N/m}^2$"
            },
            {
              "id": "D",
              "text": "$1\\times10^{7}\\text{ N/m}^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] Volume strain $\\approx3\\frac{\\Delta r}{r}=3\\times\\frac{0.01}{10}=0.003$. $B=\\frac{\\Delta P}{\\text{volume strain}}=\\frac{3\\times10^7}{0.003}=1\\times10^{10}\\text{ N/m}^2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-104",
          "section": "Physics",
          "text": "A steel wire of length $2\\text{ m}$ and cross-section $1\\text{ mm}^2$ ($Y=2\\times10^{11}\\text{ N/m}^2$) supports a $10\\text{ kg}$ load ($g=10\\text{ m/s}^2$). The elastic energy stored in the wire is",
          "options": [
            {
              "id": "A",
              "text": "$0.1\\text{ J}$"
            },
            {
              "id": "B",
              "text": "$0.025\\text{ J}$"
            },
            {
              "id": "C",
              "text": "$0.5\\text{ J}$"
            },
            {
              "id": "D",
              "text": "$0.05\\text{ J}$"
            }
          ],
          "correct": "D",
          "explanation": "[Mechanical Properties of Solids] Force $=100$ N; extension $\\Delta L=\\frac{FL}{AY}=\\frac{100\\times2}{10^{-6}\\times2\\times10^{11}}=10^{-3}\\text{ m}$. Stored energy $=\\frac12F\\Delta L=\\frac12(100)(10^{-3})=0.05\\text{ J}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-105",
          "section": "Physics",
          "text": "Match the following.\nList I: A) Young's modulus &nbsp; B) Shear modulus &nbsp; C) Bulk modulus &nbsp; D) Poisson's ratio\nList II: I) Ratio of hydraulic pressure to volume strain &nbsp; II) Ratio of lateral strain to longitudinal strain &nbsp; III) Ratio of tensile stress to longitudinal strain &nbsp; IV) Ratio of tangential stress to shear strain",
          "options": [
            {
              "id": "A",
              "text": "A-I, B-IV, C-III, D-II"
            },
            {
              "id": "B",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "C",
              "text": "A-II, B-IV, C-III, D-I"
            },
            {
              "id": "D",
              "text": "A-III, B-I, C-II, D-IV"
            }
          ],
          "correct": "B",
          "explanation": "[Mechanical Properties of Solids] By definition each modulus is the relevant stress divided by the corresponding strain; Poisson's ratio is the (dimensionless) ratio of lateral to longitudinal strain.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-phy-106",
          "section": "Physics",
          "text": "Charges $+4\\mu\\text{C}$ and $+9\\mu\\text{C}$ are placed $6\\text{ m}$ apart. The point between them where the electric field vanishes is at a distance from the $4\\mu\\text{C}$ charge of",
          "options": [
            {
              "id": "A",
              "text": "$2.4\\text{ m}$"
            },
            {
              "id": "B",
              "text": "$4\\text{ m}$"
            },
            {
              "id": "C",
              "text": "$3\\text{ m}$"
            },
            {
              "id": "D",
              "text": "$2\\text{ m}$"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] Between two like charges the fields oppose; equality requires $\\frac{4}{d_1^2}=\\frac{9}{d_2^2}$, so $\\frac{d_1}{d_2}=\\frac23$. With $d_1+d_2=6$ m, $d_1=2.4$ m.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-107",
          "section": "Physics",
          "text": "A charge of $2\\mu\\text{C}$ is placed (not at the centre) inside a cube, and a charge of $5\\mu\\text{C}$ is outside the cube. The total electric flux through the cube is ($\\varepsilon_0=8.85\\times10^{-12}$)",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$2.26\\times10^{5}\\text{ N m}^2/\\text{C}$ outward"
            },
            {
              "id": "C",
              "text": "$7.9\\times10^{5}\\text{ N m}^2/\\text{C}$"
            },
            {
              "id": "D",
              "text": "$1.13\\times10^{5}\\text{ N m}^2/\\text{C}$"
            }
          ],
          "correct": "B",
          "explanation": "[Electric Charges and Fields] By Gauss's law only the enclosed charge matters (position inside is irrelevant, outside charge contributes zero net flux): $\\Phi=\\frac{2\\times10^{-6}}{8.85\\times10^{-12}}\\approx2.26\\times10^5\\text{ N m}^2/\\text{C}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-108",
          "section": "Physics",
          "text": "Two charges $+2\\mu\\text{C}$ each are placed at $(-4\\text{ cm},0)$ and $(4\\text{ cm},0)$. The electric field at $(0,3\\text{ cm})$ is ($k=9\\times10^9$)",
          "options": [
            {
              "id": "A",
              "text": "$7.2\\times10^6\\text{ N/C}$ in the $+y$ direction"
            },
            {
              "id": "B",
              "text": "$1.44\\times10^7\\text{ N/C}$ in the $+y$ direction"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$8.64\\times10^6\\text{ N/C}$ in the $+y$ direction"
            }
          ],
          "correct": "D",
          "explanation": "[Electric Charges and Fields] Distance from each charge $=5$ cm ($3$-$4$-$5$ triangle). Each field has magnitude $kq/r^2=9\\times10^9\\times2\\times10^{-6}/0.05^2=7.2\\times10^6$ N/C; the $x$-components cancel and the $y$-components ($\\times\\frac35$) add: $E=2\\times7.2\\times10^6\\times\\frac35=8.64\\times10^6$ N/C.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-109",
          "section": "Physics",
          "text": "The torque on an electric dipole in a uniform field is $\\tau=pE\\sin\\theta$. The ratio of the torque at $\\theta=90^\\circ$ to that at $\\theta=30^\\circ$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$\\sqrt3$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$3$"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] $\\frac{\\tau_{90}}{\\tau_{30}}=\\frac{pE\\sin90^\\circ}{pE\\sin30^\\circ}=\\frac{1}{1/2}=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-110",
          "section": "Physics",
          "text": "Which of the following statements are correct?\nI) The electrostatic field inside a uniformly charged conducting shell is zero\nII) The flux through a closed surface depends only on the enclosed charge\nIII) The field of an infinite uniformly charged sheet is independent of distance from the sheet\nIV) The electric field due to a point charge varies as $1/r$ with distance",
          "options": [
            {
              "id": "A",
              "text": "I, II and IV only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "II, III and IV only"
            }
          ],
          "correct": "C",
          "explanation": "[Electric Charges and Fields] I, II, III are standard results ($E_{\\text{sheet}}=\\sigma/2\\varepsilon_0$, independent of distance). IV is false: a point-charge field varies as $1/r^2$.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-phy-111",
          "section": "Physics",
          "text": "A $100\\text{ V}$ battery is connected across a network: one branch is a $6\\mu\\text{F}$ capacitor; the parallel branch is $4\\mu\\text{F}$ in series with $12\\mu\\text{F}$. The total charge supplied by the battery is",
          "options": [
            {
              "id": "A",
              "text": "$1200\\mu\\text{C}$"
            },
            {
              "id": "B",
              "text": "$900\\mu\\text{C}$"
            },
            {
              "id": "C",
              "text": "$300\\mu\\text{C}$"
            },
            {
              "id": "D",
              "text": "$600\\mu\\text{C}$"
            }
          ],
          "correct": "B",
          "explanation": "[Electrostatic Potential and Capacitance] Second branch: $C=\\frac{4\\times12}{4+12}=3\\mu\\text{F}$. Parallel branches add at the same $100$ V (charge divides, voltages equal): $C_{\\text{total}}=6+3=9\\mu\\text{F}$; $Q=9\\times10^{-6}\\times100=900\\mu\\text{C}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-112",
          "section": "Physics",
          "text": "A parallel-plate capacitor (air capacitance $C_0$) has a dielectric slab of dielectric constant $K=4$ inserted filling half its thickness ($d/2$). The new capacitance is",
          "options": [
            {
              "id": "A",
              "text": "$4\\,C_0$"
            },
            {
              "id": "B",
              "text": "$2\\,C_0$"
            },
            {
              "id": "C",
              "text": "$2.5\\,C_0$"
            },
            {
              "id": "D",
              "text": "$1.6\\,C_0$"
            }
          ],
          "correct": "D",
          "explanation": "[Electrostatic Potential and Capacitance] Air half: $\\frac{\\varepsilon_0A}{d/2}=2C_0$; dielectric half: $\\frac{4\\varepsilon_0A}{d/2}=8C_0$. In series: $\\frac1C=\\frac1{2C_0}+\\frac1{8C_0}=\\frac5{8C_0}$, so $C=\\frac85C_0=1.6C_0$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-113",
          "section": "Physics",
          "text": "A $2\\mu\\text{F}$ capacitor is charged to $100\\text{ V}$ and disconnected. A dielectric of $K=3$ is then inserted filling the gap. The final stored energy is",
          "options": [
            {
              "id": "A",
              "text": "$0.09\\text{ J}$"
            },
            {
              "id": "B",
              "text": "$0.01\\text{ J}$"
            },
            {
              "id": "C",
              "text": "$3.33\\times10^{-3}\\text{ J}$"
            },
            {
              "id": "D",
              "text": "$0.03\\text{ J}$"
            }
          ],
          "correct": "C",
          "explanation": "[Electrostatic Potential and Capacitance] Initial energy $=\\frac12CV^2=\\frac12(2\\times10^{-6})(100)^2=0.01$ J. Isolated, $Q$ is constant and $U=Q^2/2C$; inserting dielectric multiplies $C$ by $3$, so $U$ falls by factor $3$: $U_f=0.01/3\\approx3.33\\times10^{-3}$ J.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-114",
          "section": "Physics",
          "text": "Capacitors $4\\mu\\text{F}$ and $6\\mu\\text{F}$ are in series across $100\\text{ V}$. The potential difference across the $4\\mu\\text{F}$ capacitor is",
          "options": [
            {
              "id": "A",
              "text": "$50\\text{ V}$"
            },
            {
              "id": "B",
              "text": "$40\\text{ V}$"
            },
            {
              "id": "C",
              "text": "$60\\text{ V}$"
            },
            {
              "id": "D",
              "text": "$100\\text{ V}$"
            }
          ],
          "correct": "C",
          "explanation": "[Electrostatic Potential and Capacitance] $C_{\\text{eq}}=\\frac{4\\times6}{10}=2.4\\mu\\text{F}$; series charge $Q=C_{\\text{eq}}V=240\\mu\\text{C}$ on each. $V_4=Q/4\\mu\\text{F}=60$ V (the smaller capacitor takes the larger share).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-115",
          "section": "Physics",
          "text": "Match the following.\nList I: A) Capacitors in series &nbsp; B) Capacitors in parallel &nbsp; C) Dielectric inserted with battery disconnected &nbsp; D) Dielectric inserted with battery connected\nList II: I) Capacitance multiplies by $K$; charge supplied by battery also multiplies &nbsp; II) Reciprocals of capacitance add; equivalent is less than the smallest &nbsp; III) Capacitance multiplies by $K$ but stored energy falls to $U/K$ ($Q$ constant) &nbsp; IV) Capacitances add directly",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-IV, C-III, D-I"
            },
            {
              "id": "B",
              "text": "A-I, B-IV, C-II, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-III, C-IV, D-I"
            },
            {
              "id": "D",
              "text": "A-IV, B-II, C-I, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] Series: $1/C_{\\text{eq}}=\\sum1/C_i$. Parallel: $C_{\\text{eq}}=\\sum C_i$. Isolated dielectric insertion keeps $Q$ fixed so $U=Q^2/2C$ drops by $K$. With the battery connected $V$ is fixed and $Q=CV$ rises by $K$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-phy-116",
          "section": "Physics",
          "text": "A $12\\text{ V}$ source (negligible internal resistance) feeds a $2\\Omega$ resistor in series with a parallel combination of $3\\Omega$ and $6\\Omega$. The current through the $3\\Omega$ resistor is",
          "options": [
            {
              "id": "A",
              "text": "$3\\text{ A}$"
            },
            {
              "id": "B",
              "text": "$4\\text{ A}$"
            },
            {
              "id": "C",
              "text": "$2\\text{ A}$"
            },
            {
              "id": "D",
              "text": "$1\\text{ A}$"
            }
          ],
          "correct": "C",
          "explanation": "[Current Electricity] Parallel equivalent $=2\\Omega$; total resistance $=4\\Omega$; main current $=3$ A. Voltage across the parallel part $=3\\times2=6$ V, so current in the $3\\Omega$ branch $=6/3=2$ A (and $1$ A in the $6\\Omega$ branch).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-117",
          "section": "Physics",
          "text": "In a potentiometer experiment a standard cell of emf $2.5\\text{ V}$ balances at $50\\text{ cm}$. An unknown cell balances at $75\\text{ cm}$ on the same wire. The emf of the unknown cell is",
          "options": [
            {
              "id": "A",
              "text": "$3.75\\text{ V}$"
            },
            {
              "id": "B",
              "text": "$5.0\\text{ V}$"
            },
            {
              "id": "C",
              "text": "$2.5\\text{ V}$"
            },
            {
              "id": "D",
              "text": "$1.67\\text{ V}$"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] At null point, emf is proportional to balancing length: $E_{\\text{unk}}=2.5\\times\\frac{75}{50}=3.75$ V (independent of the wire's resistance/EPD gradient).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-118",
          "section": "Physics",
          "text": "A $100\\text{ W},220\\text{ V}$ bulb and a $60\\text{ W},220\\text{ V}$ bulb are connected in series across $220\\text{ V}$. The ratio of actual power dissipated in the $100\\text{ W}$ bulb to that in the $60\\text{ W}$ bulb is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{100}{220}$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$\\dfrac53$"
            },
            {
              "id": "D",
              "text": "$\\dfrac35$"
            }
          ],
          "correct": "D",
          "explanation": "[Current Electricity] In series the current is common and $P=I^2R$; $R=V^2/P_{\\text{rated}}$, so $\\frac{R_{100}}{R_{60}}=\\frac{60}{100}$. Hence $\\frac{P_{100}}{P_{60}}=\\frac35$ — the nominally weaker ($60$ W) bulb actually glows brighter in series.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-phy-119",
          "section": "Physics",
          "text": "A copper wire has resistance $20\\Omega$ at $0^\\circ\\text{C}$ with temperature coefficient $\\alpha=4\\times10^{-3}/^\\circ\\text{C}$. Its resistance at $50^\\circ\\text{C}$ is",
          "options": [
            {
              "id": "A",
              "text": "$16\\Omega$"
            },
            {
              "id": "B",
              "text": "$22\\Omega$"
            },
            {
              "id": "C",
              "text": "$24\\Omega$"
            },
            {
              "id": "D",
              "text": "$20.8\\Omega$"
            }
          ],
          "correct": "C",
          "explanation": "[Current Electricity] $R_t=R_0(1+\\alpha t)=20(1+4\\times10^{-3}\\times50)=20(1.2)=24\\Omega$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-phy-120",
          "section": "Physics",
          "text": "Match the following.\nList I: A) Wheatstone bridge (balanced) &nbsp; B) Potentiometer &nbsp; C) Meter bridge &nbsp; D) Temperature dependence of resistance\nList II: I) $R_t=R_0(1+\\alpha t)$ &nbsp; II) Null length is proportional to emf &nbsp; III) $\\dfrac{P}{Q}=\\dfrac{R}{S}$ with zero galvanometer current &nbsp; IV) Unknown resistance from the ratio of slide-wire lengths",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-III, C-I, D-IV"
            },
            {
              "id": "B",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "C",
              "text": "A-IV, B-II, C-III, D-I"
            },
            {
              "id": "D",
              "text": "A-III, B-II, C-IV, D-I"
            }
          ],
          "correct": "D",
          "explanation": "[Current Electricity] Balanced Wheatstone bridge: ratio condition with no bridge current. Potentiometer: $E\\propto l_{\\text{balance}}$. Meter bridge: $X/R=l_1/l_2$ along the wire. Resistance varies linearly (approximately) with temperature via $\\alpha$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-121",
          "section": "Chemistry",
          "text": "An electron in hydrogen drops from $n=3$ to $n=2$. The wavelength of the emitted photon (using $hc=1240\\text{ eV nm}$) is",
          "options": [
            {
              "id": "A",
              "text": "$486\\text{ nm}$ (H$\\beta$, $n=4\\to2$)"
            },
            {
              "id": "B",
              "text": "$1875\\text{ nm}$ (Paschen)"
            },
            {
              "id": "C",
              "text": "$656\\text{ nm}$ (H$\\alpha$, Balmer series)"
            },
            {
              "id": "D",
              "text": "$102\\text{ nm}$ (Lyman)"
            }
          ],
          "correct": "C",
          "explanation": "[Atomic Structure] $\\Delta E=13.6\\left(\\frac1{2^2}-\\frac1{3^2}\\right)=13.6\\times\\frac5{36}\\approx1.89$ eV. $\\lambda=hc/\\Delta E=1240/1.89\\approx656$ nm.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-122",
          "section": "Chemistry",
          "text": "Light of wavelength $200\\text{ nm}$ falls on a metal of work function $2.0\\text{ eV}$. The stopping potential required to stop the fastest photoelectrons is ($hc=1240\\text{ eV nm}$)",
          "options": [
            {
              "id": "A",
              "text": "$8.2\\text{ V}$"
            },
            {
              "id": "B",
              "text": "$2.0\\text{ V}$"
            },
            {
              "id": "C",
              "text": "$6.2\\text{ V}$"
            },
            {
              "id": "D",
              "text": "$4.2\\text{ V}$"
            }
          ],
          "correct": "D",
          "explanation": "[Atomic Structure] Photon energy $=1240/200=6.2$ eV. Max KE $=6.2-2.0=4.2$ eV, so stopping potential $=4.2$ V (Einstein photoelectric equation).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-123",
          "section": "Chemistry",
          "text": "An electron's position is known to within $1\\times10^{-10}\\text{ m}$. The minimum uncertainty in its velocity is ($h=6.626\\times10^{-34}\\text{ J s}$, $m_e=9.11\\times10^{-31}\\text{ kg}$)",
          "options": [
            {
              "id": "A",
              "text": "$5.8\\times10^3\\text{ m/s}$"
            },
            {
              "id": "B",
              "text": "$5.8\\times10^5\\text{ m/s}$"
            },
            {
              "id": "C",
              "text": "$5.8\\times10^7\\text{ m/s}$"
            },
            {
              "id": "D",
              "text": "$2.9\\times10^5\\text{ m/s}$"
            }
          ],
          "correct": "B",
          "explanation": "[Atomic Structure] $\\Delta p_{\\min}=h/(4\\pi\\Delta x)\\approx5.3\\times10^{-25}$ kg m/s; $\\Delta v=\\Delta p/m_e\\approx5.3\\times10^{-25}/9.11\\times10^{-31}\\approx5.8\\times10^5$ m/s.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-124",
          "section": "Chemistry",
          "text": "The maximum number of electrons that can occupy the $3d$ subshell is",
          "options": [
            {
              "id": "A",
              "text": "$6$"
            },
            {
              "id": "B",
              "text": "$14$"
            },
            {
              "id": "C",
              "text": "$10$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "C",
          "explanation": "[Atomic Structure] For $l=2$, $m_l=-2,-1,0,+1,+2$: $5$ orbitals, each holding $2$ electrons (opposite spins), giving $10$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-chem-125",
          "section": "Chemistry",
          "text": "How many electrons in an atom can have quantum numbers $n=3$, $l=2$, $m_s=+1/2$?",
          "options": [
            {
              "id": "A",
              "text": "$1$"
            },
            {
              "id": "B",
              "text": "$10$"
            },
            {
              "id": "C",
              "text": "$3$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "D",
          "explanation": "[Atomic Structure] $l=2$ allows $5$ values of $m_l$; fixing $m_s=+1/2$ leaves exactly one electron per orbital, hence $5$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-126",
          "section": "Chemistry",
          "text": "In hydrogen, the electron speed in the ground state ($n=1$) is $2.18\\times10^6\\text{ m/s}$. Its speed in the $n=2$ orbit is",
          "options": [
            {
              "id": "A",
              "text": "$4.36\\times10^6\\text{ m/s}$"
            },
            {
              "id": "B",
              "text": "$1.09\\times10^6\\text{ m/s}$"
            },
            {
              "id": "C",
              "text": "$0.545\\times10^6\\text{ m/s}$"
            },
            {
              "id": "D",
              "text": "$2.18\\times10^6\\text{ m/s}$ (unchanged)"
            }
          ],
          "correct": "B",
          "explanation": "[Atomic Structure] Bohr orbit speed $v_n\\propto1/n$ (from $mv^2/r=nh/2\\pi m$ and $r_n\\propto n^2$). Hence $v_2=v_1/2=1.09\\times10^6$ m/s, while the radius quadruples.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-127",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) $\\Delta x\\,\\Delta p\\ge h/4\\pi$\nII) Orbital shape is governed by $l$ and orientation by $m_l$\nIII) In the quantum-mechanical model, electrons occupy orbitals, not definite circular orbits\nIV) Bohr's model gives exact paths and quantitatively correct spectra for multi-electron atoms",
          "options": [
            {
              "id": "A",
              "text": "I, II and IV only"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "I, II and III only"
            }
          ],
          "correct": "D",
          "explanation": "[Atomic Structure] I is Heisenberg's principle; II is the meaning of $l$ and $m_l$; III is the orbital picture. IV is false: Bohr trajectories/quantitative success are essentially limited to one-electron species.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-128",
          "section": "Chemistry",
          "text": "For the elements $\\mathrm{Li, B, C, O, N, F, Ne}$, the correct increasing order of first ionisation enthalpy is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Li<B<C<N<O<F<Ne}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Li<B<C<O<N<F<Ne}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Li<C<B<O<N<F<Ne}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Li<B<C<O<F<N<Ne}$"
            }
          ],
          "correct": "B",
          "explanation": "[Classification and Periodicity] General rise across the period is interrupted at $\\mathrm{N}$ ($2p^3$, half-filled stability) which exceeds $\\mathrm{O}$ ($2p^4$). Values (kJ/mol): Li $520$, B $801$, C $1086$, O $1314$, N $1402$, F $1681$, Ne $2081$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-129",
          "section": "Chemistry",
          "text": "All of $\\mathrm{O^{2-},F^-,Na^+,Mg^{2+},Al^{3+}}$ have $10$ electrons. Their ionic sizes in decreasing order are",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Al^{3+}>Mg^{2+}>Na^+>F^->O^{2-}}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{O^{2-}>F^->Na^+>Mg^{2+}>Al^{3+}}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{F^->O^{2-}>Na^+>Al^{3+}>Mg^{2+}}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Na^+>Mg^{2+}>Al^{3+}>F^->O^{2-}}$"
            }
          ],
          "correct": "B",
          "explanation": "[Classification and Periodicity] With electron number fixed, greater nuclear charge pulls the cloud in: $\\mathrm{O^{2-}}$ ($Z=8$) is largest and $\\mathrm{Al^{3+}}$ ($Z=13$) smallest.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-130",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) $\\mathrm{Cl}$ has the most negative electron gain enthalpy among the halogens\nII) $\\mathrm{F}$ has a less negative electron gain enthalpy than $\\mathrm{Cl}$ because of strong repulsion in its compact $2p$ orbitals\nIII) Noble gases have positive electron gain enthalpies\nIV) Electron gain enthalpy becomes monotonically more negative across every period",
          "options": [
            {
              "id": "A",
              "text": "I, II and IV only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "II, III and IV only"
            },
            {
              "id": "D",
              "text": "I, II and III only"
            }
          ],
          "correct": "D",
          "explanation": "[Classification and Periodicity] I, II, III are the standard facts ($\\mathrm{Cl}\\approx-349$, $\\mathrm{F}\\approx-328$ kJ/mol). IV is false: noble gases interrupt the trend with positive values, and $\\mathrm{N}$ is anomalous in Period 2.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-131",
          "section": "Chemistry",
          "text": "The lanthanoid contraction (steady decrease of atomic/ionic radii across the lanthanoids) is mainly due to",
          "options": [
            {
              "id": "A",
              "text": "increase in the number of shells"
            },
            {
              "id": "B",
              "text": "relativistic effects alone"
            },
            {
              "id": "C",
              "text": "strong $d$-electron shielding"
            },
            {
              "id": "D",
              "text": "poor shielding of the nuclear charge by the $4f$ electrons"
            }
          ],
          "correct": "D",
          "explanation": "[Classification and Periodicity] Across $\\mathrm{La}\\to\\mathrm{Lu}$ electrons enter the inner $4f$ subshell, which shields poorly; the effective nuclear charge therefore rises steadily and radii contract.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-chem-132",
          "section": "Chemistry",
          "text": "Match the following.\nList I: A) $\\mathrm{IE_1(N)>IE_1(O)}$ &nbsp; B) $\\mathrm{IE_1(Be)>IE_1(B)}$ &nbsp; C) $|\\mathrm{E_{eg}(Cl)}|>|\\mathrm{E_{eg}(F)}|$ &nbsp; D) Noble-gas radius larger than the preceding halogen's (in radius comparisons)\nList II: I) Filled $2s$ subshell of $\\mathrm{Be}$ is harder to penetrate &nbsp; II) Half-filled $2p^3$ stability of $\\mathrm{N}$ &nbsp; III) Van der Waals radius is used for the noble gas vs covalent radius for the halogen &nbsp; IV) Larger $3p$ of $\\mathrm{Cl}$ reduces electron-electron repulsion on gaining an electron",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-II, B-III, C-I, D-IV"
            },
            {
              "id": "C",
              "text": "A-IV, B-I, C-II, D-III"
            },
            {
              "id": "D",
              "text": "A-I, B-II, C-III, D-IV"
            }
          ],
          "correct": "A",
          "explanation": "[Classification and Periodicity] Each anomaly has a distinct electronic/size explanation: $\\mathrm{N}$: $2p^3$ exchange stability; $\\mathrm{Be}$: filled $2s$; $\\mathrm{Cl}$ vs $\\mathrm{F}$ gain: size/repulsion; noble gases: only van der Waals radii are available.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-133",
          "section": "Chemistry",
          "text": "Using molecular orbital theory, the species with the highest bond order among $\\mathrm{O_2^+,\\ O_2,\\ O_2^-,\\ O_2^{2-}}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{O_2^{2-}}$ (bond order $1$)"
            },
            {
              "id": "B",
              "text": "$\\mathrm{O_2^-}$ (bond order $1.5$)"
            },
            {
              "id": "C",
              "text": "$\\mathrm{O_2^+}$ (bond order $2.5$)"
            },
            {
              "id": "D",
              "text": "$\\mathrm{O_2}$ (bond order $2$)"
            }
          ],
          "correct": "C",
          "explanation": "[Chemical Bonding] All have $10$ bonding electrons; antibonding counts are $5,6,7,8$ respectively, giving bond orders $2.5,2,1.5,1$. Removing an electron from $\\pi^*$ of $\\mathrm{O_2}$ strengthens it.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-134",
          "section": "Chemistry",
          "text": "Match the following shapes.\nList I: A) $\\mathrm{H_2O}$ &nbsp; B) $\\mathrm{BF_3}$ &nbsp; C) $\\mathrm{NH_3}$ &nbsp; D) $\\mathrm{CH_4}$\nList II: I) Tetrahedral &nbsp; II) Trigonal pyramidal &nbsp; III) Bent (angular) &nbsp; IV) Trigonal planar",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-IV, C-III, D-I"
            },
            {
              "id": "B",
              "text": "A-IV, B-II, C-III, D-I"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-II, D-IV"
            },
            {
              "id": "D",
              "text": "A-III, B-IV, C-II, D-I"
            }
          ],
          "correct": "D",
          "explanation": "[Chemical Bonding] $\\mathrm{H_2O}$: $2$ lone pairs $\\to$ bent; $\\mathrm{BF_3}$: $sp^2$, planar; $\\mathrm{NH_3}$: one lone pair $\\to$ pyramidal; $\\mathrm{CH_4}$: four bond pairs $\\to$ tetrahedral.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-135",
          "section": "Chemistry",
          "text": "The molecular shape of $\\mathrm{ClF_3}$ is",
          "options": [
            {
              "id": "A",
              "text": "T-shaped"
            },
            {
              "id": "B",
              "text": "square planar"
            },
            {
              "id": "C",
              "text": "see-saw"
            },
            {
              "id": "D",
              "text": "trigonal planar"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding] $\\mathrm{ClF_3}$ has $3$ bond pairs and $2$ lone pairs on Cl (trigonal-bipyramidal electron geometry); lone pairs take equatorial positions, leaving a T-shaped arrangement of atoms.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-chem-136",
          "section": "Chemistry",
          "text": "For carbon monoxide with structure $:\\mathrm{C}\\equiv\\mathrm{O}:$ (one lone pair on each atom), the formal charge on oxygen is",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$+1$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$+2$"
            }
          ],
          "correct": "B",
          "explanation": "[Chemical Bonding] Formal charge $=6-\\left(2+\\frac62\\right)=6-5=+1$ on O, and $-1$ on C; the molecule is neutral overall.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-137",
          "section": "Chemistry",
          "text": "Which of the following has zero dipole moment despite having polar bonds?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{CCl_4}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{NH_3}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{CHCl_3}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{H_2O}$"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding] $\\mathrm{CCl_4}$ is tetrahedrally symmetrical, so the four C-Cl bond dipoles cancel. $\\mathrm{CHCl_3}$, $\\mathrm{H_2O}$, $\\mathrm{NH_3}$ are unsymmetrical and polar.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-138",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) A hydrogen bond forms when H is attached to $\\mathrm{F,O}$ or $\\mathrm{N}$\nII) $\\mathrm{O_2}$ has bond order $2$ and is paramagnetic\nIII) $\\mathrm{NH_4^+}$ contains a coordinate bond from $\\mathrm{NH_3}$ to $\\mathrm{H^+}$\nIV) Ionic solids conduct electricity well in the solid state",
          "options": [
            {
              "id": "A",
              "text": "I, II, III and IV"
            },
            {
              "id": "B",
              "text": "I, II and III only"
            },
            {
              "id": "C",
              "text": "II, III and IV only"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "B",
          "explanation": "[Chemical Bonding] I, II, III are standard. IV is false: ions in a solid lattice are locked in place; ionic compounds conduct only when molten or in solution.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-139",
          "section": "Chemistry",
          "text": "Match the following.\nList I: A) Sigma ($\\sigma$) bond &nbsp; B) Pi ($\\pi$) bond &nbsp; C) Coordinate bond &nbsp; D) Hydrogen bond\nList II: I) Axial overlap; strongest, present in every multiple bond &nbsp; II) Lateral overlap; present only in addition to a $\\sigma$ bond in multiple bonds &nbsp; III) Both electrons supplied by one atom (e.g. $\\mathrm{NH_4^+}$) &nbsp; IV) Weak attraction $\\mathrm{X-H\\cdots Y}$ with $\\mathrm{X,Y=F,O,N}$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-II, D-IV"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-I, B-II, C-III, D-IV"
            }
          ],
          "correct": "D",
          "explanation": "[Chemical Bonding] Sigma bonds are head-on and foundational to multiple bonds; pi bonds arise from sideways overlap; coordinate bonds have a single donor; hydrogen bonds require H bound to a highly electronegative atom.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-140",
          "section": "Chemistry",
          "text": "Ammonia is made by $\\mathrm{N_2+3H_2\\to2NH_3}$. Starting with $28\\text{ g }\\mathrm{N_2}$ and $9\\text{ g }\\mathrm{H_2}$, if the yield is $75\\%$, the mass of $\\mathrm{NH_3}$ obtained is",
          "options": [
            {
              "id": "A",
              "text": "$34\\text{ g}$ (theoretical, $100\\%$ yield)"
            },
            {
              "id": "B",
              "text": "$25.5\\text{ g}$"
            },
            {
              "id": "C",
              "text": "$17\\text{ g}$"
            },
            {
              "id": "D",
              "text": "$51\\text{ g}$"
            }
          ],
          "correct": "B",
          "explanation": "[Stoichiometry] $28$ g $\\mathrm{N_2}=1$ mol needs $3$ mol $\\mathrm{H_2}$; $9$ g $\\mathrm{H_2}=4.5$ mol is in excess, so $\\mathrm{N_2}$ limits: theoretical $\\mathrm{NH_3}=2$ mol $=34$ g. At $75\\%$ yield: $0.75\\times34=25.5$ g.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-141",
          "section": "Chemistry",
          "text": "$200\\text{ mL}$ of $0.5\\text{ M}$ $\\mathrm{HCl}$ is mixed with $300\\text{ mL}$ of $1.5\\text{ M}$ $\\mathrm{HCl}$. The molarity of the mixture is",
          "options": [
            {
              "id": "A",
              "text": "$0.55\\text{ M}$"
            },
            {
              "id": "B",
              "text": "$1.0\\text{ M}$ (simple average)"
            },
            {
              "id": "C",
              "text": "$1.1\\text{ M}$"
            },
            {
              "id": "D",
              "text": "$2.0\\text{ M}$ (simple sum)"
            }
          ],
          "correct": "C",
          "explanation": "[Stoichiometry] Total moles $=(0.200\\times0.5)+(0.300\\times1.5)=0.10+0.45=0.55$ mol in $0.500$ L: $M=0.55/0.500=1.1$ M (volumes assumed additive).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-142",
          "section": "Chemistry",
          "text": "A compound analyses as $\\mathrm{C}:40\\%,\\ H:6.7\\%,\\ O:53.3\\%$ and has molar mass $180\\text{ g/mol}$. Its molecular formula is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{CH_2O}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{C_6H_{12}O_6}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{C_6H_{12}O_3}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{C_3H_6O_3}$"
            }
          ],
          "correct": "B",
          "explanation": "[Stoichiometry] Mole ratio $=\\frac{40}{12}:\\frac{6.7}{1}:\\frac{53.3}{16}\\approx3.33:6.7:3.33=1:2:1$, empirical mass $30$. $180/30=6$, so molecular formula $=\\mathrm{C_6H_{12}O_6}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-143",
          "section": "Chemistry",
          "text": "In acid medium, $25.0\\text{ mL}$ of $0.100\\text{ M}$ $\\mathrm{Fe^{2+}}$ reacts exactly with $20.0\\text{ mL}$ of $\\mathrm{KMnO_4}$ ($\\mathrm{Fe^{2+}\\to Fe^{3+}}$ is a one-electron oxidation; $\\mathrm{MnO_4^-}$ accepts $5$ electrons). The molarity of $\\mathrm{KMnO_4}$ is",
          "options": [
            {
              "id": "A",
              "text": "$0.0200\\text{ M}$"
            },
            {
              "id": "B",
              "text": "$0.125\\text{ M}$ (forgetting the $5e^-$ factor)"
            },
            {
              "id": "C",
              "text": "$0.100\\text{ M}$"
            },
            {
              "id": "D",
              "text": "$0.0250\\text{ M}$"
            }
          ],
          "correct": "D",
          "explanation": "[Stoichiometry] Moles $\\mathrm{Fe^{2+}}=0.0250\\times0.100=0.00250$ mol $=0.00250$ mol of electrons. Moles $\\mathrm{MnO_4^-}=0.00250/5=0.000500$ mol in $0.0200$ L $=0.0250$ M.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-144",
          "section": "Chemistry",
          "text": "A $10.0\\text{ g}$ sample of impure $\\mathrm{CaCO_3}$ reacts with excess dilute $\\mathrm{HCl}$ ($\\mathrm{CaCO_3+2HCl\\to CaCl_2+CO_2+H_2O}$) producing $2.2\\text{ g}$ of $\\mathrm{CO_2}$. The percentage purity of the sample is",
          "options": [
            {
              "id": "A",
              "text": "$100\\%$"
            },
            {
              "id": "B",
              "text": "$75\\%$"
            },
            {
              "id": "C",
              "text": "$50\\%$"
            },
            {
              "id": "D",
              "text": "$22\\%$ (mass-ratio trap)"
            }
          ],
          "correct": "C",
          "explanation": "[Stoichiometry] Moles $\\mathrm{CO_2}=2.2/44=0.050$ mol $=$ moles $\\mathrm{CaCO_3}=0.050$, mass $=0.050\\times100=5.0$ g. Purity $=5.0/10.0\\times100=50\\%$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-145",
          "section": "Chemistry",
          "text": "Match the following.\nList I: A) Definite proportions &nbsp; B) Multiple proportions &nbsp; C) Conservation of mass &nbsp; D) Gay-Lussac's law\nList II: I) $1$ vol $\\mathrm{N_2}+3$ vol $\\mathrm{H_2}\\to2$ vol $\\mathrm{NH_3}$ (simple volume ratios) &nbsp; II) In $\\mathrm{CO}$ vs $\\mathrm{CO_2}$, masses of C combining with fixed $16$ g O are $12$ g and $6$ g ($2:1$) &nbsp; III) Every sample of $\\mathrm{H_2O}$ has H:O $=1:8$ by mass &nbsp; IV) Mass of reactants $=$ mass of products in every reaction",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-II, B-III, C-I, D-IV"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-II, D-IV"
            },
            {
              "id": "D",
              "text": "A-IV, B-II, C-III, D-I"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Proust: definite proportions ($\\mathrm{H_2O}$ example). Dalton: multiple proportions ($\\mathrm{CO/CO_2}$ example). Lavoisier: conservation of mass. Gay-Lussac: simple gaseous volume ratios.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-146",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) Molality is independent of temperature, molarity is not\nII) Normality depends on the reaction because equivalent mass (e.g. of $\\mathrm{KMnO_4}$) depends on $n$-factor\nIII) In redox titrations, moles of oxidant $\\times$ electrons gained $=$ moles of reductant $\\times$ electrons lost\nIV) Oxygen has oxidation number $-2$ in every compound",
          "options": [
            {
              "id": "A",
              "text": "I, II, III and IV"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "C",
          "explanation": "[Stoichiometry] I (volume vs mass), II ($n$-factor varies, e.g. $\\mathrm{KMnO_4}$ in acid vs base), III (electron balance) are correct. IV is false: O is $-1$ in peroxides ($\\mathrm{H_2O_2}$) and $+2$ in $\\mathrm{OF_2}$.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-147",
          "section": "Chemistry",
          "text": "The correct order of thermal stability of the carbonates is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{MgCO_3<BaCO_3<SrCO_3<CaCO_3}$"
            },
            {
              "id": "B",
              "text": "all four are equally stable"
            },
            {
              "id": "C",
              "text": "$\\mathrm{BaCO_3<SrCO_3<CaCO_3<MgCO_3}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{MgCO_3<CaCO_3<SrCO_3<BaCO_3}$"
            }
          ],
          "correct": "D",
          "explanation": "[s-Block Elements] Down Group 2 the larger cation stabilises the large carbonate anion more effectively (polarisation of $\\mathrm{CO_3^{2-}}$ decreases), so decomposition temperature rises: Mg $<\\,$ Ca $<\\,$ Sr $<\\,$ Ba.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-148",
          "section": "Chemistry",
          "text": "In aqueous solution, the alkali-metal cation with the lowest ionic mobility (despite its smallest bare-ion radius) is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{K^+}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Na^+}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Li^+}$ (largest hydrated ion)"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Cs^+}$"
            }
          ],
          "correct": "C",
          "explanation": "[s-Block Elements] $\\mathrm{Li^+}$ has the highest charge density and holds the largest hydration shell; the heavily hydrated ion moves slowest. Mobility increases $\\mathrm{Li^+<Na^+<K^+<Rb^+<Cs^+}$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-chem-149",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) Washing soda is $\\mathrm{Na_2CO_3\\cdot10H_2O}$\nII) On heating, $\\mathrm{NaHCO_3}$ decomposes to $\\mathrm{Na_2CO_3+H_2O+CO_2}$\nIII) Slaking of quicklime, $\\mathrm{CaO+H_2O\\to Ca(OH)_2}$, is strongly exothermic\nIV) Plaster of Paris sets to gypsum by loss of water",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "II, III and IV only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block Elements] I, II, III are standard s-block compound facts. IV is reversed: $\\mathrm{CaSO_4\\cdot\\frac12H_2O}$ sets by taking up water to form $\\mathrm{CaSO_4\\cdot2H_2O}$ (gypsum).",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-150",
          "section": "Chemistry",
          "text": "Match the following.\nList I: A) $\\mathrm{NaOH}$ &nbsp; B) $\\mathrm{Na_2CO_3\\cdot10H_2O}$ &nbsp; C) $\\mathrm{CaO}$ &nbsp; D) $\\mathrm{Ca(OH)_2}$\nList II: I) Slaked lime: whitewashing and neutralising acidic soil &nbsp; II) Caustic soda: soap, paper and chemical industries &nbsp; III) Quicklime: mortar, steel flux and cement manufacture &nbsp; IV) Washing soda: laundering and glass manufacture",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-II, C-I, D-III"
            },
            {
              "id": "B",
              "text": "A-II, B-IV, C-III, D-I"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "D",
              "text": "A-II, B-I, C-IV, D-III"
            }
          ],
          "correct": "B",
          "explanation": "[s-Block Elements] Standard names/uses: $\\mathrm{NaOH}$ caustic soda; decahydrate washing soda; $\\mathrm{CaO}$ quicklime (cement, flux, mortar); $\\mathrm{Ca(OH)_2}$ slaked lime.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-151",
          "section": "Chemistry",
          "text": "Which statements about diagonal similarities are correct?\nI) $\\mathrm{BeO}$ is amphoteric, like $\\mathrm{Al_2O_3}$\nII) $\\mathrm{BeCl_2}$ is covalent and bridged in the vapour phase, like $\\mathrm{AlCl_3}$\nIII) Lithium burns in nitrogen forming lithium nitride directly, like magnesium\nIV) $\\mathrm{Li^+}$ and $\\mathrm{Mg^{2+}}$ have the same charge and the same size",
          "options": [
            {
              "id": "A",
              "text": "II, III and IV only"
            },
            {
              "id": "B",
              "text": "I, II, III and IV"
            },
            {
              "id": "C",
              "text": "I, II and III only"
            },
            {
              "id": "D",
              "text": "I, II and IV only"
            }
          ],
          "correct": "C",
          "explanation": "[s-Block Elements] I–III are the textbook Be–Al and Li–Mg diagonal resemblances. IV is false: Li$^+$ and Mg$^{2+}$ differ in charge (their ionic sizes are merely similar, which is part of the diagonal effect).",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-152",
          "section": "Chemistry",
          "text": "Which of the following statements are correct?\nI) CFCs are long-lived, high-global-warming-potential gases that also destroy stratospheric ozone\nII) $\\mathrm{CO_2}$ is the largest overall contributor to warming mainly because of its large emissions from fossil-fuel burning\nIII) Tropospheric ozone is both a pollutant and a short-lived greenhouse gas\nIV) $\\mathrm{N_2}$ is a major greenhouse gas",
          "options": [
            {
              "id": "A",
              "text": "I, II and III only"
            },
            {
              "id": "B",
              "text": "I, II and IV only"
            },
            {
              "id": "C",
              "text": "I, II, III and IV"
            },
            {
              "id": "D",
              "text": "II, III and IV only"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] I, II, III are correct. IV is false: $\\mathrm{N_2}$ (homonuclear diatomic, no dipole) does not absorb infrared radiation appreciably and is not a significant greenhouse gas.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "w11-chem-153",
          "section": "Chemistry",
          "text": "Match the following pollutants.\nList I: A) $\\mathrm{SO_2}$ &nbsp; B) Oxides of nitrogen ($\\mathrm{NO_x}$) &nbsp; C) $\\mathrm{CO}$ &nbsp; D) $\\mathrm{CO_2}$\nList II: I) Binds haemoglobin far more strongly than $\\mathrm{O_2}$, causing suffocation &nbsp; II) Principal product of fossil-fuel combustion; drives global warming &nbsp; III) Coal-burning effluent; forms acid rain ($\\mathrm{H_2SO_4}$) &nbsp; IV) Vehicle exhaust; key ingredient of photochemical smog and acid rain ($\\mathrm{HNO_3}$)",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-IV, C-III, D-I"
            },
            {
              "id": "B",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "D",
              "text": "A-IV, B-III, C-II, D-I"
            }
          ],
          "correct": "B",
          "explanation": "[Environmental Chemistry] Standard environmental chemistry: $\\mathrm{SO_2}$ (acid rain), $\\mathrm{NO_x}$ (smog + nitric acid rain), $\\mathrm{CO}$ (haemoglobin poisoning), $\\mathrm{CO_2}$ (greenhouse effect).",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "w11-chem-154",
          "section": "Chemistry",
          "text": "Which of the following is a genuine green-chemistry practice?",
          "options": [
            {
              "id": "A",
              "text": "Using ever-larger amounts of $\\mathrm{CCl_4}$ as a solvent"
            },
            {
              "id": "B",
              "text": "Burning more coal to supply energy faster"
            },
            {
              "id": "C",
              "text": "Bleaching paper with $\\mathrm{H_2O_2}$ instead of $\\mathrm{Cl_2}$, avoiding dioxin formation"
            },
            {
              "id": "D",
              "text": "Discharging untreated industrial effluent into rivers"
            }
          ],
          "correct": "C",
          "explanation": "[Environmental Chemistry] Green chemistry seeks inherently safer, less polluting processes. $\\mathrm{H_2O_2}$ bleaching avoids chlorinated dioxins from $\\mathrm{Cl_2}$ bleaching; likewise liquid-$\\mathrm{CO_2}$ dry cleaning replaces perchloroethylene.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "w11-chem-155",
          "section": "Chemistry",
          "text": "Counting geometrical isomers separately, the total number of acyclic alkenes with molecular formula $\\mathrm{C_5H_{10}}$ is",
          "options": [
            {
              "id": "A",
              "text": "$3$"
            },
            {
              "id": "B",
              "text": "$9$"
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
          "correct": "C",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Structural acyclic alkenes: pent-1-ene, pent-2-ene, 2-methylbut-1-ene, 3-methylbut-1-ene, 2-methylbut-2-ene ($5$). Only pent-2-ene shows geometrical isomerism (cis/trans $+$1), giving $6$ in total.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w11-chem-156",
          "section": "Chemistry",
          "text": "The IUPAC name of $(\\mathrm{CH_3})_2\\mathrm{C{=}CHCH_3}$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$-methylbut-$1$-ene"
            },
            {
              "id": "B",
              "text": "$2,2$-dimethylpropene"
            },
            {
              "id": "C",
              "text": "$1,1$-dimethylpropene"
            },
            {
              "id": "D",
              "text": "$2$-methylbut-$2$-ene"
            }
          ],
          "correct": "D",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] The longest chain containing the double bond has $4$ carbons with the $\\mathrm{C=C}$ starting at carbon $2$ and a methyl substituent at carbon $2$: $2$-methylbut-$2$-ene.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-157",
          "section": "Chemistry",
          "text": "The correct order of stability of the carbocations $\\mathrm{CH_2{=}CH-CH_2^+}$ (allyl), $(\\mathrm{CH_3})_3\\mathrm{C^+}$ (tert), $(\\mathrm{CH_3})_2\\mathrm{CH^+}$ (sec) and $\\mathrm{CH_3CH_2^+}$ (primary) is",
          "options": [
            {
              "id": "A",
              "text": "primary $>$ sec $>$ tert $>$ allyl"
            },
            {
              "id": "B",
              "text": "tert $>$ allyl $>$ sec $>$ primary"
            },
            {
              "id": "C",
              "text": "allyl $>$ tert $>$ sec $>$ primary"
            },
            {
              "id": "D",
              "text": "allyl $>$ primary $>$ sec $>$ tert"
            }
          ],
          "correct": "C",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Allyl cation is resonance-stabilised ($+M$ delocalisation); alkyl cations are stabilised only by $+I$/hyperconjugation, increasing primary $<$ secondary $<$ tertiary. Hence allyl $>$ tert $>$ sec $>$ primary.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-158",
          "section": "Chemistry",
          "text": "Propyne is hydrated with dilute $\\mathrm{H_2SO_4/HgSO_4}$ (Kucherov reaction). The (main) product is",
          "options": [
            {
              "id": "A",
              "text": "propanal, $\\mathrm{CH_3CH_2CHO}$"
            },
            {
              "id": "B",
              "text": "acetone, $\\mathrm{CH_3COCH_3}$"
            },
            {
              "id": "C",
              "text": "propan-1-ol"
            },
            {
              "id": "D",
              "text": "$\\mathrm{CO_2+H_2O}$"
            }
          ],
          "correct": "B",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Markovnikov addition of water gives the enol $\\mathrm{CH_3-C(OH){=}CH_2}$, which tautomerises to the ketone acetone. (Terminal $\\mathrm{RC\\equiv CH}$ hydration generally gives methyl ketones.)",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-159",
          "section": "Chemistry",
          "text": "Benzene is first nitrated (conc. $\\mathrm{HNO_3/H_2SO_4}$) and the product is then brominated ($\\mathrm{Br_2/FeBr_3}$). The major product is",
          "options": [
            {
              "id": "A",
              "text": "$m$-bromonitrobenzene (1-bromo-3-nitrobenzene)"
            },
            {
              "id": "B",
              "text": "$o$-bromonitrobenzene"
            },
            {
              "id": "C",
              "text": "2,4-dibromonitrobenzene"
            },
            {
              "id": "D",
              "text": "$p$-bromonitrobenzene"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] $\\mathrm{-NO_2}$ is strongly deactivating and meta-directing: the second electrophilic substitution ($\\mathrm{Br^+}$) is forced meta to $\\mathrm{-NO_2}$, giving the $1,3$-product as the major isomer.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w11-chem-160",
          "section": "Chemistry",
          "text": "Match the following reactions.\nList I: A) Ethene $+\\mathrm{Br_2/CCl_4}$ &nbsp; B) Benzene $+\\mathrm{Cl_2/FeCl_3}$ &nbsp; C) Acetylene $+$ ammoniacal $\\mathrm{AgNO_3}$ &nbsp; D) Alkane $+\\mathrm{Cl_2}/h\\nu$\nList II: I) White precipitate of silver acetylide (acidic terminal H) &nbsp; II) Chlorobenzene by electrophilic substitution (HCl eliminated) &nbsp; III) 1,2-Dibromoethane; bromine colour discharged (addition) &nbsp; IV) Mixture of chlorinated alkanes by free-radical substitution",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-III, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-III, B-I, C-II, D-IV"
            },
            {
              "id": "C",
              "text": "A-I, B-IV, C-III, D-II"
            },
            {
              "id": "D",
              "text": "A-III, B-II, C-I, D-IV"
            }
          ],
          "correct": "D",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Alkenes decolourise bromine by addition; benzene undergoes electrophilic substitution with $\\mathrm{Cl_2/FeCl_3}$; terminal alkynes precipitate silver acetylide with ammoniacal $\\mathrm{AgNO_3}$; alkanes chlorinate by a free-radical chain under light.",
          "difficulty": "hard",
          "type": "match"
        }
      ]
    }
  ]
};

  var incoming = payload.exams || [];
  var existing = Array.isArray(window.BUNDLED_EXAMS.exams) ? window.BUNDLED_EXAMS.exams : [];
  var map = {};

  existing.forEach(function (exam) {
    if (exam && exam.id) map[String(exam.id)] = exam;
  });

  incoming.forEach(function (exam) {
    if (exam && exam.id) map[String(exam.id)] = exam;
  });

  window.BUNDLED_EXAMS.exams = Object.keys(map).map(function (id) {
    return map[id];
  });
})();
