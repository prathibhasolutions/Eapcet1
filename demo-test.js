(function () {
  window.BUNDLED_EXAMS = window.BUNDLED_EXAMS || { exams: [] };

  var payload = {
  "exams": [
    {
      "id": "demo-test",
      "title": "Demo Test",
      "date": "2026-12-20",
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
          "id": "demo-test-math-1",
          "section": "Mathematics",
          "text": "Let $A=\\begin{bmatrix}2&1&0\\\\0&2&1\\\\0&0&2\\end{bmatrix}$. (i) Write $A=2I+N$ and verify $N^2\\neq 0$, $N^3=0$. (ii) Compute $A^2$ and $A^3$ explicitly. (iii) Hence evaluate $A^3-6A^2+12A-8I$.",
          "options": [
            {
              "id": "A",
              "text": "$\\begin{bmatrix}0&0&0\\\\0&0&0\\\\0&0&0\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$I$"
            },
            {
              "id": "C",
              "text": "$8I$"
            },
            {
              "id": "D",
              "text": "$N^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $N=A-2I$ is nilpotent of index 3, so $(A-2I)^3=A^3-6A^2+12A-8I=0$. Also $A^2=\\begin{bmatrix}4&4&1\\\\0&4&4\\\\0&0&4\\end{bmatrix}$, $A^3=\\begin{bmatrix}8&12&6\\\\0&8&12\\\\0&0&8\\end{bmatrix}$, confirming the zero matrix.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-2",
          "section": "Mathematics",
          "text": "For $M=\\begin{bmatrix}1&2&1&2\\\\2&4&2&4\\\\1&3&2&4\\\\3&7&4&10\\end{bmatrix}$, apply $R_2\\!\\to R_2-2R_1$, $R_3\\!\\to R_3-R_1$, $R_4\\!\\to R_4-3R_1$ and reduce fully to row-echelon form. The rank of $M$ is",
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
              "text": "$1$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] Rows become $(1,2,1,2),(0,0,0,0),(0,1,1,2),(0,1,1,4)$. After swap and $R_4\\to R_4-R_3$ we get $(1,2,1,2),(0,1,1,2),(0,0,0,2),(0,0,0,0)$ — three nonzero independent rows, rank $3$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-3",
          "section": "Mathematics",
          "text": "For $A=\\begin{bmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{bmatrix}$, compute $|A|$, all nine cofactors, $\\operatorname{adj}(A)$ and $A^{-1}$. The sum of all entries of $A^{-1}$ is",
          "options": [
            {
              "id": "A",
              "text": "$1$"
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
              "text": "$-1$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $|A|=2$. $\\operatorname{adj}A=\\begin{bmatrix}6&-5&1\\\\-6&8&-2\\\\2&-3&1\\end{bmatrix}$, $A^{-1}=\\frac12\\operatorname{adj}A$. Entry sum $=\\frac12(2)=1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-4",
          "section": "Mathematics",
          "text": "Solve $x+2y+z=8,\\;2x+y+z=7,\\;3x-y+2z=7$ by Cramer's rule: evaluate $D,D_x,D_y,D_z$ (each as a $3\\times3$ determinant) and obtain $(x,y,z)$.",
          "options": [
            {
              "id": "A",
              "text": "$(1,2,3)$"
            },
            {
              "id": "B",
              "text": "$(2,1,3)$"
            },
            {
              "id": "C",
              "text": "$(1,3,2)$"
            },
            {
              "id": "D",
              "text": "$(2,3,1)$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $D=-4$, $D_x=-4$, $D_y=-8$, $D_z=-12$. Hence $x=1,y=2,z=3$ (verified in all three equations).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-5",
          "section": "Mathematics",
          "text": "Let $A=\\begin{bmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{bmatrix}$. (i) Compute $A^2$. (ii) Verify $A^2-4A-5I=0$. (iii) Find $A^{-1}$ using this identity.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{5}(A-4I)$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{1}{4}(A-5I)$"
            },
            {
              "id": "C",
              "text": "$A-4I$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{1}{5}(4I-A)$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $A^2=4A+5I$. Multiplying $A^2-4A-5I=0$ by $A^{-1}$ gives $A^{-1}=\\frac{1}{5}(A-4I)=\\frac{1}{5}\\begin{bmatrix}-3&2&2\\\\2&-3&2\\\\2&2&-3\\end{bmatrix}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-6",
          "section": "Mathematics",
          "text": "Let $A=\\begin{bmatrix}1&2&0\\\\0&1&2\\\\2&0&1\\end{bmatrix}$, $B=\\begin{bmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{bmatrix}$. Compute $AB,BA,AB-BA$ and then find $\\operatorname{tr}(AB-BA)$.",
          "options": [
            {
              "id": "A",
              "text": "$0$"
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
              "text": "$4$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $AB=\\begin{bmatrix}2&1&3\\\\2&2&1\\\\1&3&2\\end{bmatrix}$, $BA=\\begin{bmatrix}2&1&3\\\\3&2&1\\\\1&3&2\\end{bmatrix}$, $AB-BA=\\begin{bmatrix}0&0&0\\\\-1&0&0\\\\0&0&0\\end{bmatrix}$, trace $0$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-7",
          "section": "Mathematics",
          "text": "For $A=\\begin{bmatrix}1&1&1\\\\0&2&1\\\\0&0&3\\end{bmatrix}$, find $\\det(A)$, $\\operatorname{adj}(A)$, $A^{-1}$ and compute $\\det(A^{-1})+\\operatorname{tr}(A^{-1})$.",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{11}{6}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{4}{3}$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $\\det(A)=6$, $A^{-1}=\\begin{bmatrix}1&-1/2&-1/6\\\\0&1/2&-1/6\\\\0&0&1/3\\end{bmatrix}$. So $\\det(A^{-1})=1/6$, $\\operatorname{tr}(A^{-1})=11/6$, sum $2$.",
          "difficulty": "hard",
          "type": "multi-statement"
        },
        {
          "id": "demo-test-math-8",
          "section": "Mathematics",
          "text": "For $2x+y-z=8,\\;-3x-y+2z=-11,\\;-2x+y+2z=-3$, compute $D,D_1,D_2,D_3$ by Cramer's rule and hence find $x+y+z$.",
          "options": [
            {
              "id": "A",
              "text": "$4$"
            },
            {
              "id": "B",
              "text": "$5$"
            },
            {
              "id": "C",
              "text": "$3$"
            },
            {
              "id": "D",
              "text": "$6$"
            }
          ],
          "correct": "A",
          "explanation": "[Matrices] $D=-1, D_1=-2, D_2=-3, D_3=1$. Thus $x=2,y=3,z=-1$ and $x+y+z=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-9",
          "section": "Mathematics",
          "text": "Let $z_1=\\dfrac{(1+i)^3}{1-i}$ and $z_2=\\dfrac{(1-i)^2}{1+i}$. (i) Reduce $z_1,z_2$ to $a+ib$. (ii) Compute $z_1+z_2$. (iii) Find $|z_1+z_2|$.",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt{10}$"
            },
            {
              "id": "B",
              "text": "$2\\sqrt2$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$\\sqrt5$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $z_1=\\frac{-2+2i}{1-i}=-2$. $z_2=\\frac{-2i}{1+i}=-1-i$. So $z_1+z_2=-3-i$, $|z_1+z_2|=\\sqrt{10}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-10",
          "section": "Mathematics",
          "text": "If $|z-3+4i|=5$ and $z=x+iy$, (i) write the Cartesian locus and identify centre/radius, (ii) find distance of centre from origin, (iii) compute $|z|_{\\min}+|z|_{\\max}$.",
          "options": [
            {
              "id": "A",
              "text": "$10$"
            },
            {
              "id": "B",
              "text": "$15$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$20$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] Centre $(3,-4)$, radius $5$, distance of centre from origin $5$. Hence $|z|_{\\min}=0$, $|z|_{\\max}=10$, sum $10$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-11",
          "section": "Mathematics",
          "text": "Let $z=x+iy$ satisfy $\\left|\\frac{z-2}{z+2}\\right|=2$. (i) Convert to Cartesian form. (ii) Show it is a circle and find its centre and radius. The radius is.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{8}{3}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{4}{3}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{10}{3}$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $|z-2|^2=4|z+2|^2\\Rightarrow 3x^2+20x+3y^2+12=0\\Rightarrow (x+10/3)^2+y^2=64/9$. Radius $8/3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-12",
          "section": "Mathematics",
          "text": "If $\\omega\\neq1$ is a cube root of unity, evaluate $S_1=1+\\omega+\\omega^2$, $S_2=\\omega^{2025}+\\omega^{2026}+\\omega^{2027}$, $S_3=(1-\\omega+\\omega^2)(1+\\omega-\\omega^2)$ and find $S_1+S_2+S_3$.",
          "options": [
            {
              "id": "A",
              "text": "$4$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$-4$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $S_1=0$, $S_2=1+\\omega+\\omega^2=0$, $S_3=(-2\\omega)(-2\\omega^2)=4$. Total $4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-13",
          "section": "Mathematics",
          "text": "Compute $(1+i\\sqrt3)^{6}+(1-i\\sqrt3)^{6}$. (i) Write $1\\pm i\\sqrt3$ in polar form. (ii) Use De Moivre's theorem. (iii) Add.",
          "options": [
            {
              "id": "A",
              "text": "$128$"
            },
            {
              "id": "B",
              "text": "$-128$"
            },
            {
              "id": "C",
              "text": "$64$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "[Complex Numbers] $1+i\\sqrt3=2\\operatorname{cis}(\\pi/3)$. Sixth power $=64$. The conjugate gives $64$. Sum $128$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-14",
          "section": "Mathematics",
          "text": "If $z=\\cos\\theta+i\\sin\\theta$ with $\\theta=\\pi/6$, evaluate $\\dfrac{z^{4}-1}{z^{4}+1}$ by writing $z^{4}=\\cos4\\theta+i\\sin4\\theta$ and simplifying.",
          "options": [
            {
              "id": "A",
              "text": "$i\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$i/\\sqrt3$"
            },
            {
              "id": "C",
              "text": "$\\sqrt3$"
            },
            {
              "id": "D",
              "text": "$-i\\sqrt3$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] $\\frac{z^4-1}{z^4+1}=i\\tan(2\\theta)=i\\tan(\\pi/3)=i\\sqrt3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-15",
          "section": "Mathematics",
          "text": "Using De Moivre's theorem: (i) expand $(\\cos\\theta+i\\sin\\theta)^5$ by binomial theorem, (ii) compare real/imaginary parts with $\\cos5\\theta+i\\sin5\\theta$, (iii) eliminate $\\sin\\theta$ to express $\\cos5\\theta$ as a polynomial in $\\cos\\theta$ only. The resulting expression is",
          "options": [
            {
              "id": "A",
              "text": "$16\\cos^5\\theta-20\\cos^3\\theta+5\\cos\\theta$"
            },
            {
              "id": "B",
              "text": "$16\\cos^5\\theta+20\\cos^3\\theta-5\\cos\\theta$"
            },
            {
              "id": "C",
              "text": "$8\\cos^5\\theta-10\\cos^3\\theta+3\\cos\\theta$"
            },
            {
              "id": "D",
              "text": "$16\\cos^5\\theta-20\\cos^3\\theta-5\\cos\\theta$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] $\\cos5\\theta=\\Re[(\\cos\\theta+i\\sin\\theta)^5]=\\cos^5\\theta-10\\cos^3\\theta\\sin^2\\theta+5\\cos\\theta\\sin^4\\theta$. Put $\\sin^2\\theta=1-c^2$ ($c=\\cos\\theta$): $=c^5-10c^3(1-c^2)+5c(1-2c^2+c^4)=16c^5-20c^3+5c$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-16",
          "section": "Mathematics",
          "text": "Find all cube roots of $-8i$. (i) Write $-8i$ in polar form $8\\operatorname{cis}(-\\pi/2)$. (ii) Apply $z_k=2\\operatorname{cis}\\!\\left(\\frac{-\\pi/2+2k\\pi}{3}\\right)$ for $k=0,1,2$ and convert each to $a+ib$. (iii) Using $z_1+z_2+z_3=0$, compute $z_1^2+z_2^2+z_3^2$.",
          "options": [
            {
              "id": "A",
              "text": "$0$"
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
              "text": "$8$"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] Roots: $2\\operatorname{cis}(-\\pi/6)=\\sqrt3-i$, $2\\operatorname{cis}(\\pi/2)=2i$, $2\\operatorname{cis}(7\\pi/6)=-\\sqrt3-i$. Sum $0$. For $z^3+8i=0$, $e_1=0,e_2=0$, hence $z_1^2+z_2^2+z_3^2=e_1^2-2e_2=0$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-17",
          "section": "Mathematics",
          "text": "Match the following (with $z=\\cos\\theta+i\\sin\\theta$). Use De Moivre's theorem and simplify each identity before matching.\\nList I: A) $(\\cos\\theta+i\\sin\\theta)^n$ &nbsp; B) $z^n+\\dfrac{1}{z^n}$ &nbsp; C) $z^n-\\dfrac{1}{z^n}$ &nbsp; D) $(\\cos\\frac{\\pi}{5}+i\\sin\\frac{\\pi}{5})^{10}$\\nList II: I) $2\\cos n\\theta$ &nbsp; II) $1$ &nbsp; III) $\\cos n\\theta+i\\sin n\\theta$ &nbsp; IV) $2i\\sin n\\theta$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-IV, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-III, B-I, C-II, D-IV"
            }
          ],
          "correct": "A",
          "explanation": "[De Moivre's Theorem] A->III directly. $z^{-n}=\\cos n\\theta-i\\sin n\\theta$, so B->I, C->IV. D: angle $10\\pi/5=2\\pi$, so value $1$ (II).",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-18",
          "section": "Mathematics",
          "text": "How many 5-digit numbers divisible by 3 can be formed using digits $0,1,2,3,4,5$ without repetition? Steps: (i) note total digit-sum is $15$ and decide which single digit omission keeps sum divisible by 3, (ii) count arrangements for each admissible omission, (iii) subtract cases with leading zero. The total is",
          "options": [
            {
              "id": "A",
              "text": "$216$"
            },
            {
              "id": "B",
              "text": "$240$"
            },
            {
              "id": "C",
              "text": "$192$"
            },
            {
              "id": "D",
              "text": "$180$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] Admissible omissions: $0$ (sum 15) and $3$ (sum 12). Omit $0$: $5!=120$. Omit $3$: total $5!=120$ minus leading-zero cases $4!=24$, gives $96$. Total $=216$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-19",
          "section": "Mathematics",
          "text": "Find the number of arrangements of the letters of $MISSISSIPPI$ in which no two $S$'s are together. Steps: (i) count total letters and multiplicities ($M,IIII,SSSS,PP$), (ii) arrange the 7 non-$S$ letters, (iii) place 4 $S$'s into the gaps created.",
          "options": [
            {
              "id": "A",
              "text": "$7350$"
            },
            {
              "id": "B",
              "text": "$34650$"
            },
            {
              "id": "C",
              "text": "$33810$"
            },
            {
              "id": "D",
              "text": "$840$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] Non-$S$ letters $M,I,I,I,I,P,P$: arrangements $=7!/(4!2!)=105$. They create 8 gaps; choose 4 gaps for identical $S$'s: ${}^8C_4=70$. Total $=105\\times70=7350$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-20",
          "section": "Mathematics",
          "text": "Compute (i) $\\sum_{r=0}^{10}({}^{10}C_r)^2$ using identity $\\sum_{r=0}^{n}({}^{n}C_r)^2={}^{2n}C_n$ and (ii) $\\sum_{r=0}^{5}{}^{10}C_{2r}$ using $(1+1)^{10}$ and $(1-1)^{10}$. Report the ordered pair.",
          "options": [
            {
              "id": "A",
              "text": "$(184756,\\;512)$"
            },
            {
              "id": "B",
              "text": "$(1024,\\;512)$"
            },
            {
              "id": "C",
              "text": "$(184756,\\;256)$"
            },
            {
              "id": "D",
              "text": "$(92378,\\;512)$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] (i) ${}^{20}C_{10}=184756$. (ii) $2\\sum_{even}{}^{10}C_r=2^{10}=1024$, hence $512$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-21",
          "section": "Mathematics",
          "text": "From 6 men and 4 women a committee of 5 is to be formed with at least 2 women and at least 2 men. (i) List all valid $(women,men)$ splits. (ii) Compute combinations for each split. (iii) Add to get the total.",
          "options": [
            {
              "id": "A",
              "text": "$180$"
            },
            {
              "id": "B",
              "text": "$186$"
            },
            {
              "id": "C",
              "text": "$120$"
            },
            {
              "id": "D",
              "text": "$150$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] Splits: $(2W,3M)={}^4C_2{}^6C_3=6\\cdot20=120$; $(3W,2M)={}^4C_3{}^6C_2=4\\cdot15=60$. Total $=180$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-22",
          "section": "Mathematics",
          "text": "A convex polygon has 90 diagonals. (i) Solve $n(n-3)/2=90$ for $n$. (ii) Find number of triangles formed by its vertices. (iii) Find how many of these triangles use exactly one side of the polygon.",
          "options": [
            {
              "id": "A",
              "text": "$n=15$, $455$ triangles, $165$ one-side triangles"
            },
            {
              "id": "B",
              "text": "$n=15$, $455$, $150$"
            },
            {
              "id": "C",
              "text": "$n=12$, $220$, $96$"
            },
            {
              "id": "D",
              "text": "$n=15$, $455$, $195$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] $n^2-3n-180=0\\Rightarrow n=15$. Triangles $={}^{15}C_3=455$. Exactly one side: pick a side (15) and a third vertex not adjacent to it ($15-4=11$), so $15\\times11=165$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-23",
          "section": "Mathematics",
          "text": "Find the rank of the word $RACHIT$ when all its letters are arranged in dictionary order (letters $A,C,H,I,R,T$). Show the count contributed by each prefix step until $RACHIT$ is reached.",
          "options": [
            {
              "id": "A",
              "text": "$481$"
            },
            {
              "id": "B",
              "text": "$480$"
            },
            {
              "id": "C",
              "text": "$482$"
            },
            {
              "id": "D",
              "text": "$479$"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] Letters before $R$ are $A,C,H,I$ (4 letters): $4\\times5!=480$ words. Next letters match $R,A,C,H,I,T$ in order, so $RACHIT$ is the next word. Rank $=481$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-24",
          "section": "Mathematics",
          "text": "Match the following. Compute each value before matching.\\nList I: A) Onto functions from a 4-element set to a 3-element set &nbsp; B) Derangement $D_4$ &nbsp; C) ${}^{10}C_3+{}^{10}C_4$ &nbsp; D) Number of divisors of $360$\\nList II: I) $330$ &nbsp; II) $36$ &nbsp; III) $24$ &nbsp; IV) $9$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-IV, C-I, D-III"
            },
            {
              "id": "B",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "C",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "D",
              "text": "A-IV, B-II, C-I, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Permutations & Combinations] A: $3^4-3\\cdot2^4+3=36$. B: $D_4=9$. C: Pascal identity ${}^{11}C_4=330$. D: $360=2^3\\cdot3^2\\cdot5^1\\Rightarrow 4\\cdot3\\cdot2=24$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-25",
          "section": "Mathematics",
          "text": "Resolve $\\dfrac{3x^2+5x+1}{(x+1)(x^2+2x+2)}$ into partial fractions $\\dfrac{A}{x+1}+\\dfrac{Bx+C}{x^2+2x+2}$. (i) Clear denominators to get an identity in $x$. (ii) Substitute $x=-1$ to find $A$. (iii) Compare coefficients of $x^2$ and constants to find $B,C$. Then compute $A+B+C$.",
          "options": [
            {
              "id": "A",
              "text": "$6$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$3$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] $3x^2+5x+1=A(x^2+2x+2)+(Bx+C)(x+1)$. $x=-1\\Rightarrow -1=A$. Coeff of $x^2$: $3=A+B\\Rightarrow B=4$. Constant: $1=2A+C\\Rightarrow C=3$. Hence $A+B+C=6$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-26",
          "section": "Mathematics",
          "text": "Decompose $\\dfrac{2x^2+3x+4}{(x-1)(x^2+2)}$ into $\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^2+2}$. (i) Clear denominators. (ii) Put $x=1$ to get $A$. (iii) Compare coefficients of $x^2$ and constant term to get $B,C$. Evaluate $A-B+C$.",
          "options": [
            {
              "id": "A",
              "text": "$6$"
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
              "text": "$5$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] $2x^2+3x+4=A(x^2+2)+(Bx+C)(x-1)$. $x=1\\Rightarrow 9=3A\\Rightarrow A=3$. $x^2$: $2=A+B\\Rightarrow B=-1$. Constant: $4=2A-C\\Rightarrow C=2$. So $A-B+C=3-(-1)+2=6$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-27",
          "section": "Mathematics",
          "text": "If $\\dfrac{x^2+1}{(x+1)(x+2)(x+3)}=\\dfrac{A}{x+1}+\\dfrac{B}{x+2}+\\dfrac{C}{x+3}$, determine $A,B,C$ by the cover-up (Heaviside) method and then compute $A+2B+3C$.",
          "options": [
            {
              "id": "A",
              "text": "$6$"
            },
            {
              "id": "B",
              "text": "$5$"
            },
            {
              "id": "C",
              "text": "$7$"
            },
            {
              "id": "D",
              "text": "$4$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] $A=\\frac{(-1)^2+1}{( -1+2)(-1+3)}=\\frac{2}{2}=1$. $B=\\frac{(-2)^2+1}{(-2+1)(-2+3)}=\\frac{5}{-1}=-5$. $C=\\frac{(-3)^2+1}{(-3+1)(-3+2)}=\\frac{10}{2}=5$. Thus $A+2B+3C=1-10+15=6$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-28",
          "section": "Mathematics",
          "text": "Resolve $\\dfrac{2x+3}{(x+1)^2(x-1)}$ into $\\dfrac{A}{x-1}+\\dfrac{B}{x+1}+\\dfrac{D}{(x+1)^2}$. (i) Find $A$ using $x=1$. (ii) Find $D$ using $x=-1$. (iii) Compare coefficient of $x^2$ to find $B$. Then compute $A^2+B^2+D^2$.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{27}{8}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{9}{4}$"
            },
            {
              "id": "C",
              "text": "$3$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{7}{2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Partial Fractions] $2x+3=A(x+1)^2+B(x-1)(x+1)+D(x-1)$. $x=1\\Rightarrow 5=4A\\Rightarrow A=5/4$. $x=-1\\Rightarrow 1=-2D\\Rightarrow D=-1/2$. $x^2$ coeff: $0=A+B\\Rightarrow B=-5/4$. $A^2+B^2+D^2=25/16+25/16+1/4=54/16=27/8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-29",
          "section": "Mathematics",
          "text": "Evaluate $\\sin 20^\\circ\\sin 40^\\circ\\sin 60^\\circ\\sin 80^\\circ$. Steps: (i) use identity $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta)=\\frac14\\sin3\\theta$ with $\\theta=20^\\circ$, (ii) compute $\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ$, (iii) multiply by $\\sin60^\\circ$ to get the final value.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{3}{16}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{1}{16}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt3}{8}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{3}{8}$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] $\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ=\\frac14\\sin60^\\circ=\\frac{\\sqrt3}{8}$. Then product $=\\frac{\\sqrt3}{8}\\cdot\\frac{\\sqrt3}{2}=3/16$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-30",
          "section": "Mathematics",
          "text": "If $\\cos x+\\cos y=\\frac32$ and $\\sin x+\\sin y=\\frac12$, (i) apply sum-to-product formulas to both equations, (ii) divide to obtain $\\tan\\frac{x+y}{2}$, (iii) also compute $\\cos(x-y)$ from the sum of squares. The value of $\\tan\\frac{x+y}{2}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac13$"
            },
            {
              "id": "B",
              "text": "$3$"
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
          "correct": "A",
          "explanation": "[Trigonometry] $\\cos x+\\cos y=2\\cos\\frac{x+y}{2}\\cos\\frac{x-y}{2}=3/2$, $\\sin x+\\sin y=2\\sin\\frac{x+y}{2}\\cos\\frac{x-y}{2}=1/2$. Dividing gives $\\tan\\frac{x+y}{2}=1/3$. Also $4\\cos^2\\frac{x-y}{2}=9/4+1/4=10/4$, so $\\cos(x-y)=1/4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-31",
          "section": "Mathematics",
          "text": "Solve $2\\sin^2\\theta - 3\\sin\\theta + 1=0$ for $\\theta\\in[0,2\\pi]$. (i) Factor the quadratic in $\\sin\\theta$. (ii) Solve each factor. (iii) List all solutions in $[0,2\\pi]$ and find their sum.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{3\\pi}{2}$"
            },
            {
              "id": "B",
              "text": "$\\pi$"
            },
            {
              "id": "C",
              "text": "$2\\pi$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{5\\pi}{6}$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] $(2\\sin\\theta-1)(\\sin\\theta-1)=0\\Rightarrow \\sin\\theta=1/2$ or $1$. Solutions: $\\pi/6,\\;5\\pi/6,\\;\\pi/2$. Sum $=\\pi/6+5\\pi/6+\\pi/2=3\\pi/2$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-math-32",
          "section": "Mathematics",
          "text": "Compute $S=\\tan^{-1}\\!\\left(\\frac{1}{2}\\right)+\\tan^{-1}\\!\\left(\\frac{1}{5}\\right)+\\tan^{-1}\\!\\left(\\frac{1}{8}\\right)$ stepwise. (i) Combine first two using $\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right)$. (ii) Add the third term. The value of $S$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{\\pi}{4}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\pi}{3}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\pi}{6}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{\\pi}{2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] First two: $\\tan^{-1}\\!\\left(\\frac{7/10}{9/10}\\right)=\\tan^{-1}(7/9)$. Then $\\tan^{-1}(7/9)+\\tan^{-1}(1/8)=\\tan^{-1}\\!\\left(\\frac{65/72}{65/72}\\right)=\\tan^{-1}(1)=\\pi/4$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-33",
          "section": "Mathematics",
          "text": "Let $f(\\theta)=3\\sin\\theta+4\\cos\\theta+5$. (i) Write $3\\sin\\theta+4\\cos\\theta=R\\sin(\\theta+\\alpha)$ and find $R,\\alpha$. (ii) Hence determine the maximum and minimum of $f(\\theta)$. (iii) State one $\\theta$ where maximum occurs.",
          "options": [
            {
              "id": "A",
              "text": "Max $10$, Min $0$, at $\\theta=\\tan^{-1}(3/4)$"
            },
            {
              "id": "B",
              "text": "Max $10$, Min $0$, at $\\theta=\\tan^{-1}(4/3)$"
            },
            {
              "id": "C",
              "text": "Max $5$, Min $-5$, at $\\theta=\\tan^{-1}(3/4)$"
            },
            {
              "id": "D",
              "text": "Max $12$, Min $-2$, at $\\theta=\\pi/4$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] $R=5$, $\\alpha=\\tan^{-1}(4/3)$ (since $\\cos\\alpha=3/5,\\sin\\alpha=4/5$). So $f=5\\sin(\\theta+\\alpha)+5\\in[0,10]$. Max at $\\theta+\\alpha=\\pi/2\\Rightarrow\\theta=\\pi/2-\\alpha=\\tan^{-1}(3/4)$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-34",
          "section": "Mathematics",
          "text": "If $\\tanh x=\\frac{1}{2}$, (i) use $\\cosh^2x-\\sinh^2x=1$ with $\\tanh x=\\sinh x/\\cosh x$ to find $\\sinh x,\\cosh x$, (ii) compute $\\sinh(2x)=2\\sinh x\\cosh x$, (iii) compute $\\cosh(2x)=\\cosh^2x+\\sinh^2x$. The value of $\\cosh(2x)$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{5}{3}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{4}{3}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{7}{3}$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] Let $\\cosh x=2k,\\sinh x=k$. Then $4k^2-k^2=1\\Rightarrow k=1/\\sqrt3$. $\\sinh2x=4/3$, $\\cosh2x=4/3+1/3=5/3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-35",
          "section": "Mathematics",
          "text": "In $\\triangle ABC$, $a=13,b=14,c=15$. (i) Compute semi-perimeter $s$. (ii) Compute area $\\Delta$ by Heron's formula. (iii) Compute circumradius $R=abc/(4\\Delta)$ and inradius $r=\\Delta/s$. The value of $R+r$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{97}{8}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{65}{8}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{81}{8}$"
            },
            {
              "id": "D",
              "text": "$12$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] $s=21$, $\\Delta=\\sqrt{21\\cdot8\\cdot7\\cdot6}=84$. $R=\\frac{13\\cdot14\\cdot15}{336}=\\frac{65}{8}$. $r=84/21=4$. $R+r=65/8+32/8=97/8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-36",
          "section": "Mathematics",
          "text": "In $\\triangle ABC$, $a=13,b=14,c=15$. (i) Compute $\\cos A$ and $\\cos B$ by cosine rule. (ii) Verify projection rule $a\\cos B+b\\cos A=c$. (iii) State the value of $a\\cos B+b\\cos A$.",
          "options": [
            {
              "id": "A",
              "text": "$15$"
            },
            {
              "id": "B",
              "text": "$14$"
            },
            {
              "id": "C",
              "text": "$13$"
            },
            {
              "id": "D",
              "text": "$12$"
            }
          ],
          "correct": "A",
          "explanation": "[Trigonometry] $\\cos A=(b^2+c^2-a^2)/(2bc)=(196+225-169)/420=3/5$. $\\cos B=(a^2+c^2-b^2)/(2ac)=(169+225-196)/390=33/65$. Then $a\\cos B+b\\cos A=13\\cdot33/65+14\\cdot3/5=33/5+42/5=75/5=15=c$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-37",
          "section": "Mathematics",
          "text": "Let $\\bar a=\\hat i+2\\hat j+2\\hat k$, $\\bar b=3\\hat i-2\\hat j+\\hat k$. (i) Compute $\\bar a\\cdot\\bar b$, $|\\bar a|$, $|\\bar b|$ and hence $\\cos\\theta$. (ii) Compute $\\bar a\\times\\bar b$. (iii) Verify Lagrange's identity $|\\bar a\\times\\bar b|^2=|\\bar a|^2|\\bar b|^2-(\\bar a\\cdot\\bar b)^2$.",
          "options": [
            {
              "id": "A",
              "text": "$\\bar a\\times\\bar b=6\\hat i+5\\hat j-8\\hat k$ and $\\cos\\theta=\\dfrac{1}{3\\sqrt{14}}$"
            },
            {
              "id": "B",
              "text": "$\\bar a\\times\\bar b=6\\hat i-5\\hat j-8\\hat k$ and $\\cos\\theta=\\dfrac{1}{\\sqrt{14}}$"
            },
            {
              "id": "C",
              "text": "$\\bar a\\times\\bar b=6\\hat i+5\\hat j+8\\hat k$ and $\\cos\\theta=\\dfrac{1}{3}$"
            },
            {
              "id": "D",
              "text": "$\\bar a\\times\\bar b=-6\\hat i+5\\hat j-8\\hat k$ and $\\cos\\theta=\\dfrac{1}{3\\sqrt{14}}$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] $\\bar a\\cdot\\bar b=3-4+2=1$, $|\\bar a|=3$, $|\\bar b|=\\sqrt{14}$, $\\cos\\theta=1/(3\\sqrt{14})$. $\\bar a\\times\\bar b=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\1&2&2\\\\3&-2&1\\end{vmatrix}=6\\hat i+5\\hat j-8\\hat k$. Then $|\\bar a\\times\\bar b|^2=125$ and $9\\cdot14-1=125$, verified.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-38",
          "section": "Mathematics",
          "text": "Find the shortest distance between the skew lines $\\bar r=(\\hat i+2\\hat j+3\\hat k)+\\lambda(2\\hat i+3\\hat j+4\\hat k)$ and $\\bar r=(2\\hat i+4\\hat j+5\\hat k)+\\mu(3\\hat i+4\\hat j+5\\hat k)$. Steps: (i) identify $\\bar a_1,\\bar a_2,\\bar b_1,\\bar b_2$, (ii) compute $\\bar b_1\\times\\bar b_2$, (iii) compute $(\\bar a_2-\\bar a_1)\\cdot(\\bar b_1\\times\\bar b_2)$ and divide by $|\\bar b_1\\times\\bar b_2|$.",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{\\sqrt6}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{1}{\\sqrt3}$"
            },
            {
              "id": "C",
              "text": "$\\sqrt6$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2}{\\sqrt6}$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] $\\bar a_2-\\bar a_1=(1,2,2)$. $\\bar b_1\\times\\bar b_2=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\2&3&4\\\\3&4&5\\end{vmatrix}=(-1,2,-1)$. Numerator $=| -1+4-2|=1$. Denominator $=\\sqrt{6}$. Distance $=1/\\sqrt6$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-39",
          "section": "Mathematics",
          "text": "For $\\bar a=2\\hat i+\\hat j-\\hat k$, $\\bar b=\\hat i-2\\hat j+\\hat k$, $\\bar c=\\hat i+\\hat j+\\hat k$: (i) compute $\\bar b\\times\\bar c$, (ii) compute scalar triple product $[\\bar a\\;\\bar b\\;\\bar c]$ and decide coplanarity, (iii) compute $\\bar a\\times(\\bar b\\times\\bar c)$.",
          "options": [
            {
              "id": "A",
              "text": "$[\\bar a\\;\\bar b\\;\\bar c]=-9$ and $\\bar a\\times(\\bar b\\times\\bar c)=3\\hat i-3\\hat j+3\\hat k$"
            },
            {
              "id": "B",
              "text": "$[\\bar a\\;\\bar b\\;\\bar c]=0$ and $\\bar a\\times(\\bar b\\times\\bar c)=\\bar0$"
            },
            {
              "id": "C",
              "text": "$[\\bar a\\;\\bar b\\;\\bar c]=-9$ and $\\bar a\\times(\\bar b\\times\\bar c)=-3\\hat i+3\\hat j-3\\hat k$"
            },
            {
              "id": "D",
              "text": "$[\\bar a\\;\\bar b\\;\\bar c]=9$ and $\\bar a\\times(\\bar b\\times\\bar c)=3\\hat i-3\\hat j+3\\hat k$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] $\\bar b\\times\\bar c=(-3,0,3)$. $[\\bar a\\;\\bar b\\;\\bar c]=2(-3)+1(0)+(-1)(3)=-9\\neq0$ (not coplanar). $\\bar a\\times(\\bar b\\times\\bar c)=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\2&1&-1\\\\-3&0&3\\end{vmatrix}=3\\hat i-3\\hat j+3\\hat k$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-40",
          "section": "Mathematics",
          "text": "Find the equation of the plane passing through $(1,2,3)$, $(2,3,1)$ and $(3,1,2)$. Steps: (i) form two direction vectors in the plane, (ii) compute their cross product to get normal, (iii) write plane equation and compute its perpendicular distance from origin.",
          "options": [
            {
              "id": "A",
              "text": "$x+y+z=6$, distance $2\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$x+y+z=6$, distance $\\sqrt3$"
            },
            {
              "id": "C",
              "text": "$x-y+z=2$, distance $2/\\sqrt3$"
            },
            {
              "id": "D",
              "text": "$x+y+z=6$, distance $6$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] Directions $(1,1,-2),(2,-1,-1)$. Normal $=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\1&1&-2\\\\2&-1&-1\\end{vmatrix}=(-3,-3,-3)\\parallel (1,1,1)$. Plane: $x+y+z=6$. Distance from origin $=6/\\sqrt3=2\\sqrt3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-41",
          "section": "Mathematics",
          "text": "Let $\\bar a=\\hat i+2\\hat j+3\\hat k$, $\\bar b=2\\hat i-\\hat j+\\hat k$, $\\bar c=3\\hat i+2\\hat j-\\hat k$. (i) Compute $\\bar a\\times\\bar b$. (ii) Compute scalar triple product $(\\bar a\\times\\bar b)\\cdot\\bar c$. (iii) State the volume of the parallelepiped formed by $\\bar a,\\bar b,\\bar c$.",
          "options": [
            {
              "id": "A",
              "text": "$30$, volume $30$"
            },
            {
              "id": "B",
              "text": "$-30$, volume $30$"
            },
            {
              "id": "C",
              "text": "$24$, volume $24$"
            },
            {
              "id": "D",
              "text": "$0$, volume $0$"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] $\\bar a\\times\\bar b=(5,5,-5)$. Scalar triple product $=5*3+5*2+(-5)*(-1)=30$. Volume $=|30|=30$ cubic units.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-math-42",
          "section": "Mathematics",
          "text": "Match the following vector identities/quantities (assume $\\bar b\\neq\\bar0$).\\nList I: A) $\\bar a\\cdot(\\bar b\\times\\bar c)$ &nbsp; B) $\\bar a\\times(\\bar b\\times\\bar c)$ &nbsp; C) Projection of $\\bar a$ on $\\bar b$ &nbsp; D) $|\\bar a\\times\\bar b|$\\nList II: I) $(\\bar a\\cdot\\bar c)\\bar b-(\\bar a\\cdot\\bar b)\\bar c$ &nbsp; II) Area of parallelogram with sides $\\bar a,\\bar b$ &nbsp; III) Scalar triple product &nbsp; IV) $\\dfrac{\\bar a\\cdot\\bar b}{|\\bar b|}$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-IV, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-II, B-I, C-IV, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Vector Algebra] A is scalar triple product (III). B is vector triple product identity (I). C is scalar projection (IV). D is parallelogram area (II).",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-43",
          "section": "Mathematics",
          "text": "A bag contains 5 red, 4 blue and 3 green balls (12 balls total, all distinct by color count). Two balls are drawn one after another without replacement. (i) Find $P(\\text{1st red})$. (ii) Find $P(\\text{2nd red}\\mid \\text{1st red})$. (iii) Hence find probability both are red. (iv) Also compute probability both are of the same color as $P(RR)+P(BB)+P(GG)$.",
          "options": [
            {
              "id": "A",
              "text": "$P(RR)=\\dfrac{5}{33},\\;P(\\text{same color})=\\dfrac{19}{66}$"
            },
            {
              "id": "B",
              "text": "$P(RR)=\\dfrac{5}{14},\\;P(\\text{same color})=\\dfrac{19}{66}$"
            },
            {
              "id": "C",
              "text": "$P(RR)=\\dfrac{5}{33},\\;P(\\text{same color})=\\dfrac{1}{3}$"
            },
            {
              "id": "D",
              "text": "$P(RR)=\\dfrac{25}{144},\\;P(\\text{same color})=\\dfrac{19}{66}$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P(RR)=\\frac{5}{12}\\cdot\\frac{4}{11}=\\frac{20}{132}=\\frac{5}{33}$. $P(BB)=\\frac{4}{12}\\cdot\\frac{3}{11}=\\frac{12}{132}$, $P(GG)=\\frac{3}{12}\\cdot\\frac{2}{11}=\\frac{6}{132}$. Same color $=\\frac{38}{132}=\\frac{19}{66}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-44",
          "section": "Mathematics",
          "text": "Let $P(A)=0.5, P(B)=0.4, P(A\\cap B)=0.2$. (i) Compute $P(A\\cup B)$. (ii) Compute $P(A\\mid B)$ and $P(B\\mid A)$. (iii) Check whether $A,B$ are independent and whether they are mutually exclusive. (iv) Compute $P(A^c\\cap B^c)$.",
          "options": [
            {
              "id": "A",
              "text": "$P(A\\cup B)=0.7,\\;P(A\\mid B)=0.5,\\;A,B$ independent but not mutually exclusive, $P(A^c\\cap B^c)=0.3$"
            },
            {
              "id": "B",
              "text": "$P(A\\cup B)=0.9,\\;P(A\\mid B)=0.5,\\;A,B$ independent, $P(A^c\\cap B^c)=0.1$"
            },
            {
              "id": "C",
              "text": "$P(A\\cup B)=0.7,\\;P(A\\mid B)=0.4,\\;A,B$ not independent, $P(A^c\\cap B^c)=0.3$"
            },
            {
              "id": "D",
              "text": "$P(A\\cup B)=0.7,\\;P(A\\mid B)=0.5,\\;A,B$ mutually exclusive, $P(A^c\\cap B^c)=0.3$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P(A\\cup B)=0.5+0.4-0.2=0.7$. $P(A\\mid B)=0.2/0.4=0.5=P(A)$ and $P(B\\mid A)=0.2/0.5=0.4=P(B)$, so independent. Not mutually exclusive since $P(A\\cap B)\\neq0$. $P(A^c\\cap B^c)=1-P(A\\cup B)=0.3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-45",
          "section": "Mathematics",
          "text": "A fair die is thrown twice. Let $X$ be the sum of the two numbers. (i) List all ordered pairs giving $X=7$ and hence find $P(X=7)$. (ii) Find $P(X=8)$. (iii) Compute $P(X=7\\mid X\\text{ is odd})$. (iv) Find $E[X]$ using symmetry.",
          "options": [
            {
              "id": "A",
              "text": "$P(X=7)=\\dfrac{1}{6},\\;P(X=8)=\\dfrac{5}{36},\\;P(X=7\\mid X\\text{ odd})=\\dfrac{1}{3},\\;E[X]=7$"
            },
            {
              "id": "B",
              "text": "$P(X=7)=\\dfrac{1}{6},\\;P(X=8)=\\dfrac{1}{9},\\;P(X=7\\mid X\\text{ odd})=\\dfrac{1}{3},\\;E[X]=7$"
            },
            {
              "id": "C",
              "text": "$P(X=7)=\\dfrac{5}{36},\\;P(X=8)=\\dfrac{5}{36},\\;P(X=7\\mid X\\text{ odd})=\\dfrac{1}{3},\\;E[X]=6$"
            },
            {
              "id": "D",
              "text": "$P(X=7)=\\dfrac{1}{6},\\;P(X=8)=\\dfrac{5}{36},\\;P(X=7\\mid X\\text{ odd})=\\dfrac{1}{2},\\;E[X]=7$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $X=7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ so $6/36=1/6$. $X=8$: 5 pairs so $5/36$. Sum odd with prob $1/2$ and $X=7$ is odd: $P= (1/6)/(1/2)=1/3$. $E[X]=E[X_1]+E[X_2]=3.5+3.5=7$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-46",
          "section": "Mathematics",
          "text": "For a binomial random variable $X\\sim B(n,p)$ with mean $6$ and variance $4$: (i) write equations $np=6$, $np(1-p)=4$. (ii) Solve for $p$ and $n$. (iii) Compute $P(X=0)=(1-p)^n$. (iv) Compute $P(X=1)$.",
          "options": [
            {
              "id": "A",
              "text": "$n=18,p=\\dfrac13,\\;P(X=0)=\\left(\\dfrac23\\right)^{18},\\;P(X=1)=9\\left(\\dfrac23\\right)^{17}$"
            },
            {
              "id": "B",
              "text": "$n=18,p=\\dfrac23,\\;P(X=0)=\\left(\\dfrac13\\right)^{18},\\;P(X=1)=9\\left(\\dfrac13\\right)^{17}$"
            },
            {
              "id": "C",
              "text": "$n=12,p=\\dfrac12,\\;P(X=0)=\\left(\\dfrac12\\right)^{12},\\;P(X=1)=12\\left(\\dfrac12\\right)^{12}$"
            },
            {
              "id": "D",
              "text": "$n=18,p=\\dfrac13,\\;P(X=0)=\\left(\\dfrac13\\right)^{18},\\;P(X=1)=6\\left(\\dfrac23\\right)^{17}$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $1-p=4/6=2/3\\Rightarrow p=1/3, n=18$. $P(X=0)=(2/3)^{18}$. $P(X=1)={}^{18}C_1(1/3)(2/3)^{17}=9(2/3)^{17}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-47",
          "section": "Mathematics",
          "text": "Three coins are tossed simultaneously. Let $X$ be the number of heads. (i) Write the sample space and the distribution of $X$. (ii) Compute $E[X]$. (iii) Compute $E[X^2]$ and $\\operatorname{Var}(X)$. (iv) Verify $\\operatorname{Var}(X)=np(1-p)$ with $n=3,p=1/2$.",
          "options": [
            {
              "id": "A",
              "text": "$E[X]=\\dfrac{3}{2},\\;\\operatorname{Var}(X)=\\dfrac{3}{4}$"
            },
            {
              "id": "B",
              "text": "$E[X]=\\dfrac{3}{2},\\;\\operatorname{Var}(X)=\\dfrac{3}{2}$"
            },
            {
              "id": "C",
              "text": "$E[X]=1,\\;\\operatorname{Var}(X)=\\dfrac{3}{4}$"
            },
            {
              "id": "D",
              "text": "$E[X]=2,\\;\\operatorname{Var}(X)=1$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P(0)=1/8,P(1)=3/8,P(2)=3/8,P(3)=1/8$. $E[X]=0+3/8+6/8+3/8=12/8=3/2$. $E[X^2]=0+3/8+12/8+9/8=24/8=3$. $\\operatorname{Var}=3-9/4=3/4=np(1-p)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-48",
          "section": "Mathematics",
          "text": "A factory has machines $M_1,M_2,M_3$ producing $25\\%,35\\%,40\\%$ of items with defect rates $5\\%,4\\%,2\\%$ respectively. (i) Compute total probability of a defective item $P(D)$. (ii) Using Bayes' theorem compute $P(M_1\\mid D),P(M_2\\mid D),P(M_3\\mid D)$. (iii) Which machine is most likely responsible for a defective item?",
          "options": [
            {
              "id": "A",
              "text": "$P(D)=0.0345$, most likely $M_2$ with $P(M_2\\mid D)=\\dfrac{28}{69}$"
            },
            {
              "id": "B",
              "text": "$P(D)=0.0345$, most likely $M_1$ with $P(M_1\\mid D)=\\dfrac{25}{69}$"
            },
            {
              "id": "C",
              "text": "$P(D)=0.045$, most likely $M_3$"
            },
            {
              "id": "D",
              "text": "$P(D)=0.0345$, most likely $M_2$ with $P(M_2\\mid D)=\\dfrac{14}{69}$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P(D)=0.25*0.05+0.35*0.04+0.40*0.02=0.0125+0.014+0.008=0.0345$. $P(M_1\\mid D)=0.0125/0.0345=25/69$, $P(M_2\\mid D)=0.014/0.0345=28/69$, $P(M_3\\mid D)=0.008/0.0345=16/69$. Largest is $M_2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-49",
          "section": "Mathematics",
          "text": "Match the following probability statements.\\nList I: A) For any events $A,B$, $P(A\\cup B)$ &nbsp; B) If $A,B$ independent &nbsp; C) For $X\\sim B(n,p)$ &nbsp; D) Bayes theorem $P(A_i\\mid B)$\\nList II: I) $P(A)P(B)$ equals $P(A\\cap B)$ &nbsp; II) $P(A)+P(B)-P(A\\cap B)$ &nbsp; III) $\\dfrac{P(A_i)P(B\\mid A_i)}{\\sum_j P(A_j)P(B\\mid A_j)}$ &nbsp; IV) $\\operatorname{Var}(X)=np(1-p)$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-I, B-II, C-IV, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-IV, C-I, D-III"
            },
            {
              "id": "D",
              "text": "A-II, B-I, C-III, D-IV"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] A is addition theorem (II). B is independence (I). C gives binomial variance (IV). D is Bayes formula (III).",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-50",
          "section": "Mathematics",
          "text": "In 5 independent Bernoulli trials with success probability $p=1/3$, let $X$ be number of successes. (i) Write $P(X=r)={}^{5}C_r (1/3)^r (2/3)^{5-r}$. (ii) Compute $P(X=2)$. (iii) Compute $P(X\\ge2)=1-P(0)-P(1)$. (iv) Compare $P(X=1)$ and $P(X=2)$.",
          "options": [
            {
              "id": "A",
              "text": "$P(X=2)=\\dfrac{80}{243},\\;P(X\\ge2)=\\dfrac{131}{243},\\;P(X=1)=P(X=2)$"
            },
            {
              "id": "B",
              "text": "$P(X=2)=\\dfrac{40}{243},\\;P(X\\ge2)=\\dfrac{131}{243},\\;P(X=1)>P(X=2)$"
            },
            {
              "id": "C",
              "text": "$P(X=2)=\\dfrac{80}{243},\\;P(X\\ge2)=\\dfrac{112}{243},\\;P(X=1)<P(X=2)$"
            },
            {
              "id": "D",
              "text": "$P(X=2)=\\dfrac{80}{243},\\;P(X\\ge2)=\\dfrac{131}{243},\\;P(X=1)<P(X=2)$"
            }
          ],
          "correct": "A",
          "explanation": "[Probability] $P(X=2)=10*(1/9)*(8/27)=80/243$. $P(0)=32/243$, $P(1)=5*(1/3)*(16/81)=80/243$. $P(X\\ge2)=1-(32+80)/243=131/243$. Also $P(X=1)=P(X=2)=80/243$ (since $(n+1)p=2$ is integer).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-51",
          "section": "Mathematics",
          "text": "$\\lim_{x\\to0}\\dfrac{e^{3x}-1}{x}$ equals.",
          "options": [
            {
              "id": "A",
              "text": "3"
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
              "text": "$\\frac13$"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] $\\lim_{x\\to0}\\frac{e^{kx}-1}{x}=k$, so the value is $3$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-52",
          "section": "Mathematics",
          "text": "$\\lim_{x\\to0}\\dfrac{1-\\cos 4x}{x^2}$ equals.",
          "options": [
            {
              "id": "A",
              "text": "8"
            },
            {
              "id": "B",
              "text": "4"
            },
            {
              "id": "C",
              "text": "16"
            },
            {
              "id": "D",
              "text": "2"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] $1-\\cos4x=2\\sin^2 2x$, so the limit is $2\\cdot\\frac{\\sin^22x}{x^2}\\to2\\cdot4=8$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-53",
          "section": "Mathematics",
          "text": "If $f(x)=\\dfrac{x^2-9}{x-3}$ for $x\\ne3$, then $f$ is continuous at $x=3$ if $f(3)$ equals.",
          "options": [
            {
              "id": "A",
              "text": "6"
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
              "text": "9"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] $\\lim_{x\\to3}\\frac{(x-3)(x+3)}{x-3}=\\lim_{x\\to3}(x+3)=6$. Defining $f(3)=6$ removes the removable discontinuity.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-math-54",
          "section": "Mathematics",
          "text": "$\\lim_{x\\to\\infty}\\left(1+\\dfrac{2}{x}\\right)^{x}$ equals.",
          "options": [
            {
              "id": "A",
              "text": "$e^{2}$"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "$e^{1/2}$"
            },
            {
              "id": "D",
              "text": "0"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] Standard limit $\\lim_{x\\to\\infty}(1+a/x)^x=e^a$; with $a=2$ the value is $e^2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-55",
          "section": "Mathematics",
          "text": "$\\lim_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}$ equals.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac12$"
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
              "text": "2"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] Rationalising: $\\frac{\\sqrt{1+x}-1}{x}\\cdot\\frac{\\sqrt{1+x}+1}{\\sqrt{1+x}+1}=\\frac{x}{x(\\sqrt{1+x}+1)}\\to\\frac12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-56",
          "section": "Mathematics",
          "text": "Match the following.\\nList I: A) $\\lim_{x\\to0}\\frac{\\tan x}{x}$ &nbsp; B) $\\lim_{x\\to0}\\frac{\\log(1+x)}{x}$ &nbsp; C) $\\lim_{x\\to0}\\frac{\\sinh x}{x}$ &nbsp; D) $\\lim_{x\\to0}\\frac{a^x-1}{x}$\\nList II: I) $1$ &nbsp; II) $\\log a$ &nbsp; III) $1$ &nbsp; IV) $1$",
          "options": [
            {
              "id": "A",
              "text": "A-I, B-III, C-IV, D-II"
            },
            {
              "id": "B",
              "text": "A-II, B-I, C-III, D-IV"
            },
            {
              "id": "C",
              "text": "A-I, B-II, C-III, D-IV"
            },
            {
              "id": "D",
              "text": "A-IV, B-III, C-II, D-I"
            }
          ],
          "correct": "A",
          "explanation": "[Limits and Continuity] All the first three standard limits equal $1$, while $\\lim_{x\\to0}\\frac{a^x-1}{x}=\\log a$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-57",
          "section": "Mathematics",
          "text": "If $y=x^{\\sin x}$ ($x>0$), then $\\dfrac{dy}{dx}$ is.",
          "options": [
            {
              "id": "A",
              "text": "$x^{\\sin x}\\!\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)$"
            },
            {
              "id": "B",
              "text": "$\\sin x\\cdot x^{\\sin x-1}$"
            },
            {
              "id": "C",
              "text": "$x^{\\sin x}\\cos x\\ln x$"
            },
            {
              "id": "D",
              "text": "$x^{\\cos x}\\!\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] Logarithmic differentiation: $\\ln y=\\sin x\\ln x$, so $\\frac{y'}{y}=\\cos x\\ln x+\\frac{\\sin x}{x}$ and $y'=x^{\\sin x}\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-58",
          "section": "Mathematics",
          "text": "If $x=a\\cos^3 t$, $y=a\\sin^3 t$, then $\\dfrac{dy}{dx}$ at $t=\\frac{\\pi}{4}$ is.",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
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
              "text": "$-\\sqrt2$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $\\frac{dy}{dt}=3a\\sin^2 t\\cos t$, $\\frac{dx}{dt}=-3a\\cos^2 t\\sin t$, so $\\frac{dy}{dx}=-\\tan t$. At $t=\\pi/4$, this is $-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-59",
          "section": "Mathematics",
          "text": "The derivative of $\\tan^{-1}\\!\\left(\\dfrac{2x}{1-x^2}\\right)$ with respect to $x$ (for $|x|<1$) is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac{2}{1+x^2}$"
            },
            {
              "id": "B",
              "text": "$\\frac{1}{1+x^2}$"
            },
            {
              "id": "C",
              "text": "$\\frac{2}{1-x^2}$"
            },
            {
              "id": "D",
              "text": "$\\frac{-2}{1+x^2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] For $|x|<1$, $\\tan^{-1}\\!\\left(\\frac{2x}{1-x^2}\\right)=2\\tan^{-1}x$, whose derivative is $\\frac{2}{1+x^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-60",
          "section": "Mathematics",
          "text": "If $y=\\sin^{-1}\\!\\left(\\dfrac{2x}{1+x^2}\\right)$, $|x|<1$, then $\\dfrac{dy}{dx}$ is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac{2}{1+x^2}$"
            },
            {
              "id": "B",
              "text": "$\\frac{1}{\\sqrt{1-x^2}}$"
            },
            {
              "id": "C",
              "text": "$\\frac{-2}{1+x^2}$"
            },
            {
              "id": "D",
              "text": "$\\frac{2x}{1+x^2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] For $|x|<1$, $\\sin^{-1}\\!\\left(\\frac{2x}{1+x^2}\\right)=2\\tan^{-1}x$, hence derivative $2/(1+x^2)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-61",
          "section": "Mathematics",
          "text": "If $f(x)=x|x|$, then $f'(0)$ is.",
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
              "text": "does not exist"
            },
            {
              "id": "D",
              "text": "$-1$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $f(x)=x^2$ for $x\\ge0$ and $-x^2$ for $x<0$. Right derivative at $0$ is $0$, left derivative is $0$, hence $f'(0)=0$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-62",
          "section": "Mathematics",
          "text": "If $y=e^{ax}\\sin bx$, then $y''-2a y'+(a^2+b^2)y$ equals.",
          "options": [
            {
              "id": "A",
              "text": "0"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$e^{ax}$"
            },
            {
              "id": "D",
              "text": "$2ab$"
            }
          ],
          "correct": "A",
          "explanation": "[Differentiation] $y'=e^{ax}(a\\sin bx+b\\cos bx)$, $y''=e^{ax}((a^2-b^2)\\sin bx+2ab\\cos bx)$. Substituting gives $e^{ax}\\sin bx[(a^2-b^2)-2a^2+(a^2+b^2)]+e^{ax}\\cos bx[2ab-2ab]=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-63",
          "section": "Mathematics",
          "text": "The equation of the tangent to $y=x^3-3x+2$ at $x=2$ is.",
          "options": [
            {
              "id": "A",
              "text": "$9x-y-14=0$"
            },
            {
              "id": "B",
              "text": "$9x+y-22=0$"
            },
            {
              "id": "C",
              "text": "$x-9y+34=0$"
            },
            {
              "id": "D",
              "text": "$3x-y-2=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $y(2)=8-6+2=4$, $y'=3x^2-3$, $y'(2)=9$. Tangent: $y-4=9(x-2)\\Rightarrow 9x-y-14=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-64",
          "section": "Mathematics",
          "text": "The function $f(x)=x^3-6x^2+9x+1$ has a local maximum at.",
          "options": [
            {
              "id": "A",
              "text": "$x=1$"
            },
            {
              "id": "B",
              "text": "$x=3$"
            },
            {
              "id": "C",
              "text": "$x=2$"
            },
            {
              "id": "D",
              "text": "$x=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $f'(x)=3x^2-12x+9=3(x-1)(x-3)$. $f''(x)=6x-12$, so $f''(1)=-6<0$ (local max) and $f''(3)=6>0$ (local min).",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-65",
          "section": "Mathematics",
          "text": "The maximum value of $f(x)=\\sin x+\\cos x$ is.",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt2$"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "1"
            },
            {
              "id": "D",
              "text": "$\\frac{\\sqrt2}{2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $f(x)=\\sqrt2\\sin(x+\\pi/4)$, so maximum is $\\sqrt2$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-66",
          "section": "Mathematics",
          "text": "The slope of the normal to $y^2=4x$ at $(1,2)$ is.",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "2"
            },
            {
              "id": "D",
              "text": "$-\\frac12$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $2y\\frac{dy}{dx}=4\\Rightarrow \\frac{dy}{dx}=2/y$. At $(1,2)$ slope of tangent is $1$, so slope of normal is $-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-67",
          "section": "Mathematics",
          "text": "A particle moves along $s=t^3-6t^2+9t+2$ (metres, seconds). It is at rest at.",
          "options": [
            {
              "id": "A",
              "text": "$t=1$ and $t=3$"
            },
            {
              "id": "B",
              "text": "$t=2$ only"
            },
            {
              "id": "C",
              "text": "$t=0$ and $t=3$"
            },
            {
              "id": "D",
              "text": "$t=1$ only"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] Velocity $v=ds/dt=3t^2-12t+9=3(t-1)(t-3)=0$ at $t=1\\,\\mathrm{s}$ and $t=3\\,\\mathrm{s}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-68",
          "section": "Mathematics",
          "text": "The point on $y^2=8x$ nearest to $(6,0)$ is.",
          "options": [
            {
              "id": "A",
              "text": "$(2,4)$ or $(2,-4)$"
            },
            {
              "id": "B",
              "text": "$(4,4\\sqrt2)$"
            },
            {
              "id": "C",
              "text": "$(0,0)$"
            },
            {
              "id": "D",
              "text": "$(8,8)$"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] Let point be $(2t^2,4t)$. $D^2=(2t^2-6)^2+16t^2=4t^4-8t^2+36$. $\\frac{d}{dt}D^2=16t^3-16t=16t(t^2-1)=0$ gives $t=0,\\pm1$. Values: $36,32,32$, so minimum at $t=\\pm1$, i.e. $(2,\\pm4)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-69",
          "section": "Mathematics",
          "text": "For $f(x)=x^2$ on $[1,3]$, the value of $c$ in Lagrange's Mean Value Theorem is.",
          "options": [
            {
              "id": "A",
              "text": "2"
            },
            {
              "id": "B",
              "text": "1.5"
            },
            {
              "id": "C",
              "text": "2.5"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $f'(c)=2c=\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4$, hence $c=2$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-70",
          "section": "Mathematics",
          "text": "Match the following for $f(x)=x^3-3x$.\\nList I: A) Local maximum point &nbsp; B) Local minimum point &nbsp; C) Local minimum value &nbsp; D) Point of inflection\\nList II: I) $-2$ &nbsp; II) $x=1$ &nbsp; III) $x=-1$ &nbsp; IV) $x=0$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-I, D-IV"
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
              "text": "A-IV, B-II, C-I, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Applications of Derivatives] $f'=3x^2-3=3(x-1)(x+1)$, $f''=6x$. Local maximum at $x=-1$ ($f(-1)=2$), local minimum at $x=1$ ($f(1)=-2$), and inflection at $x=0$. Hence A-III, B-II, C-I, D-IV.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-math-71",
          "section": "Mathematics",
          "text": "The centre and radius of $x^2+y^2-6x+4y-12=0$ are.",
          "options": [
            {
              "id": "A",
              "text": "$(3,-2)$ and $5$"
            },
            {
              "id": "B",
              "text": "$(3,2)$ and $5$"
            },
            {
              "id": "C",
              "text": "$(-3,2)$ and $\\sqrt{12}$"
            },
            {
              "id": "D",
              "text": "$(3,-2)$ and $\\sqrt{12}$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Completing squares: $(x-3)^2+(y+2)^2=12+9+4=25$. Centre $(3,-2)$, radius $5$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-math-72",
          "section": "Mathematics",
          "text": "The length of the tangent from $(6,3)$ to the circle $x^2+y^2-4x+2y-11=0$ is.",
          "options": [
            {
              "id": "A",
              "text": "$6$"
            },
            {
              "id": "B",
              "text": "$4$"
            },
            {
              "id": "C",
              "text": "$\\sqrt{13}$"
            },
            {
              "id": "D",
              "text": "$5$"
            }
          ],
          "correct": "B",
          "explanation": "[Circles] The tangent length from $(x_1,y_1)$ is $\\sqrt{S_1}$, where $S_1=x_1^2+y_1^2-4x_1+2y_1-11$. Here $S_1=36+9-24+6-11=16$, so the length is $4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-73",
          "section": "Mathematics",
          "text": "If the line $3x+4y+k=0$ is tangent to $x^2+y^2=25$, then $|k|$ equals.",
          "options": [
            {
              "id": "A",
              "text": "25"
            },
            {
              "id": "B",
              "text": "5"
            },
            {
              "id": "C",
              "text": "12"
            },
            {
              "id": "D",
              "text": "20"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Tangency requires distance from centre $(0,0)$ to line equal radius: $|k|/\\sqrt{3^2+4^2}=5$, so $|k|=25$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-74",
          "section": "Mathematics",
          "text": "The equation of the chord of contact of tangents from $(4,5)$ to $x^2+y^2=9$ is.",
          "options": [
            {
              "id": "A",
              "text": "$4x+5y=9$"
            },
            {
              "id": "B",
              "text": "$4x+5y=25$"
            },
            {
              "id": "C",
              "text": "$5x+4y=9$"
            },
            {
              "id": "D",
              "text": "$4x-5y=9$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] For a circle $x^2+y^2=r^2$, the chord of contact from $(x_1,y_1)$ is $xx_1+yy_1=r^2$: $4x+5y=9$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-75",
          "section": "Mathematics",
          "text": "The equation of the circle through $(0,0)$, $(2,0)$ and $(0,4)$ is.",
          "options": [
            {
              "id": "A",
              "text": "$x^2+y^2-2x-4y=0$"
            },
            {
              "id": "B",
              "text": "$x^2+y^2+2x+4y=0$"
            },
            {
              "id": "C",
              "text": "$x^2+y^2-4x-2y=0$"
            },
            {
              "id": "D",
              "text": "$x^2+y^2-2x+4y=0$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Let $x^2+y^2+2gx+2fy+c=0$. Through $(0,0)$ gives $c=0$; through $(2,0)$: $4+4g=0\\Rightarrow g=-1$; through $(0,4)$: $16+8f=0\\Rightarrow f=-2$. So $x^2+y^2-2x-4y=0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-76",
          "section": "Mathematics",
          "text": "If the line $y=mx+c$ touches $x^2+y^2=a^2$, then $c^2$ equals.",
          "options": [
            {
              "id": "A",
              "text": "$a^2(1+m^2)$"
            },
            {
              "id": "B",
              "text": "$\\frac{a^2}{1+m^2}$"
            },
            {
              "id": "C",
              "text": "$a^2m^2$"
            },
            {
              "id": "D",
              "text": "$a^2$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Substituting $y=mx+c$ into the circle gives a quadratic in $x$ with discriminant zero for tangency; equivalently distance from origin $|c|/\\sqrt{1+m^2}=a$, hence $c^2=a^2(1+m^2)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-77",
          "section": "Mathematics",
          "text": "The point of contact of the tangent $3x+4y=25$ with $x^2+y^2=25$ is.",
          "options": [
            {
              "id": "A",
              "text": "$(3,4)$"
            },
            {
              "id": "B",
              "text": "$(4,3)$"
            },
            {
              "id": "C",
              "text": "$(5,0)$"
            },
            {
              "id": "D",
              "text": "$(0,5)$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] For $x^2+y^2=r^2$, the foot of perpendicular from the centre to tangent $ax+by=c$ is $\\left(\\frac{ac}{a^2+b^2},\\frac{bc}{a^2+b^2}\\right)=\\left(\\frac{3\\cdot25}{25},\\frac{4\\cdot25}{25}\\right)=(3,4)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-78",
          "section": "Mathematics",
          "text": "The equation of the tangent to $x^2+y^2=25$ at $(3,4)$ is.",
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
              "text": "$x+y=7$"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Tangent at $(x_1,y_1)$ is $xx_1+yy_1=r^2$, hence $3x+4y=25$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-math-79",
          "section": "Mathematics",
          "text": "Assertion (A): The line $x+y=6$ intersects $x^2+y^2=25$ in two distinct points. Reason (R): A line meets a circle in two points when its distance from the centre is less than the radius.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R explains A"
            },
            {
              "id": "B",
              "text": "Both true but R does not explain A"
            },
            {
              "id": "C",
              "text": "A true, R false"
            },
            {
              "id": "D",
              "text": "A false, R true"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Distance from $(0,0)$ to $x+y-6=0$ is $6/\\sqrt2=3\\sqrt2\\approx4.24<5$, so the line cuts the circle at two points. R is the standard criterion, hence both A and R are true and R explains A.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "demo-test-math-80",
          "section": "Mathematics",
          "text": "Match the following for the circle $x^2+y^2+4x-6y+3=0$.\\nList I: A) Centre &nbsp; B) Radius &nbsp; C) Length of tangent from origin &nbsp; D) Distance of centre from origin\\nList II: I) $\\sqrt{10}$ &nbsp; II) $(-2,3)$ &nbsp; III) $\\sqrt{13}$ &nbsp; IV) $\\sqrt3$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-I, B-II, C-IV, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-III, C-IV, D-I"
            },
            {
              "id": "D",
              "text": "A-II, B-I, C-III, D-IV"
            }
          ],
          "correct": "A",
          "explanation": "[Circles] Centre $(-2,3)$ (II). Radius $=\\sqrt{(-2)^2+3^2-3}=\\sqrt{10}$ (I). Tangent length from origin $=\\sqrt{S_1}=\\sqrt{0+0+0+0+3}=\\sqrt3$ (IV). Distance of centre from origin $=\\sqrt{4+9}=\\sqrt{13}$ (III). Hence A-II, B-I, C-IV, D-III.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-phy-81",
          "section": "Physics",
          "text": "The dimensions of Planck's constant are.",
          "options": [
            {
              "id": "A",
              "text": "$[ML^{2}T^{-1}]$"
            },
            {
              "id": "B",
              "text": "$[MLT^{-2}]$"
            },
            {
              "id": "C",
              "text": "$[ML^{2}T^{-2}]$"
            },
            {
              "id": "D",
              "text": "$[ML^{-1}T^{-3}]$"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] $E=h\\nu$, so $[h]=[E]/[\\nu]=[ML^2T^{-2}]/[T^{-1}]=[ML^2T^{-1}]$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-82",
          "section": "Physics",
          "text": "If the length measured is $2.34\\,\\mathrm{cm}$ and the least count of the instrument is $0.01\\,\\mathrm{cm}$, the percentage error is.",
          "options": [
            {
              "id": "A",
              "text": "$\\approx0.43\\%$"
            },
            {
              "id": "B",
              "text": "1%"
            },
            {
              "id": "C",
              "text": "0.01%"
            },
            {
              "id": "D",
              "text": "4.3%"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] Absolute error $\\approx$ least count $=0.01\\,\\mathrm{cm}$. Percentage error $=\\frac{0.01}{2.34}\\times100\\approx0.427\\%\\approx0.43\\%$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-83",
          "section": "Physics",
          "text": "Match the following.\\nList I: A) Force &nbsp; B) Impulse &nbsp; C) Pressure &nbsp; D) Power\\nList II: I) $[ML^2T^{-3}]$ &nbsp; II) $[ML^{-1}T^{-2}]$ &nbsp; III) $[MLT^{-1}]$ &nbsp; IV) $[MLT^{-2}]$",
          "options": [
            {
              "id": "A",
              "text": "A-IV, B-III, C-II, D-I"
            },
            {
              "id": "B",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "C",
              "text": "A-IV, B-III, C-I, D-II"
            },
            {
              "id": "D",
              "text": "A-II, B-III, C-IV, D-I"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] Force $=ma$ is $[MLT^{-2}]$, impulse $=F\\Delta t$ is $[MLT^{-1}]$, pressure $=F/A$ is $[ML^{-1}T^{-2}]$, and power $=W/t$ is $[ML^2T^{-3}]$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-phy-84",
          "section": "Physics",
          "text": "A physical relation is $v=a\\,t+b\\,t^2$ where $v$ is velocity and $t$ is time. The dimensions of $a$ and $b$ are respectively.",
          "options": [
            {
              "id": "A",
              "text": "$[LT^{-2}]$ and $[LT^{-3}]$"
            },
            {
              "id": "B",
              "text": "$[LT^{-1}]$ and $[LT^{-2}]$"
            },
            {
              "id": "C",
              "text": "$[L]$ and $[LT^{-1}]$"
            },
            {
              "id": "D",
              "text": "$[LT^{-3}]$ and $[LT^{-4}]$"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] Dimensional consistency requires $at\\sim v$, so $[a]=[LT^{-2}]$; $bt^2\\sim v$, so $[b]=[LT^{-3}]$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-85",
          "section": "Physics",
          "text": "Which of the following is dimensionless?",
          "options": [
            {
              "id": "A",
              "text": "Reynolds number"
            },
            {
              "id": "B",
              "text": "Young's modulus"
            },
            {
              "id": "C",
              "text": "Surface tension"
            },
            {
              "id": "D",
              "text": "Angular momentum"
            }
          ],
          "correct": "A",
          "explanation": "[Units and Measurements] Reynolds number $=\\rho vD/\\eta$ is a ratio and is dimensionless. Young's modulus has $[ML^{-1}T^{-2}]$, surface tension $[MT^{-2}]$, angular momentum $[ML^2T^{-1}]$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-86",
          "section": "Physics",
          "text": "A car starts from rest and accelerates uniformly at \\,\\mathrm{m/s^2}$ for \\,\\mathrm s$, then moves at constant speed for \\,\\mathrm s$, and finally decelerates uniformly to rest in \\,\\mathrm s$. The total distance travelled is",
          "options": [
            {
              "id": "A",
              "text": "550 m"
            },
            {
              "id": "B",
              "text": "600 m"
            },
            {
              "id": "C",
              "text": "700 m"
            },
            {
              "id": "D",
              "text": "650 m"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] Phase 1 (uniform accel.): =at=2\\times10=20\\,\\mathrm{m/s}$, =\\frac12 a t^2=\\frac12(2)(100)=100\\,\\mathrm m$. Phase 2 (uniform): =vt=20\\times20=400\\,\\mathrm m$. Phase 3 (uniform decel.): =\\frac{u+v}{2}t=\\frac{20+0}{2}\\times5=50\\,\\mathrm m$. Total =100+400+50=550\\,\\mathrm m$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-87",
          "section": "Physics",
          "text": "A ball is thrown vertically upward with .6\\,\\mathrm{m/s}$ from the top of a tower .8\\,\\mathrm m$ high. The time taken to reach the ground (=9.8\\,\\mathrm{m/s^2}$) is",
          "options": [
            {
              "id": "A",
              "text": "6 s"
            },
            {
              "id": "B",
              "text": "4 s"
            },
            {
              "id": "C",
              "text": "5 s"
            },
            {
              "id": "D",
              "text": "8 s"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] Taking upward positive, =-58.8=19.6\\,t-\\frac12(9.8)t^2\\Rightarrow 4.9t^2-19.6t-58.8=0\\Rightarrow t^2-4t-12=0\\Rightarrow (t-6)(t+2)=0$. Hence =6\\,\\mathrm s$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-88",
          "section": "Physics",
          "text": "Two trains \\,\\mathrm m$ and \\,\\mathrm m$ long run in opposite directions at \\,\\mathrm{km/h}$ and \\,\\mathrm{km/h}$. The time they take to completely cross each other is",
          "options": [
            {
              "id": "A",
              "text": "10 s"
            },
            {
              "id": "B",
              "text": "8 s"
            },
            {
              "id": "C",
              "text": "12 s"
            },
            {
              "id": "D",
              "text": "20 s"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] Relative speed $=42+30=72\\,\\mathrm{km/h}=20\\,\\mathrm{m/s}$. Total distance $=120+80=200\\,\\mathrm m$. Time $=200/20=10\\,\\mathrm s$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-89",
          "section": "Physics",
          "text": "A particle moves along a straight line with velocity =3t^2-6t+2$ (m/s). The displacement in the interval =0$ to =3\\,\\mathrm s$ and the distance travelled in the same interval are respectively",
          "options": [
            {
              "id": "A",
              "text": "\\,\\mathrm m$ and $\\left(6+\\dfrac{8\\sqrt3}{9}\\right)\\,\\mathrm m$"
            },
            {
              "id": "B",
              "text": "\\,\\mathrm m$ and \\,\\mathrm m$"
            },
            {
              "id": "C",
              "text": "\\,\\mathrm m$ and \\,\\mathrm m$"
            },
            {
              "id": "D",
              "text": "\\,\\mathrm m$ and $\\left(6+\\dfrac{4\\sqrt3}{9}\\right)\\,\\mathrm m$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] Displacement $=\\int_0^3(3t^2-6t+2)\\,dt=[t^3-3t^2+2t]_0^3=6\\,\\mathrm m$. Velocity roots: =1\\pm\\frac{1}{\\sqrt3}$ (both in 0 3$). Distance $=\\int_0^{1-1/\\sqrt3}v\\,dt-\\int_{1-1/\\sqrt3}^{1+1/\\sqrt3}v\\,dt+\\int_{1+1/\\sqrt3}^{3}v\\,dt=6+\\frac{8\\sqrt3}{9}\\,\\mathrm m$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-90",
          "section": "Physics",
          "text": "The position of a particle is $s=4t^3-18t^2+24t+5$ (SI units). The time(s) when its acceleration is zero and its velocity at that instant are.",
          "options": [
            {
              "id": "A",
              "text": "=1.5\\,\\mathrm s$, =-3\\,\\mathrm{m/s}$"
            },
            {
              "id": "B",
              "text": "=1\\,\\mathrm s$, =0$"
            },
            {
              "id": "C",
              "text": "=2\\,\\mathrm s$, =0$"
            },
            {
              "id": "D",
              "text": "=1.5\\,\\mathrm s$, =3\\,\\mathrm{m/s}$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Straight Line] =dx/dt=12t^2-36t+24$, =dv/dt=24t-36=0\\Rightarrow t=1.5\\,\\mathrm s$. Then =12(2.25)-36(1.5)+24=27-54+24=-3\\,\\mathrm{m/s}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-91",
          "section": "Physics",
          "text": "A projectile is thrown at $20\\,\\mathrm{m/s}$ at $45^\\circ$. Its horizontal range ($g=10\\,\\mathrm{m/s^2}$) is.",
          "options": [
            {
              "id": "A",
              "text": "40 m"
            },
            {
              "id": "B",
              "text": "20 m"
            },
            {
              "id": "C",
              "text": "10 m"
            },
            {
              "id": "D",
              "text": "80 m"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $R=u^2\\sin2\\theta/g=400\\sin90^\\circ/10=40\\,\\mathrm m$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-92",
          "section": "Physics",
          "text": "A particle moves in a circle of radius $2\\,\\mathrm m$ at $3\\,\\mathrm{m/s}$. Its centripetal acceleration is.",
          "options": [
            {
              "id": "A",
              "text": "$4.5\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "B",
              "text": "9"
            },
            {
              "id": "C",
              "text": "6"
            },
            {
              "id": "D",
              "text": "3"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $a_c=v^2/r=9/2=4.5\\,\\mathrm{m/s^2}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-93",
          "section": "Physics",
          "text": "If $\\vec A=3\\hat i+4\\hat j$, then the unit vector along $\\vec A$ is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac35\\hat i+\\frac45\\hat j$"
            },
            {
              "id": "B",
              "text": "$3\\hat i+4\\hat j$"
            },
            {
              "id": "C",
              "text": "$\\frac14\\hat i+\\frac13\\hat j$"
            },
            {
              "id": "D",
              "text": "$\\frac45\\hat i+\\frac35\\hat j$"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $|\\vec A|=5$, so $\\hat A=\\vec A/5=\\frac35\\hat i+\\frac45\\hat j$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "demo-test-phy-94",
          "section": "Physics",
          "text": "The maximum height of a projectile launched at $20\\,\\mathrm{m/s}$ at $30^\\circ$ ($g=10$) is.",
          "options": [
            {
              "id": "A",
              "text": "5 m"
            },
            {
              "id": "B",
              "text": "10 m"
            },
            {
              "id": "C",
              "text": "20 m"
            },
            {
              "id": "D",
              "text": "2.5 m"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] $H=u^2\\sin^2\\theta/(2g)=400\\cdot(1/4)/20=5\\,\\mathrm m$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-95",
          "section": "Physics",
          "text": "Assertion (A): The acceleration of a projectile is zero at the highest point. Reason (R): At the highest point the vertical velocity is zero.",
          "options": [
            {
              "id": "A",
              "text": "A false, R true"
            },
            {
              "id": "B",
              "text": "A true, R true, R explains A"
            },
            {
              "id": "C",
              "text": "A true, R false"
            },
            {
              "id": "D",
              "text": "A false, R false"
            }
          ],
          "correct": "A",
          "explanation": "[Motion in a Plane] At the highest point the vertical velocity is zero (R is true) but the acceleration remains $g$ downward, so A is false.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "demo-test-phy-96",
          "section": "Physics",
          "text": "Two blocks of masses \\,\\mathrm{kg}$ and \\,\\mathrm{kg}$ are connected by a light string over a smooth pulley (Atwood machine). Taking =10\\,\\mathrm{m/s^2}$, the acceleration of the system and the tension in the string are",
          "options": [
            {
              "id": "A",
              "text": "\\,\\mathrm{m/s^2}$, \\,\\mathrm N$"
            },
            {
              "id": "B",
              "text": "\\,\\mathrm{m/s^2}$, \\,\\mathrm N$"
            },
            {
              "id": "C",
              "text": "\\,\\mathrm{m/s^2}$, \\,\\mathrm N$"
            },
            {
              "id": "D",
              "text": "\\,\\mathrm{m/s^2}$, \\,\\mathrm N$"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] =\\frac{(m_2-m_1)g}{m_1+m_2}=\\frac{(6-4)10}{10}=2\\,\\mathrm{m/s^2}$. =m_1(g+a)=4(12)=48\\,\\mathrm N$ (also $=m_2(g-a)=6(8)=48\\,\\mathrm N$).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-97",
          "section": "Physics",
          "text": "A \\,\\mathrm{kg}$ body moving at \\,\\mathrm{m/s}$ collides head-on elastically with a \\,\\mathrm{kg}$ body at rest. The velocities of the \\,\\mathrm{kg}$ and \\,\\mathrm{kg}$ bodies after collision are",
          "options": [
            {
              "id": "A",
              "text": "$-2\\,\\mathrm{m/s}$ and \\,\\mathrm{m/s}$"
            },
            {
              "id": "B",
              "text": "\\,\\mathrm{m/s}$ and \\,\\mathrm{m/s}$"
            },
            {
              "id": "C",
              "text": "$-4\\,\\mathrm{m/s}$ and \\,\\mathrm{m/s}$"
            },
            {
              "id": "D",
              "text": "$ and \\,\\mathrm{m/s}$"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] For 1D elastic collision: =\\frac{m_1-m_2}{m_1+m_2}u_1=\\frac{2-4}{6}\\cdot6=-2\\,\\mathrm{m/s}$, =\\frac{2m_1}{m_1+m_2}u_1=\\frac{4}{6}\\cdot6=4\\,\\mathrm{m/s}$. Momentum and KE are both conserved.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-98",
          "section": "Physics",
          "text": "The minimum coefficient of friction needed for a car to round a flat curve of radius $50\\,\\mathrm m$ at $10\\,\\mathrm{m/s}$ is ($g=10$).",
          "options": [
            {
              "id": "A",
              "text": "0.2"
            },
            {
              "id": "B",
              "text": "0.1"
            },
            {
              "id": "C",
              "text": "0.5"
            },
            {
              "id": "D",
              "text": "1"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] $\\mu mg\\ge mv^2/r$, so $\\mu\\ge v^2/(rg)=100/(50\\cdot10)=0.2$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-99",
          "section": "Physics",
          "text": "A force of $10\\,\\mathrm N$ acts for $0.2\\,\\mathrm s$ on a $2\\,\\mathrm{kg}$ body initially at rest. The impulse is.",
          "options": [
            {
              "id": "A",
              "text": "$2\\,\\mathrm{N\\,s}$"
            },
            {
              "id": "B",
              "text": "1"
            },
            {
              "id": "C",
              "text": "5"
            },
            {
              "id": "D",
              "text": "20"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] Impulse $J=F\\Delta t=10\\cdot0.2=2\\,\\mathrm{N\\,s}$, equal to the change in momentum.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-100",
          "section": "Physics",
          "text": "Match the following.\\nList I: A) Newton's first law &nbsp; B) Newton's second law &nbsp; C) Newton's third law &nbsp; D) Impulse\\nList II: I) $F=dp/dt$ &nbsp; II) Inertia &nbsp; III) Change in momentum &nbsp; IV) Action-reaction",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-I, B-II, C-IV, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-III, C-I, D-IV"
            },
            {
              "id": "D",
              "text": "A-IV, B-I, C-II, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Laws of Motion] First law defines inertia; second law is $F=dp/dt$; third law is action-reaction; impulse equals change in momentum.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-phy-101",
          "section": "Physics",
          "text": "A wire of length $2\\,\\mathrm m$, area $1\\,\\mathrm{mm^2}$ extends by $1\\,\\mathrm{mm}$ under $100\\,\\mathrm N$. Young's modulus is.",
          "options": [
            {
              "id": "A",
              "text": "$2\\times10^{11}\\,\\mathrm{Pa}$"
            },
            {
              "id": "B",
              "text": "$1\\times10^{11}$"
            },
            {
              "id": "C",
              "text": "$2\\times10^{10}$"
            },
            {
              "id": "D",
              "text": "$4\\times10^{11}$"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] $Y=\\frac{FL}{A\\Delta L}=\\frac{100\\cdot2}{(10^{-6})(10^{-3})}=2\\times10^{11}\\,\\mathrm{Pa}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-102",
          "section": "Physics",
          "text": "Match the following.\\nList I: A) Young's modulus &nbsp; B) Shear modulus &nbsp; C) Bulk modulus &nbsp; D) Poisson's ratio\\nList II: I) Ratio of volume stress to volume strain &nbsp; II) Lateral/longitudinal strain &nbsp; III) Tensile stress/tensile strain &nbsp; IV) Tangential stress/shear strain",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "B",
              "text": "A-IV, B-III, C-I, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "D",
              "text": "A-I, B-IV, C-III, D-II"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] Young's modulus is tensile stress/strain, shear modulus is tangential stress/shear strain, bulk modulus is volume stress/volume strain, and Poisson's ratio is lateral over longitudinal strain.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-phy-103",
          "section": "Physics",
          "text": "For an isotropic elastic solid, the relation between $Y$, $K$ and $\\eta$ (shear modulus) is.",
          "options": [
            {
              "id": "A",
              "text": "$Y=3K\\eta/(3K+\\eta)$"
            },
            {
              "id": "B",
              "text": "$Y=9K\\eta/(3K+\\eta)$"
            },
            {
              "id": "C",
              "text": "$K=9Y\\eta/(3Y+\\eta)$"
            },
            {
              "id": "D",
              "text": "$Y=K+\\eta$"
            }
          ],
          "correct": "B",
          "explanation": "[Mechanical Properties of Solids] The standard relation is $Y=\\dfrac{9K\\eta}{3K+\\eta}$ (equivalently $3K=Y\\eta/(3\\eta-Y)$).",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-104",
          "section": "Physics",
          "text": "The elastic potential energy stored in a wire of length $L$, area $A$, Young's modulus $Y$, extended by $\\Delta L$ is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac12\\frac{YA}{L}(\\Delta L)^2$"
            },
            {
              "id": "B",
              "text": "$\\frac{YA}{L}(\\Delta L)^2$"
            },
            {
              "id": "C",
              "text": "$\\frac12\\frac{YA}{L}\\Delta L$"
            },
            {
              "id": "D",
              "text": "$\\frac{YA(\\Delta L)}{2L}$"
            }
          ],
          "correct": "A",
          "explanation": "[Mechanical Properties of Solids] Force $F=(YA/L)\\Delta L$, and energy $=\\frac12 F\\Delta L=\\frac12\\frac{YA}{L}(\\Delta L)^2$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-105",
          "section": "Physics",
          "text": "Two charges $+2\\,\\mu\\mathrm C$ and $+8\\,\\mu\\mathrm C$ are $6\\,\\mathrm m$ apart. The point on the line where the electric field is zero is at a distance (from the $2\\,\\mu\\mathrm C$ charge)",
          "options": [
            {
              "id": "A",
              "text": "2 m"
            },
            {
              "id": "B",
              "text": "3 m"
            },
            {
              "id": "C",
              "text": "4 m"
            },
            {
              "id": "D",
              "text": "1 m"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] Between like charges, $\\frac{k(2)}{x^2}=\\frac{k(8)}{(6-x)^2}$, so $\\frac{6-x}{x}=2$, giving $x=2\\,\\mathrm m$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-106",
          "section": "Physics",
          "text": "The SI unit of electric field is.",
          "options": [
            {
              "id": "A",
              "text": "N/C"
            },
            {
              "id": "B",
              "text": "C/N"
            },
            {
              "id": "C",
              "text": "V/m"
            },
            {
              "id": "D",
              "text": "N/C and V/m both"
            }
          ],
          "correct": "D",
          "explanation": "[Electric Charges and Fields] $E=F/q$ gives N/C and $E=-dV/dx$ gives V/m; they are equivalent.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-107",
          "section": "Physics",
          "text": "An electric dipole with $p=2\\times10^{-8}\\,\\mathrm{C\\,m}$ is in a uniform field $E=10^4\\,\\mathrm{N/C}$. The maximum torque is.",
          "options": [
            {
              "id": "A",
              "text": "$2\\times10^{-4}\\,\\mathrm{N\\,m}$"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "0.2"
            },
            {
              "id": "D",
              "text": "20"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] $\\tau_{\\max}=pE=2\\times10^{-8}\\cdot10^4=2\\times10^{-4}\\,\\mathrm{N\\,m}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-108",
          "section": "Physics",
          "text": "The number of electric field lines originating from a charge of $+1\\,\\mathrm C$ (in the standard convention of $1/\\varepsilon_0$ lines per coulomb) is proportional to",
          "options": [
            {
              "id": "A",
              "text": "$1/\\varepsilon_0$"
            },
            {
              "id": "B",
              "text": "$\u000barepsilon_0$"
            },
            {
              "id": "C",
              "text": "1"
            },
            {
              "id": "D",
              "text": "$4\\pi$"
            }
          ],
          "correct": "A",
          "explanation": "[Electric Charges and Fields] Total flux from a charge $q$ is $q/\\varepsilon_0$; the number of lines is taken proportional to this flux.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-109",
          "section": "Physics",
          "text": "Two capacitors of $2\\,\\mu\\mathrm F$ and $3\\,\\mu\\mathrm F$ in series have equivalent capacitance.",
          "options": [
            {
              "id": "A",
              "text": "$1.2\\,\\mu\\mathrm F$"
            },
            {
              "id": "B",
              "text": "5"
            },
            {
              "id": "C",
              "text": "6"
            },
            {
              "id": "D",
              "text": "0.8"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] $C_s=\\frac{C_1C_2}{C_1+C_2}=\\frac{6}{5}=1.2\\,\\mu\\mathrm F$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-110",
          "section": "Physics",
          "text": "A parallel plate capacitor has plate area $A$, separation $d$, and air between plates. If a dielectric of constant $K$ is inserted with battery disconnected, the capacitance",
          "options": [
            {
              "id": "A",
              "text": "increases K times, charge unchanged"
            },
            {
              "id": "B",
              "text": "decreases K times"
            },
            {
              "id": "C",
              "text": "unchanged"
            },
            {
              "id": "D",
              "text": "charge increases K times"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] $C$ becomes $KC$; with the battery disconnected, charge $Q$ is conserved while voltage falls to $V/K$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-111",
          "section": "Physics",
          "text": "The potential at the surface of a sphere of radius $R$ carrying charge $Q$ (relative to infinity) is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}$"
            },
            {
              "id": "B",
              "text": "$\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2}$"
            },
            {
              "id": "C",
              "text": "$\\frac{Q}{4\\pi\\varepsilon_0 R^3}$"
            },
            {
              "id": "D",
              "text": "$\\frac{Q}{4\\pi\\varepsilon_0}$"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] For a conducting sphere, $V=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-112",
          "section": "Physics",
          "text": "A capacitor of $4\\,\\mu\\mathrm F$ charged to $100\\,\\mathrm V$ stores energy.",
          "options": [
            {
              "id": "A",
              "text": "$0.02\\,\\mathrm J$"
            },
            {
              "id": "B",
              "text": "0.04 J"
            },
            {
              "id": "C",
              "text": "0.2 J"
            },
            {
              "id": "D",
              "text": "4 J"
            }
          ],
          "correct": "A",
          "explanation": "[Electrostatic Potential and Capacitance] $U=\\frac12CV^2=\\frac12\\cdot4\\times10^{-6}\\cdot10^4=2\\times10^{-2}\\,\\mathrm J$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-113",
          "section": "Physics",
          "text": "A resistance of $10\\,\\Omega$ carries $2\\,\\mathrm A$ for $5\\,\\mathrm s$. Heat produced is.",
          "options": [
            {
              "id": "A",
              "text": "200 J"
            },
            {
              "id": "B",
              "text": "100 J"
            },
            {
              "id": "C",
              "text": "20 J"
            },
            {
              "id": "D",
              "text": "50 J"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] $H=I^2Rt=4\\cdot10\\cdot5=200\\,\\mathrm J$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-114",
          "section": "Physics",
          "text": "Three resistances $2\\,\\Omega$, $3\\,\\Omega$, $6\\,\\Omega$ in parallel have equivalent resistance.",
          "options": [
            {
              "id": "A",
              "text": "$1\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "0.5"
            },
            {
              "id": "D",
              "text": "11"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] $1/R=1/2+1/3+1/6=1$, so $R=1\\,\\Omega$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-115",
          "section": "Physics",
          "text": "The drift velocity $v_d$ of electrons in a wire is related to current $I$ by ($n$ = number density, $e$ = charge, $A$ = area).",
          "options": [
            {
              "id": "A",
              "text": "$v_d=I/(neA)$"
            },
            {
              "id": "B",
              "text": "$v_d=IneA$"
            },
            {
              "id": "C",
              "text": "$v_d=neA/I$"
            },
            {
              "id": "D",
              "text": "$v_d=I/(neA^2)$"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] $I=neAv_d\\Rightarrow v_d=I/(neA)$.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-116",
          "section": "Physics",
          "text": "A battery of emf $12\\,\\mathrm V$ and internal resistance $1\\,\\Omega$ is connected to $5\\,\\Omega$. The terminal voltage is.",
          "options": [
            {
              "id": "A",
              "text": "10 V"
            },
            {
              "id": "B",
              "text": "12 V"
            },
            {
              "id": "C",
              "text": "2 V"
            },
            {
              "id": "D",
              "text": "15 V"
            }
          ],
          "correct": "A",
          "explanation": "[Current Electricity] $I=E/(R+r)=12/(5+1)=2\\,\\mathrm A$; terminal voltage $=E-Ir=12-2=10\\,\\mathrm V$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-117",
          "section": "Physics",
          "text": "The binding energy per nucleon for a nucleus of mass defect $\\Delta m$ and mass number $A$ is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac{\\Delta m c^2}{A}$"
            },
            {
              "id": "B",
              "text": "$\\Delta m c^2 A$"
            },
            {
              "id": "C",
              "text": "$\\frac{\\Delta m}{A}$"
            },
            {
              "id": "D",
              "text": "$\\frac{A}{\\Delta m c^2}$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] Total binding energy $=\\Delta m c^2$; dividing by $A$ gives binding energy per nucleon.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-118",
          "section": "Physics",
          "text": "A radioactive sample has half-life $5$ years. The fraction remaining after $20$ years is.",
          "options": [
            {
              "id": "A",
              "text": "$\\frac1{16}$"
            },
            {
              "id": "B",
              "text": "$\\frac14$"
            },
            {
              "id": "C",
              "text": "$\\frac18$"
            },
            {
              "id": "D",
              "text": "$\\frac1{32}$"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] $20$ years $=4$ half-lives, so fraction $=(1/2)^4=1/16$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-phy-119",
          "section": "Physics",
          "text": "In $\\alpha$-decay, the mass number and atomic number of the daughter nucleus change by.",
          "options": [
            {
              "id": "A",
              "text": "$-4$ and $-2$"
            },
            {
              "id": "B",
              "text": "$-2$ and $-4$"
            },
            {
              "id": "C",
              "text": "$-4$ and $+2$"
            },
            {
              "id": "D",
              "text": "unchanged"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] An $\\alpha$-particle is ${}^4_2\\mathrm{He}$, so $A$ decreases by 4 and $Z$ by 2.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-phy-120",
          "section": "Physics",
          "text": "Match the following.\\nList I: A) $\\alpha$ particle &nbsp; B) $\\beta^-$ particle &nbsp; C) $\\gamma$ ray &nbsp; D) Proton\\nList II: I) $\\beta^-$ decay &nbsp; II) ${}^4_2\\mathrm{He}$ &nbsp; III) Hydrogen nucleus &nbsp; IV) High-energy photon",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "B",
              "text": "A-I, B-II, C-IV, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-III, C-I, D-IV"
            },
            {
              "id": "D",
              "text": "A-IV, B-I, C-II, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Nuclei] $\\alpha={}^4_2\\mathrm{He}$, $\\beta^-$ is emitted in beta-minus decay, $\\gamma$ is a high-energy photon, and a proton is a hydrogen nucleus.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-chem-121",
          "section": "Chemistry",
          "text": "An electron (mass $m$, charge $e$) starts from rest and is accelerated through a potential difference of $100\\;\\mathrm{V}$. (i) Equate kinetic energy $\\frac12mv^2$ to $eV$ to find $v$ or use $\\lambda=h/\\sqrt{2meV}$. (ii) Substitute $h=6.626\\times10^{-34}\\;\\mathrm{J\\,s}$, $m=9.11\\times10^{-31}\\;\\mathrm{kg}$, $e=1.6\\times10^{-19}\\;\\mathrm C$. (iii) Compute $\\lambda$ in Angstrom units and choose the nearest option. Explanation is not required in the final answer.",
          "options": [
            {
              "id": "A",
              "text": "$1.23\\;\\text{\\AA}$"
            },
            {
              "id": "B",
              "text": "$12.3\\;\\text{\\AA}$"
            },
            {
              "id": "C",
              "text": "$0.123\\;\\text{\\AA}$"
            },
            {
              "id": "D",
              "text": "$123\\;\\text{\\AA}$"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] $\\lambda(\\text{\\AA})=12.27/\\sqrt{V}=12.27/10=1.227\\;\\text{\\AA}\\approx1.23\\;\\text{\\AA}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-122",
          "section": "Chemistry",
          "text": "The number of angular nodes in a $4d$ orbital is.",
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
              "text": "1"
            },
            {
              "id": "D",
              "text": "3"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] Angular nodes $=l$; for a $d$-orbital $l=2$, hence 2 angular nodes (and radial nodes $n-l-1=1$).",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-123",
          "section": "Chemistry",
          "text": "The energy of an electron in the $n$-th orbit of hydrogen is $E_n=-13.6/n^2$ eV. The energy for $n=3$ is.",
          "options": [
            {
              "id": "A",
              "text": "$-1.51\\,\\mathrm{eV}$"
            },
            {
              "id": "B",
              "text": "-4.53 eV"
            },
            {
              "id": "C",
              "text": "-13.6 eV"
            },
            {
              "id": "D",
              "text": "-0.85 eV"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] $E_3=-13.6/9=-1.51\\,\\mathrm{eV}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-124",
          "section": "Chemistry",
          "text": "The wavelength of the Balmer line arising from $n=4\\to2$ transition in hydrogen is approximately.",
          "options": [
            {
              "id": "A",
              "text": "486 nm"
            },
            {
              "id": "B",
              "text": "656 nm"
            },
            {
              "id": "C",
              "text": "434 nm"
            },
            {
              "id": "D",
              "text": "121 nm"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] Rydberg formula: $1/\\lambda=R(1/2^2-1/4^2)=R(3/16)$, so $\\lambda=16/(3R)\\approx16/(3\\cdot1.097\\times10^7)=4.86\\times10^{-7}\\,\\mathrm m=486\\,\\mathrm{nm}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-125",
          "section": "Chemistry",
          "text": "Assertion (A): The $3s$ orbital has lower energy than $3p$ in a multi-electron atom. Reason (R): $s$-orbitals have greater penetration towards the nucleus.",
          "options": [
            {
              "id": "A",
              "text": "Both A and R are true and R explains A"
            },
            {
              "id": "B",
              "text": "Both true but R does not explain A"
            },
            {
              "id": "C",
              "text": "A true, R false"
            },
            {
              "id": "D",
              "text": "A false, R true"
            }
          ],
          "correct": "A",
          "explanation": "[Atomic Structure] In multi-electron atoms, greater penetration of $s$ orbitals makes them less shielded and lower in energy than $p$ orbitals of the same shell.",
          "difficulty": "hard",
          "type": "assertion-reason"
        },
        {
          "id": "demo-test-chem-126",
          "section": "Chemistry",
          "text": "Which of the following has the highest first ionisation enthalpy?",
          "options": [
            {
              "id": "A",
              "text": "Ne"
            },
            {
              "id": "B",
              "text": "F"
            },
            {
              "id": "C",
              "text": "O"
            },
            {
              "id": "D",
              "text": "N"
            }
          ],
          "correct": "A",
          "explanation": "[Classification of Elements and Periodicity] Noble gases have completed shells and the highest ionisation enthalpy in their period; neon exceeds fluorine.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-127",
          "section": "Chemistry",
          "text": "Match the following.\\nList I: A) Li &nbsp; B) Be &nbsp; C) B &nbsp; D) C\\nList II: I) Group 2 &nbsp; II) Group 13 &nbsp; III) Group 1 &nbsp; IV) Group 14.",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-I, C-II, D-IV"
            },
            {
              "id": "B",
              "text": "A-I, B-III, C-II, D-IV"
            },
            {
              "id": "C",
              "text": "A-III, B-II, C-I, D-IV"
            },
            {
              "id": "D",
              "text": "A-IV, B-I, C-II, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Classification of Elements and Periodicity] Li is group 1, Be group 2, B group 13 and C group 14.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-chem-128",
          "section": "Chemistry",
          "text": "The correct order of atomic radii is.",
          "options": [
            {
              "id": "A",
              "text": "Li > Na > K"
            },
            {
              "id": "B",
              "text": "K > Na > Li"
            },
            {
              "id": "C",
              "text": "Na > Li > K"
            },
            {
              "id": "D",
              "text": "Li > K > Na"
            }
          ],
          "correct": "B",
          "explanation": "[Classification of Elements and Periodicity] Down a group, atomic radius increases: K > Na > Li.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-129",
          "section": "Chemistry",
          "text": "Which has the highest electron gain enthalpy (most negative) among the halogens?",
          "options": [
            {
              "id": "A",
              "text": "Cl"
            },
            {
              "id": "B",
              "text": "F"
            },
            {
              "id": "C",
              "text": "Br"
            },
            {
              "id": "D",
              "text": "I"
            }
          ],
          "correct": "A",
          "explanation": "[Classification of Elements and Periodicity] Chlorine has the most negative electron gain enthalpy because fluorine's small size causes electron-electron repulsion.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-130",
          "section": "Chemistry",
          "text": "An element with electronic configuration $[Ar]3d^{10}4s^1$ belongs to.",
          "options": [
            {
              "id": "A",
              "text": "Group 11, period 4"
            },
            {
              "id": "B",
              "text": "Group 1, period 4"
            },
            {
              "id": "C",
              "text": "Group 11, period 3"
            },
            {
              "id": "D",
              "text": "Group 12, period 4"
            }
          ],
          "correct": "A",
          "explanation": "[Classification of Elements and Periodicity] Copper ($Z=29$) has $[Ar]3d^{10}4s^1$, in group 11 and period 4.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-131",
          "section": "Chemistry",
          "text": "The shape of $\\mathrm{NH_3}$ is.",
          "options": [
            {
              "id": "A",
              "text": "trigonal pyramidal"
            },
            {
              "id": "B",
              "text": "tetrahedral"
            },
            {
              "id": "C",
              "text": "trigonal planar"
            },
            {
              "id": "D",
              "text": "bent"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding and Molecular Structure] $\\mathrm{NH_3}$ has 3 bonding pairs and 1 lone pair (sp$^3$), giving a trigonal pyramidal shape.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-132",
          "section": "Chemistry",
          "text": "The bond order of $\\mathrm{O_2^+}$ is.",
          "options": [
            {
              "id": "A",
              "text": "2.5"
            },
            {
              "id": "B",
              "text": "2"
            },
            {
              "id": "C",
              "text": "1.5"
            },
            {
              "id": "D",
              "text": "3"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding and Molecular Structure] $\\mathrm{O_2}$ has bond order 2. Removing one antibonding electron gives $\\mathrm{O_2^+}$ bond order $(10-5)/2=2.5$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-133",
          "section": "Chemistry",
          "text": "Which of the following is non-polar?",
          "options": [
            {
              "id": "A",
              "text": "CO$_2$"
            },
            {
              "id": "B",
              "text": "H$_2$O"
            },
            {
              "id": "C",
              "text": "NH$_3$"
            },
            {
              "id": "D",
              "text": "SO$_2$"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding and Molecular Structure] CO$_2$ is linear and the two C=O dipoles cancel, making the molecule non-polar.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-134",
          "section": "Chemistry",
          "text": "Match the following.\\nList I: A) $\\mathrm{CH_4}$ &nbsp; B) $\\mathrm{BF_3}$ &nbsp; C) $\\mathrm{BeCl_2}$ &nbsp; D) $\\mathrm{PCl_5}$\\nList II: I) Trigonal bipyramidal &nbsp; II) Trigonal planar &nbsp; III) Tetrahedral &nbsp; IV) Linear",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-IV, D-I"
            },
            {
              "id": "B",
              "text": "A-II, B-III, C-IV, D-I"
            },
            {
              "id": "C",
              "text": "A-III, B-IV, C-II, D-I"
            },
            {
              "id": "D",
              "text": "A-I, B-II, C-IV, D-III"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding and Molecular Structure] VSEPR: $\\mathrm{CH_4}$ tetrahedral, $\\mathrm{BF_3}$ trigonal planar, $\\mathrm{BeCl_2}$ linear, $\\mathrm{PCl_5}$ trigonal bipyramidal.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-chem-135",
          "section": "Chemistry",
          "text": "The hybridisation of the central atom in $\\mathrm{SF_6}$ is.",
          "options": [
            {
              "id": "A",
              "text": "$sp^3d^2$"
            },
            {
              "id": "B",
              "text": "$sp^3d$"
            },
            {
              "id": "C",
              "text": "$sp^3$"
            },
            {
              "id": "D",
              "text": "$d^2sp^3$"
            }
          ],
          "correct": "A",
          "explanation": "[Chemical Bonding and Molecular Structure] $\\mathrm{SF_6}$ has 6 bonding pairs and no lone pair, requiring $sp^3d^2$ hybridisation (octahedral).",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-136",
          "section": "Chemistry",
          "text": "\\,\\mathrm g$ of an impure $\\mathrm{CaCO_3}$ sample reacts completely with excess $\\mathrm{HCl}$ to produce .792\\,\\mathrm L$ of $\\mathrm{CO_2}$ at STP. The percentage purity of $\\mathrm{CaCO_3}$ in the sample is",
          "options": [
            {
              "id": "A",
              "text": "80%"
            },
            {
              "id": "B",
              "text": "60%"
            },
            {
              "id": "C",
              "text": "75%"
            },
            {
              "id": "D",
              "text": "90%"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $\\mathrm{CaCO_3+2HCl\\to CaCl_2+H_2O+CO_2}$. Moles $\\mathrm{CO_2}=1.792/22.4=0.08$ mol, so moles of pure $\\mathrm{CaCO_3}=0.08$, mass $=0.08\\times100=8\\,\\mathrm g$. Purity $=\\frac{8}{10}\\times100\\%=80\\%$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-137",
          "section": "Chemistry",
          "text": "The molarity of a solution obtained by mixing \\,\\mathrm{mL}$ of .5\\,\\mathrm M$ $\\mathrm{NaOH}$ with \\,\\mathrm{mL}$ of .0\\,\\mathrm M$ $\\mathrm{NaOH}$ is (assuming volumes are additive)",
          "options": [
            {
              "id": "A",
              "text": "1.1 M"
            },
            {
              "id": "B",
              "text": "1.0 M"
            },
            {
              "id": "C",
              "text": "1.25 M"
            },
            {
              "id": "D",
              "text": "0.8 M"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Total moles $=0.300\\times0.5+0.200\\times2.0=0.15+0.40=0.55$ mol. Total volume $=0.500\\,\\mathrm L$. Molarity $=0.55/0.5=1.1\\,\\mathrm M$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-138",
          "section": "Chemistry",
          "text": "The empirical formula of a compound containing $40\\%$ C, $6.7\\%$ H and $53.3\\%$ O by mass is.",
          "options": [
            {
              "id": "A",
              "text": "CH$_2$O"
            },
            {
              "id": "B",
              "text": "C$_2$H$_4$O$_2$"
            },
            {
              "id": "C",
              "text": "CHO"
            },
            {
              "id": "D",
              "text": "CH$_2$O$_2$"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Moles: C $=40/12=3.33$, H $=6.7/1=6.7$, O $=53.3/16=3.33$. Ratio $1:2:1$, empirical formula CH$_2$O.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-139",
          "section": "Chemistry",
          "text": "In the reaction $2\\mathrm{H_2}+\\mathrm{O_2}\\to2\\mathrm{H_2O}$, the mass of water formed from $4\\,\\mathrm g$ of $\\mathrm{H_2}$ is.",
          "options": [
            {
              "id": "A",
              "text": "36 g"
            },
            {
              "id": "B",
              "text": "18 g"
            },
            {
              "id": "C",
              "text": "9 g"
            },
            {
              "id": "D",
              "text": "72 g"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] $4\\,\\mathrm g$ $\\mathrm{H_2}=2$ mol. Reaction gives $2$ mol $\\mathrm{H_2O}=2\\times18=36\\,\\mathrm g$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-140",
          "section": "Chemistry",
          "text": "In the redox reaction $\\mathrm{KMnO_4 + FeSO_4 + H_2SO_4 \\to K_2SO_4 + MnSO_4 + Fe_2(SO_4)_3 + H_2O}$, the coefficients of $\\mathrm{KMnO_4}$ and $\\mathrm{FeSO_4}$ in the balanced equation are respectively",
          "options": [
            {
              "id": "A",
              "text": "2 and 10"
            },
            {
              "id": "B",
              "text": "1 and 5"
            },
            {
              "id": "C",
              "text": "2 and 5"
            },
            {
              "id": "D",
              "text": "5 and 2"
            }
          ],
          "correct": "A",
          "explanation": "[Stoichiometry] Mn changes $+7\\to+2$ (gain 5e-$), Fe changes $+2\\to+3$ (lose 1e-$). Cross-multiplying gives \\mathrm{KMnO_4}+10\\mathrm{FeSO_4}+8\\mathrm{H_2SO_4}\\to \\mathrm{K_2SO_4}+2\\mathrm{MnSO_4}+5\\mathrm{Fe_2(SO_4)_3}+8\\mathrm{H_2O}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "demo-test-chem-141",
          "section": "Chemistry",
          "text": "Which alkali metal has the lowest melting point?",
          "options": [
            {
              "id": "A",
              "text": "Cs"
            },
            {
              "id": "B",
              "text": "Na"
            },
            {
              "id": "C",
              "text": "K"
            },
            {
              "id": "D",
              "text": "Li"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block Elements] Down group 1 the metallic bonding weakens and melting points decrease; Cs (MP 28.5°C) is the lowest among common alkali metals.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-142",
          "section": "Chemistry",
          "text": "Match the following.\\nList I: A) Washing soda &nbsp; B) Baking soda &nbsp; C) Slaked lime &nbsp; D) Plaster of Paris\\nList II: I) $\\mathrm{Ca(OH)_2}$ &nbsp; II) $\\mathrm{Na_2CO_3\\cdot10H_2O}$ &nbsp; III) $\\mathrm{CaSO_4\\cdot\\frac12H_2O}$ &nbsp; IV) $\\mathrm{NaHCO_3}$",
          "options": [
            {
              "id": "A",
              "text": "A-II, B-IV, C-I, D-III"
            },
            {
              "id": "B",
              "text": "A-IV, B-II, C-I, D-III"
            },
            {
              "id": "C",
              "text": "A-II, B-I, C-IV, D-III"
            },
            {
              "id": "D",
              "text": "A-II, B-IV, C-III, D-I"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block Elements] Washing soda is $\\mathrm{Na_2CO_3\\cdot10H_2O}$, baking soda $\\mathrm{NaHCO_3}$, slaked lime $\\mathrm{Ca(OH)_2}$, plaster of Paris $\\mathrm{CaSO_4\\cdot\\frac12H_2O}$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-chem-143",
          "section": "Chemistry",
          "text": "Which of the following gives a brick-red flame test?",
          "options": [
            {
              "id": "A",
              "text": "Ca"
            },
            {
              "id": "B",
              "text": "Na"
            },
            {
              "id": "C",
              "text": "K"
            },
            {
              "id": "D",
              "text": "Ba"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block Elements] Calcium gives a brick-red flame; sodium golden yellow, potassium lilac, barium apple green.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-144",
          "section": "Chemistry",
          "text": "Be shows diagonal relationship with.",
          "options": [
            {
              "id": "A",
              "text": "Al"
            },
            {
              "id": "B",
              "text": "Mg"
            },
            {
              "id": "C",
              "text": "B"
            },
            {
              "id": "D",
              "text": "Si"
            }
          ],
          "correct": "A",
          "explanation": "[s-Block Elements] Be and Al show diagonal relationship due to similar charge/radius ratio and electronegativity.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-145",
          "section": "Chemistry",
          "text": "Aspirin is chemically.",
          "options": [
            {
              "id": "A",
              "text": "acetylsalicylic acid"
            },
            {
              "id": "B",
              "text": "salicylic acid"
            },
            {
              "id": "C",
              "text": "methyl salicylate"
            },
            {
              "id": "D",
              "text": "phenyl salicylate"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Aspirin is acetylsalicylic acid, used as an analgesic and antipyretic.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-146",
          "section": "Chemistry",
          "text": "Which of the following is an antibiotic?",
          "options": [
            {
              "id": "A",
              "text": "Penicillin"
            },
            {
              "id": "B",
              "text": "Aspirin"
            },
            {
              "id": "C",
              "text": "Paracetamol"
            },
            {
              "id": "D",
              "text": "Ranitidine"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Penicillin is an antibiotic; aspirin and paracetamol are analgesics/antipyretics, ranitidine is an antacid/antihistamine.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-147",
          "section": "Chemistry",
          "text": "Which class of drugs is used to reduce anxiety and mental tension?",
          "options": [
            {
              "id": "A",
              "text": "Tranquilizers"
            },
            {
              "id": "B",
              "text": "Analgesics"
            },
            {
              "id": "C",
              "text": "Antibiotics"
            },
            {
              "id": "D",
              "text": "Antacids"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Tranquilizers (e.g. diazepam) are used to treat stress, anxiety and mild mental diseases.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-148",
          "section": "Chemistry",
          "text": "Detergents are preferred over soaps in hard water because.",
          "options": [
            {
              "id": "A",
              "text": "they form soluble calcium/magnesium salts"
            },
            {
              "id": "B",
              "text": "they are cheaper"
            },
            {
              "id": "C",
              "text": "they are natural"
            },
            {
              "id": "D",
              "text": "they do not foam"
            }
          ],
          "correct": "A",
          "explanation": "[Chemistry in Everyday Life] Soap forms insoluble scum with Ca$^{2+}$/Mg$^{2+}$ in hard water, whereas synthetic detergents form soluble salts and remain effective.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-149",
          "section": "Chemistry",
          "text": "The IUPAC name of $\\mathrm{CH_3CH(CH_3)CH_2CH_3}$ is.",
          "options": [
            {
              "id": "A",
              "text": "2-methylbutane"
            },
            {
              "id": "B",
              "text": "isopentane"
            },
            {
              "id": "C",
              "text": "3-methylbutane"
            },
            {
              "id": "D",
              "text": "n-pentane"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Longest chain is 4 carbons (butane) with a methyl substituent at carbon 2: 2-methylbutane.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-150",
          "section": "Chemistry",
          "text": "The hybridisation of each carbon in ethyne ($\\mathrm{C_2H_2}$) is.",
          "options": [
            {
              "id": "A",
              "text": "sp"
            },
            {
              "id": "B",
              "text": "sp$^2$"
            },
            {
              "id": "C",
              "text": "sp$^3$"
            },
            {
              "id": "D",
              "text": "sp$^3$d"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Each carbon in the triple-bonded HC≡CH forms two sigma bonds (one C-H, one C-C) and is sp hybridised.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-151",
          "section": "Chemistry",
          "text": "Which of the following shows geometrical isomerism?",
          "options": [
            {
              "id": "A",
              "text": "but-2-ene"
            },
            {
              "id": "B",
              "text": "propene"
            },
            {
              "id": "C",
              "text": "2-methylpropene"
            },
            {
              "id": "D",
              "text": "ethene"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] But-2-ene ($\\mathrm{CH_3CH=CHCH_3}$) has different groups on each alkene carbon and shows cis-trans isomerism.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-152",
          "section": "Chemistry",
          "text": "The product of complete combustion of methane is.",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{CO_2}$ and $\\mathrm{H_2O}$"
            },
            {
              "id": "B",
              "text": "CO and H$_2$O"
            },
            {
              "id": "C",
              "text": "C and H$_2$O"
            },
            {
              "id": "D",
              "text": "CO$_2$ only"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] $\\mathrm{CH_4+2O_2\\to CO_2+2H_2O}$ on complete combustion.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-153",
          "section": "Chemistry",
          "text": "Ozonolysis of ethene followed by hydrolysis with Zn/H$_2$O gives.",
          "options": [
            {
              "id": "A",
              "text": "formaldehyde"
            },
            {
              "id": "B",
              "text": "acetaldehyde"
            },
            {
              "id": "C",
              "text": "acetone"
            },
            {
              "id": "D",
              "text": "formic acid"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] $\\mathrm{CH_2=CH_2}$ ozonolysis cleaves the double bond to give two molecules of formaldehyde ($\\mathrm{HCHO}$).",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-154",
          "section": "Chemistry",
          "text": "Which reagent converts an alkyne to a cis-alkene?",
          "options": [
            {
              "id": "A",
              "text": "H$_2$, Lindlar's catalyst"
            },
            {
              "id": "B",
              "text": "Na/liquid NH$_3$"
            },
            {
              "id": "C",
              "text": "H$_2$, Pt"
            },
            {
              "id": "D",
              "text": "KMnO$_4$"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Lindlar's catalyst (poisoned Pd) gives syn-addition producing a cis-alkene; Na/NH$_3$ gives trans.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-155",
          "section": "Chemistry",
          "text": "The most stable carbocation among the following is.",
          "options": [
            {
              "id": "A",
              "text": "tert-butyl cation"
            },
            {
              "id": "B",
              "text": "isopropyl cation"
            },
            {
              "id": "C",
              "text": "ethyl cation"
            },
            {
              "id": "D",
              "text": "methyl cation"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Carbocation stability: $3^\\circ>2^\\circ>1^\\circ>$methyl due to hyperconjugation and +I effect; tert-butyl is tertiary.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-156",
          "section": "Chemistry",
          "text": "Match the following.\\nList I: A) Alkane &nbsp; B) Alkene &nbsp; C) Alkyne &nbsp; D) Benzene\\nList II: I) $C_nH_{2n-2}$ &nbsp; II) $C_nH_{2n}$ &nbsp; III) $C_nH_{2n+2}$ &nbsp; IV) $C_6H_6$",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-II, C-I, D-IV"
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
              "text": "A-I, B-II, C-III, D-IV"
            }
          ],
          "correct": "A",
          "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Alkanes $C_nH_{2n+2}$, alkenes $C_nH_{2n}$, alkynes $C_nH_{2n-2}$, benzene $C_6H_6$.",
          "difficulty": "hard",
          "type": "match"
        },
        {
          "id": "demo-test-chem-157",
          "section": "Chemistry",
          "text": "The main gas responsible for the greenhouse effect is.",
          "options": [
            {
              "id": "A",
              "text": "CO$_2$"
            },
            {
              "id": "B",
              "text": "O$_2$"
            },
            {
              "id": "C",
              "text": "N$_2$"
            },
            {
              "id": "D",
              "text": "H$_2$"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] Carbon dioxide is the principal anthropogenic greenhouse gas absorbing outgoing infrared radiation.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-158",
          "section": "Chemistry",
          "text": "Acid rain is mainly caused by the oxides of.",
          "options": [
            {
              "id": "A",
              "text": "S and N"
            },
            {
              "id": "B",
              "text": "C and H"
            },
            {
              "id": "C",
              "text": "Na and K"
            },
            {
              "id": "D",
              "text": "Ca and Mg"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] $\\mathrm{SO_2}$ and $\\mathrm{NO_x}$ dissolve in atmospheric water to form sulphuric and nitric acids, causing acid rain.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-159",
          "section": "Chemistry",
          "text": "The ozone layer in the stratosphere is depleted mainly by.",
          "options": [
            {
              "id": "A",
              "text": "chlorofluorocarbons (CFCs)"
            },
            {
              "id": "B",
              "text": "carbon dioxide"
            },
            {
              "id": "C",
              "text": "methane"
            },
            {
              "id": "D",
              "text": "ammonia"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] CFCs release chlorine radicals in the stratosphere which catalytically destroy ozone.",
          "difficulty": "hard",
          "type": "theory"
        },
        {
          "id": "demo-test-chem-160",
          "section": "Chemistry",
          "text": "Match the following.\\nList I: A) BOD &nbsp; B) COD &nbsp; C) Photochemical smog &nbsp; D) Classical smog\\nList II: I) $\\mathrm{NO_x}$ + hydrocarbons + sunlight &nbsp; II) Smoke + fog + $\\mathrm{SO_2}$ &nbsp; III) Oxygen needed by microbes to decompose organic matter &nbsp; IV) Oxygen required to oxidise pollutants chemically",
          "options": [
            {
              "id": "A",
              "text": "A-III, B-IV, C-I, D-II"
            },
            {
              "id": "B",
              "text": "A-IV, B-III, C-I, D-II"
            },
            {
              "id": "C",
              "text": "A-III, B-I, C-IV, D-II"
            },
            {
              "id": "D",
              "text": "A-III, B-IV, C-II, D-I"
            }
          ],
          "correct": "A",
          "explanation": "[Environmental Chemistry] BOD measures biological oxygen demand, COD chemical oxygen demand; photochemical smog involves $\\mathrm{NO_x}$, hydrocarbons and sunlight, while classical smog is smoke+fog+$\\mathrm{SO_2}$.",
          "difficulty": "hard",
          "type": "match"
        }
      ]
    }
  ]
}

  var incoming = payload.exams || [];
  var existing = Array.isArray(window.BUNDLED_EXAMS.exams) ? window.BUNDLED_EXAMS.exams : [];
  var map = {};
  existing.forEach(function (exam) { if (exam && exam.id) map[String(exam.id)] = exam; });
  incoming.forEach(function (exam) { if (exam && exam.id) map[String(exam.id)] = exam; });
  window.BUNDLED_EXAMS.exams = Object.keys(map).map(function (id) { return map[id]; });
})();
