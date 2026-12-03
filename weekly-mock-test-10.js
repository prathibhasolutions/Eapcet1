(function () {
  window.BUNDLED_EXAMS = window.BUNDLED_EXAMS || { exams: [] };

  var payload = {
  "exams": [
    {
      "id": "week-10",
      "title": "Week 10",
      "date": "2026-11-29",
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
          "id": "w10-math-1",
          "section": "Mathematics",
          "text": "Let $A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$ and $B=\\begin{bmatrix}2&0\\\\1&3\\end{bmatrix}$. If $X=(A+B)(A-B)-(A-B)(A+B)$, then $X$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\begin{bmatrix}-4&-4\\\\0&4\\end{bmatrix}$"
            },
            {
              "id": "B",
              "text": "$\\begin{bmatrix}4&4\\\\0&-4\\end{bmatrix}$"
            },
            {
              "id": "C",
              "text": "$\\begin{bmatrix}0&-4\\\\4&0\\end{bmatrix}$"
            },
            {
              "id": "D",
              "text": "$\\begin{bmatrix}-2&-2\\\\0&2\\end{bmatrix}$"
            }
          ],
          "correct": "A",
          "explanation": "$X=2(BA-AB)$. Here $AB=\\begin{bmatrix}4&6\\\\10&12\\end{bmatrix}$ and $BA=\\begin{bmatrix}2&4\\\\10&14\\end{bmatrix}$, so $BA-AB=\\begin{bmatrix}-2&-2\\\\0&2\\end{bmatrix}$ and $X=2(BA-AB)$ gives the stated matrix.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-2",
          "section": "Mathematics",
          "text": "Let $A$ be a non-singular $3\\times3$ matrix with $\\det A=2$. The value of $\\det(\\operatorname{adj}(\\operatorname{adj}A))$ is",
          "options": [
            {
              "id": "A",
              "text": "$4$"
            },
            {
              "id": "B",
              "text": "$8$"
            },
            {
              "id": "C",
              "text": "$16$"
            },
            {
              "id": "D",
              "text": "$32$"
            }
          ],
          "correct": "C",
          "explanation": "For an $n\\times n$ matrix, $\\det(\\operatorname{adj}M)=(\\det M)^{n-1}$. Applying twice gives $\\det(\\operatorname{adj}(\\operatorname{adj}A))=(\\det A)^{(n-1)^2}=2^4=16$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-3",
          "section": "Mathematics",
          "text": "For $A=\\begin{bmatrix}1&2&3\\\\3&-1&2\\\\4&1&1\\end{bmatrix}$, the value of $\\det(\\operatorname{adj}A)$ is",
          "options": [
            {
              "id": "A",
              "text": "$784$"
            },
            {
              "id": "B",
              "text": "$28$"
            },
            {
              "id": "C",
              "text": "$1568$"
            },
            {
              "id": "D",
              "text": "$196$"
            }
          ],
          "correct": "A",
          "explanation": "Expanding along the first row, $\\det A=1(-1-2)-2(3-8)+3(3+4)=28$. Hence $\\det(\\operatorname{adj}A)=(\\det A)^2=784$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-math-4",
          "section": "Mathematics",
          "text": "The system $x+y+z=6$, $x+2y+3z=10$, $x+4y+az=13$ is inconsistent when $a$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-7$"
            },
            {
              "id": "B",
              "text": "$6$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$7$"
            }
          ],
          "correct": "D",
          "explanation": "The coefficient determinant is $a-7$. At $a=7$, the first two equations give $y+2z=4$, while the third minus the first gives $3y+6z=7$, i.e. $y+2z=7/3$, a contradiction. Hence the system is inconsistent at $a=7$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-5",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix with $\\det A=3$, then $\\det(\\operatorname{adj}(2A))$ is",
          "options": [
            {
              "id": "A",
              "text": "$144$"
            },
            {
              "id": "B",
              "text": "$64$"
            },
            {
              "id": "C",
              "text": "$576$"
            },
            {
              "id": "D",
              "text": "$2304$"
            }
          ],
          "correct": "C",
          "explanation": "$\\det(2A)=2^3\\det A=24$, and $\\operatorname{adj}(2A)$ has determinant $(24)^2=576$. Equivalently, $\\det(\\operatorname{adj}(2A))=(\\det 2A)^2=576$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-6",
          "section": "Mathematics",
          "text": "The rank of $\\begin{bmatrix}1&2&3\\\\2&4&6\\\\3&6&k\\end{bmatrix}$ is $2$ for",
          "options": [
            {
              "id": "A",
              "text": "all real $k\\ne9$"
            },
            {
              "id": "B",
              "text": "$k=0$ only"
            },
            {
              "id": "C",
              "text": "$k=9$ only"
            },
            {
              "id": "D",
              "text": "no real $k$"
            }
          ],
          "correct": "A",
          "explanation": "The second row is twice the first. The third row minus three times the first is $(0,0,k-9)$. Thus the rank is $2$ exactly when $k\\ne9$; at $k=9$ the rank drops to $1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-7",
          "section": "Mathematics",
          "text": "If a square matrix $A$ satisfies $A^2-3A+2I=0$ and is invertible, then $A^{-1}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$3I-A$"
            },
            {
              "id": "B",
              "text": "$\\dfrac12(A-3I)$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12(3I-A)$"
            },
            {
              "id": "D",
              "text": "$A-3I$"
            }
          ],
          "correct": "C",
          "explanation": "Multiplying $A^2-3A+2I=0$ by $A^{-1}$ gives $A-3I+2A^{-1}=0$, so $A^{-1}=\\dfrac12(3I-A)$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-8",
          "section": "Mathematics",
          "text": "The sum of the distinct real roots of the equation $\\begin{vmatrix}x&1&1\\\\1&x&1\\\\1&1&x\\end{vmatrix}=0$ is",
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
              "text": "$-1$"
            },
            {
              "id": "D",
              "text": "$-2$"
            }
          ],
          "correct": "C",
          "explanation": "Adding all rows, the determinant factors as $(x+2)(x-1)^2$. The distinct real roots are $-2$ and $1$, whose sum is $-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-9",
          "section": "Mathematics",
          "text": "Let $A(\\theta)=\\begin{bmatrix}\\cos\\theta&\\sin\\theta\\\\-\\sin\\theta&\\cos\\theta\\end{bmatrix}$. Then $\\left[A\\left(\\dfrac{\\pi}{2026}\\right)\\right]^{2026}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-I$"
            },
            {
              "id": "B",
              "text": "$I$"
            },
            {
              "id": "C",
              "text": "$A\\left(\\dfrac{\\pi}{2026}\\right)$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "$A(\\theta)$ represents rotation through angle $-\\theta$. Hence the $2026$th power represents rotation through $2026\\left(\\dfrac{\\pi}{2026}\\right)=\\pi$, which is $-I$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-10",
          "section": "Mathematics",
          "text": "The number of solutions of the system $x+2y+3z=1$, $2x+4y+6z=2$, $3x+6y+9z=4$ is",
          "options": [
            {
              "id": "A",
              "text": "infinitely many"
            },
            {
              "id": "B",
              "text": "exactly two"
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
          "correct": "C",
          "explanation": "The first two equations are identical after dividing the second by $2$. But three times the first equation gives $3x+6y+9z=3$, contradicting the third equation's right side $4$. Hence the system is inconsistent.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-11",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are symmetric matrices of the same order and $AB=-BA$, then $AB$ is",
          "options": [
            {
              "id": "A",
              "text": "skew-symmetric"
            },
            {
              "id": "B",
              "text": "symmetric"
            },
            {
              "id": "C",
              "text": "the identity matrix"
            },
            {
              "id": "D",
              "text": "orthogonal"
            }
          ],
          "correct": "A",
          "explanation": "$(AB)^T=B^TA^T=BA=-AB$, so $AB$ is skew-symmetric.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-12",
          "section": "Mathematics",
          "text": "If $A$ is a $3\\times3$ matrix with $\\det A=5$, then $\\det(\\operatorname{adj}(\\operatorname{adj}A))$ is",
          "options": [
            {
              "id": "A",
              "text": "$3125$"
            },
            {
              "id": "B",
              "text": "$125$"
            },
            {
              "id": "C",
              "text": "$625$"
            },
            {
              "id": "D",
              "text": "$25$"
            }
          ],
          "correct": "C",
          "explanation": "$\\det(\\operatorname{adj}(\\operatorname{adj}A))=(\\det A)^{(3-1)^2}=5^4=625$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-13",
          "section": "Mathematics",
          "text": "If $A=\\begin{bmatrix}1&2\\\\2&1\\end{bmatrix}$, then $\\operatorname{tr}(A^4)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$80$"
            },
            {
              "id": "B",
              "text": "$164$"
            },
            {
              "id": "C",
              "text": "$82$"
            },
            {
              "id": "D",
              "text": "$42$"
            }
          ],
          "correct": "C",
          "explanation": "The eigenvalues of $A$ are $3$ and $-1$. Hence the eigenvalues of $A^4$ are $81$ and $1$, so $\\operatorname{tr}(A^4)=82$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-14",
          "section": "Mathematics",
          "text": "If $A$ is an idempotent matrix satisfying $A^2=A$ and $B=A+I$, then $B^2-3B+2I$ equals",
          "options": [
            {
              "id": "A",
              "text": "$2I$"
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
              "text": "$A$"
            }
          ],
          "correct": "C",
          "explanation": "$B^2=(A+I)^2=A^2+2A+I=3A+I$. Therefore $B^2-3B+2I=(3A+I)-3(A+I)+2I=0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-15",
          "section": "Mathematics",
          "text": "If $z=\\dfrac{1+i}{1-i}$, then $z^{2026}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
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
              "text": "$-i$"
            }
          ],
          "correct": "A",
          "explanation": "$z=\\dfrac{(1+i)^2}{2}=i$. Since $2026\\equiv2\\pmod4$, $z^{2026}=i^2=-1$.",
          "difficulty": "easy",
          "type": "numerical"
        },
        {
          "id": "w10-math-16",
          "section": "Mathematics",
          "text": "If $|z|=2$, then the maximum value of $\\left|z+\\dfrac1z\\right|$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$\\dfrac72$"
            },
            {
              "id": "C",
              "text": "$\\dfrac32$"
            },
            {
              "id": "D",
              "text": "$\\dfrac52$"
            }
          ],
          "correct": "D",
          "explanation": "Write $z=2e^{i\\theta}$. Then $z+\\dfrac1z=\\dfrac52\\cos\\theta+i\\dfrac32\\sin\\theta$, whose squared modulus is $\\dfrac{25}{4}\\cos^2\\theta+\\dfrac94\\sin^2\\theta$. This is maximum when $\\cos^2\\theta=1$, giving $\\dfrac52$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-17",
          "section": "Mathematics",
          "text": "If $z_1$ and $z_2$ are the roots of $z^2-2z+4=0$, then $z_1^6+z_2^6$ equals",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$128$"
            },
            {
              "id": "C",
              "text": "$-64$"
            },
            {
              "id": "D",
              "text": "$64$"
            }
          ],
          "correct": "B",
          "explanation": "The roots are $1\\pm i\\sqrt3=2e^{\\pm i\\pi/3}$. Hence $z_1^6=z_2^6=2^6e^{\\pm 2\\pi i}=64$, so the required sum is $128$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-18",
          "section": "Mathematics",
          "text": "If $|z|=2$, then the area of the triangle formed by the points $z$, $iz$ and $z+iz$ is",
          "options": [
            {
              "id": "A",
              "text": "$2\\sqrt2$"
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
              "text": "$2$"
            }
          ],
          "correct": "D",
          "explanation": "The points form a right triangle with equal legs $|z|=2$ and $|iz|=2$. Hence its area is $\\dfrac12\\cdot2\\cdot2=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-19",
          "section": "Mathematics",
          "text": "A vector $\\vec b$ is collinear with $\\vec a=2\\hat i+\\hat j-\\hat k$, has magnitude $3\\sqrt6$, and points opposite to $\\vec a$. Then $\\vec b$ equals",
          "options": [
            {
              "id": "A",
              "text": "$6\\hat i+3\\hat j-3\\hat k$"
            },
            {
              "id": "B",
              "text": "$-2\\hat i-\\hat j+\\hat k$"
            },
            {
              "id": "C",
              "text": "$-6\\hat i-3\\hat j+3\\hat k$"
            },
            {
              "id": "D",
              "text": "$3\\hat i+\\dfrac32\\hat j-\\dfrac32\\hat k$"
            }
          ],
          "correct": "C",
          "explanation": "$|\\vec a|=\\sqrt{4+1+1}=\\sqrt6$. A unit vector opposite to $\\vec a$ is $-\\dfrac{\\vec a}{\\sqrt6}$. Hence $\\vec b=3\\sqrt6\\left(-\\dfrac{\\vec a}{\\sqrt6}\\right)=-3\\vec a=-6\\hat i-3\\hat j+3\\hat k$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-20",
          "section": "Mathematics",
          "text": "If $\\alpha,\\beta$ are the roots of $z^2+z+1=0$, then $\\alpha^{2026}+\\beta^{2026}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$2$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "The roots are $\\omega$ and $\\omega^2$, where $\\omega^3=1$ and $1+\\omega+\\omega^2=0$. Since $2026\\equiv1\\pmod3$, the sum is $\\omega+\\omega^2=-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-21",
          "section": "Mathematics",
          "text": "The locus of a non-zero complex number $z$ satisfying $\\arg\\left(\\dfrac{z-1}{z+1}\\right)=\\dfrac{\\pi}{2}$ is",
          "options": [
            {
              "id": "A",
              "text": "the upper semicircle $x^2+y^2=1$, $y>0$"
            },
            {
              "id": "B",
              "text": "the lower semicircle $x^2+y^2=1$, $y<0$"
            },
            {
              "id": "C",
              "text": "the line $x=0$"
            },
            {
              "id": "D",
              "text": "the circle $(x-1)^2+y^2=4$"
            }
          ],
          "correct": "A",
          "explanation": "The condition says that the vectors from $1$ and $-1$ to $z$ are perpendicular with the appropriate orientation. By the angle in a semicircle, $z$ lies on the circle with diameter joining $-1$ and $1$, in the upper half-plane.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-22",
          "section": "Mathematics",
          "text": "If $z=1+i$, then $z^8$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-16$"
            },
            {
              "id": "B",
              "text": "$16$"
            },
            {
              "id": "C",
              "text": "$16i$"
            },
            {
              "id": "D",
              "text": "$-16i$"
            }
          ],
          "correct": "B",
          "explanation": "$z=1+i=\\sqrt2e^{i\\pi/4}$, so $z^8=(\\sqrt2)^8e^{i2\\pi}=16$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-23",
          "section": "Mathematics",
          "text": "If $|z|=1$, then the maximum value of $|z-1|+|z+1|$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$\\sqrt2$"
            },
            {
              "id": "C",
              "text": "$2\\sqrt2$"
            },
            {
              "id": "D",
              "text": "$4$"
            }
          ],
          "correct": "C",
          "explanation": "Write $z=e^{i\\theta}$. The sum of distances is $2|\\sin(\\theta/2)|+2|\\cos(\\theta/2)|$, whose maximum is $2\\sqrt2$ by Cauchy-Schwarz.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-24",
          "section": "Mathematics",
          "text": "The value of $\\dfrac{(\\cos\\frac{\\pi}{8}+i\\sin\\frac{\\pi}{8})^4}{(\\cos\\frac{\\pi}{8}-i\\sin\\frac{\\pi}{8})^4}$ is",
          "options": [
            {
              "id": "A",
              "text": "$-i$"
            },
            {
              "id": "B",
              "text": "$-1$"
            },
            {
              "id": "C",
              "text": "$i$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "B",
          "explanation": "The numerator is $(e^{i\\pi/8})^4=e^{i\\pi/2}=i$ and the denominator is $(e^{-i\\pi/8})^4=e^{-i\\pi/2}=-i$. Hence the quotient is $i/(-i)=-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-25",
          "section": "Mathematics",
          "text": "If $z=(1+i)^{20}$, then the real part of $z$ is",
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
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$512$"
            }
          ],
          "correct": "A",
          "explanation": "$(1+i)^2=2i$, so $(1+i)^{20}=(2i)^{10}=2^{10}i^{10}=1024(-1)=-1024$. Hence the real part is $-1024$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-26",
          "section": "Mathematics",
          "text": "If $z_1,z_2,z_3,z_4$ are the roots of $z^4+1=0$, then $z_1^{10}+z_2^{10}+z_3^{10}+z_4^{10}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-4$"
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
              "text": "$2$"
            }
          ],
          "correct": "C",
          "explanation": "The roots are of the form $e^{i(2k+1)\\pi/4}$. Their tenth powers have arguments $(2k+1)10\\pi/4=(2k+1)5\\pi/2$, which are four equally spaced points on the unit circle. Their sum is $0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-27",
          "section": "Mathematics",
          "text": "If $\\zeta$ is a primitive seventh root of unity, then $\\displaystyle\\sum_{k=1}^{6}\\zeta^{3k}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$7$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "Because $3$ is coprime to $7$, the values $\\zeta^{3k}$ for $k=1,\\ldots,6$ run through all non-real seventh roots of unity. Their sum is $-1$ since the sum of all seven roots is $0$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-28",
          "section": "Mathematics",
          "text": "If $z=\\cos\\dfrac{2\\pi}{7}+i\\sin\\dfrac{2\\pi}{7}$, then $z+z^2+z^4+z^{-1}+z^{-2}+z^{-4}$ equals",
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
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$7$"
            }
          ],
          "correct": "A",
          "explanation": "Since $z^7=1$, the negative powers are $z^{-1}=z^6$, $z^{-2}=z^5$ and $z^{-4}=z^3$. The expression is therefore the sum of all non-trivial seventh roots of unity, which is $-1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-29",
          "section": "Mathematics",
          "text": "The number of complex numbers $z$ satisfying $z^2=\\bar z$ is",
          "options": [
            {
              "id": "A",
              "text": "$5$"
            },
            {
              "id": "B",
              "text": "$3$"
            },
            {
              "id": "C",
              "text": "$4$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "C",
          "explanation": "Write $z=re^{i\\theta}$. Then $z^2=\\bar z$ gives $r^2e^{2i\\theta}=re^{-i\\theta}$. For $r=0$, $z=0$ is a solution. For $r>0$, $re^{3i\\theta}=1$, so $r=1$ and $3\\theta=2k\\pi$, giving $\\theta=0,\\dfrac{2\\pi}{3},\\dfrac{4\\pi}{3}$. Thus there are $4$ solutions.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-30",
          "section": "Mathematics",
          "text": "The six roots of $z^6+1=0$ are represented by points in the Argand plane. The area of the regular hexagon formed by these points is",
          "options": [
            {
              "id": "A",
              "text": "$3\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$6\\sqrt3$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{\\sqrt3}{2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{3\\sqrt3}{2}$"
            }
          ],
          "correct": "D",
          "explanation": "The roots lie on the unit circle and form a regular hexagon of side $1$. Its area is $6\\times\\dfrac{\\sqrt3}{4}= \\dfrac{3\\sqrt3}{2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-31",
          "section": "Mathematics",
          "text": "The number of five-digit numbers that can be formed using the digits $1,2,3$ so that each digit appears at least once is",
          "options": [
            {
              "id": "A",
              "text": "$90$"
            },
            {
              "id": "B",
              "text": "$243$"
            },
            {
              "id": "C",
              "text": "$150$"
            },
            {
              "id": "D",
              "text": "$180$"
            }
          ],
          "correct": "C",
          "explanation": "Total words are $3^5=243$. Those missing at least one digit are counted by inclusion-exclusion: $3^5-{}^3C_1 2^5+{}^3C_2 1^5=243-96+3=150$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-32",
          "section": "Mathematics",
          "text": "The number of ways of arranging $6$ distinct keys on a circular key ring is",
          "options": [
            {
              "id": "A",
              "text": "$60$"
            },
            {
              "id": "B",
              "text": "$720$"
            },
            {
              "id": "C",
              "text": "$120$"
            },
            {
              "id": "D",
              "text": "$360$"
            }
          ],
          "correct": "A",
          "explanation": "Circular arrangements of $6$ objects are $(6-1)!=120$. For a key ring, clockwise and anticlockwise orders are the same, so the number is $\\dfrac{120}{2}=60$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-33",
          "section": "Mathematics",
          "text": "Let $\\vec a=\\hat i+\\hat j$, $\\vec b=\\hat j+\\hat k$ and $\\vec c=\\hat k+\\hat i$. The volume of the parallelepiped whose coterminous edges are $\\vec a$, $\\vec b$ and $\\vec c$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$"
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
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "The volume is $\\left|[\\vec a\\ \\vec b\\ \\vec c]\\right|=\\left|\\begin{vmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{vmatrix}\\right|$. Expanding, the determinant is $1(1)-1(-1)=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-34",
          "section": "Mathematics",
          "text": "The number of ways of selecting $4$ balls from $3$ red, $4$ blue and $2$ green balls so that at least one ball of each colour is selected is",
          "options": [
            {
              "id": "A",
              "text": "$84$"
            },
            {
              "id": "B",
              "text": "$60$"
            },
            {
              "id": "C",
              "text": "$48$"
            },
            {
              "id": "D",
              "text": "$72$"
            }
          ],
          "correct": "D",
          "explanation": "The colour pattern must be $(2,1,1)$. Counts: $2$ red, $1$ blue, $1$ green: ${}^3C_2\\cdot4\\cdot2=24$; $1$ red, $2$ blue, $1$ green: $3\\cdot{}^4C_2\\cdot2=36$; $1$ red, $1$ blue, $2$ green: $3\\cdot4\\cdot1=12$. Total $72$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-35",
          "section": "Mathematics",
          "text": "The number of arrangements of the letters of the word PARALLEL is",
          "options": [
            {
              "id": "A",
              "text": "$840$"
            },
            {
              "id": "B",
              "text": "$6720$"
            },
            {
              "id": "C",
              "text": "$1680$"
            },
            {
              "id": "D",
              "text": "$3360$"
            }
          ],
          "correct": "D",
          "explanation": "PARALLEL has $8$ letters with A repeated twice and L repeated three times. Hence the number of arrangements is $\\dfrac{8!}{2!3!}=3360$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-36",
          "section": "Mathematics",
          "text": "The number of four-digit numbers with distinct digits formed from $0,1,2,3,4,5$ that are divisible by $5$ is",
          "options": [
            {
              "id": "A",
              "text": "$108$"
            },
            {
              "id": "B",
              "text": "$96$"
            },
            {
              "id": "C",
              "text": "$84$"
            },
            {
              "id": "D",
              "text": "$120$"
            }
          ],
          "correct": "A",
          "explanation": "If the last digit is $0$, the first three places can be filled in {}^5P_3=60$ ways. If the last digit is $5$, there are {}^5P_3=60$ arrangements in all, but $12$ begin with $0$. Thus the count is $60+(60-12)=108$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-37",
          "section": "Mathematics",
          "text": "The number of non-negative integer solutions of $x_1+x_2+x_3+x_4=12$ with $x_1\\le3$, $x_2\\ge2$ and $x_3\\le4$ is",
          "options": [
            {
              "id": "A",
              "text": "$130$"
            },
            {
              "id": "B",
              "text": "$120$"
            },
            {
              "id": "C",
              "text": "$165$"
            },
            {
              "id": "D",
              "text": "$150$"
            }
          ],
          "correct": "D",
          "explanation": "Put $y_2=x_2-2$, so $x_1+y_2+x_3+x_4=10$. Without the upper bounds the count is {}^{13}C_3=286$. Subtracting $x_1\\ge4$ gives {}^9C_3=84$, subtracting $x_3\\ge5$ gives {}^8C_3=56$, and adding back both gives {}^4C_3=4$. Hence the required count is $286-84-56+4=150$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-38",
          "section": "Mathematics",
          "text": "Five married couples are to be seated around a circular table so that each couple sits together. The number of arrangements is",
          "options": [
            {
              "id": "A",
              "text": "$240$"
            },
            {
              "id": "B",
              "text": "$1440$"
            },
            {
              "id": "C",
              "text": "$384$"
            },
            {
              "id": "D",
              "text": "$768$"
            }
          ],
          "correct": "D",
          "explanation": "Treat each couple as one block. Five blocks can be arranged around a circle in $(5-1)!=24$ ways, and the two persons in each couple can be arranged internally in $2^5=32$ ways. Total $=24\\times32=768$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-39",
          "section": "Mathematics",
          "text": "The number of permutations of $1,2,3,4,5,6$ in which $1,2,3$ appear in increasing order (not necessarily consecutively) is",
          "options": [
            {
              "id": "A",
              "text": "$120$"
            },
            {
              "id": "B",
              "text": "$360$"
            },
            {
              "id": "C",
              "text": "$240$"
            },
            {
              "id": "D",
              "text": "$60$"
            }
          ],
          "correct": "A",
          "explanation": "Among all $6!$ permutations, exactly one out of every $3!$ has $1,2,3$ in increasing order. Hence the number is $\\dfrac{6!}{3!}=120$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-40",
          "section": "Mathematics",
          "text": "The number of ways of partitioning a set of $5$ distinct objects into $3$ non-empty unlabelled groups is",
          "options": [
            {
              "id": "A",
              "text": "$25$"
            },
            {
              "id": "B",
              "text": "$15$"
            },
            {
              "id": "C",
              "text": "$10$"
            },
            {
              "id": "D",
              "text": "$60$"
            }
          ],
          "correct": "A",
          "explanation": "This is the Stirling number $S(5,3)$. The possible group sizes are $3,1,1$ and $2,2,1$, giving $\\dfrac{{}^5C_3}{2!}+\\dfrac{{}^5C_2{}^3C_2}{2!}=10+15=25$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-41",
          "section": "Mathematics",
          "text": "If $\\sin x+\\cos x=\\dfrac12$, then $\\sin^3x+\\cos^3x$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{11}{16}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{7}{16}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac58$"
            },
            {
              "id": "D",
              "text": "$\\dfrac38$"
            }
          ],
          "correct": "A",
          "explanation": "Since $\\sin x\\cos x=\\dfrac{(\\sin x+\\cos x)^2-1}{2}=\\dfrac{1/4-1}{2}=-\\dfrac38$, we get $\\sin^3x+\\cos^3x=(\\sin x+\\cos x)(1-\\sin x\\cos x)=\\dfrac12\\left(1+\\dfrac38\\right)=\\dfrac{11}{16}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-42",
          "section": "Mathematics",
          "text": "If $\\sin\\theta+2\\cos\\theta=1$, then $(2\\sin\\theta-\\cos\\theta)^2$ equals",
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
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "A",
          "explanation": "Let $a=\\sin\\theta+2\\cos\\theta$ and $b=2\\sin\\theta-\\cos\\theta$. Then $a^2+b^2=5(\\sin^2\\theta+\\cos^2\\theta)=5$. Since $a=1$, we get $b^2=4$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-43",
          "section": "Mathematics",
          "text": "If $\\sin x+\\sin y=a$ and $\\cos x+\\cos y=b$, then $\\cos(x-y)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{a^2-b^2}{2}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{2-a^2-b^2}{2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{a^2+b^2}{2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{a^2+b^2-2}{2}$"
            }
          ],
          "correct": "D",
          "explanation": "Squaring and adding gives $2+2(\\cos x\\cos y+\\sin x\\sin y)=a^2+b^2$. Thus $2+2\\cos(x-y)=a^2+b^2$, so $\\cos(x-y)=\\dfrac{a^2+b^2-2}{2}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-44",
          "section": "Mathematics",
          "text": "The value of $\\cos^275^\\circ-\\sin^275^\\circ$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{\\sqrt3}{2}$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac12$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac{\\sqrt3}{2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "C",
          "explanation": "Using $\\cos2x=\\cos^2x-\\sin^2x$, the expression equals $\\cos150^\\circ=-\\dfrac{\\sqrt3}{2}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-45",
          "section": "Mathematics",
          "text": "If $A+B=\\dfrac{\\pi}{4}$, then $(1+\\tan A)(1+\\tan B)$ equals",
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
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "B",
          "explanation": "Since $\\tan(A+B)=1$, we have $\\tan A+\\tan B=1-\\tan A\\tan B$. Therefore $(1+\\tan A)(1+\\tan B)=1+(\\tan A+\\tan B)+\\tan A\\tan B=2$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-46",
          "section": "Mathematics",
          "text": "The number of solutions of $2\\sin^2x-3\\sin x+1=0$ in $[0,2\\pi]$ is",
          "options": [
            {
              "id": "A",
              "text": "$5$"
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
              "text": "$3$"
            }
          ],
          "correct": "D",
          "explanation": "Factoring gives $(2\\sin x-1)(\\sin x-1)=0$, so $\\sin x=\\dfrac12$ or $\\sin x=1$. In $[0,2\\pi]$, these give $x=\\dfrac\\pi6,\\dfrac{5\\pi}6,\\dfrac\\pi2$, a total of $3$ solutions.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-47",
          "section": "Mathematics",
          "text": "If $\\tan x+\\cot x=4$, then $\\sin2x$ equals",
          "options": [
            {
              "id": "A",
              "text": "$1$"
            },
            {
              "id": "B",
              "text": "$\\dfrac34$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac14$"
            }
          ],
          "correct": "C",
          "explanation": "$\\tan x+\\cot x=\\dfrac{\\sin x}{\\cos x}+\\dfrac{\\cos x}{\\sin x}=\\dfrac1{\\sin x\\cos x}=4$. Hence $\\sin2x=2\\sin x\\cos x=\\dfrac12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-48",
          "section": "Mathematics",
          "text": "The value of $\\cos\\dfrac\\pi7\\cos\\dfrac{2\\pi}7\\cos\\dfrac{3\\pi}7$ is",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac18$"
            },
            {
              "id": "B",
              "text": "$\\dfrac14$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac18$"
            }
          ],
          "correct": "D",
          "explanation": "Using $\\cos\\theta\\cos2\\theta\\cos4\\theta=\\dfrac{\\sin8\\theta}{8\\sin\\theta}$ with $\\theta=\\dfrac\\pi7$ and $\\cos\\dfrac{3\\pi}7=-\\cos\\dfrac{4\\pi}7$, the product becomes $\\dfrac18$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-49",
          "section": "Mathematics",
          "text": "The number of solutions of $\\sin x+\\sin2x+\\sin3x=0$ in $[0,2\\pi]$ is",
          "options": [
            {
              "id": "A",
              "text": "$7$"
            },
            {
              "id": "B",
              "text": "$6$"
            },
            {
              "id": "C",
              "text": "$5$"
            },
            {
              "id": "D",
              "text": "$8$"
            }
          ],
          "correct": "A",
          "explanation": "$\\sin x+\\sin3x=2\\sin2x\\cos x$, so the equation becomes $\\sin2x(2\\cos x+1)=0$. $\\sin2x=0$ gives $5$ solutions, and $\\cos x=-\\dfrac12$ gives $2$ more, for a total of $7$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-50",
          "section": "Mathematics",
          "text": "If $\\sin A=\\dfrac35$ and $A$ is acute, then $\\tan\\dfrac A2$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac34$"
            },
            {
              "id": "B",
              "text": "$\\dfrac23$"
            },
            {
              "id": "C",
              "text": "$\\dfrac13$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "C",
          "explanation": "Since $A$ is acute, $\\cos A=\\dfrac45$. Thus $\\tan\\dfrac A2=\\dfrac{\\sin A}{1+\\cos A}=\\dfrac{3/5}{9/5}=\\dfrac13$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-51",
          "section": "Mathematics",
          "text": "The period of $f(x)=\\sin^4x+\\cos^4x$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\pi$"
            },
            {
              "id": "B",
              "text": "$\\dfrac\\pi4$"
            },
            {
              "id": "C",
              "text": "$\\dfrac\\pi2$"
            },
            {
              "id": "D",
              "text": "$2\\pi$"
            }
          ],
          "correct": "C",
          "explanation": "$f(x)=1-\\dfrac12\\sin^22x=1-\\dfrac14(1-\\cos4x)=\\dfrac34+\\dfrac14\\cos4x$. Its period is $\\dfrac{2\\pi}{4}=\\dfrac\\pi2$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-52",
          "section": "Mathematics",
          "text": "If $\\cos x+\\cos y=\\dfrac12$ and $\\sin x+\\sin y=\\dfrac13$, then $\\cos(x-y)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{59}{72}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{59}{72}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{13}{72}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{13}{72}$"
            }
          ],
          "correct": "A",
          "explanation": "Squaring and adding gives $2+2\\cos(x-y)=\\dfrac14+\\dfrac19=\\dfrac{13}{36}$. Hence $2\\cos(x-y)=\\dfrac{13}{36}-2=-\\dfrac{59}{36}$, so $\\cos(x-y)=-\\dfrac{59}{72}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-53",
          "section": "Mathematics",
          "text": "Two fair dice are thrown. The probability that the sum of the numbers obtained is a prime number is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{1}{2}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{7}{18}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{5}{12}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{1}{3}$"
            }
          ],
          "correct": "C",
          "explanation": "Prime sums possible are $2,3,5,7,11$, with respective counts $1,2,4,6,2$, totaling $15$ favourable outcomes out of $36$. Hence the probability is $\\dfrac{15}{36}=\\dfrac{5}{12}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-54",
          "section": "Mathematics",
          "text": "A bag contains $5$ red and $3$ blue balls. Three balls are drawn without replacement. The probability that exactly two are red is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{15}{56}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{5}{14}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{3}{7}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{15}{28}$"
            }
          ],
          "correct": "D",
          "explanation": "The number of favourable choices is ${}^5C_2\\cdot{}^3C_1=30$, while the total is ${}^8C_3=56$. Hence the probability is $\\dfrac{30}{56}=\\dfrac{15}{28}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-55",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are independent events with $P(A)=\\dfrac12$ and $P(B)=\\dfrac13$, then $P(A\\cup B)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac13$"
            },
            {
              "id": "B",
              "text": "$\\dfrac56$"
            },
            {
              "id": "C",
              "text": "$\\dfrac23$"
            },
            {
              "id": "D",
              "text": "$\\dfrac16$"
            }
          ],
          "correct": "C",
          "explanation": "Independence gives $P(A\\cap B)=\\dfrac12\\cdot\\dfrac13=\\dfrac16$. Therefore $P(A\\cup B)=\\dfrac12+\\dfrac13-\\dfrac16=\\dfrac23$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-56",
          "section": "Mathematics",
          "text": "An integer is chosen at random from the numbers $1$ to $30$. The probability that it is divisible by $3$ or $5$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac7{15}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac8{15}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac25$"
            }
          ],
          "correct": "A",
          "explanation": "There are $10$ multiples of $3$, $6$ multiples of $5$, and $2$ multiples of both $15$. By inclusion-exclusion, the number divisible by $3$ or $5$ is $10+6-2=14$. Hence the probability is $\\dfrac{14}{30}=\\dfrac7{15}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-57",
          "section": "Mathematics",
          "text": "Boxes $I$, $II$, $III$ contain respectively $3$ red and $1$ blue, $1$ red and $1$ blue, and $1$ red and $3$ blue balls. A box is selected at random and one ball is drawn. If the drawn ball is red, the probability that it came from box $I$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{2}{3}$"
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
              "text": "$\\dfrac{3}{8}$"
            }
          ],
          "correct": "C",
          "explanation": "$P(R)=\\dfrac13\\cdot\\dfrac34+\\dfrac13\\cdot\\dfrac12+\\dfrac13\\cdot\\dfrac14=\\dfrac12$. Also $P(I\\cap R)=\\dfrac13\\cdot\\dfrac34=\\dfrac14$. Hence $P(I\\mid R)=\\dfrac{1/4}{1/2}=\\dfrac12$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-58",
          "section": "Mathematics",
          "text": "Ten fair coins are tossed. The probability of getting exactly five heads is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{63}{512}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{5}{16}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{63}{256}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{1}{2}$"
            }
          ],
          "correct": "C",
          "explanation": "The probability is $\\dfrac{{}^{10}C_5}{2^{10}}=\\dfrac{252}{1024}=\\dfrac{63}{256}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-59",
          "section": "Mathematics",
          "text": "Three cards are drawn at random from a standard pack of $52$ cards. The probability that all three belong to the same suit is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{22}{425}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{11}{425}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{13}{425}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{4}{17}$"
            }
          ],
          "correct": "A",
          "explanation": "Choose the suit in $4$ ways and three cards from that suit in ${}^{13}C_3$ ways. Hence the probability is $\\dfrac{4\\cdot{}^{13}C_3}{{}^{52}C_3}=\\dfrac{1144}{22100}=\\dfrac{22}{425}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-60",
          "section": "Mathematics",
          "text": "For two events $A$ and $B$, $P(A)=0.5$, $P(B)=0.3$ and $P(A\\cup B)=0.6$. Then $P(A\\mid B)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac12$"
            },
            {
              "id": "B",
              "text": "$\\dfrac23$"
            },
            {
              "id": "C",
              "text": "$\\dfrac34$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "B",
          "explanation": "$P(A\\cap B)=0.5+0.3-0.6=0.2$. Therefore $P(A\\mid B)=\\dfrac{0.2}{0.3}=\\dfrac23$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-61",
          "section": "Mathematics",
          "text": "If $A$ and $B$ are independent events with $P(A)=\\dfrac12$ and $P(B)=\\dfrac25$, then $P(A^c\\cap B^c)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{7}{10}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac12$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{3}{10}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac15$"
            }
          ],
          "correct": "C",
          "explanation": "$P(A^c\\cap B^c)=1-P(A\\cup B)$. Since $A,B$ are independent, $P(A\\cup B)=\\dfrac12+\\dfrac25-\\dfrac15=\\dfrac7{10}$. Hence the required probability is $\\dfrac3{10}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-62",
          "section": "Mathematics",
          "text": "$A$ and $B$ take turns tossing a fair coin, with $A$ tossing first. The probability that $A$ gets the first head is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac13$"
            },
            {
              "id": "B",
              "text": "$\\dfrac23$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac34$"
            }
          ],
          "correct": "B",
          "explanation": "$A$ wins if the first head occurs on toss $1,3,5,\\ldots$. Hence the probability is $\\dfrac12+\\left(\\dfrac12\\right)^3+\\left(\\dfrac12\\right)^5+\\cdots=\\dfrac{1/2}{1-1/4}=\\dfrac23$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-63",
          "section": "Mathematics",
          "text": "The value of $\\displaystyle\\lim_{x\\to0}\\dfrac{(1+x)^{1/x}-e}{x}$ is",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac e2$"
            },
            {
              "id": "B",
              "text": "$\\dfrac e2$"
            },
            {
              "id": "C",
              "text": "$-e$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "Using the expansion $(1+x)^{1/x}=e\\left(1-\\dfrac x2+O(x^2)\\right)$, the numerator is $-\\dfrac{ex}{2}+O(x^2)$. Dividing by $x$ and taking the limit gives $-\\dfrac e2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-64",
          "section": "Mathematics",
          "text": "The value of $\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin x-x\\cos x}{x^3}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac16$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$\\dfrac23$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "D",
          "explanation": "Using $\\sin x=x-\\dfrac{x^3}{6}+O(x^5)$ and $x\\cos x=x-\\dfrac{x^3}{2}+O(x^5)$, the numerator is $\\dfrac{x^3}{3}+O(x^5)$. Hence the limit is $\\dfrac13$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-65",
          "section": "Mathematics",
          "text": "The value of $\\displaystyle\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+3x}-x\\right)$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac32$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$3$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "Rationalising gives $\\dfrac{3x}{\\sqrt{x^2+3x}+x}$. Dividing numerator and denominator by $x$ gives a limit of $\\dfrac{3}{1+1}=\\dfrac32$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-66",
          "section": "Mathematics",
          "text": "If $f(x)=\\begin{cases}\\dfrac{e^x-1}{\\ln(1+x)},&x\\ne0\\\\k,&x=0\\end{cases}$ is continuous at $x=0$, then $k$ equals",
          "options": [
            {
              "id": "A",
              "text": "$e$"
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
              "text": "$\\dfrac1e$"
            }
          ],
          "correct": "C",
          "explanation": "Both $e^x-1$ and $\\ln(1+x)$ behave like $x$ as $x\\to0$. Hence the limit is $1$, so continuity forces $k=1$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-67",
          "section": "Mathematics",
          "text": "The value of $\\displaystyle\\lim_{x\\to0}\\dfrac{1-\\cos2x}{x\\sin3x}$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac13$"
            },
            {
              "id": "B",
              "text": "$\\dfrac43$"
            },
            {
              "id": "C",
              "text": "$\\dfrac23$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "C",
          "explanation": "$1-\\cos2x=2\\sin^2x$, so the expression is $\\dfrac{2\\sin^2x}{x\\sin3x}\\sim\\dfrac{2x^2}{x\\cdot3x}=\\dfrac23$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-68",
          "section": "Mathematics",
          "text": "If $f(x)=\\begin{cases}x^2\\sin\\dfrac1x,&x\\ne0\\\\0,&x=0\\end{cases}$, then $f'(0)$ equals",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$1$"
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
          "explanation": "$f'(0)=\\lim_{h\\to0}\\dfrac{h^2\\sin(1/h)-0}{h}=\\lim_{h\\to0}h\\sin\\dfrac1h=0$ by the squeeze theorem.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-69",
          "section": "Mathematics",
          "text": "If $y=\\sin^{-1}\\left(\\dfrac{x}{\\sqrt{1+x^2}}\\right)$, then $\\dfrac{dy}{dx}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac1{\\sqrt{1+x^2}}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{x}{1+x^2}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{1-x^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac1{1+x^2}$"
            }
          ],
          "correct": "D",
          "explanation": "Put $x=\\tan\\theta$, so $y=\\sin^{-1}(\\sin\\theta\\cos\\theta)=\\theta$ for $|\\theta|<\\pi/2$. Hence $dy/dx=1/(1+x^2)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-70",
          "section": "Mathematics",
          "text": "If $y=x^3\\ln x$, then $\\dfrac{dy}{dx}$ at $x=1$ equals",
          "options": [
            {
              "id": "A",
              "text": "$3$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "B",
          "explanation": "$y'=3x^2\\ln x+x^3\\cdot\\dfrac1x=3x^2\\ln x+x^2$. At $x=1$, this is $0+1=1$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-71",
          "section": "Mathematics",
          "text": "If $y=\\tan^{-1}\\left(\\sqrt{1+x^2}-x\\right)$, then $\\dfrac{dy}{dx}$ equals",
          "options": [
            {
              "id": "A",
              "text": "$-\\dfrac{1}{1+x^2}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{1}{2(1+x^2)}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{1+x^2}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{1}{2(1+x^2)}$"
            }
          ],
          "correct": "D",
          "explanation": "Put $x=\\tan\\theta$. Then $\\sqrt{1+x^2}-x=\\sec\\theta-\\tan\\theta=\\tan\\left(\\dfrac\\pi4-\\dfrac\\theta2\\right)$, so $y=\\dfrac\\pi4-\\dfrac\\theta2$. Hence $\\dfrac{dy}{dx}=-\\dfrac12\\cdot\\dfrac{1}{1+x^2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-72",
          "section": "Mathematics",
          "text": "If $y=e^x\\sin x$, then $y''-2y'+2y$ equals",
          "options": [
            {
              "id": "A",
              "text": "$e^x$"
            },
            {
              "id": "B",
              "text": "$2e^x\\cos x$"
            },
            {
              "id": "C",
              "text": "$2e^x\\sin x$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "D",
          "explanation": "$y'=e^x(\\sin x+\\cos x)$ and $y''=2e^x\\cos x$. Substitution gives $2e^x\\cos x-2e^x(\\sin x+\\cos x)+2e^x\\sin x=0$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-math-73",
          "section": "Mathematics",
          "text": "For the curve $x=a(\\theta-\\sin\\theta)$, $y=a(1-\\cos\\theta)$, the value of $\\dfrac{d^2y}{dx^2}$ at $\\theta=\\dfrac\\pi2$ is",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\dfrac1a$"
            },
            {
              "id": "C",
              "text": "$-\\dfrac1a$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac2a$"
            }
          ],
          "correct": "C",
          "explanation": "$\\dfrac{dy}{dx}=\\cot\\dfrac\\theta2$. Differentiating with respect to $\\theta$ and dividing by $dx/d\\theta=2a\\sin^2\\dfrac\\theta2$ gives $\\dfrac{d^2y}{dx^2}=-\\dfrac{1}{4a\\sin^4(\\theta/2)}$. At $\\theta=\\pi/2$, this is $-\\dfrac1a$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-74",
          "section": "Mathematics",
          "text": "The value of $\\displaystyle\\int_0^1 x^2e^{-x}\\,dx$ is",
          "options": [
            {
              "id": "A",
              "text": "$2-\\dfrac5e$"
            },
            {
              "id": "B",
              "text": "$2-\\dfrac3e$"
            },
            {
              "id": "C",
              "text": "$1-\\dfrac2e$"
            },
            {
              "id": "D",
              "text": "$1-\\dfrac5e$"
            }
          ],
          "correct": "A",
          "explanation": "Integrating by parts twice, $\\displaystyle\\int x^2e^{-x}\\,dx=-e^{-x}(x^2+2x+2)$. Hence the definite integral equals $\\left[-e^{-x}(x^2+2x+2)\\right]_0^1=-\\dfrac5e+2=2-\\dfrac5e$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-75",
          "section": "Mathematics",
          "text": "The tangent to the parabola $y^2=4ax$ at the point $(at^2,2at)$ meets the $x$-axis at $P$. The distance of $P$ from the focus is",
          "options": [
            {
              "id": "A",
              "text": "$2a|t|$"
            },
            {
              "id": "B",
              "text": "$at^2$"
            },
            {
              "id": "C",
              "text": "$a(1-t^2)$"
            },
            {
              "id": "D",
              "text": "$a(1+t^2)$"
            }
          ],
          "correct": "D",
          "explanation": "The tangent is $ty=x+at^2$, so its $x$-intercept is $P(-at^2,0)$. The focus is $(a,0)$, so $PF=a+at^2=a(1+t^2)$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-76",
          "section": "Mathematics",
          "text": "The length of the normal to the parabola $y=x^2$ at $(1,1)$ intercepted between the curve and the $x$-axis is",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt3$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\sqrt5}{2}$"
            },
            {
              "id": "C",
              "text": "$2\\sqrt5$"
            },
            {
              "id": "D",
              "text": "$\\sqrt5$"
            }
          ],
          "correct": "D",
          "explanation": "The tangent slope at $(1,1)$ is $2$, so the normal slope is $-\\dfrac12$. Its equation is $y-1=-\\dfrac12(x-1)$, meeting the $x$-axis at $(3,0)$. The length is $\\sqrt{(3-1)^2+(0-1)^2}=\\sqrt5$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-77",
          "section": "Mathematics",
          "text": "A rectangle with sides parallel to the coordinate axes is inscribed in the ellipse $\\dfrac{x^2}{16}+\\dfrac{y^2}9=1$. The maximum area of the rectangle is",
          "options": [
            {
              "id": "A",
              "text": "$48$"
            },
            {
              "id": "B",
              "text": "$12$"
            },
            {
              "id": "C",
              "text": "$24$"
            },
            {
              "id": "D",
              "text": "$36$"
            }
          ],
          "correct": "C",
          "explanation": "Let a vertex be $(4\\cos\\theta,3\\sin\\theta)$. The rectangle has dimensions $8\\cos\\theta$ and $6\\sin\\theta$, so its area is $48\\sin\\theta\\cos\\theta=24\\sin2\\theta\\le24$. The maximum is $24$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-math-78",
          "section": "Mathematics",
          "text": "A ladder $5$ m long leans against a vertical wall. If its foot is pulled away from the wall at $1$ m/s, then the speed at which the top slides down when the foot is $3$ m from the wall is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac35$ m/s"
            },
            {
              "id": "B",
              "text": "$\\dfrac54$ m/s"
            },
            {
              "id": "C",
              "text": "$\\dfrac43$ m/s"
            },
            {
              "id": "D",
              "text": "$\\dfrac34$ m/s"
            }
          ],
          "correct": "D",
          "explanation": "If the foot is $x$ m from the wall and the top is $y$ m high, then $x^2+y^2=25$. Differentiating gives $2x\\dfrac{dx}{dt}+2y\\dfrac{dy}{dt}=0$. At $x=3$, $y=4$, so $3(1)+4\\dfrac{dy}{dt}=0$, giving $\\left|\\dfrac{dy}{dt}\\right|=\\dfrac34$ m/s.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-79",
          "section": "Mathematics",
          "text": "The maximum value of $f(x)=x^2e^{-x}$ for $x>0$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{2}{e}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{4}{e}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{1}{e^2}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{4}{e^2}$"
            }
          ],
          "correct": "D",
          "explanation": "$f'(x)=(2x-x^2)e^{-x}=x(2-x)e^{-x}$. This changes sign from positive to negative at $x=2$, so the maximum value is $f(2)=4e^{-2}=\\dfrac{4}{e^2}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-math-80",
          "section": "Mathematics",
          "text": "The minimum distance from the point $(1,0)$ to the parabola $y^2=4x$ is",
          "options": [
            {
              "id": "A",
              "text": "$2$"
            },
            {
              "id": "B",
              "text": "$\\sqrt2$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$1$"
            }
          ],
          "correct": "D",
          "explanation": "Let a point on the parabola be $(t^2,2t)$. Its squared distance from $(1,0)$ is $(t^2-1)^2+4t^2=(t^2+1)^2$, which is minimum at $t=0$. The minimum distance is $1$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-81",
          "section": "Physics",
          "text": "A student uses the formula $T=2\\pi\\sqrt{\\dfrac{L}{g}}$ to determine $g$ from measurements of $L$ and $T$. If the percentage errors in $L$ and $T$ are $2\\%$ and $3\\%$ respectively, then the maximum percentage error in the calculated value of $g$ is",
          "options": [
            {
              "id": "A",
              "text": "$3.5\\%$"
            },
            {
              "id": "B",
              "text": "$5\\%$"
            },
            {
              "id": "C",
              "text": "$8\\%$"
            },
            {
              "id": "D",
              "text": "$2.5\\%$"
            }
          ],
          "correct": "C",
          "explanation": "From $g=\\dfrac{4\\pi^2L}{T^2}$, the relative error is $\\dfrac{\\Delta g}{g}=\\dfrac{\\Delta L}{L}+2\\dfrac{\\Delta T}{T}=2\\%+2(3\\%)=8\\%$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-82",
          "section": "Physics",
          "text": "The dimensional formula of magnetic flux density $B$, obtained from the force relation $F=qvB$, is",
          "options": [
            {
              "id": "A",
              "text": "$[\\mathrm{kg}\\,\\mathrm{A}^{-1}\\,\\mathrm{s}^{-2}]$"
            },
            {
              "id": "B",
              "text": "$[\\mathrm{kg}\\,\\mathrm{A}^{-1}\\,\\mathrm{s}^{-1}]$"
            },
            {
              "id": "C",
              "text": "$[\\mathrm{kg}\\,\\mathrm{A}\\,\\mathrm{s}^{-1}]$"
            },
            {
              "id": "D",
              "text": "$[\\mathrm{kg}\\,\\mathrm{A}\\,\\mathrm{s}^{-2}]$"
            }
          ],
          "correct": "A",
          "explanation": "$B=\\dfrac{F}{qv}$, so its dimensions are $\\dfrac{\\mathrm{kg\\,m\\,s^{-2}}}{(\\mathrm{A\\,s})(\\mathrm{m\\,s^{-1}})}=\\mathrm{kg\\,A^{-1}\\,s^{-2}}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-83",
          "section": "Physics",
          "text": "A projectile is launched at an angle $\\theta$ with the horizontal and has range $R$. Another projectile is launched with the same speed at angle $90^\\circ-\\theta$. If their times of flight are $t_1$ and $t_2$, then $t_1t_2$ equals",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{R}{2g}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{R}{g}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{4R}{g}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{2R}{g}$"
            }
          ],
          "correct": "D",
          "explanation": "$t_1=\\dfrac{2u\\sin\\theta}{g}$ and $t_2=\\dfrac{2u\\cos\\theta}{g}$. Their product is $\\dfrac{4u^2\\sin\\theta\\cos\\theta}{g^2}=\\dfrac{2}{g}\\cdot\\dfrac{u^2\\sin2\\theta}{g}=\\dfrac{2R}{g}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-84",
          "section": "Physics",
          "text": "A particle is projected with speed $u$ at an angle $\\theta$ to the horizontal. At the highest point of its path, the radius of curvature of the trajectory is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{u^2\\sin2\\theta}{g}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{u^2\\sin^2\\theta}{g}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{u^2}{g}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{u^2\\cos^2\\theta}{g}$"
            }
          ],
          "correct": "D",
          "explanation": "At the highest point the speed is $u\\cos\\theta$ and the acceleration is $g$ perpendicular to the velocity. Thus the radius of curvature is $\\dfrac{(u\\cos\\theta)^2}{g}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-85",
          "section": "Physics",
          "text": "A man rows downstream $12\\,\\mathrm{km}$ in $2\\,\\mathrm h$ and upstream the same distance in $3\\,\\mathrm h$. The speed of the stream is",
          "options": [
            {
              "id": "A",
              "text": "$2\\,\\mathrm{km/h}$"
            },
            {
              "id": "B",
              "text": "$0.5\\,\\mathrm{km/h}$"
            },
            {
              "id": "C",
              "text": "$3\\,\\mathrm{km/h}$"
            },
            {
              "id": "D",
              "text": "$1\\,\\mathrm{km/h}$"
            }
          ],
          "correct": "D",
          "explanation": "Downstream speed is $6\\,\\mathrm{km/h}$ and upstream speed is $4\\,\\mathrm{km/h}$. Hence the stream speed is $\\dfrac{6-4}{2}=1\\,\\mathrm{km/h}$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-86",
          "section": "Physics",
          "text": "A block slides down a rough inclined plane of inclination $30^\\circ$ with coefficient of kinetic friction $\\mu=\\dfrac{1}{2\\sqrt3}$. Taking $g=10\\,\\mathrm{m/s^2}$, the acceleration of the block is",
          "options": [
            {
              "id": "A",
              "text": "$5\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "B",
              "text": "$2.5\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "C",
              "text": "$1.25\\,\\mathrm{m/s^2}$"
            },
            {
              "id": "D",
              "text": "$7.5\\,\\mathrm{m/s^2}$"
            }
          ],
          "correct": "B",
          "explanation": "$a=g(\\sin30^\\circ-\\mu\\cos30^\\circ)=10\\left(\\dfrac12-\\dfrac{1}{2\\sqrt3}\\cdot\\dfrac{\\sqrt3}{2}\\right)=10\\left(\\dfrac12-\\dfrac14\\right)=2.5\\,\\mathrm{m/s^2}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-87",
          "section": "Physics",
          "text": "A body of mass $5\\,\\mathrm{kg}$ moving with velocity $3\\,\\mathrm{m/s}$ collides head-on and sticks to a stationary body of mass $3\\,\\mathrm{kg}$. The fraction of the initial kinetic energy lost in the collision is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac34$"
            },
            {
              "id": "B",
              "text": "$\\dfrac35$"
            },
            {
              "id": "C",
              "text": "$\\dfrac38$"
            },
            {
              "id": "D",
              "text": "$\\dfrac58$"
            }
          ],
          "correct": "C",
          "explanation": "For a perfectly inelastic collision with a stationary target, the fraction of kinetic energy lost is $\\dfrac{m_2}{m_1+m_2}=\\dfrac{3}{8}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-88",
          "section": "Physics",
          "text": "A particle is displaced from the origin to the point $(2\\,\\mathrm{m},3\\,\\mathrm{m})$ under a constant force $\\vec F=(3\\hat i+4\\hat j)\\,\\mathrm{N}$. The work done by the force is",
          "options": [
            {
              "id": "A",
              "text": "$24\\,\\mathrm{J}$"
            },
            {
              "id": "B",
              "text": "$18\\,\\mathrm{J}$"
            },
            {
              "id": "C",
              "text": "$12\\,\\mathrm{J}$"
            },
            {
              "id": "D",
              "text": "$6\\,\\mathrm{J}$"
            }
          ],
          "correct": "B",
          "explanation": "$W=\\vec F\\cdot\\vec s=(3)(2)+(4)(3)=6+12=18\\,\\mathrm{J}$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-89",
          "section": "Physics",
          "text": "A solid sphere rolls without slipping on a horizontal surface. The fraction of its total kinetic energy that is rotational is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac12$"
            },
            {
              "id": "B",
              "text": "$\\dfrac57$"
            },
            {
              "id": "C",
              "text": "$\\dfrac27$"
            },
            {
              "id": "D",
              "text": "$\\dfrac25$"
            }
          ],
          "correct": "C",
          "explanation": "For a solid sphere, $I=\\dfrac25MR^2$ and $v=\\omega R$. Thus $K_{\\rm rot}=\\dfrac12I\\omega^2=\\dfrac15Mv^2$ and $K_{\\rm total}=\\dfrac12Mv^2+\\dfrac15Mv^2=\\dfrac7{10}Mv^2$. The fraction is $\\dfrac{2}{7}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-90",
          "section": "Physics",
          "text": "A satellite revolves around the Earth in a circular orbit. If its orbital radius is made four times the original radius, its orbital speed becomes",
          "options": [
            {
              "id": "A",
              "text": "one-fourth the original speed"
            },
            {
              "id": "B",
              "text": "twice the original speed"
            },
            {
              "id": "C",
              "text": "unchanged"
            },
            {
              "id": "D",
              "text": "half the original speed"
            }
          ],
          "correct": "D",
          "explanation": "$v=\\sqrt{\\dfrac{GM}{r}}$, so $v\\propto r^{-1/2}$. Increasing $r$ by a factor of $4$ divides $v$ by $\\sqrt4=2$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-91",
          "section": "Physics",
          "text": "A wire of resistance $12\\,\\Omega$ is bent into an equilateral triangle. The resistance between any two vertices is",
          "options": [
            {
              "id": "A",
              "text": "$4\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "$6\\,\\Omega$"
            },
            {
              "id": "C",
              "text": "$\\dfrac83\\,\\Omega$"
            },
            {
              "id": "D",
              "text": "$12\\,\\Omega$"
            }
          ],
          "correct": "C",
          "explanation": "Each side has resistance $4\\,\\Omega$. Between two vertices, one path has resistance $4\\,\\Omega$ and the other path has two sides in series, $8\\,\\Omega$. These are in parallel, so the equivalent resistance is $\\dfrac{4\\times8}{4+8}=\\dfrac83\\,\\Omega$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-92",
          "section": "Physics",
          "text": "A $6\\,\\mu\\mathrm F$ and a $3\\,\\mu\\mathrm F$ capacitor are joined in parallel, and this combination is connected in series with a $9\\,\\mu\\mathrm F$ capacitor. The equivalent capacitance is",
          "options": [
            {
              "id": "A",
              "text": "$18\\,\\mu\\mathrm F$"
            },
            {
              "id": "B",
              "text": "$4.5\\,\\mu\\mathrm F$"
            },
            {
              "id": "C",
              "text": "$2\\,\\mu\\mathrm F$"
            },
            {
              "id": "D",
              "text": "$9\\,\\mu\\mathrm F$"
            }
          ],
          "correct": "B",
          "explanation": "The parallel combination is $6+3=9\\,\\mu\\mathrm F$. Two $9\\,\\mu\\mathrm F$ capacitors in series give $4.5\\,\\mu\\mathrm F$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-93",
          "section": "Physics",
          "text": "Two concentric spherical shells of radii $R$ and $2R$ carry charges $q$ and $-q$ respectively. The electric potential at their common centre is",
          "options": [
            {
              "id": "A",
              "text": "$0$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{3kq}{2R}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{kq}{R}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{kq}{2R}$"
            }
          ],
          "correct": "D",
          "explanation": "At the common centre, the potential due to the inner shell is $\\dfrac{kq}{R}$ and due to the outer shell is $-\\dfrac{kq}{2R}$. Hence the total potential is $\\dfrac{kq}{2R}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-94",
          "section": "Physics",
          "text": "Two parallel infinite line charges with linear charge densities $+\\lambda$ and $-\\lambda$ are separated by a distance $2a$. The magnitude of the electric field at the midpoint of the line joining them is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{\\lambda}{2\\pi\\varepsilon_0a}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{\\lambda}{\\pi\\varepsilon_0a}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{2\\lambda}{\\pi\\varepsilon_0a}$"
            },
            {
              "id": "D",
              "text": "$0$"
            }
          ],
          "correct": "B",
          "explanation": "Each line charge produces a field of magnitude $\\dfrac{\\lambda}{2\\pi\\varepsilon_0a}$ at the midpoint. The two fields point in the same direction, so the resultant is $\\dfrac{\\lambda}{\\pi\\varepsilon_0a}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-95",
          "section": "Physics",
          "text": "In a Wheatstone bridge, the resistances in the three known arms are $3\\,\\Omega$, $6\\,\\Omega$ and $4\\,\\Omega$ in the usual cyclic order. The unknown resistance that balances the bridge is",
          "options": [
            {
              "id": "A",
              "text": "$6\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "$8\\,\\Omega$"
            },
            {
              "id": "C",
              "text": "$4.5\\,\\Omega$"
            },
            {
              "id": "D",
              "text": "$2\\,\\Omega$"
            }
          ],
          "correct": "B",
          "explanation": "At balance, $\\dfrac{R_1}{R_2}=\\dfrac{R_3}{R_4}$. Thus $\\dfrac36=\\dfrac4{R_4}$, giving $R_4=8\\,\\Omega$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-96",
          "section": "Physics",
          "text": "A potentiometer wire of length $10\\,\\mathrm m$ has a potential difference of $2\\,\\mathrm V$ across it. When a cell is balanced against a length of $4\\,\\mathrm m$ of the wire, the emf of the cell is",
          "options": [
            {
              "id": "A",
              "text": "$2.0\\,\\mathrm V$"
            },
            {
              "id": "B",
              "text": "$1.2\\,\\mathrm V$"
            },
            {
              "id": "C",
              "text": "$0.4\\,\\mathrm V$"
            },
            {
              "id": "D",
              "text": "$0.8\\,\\mathrm V$"
            }
          ],
          "correct": "D",
          "explanation": "The potential gradient is $\\dfrac{2}{10}=0.2\\,\\mathrm V/\\mathrm m$. For a balance length of $4\\,\\mathrm m$, $E=0.2\\times4=0.8\\,\\mathrm V$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-97",
          "section": "Physics",
          "text": "A galvanometer of resistance $99\\,\\Omega$ gives full-scale deflection for a current of $10\\,\\mathrm{mA}$. The shunt resistance required to convert it into an ammeter of range $10\\,\\mathrm A$ is approximately",
          "options": [
            {
              "id": "A",
              "text": "$0.099\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "$0.0099\\,\\Omega$"
            },
            {
              "id": "C",
              "text": "$9.9\\,\\Omega$"
            },
            {
              "id": "D",
              "text": "$0.99\\,\\Omega$"
            }
          ],
          "correct": "A",
          "explanation": "$S=\\dfrac{I_gG}{I-I_g}=\\dfrac{(0.01)(99)}{10-0.01}=\\dfrac{0.99}{9.99}\\approx0.099\\,\\Omega$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-98",
          "section": "Physics",
          "text": "Two resistors of $2\\,\\Omega$ each are connected in parallel, and this combination is connected in series with a $3\\,\\Omega$ resistor. The equivalent resistance of the circuit is",
          "options": [
            {
              "id": "A",
              "text": "$3.5\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "$4\\,\\Omega$"
            },
            {
              "id": "C",
              "text": "$7\\,\\Omega$"
            },
            {
              "id": "D",
              "text": "$1\\,\\Omega$"
            }
          ],
          "correct": "B",
          "explanation": "The parallel combination is $1\\,\\Omega$. Adding the series $3\\,\\Omega$ resistor gives $4\\,\\Omega$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-99",
          "section": "Physics",
          "text": "A cell of emf $10\\,\\mathrm V$ and internal resistance $2\\,\\Omega$ is connected to a variable resistor. The maximum power that can be delivered to the variable resistor is",
          "options": [
            {
              "id": "A",
              "text": "$50\\,\\mathrm W$"
            },
            {
              "id": "B",
              "text": "$12.5\\,\\mathrm W$"
            },
            {
              "id": "C",
              "text": "$25\\,\\mathrm W$"
            },
            {
              "id": "D",
              "text": "$6.25\\,\\mathrm W$"
            }
          ],
          "correct": "B",
          "explanation": "Maximum power transfer occurs when the external resistance equals the internal resistance. Thus $P_{\\max}=\\dfrac{E^2}{4r}=\\dfrac{100}{8}=12.5\\,\\mathrm W$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-100",
          "section": "Physics",
          "text": "An electric bulb rated $100\\,\\mathrm W$, $220\\,\\mathrm V$ is operated at $110\\,\\mathrm V$. Assuming its resistance remains constant, the power consumed is",
          "options": [
            {
              "id": "A",
              "text": "$10\\,\\mathrm W$"
            },
            {
              "id": "B",
              "text": "$50\\,\\mathrm W$"
            },
            {
              "id": "C",
              "text": "$100\\,\\mathrm W$"
            },
            {
              "id": "D",
              "text": "$25\\,\\mathrm W$"
            }
          ],
          "correct": "D",
          "explanation": "$R=\\dfrac{V^2}{P}=\\dfrac{220^2}{100}=484\\,\\Omega$. At $110\\,\\mathrm V$, $P'=\\dfrac{110^2}{484}=25\\,\\mathrm W$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-101",
          "section": "Physics",
          "text": "A galvanometer of resistance $99\\,\\Omega$ has a full-scale current of $1\\,\\mathrm{mA}$. The series resistance needed to convert it into a voltmeter of range $10\\,\\mathrm V$ is",
          "options": [
            {
              "id": "A",
              "text": "$10000\\,\\Omega$"
            },
            {
              "id": "B",
              "text": "$9999\\,\\Omega$"
            },
            {
              "id": "C",
              "text": "$9901\\,\\Omega$"
            },
            {
              "id": "D",
              "text": "$9900\\,\\Omega$"
            }
          ],
          "correct": "C",
          "explanation": "The total resistance required is $R_{\\rm total}=\\dfrac{10}{10^{-3}}=10000\\,\\Omega$. Hence the series resistance is $10000-99=9901\\,\\Omega$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-102",
          "section": "Physics",
          "text": "Three point charges $+q$, $+q$ and $-q$ are placed at the vertices of an equilateral triangle of side $a$. The electrostatic potential energy of the system is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{kq^2}{a}$"
            },
            {
              "id": "B",
              "text": "$-\\dfrac{kq^2}{a}$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{3kq^2}{a}$"
            },
            {
              "id": "D",
              "text": "$-\\dfrac{3kq^2}{a}$"
            }
          ],
          "correct": "B",
          "explanation": "The pair $+q,+q$ contributes $\\dfrac{kq^2}{a}$, while each of the two $+q,-q$ pairs contributes $-\\dfrac{kq^2}{a}$. Hence the total is $\\dfrac{kq^2}{a}-2\\dfrac{kq^2}{a}=-\\dfrac{kq^2}{a}$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-103",
          "section": "Physics",
          "text": "A parallel-plate capacitor with air between the plates has capacitance $C$. The space is now half filled with a dielectric of dielectric constant $K$, with the dielectric and air portions arranged side by side so that they act in parallel. The new capacitance is",
          "options": [
            {
              "id": "A",
              "text": "$CK$"
            },
            {
              "id": "B",
              "text": "$C(K+1)$"
            },
            {
              "id": "C",
              "text": "$\\dfrac{2KC}{K+1}$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{C(K+1)}{2}$"
            }
          ],
          "correct": "D",
          "explanation": "The two halves act as capacitors in parallel. Their capacitances are $\\dfrac C2$ and $\\dfrac{KC}{2}$, so the equivalent capacitance is $\\dfrac C2+\\dfrac{KC}{2}=\\dfrac{C(K+1)}{2}$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-104",
          "section": "Physics",
          "text": "A straight wire of length $0.5\\,\\mathrm m$ carrying a current of $2\\,\\mathrm A$ is placed perpendicular to a uniform magnetic field of $0.4\\,\\mathrm T$. The magnetic force on the wire is",
          "options": [
            {
              "id": "A",
              "text": "$1.6\\,\\mathrm N$"
            },
            {
              "id": "B",
              "text": "$0.2\\,\\mathrm N$"
            },
            {
              "id": "C",
              "text": "$0.8\\,\\mathrm N$"
            },
            {
              "id": "D",
              "text": "$0.4\\,\\mathrm N$"
            }
          ],
          "correct": "D",
          "explanation": "$F=BIl\\sin90^\\circ=(0.4)(2)(0.5)=0.4\\,\\mathrm N$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-105",
          "section": "Physics",
          "text": "A charged particle moves in a uniform magnetic field with its velocity perpendicular to the field. If its speed is doubled, then the radius of its circular path becomes",
          "options": [
            {
              "id": "A",
              "text": "four times the original radius"
            },
            {
              "id": "B",
              "text": "unchanged"
            },
            {
              "id": "C",
              "text": "twice the original radius"
            },
            {
              "id": "D",
              "text": "half the original radius"
            }
          ],
          "correct": "C",
          "explanation": "$r=\\dfrac{mv}{qB}$, so $r\\propto v$. Doubling the speed doubles the radius.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-106",
          "section": "Physics",
          "text": "A solenoid of length $1\\,\\mathrm m$ has $1000$ turns and carries a current of $2\\,\\mathrm A$. The magnetic field near its centre is",
          "options": [
            {
              "id": "A",
              "text": "$4\\pi\\times10^{-4}\\,\\mathrm T$"
            },
            {
              "id": "B",
              "text": "$8\\pi\\times10^{-4}\\,\\mathrm T$"
            },
            {
              "id": "C",
              "text": "$2\\pi\\times10^{-3}\\,\\mathrm T$"
            },
            {
              "id": "D",
              "text": "$8\\pi\\times10^{-3}\\,\\mathrm T$"
            }
          ],
          "correct": "B",
          "explanation": "$B=\\mu_0nI=(4\\pi\\times10^{-7})(1000)(2)=8\\pi\\times10^{-4}\\,\\mathrm T$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-107",
          "section": "Physics",
          "text": "The rms value of an alternating voltage is $220\\,\\mathrm V$. Its peak value is approximately",
          "options": [
            {
              "id": "A",
              "text": "$311\\,\\mathrm V$"
            },
            {
              "id": "B",
              "text": "$156\\,\\mathrm V$"
            },
            {
              "id": "C",
              "text": "$220\\,\\mathrm V$"
            },
            {
              "id": "D",
              "text": "$440\\,\\mathrm V$"
            }
          ],
          "correct": "A",
          "explanation": "$V_{\\rm peak}=\\sqrt2\\,V_{\\rm rms}=\\sqrt2(220)\\approx311\\,\\mathrm V$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-108",
          "section": "Physics",
          "text": "A series LCR circuit has $L=1\\,\\mathrm H$ and $C=1\\,\\mu\\mathrm F$. The resonant frequency is approximately",
          "options": [
            {
              "id": "A",
              "text": "$1000\\,\\mathrm{Hz}$"
            },
            {
              "id": "B",
              "text": "$159\\,\\mathrm{Hz}$"
            },
            {
              "id": "C",
              "text": "$500\\,\\mathrm{Hz}$"
            },
            {
              "id": "D",
              "text": "$1590\\,\\mathrm{Hz}$"
            }
          ],
          "correct": "B",
          "explanation": "$f_r=\\dfrac1{2\\pi\\sqrt{LC}}=\\dfrac1{2\\pi\\sqrt{10^{-6}}}=\\dfrac{1000}{2\\pi}\\approx159\\,\\mathrm{Hz}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-109",
          "section": "Physics",
          "text": "An ideal step-down transformer changes $2200\\,\\mathrm V$ to $220\\,\\mathrm V$. If the secondary current is $10\\,\\mathrm A$, the primary current is",
          "options": [
            {
              "id": "A",
              "text": "$1\\,\\mathrm A$"
            },
            {
              "id": "B",
              "text": "$100\\,\\mathrm A$"
            },
            {
              "id": "C",
              "text": "$0.1\\,\\mathrm A$"
            },
            {
              "id": "D",
              "text": "$10\\,\\mathrm A$"
            }
          ],
          "correct": "A",
          "explanation": "For an ideal transformer, $V_pI_p=V_sI_s$. Thus $I_p=\\dfrac{220\\times10}{2200}=1\\,\\mathrm A$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-110",
          "section": "Physics",
          "text": "The threshold energy for a metal surface is $2\\,\\mathrm{eV}$. If light of photon energy $5\\,\\mathrm{eV}$ is incident on it, the maximum kinetic energy of the emitted photoelectrons is",
          "options": [
            {
              "id": "A",
              "text": "$7\\,\\mathrm{eV}$"
            },
            {
              "id": "B",
              "text": "$5\\,\\mathrm{eV}$"
            },
            {
              "id": "C",
              "text": "$2.5\\,\\mathrm{eV}$"
            },
            {
              "id": "D",
              "text": "$3\\,\\mathrm{eV}$"
            }
          ],
          "correct": "D",
          "explanation": "$K_{\\max}=h\\nu-\\phi=5-2=3\\,\\mathrm{eV}$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-111",
          "section": "Physics",
          "text": "A proton and an alpha particle have the same kinetic energy. The ratio of their de Broglie wavelengths $\\lambda_p/\\lambda_\\alpha$ is",
          "options": [
            {
              "id": "A",
              "text": "$\\sqrt2$"
            },
            {
              "id": "B",
              "text": "$\\dfrac1{\\sqrt2}$"
            },
            {
              "id": "C",
              "text": "$2$"
            },
            {
              "id": "D",
              "text": "$\\dfrac12$"
            }
          ],
          "correct": "C",
          "explanation": "For equal kinetic energy, $\\lambda=\\dfrac{h}{\\sqrt{2mK}}$, so $\\lambda\\propto\\dfrac1{\\sqrt m}$. Since $m_\\alpha\\approx4m_p$, $\\dfrac{\\lambda_p}{\\lambda_\\alpha}=\\sqrt4=2$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-phy-112",
          "section": "Physics",
          "text": "A nucleus emits one alpha particle and two beta particles. The change in its atomic number is",
          "options": [
            {
              "id": "A",
              "text": "$-4$"
            },
            {
              "id": "B",
              "text": "$0$"
            },
            {
              "id": "C",
              "text": "$-2$"
            },
            {
              "id": "D",
              "text": "$+2$"
            }
          ],
          "correct": "B",
          "explanation": "An alpha particle decreases the atomic number by $2$, while each beta particle increases it by $1$. Hence the net change is $-2+1+1=0$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-113",
          "section": "Physics",
          "text": "A radioactive sample has a half-life of $10$ days. The fraction of the original sample remaining after $30$ days is",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac16$"
            },
            {
              "id": "B",
              "text": "$\\dfrac18$"
            },
            {
              "id": "C",
              "text": "$\\dfrac12$"
            },
            {
              "id": "D",
              "text": "$\\dfrac13$"
            }
          ],
          "correct": "B",
          "explanation": "$30$ days is three half-lives, so the remaining fraction is $\\left(\\dfrac12\\right)^3=\\dfrac18$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-114",
          "section": "Physics",
          "text": "The number of half-lives required for a radioactive substance to reduce to $\\dfrac1{16}$ of its initial amount is",
          "options": [
            {
              "id": "A",
              "text": "$5$"
            },
            {
              "id": "B",
              "text": "$3$"
            },
            {
              "id": "C",
              "text": "$8$"
            },
            {
              "id": "D",
              "text": "$4$"
            }
          ],
          "correct": "D",
          "explanation": "$\\left(\\dfrac12\\right)^n=\\dfrac1{16}=\\left(\\dfrac12\\right)^4$, so $n=4$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-115",
          "section": "Physics",
          "text": "The energy equivalent of a mass defect of $1\\,\\mathrm u$ is approximately",
          "options": [
            {
              "id": "A",
              "text": "$1.6\\,\\mathrm{MeV}$"
            },
            {
              "id": "B",
              "text": "$931.5\\,\\mathrm{MeV}$"
            },
            {
              "id": "C",
              "text": "$9.31\\,\\mathrm{MeV}$"
            },
            {
              "id": "D",
              "text": "$93.15\\,\\mathrm{MeV}$"
            }
          ],
          "correct": "B",
          "explanation": "Using $E=\\Delta mc^2$ and $1\\,\\mathrm u=1.66\\times10^{-27}\\,\\mathrm{kg}$, the equivalent energy is about $931.5\\,\\mathrm{MeV}$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-phy-116",
          "section": "Physics",
          "text": "The work function of a metal is $2.2\\,\\mathrm{eV}$. Its threshold wavelength is approximately",
          "options": [
            {
              "id": "A",
              "text": "$440\\,\\mathrm{nm}$"
            },
            {
              "id": "B",
              "text": "$564\\,\\mathrm{nm}$"
            },
            {
              "id": "C",
              "text": "$620\\,\\mathrm{nm}$"
            },
            {
              "id": "D",
              "text": "$310\\,\\mathrm{nm}$"
            }
          ],
          "correct": "B",
          "explanation": "$\\lambda_0=\\dfrac{1240}{\\phi(\\mathrm{eV})}\\,\\mathrm{nm}=\\dfrac{1240}{2.2}\\approx564\\,\\mathrm{nm}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-117",
          "section": "Physics",
          "text": "An X-ray tube is operated at $31\\,\\mathrm{kV}$. The minimum wavelength of the emitted X-rays is approximately",
          "options": [
            {
              "id": "A",
              "text": "$0.02\\,\\mathrm{nm}$"
            },
            {
              "id": "B",
              "text": "$0.4\\,\\mathrm{nm}$"
            },
            {
              "id": "C",
              "text": "$0.04\\,\\mathrm{nm}$"
            },
            {
              "id": "D",
              "text": "$4\\,\\mathrm{nm}$"
            }
          ],
          "correct": "C",
          "explanation": "$\\lambda_{\\min}=\\dfrac{1240}{V(\\mathrm{V})}\\,\\mathrm{nm}=\\dfrac{1240}{31000}\\approx0.04\\,\\mathrm{nm}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-phy-118",
          "section": "Physics",
          "text": "A convex lens has a power of $5\\,\\mathrm D$. Its focal length is",
          "options": [
            {
              "id": "A",
              "text": "$0.2\\,\\mathrm m$"
            },
            {
              "id": "B",
              "text": "$0.5\\,\\mathrm m$"
            },
            {
              "id": "C",
              "text": "$5\\,\\mathrm m$"
            },
            {
              "id": "D",
              "text": "$2\\,\\mathrm m$"
            }
          ],
          "correct": "A",
          "explanation": "$P=\\dfrac1f$ in metres, so $f=\\dfrac15=0.2\\,\\mathrm m$.",
          "difficulty": "easy",
          "type": "numerical"
        },
        {
          "id": "w10-phy-119",
          "section": "Physics",
          "text": "A concave mirror of focal length $10\\,\\mathrm{cm}$ forms the image of an object placed $20\\,\\mathrm{cm}$ in front of it. The image is",
          "options": [
            {
              "id": "A",
              "text": "real, inverted and of the same size"
            },
            {
              "id": "B",
              "text": "virtual, erect and magnified"
            },
            {
              "id": "C",
              "text": "real, inverted and magnified"
            },
            {
              "id": "D",
              "text": "virtual, erect and of the same size"
            }
          ],
          "correct": "A",
          "explanation": "Using $\\dfrac1v+\\dfrac1u=\\dfrac1f$ with $u=-20$, $f=-10$, gives $v=-20\\,\\mathrm{cm}$. Thus $m=-\\dfrac vu=-1$, so the image is real, inverted and of the same size.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-phy-120",
          "section": "Physics",
          "text": "The critical angle for a glass-air interface for which the refractive index of glass is $1.5$ satisfies",
          "options": [
            {
              "id": "A",
              "text": "$\\sin C=\\dfrac32$"
            },
            {
              "id": "B",
              "text": "$\\sin C=\\dfrac34$"
            },
            {
              "id": "C",
              "text": "$\\sin C=\\dfrac23$"
            },
            {
              "id": "D",
              "text": "$\\sin C=\\dfrac{2}{3\\sqrt3}$"
            }
          ],
          "correct": "C",
          "explanation": "$\\sin C=\\dfrac1n=\\dfrac{1}{1.5}=\\dfrac23$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-chem-121",
          "section": "Chemistry",
          "text": "The maximum number of electrons that can be accommodated in the shell with principal quantum number $n=4$ is",
          "options": [
            {
              "id": "A",
              "text": "$32$"
            },
            {
              "id": "B",
              "text": "$8$"
            },
            {
              "id": "C",
              "text": "$16$"
            },
            {
              "id": "D",
              "text": "$18$"
            }
          ],
          "correct": "A",
          "explanation": "The capacity of a shell is $2n^2$. For $n=4$, this is $2(4^2)=32$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-chem-122",
          "section": "Chemistry",
          "text": "The total number of nodes in a $3p$ orbital is",
          "options": [
            {
              "id": "A",
              "text": "$3$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$2$"
            }
          ],
          "correct": "D",
          "explanation": "Total nodes $=n-1=2$. For a $3p$ orbital, the radial nodes are $n-l-1=1$ and the angular node is $l=1$, giving $2$ in total.",
          "difficulty": "easy",
          "type": "numerical"
        },
        {
          "id": "w10-chem-123",
          "section": "Chemistry",
          "text": "An electron is accelerated through a potential difference $V$. If the accelerating potential is increased to $4V$, the de Broglie wavelength of the electron becomes",
          "options": [
            {
              "id": "A",
              "text": "half of its original value"
            },
            {
              "id": "B",
              "text": "one-fourth of its original value"
            },
            {
              "id": "C",
              "text": "unchanged"
            },
            {
              "id": "D",
              "text": "twice its original value"
            }
          ],
          "correct": "A",
          "explanation": "$\\lambda=\\dfrac{h}{\\sqrt{2meV}}$, so $\\lambda\\propto V^{-1/2}$. Increasing $V$ to $4V$ makes the wavelength $1/\\sqrt4=\\dfrac12$ of its original value.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-chem-124",
          "section": "Chemistry",
          "text": "According to Heisenberg's uncertainty principle, the product of the uncertainties in position and momentum of a particle is at least",
          "options": [
            {
              "id": "A",
              "text": "$\\dfrac{h}{2\\pi}$"
            },
            {
              "id": "B",
              "text": "$\\dfrac{h}{4\\pi}$"
            },
            {
              "id": "C",
              "text": "$h$"
            },
            {
              "id": "D",
              "text": "$\\dfrac{h}{\\pi}$"
            }
          ],
          "correct": "B",
          "explanation": "The uncertainty principle is $\\Delta x\\,\\Delta p\\ge\\dfrac{h}{4\\pi}$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-chem-125",
          "section": "Chemistry",
          "text": "The number of unpaired electrons in $\\mathrm{Ni^{2+}}$ $(Z=28)$ is",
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
              "text": "$3$"
            },
            {
              "id": "D",
              "text": "$4$"
            }
          ],
          "correct": "B",
          "explanation": "Ni is $[\\mathrm{Ar}]3d^84s^2$, so $\\mathrm{Ni^{2+}}$ is $[\\mathrm{Ar}]3d^8$. The $3d^8$ configuration has two unpaired electrons.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-chem-126",
          "section": "Chemistry",
          "text": "Which ion has the electronic configuration $[\\mathrm{Ar}]3d^6$?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Fe^{3+}}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Mn^{2+}}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Co^{3+}}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Fe^{2+}}$"
            }
          ],
          "correct": "D",
          "explanation": "Neutral iron is $[\\mathrm{Ar}]3d^64s^2$. Removing two $4s$ electrons gives $\\mathrm{Fe^{2+}}$ with $[\\mathrm{Ar}]3d^6$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-127",
          "section": "Chemistry",
          "text": "The electronic configuration of the $\\mathrm{Cu^+}$ ion ($Z=29$) is",
          "options": [
            {
              "id": "A",
              "text": "$[\\mathrm{Ar}]3d^94s^1$"
            },
            {
              "id": "B",
              "text": "$[\\mathrm{Ar}]3d^{10}$"
            },
            {
              "id": "C",
              "text": "$[\\mathrm{Ar}]3d^{10}4s^1$"
            },
            {
              "id": "D",
              "text": "$[\\mathrm{Ar}]3d^84s^2$"
            }
          ],
          "correct": "B",
          "explanation": "Copper loses its $4s$ electron to form $\\mathrm{Cu^+}$, leaving the stable fully filled $3d^{10}$ configuration: $[\\mathrm{Ar}]3d^{10}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-128",
          "section": "Chemistry",
          "text": "Which of the following trends in first ionisation enthalpy is correct?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm B>\\mathrm{Be}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Li}>\\mathrm{Be}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm O>\\mathrm N$"
            },
            {
              "id": "D",
              "text": "$\\mathrm N>\\mathrm O$"
            }
          ],
          "correct": "D",
          "explanation": "Nitrogen has a stable half-filled $2p^3$ configuration, so $\\mathrm N$ has a higher first ionisation enthalpy than $\\mathrm O$; similarly $\\mathrm{Be}>\\mathrm B$.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-chem-129",
          "section": "Chemistry",
          "text": "Among $\\mathrm{Na}$, $\\mathrm{Mg}$ and $\\mathrm{Al}$, the correct order of atomic radii is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Al}>\\mathrm{Mg}>\\mathrm{Na}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{Na}>\\mathrm{Mg}>\\mathrm{Al}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Na}>\\mathrm{Al}>\\mathrm{Mg}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Mg}>\\mathrm{Na}>\\mathrm{Al}$"
            }
          ],
          "correct": "B",
          "explanation": "Across a period, effective nuclear charge increases and atomic radius decreases. Thus $r(\\mathrm{Na})>r(\\mathrm{Mg})>r(\\mathrm{Al})$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-130",
          "section": "Chemistry",
          "text": "Among $\\mathrm{Li}$, $\\mathrm{Be}$, $\\mathrm B$ and $\\mathrm C$, the element with the smallest atomic radius is",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{Li}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm C$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Be}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm B$"
            }
          ],
          "correct": "B",
          "explanation": "Across a period, effective nuclear charge increases and atomic radius decreases. Therefore carbon has the smallest radius among the given elements.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-131",
          "section": "Chemistry",
          "text": "In a hydrogen cyanide molecule, $\\mathrm{H-C\\equiv N}$, the number of sigma and pi bonds respectively is",
          "options": [
            {
              "id": "A",
              "text": "$1$ and $2$"
            },
            {
              "id": "B",
              "text": "$3$ and $0$"
            },
            {
              "id": "C",
              "text": "$2$ and $2$"
            },
            {
              "id": "D",
              "text": "$2$ and $1$"
            }
          ],
          "correct": "C",
          "explanation": "The $\\mathrm{H-C}$ and $\\mathrm{C-N}$ single links use one sigma bond each, while the triple bond contains two pi bonds. Hence $2$ sigma and $2$ pi bonds.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-132",
          "section": "Chemistry",
          "text": "The approximate bond angle in a water molecule is",
          "options": [
            {
              "id": "A",
              "text": "$109.5^\\circ$"
            },
            {
              "id": "B",
              "text": "$104.5^\\circ$"
            },
            {
              "id": "C",
              "text": "$120^\\circ$"
            },
            {
              "id": "D",
              "text": "$90^\\circ$"
            }
          ],
          "correct": "B",
          "explanation": "Water has two lone pairs on oxygen, which compress the tetrahedral angle from $109.5^\\circ$ to about $104.5^\\circ$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-133",
          "section": "Chemistry",
          "text": "The numbers of sigma and pi bonds in ethene, $\\mathrm{C_2H_4}$, respectively are",
          "options": [
            {
              "id": "A",
              "text": "$4$ and $1$"
            },
            {
              "id": "B",
              "text": "$5$ and $2$"
            },
            {
              "id": "C",
              "text": "$4$ and $2$"
            },
            {
              "id": "D",
              "text": "$5$ and $1$"
            }
          ],
          "correct": "D",
          "explanation": "Ethene has four $\\mathrm{C-H}$ sigma bonds, one $\\mathrm{C-C}$ sigma bond and one $\\mathrm{C=C}$ pi bond. Thus there are $5$ sigma and $1$ pi bond.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-134",
          "section": "Chemistry",
          "text": "Which of the following molecules is diamagnetic?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm O_2$"
            },
            {
              "id": "B",
              "text": "$\\mathrm N_2$"
            },
            {
              "id": "C",
              "text": "$\\mathrm B_2$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{NO}$"
            }
          ],
          "correct": "B",
          "explanation": "$\\mathrm N_2$ has all its electrons paired in molecular orbitals. $\\mathrm O_2$, $\\mathrm B_2$ and $\\mathrm{NO}$ each contain unpaired electrons and are paramagnetic.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-135",
          "section": "Chemistry",
          "text": "The hybridisation of the central atom in $\\mathrm{BF_3}$ is",
          "options": [
            {
              "id": "A",
              "text": "$sp^2$"
            },
            {
              "id": "B",
              "text": "$sp$"
            },
            {
              "id": "C",
              "text": "$sp^3$"
            },
            {
              "id": "D",
              "text": "$sp^3d$"
            }
          ],
          "correct": "A",
          "explanation": "Boron in $\\mathrm{BF_3}$ has three bond pairs and no lone pair, giving a trigonal planar arrangement and $sp^2$ hybridisation.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-136",
          "section": "Chemistry",
          "text": "According to VSEPR theory, the shape of $\\mathrm{I_3^-}$ is",
          "options": [
            {
              "id": "A",
              "text": "T-shaped"
            },
            {
              "id": "B",
              "text": "linear"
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
          "correct": "B",
          "explanation": "The central iodine atom has two bond pairs and three lone pairs, giving a trigonal-bipyramidal electron geometry. The lone pairs occupy equatorial positions, so the ion is linear.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-137",
          "section": "Chemistry",
          "text": "Which substituent is an ortho/para-directing group in electrophilic aromatic substitution?",
          "options": [
            {
              "id": "A",
              "text": "$-\\mathrm{CN}$"
            },
            {
              "id": "B",
              "text": "$-\\mathrm{NO}_2$"
            },
            {
              "id": "C",
              "text": "$-\\mathrm{OH}$"
            },
            {
              "id": "D",
              "text": "$-\\mathrm{COOH}$"
            }
          ],
          "correct": "C",
          "explanation": "The $-\\mathrm{OH}$ group donates electron density through resonance, activating the ring and directing incoming electrophiles to ortho and para positions.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-138",
          "section": "Chemistry",
          "text": "The correct order of priority of functional groups for IUPAC nomenclature is",
          "options": [
            {
              "id": "A",
              "text": "$-\\mathrm{OH}>-\\mathrm{COOH}>-\\mathrm{CHO}>-\\mathrm{NH}_2$"
            },
            {
              "id": "B",
              "text": "$-\\mathrm{CHO}>-\\mathrm{COOH}>-\\mathrm{OH}>-\\mathrm{NH}_2$"
            },
            {
              "id": "C",
              "text": "$-\\mathrm{NH}_2>-\\mathrm{OH}>-\\mathrm{CHO}>-\\mathrm{COOH}$"
            },
            {
              "id": "D",
              "text": "$-\\mathrm{COOH}>-\\mathrm{CHO}>-\\mathrm{OH}>-\\mathrm{NH}_2$"
            }
          ],
          "correct": "D",
          "explanation": "According to the IUPAC priority order, carboxylic acid is highest among the listed groups, followed by aldehyde, alcohol and amine.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-139",
          "section": "Chemistry",
          "text": "The IUPAC name of $\\mathrm{CH_3-CH(OH)-CH_2-CHO}$ is",
          "options": [
            {
              "id": "A",
              "text": "$3$-hydroxybutanal"
            },
            {
              "id": "B",
              "text": "$2$-hydroxybutanal"
            },
            {
              "id": "C",
              "text": "$3$-hydroxybutan-$2$-one"
            },
            {
              "id": "D",
              "text": "$3$-hydroxypropanal"
            }
          ],
          "correct": "A",
          "explanation": "The aldehyde carbon is C-1, so the chain has four carbons and the $-\\mathrm{OH}$ group is at C-3. The name is $3$-hydroxybutanal.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-140",
          "section": "Chemistry",
          "text": "The correct order of stability of free radicals is",
          "options": [
            {
              "id": "A",
              "text": "$1^\\circ>2^\\circ>3^\\circ>\\mathrm{CH_3^\\bullet}$"
            },
            {
              "id": "B",
              "text": "$3^\\circ>2^\\circ>1^\\circ>\\mathrm{CH_3^\\bullet}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{CH_3^\\bullet}>1^\\circ>2^\\circ>3^\\circ$"
            },
            {
              "id": "D",
              "text": "$2^\\circ>3^\\circ>1^\\circ>\\mathrm{CH_3^\\bullet}$"
            }
          ],
          "correct": "B",
          "explanation": "Free radicals are stabilised by hyperconjugation and inductive effects. More alkyl groups increase stability, so the order is $3^\\circ>2^\\circ>1^\\circ>\\mathrm{CH_3^\\bullet}$.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-141",
          "section": "Chemistry",
          "text": "Propene reacts with $\\mathrm{Br_2}$ in $\\mathrm{CCl_4}$. The major product is",
          "options": [
            {
              "id": "A",
              "text": "$1$-bromopropane"
            },
            {
              "id": "B",
              "text": "$2,2$-dibromopropane"
            },
            {
              "id": "C",
              "text": "$1,2$-dibromopropane"
            },
            {
              "id": "D",
              "text": "$2$-bromopropane"
            }
          ],
          "correct": "C",
          "explanation": "Bromine adds across the double bond of propene to form $1,2$-dibromopropane. This is an electrophilic addition reaction.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-142",
          "section": "Chemistry",
          "text": "The $S_N2$ reaction of $(R)$-$2$-bromobutane with aqueous $\\mathrm{NaOH}$ gives predominantly",
          "options": [
            {
              "id": "A",
              "text": "$(R)$-butan-$2$-ol"
            },
            {
              "id": "B",
              "text": "$(S)$-butan-$2$-ol"
            },
            {
              "id": "C",
              "text": "but-$2$-ene"
            },
            {
              "id": "D",
              "text": "a racemic mixture"
            }
          ],
          "correct": "B",
          "explanation": "An $S_N2$ reaction proceeds with inversion of configuration at the carbon bearing the leaving group. Hence $(R)$-$2$-bromobutane gives $(S)$-butan-$2$-ol.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-chem-143",
          "section": "Chemistry",
          "text": "An $E2$ elimination reaction is favoured by",
          "options": [
            {
              "id": "A",
              "text": "a very dilute solution of a weak nucleophile"
            },
            {
              "id": "B",
              "text": "a strong base"
            },
            {
              "id": "C",
              "text": "a polar protic solvent"
            },
            {
              "id": "D",
              "text": "a weak base"
            }
          ],
          "correct": "B",
          "explanation": "$E2$ is a concerted bimolecular elimination whose rate depends on the concentrations of the substrate and base. A strong base removes the $\\beta$-hydrogen efficiently.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-144",
          "section": "Chemistry",
          "text": "In electrophilic substitution of toluene, the methyl group directs the incoming electrophile mainly to the",
          "options": [
            {
              "id": "A",
              "text": "ipso position only"
            },
            {
              "id": "B",
              "text": "ortho and para positions"
            },
            {
              "id": "C",
              "text": "benzyl position"
            },
            {
              "id": "D",
              "text": "meta position"
            }
          ],
          "correct": "B",
          "explanation": "The methyl group is electron donating by hyperconjugation and inductive effect, activating the ring and directing electrophiles to ortho and para positions.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-145",
          "section": "Chemistry",
          "text": "Aniline reacts with $\\mathrm{NaNO_2}$ and $\\mathrm{HCl}$ at $273$-278 K to give",
          "options": [
            {
              "id": "A",
              "text": "benzenediazonium chloride"
            },
            {
              "id": "B",
              "text": "phenyl isocyanide"
            },
            {
              "id": "C",
              "text": "chlorobenzene"
            },
            {
              "id": "D",
              "text": "nitrobenzene"
            }
          ],
          "correct": "A",
          "explanation": "This is the diazotisation reaction. Aniline is converted to the unstable but usable benzenediazonium chloride at low temperature.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-146",
          "section": "Chemistry",
          "text": "Formaldehyde treated with concentrated $\\mathrm{NaOH}$ undergoes the Cannizzaro reaction. The products are",
          "options": [
            {
              "id": "A",
              "text": "sodium formate and sodium acetate"
            },
            {
              "id": "B",
              "text": "methanol and sodium formate"
            },
            {
              "id": "C",
              "text": "ethanol and sodium acetate"
            },
            {
              "id": "D",
              "text": "formic acid and methanol only"
            }
          ],
          "correct": "B",
          "explanation": "In the Cannizzaro reaction, one molecule of formaldehyde is reduced to methanol while another is oxidised to sodium formate.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-chem-147",
          "section": "Chemistry",
          "text": "Acetaldehyde reacts with dilute $\\mathrm{NaOH}$ to form",
          "options": [
            {
              "id": "A",
              "text": "$2$-hydroxypropanal"
            },
            {
              "id": "B",
              "text": "butan-$2$-one"
            },
            {
              "id": "C",
              "text": "$3$-hydroxybutanal"
            },
            {
              "id": "D",
              "text": "sodium acetate"
            }
          ],
          "correct": "C",
          "explanation": "The aldol condensation of acetaldehyde gives $\\beta$-hydroxybutanal, also called $3$-hydroxybutanal.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-148",
          "section": "Chemistry",
          "text": "Acetic acid reacts with ethanol in the presence of concentrated $\\mathrm{H_2SO_4}$ to give",
          "options": [
            {
              "id": "A",
              "text": "methyl acetate"
            },
            {
              "id": "B",
              "text": "ethyl acetate"
            },
            {
              "id": "C",
              "text": "acetaldehyde"
            },
            {
              "id": "D",
              "text": "diethyl ether"
            }
          ],
          "correct": "B",
          "explanation": "This is Fischer esterification. Acetic acid and ethanol react to form ethyl acetate and water.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-149",
          "section": "Chemistry",
          "text": "In the Gabriel synthesis, phthalimide is treated with $\\mathrm{KOH}$ and then with an alkyl halide. The final product after hydrolysis is",
          "options": [
            {
              "id": "A",
              "text": "an amide"
            },
            {
              "id": "B",
              "text": "a secondary amine"
            },
            {
              "id": "C",
              "text": "a tertiary amine"
            },
            {
              "id": "D",
              "text": "a primary amine"
            }
          ],
          "correct": "D",
          "explanation": "Gabriel synthesis is used to prepare pure primary amines. The alkyl group is introduced onto the phthalimide nitrogen, and hydrolysis releases the primary amine.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-150",
          "section": "Chemistry",
          "text": "In the Lucas test, which alcohol gives immediate turbidity with Lucas reagent at room temperature?",
          "options": [
            {
              "id": "A",
              "text": "a primary alcohol"
            },
            {
              "id": "B",
              "text": "a tertiary alcohol"
            },
            {
              "id": "C",
              "text": "a secondary alcohol"
            },
            {
              "id": "D",
              "text": "methanol"
            }
          ],
          "correct": "B",
          "explanation": "Tertiary alcohols form the most stable carbocation and therefore react almost immediately, producing turbidity. Primary and secondary alcohols require heating or more time.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-151",
          "section": "Chemistry",
          "text": "Cold dilute alkaline $\\mathrm{KMnO_4}$ is decolourised by an alkene. This test is known as",
          "options": [
            {
              "id": "A",
              "text": "Tollens' test"
            },
            {
              "id": "B",
              "text": "Lucas test"
            },
            {
              "id": "C",
              "text": "Baeyer's test"
            },
            {
              "id": "D",
              "text": "Fehling's test"
            }
          ],
          "correct": "C",
          "explanation": "Alkenes reduce cold dilute alkaline $\\mathrm{KMnO_4}$ to manganese dioxide, decolourising the purple solution. This is Baeyer's test for unsaturation.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-152",
          "section": "Chemistry",
          "text": "Which compound gives a silver mirror with Tollens' reagent?",
          "options": [
            {
              "id": "A",
              "text": "ethanol"
            },
            {
              "id": "B",
              "text": "acetaldehyde"
            },
            {
              "id": "C",
              "text": "diethyl ether"
            },
            {
              "id": "D",
              "text": "acetone"
            }
          ],
          "correct": "B",
          "explanation": "Aldehydes such as acetaldehyde reduce Tollens' reagent to metallic silver, forming a silver mirror. Ketones such as acetone do not respond.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-153",
          "section": "Chemistry",
          "text": "The element with the highest electronegativity on the Pauling scale is",
          "options": [
            {
              "id": "A",
              "text": "fluorine"
            },
            {
              "id": "B",
              "text": "oxygen"
            },
            {
              "id": "C",
              "text": "nitrogen"
            },
            {
              "id": "D",
              "text": "chlorine"
            }
          ],
          "correct": "A",
          "explanation": "Fluorine has the highest Pauling electronegativity, $4.0$.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-154",
          "section": "Chemistry",
          "text": "Which oxide is amphoteric in nature?",
          "options": [
            {
              "id": "A",
              "text": "$\\mathrm{SO_2}$"
            },
            {
              "id": "B",
              "text": "$\\mathrm{MgO}$"
            },
            {
              "id": "C",
              "text": "$\\mathrm{Na_2O}$"
            },
            {
              "id": "D",
              "text": "$\\mathrm{Al_2O_3}$"
            }
          ],
          "correct": "D",
          "explanation": "$\\mathrm{Al_2O_3}$ reacts with both acids and bases to form salts, so it is amphoteric.",
          "difficulty": "easy",
          "type": "problem"
        },
        {
          "id": "w10-chem-155",
          "section": "Chemistry",
          "text": "The oxidation state of oxygen in sodium peroxide, $\\mathrm{Na_2O_2}$, is",
          "options": [
            {
              "id": "A",
              "text": "$-1$"
            },
            {
              "id": "B",
              "text": "$-2$"
            },
            {
              "id": "C",
              "text": "$0$"
            },
            {
              "id": "D",
              "text": "$+1$"
            }
          ],
          "correct": "A",
          "explanation": "Sodium is $+1$, so the peroxide ion $\\mathrm{O_2^{2-}}$ has each oxygen at $-1$.",
          "difficulty": "medium",
          "type": "numerical"
        },
        {
          "id": "w10-chem-156",
          "section": "Chemistry",
          "text": "The $n$-factor of $\\mathrm{KMnO_4}$ in acidic medium is",
          "options": [
            {
              "id": "A",
              "text": "$7$"
            },
            {
              "id": "B",
              "text": "$5$"
            },
            {
              "id": "C",
              "text": "$1$"
            },
            {
              "id": "D",
              "text": "$3$"
            }
          ],
          "correct": "B",
          "explanation": "In acidic medium, $\\mathrm{Mn^{7+}}$ is reduced to $\\mathrm{Mn^{2+}}$, a change of $5$ electrons, so the $n$-factor is $5$.",
          "difficulty": "easy",
          "type": "numerical"
        },
        {
          "id": "w10-chem-157",
          "section": "Chemistry",
          "text": "In acidic medium, the number of moles of $\\mathrm{H_2O_2}$ oxidised by one mole of $\\mathrm{KMnO_4}$ is",
          "options": [
            {
              "id": "A",
              "text": "$5$"
            },
            {
              "id": "B",
              "text": "$1$"
            },
            {
              "id": "C",
              "text": "$0.5$"
            },
            {
              "id": "D",
              "text": "$2.5$"
            }
          ],
          "correct": "D",
          "explanation": "The balanced reaction is $2\\mathrm{MnO_4^-}+5\\mathrm{H_2O_2}+6\\mathrm{H^+}\\to2\\mathrm{Mn^{2+}}+5\\mathrm{O_2}+8\\mathrm{H_2O}$. Thus $1$ mole of $\\mathrm{KMnO_4}$ oxidises $2.5$ moles of $\\mathrm{H_2O_2}$.",
          "difficulty": "hard",
          "type": "numerical"
        },
        {
          "id": "w10-chem-158",
          "section": "Chemistry",
          "text": "Across a period from left to right, the effective nuclear charge experienced by the valence electrons",
          "options": [
            {
              "id": "A",
              "text": "remains exactly constant"
            },
            {
              "id": "B",
              "text": "increases"
            },
            {
              "id": "C",
              "text": "decreases"
            },
            {
              "id": "D",
              "text": "first decreases and then increases"
            }
          ],
          "correct": "B",
          "explanation": "Protons are added across a period while electrons enter the same shell, so the effective nuclear charge increases.",
          "difficulty": "medium",
          "type": "problem"
        },
        {
          "id": "w10-chem-159",
          "section": "Chemistry",
          "text": "The number of unpaired electrons in the complex ion $\\mathrm{[Fe(CN)_6]^{3-}}$ is",
          "options": [
            {
              "id": "A",
              "text": "$1$"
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
              "text": "$0$"
            }
          ],
          "correct": "A",
          "explanation": "In $\\mathrm{[Fe(CN)_6]^{3-}}$, iron is in the $+3$ state and has a $3d^5$ configuration. Cyanide is a strong-field ligand, so the $d^5$ configuration becomes low spin $t_{2g}^5e_g^0$, leaving one unpaired electron.",
          "difficulty": "hard",
          "type": "problem"
        },
        {
          "id": "w10-chem-160",
          "section": "Chemistry",
          "text": "Lanthanide contraction is mainly caused by",
          "options": [
            {
              "id": "A",
              "text": "increase in atomic radius across the series"
            },
            {
              "id": "B",
              "text": "poor shielding of the $4f$ electrons"
            },
            {
              "id": "C",
              "text": "complete shielding of the $4f$ electrons"
            },
            {
              "id": "D",
              "text": "poor shielding of the $3d$ electrons"
            }
          ],
          "correct": "B",
          "explanation": "The $4f$ electrons shield the nuclear charge poorly, so the effective nuclear charge increases across the lanthanides and the atomic and ionic radii decrease gradually.",
          "difficulty": "easy",
          "type": "problem"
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
