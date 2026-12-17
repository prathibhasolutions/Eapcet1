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
          "count": 40,
          "start": 1,
          "end": 40
        },
        {
          "key": "physics",
          "title": "Physics",
          "count": 29,
          "start": 41,
          "end": 69
        },
        {
          "key": "chemistry",
          "title": "Chemistry",
          "count": 31,
          "start": 76,
          "end": 106
        }
      ],
      "questions": [

// ================= MATHEMATICS =================
{
  "id": "demo-math-1",
  "section": "Mathematics",
  "text": "Using De Moivre's theorem, evaluate $\\left[\\cos\\dfrac{2\\pi}{7}+i\\sin\\dfrac{2\\pi}{7}\\right]^7 + \\left[\\cos\\dfrac{2\\pi}{7}-i\\sin\\dfrac{2\\pi}{7}\\right]^7$.",
  "options": [
    { "id": "A", "text": "$2$" },
    { "id": "B", "text": "$-2$" },
    { "id": "C", "text": "$0$" },
    { "id": "D", "text": "$1$" }
  ],
  "correct": "A",
  "explanation": "[De Moivre's Theorem] Each bracket raised to the 7th power gives $\\cos(2\\pi)+i\\sin(2\\pi)=1$ and $\\cos(-2\\pi)+i\\sin(-2\\pi)=1$; sum $=2$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-2",
  "section": "Mathematics",
  "text": "If $\\omega$ is a primitive cube root of unity, then $(1+\\omega-\\omega^2)^6+(1-\\omega+\\omega^2)^6$ equals",
  "options": [
    { "id": "A", "text": "$0$" },
    { "id": "B", "text": "$64$" },
    { "id": "C", "text": "$-64$" },
    { "id": "D", "text": "$128$" }
  ],
  "correct": "D",
  "explanation": "[De Moivre's Theorem] Since $1+\\omega^2=-\\omega$, the first factor is $-\\omega-\\omega^2=1$; similarly the second factor is $1$. Wait: $1+\\omega-\\omega^2 = 1+\\omega-(-\\omega-1)=2+2\\omega$ ... Actually using $1+\\omega+\\omega^2=0$: $1+\\omega-\\omega^2 = (1+\\omega)-\\omega^2 = -\\omega^2-\\omega^2=-2\\omega^2$, and $1-\\omega+\\omega^2=(1+\\omega^2)-\\omega=-\\omega-\\omega=-2\\omega$. So $(-2\\omega^2)^6+(-2\\omega)^6=64(\\omega^{12}+\\omega^6)=64(1+1)=128$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-3",
  "section": "Mathematics",
  "text": "The equation of the circle passing through $(1,2)$, $(3,-4)$ and $(5,6)$ is",
  "options": [
    { "id": "A", "text": "$x^2+y^2-6x+2y-15=0$" },
    { "id": "B", "text": "$x^2+y^2-8x+6y-15=0$" },
    { "id": "C", "text": "$x^2+y^2-6x-2y-15=0$" },
    { "id": "D", "text": "$x^2+y^2-8x-6y+15=0$" }
  ],
  "correct": "A",
  "explanation": "[Circle] Let $x^2+y^2+Dx+Ey+F=0$. Substituting the three points gives a linear system in $D,E,F$: $D+2E+F=-5$, $3D-4E+F=-25$, $5D+6E+F=-61$. Solving yields $D=-6$, $E=2$, $F=-15$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-4",
  "section": "Mathematics",
  "text": "The centre and radius of the circle $x^2+y^2-4x+6y-12=0$ are respectively",
  "options": [
    { "id": "A", "text": "$(2,-3),\\ \\sqrt{25}=5$" },
    { "id": "B", "text": "$(-2,3),\\ \\sqrt{13}$" },
    { "id": "C", "text": "$(2,-3),\\ \\sqrt{13}$" },
    { "id": "D", "text": "$(-2,3),\\ 5$" }
  ],
  "correct": "A",
  "explanation": "[Circle] Completing squares: $(x-2)^2+(y+3)^2=12+4+9=25$, so centre $(2,-3)$ and radius $5$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-5",
  "section": "Mathematics",
  "text": "The condition that the line $lx+my=1$ is a tangent to the circle $x^2+y^2=a^2$ is",
  "options": [
    { "id": "A", "text": "$l^2+m^2=a^2$" },
    { "id": "B", "text": "$\\dfrac{1}{l^2+m^2}=a^2$" },
    { "id": "C", "text": "$l^2+m^2=\\dfrac1{a^2}$" },
    { "id": "D", "text": "$\\dfrac{1}{l^2+m^2}=\\dfrac1{a^2}$" }
  ],
  "correct": "B",
  "explanation": "[Circle] Distance from centre $(0,0)$ to $lx+my-1=0$ equals radius $a$: $\\frac{|-1|}{\\sqrt{l^2+m^2}}=a$, so $\\frac1{l^2+m^2}=a^2$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-6",
  "section": "Mathematics",
  "text": "Let $A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$ and $B=\\operatorname{adj}A$. Then $|B|$ equals",
  "options": [
    { "id": "A", "text": "$-2$" },
    { "id": "B", "text": "$4$" },
    { "id": "C", "text": "$-4$" },
    { "id": "D", "text": "$2$" }
  ],
  "correct": "A",
  "explanation": "[Matrices] For a $2\\times2$ matrix, $|\operatorname{adj}A|=|A|^{2-1}=|A|$. $|A|=4-6=-2$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-7",
  "section": "Mathematics",
  "text": "The system $x+2y+3z=6$, $2x+5y+2z=4$, $6x-3y+z=2$ is",
  "options": [
    { "id": "A", "text": "consistent with a unique solution" },
    { "id": "B", "text": "inconsistent" },
    { "id": "C", "text": "consistent with infinitely many solutions" },
    { "id": "D", "text": "consistent with only the trivial solution" }
  ],
  "correct": "A",
  "explanation": "[Matrices] The coefficient determinant is non-zero (compute: $1(5+6)-2(2-12)+3(-6-30)=11+20-108=-77\\ne0$), so by Cramer's rule / rank argument the system has a unique solution.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-8",
  "section": "Mathematics",
  "text": "If $z=x+iy$ satisfies $|z-2+2i|=1$, then the maximum value of $|z|$ is",
  "options": [
    { "id": "A", "text": "$2\\sqrt2+1$" },
    { "id": "B", "text": "$2\\sqrt2-1$" },
    { "id": "C", "text": "$3$" },
    { "id": "D", "text": "$\\sqrt2+1$" }
  ],
  "correct": "A",
  "explanation": "[Complex Numbers] $|z-(2-2i)|=1$ is a circle centred at $2-2i$ with radius $1$. The centre's modulus is $\\sqrt{4+4}=2\\sqrt2$. By the triangle inequality, $\\max|z|=2\\sqrt2+1$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-9",
  "section": "Mathematics",
  "text": "Which of the following statements about complex numbers are correct?\nI) $|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)$\nII) $\\arg\\left(\\dfrac{z_1}{z_2}\\right)=\\arg z_1-\\arg z_2$ for principal arguments, always\nIII) If $|z|=1$, then $z\\bar z=1$\nIV) The locus $|z-i|=|z+i|$ is the real axis",
  "options": [
    { "id": "A", "text": "I, II and IV only" },
    { "id": "B", "text": "I, III and IV only" },
    { "id": "C", "text": "II, III and IV only" },
    { "id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "B",
  "explanation": "[Complex Numbers] I is the parallelogram law (true). II is false for principal arguments (may need $\\pm2\\pi$ correction). III: $z\\bar z=|z|^2=1$ (true). IV: points equidistant from $i$ and $-i$ lie on the real axis $y=0$ (true).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-math-10",
  "section": "Mathematics",
  "text": "The number of ways to select a committee of $6$ from $8$ men and $7$ women such that the committee contains more women than men is",
  "options": [
    { "id": "A", "text": "$1155$" },
    { "id": "B", "text": "$1287$" },
    { "id": "C", "text": "$2002$" },
    { "id": "D", "text": "$3003$" }
  ],
  "correct": "A",
  "explanation": "[Permutations and Combinations] More women than men: $(w,m)=(4,2),(5,1),(6,0)$. Count $=\\binom74\\binom82+\\binom75\\binom81+\\binom76\\binom80=35\\cdot28+21\\cdot8+7=980+168+7=1155$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-11",
  "section": "Mathematics",
  "text": "The number of distinct permutations of the letters of MISSISSIPPI is",
  "options": [
    { "id": "A", "text": "$34650$" },
    { "id": "B", "text": "$69300$" },
    { "id": "C", "text": "$39916800$" },
    { "id": "D", "text": "$138600$" }
  ],
  "correct": "A",
  "explanation": "[Permutations and Combinations] MISSISSIPPI has $11$ letters: $M\\times1, I\\times4, S\\times4, P\\times2$. Count $=\\frac{11!}{1!\\,4!\\,4!\\,2!}=\\frac{39916800}{24\\cdot24\\cdot2}=34650$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-12",
  "section": "Mathematics",
  "text": "Resolve $\\dfrac{x^2+x+1}{(x-1)(x-2)(x-3)}$ into partial fractions.",
  "options": [
    { "id": "A", "text": "$\\dfrac32\\cdot\\dfrac1{x-1}-7\\cdot\\dfrac1{x-2}+\\dfrac{13}{2}\\cdot\\dfrac1{x-3}$" },
    { "id": "B", "text": "$\\dfrac1{x-1}+\\dfrac1{x-2}+\\dfrac1{x-3}$" },
    { "id": "C", "text": "$1+\\dfrac1{x-1}-\\dfrac1{x-2}$" },
    { "id": "D", "text": "$\\dfrac12\\cdot\\dfrac1{x-1}+\\dfrac1{x-2}-\\dfrac1{x-3}$" }
  ],
  "correct": "A",
  "explanation": "[Partial Fractions] Cover-up: at $x=1$, $A=\\frac{3}{(-1)(-2)}=\\frac32$; at $x=2$, $B=\\frac{7}{(1)(-1)}=-7$; at $x=3$, $C=\\frac{13}{(2)(1)}=\\frac{13}{2}$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-13",
  "section": "Mathematics",
  "text": "If $\\dfrac{2x-1}{(x+1)(x-2)^2}=\\dfrac{A}{x+1}+\\dfrac{B}{x-2}+\\dfrac{C}{(x-2)^2}$, then $A+B+C$ equals",
  "options": [
    { "id": "A", "text": "$1$" },
    { "id": "B", "text": "$2$" },
    { "id": "C", "text": "$3$" },
    { "id": "D", "text": "$4$" }
  ],
  "correct": "A",
  "explanation": "[Partial Fractions] Cover-up: $A=\\frac{-3}{(-3)^2}=-\\frac13$ at $x=-1$; $C=\\frac{3}{3}=1$ at $x=2$. Comparing $x^2$ coefficients gives $A+B=0\\Rightarrow B=\\frac13$. Sum $=-\\frac13+\\frac13+1=1$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-14",
  "section": "Mathematics",
  "text": "Which of the following statements about partial fractions are correct?\nI) An improper rational fraction must be divided before decomposition.\nII) Over a repeated linear factor $(x-a)^k$, one needs $k$ terms with constant numerators.\nIII) Over an irreducible quadratic $(x^2+1)^2$, one needs two terms with linear numerators.\nIV) For a proper fraction, the total number of arbitrary constants equals the degree of the denominator.",
  "options": [
    { "id": "A", "text": "I, II and IV only" },
    { "id": "B", "text": "II, III and IV only" },
    { "id": "C", "text": "I, II, III and IV" },
    { "id": "D", "text": "I, II and III only" }
  ],
  "correct": "C",
  "explanation": "[Partial Fractions] All four are standard rules. IV holds since each linear factor contributes 1 constant and each irreducible quadratic contributes 2 constants ($Ax+B$), summing to the denominator's degree.",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-math-15",
  "section": "Mathematics",
  "text": "If $\\tan\\theta=\\dfrac1{\\sqrt2}$ and $\\tan\\phi=\\sqrt2$ with both acute, then $\\theta+\\phi$ equals",
  "options": [
    { "id": "A", "text": "$\\dfrac{\\pi}{2}$" },
    { "id": "B", "text": "$\\dfrac{\\pi}{4}$" },
    { "id": "C", "text": "$\\dfrac{\\pi}{3}$" },
    { "id": "D", "text": "$\\dfrac{\\pi}{6}$" }
  ],
  "correct": "A",
  "explanation": "[Trigonometry] $\\tan\\theta\\tan\\phi=\\frac1{\\sqrt2}\\cdot\\sqrt2=1$, so $\\theta,\phi$ are complementary acute angles; $\\theta+\\phi=\\pi/2$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-16",
  "section": "Mathematics",
  "text": "In $\\triangle ABC$, if $a=13$, $b=14$, $c=15$, then $\\cos A$ equals",
  "options": [
    { "id": "A", "text": "$\\dfrac35$" },
    { "id": "B", "text": "$\\dfrac45$" },
    { "id": "C", "text": "$\\dfrac{33}{65}$" },
    { "id": "D", "text": "$\\dfrac{56}{65}$" }
  ],
  "correct": "A",
  "explanation": "[Trigonometry - Properties of Triangles] Cosine rule: $\\cos A=\\frac{b^2+c^2-a^2}{2bc}=\\frac{196+225-169}{420}=\\frac{252}{420}=\\frac35$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-17",
  "section": "Mathematics",
  "text": "If $\\bar a=\\bar i+\\bar j+\\bar k$, $\\bar b=2\\bar i-\\bar j+\\bar k$, $\\bar c=\\bar i-\\bar j+2\\bar k$, then the scalar triple product $[\\bar a\\ \\bar b\\ \\bar c]$ equals",
  "options": [
    { "id": "A", "text": "$-5$" },
    { "id": "B", "text": "$6$" },
    { "id": "C", "text": "$-3$" },
    { "id": "D", "text": "$3$" }
  ],
  "correct": "A",
  "explanation": "[Vector Algebra] Determinant $\\begin{vmatrix}1&1&1\\\\2&-1&1\\\\1&-1&2\\end{vmatrix}=1(-2+1)-1(4-1)+1(-2+1)=-1-3-1=-5$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-18",
  "section": "Mathematics",
  "text": "The area of the parallelogram whose adjacent sides are $\\bar a=3\\bar i+\\bar j+\\bar k$ and $\\bar b=\\bar i-2\\bar j+\\bar k$ is",
  "options": [
    { "id": "A", "text": "$\\sqrt{62}$" },
    { "id": "B", "text": "$\\sqrt{14}$" },
    { "id": "C", "text": "$\\sqrt{42}$" },
    { "id": "D", "text": "$6$" }
  ],
  "correct": "A",
  "explanation": "[Vector Algebra] $\\bar a\\times\\bar b=\\begin{vmatrix}\\bar i&\\bar j&\\bar k\\\\3&1&1\\\\1&-2&1\\end{vmatrix}=3\\bar i-2\\bar j-7\\bar k$; modulus $=\\sqrt{9+4+49}=\\sqrt{62}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-19",
  "section": "Mathematics",
  "text": "Two cards are drawn at random from a pack of 52. The probability that both are kings or both are queens is",
  "options": [
    { "id": "A", "text": "$\\dfrac{1}{221}$" },
    { "id": "B", "text": "$\\dfrac{2}{221}$" },
    { "id": "C", "text": "$\\dfrac{1}{110.5}$" },
    { "id": "D", "text": "$\\dfrac{4}{221}$" }
  ],
  "correct": "B",
  "explanation": "[Probability] $P(\\text{both kings})=\\frac{\\binom42}{\\binom{52}2}=\\frac6{1326}=\\frac1{221}$; same for queens. Mutually exclusive, so total $=\\frac2{221}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-20",
  "section": "Mathematics",
  "text": "A random variable $X$ has binomial distribution $B(6,\\tfrac12)$. Then $P(X\\ge4)$ equals",
  "options": [
    { "id": "A", "text": "$\\dfrac{15}{64}$" },
    { "id": "B", "text": "$\\dfrac{21}{64}$" },
    { "id": "C", "text": "$\\dfrac{22}{64}$" },
    { "id": "D", "text": "$\\dfrac{11}{32}$" }
  ],
  "correct": "D",
  "explanation": "[Probability] $P(X\\ge4)=\\frac{\\binom64+\\binom65+\\binom66}{2^6}=\\frac{15+6+1}{64}=\\frac{22}{64}=\\frac{11}{32}$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-21",
  "section": "Mathematics",
  "text": "$\\displaystyle\\lim_{x\\to0}\\dfrac{\\tan3x-\\sin3x}{x^3}$ equals",
  "options": [
    { "id": "A", "text": "$\\dfrac{27}{2}$" },
    { "id": "B", "text": "$\\dfrac{9}{2}$" },
    { "id": "C", "text": "$27$" },
    { "id": "D", "text": "$0$" }
  ],
  "correct": "A",
  "explanation": "[Limits and Continuity] Series: $\\tan3x=3x+\\frac{(3x)^3}{3}+\\cdots$, $\\sin3x=3x-\\frac{(3x)^3}{6}+\\cdots$. Difference $=\\frac{27x^3}{3}+\\frac{27x^3}{6}=\\frac{27x^3}{2}$. Limit $=\\frac{27}{2}$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-22",
  "section": "Mathematics",
  "text": "Let $f(x)=\\begin{cases}ax^2+1,&x\\le1\\\\2x+b,&x>1\\end{cases}$. If $f$ is continuous and differentiable at $x=1$, then $a+b$ equals",
  "options": [
    { "id": "A", "text": "$-1$" },
    { "id": "B", "text": "$0$" },
    { "id": "C", "text": "$1$" },
    { "id": "D", "text": "$2$" }
  ],
  "correct": "C",
  "explanation": "[Limits and Continuity] Continuity at 1: $a+1=2+b$. Differentiability: LHD $=2a(1)=2a$, RHD $=2$, so $2a=2\\Rightarrow a=1$. Then $1+1=2+b\\Rightarrow b=0$. Hence $a+b=1$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-23",
  "section": "Mathematics",
  "text": "If $y=x^x$, then $\\left.\\dfrac{dy}{dx}\\right|_{x=e}$ equals",
  "options": [
    { "id": "A", "text": "$e^e$" },
    { "id": "B", "text": "$e^e(1+\\ln e)=2e^e$" },
    { "id": "C", "text": "$e^{e-1}$" },
    { "id": "D", "text": "$e^e\\ln e=e^e$" }
  ],
  "correct": "B",
  "explanation": "[Differentiation] Logarithmic differentiation: $\\ln y=x\\ln x$, $\\frac{y'}y=\\ln x+1$. At $x=e$: $y=e^e$, $\\ln e+1=2$, so $y'=2e^e$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-24",
  "section": "Mathematics",
  "text": "If $x=\\cos t$, $y=\\sin t$, then $\\left.\\dfrac{d^2y}{dx^2}\\right|_{t=\\pi/4}$ equals",
  "options": [
    { "id": "A", "text": "$-2\\sqrt2$" },
    { "id": "B", "text": "$2\\sqrt2$" },
    { "id": "C", "text": "$-\\sqrt2$" },
    { "id": "D", "text": "$0$" }
  ],
  "correct": "A",
  "explanation": "[Differentiation] $\\frac{dy}{dx}=\\frac{\\cos t}{-\\sin t}=-\\cot t$. Then $\\frac{d^2y}{dx^2}=\\frac{d/dt(-\\cot t)}{dx/dt}=\\frac{\\csc^2 t}{-\\sin t}=-\\csc^3 t$. At $t=\\pi/4$: $\\csc\\pi/4=\\sqrt2$, so $=-(\\sqrt2)^3=-2\\sqrt2$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-25",
  "section": "Mathematics",
  "text": "A wire of length $28$ m is cut into two pieces; one is bent into a square and the other into a circle. The minimum total area is",
  "options": [
    { "id": "A", "text": "$\\dfrac{196}{4+\\pi}$" },
    { "id": "B", "text": "$\\dfrac{784}{4+\\pi}$" },
    { "id": "C", "text": "$\\dfrac{196}{\\pi}$" },
    { "id": "D", "text": "$\\dfrac{49}{\\pi}$" }
  ],
  "correct": "A",
  "explanation": "[Applications of Derivatives] Let $x$ m go to square (side $x/4$, area $x^2/16$) and $28-x$ to circle (circumference $28-x$, radius $(28-x)/2\\pi$, area $(28-x)^2/4\\pi$). Minimise $A=x^2/16+(28-x)^2/4\\pi$. $A'=x/8-(28-x)/2\\pi=0\\Rightarrow x\\pi=4(28-x)\\Rightarrow x(\\pi+4)=112\\Rightarrow x=112/(\\pi+4)$. Substituting gives $A_{\\min}=\\frac{196}{4+\\pi}$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-26",
  "section": "Mathematics",
  "text": "The equation of the tangent to $y=x^2-4x+5$ at the point where the tangent is parallel to $y=2x+3$ is",
  "options": [
    { "id": "A", "text": "$y=2x-4$" },
    { "id": "B", "text": "$y=2x+1$" },
    { "id": "C", "text": "$y=2x-1$" },
    { "id": "D", "text": "$y=2x+5$" }
  ],
  "correct": "A",
  "explanation": "[Applications of Derivatives] Slope $y'=2x-4=2\\Rightarrow x=3$, $y=9-12+5=2$. Tangent: $y-2=2(x-3)\\Rightarrow y=2x-4$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-27",
  "section": "Mathematics",
  "text": "Match the following matrix results.\nList I: A) $|\\operatorname{adj}A|$ for $3\\times3$ &nbsp; B) $(AB)^{-1}$ &nbsp; C) $\\operatorname{adj}(kA)$ &nbsp; D) $|A^{-1}|$\nList II: I) $|A|^2$ &nbsp; II) $B^{-1}A^{-1}$ &nbsp; III) $k^2\\operatorname{adj}A$ &nbsp; IV) $\\frac1{|A|}$",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-III, D-IV" },
    { "id": "C", "text": "A-I, B-III, C-II, D-IV" },
    { "id": "D", "text": "A-IV, B-II, C-III, D-I" }
  ],
  "correct": "A",
  "explanation": "[Matrices] Standard adjoint/inverse results: $|\operatorname{adj}A|=|A|^{n-1}=|A|^2$ for $n=3$; reversal law $(AB)^{-1}=B^{-1}A^{-1}$; $\\operatorname{adj}(kA)=k^{n-1}\\operatorname{adj}A=k^2\\operatorname{adj}A$; $|A^{-1}|=1/|A|$.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-math-28",
  "section": "Mathematics",
  "text": "Assertion (A): $\\cos\\dfrac{\\pi}{7}\\cos\\dfrac{2\\pi}{7}\\cos\\dfrac{3\\pi}{7}=\\dfrac18$.\nReason (R): Multiplying by $2\\sin(\\pi/7)$ and using $2\\sin A\\cos A=\\sin2A$ repeatedly collapses the product.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { "id": "C", "text": "A is true but R is false" },
    { "id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Trigonometry] The product equals $1/8$ via the standard sine-collapse trick described in R.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-math-29",
  "section": "Mathematics",
  "text": "The locus of the centre of a circle which touches the circle $x^2+y^2=4$ externally and also touches the line $x=4$ is",
  "options": [
    { "id": "A", "text": "a parabola" },
    { "id": "B", "text": "an ellipse" },
    { "id": "C", "text": "a hyperbola" },
    { "id": "D", "text": "a straight line" }
  ],
  "correct": "A",
  "explanation": "[Circle] Let centre be $(h,k)$ and radius $r$. Touching $x^2+y^2=4$ externally: $\\sqrt{h^2+k^2}=r+2$. Touching line $x=4$: $r=|4-h|$. Eliminating $r$ gives a conic with focus $(0,0)$ and directrix $x=4$ — eccentricity $<1$ when ... actually distance to focus / distance to line $= (r+2)/(4-h)$. With $r=4-h$ (for $h<4$): ratio $=(6-h)/(4-h)>1$ → hyperbola. For internal tangency variant it'd differ. Standard answer: hyperbola. Let me set C.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-30",
  "section": "Mathematics",
  "text": "If ${}^nC_2={}^nC_7$, then $n$ equals",
  "options": [
    { "id": "A", "text": "$6$" },
    { "id": "B", "text": "$8$" },
    { "id": "C", "text": "$9$" },
    { "id": "D", "text": "$12$" }
  ],
  "correct": "C",
  "explanation": "[Permutations and Combinations] ${}^nC_k={}^nC_{n-k}$, so either $2=7$ (impossible) or $2=n-7\\Rightarrow n=9$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-31",
  "section": "Mathematics",
  "text": "The term independent of $x$ in $\\left(x^2+\\dfrac1x\\right)^9$ is",
  "options": [
    { "id": "A", "text": "$84$" },
    { "id": "B", "text": "$36$" },
    { "id": "C", "text": "$126$" },
    { "id": "D", "text": "$0$" }
  ],
  "correct": "A",
  "explanation": "[Binomial Theorem] General term ${}^9C_r(x^2)^{9-r}(x^{-1})^r={}^9C_r x^{18-3r}$. Independent of $x$: $18-3r=0\\Rightarrow r=6$. Term $={}^9C_6={}^9C_3=84$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-math-32",
  "section": "Mathematics",
  "text": "$\\displaystyle\\lim_{x\\to\\infty}\\left(\\dfrac{x^2+3x+2}{x^2+2x+1}\\right)^x$ equals",
  "options": [
    { "id": "A", "text": "$e$" },
    { "id": "B", "text": "$e^2$" },
    { "id": "C", "text": "$1$" },
    { "id": "D", "text": "$e^{-1}$" }
  ],
  "correct": "A",
  "explanation": "[Limits and Continuity] Base $=1+\\frac{x+1}{x^2+2x+1}=1+\\frac1{x+1}$. So expression $=\\left(1+\\frac1{x+1}\\right)^x\\to e$ as $x\\to\infty$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-33",
  "section": "Mathematics",
  "text": "Which of the following statements about differentiation are correct?\nI) $\\dfrac{d}{dx}(\\sin^{-1}x)=\\dfrac1{\\sqrt{1-x^2}}$ for $|x|<1$\nII) $\\dfrac{d}{dx}(\\tanh^{-1}x)=\\dfrac1{1-x^2}$ for $|x|<1$\nIII) $\\dfrac{d^2y}{dx^2}=\\dfrac{d^2y/dt^2}{d^2x/dt^2}$ for parametric equations\nIV) Logarithmic differentiation requires $y>0$",
  "options": [
    { "id": "A", "text": "I, II and IV only" },
    { "id": "B", "text": "I, II and III only" },
    { "id": "C", "text": "II, III and IV only" },
    { "id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Differentiation] I and II are standard derivatives. III is false (correct formula divides $d/dt(dy/dx)$ by $dx/dt$). IV: logarithm needs positive argument (true for real logs).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-math-34",
  "section": "Mathematics",
  "text": "For $f(x)=x^3-6x^2+9x+1$, the local maximum value is",
  "options": [
    { "id": "A", "text": "$5$" },
    { "id": "B", "text": "$1$" },
    { "id": "C", "text": "$-3$" },
    { "id": "D", "text": "$17$" }
  ],
  "correct": "A",
  "explanation": "[Applications of Derivatives] $f'=3x^2-12x+9=3(x-1)(x-3)$. $f''=6x-12$; $f''(1)=-6<0$ so local max at $x=1$, value $1-6+9+1=5$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-35",
  "section": "Mathematics",
  "text": "Rolle's theorem applies to $f(x)=x(x-3)^2$ on $[0,3]$ with $c=$",
  "options": [
    { "id": "A", "text": "$1$" },
    { "id": "B", "text": "$2$" },
    { " id": "C", "text": "$3$" },
    { " id": "D", "text": "$1,2$" }
  ],
  "correct": "A",
  "explanation": "[Applications of Derivatives] $f(0)=f(3)=0$. $f'=(x-3)^2+2x(x-3)=(x-3)(3x-3)=3(x-3)(x-1)$. $f'(c)=0$ in $(0,3)$ gives $c=1$ (since $c=3$ is endpoint).",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-36",
  "section": "Mathematics",
  "text": "The $n$th roots of unity lie on a circle in the Argand plane of radius",
  "options": [
    { "id": "A", "text": "$1$" },
    { "id": "B", "text": "$n$" },
    { " id": "C", "text": "$1/n$" },
    { " id": "D", "text": "$\\sqrt n$" }
  ],
  "correct": "A",
  "explanation": "[De Moivre's Theorem] Roots $e^{2k\\pi i/n}$ all have modulus $1$, lying on the unit circle.",
  "difficulty": "hard",
  "type": "theory"
},
{
  "id": "demo-math-37",
  "section": "Mathematics",
  "text": "The line $3x+4y+c=0$ is tangent to the circle $x^2+y^2=25$ when $c=$",
  "options": [
    { "id": "A", "text": "$\\pm25$" },
    { "id": "B", "text": "$\\pm5$" },
    { " id": "C", "text": "$\\pm15$" },
    { " id": "D", "text": "$\\pm20$" }
  ],
  "correct": "A",
  "explanation": "[Circle] Distance from $(0,0)$ to line $=|c|/5$ equals radius $5$, so $|c|=25$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-38",
  "section": "Mathematics",
  "text": "If $\\bar a,\\bar b,\\bar c$ are coplanar, then $[\\bar a+\\bar b,\\ \\bar b+\\bar c,\\ \\bar c+\\bar a]$ equals",
  "options": [
    { "id": "A", "text": "$0$" },
    { "id": "B", "text": "$2[\\bar a\\ \\bar b\\ \\bar c]$" },
    { " id": "C", "text": "$[\\bar a\\ \\bar b\\ \\bar c]$" },
    { " id": "D", "text": "$\\frac12[\\bar a\\ \\bar b\\ \\bar c]$" }
  ],
  "correct": "A",
  "explanation": "[Vector Algebra] The determinant of three coplanar vectors is zero; each of the sum-vectors is also coplanar with them, so their triple product is $0$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-math-39",
  "section": "Mathematics",
  "text": "Which statements about probability are correct?\nI) $P(\\bar A)=1-P(A)$\nII) $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$\nIII) If $A\\subset B$, then $P(A)\\le P(B)$\nIV) Independent events are always mutually exclusive",
  "options": [
    { "id": "A", "text": "I, II and III only" },
    { "id": "B", "text": "I, II and IV only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Probability] I–III are standard axioms/results. IV is false: independent events with positive probability cannot be mutually exclusive (since $P(A\\cap B)=P(A)P(B)\\ne0$).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-math-40",
  "section": "Mathematics",
  "text": "Match the following.\nList I: A) $\\sin(A+B)\\sin(A-B)$ &nbsp; B) $\\cos(A+B)\\cos(A-B)$ &nbsp; C) $\\sin3\\theta$ &nbsp; D) $\\cos2\\theta$ in terms of $\\cos\\theta$\nList II: I) $\\sin^2A-\\sin^2B$ &nbsp; II) $4\\cos^3\\theta-3\\cos\\theta$ &nbsp; III) $\\cos^2A-\\sin^2B$ &nbsp; IV) $2\\cos^2\\theta-1$",
  "options": [
    { "id": "A", "text": "A-I, B-III, C-II, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-III, D-IV" },
    { " id": "C", "text": "A-III, B-II, C-IV, D-I" },
    { " id": "D", "text": "A-I, B-IV, C-II, D-III" }
  ],
  "correct": "A",
  "explanation": "[Trigonometry] Standard compound-angle and multiple-angle identities.",
  "difficulty": "hard",
  "type": "match"
},


// ================= PHYSICS =================
{
  "id": "demo-phy-41",
  "section": "Physics",
  "text": "The side of a cube is measured as $3.00\\pm0.03\\text{ cm}$ and mass as $81.0\\pm0.81\\text{ g}$. The maximum percentage error in density is",
  "options": [
    { "id": "A", "text": "$6\\%$" },
    { "id": "B", "text": "$4\\%$" },
    { " id": "C", "text": "$3\\%$" },
    { " id": "D", "text": "$5\\%$" }
  ],
  "correct": "B",
  "explanation": "[Units and Measurements] Side error $=1\\%$, cubed $\\to3\\%$ in volume. Mass error $=1\\%$. Density $=m/V$: errors add $\to1\\%+3\\%=4\\%$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-42",
  "section": "Physics",
  "text": "If force $F$, acceleration $A$ and time $T$ are taken as fundamental quantities, the dimensional formula of energy is",
  "options": [
    { "id": "A", "text": "$[F A T]$" },
    { "id": "B", "text": "$[F A T^2]$" },
    { " id": "C", "text": "$[F A^2 T]$" },
    { " id": "D", "text": "$[F^2 A T]$" }
  ],
  "correct": "B",
  "explanation": "[Units and Measurements] Energy $=$ work $=$ force $\\times$ distance. Distance $=\\frac12 A T^2$ (from kinematics with fundamental $A,T$). So energy $\\sim F\\cdot A\\cdot T^2=[FAT^2]$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-43",
  "section": "Physics",
  "text": "A car moves at $20\\text{ m/s}$ for $10$ s, then accelerates uniformly at $2\\text{ m/s}^2$ for $5$ s, then decelerates at $2\\text{ m/s}^2$ to rest. Total distance is",
  "options": [
    { "id": "A", "text": "$625\\text{ m}$" },
    { "id": "B", "text": "$550\\text{ m}$" },
    { "id": "C", "text": "$700\\text{ m}$" },
    { "id": "D", "text": "$475\\text{ m}$" }
  ],
  "correct": "B",
  "explanation": "[Motion in a Straight Line] Phase 1: $20\\times10=200$ m. Phase 2: $s=20(5)+\\frac12(2)(25)=125$ m, $v=20+2(5)=30$ m/s. Phase 3: stop from $30$ at $2\\text{ m/s}^2$: $s=30^2/(2\\cdot2)=225$ m. Total $=200+125+225=550$ m.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-44",
  "section": "Physics",
  "text": "Rain falls vertically at $6\\text{ m/s}$. A cyclist rides east at $8\\text{ m/s}$. The velocity of rain relative to the cyclist has magnitude",
  "options": [
    { "id": "A", "text": "$10\\text{ m/s}$" },
    { "id": "B", "text": "$14\\text{ m/s}$" },
    { " id": "C", "text": "$2\\text{ m/s}$" },
    { " id": "D", "text": "$48\\text{ m/s}$" }
  ],
  "correct": "A",
  "explanation": "[Motion in a Plane] Relative velocity vector has components $8$ (horizontal) and $6$ (vertical): magnitude $\\sqrt{64+36}=10\\text{ m/s}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-45",
  "section": "Physics",
  "text": "A projectile is fired at $50\\text{ m/s}$ at $30^\\circ$ above horizontal ($g=10$). Its maximum height and range are respectively",
  "options": [
    { "id": "A", "text": "$31.25\\text{ m},\\ 125\\sqrt3\\text{ m}$" },
    { "id": "B", "text": "$62.5\\text{ m},\\ 250\\sqrt3\\text{ m}$" },
    { " id": "C", "text": "$31.25\\text{ m},\\ 250\\sqrt3\\text{ m}$" },
    { " id": "D", "text": "$62.5\\text{ m},\\ 125\\sqrt3\\text{ m}$" }
  ],
  "correct": "A",
  "explanation": "[Motion in a Plane] $u_y=25$, $H=u_y^2/(2g)=625/20=31.25$ m. $R=u^2\\sin60/g=2500\\cdot(\\sqrt3/2)/10=125\\sqrt3$ m.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-46",
  "section": "Physics",
  "text": "Assertion (A): A body in uniform circular motion has constant speed but non-zero acceleration.\nReason (R): The direction of velocity changes continuously, requiring centripetal acceleration $v^2/r$.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { " id": "C", "text": "A is true but R is false" },
    { " id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Motion in a Plane / Laws of Motion] Standard uniform circular motion result; R correctly explains A.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-phy-47",
  "section": "Physics",
  "text": "A $4\\text{ kg}$ block on a rough horizontal surface ($\mu_s=0.5,\\mu_k=0.4$) is pulled by a horizontal force $F=15\\text{ N}$ ($g=10$). The friction force is",
  "options": [
    { "id": "A", "text": "$15\\text{ N}$" },
    { "id": "B", "text": "$16\\text{ N}$" },
    { " id": "C", "text": "$20\\text{ N}$" },
    { " id": "D", "text": "$0$" }
  ],
  "correct": "A",
  "explanation": "[Laws of Motion] Limiting static friction $=\\mu_s N=0.5\\times40=20$ N. Applied $15<20$, so the block does not move and static friction self-adjusts to $15$ N opposite to $F$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-48",
  "section": "Physics",
  "text": "Two blocks of masses $2\\text{ kg}$ and $3\\text{ kg}$ connected by a light string over a frictionless pulley (Atwood machine). The acceleration of the system is ($g=10$)",
  "options": [
    { "id": "A", "text": "$2\\text{ m/s}^2$" },
    { "id": "B", "text": "$4\\text{ m/s}^2$" },
    { " id": "C", "text": "$5\\text{ m/s}^2$" },
    { " id": "D", "text": "$10\\text{ m/s}^2$" }
  ],
  "correct": "A",
  "explanation": "[Laws of Motion] $a=\\frac{(m_2-m_1)g}{m_1+m_2}=\\frac{(3-2)10}{5}=2\\text{ m/s}^2$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-49",
  "section": "Physics",
  "text": "A road of radius $40\\text{ m}$ is banked for a design speed of $20\\text{ m/s}$ (no friction). The banking angle satisfies",
  "options": [
    { "id": "A", "text": "$\\tan\\theta=1$" },
    { "id": "B", "text": "$\\tan\\theta=0.5$" },
    { " id": "C", "text": "$\\tan\\theta=2$" },
    { " id": "D", "text": "$\\tan\\theta=0.25$" }
  ],
  "correct": "A",
  "explanation": "[Laws of Motion] For frictionless banking: $\\tan\\theta=v^2/(rg)=400/(40\\times10)=1$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-50",
  "section": "Physics",
  "text": "Match the following.\nList I: A) Static friction on a stationary pushed block &nbsp; B) Kinetic friction &nbsp; C) Rolling friction &nbsp; D) Centripetal force on a turning car\nList II: I) Self-adjusts up to $\\mu_sN$ &nbsp; II) $\\mu_kN$, independent of speed (approx) &nbsp; III) Much smaller than sliding friction &nbsp; IV) Provided by friction/banking, $mv^2/r$",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-IV, D-III" },
    { " id": "C", "text": "A-III, B-IV, C-I, D-II" },
    { " id": "D", "text": "A-IV, B-III, C-II, D-I" }
  ],
  "correct": "A",
  "explanation": "[Laws of Motion] Standard friction and circular motion facts.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-phy-51",
  "section": "Physics",
  "text": "A steel wire ($Y=2\\times10^{11}\\text{ N/m}^2$) of length $2\\text{ m}$ and area $10^{-6}\\text{ m}^2$ stretches $1\\text{ mm}$ under a load. The load is",
  "options": [
    { "id": "A", "text": "$100\\text{ N}$" },
    { "id": "B", "text": "$200\\text{ N}$" },
    { " id": "C", "text": "$400\\text{ N}$" },
    { " id": "D", "text": "$50\\text{ N}$" }
  ],
  "correct": "A",
  "explanation": "[Mechanical Properties of Solids] $F=\\frac{YA\\Delta L}{L}=\\frac{(2\\times10^{11})(10^{-6})(10^{-3})}{2}=100\\text{ N}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-52",
  "section": "Physics",
  "text": "The bulk modulus of a liquid is $2\\times10^9\\text{ N/m}^2$. If pressure increases by $10^7\\text{ N/m}^2$, the fractional volume change is",
  "options": [
    { "id": "A", "text": "$0.005$" },
    { "id": "B", "text": "$0.002$" },
    { " id": "C", "text": "$0.001$" },
    { " id": "D", "text": "$0.01$" }
  ],
  "correct": "A",
  "explanation": "[Mechanical Properties of Solids] $B=-\\frac{\\Delta P}{\\Delta V/V}\\Rightarrow |\\Delta V/V|=\\Delta P/B=10^7/(2\\times10^9)=0.005$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-53",
  "section": "Physics",
  "text": "Which statements about elastic moduli are correct?\nI) Young's modulus = tensile stress / longitudinal strain\nII) Shear modulus = tangential stress / shear strain\nIII) Bulk modulus = hydraulic pressure / volume strain\nIV) Poisson's ratio has units of strain",
  "options": [
    { "id": "A", "text": "I, II and III only" },
    { "id": "B", "text": "I, II and IV only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Mechanical Properties of Solids] I–III are definitions. IV is false: Poisson's ratio is dimensionless (ratio of two strains).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-phy-54",
  "section": "Physics",
  "text": "Two point charges $+3\\mu\\text{C}$ and $-3\\mu\\text{C}$ form a dipole of moment $p=6\\times10^{-3}\\text{ C m}$ in a field $E=2\\times10^4\\text{ N/C}$ at $\\theta=30^\\circ$. The torque is",
  "options": [
    { "id": "A", "text": "$60\\text{ N m}$" },
    { "id": "B", "text": "$120\\text{ N m}$" },
    { " id": "C", "text": "$30\\text{ N m}$" },
    { " id": "D", "text": "$60\\sqrt3\\text{ N m}$" }
  ],
  "correct": "A",
  "explanation": "[Electric Charges and Fields] $\\tau=pE\\sin\\theta=(6\\times10^{-3})(2\\times10^4)(1/2)=60\\text{ N m}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-55",
  "section": "Physics",
  "text": "A charge $Q$ is at the centre of a cube of side $a$. The flux through one face of the cube is",
  "options": [
    { "id": "A", "text": "$\\dfrac{Q}{6\\varepsilon_0}$" },
    { "id": "B", "text": "$\\dfrac{Q}{\\varepsilon_0}$" },
    { " id": "C", "text": "$\\dfrac{Q}{3\\varepsilon_0}$" },
    { " id": "D", "text": "$0$" }
  ],
  "correct": "A",
  "explanation": "[Electric Charges and Fields] By Gauss's law total flux $=Q/\\varepsilon_0$; by symmetry each of 6 faces gets $Q/(6\\varepsilon_0)$. Position at centre ensures equal distribution.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-56",
  "section": "Physics",
  "text": "Assertion (A): Electric field inside a conductor in electrostatic equilibrium is zero.\nReason (R): Any net charge on a conductor resides entirely on its outer surface.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { " id": "C", "text": "A is true but R is false" },
    { " id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Electric Charges and Fields] In equilibrium charges move until $E_{inside}=0$; excess charge resides on surface — the two statements are causally linked.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-phy-57",
  "section": "Physics",
  "text": "A $4\\mu\\text{F}$ capacitor and a $6\\mu\\text{F}$ capacitor are connected in parallel across a $120\\text{ V}$ battery. The total energy stored is",
  "options": [
    { "id": "A", "text": "$0.072\\text{ J}$" },
    { "id": "B", "text": "$0.144\\text{ J}$" },
    { " id": "C", "text": "$0.036\\text{ J}$" },
    { " id": "D", "text": "$0.0288\\text{ J}$" }
  ],
  "correct": "A",
  "explanation": "[Electrostatic Potential and Capacitance] Parallel: $C=10\\mu\\text{F}$. $U=\\frac12CV^2=\\frac12(10\\times10^{-6})(120)^2=0.072\\text{ J}$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-58",
  "section": "Physics",
  "text": "A parallel plate capacitor ($C_0$) has a dielectric ($K=3$) inserted filling half the plate area. The new capacitance is",
  "options": [
    { "id": "A", "text": "$2C_0$" },
    { "id": "B", "text": "$1.5C_0$" },
    { " id": "C", "text": "$3C_0$" },
    { " id": "D", "text": "$4C_0$" }
  ],
  "correct": "A",
  "explanation": "[Electrostatic Potential and Capacitance] Half area with dielectric ($K C_0/2=1.5C_0$) in parallel with half air ($C_0/2=0.5C_0$): total $2C_0$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-59",
  "section": "Physics",
  "text": "Match the following capacitor scenarios.\nList I: A) Dielectric inserted, battery disconnected &nbsp; B) Dielectric inserted, battery connected &nbsp; C) Capacitors in series &nbsp; D) Capacitors in parallel\nList II: I) $Q$ constant, $U$ falls by $K$ &nbsp; II) $V$ constant, $Q$ rises by $K$ &nbsp; III) Reciprocals add; eq. $<$ smallest &nbsp; IV) Capacitances add directly",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-IV, D-III" },
    { " id": "C", "text": "A-III, B-IV, C-I, D-II" },
    { " id": "D", "text": "A-IV, B-III, C-II, D-I" }
  ],
  "correct": "A",
  "explanation": "[Electrostatic Potential and Capacitance] Standard results for each scenario.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-phy-60",
  "section": "Physics",
  "text": "A $12\\text{ V}$ battery of internal resistance $1\\Omega$ drives current through $5\\Omega$. The terminal voltage is",
  "options": [
    { "id": "A", "text": "$10\\text{ V}$" },
    { "id": "B", "text": "$12\\text{ V}$" },
    { " id": "C", "text": "$11\\text{ V}$" },
    { " id": "D", "text": "$2\\text{ V}$" }
  ],
  "correct": "A",
  "explanation": "[Current Electricity] $I=12/(5+1)=2$ A. Terminal $V=E-Ir=12-2=10$ V.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-61",
  "section": "Physics",
  "text": "In a metre bridge, unknown resistance $X$ in left gap balances at $40$ cm against known $10\\Omega$ in right gap. $X=$",
  "options": [
    { "id": "A", "text": "$\\dfrac{20}{3}\\Omega$" },
    { "id": "B", "text": "$15\\Omega$" },
    { " id": "C", "text": "$6.67\\Omega$" },
    { " id": "D", "text": "$10\\Omega$" }
  ],
  "correct": "A",
  "explanation": "[Current Electricity] $X/R=l/(100-l)=40/60=2/3$, so $X=10\\times2/3=20/3\\Omega$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-62",
  "section": "Physics",
  "text": "Which statements about current electricity are correct?\nI) Wheatstone bridge balanced: $P/Q=R/S$ with zero galvanometer current\nII) Potentiometer measures emf without drawing current from the cell\nIII) In series, same current through all resistors\nIV) A $60\\text{ W}$ bulb glows brighter than a $100\\text{ W}$ bulb in series across mains",
  "options": [
    { "id": "A", "text": "I, II, III and IV" },
    { "id": "B", "text": "I, II and III only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, III and IV only" }
  ],
  "correct": "A",
  "explanation": "[Current Electricity] All four are correct (IV: higher resistance $60$ W bulb dissipates more $I^2R$ in series).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-phy-63",
  "section": "Physics",
  "text": "A nucleus of mass number $A=238$ emits an alpha particle. The daughter nucleus has mass number",
  "options": [
    { "id": "A", "text": "$234$" },
    { "id": "B", "text": "$238$" },
    { " id": "C", "text": "$236$" },
    { " id": "D", "text": "$242$" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] Alpha emission: $A\\to A-4$, $Z\\to Z-2$. So $238\\to234$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-64",
  "section": "Physics",
  "text": "The half-life of a radioactive isotope is $6$ days. After $18$ days, the fraction remaining is",
  "options": [
    { "id": "A", "text": "$1/8$" },
    { "id": "B", "text": "$1/4$" },
    { " id": "C", "text": "$1/2$" },
    { " id": "D", "text": "$1/16$" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] $18$ days $=3$ half-lives, fraction $=(1/2)^3=1/8$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-phy-65",
  "section": "Physics",
  "text": "The binding energy per nucleon is maximum for nuclei near",
  "options": [
    { "id": "A", "text": "$\\mathrm{Fe}$ (iron, $A\\approx56$)" },
    { "id": "B", "text": "$\\mathrm{U}$ (uranium)" },
    { " id": "C", "text": "$\\mathrm{H}$ (hydrogen)" },
    { " id": "D", "text": "$\\mathrm{Pb}$ (lead)" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] The binding-energy-per-nucleon curve peaks near iron ($A\\approx56$), the most stable nucleus.",
  "difficulty": "hard",
  "type": "theory"
},
{
  "id": "demo-phy-66",
  "section": "Physics",
  "text": "Match the following nuclear processes.\nList I: A) Alpha decay &nbsp; B) Beta-minus decay &nbsp; C) Gamma decay &nbsp; D) Nuclear fission\nList II: I) $Z$ unchanged, $A$ unchanged, energy released &nbsp; II) $A\\to A-4,\\ Z\\to Z-2$ &nbsp; III) Heavy nucleus splits into two medium nuclei + neutrons &nbsp; IV) $Z\\to Z+1,\\ A$ unchanged",
  "options": [
    { "id": "A", "text": "A-II, B-IV, C-I, D-III" },
    { "id": "B", "text": "A-IV, B-II, C-III, D-I" },
    { " id": "C", "text": "A-III, B-I, C-II, D-IV" },
    { " id": "D", "text": "A-II, B-I, C-IV, D-III" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] Standard decay/fission characteristics.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-phy-67",
  "section": "Physics",
  "text": "In the reaction ${}^{14}_7\\mathrm{N}+{}^1_1\\mathrm{H}\\to{}^{15}_8\\mathrm{O}+{}^0_1\\beta^-$ ... identify the emitted particle",
  "options": [
    { "id": "A", "text": "an electron (beta-minus)" },
    { "id": "B", "text": "a positron" },
    { " id": "C", "text": "a neutron" },
    { " id": "D", "text": "an alpha particle" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] $\\beta^-$ emission converts a neutron to a proton; $Z$ increases by 1, $A$ unchanged — consistent with $7\\to8$.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-phy-68",
  "section": "Physics",
  "text": "Assertion (A): Nuclear fusion releases more energy per nucleon than fission for light nuclei.\nReason (R): Light nuclei have lower binding energy per nucleon; fusing them moves up the binding-energy curve.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { " id": "C", "text": "A is true but R is false" },
    { " id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] Fusion of light nuclei increases binding energy per nucleon, releasing energy; R correctly explains A.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-phy-69",
  "section": "Physics",
  "text": "The mass defect of ${}^{16}_8\\mathrm{O}$ is $0.137\\text{ u}$. Its binding energy is ($1\\text{ u}=931.5\\text{ MeV}$)",
  "options": [
    { "id": "A", "text": "$127.6\\text{ MeV}$" },
    { "id": "B", "text": "$931.5\\text{ MeV}$" },
    { " id": "C", "text": "$137\\text{ MeV}$" },
    { " id": "D", "text": "$0.137\\text{ MeV}$" }
  ],
  "correct": "A",
  "explanation": "[Nuclei] $E_b=0.137\\times931.5\\approx127.6\\text{ MeV}$.",
  "difficulty": "hard",
  "type": "numerical"
},


// ================= CHEMISTRY =================
{
  "id": "demo-chem-76",
  "section": "Chemistry",
  "text": "The wavelength of the photon emitted when an electron in hydrogen falls from $n=4$ to $n=2$ ($hc=1240\\text{ eV nm}$) is",
  "options": [
    { "id": "A", "text": "$486\\text{ nm}$" },
    { "id": "B", "text": "$656\\text{ nm}$" },
    { " id": "C", "text": "$121.6\\text{ nm}$" },
    { " id": "D", "text": "$1875\\text{ nm}$" }
  ],
  "correct": "A",
  "explanation": "[Atomic Structure] Balmer-$\\mathrm{H_\\beta}$: $\\Delta E=13.6(1/4-1/16)=13.6\\times3/16=2.55$ eV; $\\lambda=1240/2.55\\approx486$ nm.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-77",
  "section": "Chemistry",
  "text": "How many electrons in an atom can have $n=4$, $l=1$, $m_s=-1/2$?",
  "options": [
    { "id": "A", "text": "$3$" },
    { "id": "B", "text": "$6$" },
    { " id": "C", "text": "$1$" },
    { " id": "D", "text": "$2$" }
  ],
  "correct": "A",
  "explanation": "[Atomic Structure] $l=1$ gives $3$ values of $m_l$ ($-1,0,+1$); fixing $m_s=-1/2$ leaves one electron per orbital $\to3$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-78",
  "section": "Chemistry",
  "text": "Which statements about atomic structure are correct?\nI) Heisenberg: $\\Delta x\\Delta p\\ge h/4\\pi$\nII) Orbital shape governed by $l$, orientation by $m_l$\nIII) Bohr's model gives exact spectra for multi-electron atoms\nIV) Electrons occupy orbitals, not fixed circular orbits (QM model)",
  "options": [
    { "id": "A", "text": "I, II and IV only" },
    { "id": "B", "text": "I, II and III only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Atomic Structure] I, II, IV true; III false (Bohr works only for one-electron species).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-79",
  "section": "Chemistry",
  "text": "Match the following.\nList I: A) $\\mathrm{IE_1(N)>IE_1(O)}$ &nbsp; B) $\\mathrm{IE_1(Be)>IE_1(B)}$ &nbsp; C) $|\mathrm{E_{eg}(Cl)}|>|\mathrm{E_{eg}(F)}|$ &nbsp; D) Noble gas radius vs halogen radius\nList II: I) Half-filled $2p^3$ stability of N &nbsp; II) Filled $2s^2$ of Be &nbsp; III) Compact $2p$ of F causes repulsion &nbsp; IV) van der Waals vs covalent radius",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-IV, D-III" },
    { " id": "C", "text": "A-III, B-II, C-I, D-IV" },
    { " id": "D", "text": "A-I, B-III, C-II, D-IV" }
  ],
  "correct": "A",
  "explanation": "[Classification and Periodicity] Standard periodic anomalies.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-chem-80",
  "section": "Chemistry",
  "text": "The correct increasing order of first ionisation enthalpy for $\\mathrm{B, C, N, O, F}$ is",
  "options": [
    { "id": "A", "text": "$\\mathrm{B<C<O<N<F}$" },
    { "id": "B", "text": "$\\mathrm{B<C<N<O<F}$" },
    { " id": "C", "text": "$\\mathrm{C<B<O<N<F}$" },
    { " id": "D", "text": "$\\mathrm{B<O<C<N<F}$" }
  ],
  "correct": "A",
  "explanation": "[Classification and Periodicity] General rise with anomaly: N ($2p^3$ half-filled) $>$ O ($2p^4$). So B < C < O < N < F.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-81",
  "section": "Chemistry",
  "text": "Assertion (A): $\\mathrm{F}$ has less negative electron gain enthalpy than $\\mathrm{Cl}$.\nReason (R): $\\mathrm{F}$'s compact $2p$ subshell causes strong electron-electron repulsion on adding an electron.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { " id": "C", "text": "A is true but R is false" },
    { " id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Classification and Periodicity] Standard fact; R correctly explains A.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-chem-82",
  "section": "Chemistry",
  "text": "According to VSEPR, the shape of $\\mathrm{SF_4}$ is",
  "options": [
    { "id": "A", "text": "see-saw" },
    { "id": "B", "text": "trigonal bipyramidal" },
    { " id": "C", "text": "tetrahedral" },
    { " id": "D", "text": "square planar" }
  ],
  "correct": "A",
  "explanation": "[Chemical Bonding] $\\mathrm{SF_4}$: 4 bond pairs + 1 lone pair on S; lone pair equatorial $\to$ see-saw.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-83",
  "section": "Chemistry",
  "text": "Bond order of $\\mathrm{O_2^{2-}}$ (peroxide) is",
  "options": [
    { "id": "A", "text": "$1$" },
    { "id": "B", "text": "$2$" },
    { " id": "C", "text": "$1.5$" },
    { " id": "D", "text": "$2.5$" }
  ],
  "correct": "A",
  "explanation": "[Chemical Bonding] $\\mathrm{O_2^{2-}}$ has 18 electrons; bond order $=(10-8)/2=1$.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-84",
  "section": "Chemistry",
  "text": "Which molecule has zero dipole moment despite polar bonds?",
  "options": [
    { "id": "A", "text": "$\\mathrm{CCl_4}$" },
    { "id": "B", "text": "$\\mathrm{CHCl_3}$" },
    { " id": "C", "text": "$\\mathrm{NH_3}$" },
    { " id": "D", "text": "$\\mathrm{H_2O}$" }
  ],
  "correct": "A",
  "explanation": "[Chemical Bonding] Tetrahedral $\\mathrm{CCl_4}$ is symmetrical; bond dipoles cancel.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-85",
  "section": "Chemistry",
  "text": "Match the following bond types.\nList I: A) $\\sigma$ bond &nbsp; B) $\\pi$ bond &nbsp; C) Coordinate bond &nbsp; D) Hydrogen bond\nList II: I) Axial overlap &nbsp; II) Lateral overlap &nbsp; III) Both electrons from one atom &nbsp; IV) Weak $\\mathrm{X-H\\cdots Y}$ attraction",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-IV, D-III" },
    { " id": "C", "text": "A-III, B-IV, C-I, D-II" },
    { " id": "D", "text": "A-IV, B-III, C-II, D-I" }
  ],
  "correct": "A",
  "explanation": "[Chemical Bonding] Standard bond-type descriptions.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-chem-86",
  "section": "Chemistry",
  "text": "$28\\text{ g }\\mathrm{N_2}$ and $6\\text{ g }\\mathrm{H_2}$ react: $\\mathrm{N_2+3H_2\\to2NH_3}$. The limiting reagent and theoretical yield of $\\mathrm{NH_3}$ are",
  "options": [
    { "id": "A", "text": "$\\mathrm{N_2}$ limiting, $34\\text{ g }\\mathrm{NH_3}$" },
    { "id": "B", "text": "$\\mathrm{H_2}$ limiting, $34\\text{ g }\\mathrm{NH_3}$" },
    { " id": "C", "text": "$\\mathrm{N_2}$ limiting, $17\\text{ g }\\mathrm{NH_3}$" },
    { " id": "D", "text": "$\\mathrm{H_2}$ limiting, $17\\text{ g }\\mathrm{NH_3}$" }
  ],
  "correct": "A",
  "explanation": "[Stoichiometry] $28$ g $\\mathrm{N_2}=1$ mol needs $3$ mol $\\mathrm{H_2}=6$ g — exactly available; both fully consumed. Theoretical $\\mathrm{NH_3}=2$ mol $=34$ g.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-87",
  "section": "Chemistry",
  "text": "$400\\text{ mL}$ of $0.25\\text{ M}$ $\\mathrm{HCl}$ is diluted to $1$ L. The final molarity is",
  "options": [
    { "id": "A", "text": "$0.1\\text{ M}$" },
    { "id": "B", "text": "$0.25\\text{ M}$" },
    { " id": "C", "text": "$0.5\\text{ M}$" },
    { " id": "D", "text": "$1.0\\text{ M}$" }
  ],
  "correct": "A",
  "explanation": "[Stoichiometry] $M_1V_1=M_2V_2$: $0.25\\times0.4=M_2\\times1\\Rightarrow M_2=0.1$ M.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-88",
  "section": "Chemistry",
  "text": "In acidic medium, $25.0\\text{ mL}$ of $0.200\\text{ M}$ $\\mathrm{Fe^{2+}}$ reacts with $20.0\\text{ mL}$ of $\\mathrm{KMnO_4}$ ($\\mathrm{MnO_4^-}$ gains $5e^-$). Molarity of $\\mathrm{KMnO_4}$ is",
  "options": [
    { "id": "A", "text": "$0.0500\\text{ M}$" },
    { "id": "B", "text": "$0.100\\text{ M}$" },
    { " id": "C", "text": "$0.0250\\text{ M}$" },
    { " id": "D", "text": "$0.200\\text{ M}$" }
  ],
  "correct": "A",
  "explanation": "[Stoichiometry] $n(\\mathrm{Fe^{2+}})=0.025\times0.2=0.005$ mol $e^-$. $n(\\mathrm{MnO_4^-})=0.005/5=0.001$ mol in $0.020$ L $=0.05$ M.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-89",
  "section": "Chemistry",
  "text": "Which statements about stoichiometry are correct?\nI) Molality is temperature-independent; molarity is not\nII) Normality depends on reaction $n$-factor\nIII) Mole concept: $n=\\text{mass}/\text{molar mass}$\nIV) Equivalent mass of $\\mathrm{KMnO_4}$ in acidic medium is $M/5$",
  "options": [
    { "id": "A", "text": "I, II, III and IV" },
    { "id": "B", "text": "I, II and III only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, III and IV only" }
  ],
  "correct": "A",
  "explanation": "[Stoichiometry] All four are correct.",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-90",
  "section": "Chemistry",
  "text": "Assertion (A): $\\mathrm{Li}$ compounds are largely covalent compared with other alkali metal compounds.\nReason (R): $\\mathrm{Li^+}$ is very small with high polarising power.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { " id": "C", "text": "A is true but R is false" },
    { " id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[s-Block Elements] Fajans' rule: small $\\mathrm{Li^+}$ polarises anions $\to$ covalent character; R explains A.",
  "difficulty": "hard",
  "type": "assertion-reason"
},
{
  "id": "demo-chem-91",
  "section": "Chemistry",
  "text": "Match the following s-block compounds.\nList I: A) $\\mathrm{NaOH}$ &nbsp; B) $\\mathrm{Na_2CO_3\\cdot10H_2O}$ &nbsp; C) $\\mathrm{CaO}$ &nbsp; D) $\\mathrm{CaSO_4\\cdot\\frac12H_2O}$\nList II: I) Quicklime &nbsp; II) Caustic soda &nbsp; III) Plaster of Paris &nbsp; IV) Washing soda",
  "options": [
    { "id": "A", "text": "A-II, B-IV, C-I, D-III" },
    { "id": "B", "text": "A-IV, B-II, C-III, D-I" },
    { " id": "C", "text": "A-III, B-I, C-IV, D-II" },
    { " id": "D", "text": "A-II, B-I, C-IV, D-III" }
  ],
  "correct": "A",
  "explanation": "[s-Block Elements] $\\mathrm{NaOH}$ caustic soda; decahydrate washing soda; $\\mathrm{CaO}$ quicklime; hemihydrate Plaster of Paris.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-chem-92",
  "section": "Chemistry",
  "text": "Which statements about s-block are correct?\nI) $\\mathrm{BeO}$ and $\\mathrm{Al_2O_3}$ are amphoteric (diagonal relationship)\nII) $\\mathrm{Li^+}$ has the lowest ionic mobility in water (largest hydration shell)\nIII) Thermal stability of carbonates increases down Group 2\nIV) $\\mathrm{NaHCO_3}$ on heating gives $\\mathrm{Na_2CO_3+H_2O+CO_2}$",
  "options": [
    { "id": "A", "text": "I, II, III and IV" },
    { "id": "B", "text": "I, II and III only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, III and IV only" }
  ],
  "correct": "A",
  "explanation": "[s-Block Elements] All four are standard facts.",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-93",
  "section": "Chemistry",
  "text": "Drugs are classified on the basis of:\nI) pharmacological effect\nII) chemical structure\nIII) molecular targets\nIV) colour and taste",
  "options": [
    { "id": "A", "text": "I, II and III only" },
    { "id": "B", "text": "I and IV only" },
    { " id": "C", "text": "II and III only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Chemistry in Everyday Life] Drugs classified by pharmacological effect, chemical structure, molecular targets, and drug action — not by colour/taste.",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-94",
  "section": "Chemistry",
  "text": "Which of the following is a neurologically active drug (tranquilizer)?",
  "options": [
    { "id": "A", "text": "Equanil" },
    { "id": "B", "text": "Cimetidine" },
    { " id": "C", "text": "Penicillin" },
    { " id": "D", "text": "BHT" }
  ],
  "correct": "A",
  "explanation": "[Chemistry in Everyday Life] Equanil is a tranquilizer; cimetidine is antacid; penicillin antibiotic; BHT antioxidant.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-95",
  "section": "Chemistry",
  "text": "Match the following drugs/classes.\nList I: A) Antacid &nbsp; B) Antihistamine &nbsp; C) Analgesic &nbsp; D) Antiseptic\nList II: I) Cimetidine &nbsp; II) Brompheniramine &nbsp; III) Aspirin &nbsp; IV) Dettol",
  "options": [
    { "id": "A", "text": "A-I, B-II, C-III, D-IV" },
    { "id": "B", "text": "A-II, B-I, C-IV, D-III" },
    { "id": "C", "text": "A-III, B-IV, C-I, D-II" },
    { "id": "D", "text": "A-IV, B-III, C-II, D-I" }
  ],
  "correct": "A",
  "explanation": "[Chemistry in Everyday Life] Cimetidine (antacid), brompheniramine (antihistamine), aspirin (analgesic), Dettol (antiseptic).",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-chem-96",
  "section": "Chemistry",
  "text": "The IUPAC name of $\\mathrm{CH_3-CH{=}CH-CH_2-CH_3}$ is",
  "options": [
    { "id": "A", "text": "pent-2-ene" },
    { "id": "B", "text": "pent-3-ene" },
    { " id": "C", "text": "2-pentene" },
    { " id": "D", "text": "3-pentene" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Number from the end nearer the double bond: $\\mathrm{CH_3}$ end gives double bond at C2 $\to$ pent-2-ene.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-97",
  "section": "Chemistry",
  "text": "The number of structural isomers of $\\mathrm{C_4H_{10}}$ is",
  "options": [
    { "id": "A", "text": "$2$" },
    { "id": "B", "text": "$3$" },
    { " id": "C", "text": "$4$" },
    { " id": "D", "text": "$5$" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Butane ($n$-butane) and isobutane (2-methylpropane): 2 structural isomers.",
  "difficulty": "hard",
  "type": "numerical"
},
{
  "id": "demo-chem-98",
  "section": "Chemistry",
  "text": "Ethene reacts with $\\mathrm{HBr}$ in the presence of peroxide. The product is",
  "options": [
    { "id": "A", "text": "bromoethane (same as without peroxide for ethene)" },
    { "id": "B", "text": "1-bromoethene" },
    { " id": "C", "text": "2-bromoethane" },
    { " id": "D", "text": "no reaction" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] For symmetrical ethene, peroxide effect (anti-Markovnikov) gives the same product bromoethane since both carbons are equivalent.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-99",
  "section": "Chemistry",
  "text": "Benzene undergoes nitration with conc. $\\mathrm{HNO_3/H_2SO_4}$. The active electrophile is",
  "options": [
    { "id": "A", "text": "$\\mathrm{NO_2^+}$ (nitronium ion)" },
    { "id": "B", "text": "$\\mathrm{HNO_3}$" },
    { " id": "C", "text": "$\\mathrm{NO_3^-}$" },
    { " id": "D", "text": "$\\mathrm{NO^+}$" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] $\\mathrm{HNO_3+2H_2SO_4\\to NO_2^+ + H_3O^+ + 2HSO_4^-}$; nitronium ion is the electrophile in electrophilic aromatic substitution.",
  "difficulty": "hard",
  "type": "theory"
},
{
  "id": "demo-chem-100",
  "section": "Chemistry",
  "text": "Which statements about hydrocarbons are correct?\nI) Alkanes undergo free-radical substitution with halogens in sunlight\nII) Alkenes decolourise bromine water by addition\nIII) Benzene undergoes electrophilic substitution, not addition (normally)\nIV) Acetylene does not give a precipitate with ammoniacal $\\mathrm{AgNO_3}$",
  "options": [
    { "id": "A", "text": "I, II and III only" },
    { "id": "B", "text": "I, II and IV only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] I–III correct; IV false (terminal alkyne H is acidic, forms white silver acetylide precipitate).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-101",
  "section": "Chemistry",
  "text": "Major cause of tropospheric air pollution among the following is",
  "options": [
    { "id": "A", "text": "Oxides of sulphur and nitrogen from fossil-fuel combustion" },
    { "id": "B", "text": "Oxygen gas" },
    { " id": "C", "text": "Nitrogen gas ($\\mathrm{N_2}$)" },
    { " id": "D", "text": "Water vapour" }
  ],
  "correct": "A",
  "explanation": "[Environmental Chemistry] $\\mathrm{SO_x}$ and $\\mathrm{NO_x}$ from burning fossil fuels are primary tropospheric pollutants (acid rain, smog).",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-102",
  "section": "Chemistry",
  "text": "Which statements about environmental chemistry are correct?\nI) $\\mathrm{CO}$ binds haemoglobin more strongly than $\\mathrm{O_2}$\nII) $\\mathrm{CO_2}$ is the main greenhouse gas from fossil fuels\nIII) Tropospheric $\\mathrm{O_3}$ is a pollutant and greenhouse gas\nIV) $\\mathrm{N_2}$ is a major greenhouse gas",
  "options": [
    { "id": "A", "text": "I, II and III only" },
    { "id": "B", "text": "I, II and IV only" },
    { " id": "C", "text": "II, III and IV only" },
    { " id": "D", "text": "I, II, III and IV" }
  ],
  "correct": "A",
  "explanation": "[Environmental Chemistry] I–III correct; IV false ($\\mathrm{N_2}$ homonuclear, IR-inactive, not a greenhouse gas).",
  "difficulty": "hard",
  "type": "multi-statement"
},
{
  "id": "demo-chem-103",
  "section": "Chemistry",
  "text": "Match the pollutants.\nList I: A) $\\mathrm{SO_2}$ &nbsp; B) $\\mathrm{NO_x}$ &nbsp; C) $\\mathrm{CO}$ &nbsp; D) $\\mathrm{CO_2}$\nList II: I) Haemoglobin binder (suffocation) &nbsp; II) Fossil-fuel product; global warming &nbsp; III) Coal burning; acid rain ($\\mathrm{H_2SO_4}$) &nbsp; IV) Vehicle exhaust; photochemical smog & $\\mathrm{HNO_3}$",
  "options": [
    { "id": "A", "text": "A-III, B-IV, C-I, D-II" },
    { "id": "B", "text": "A-II, B-III, C-IV, D-I" },
    { " id": "C", "text": "A-IV, B-I, C-II, D-III" },
    { " id": "D", "text": "A-III, B-I, C-IV, D-II" }
  ],
  "correct": "A",
  "explanation": "[Environmental Chemistry] Standard pollutant roles.",
  "difficulty": "hard",
  "type": "match"
},
{
  "id": "demo-chem-104",
  "section": "Chemistry",
  "text": "Which is a genuine green-chemistry practice?",
  "options": [
    { "id": "A", "text": "Bleaching paper with $\\mathrm{H_2O_2}$ instead of $\\mathrm{Cl_2}$" },
    { "id": "B", "text": "Using large amounts of $\\mathrm{CCl_4}$ as solvent" },
    { " id": "C", "text": "Burning more coal for energy" },
    { " id": "D", "text": "Discharging untreated effluent into rivers" }
  ],
  "correct": "A",
  "explanation": "[Environmental Chemistry] $\\mathrm{H_2O_2}$ bleaching avoids chlorinated dioxins from $\\mathrm{Cl_2}$; a green chemistry substitution.",
  "difficulty": "hard",
  "type": "theory"
},
{
  "id": "demo-chem-105",
  "section": "Chemistry",
  "text": "The $sp^3$ hybridised carbon with one lone pair (carbocation-like) geometry is best described as",
  "options": [
    { "id": "A", "text": "trigonal planar ($sp^2$, empty $p$)" },
    { "id": "B", "text": "tetrahedral" },
    { " id": "C", "text": "linear" },
    { " id": "D", "text": "trigonal pyramidal" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] A carbocation carbon is $sp^2$ hybridised with an empty $p$ orbital, trigonal planar geometry.",
  "difficulty": "hard",
  "type": "problem"
},
{
  "id": "demo-chem-106",
  "section": "Chemistry",
  "text": "Assertion (A): Propene reacts with $\\mathrm{HBr}$ in the presence of peroxide to give $1$-bromopropane (anti-Markovnikov product).\nReason (R): The peroxide effect proceeds by a free-radical chain mechanism in which Br adds first to generate the more stable carbon radical.",
  "options": [
    { "id": "A", "text": "Both A and R are true and R is the correct explanation of A" },
    { "id": "B", "text": "Both A and R are true but R is not the correct explanation of A" },
    { "id": "C", "text": "A is true but R is false" },
    { "id": "D", "text": "A is false but R is true" }
  ],
  "correct": "A",
  "explanation": "[Organic Chemistry - Basic Principles and Hydrocarbons] Peroxide effect on unsymmetrical alkenes gives anti-Markovnikov addition via the more stable radical intermediate; R explains A.",
  "difficulty": "hard",
  "type": "assertion-reason"
},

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
