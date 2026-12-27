/* 대수 코넬 노트 데이터 (fn2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-polynomial-ops",
 "s": "fn",
 "area": "기초 대수",
 "title": "다항식 연산과 곱셈 공식",
 "kw": [
  "polynomial",
  "degree",
  "leading coefficient",
  "like terms",
  "distributive property",
  "FOIL",
  "special products",
  "binomial"
 ],
 "cues": [
  [
   "다항식의 차수(degree)와 최고차항 계수(leading coefficient)는 어떻게 정하나? 항이 여러 변수일 때는?",
   "한 변수 다항식은 표준형(standard form, 차수 내림차순)으로 정리했을 때 가장 높은 지수가 차수이고 그 항의 계수가 최고차항 계수다. 여러 변수 항의 차수는 지수의 합이라 3x²y³의 차수는 5다. 다항식 전체의 차수는 항 차수 중 최댓값이다."
  ],
  [
   "(3x² − 2x + 5) − (x² − 4x − 7)에서 가장 흔한 실수와 그 이유는?",
   "빼는 괄호 안 둘째·셋째 항의 부호를 바꾸지 않는 것이다. 뺄셈은 −1을 괄호 전체에 분배(distributive property)하는 것이라 −x² + 4x + 7이 된다. 결과는 2x² + 2x + 12."
  ],
  [
   "FOIL은 언제 쓸 수 있고, 언제 대신 무엇을 써야 하나?",
   "FOIL(First, Outer, Inner, Last)은 이항식 × 이항식에만 맞는 기억법이다. 이항식 × 삼항식 이상은 분배법칙으로 \"앞 다항식의 각 항 × 뒤 다항식의 모든 항\"을 하거나, 표(box method)로 빠짐없이 곱한다. 곱의 항 수는 (앞 항 수) × (뒤 항 수)여야 한다."
  ],
  [
   "(a + b)² = a² + 2ab + b²에서 2ab는 왜 생기나?",
   "(a + b)(a + b)를 분배하면 a·a, a·b, b·a, b·b 네 개가 나오고 가운데 ab가 두 번 나오기 때문이다. 넓이로 보면 한 변 a + b인 정사각형이 a², b² 정사각형과 ab 직사각형 2개로 나뉜다. 그래서 (a + b)² ≠ a² + b²."
  ],
  [
   "곱셈 공식(special products) 중 무엇을 쓸지 어떻게 빨리 판단하나?",
   "두 괄호가 같으면 완전제곱 (a ± b)² = a² ± 2ab + b², 같은 두 항인데 부호만 반대면 제곱의 차 (a + b)(a − b) = a² − b², 세제곱이면 (a ± b)³ = a³ ± 3a²b + 3ab² ± b³. 해당이 없으면 그냥 분배한다. 공식은 빠르게 하려는 도구일 뿐 분배법칙의 결과다."
  ],
  [
   "두 다항식의 곱을 전개한 뒤 어떻게 검산하나?",
   "0, 1이 아닌 값(예: x = 2, 3)을 원래 곱과 전개식에 넣어 같은 값이 나오는지 본다. 차수 n인 두 다항식이 n + 1개 넘는 점에서 같으면 항등식이다. 최고차항(차수의 합)과 상수항(상수항끼리의 곱)만 먼저 맞춰 보는 것도 빠른 점검이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 다항식(polynomial)은 계수 × 변수의 음이 아닌 정수 거듭제곱 꼴 항(term)들의 합이다. 1/x, √x, 2^x가 들어가면 다항식이 아니다.\n- 덧셈·뺄셈은 동류항(like terms)끼리 모으기, 곱셈은 분배법칙(distributive property)의 반복이다.\n- 곱셈 공식(special products)은 분배법칙을 미리 해 둔 결과다. 외우되, 언제든 분배로 다시 만들 수 있어야 한다.\n## 2. 용어 정리\n| 용어 | 영어 | 예: −4x³ + 2x − 7 |\n|---|---|---|\n| 항 | term | −4x³, 2x, −7 |\n| 계수 | coefficient | −4, 2 (상수항은 −7) |\n| 차수 | degree | 3 |\n| 최고차항 | leading term | −4x³ |\n| 최고차항 계수 | leading coefficient | −4 |\n| 상수항 | constant term | −7 |\n| 표준형 | standard form | 차수 내림차순으로 정리 |\n\n- 항 수에 따른 이름: monomial(단항식), binomial(이항식, 발음 bye-NOH-mee-ul), trinomial(삼항식).\n- 차수에 따른 이름: linear(1차), quadratic(2차), cubic(3차), quartic(4차). \"quadratic\"은 4가 아니라 2차라는 점이 영어 학습자에게 헷갈린다(라틴어 quadratus = 정사각형).\n- 최고차항 계수는 나중에 \"다항함수 그래프: 끝 행동·영점·중복도\" 주제의 끝 행동(end behavior) 판정에 그대로 쓰인다.\n## 3. 덧셈·뺄셈과 곱셈의 원리\n- 뺄셈 = −1 분배: −(x² − 4x − 7) = −x² + 4x + 7. 괄호 안 모든 항의 부호가 바뀐다.\n- 곱셈 = 모든 쌍 곱하기: (앞 항 m개) × (뒤 항 n개) = mn개의 곱을 만든 뒤 동류항을 정리한다.\n~~~text\n(2x − 3)(x² + 4x − 1)   ← 2항 × 3항 = 곱 6개\n  2x·x² = 2x³     2x·4x = 8x²     2x·(−1) = −2x\n −3·x² = −3x²    −3·4x = −12x    −3·(−1) = +3\n동류항 정리: 2x³ + (8 − 3)x² + (−2 − 12)x + 3\n           = 2x³ + 5x² − 14x + 3\n빠른 점검: 최고차항 2x·x² = 2x³ ✓, 상수항 (−3)(−1) = 3 ✓\n~~~\n- 파이썬으로 보면 다항식 곱셈은 계수 리스트의 합성곱(convolution)이다. 엔지니어에게는 이 관점이 \"왜 항이 빠짐없이 나와야 하는가\"를 가장 명확히 보여 준다.\n~~~python\nfrom fractions import Fraction as F\ndef pmul(p, q):                 # 계수 리스트: 높은 차수부터\n    out = [0] * (len(p) + len(q) - 1)\n    for i, a in enumerate(p):\n        for j, b in enumerate(q):\n            out[i + j] += a * b\n    return out\ndef peval(p, x):\n    v = 0\n    for a in p: v = v * x + a   # Horner 방식\n    return v\nprod = pmul([2, -3], [1, 4, -1])\nprint('(2x-3)(x²+4x-1) 계수:', prod)\nassert prod == [2, 5, -14, 3]\nfor x in (F(2), F(-3), F(1, 2)):\n    assert peval(prod, x) == (2*x - 3) * (x**2 + 4*x - 1)\nprint('3개 점에서 원래 곱과 일치')\n~~~\n## 4. 곱셈 공식\n| 이름 | 공식 | 기억 포인트 |\n|---|---|---|\n| 완전제곱(합) | (a + b)² = a² + 2ab + b² | 가운데 2ab 잊지 말 것 |\n| 완전제곱(차) | (a − b)² = a² − 2ab + b² | 마지막 b²은 항상 + |\n| 제곱의 차 | (a + b)(a − b) = a² − b² | 가운데 항이 상쇄 |\n| 세제곱(합) | (a + b)³ = a³ + 3a²b + 3ab² + b³ | 계수 1, 3, 3, 1 |\n| 세제곱(차) | (a − b)³ = a³ − 3a²b + 3ab² − b³ | 부호 교대 |\n\n- 계수 1, 3, 3, 1은 파스칼의 삼각형(Pascal's triangle)의 한 줄이다. (a + b)⁴의 계수는 1, 4, 6, 4, 1. 일반 이항정리(Binomial Theorem)는 ACGM의 추가 주제로 다뤄질 수 있다.\n- a, b 자리에 식이 오면 괄호째 넣는다: (3x − 2y)² = (3x)² − 2(3x)(2y) + (2y)² = 9x² − 12xy + 4y².\n~~~python\ncases = [(3, 4), (-2, 5), (7, -1)]\nprint(' a   b  (a+b)²  a²+b²  a²+2ab+b²')\nfor a, b in cases:\n    print(f'{a:>2} {b:>3} {(a+b)**2:>7} {a*a+b*b:>6} {a*a+2*a*b+b*b:>10}')\n    assert (a + b)**2 == a*a + 2*a*b + b*b\n    assert (a + b) * (a - b) == a*a - b*b\n    assert (a + b)**3 == a**3 + 3*a*a*b + 3*a*b*b + b**3\n~~~\n## 5. 초음파·의료 맥락 (가볍게)\n- 다항식 곱은 넓이·부피 계산에서 자연스럽게 나온다. 예: 한 변 x cm인 정사각형 영역을 사방으로 2 cm씩 넓히면 새 넓이는 (x + 4)²이고, 늘어난 넓이는 (x + 4)² − x² = 8x + 16(가상의 예). 결과가 x에 대한 일차식이라는 점이 \"가장자리 띠의 넓이는 둘레에 비례한다\"는 직관과 맞는다.\n### 표 방법 (box method)\n- 미국 수업에서 자주 쓰는 방법이다. 앞 다항식의 항을 행, 뒤 다항식의 항을 열에 놓고 칸마다 곱한다. 칸 수가 곧 곱의 개수라 빠뜨릴 수 없다.\n~~~text\n           x²       4x       −1\n  2x   │  2x³  │  8x²   │  −2x\n  −3   │ −3x²  │ −12x   │  +3\n대각선(같은 차수)끼리 모으기: 2x³ + 5x² − 14x + 3\n~~~\n- 이 표는 파이썬 코드의 이중 for 루프와 똑같은 구조다. 같은 차수가 대각선에 모이는 것은 out[i + j]에 더하는 것과 같다.\n## 6. 흔한 실수와 함정\n- **(x + 3)² = x² + 9**: 가운데 6x 누락. 지수는 합에 분배되지 않는다.\n- **뺄셈 부호**: −(2x − 5) = −2x − 5(틀림) → −2x + 5.\n- **같은 문자 곱에서 지수 누락**: (2x)(3x) = 6x(틀림) → 6x².\n- **다변수 항 차수**: 3x²y³의 차수를 3으로 봄(틀림) → 2 + 3 = 5.\n- **동류항 착각**: x²과 x는 동류항이 아니다. 3x² + 2x = 5x³(틀림)은 덧셈을 곱셈처럼 처리한 것이다.\n- **곱 항 수 누락**: 2항 × 3항에서 곱이 5개 이하로 나왔다면 빠뜨린 것이다(6개여야 함).\n> 메타인지 포인트: 전개는 \"쉬워서\" 검산을 생략하기 쉽다. 곱의 항 개수, 최고차항, 상수항 세 가지를 1초 안에 맞춰 보는 습관이 있는지 스스로 확인하라.",
 "sum": "다항식은 음이 아닌 정수 지수 항들의 합이며, 차수·최고차항 계수는 표준형으로 정리해 읽는다(다변수 항의 차수는 지수의 합). 뺄셈은 −1의 분배, 곱셈은 모든 항 쌍의 분배이고, 완전제곱·제곱의 차·세제곱 같은 special products는 그 결과를 공식화한 것이라 (a + b)² ≠ a² + b²이다. 전개 후에는 항 개수·최고차항·상수항과 값 대입으로 검산한다.",
 "terms": [
  {
   "en": "polynomial",
   "ko": "다항식",
   "d": "발음 pol-ee-NOH-mee-ul. 음이 아닌 정수 지수 항의 합"
  },
  {
   "en": "monomial / binomial / trinomial",
   "ko": "단항식 / 이항식 / 삼항식",
   "d": "항이 1개 / 2개 / 3개"
  },
  {
   "en": "degree",
   "ko": "차수",
   "d": "\"a polynomial of degree 3\" = 3차 다항식"
  },
  {
   "en": "leading coefficient",
   "ko": "최고차항 계수",
   "d": "표준형에서 첫 항의 계수. 끝 행동 판정에 사용"
  },
  {
   "en": "like terms",
   "ko": "동류항",
   "d": "변수와 지수가 같은 항. \"Combine like terms\"가 단골 지시어"
  },
  {
   "en": "distributive property",
   "ko": "분배법칙",
   "d": "a(b + c) = ab + ac. 곱셈 전개와 부호 처리의 근거"
  },
  {
   "en": "FOIL",
   "ko": "FOIL 기억법",
   "d": "First, Outer, Inner, Last. 이항식 × 이항식 전용"
  },
  {
   "en": "special products",
   "ko": "곱셈 공식",
   "d": "완전제곱, 제곱의 차, 세제곱 공식"
  },
  {
   "en": "perfect square trinomial",
   "ko": "완전제곱 삼항식",
   "d": "a² ± 2ab + b² 꼴. 인수분해에서 다시 등장"
  },
  {
   "en": "standard form (of a polynomial)",
   "ko": "표준형",
   "d": "차수 내림차순 정리. \"Write the result in standard form\""
  },
  {
   "en": "quadratic / cubic",
   "ko": "2차 / 3차",
   "d": "quadratic은 2차(4차가 아님), cubic은 3차"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Subtract and write in standard form: (3x² − 2x + 5) − (x² − 4x − 7)",
   "steps": [
    "① −1 분배: 3x² − 2x + 5 − x² + 4x + 7",
    "② x²: 3 − 1 = 2",
    "③ x: −2 + 4 = 2",
    "④ 상수: 5 + 7 = 12"
   ],
   "ans": "2x² + 2x + 12",
   "py": "for x in range(-5, 6):\n    assert (3*x**2 - 2*x + 5) - (x**2 - 4*x - 7) == 2*x**2 + 2*x + 12\nprint(\"ok\")"
  },
  {
   "lvl": 1,
   "q": "Give the degree and leading coefficient of 5 − 3x⁴ + 2x² − x, and the degree of 3x²y³ − 4xy.",
   "steps": [
    "① 표준형: −3x⁴ + 2x² − x + 5",
    "② 차수 4, 최고차항 계수 −3",
    "③ 3x²y³의 차수 2 + 3 = 5, 4xy의 차수 2 → 전체 차수 5"
   ],
   "ans": "degree 4, leading coefficient −3; 두 번째 다항식의 차수 5",
   "py": "terms = {0: 5, 4: -3, 2: 2, 1: -1}\ndeg = max(terms)\nassert deg == 4 and terms[deg] == -3\nassert max(2 + 3, 1 + 1) == 5\nprint(deg, terms[deg])"
  },
  {
   "lvl": 2,
   "q": "Multiply: (2x − 3)(x² + 4x − 1)",
   "steps": [
    "① 2x × 각 항: 2x³ + 8x² − 2x",
    "② −3 × 각 항: −3x² − 12x + 3",
    "③ 곱 6개 확인 후 동류항 정리",
    "④ 2x³ + 5x² − 14x + 3"
   ],
   "ans": "2x³ + 5x² − 14x + 3",
   "py": "for x in range(-6, 7):\n    assert (2*x - 3) * (x**2 + 4*x - 1) == 2*x**3 + 5*x**2 - 14*x + 3\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Expand using special products: (3x − 2y)² and (x + 2)³",
   "steps": [
    "① (a − b)², a = 3x, b = 2y: 9x² − 2(3x)(2y) + 4y²",
    "② = 9x² − 12xy + 4y²",
    "③ (a + b)³, 계수 1·3·3·1: x³ + 3·x²·2 + 3·x·4 + 8",
    "④ = x³ + 6x² + 12x + 8"
   ],
   "ans": "9x² − 12xy + 4y²,  x³ + 6x² + 12x + 8",
   "py": "for x in range(-4, 5):\n    for y in range(-3, 4):\n        assert (3*x - 2*y)**2 == 9*x**2 - 12*x*y + 4*y**2\n    assert (x + 2)**3 == x**3 + 6*x**2 + 12*x + 8\nprint(\"ok\")"
  },
  {
   "lvl": 3,
   "q": "A square scan region has side x cm. Its border is widened by 2 cm on every side (가상의 예). Write the increase in area as a polynomial in standard form, and find the increase when x = 6.",
   "steps": [
    "① 새 한 변: x + 4 (양쪽에 2 cm씩)",
    "② 증가량 = (x + 4)² − x²",
    "③ = x² + 8x + 16 − x² = 8x + 16",
    "④ x = 6: 48 + 16 = 64 cm²",
    "⑤ 검산: 10² − 6² = 100 − 36 = 64 ✓"
   ],
   "ans": "8x + 16, x = 6일 때 64 cm²",
   "py": "def inc(x): return (x + 4)**2 - x**2\nfor x in range(0, 20):\n    assert inc(x) == 8*x + 16\nassert inc(6) == 64 == 10**2 - 6**2\nprint(inc(6))"
  }
 ],
 "traps": [
  {
   "wrong": "(x + 3)² = x² + 9",
   "why": "제곱은 합에 분배되지 않는다. (x + 3)(x + 3)을 분배하면 3x가 두 번 나와 6x가 생긴다.",
   "fix": "(x + 3)² = x² + 6x + 9",
   "py": "x = 2\nassert (x + 3)**2 == 25 and x**2 + 9 == 13\nprint((x + 3)**2, x**2 + 6*x + 9)"
  },
  {
   "wrong": "(4x² + x − 2) − (2x² − 3x + 5) = 2x² − 2x + 3",
   "why": "빼는 다항식의 첫 항에만 부호를 바꾸고 −3x, +5의 부호는 그대로 두었다. 뺄셈은 −1을 괄호 전체에 분배하는 것이다.",
   "fix": "4x² + x − 2 − 2x² + 3x − 5 = 2x² + 4x − 7",
   "py": "for x in range(-5, 6):\n    assert (4*x**2 + x - 2) - (2*x**2 - 3*x + 5) == 2*x**2 + 4*x - 7\nprint(\"ok\")"
  },
  {
   "wrong": "(x + 2)(x² − 3x + 1) = x³ − 3x² + x + 2  (FOIL로 4개만 곱함)",
   "why": "FOIL은 이항식 × 이항식 전용이다. 2항 × 3항은 곱이 6개 나와야 하는데 2와 −3x, 1의 곱을 빠뜨렸다.",
   "fix": "x³ − 3x² + x + 2x² − 6x + 2 = x³ − x² − 5x + 2",
   "py": "for x in range(-5, 6):\n    assert (x + 2) * (x**2 - 3*x + 1) == x**3 - x**2 - 5*x + 2\nprint(\"ok\")"
  },
  {
   "wrong": "3x²y³ − 7xy⁴ + 2 는 최고 지수가 4이므로 4차 다항식",
   "why": "다변수 항의 차수는 각 변수 지수의 합이다. 3x²y³은 5차, −7xy⁴도 1 + 4 = 5차다.",
   "fix": "이 다항식의 차수는 5"
  }
 ],
 "essay": {
  "q": "다항식 곱셈이 분배법칙의 반복이라는 관점에서 FOIL과 곱셈 공식의 위치를 설명하고, 전개에서 생기는 대표적 오류와 검산 절차를 제시하라.",
  "intro": "다항식의 곱셈은 앞 다항식의 모든 항과 뒤 다항식의 모든 항을 곱하는 분배법칙의 반복이며, FOIL과 곱셈 공식은 그 특수한 경우다.",
  "body": [
   "m항 × n항의 곱은 mn개의 곱을 만든 뒤 동류항을 정리하는 것이고, FOIL은 2항 × 2항(곱 4개)에만 맞는 기억법이다.",
   "완전제곱 (a + b)² = a² + 2ab + b², 제곱의 차 a² − b², 세제곱 공식은 분배 결과를 공식화한 것으로, 2ab 누락이 가장 흔한 오류다.",
   "뺄셈은 −1을 괄호 전체에 분배하는 것이므로 빼는 다항식의 모든 항 부호가 바뀌어야 한다.",
   "검산은 곱의 항 개수, 최고차항(차수의 합), 상수항(상수항의 곱)을 확인하고 0과 1이 아닌 값을 대입해 양변을 비교한다."
  ],
  "concl": "공식을 분배법칙으로 다시 만들 수 있고 세 가지 빠른 점검을 습관화하면 전개 오류는 거의 사라진다.",
  "kw": [
   "distributive property",
   "FOIL",
   "special products",
   "like terms",
   "degree",
   "leading coefficient",
   "2ab",
   "검산"
  ]
 },
 "rel": [
  "fn-factoring",
  "fn-exponents-radicals",
  "pe-poly-graphs"
 ],
 "runs": [
  "(2x-3)(x²+4x-1) 계수: [2, 5, -14, 3]\n3개 점에서 원래 곱과 일치",
  "a   b  (a+b)²  a²+b²  a²+2ab+b²\n 3   4      49     25         49\n-2   5       9     29          9\n 7  -1      36     50         36"
 ]
},
{
 "id": "fn-factoring",
 "s": "fn",
 "area": "기초 대수",
 "title": "인수분해 전략",
 "kw": [
  "factoring",
  "greatest common factor",
  "factor by grouping",
  "trinomial",
  "ac method",
  "difference of squares",
  "sum of cubes",
  "prime polynomial"
 ],
 "cues": [
  [
   "인수분해 문제를 받으면 첫 수는 무엇이고, 그다음 판단 순서는?",
   "첫 수는 항상 최대공약수(GCF) 묶기다. 그다음 항 수로 판단한다: 2항이면 제곱의 차·세제곱의 합/차, 3항이면 완전제곱 삼항식 또는 ac 방법, 4항이면 grouping. 마지막으로 각 인수가 더 분해되는지 확인한다."
  ],
  [
   "ac 방법(ac method)은 왜 통하나?",
   "(px + q)(rx + s)를 전개하면 prx² + (ps + qr)x + qs이므로 a·c = pr·qs = (ps)(qr)이고 b = ps + qr이다. 즉 곱이 ac, 합이 b인 두 수는 바로 ps와 qr이다. 그래서 가운데 항을 그 두 수로 쪼개면 grouping으로 묶인다."
  ],
  [
   "x² + 9는 왜 실수 범위에서 인수분해되지 않나? x² − 9와의 차이는?",
   "x² − 9 = (x + 3)(x − 3)은 제곱의 차라서 된다. x² + 9는 제곱의 합(sum of squares)이고, 실수 x에서 항상 9 이상이라 0이 되지 않으므로 실수 일차 인수를 가질 수 없다(인수정리). 실수 계수로는 prime이다. 복소수까지 허용하면 (x + 3i)(x − 3i)."
  ],
  [
   "a³ − b³와 a³ + b³ 공식의 부호를 어떻게 기억하나?",
   "a³ ± b³ = (a ± b)(a² ∓ ab + b²). 첫 인수의 부호는 원래와 같고(Same), 둘째 인수의 가운데 부호는 반대(Opposite), 마지막은 항상 플러스(Always Positive) — 미국 교실의 SOAP 기억법이다. 둘째 인수 a² ∓ ab + b²는 실수 범위에서 더 분해되지 않는다."
  ],
  [
   "x⁴ − 16을 인수분해할 때 어디까지 가야 \"완전히(completely)\" 분해한 것인가?",
   "x⁴ − 16 = (x² + 4)(x² − 4)에서 멈추면 미완성이다. x² − 4가 다시 제곱의 차라 (x + 2)(x − 2)로 분해된다. x² + 4는 실수 범위에서 prime이므로 최종 답은 (x² + 4)(x + 2)(x − 2)다."
  ],
  [
   "인수분해가 방정식 풀이에서 중요한 이유는?",
   "곱이 0이면 인수 중 하나가 0이라는 영곱 성질(zero product property) 때문이다. 다항식을 인수분해하면 고차 방정식이 일차 방정식 여러 개로 바뀐다. 단 한 변이 0일 때만 쓸 수 있다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 인수분해(factoring)는 전개의 역과정이다. 합의 꼴을 곱의 꼴로 바꾼다.\n- 모든 인수분해는 **GCF 먼저**. 그 다음 항 수로 도구를 고른다.\n- \"Factor completely\"는 각 인수가 더 이상 분해되지 않을 때까지(실수 계수 범위) 하라는 뜻이다.\n- 인수분해되지 않는 다항식은 prime(기약)이라고 답한다. 미국 MyLab에서는 \"prime\"을 답으로 고르는 문항이 있다.\n## 2. 판단 순서\n~~~text\n① GCF 묶기 (음수 최고차항이면 −1도 같이 묶는 것이 깔끔)\n② 남은 다항식의 항 수 보기\n   2항: a² − b² → (a + b)(a − b)\n        a³ + b³ → (a + b)(a² − ab + b²)\n        a³ − b³ → (a − b)(a² + ab + b²)\n        a² + b² → 실수 범위에서 prime\n   3항: a² ± 2ab + b² (완전제곱)이면 (a ± b)²\n        아니면 x² + bx + c: 곱 c, 합 b인 두 수\n               ax² + bx + c: ac 방법 (곱 ac, 합 b)\n   4항: grouping (2개 + 2개, 또는 3개 + 1개)\n③ 각 인수가 더 분해되는지 다시 ②로\n④ 검산: 전개하거나 값 대입\n~~~\n## 3. 도구별 원리\n| 도구 | 꼴 | 원리 | 예 |\n|---|---|---|---|\n| GCF | 모든 항에 공통 인수 | 분배법칙의 역 | 6x³ − 9x² = 3x²(2x − 3) |\n| grouping | 4항 | 두 쌍에서 같은 이항식 인수 만들기 | x³ + 2x² − 9x − 18 = (x + 2)(x² − 9) |\n| 곱·합 | x² + bx + c | (x + m)(x + n) = x² + (m + n)x + mn | x² − x − 12 = (x − 4)(x + 3) |\n| ac 방법 | ax² + bx + c | 곱 ac·합 b인 수로 가운데 항 분할 | 6x² + 7x − 3 = (3x − 1)(2x + 3) |\n| 제곱의 차 | a² − b² | 가운데 항이 상쇄 | 4x² − 25 = (2x + 5)(2x − 5) |\n| 세제곱 합·차 | a³ ± b³ | SOAP 부호 | x³ − 27 = (x − 3)(x² + 3x + 9) |\n| 완전제곱 | a² ± 2ab + b² | 가운데 = 2 × 양끝 제곱근의 곱 | 9x² − 12x + 4 = (3x − 2)² |\n\n### ac 방법의 실제\n~~~text\n6x² + 7x − 3 :  a·c = 6·(−3) = −18,  b = 7\n곱 −18, 합 7인 두 수: 9와 −2\n6x² + 9x − 2x − 3\n= 3x(2x + 3) − 1(2x + 3)\n= (3x − 1)(2x + 3)\n~~~\n- 왜 통하는지는 단서 질문에 있다: (px + q)(rx + s)의 전개에서 가운데 계수의 두 조각 ps, qr의 곱이 항상 ac다.\n- 곱 ac를 만드는 쌍을 찾을 수 없으면 정수 계수로는 인수분해되지 않는다(prime). 이때 판별식 b² − 4ac가 완전제곱수인지로 확인할 수도 있다. 자세한 판별식은 \"판별식과 이차 모델 응용\" 주제.\n~~~python\nfrom fractions import Fraction as F\nimport math\ndef ac_pairs(a, b, c):\n    ac = a * c\n    out = []\n    for m in range(-abs(ac) - 1, abs(ac) + 2):\n        if m != 0 and ac % m == 0 and m + ac // m == b and m <= ac // m:\n            out.append((m, ac // m))\n    return out\nprint('6x²+7x−3 쌍:', ac_pairs(6, 7, -3))\nassert (-2, 9) in ac_pairs(6, 7, -3)\nprint('2x²+3x+4 쌍:', ac_pairs(2, 3, 4), '→ prime, 판별식', 3*3 - 4*2*4)\nassert ac_pairs(2, 3, 4) == []\nfor x in (F(2), F(-5), F(1, 3)):\n    assert 6*x**2 + 7*x - 3 == (3*x - 1) * (2*x + 3)\n    assert x**3 - 27 == (x - 3) * (x**2 + 3*x + 9)\nprint('전개 검산 통과')\n~~~\n## 4. 완전히 분해하기 (factor completely)\n- x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x + 2)(x − 2). 한 번 쓴 공식의 결과를 다시 검사한다.\n- 2x³ − 8x: GCF 2x → 2x(x² − 4) → 2x(x + 2)(x − 2). GCF를 빼먹으면 뒤가 보이지 않는다.\n- x⁶ − 1은 제곱의 차로 먼저 보면 (x³ + 1)(x³ − 1) → 세제곱 합·차로 4개 인수. 세제곱의 차로 먼저 보면 (x² − 1)(x⁴ + x² + 1)이 되어 둘째 인수를 더 쪼개기 어렵다. 제곱의 차를 먼저 쓰는 편이 유리하다.\n~~~python\nfrom fractions import Fraction as F\nchecks = {\n    'x⁴−16': (lambda x: x**4 - 16, lambda x: (x**2 + 4) * (x + 2) * (x - 2)),\n    '2x³−8x': (lambda x: 2*x**3 - 8*x, lambda x: 2*x * (x + 2) * (x - 2)),\n    'x⁶−1': (lambda x: x**6 - 1, lambda x: (x+1)*(x*x-x+1)*(x-1)*(x*x+x+1)),\n}\nfor name, (f, g) in checks.items():\n    assert all(f(F(x)) == g(F(x)) for x in range(-6, 7))\n    print(name, '완전 분해 검산 OK')\n~~~\n## 5. 흔한 실수와 함정\n- **제곱의 합을 분해**: x² + 9 = (x + 3)(x − 3)(틀림). 전개하면 x² − 9다.\n- **중간에 멈춤**: 2x² − 8 = 2(x² − 4)에서 끝냄 → 2(x + 2)(x − 2).\n- **SOAP 부호 실수**: x³ − 8 = (x − 2)(x² − 2x + 4)(틀림) → (x − 2)(x² + 2x + 4).\n- **GCF로 묶은 뒤 1을 잊음**: 3x² + 3x = 3x(x)(틀림) → 3x(x + 1). 항이 통째로 묶여 나가면 1이 남는다.\n- **grouping 부호**: x³ + 2x² − 9x − 18을 x²(x + 2) − 9(x − 2)로 씀(틀림). −9로 묶으면 −9(x + 2)다. 두 괄호가 같아야 grouping이 성립한다.\n- **방정식이 아닌데 영곱 성질 사용**: x² − x − 12 = 8에서 (x − 4)(x + 3) = 8 → x = 4 또는 −3(틀림). 한 변을 0으로 만든 뒤 인수분해해야 한다: x² − x − 20 = 0 → (x − 5)(x + 4) = 0.\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 인수분해 자체가 초음파 계산에 직접 나오는 경우는 드물다. 대신 \"이차 모델의 영점 찾기\", \"유리식 약분\", \"다항 방정식의 모든 근\" 같은 과목 후반부 거의 전부가 인수분해를 첫 단계로 쓴다. 인수분해 속도가 과목 전체의 속도를 정한다.\n> 메타인지 포인트: 인수분해를 \"보면 안다\"고 느끼면 판단 순서 없이 추측하고 있다는 신호다. GCF → 항 수 → 다시 검사의 순서를 말로 설명할 수 있는지, 그리고 결과를 전개해 원래 식이 나오는지 매번 확인하라.",
 "sum": "인수분해는 GCF 묶기를 첫 수로 하고, 남은 항 수에 따라 제곱의 차·세제곱 합차(SOAP 부호), 완전제곱·곱합·ac 방법, grouping을 고른 뒤 각 인수가 더 분해되는지 다시 검사한다(factor completely). 제곱의 합 a² + b²는 실수 범위에서 prime이고, ac 방법은 (px + q)(rx + s) 전개에서 가운데 계수 조각의 곱이 ac라는 원리로 통한다.",
 "terms": [
  {
   "en": "factor completely",
   "ko": "완전히 인수분해하라",
   "d": "모든 인수가 더 분해되지 않을 때까지. 중간에 멈추면 감점"
  },
  {
   "en": "greatest common factor (GCF)",
   "ko": "최대공약수(공통인수)",
   "d": "모든 항을 나누는 가장 큰 단항식. 인수분해의 첫 수"
  },
  {
   "en": "factor by grouping",
   "ko": "묶어서 인수분해",
   "d": "4항식을 두 쌍으로 나눠 공통 이항식 인수 만들기"
  },
  {
   "en": "trinomial",
   "ko": "삼항식",
   "d": "ax² + bx + c 꼴. 발음 try-NOH-mee-ul"
  },
  {
   "en": "ac method",
   "ko": "ac 방법",
   "d": "곱 ac, 합 b인 두 수로 가운데 항을 쪼개는 방법. \"splitting the middle term\""
  },
  {
   "en": "difference of squares",
   "ko": "제곱의 차",
   "d": "a² − b² = (a + b)(a − b)"
  },
  {
   "en": "sum / difference of cubes",
   "ko": "세제곱의 합 / 차",
   "d": "a³ ± b³ = (a ± b)(a² ∓ ab + b²). SOAP로 부호 기억"
  },
  {
   "en": "perfect square trinomial",
   "ko": "완전제곱 삼항식",
   "d": "a² ± 2ab + b² = (a ± b)²"
  },
  {
   "en": "prime polynomial",
   "ko": "기약 다항식",
   "d": "정수(또는 실수) 계수로 더 이상 인수분해되지 않는 다항식. 답으로 \"prime\""
  },
  {
   "en": "zero product property",
   "ko": "영곱 성질",
   "d": "ab = 0이면 a = 0 또는 b = 0. 인수분해로 방정식을 푸는 근거"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Factor completely: 6x³ − 9x² + 3x",
   "steps": [
    "① GCF 3x: 3x(2x² − 3x + 1)",
    "② 2x² − 3x + 1: 곱 2, 합 −3 → −1, −2",
    "③ 2x² − 2x − x + 1 = 2x(x − 1) − 1(x − 1)",
    "④ 3x(2x − 1)(x − 1)"
   ],
   "ans": "3x(2x − 1)(x − 1)",
   "py": "for x in range(-6, 7):\n    assert 6*x**3 - 9*x**2 + 3*x == 3*x * (2*x - 1) * (x - 1)\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Factor: 6x² + 7x − 3",
   "steps": [
    "① GCF 없음. ac = −18, b = 7",
    "② 곱 −18, 합 7 → 9, −2",
    "③ 6x² + 9x − 2x − 3",
    "④ 3x(2x + 3) − 1(2x + 3) = (3x − 1)(2x + 3)",
    "⑤ 검산: 전개 6x² + 9x − 2x − 3 ✓"
   ],
   "ans": "(3x − 1)(2x + 3)",
   "py": "for x in range(-6, 7):\n    assert 6*x**2 + 7*x - 3 == (3*x - 1) * (2*x + 3)\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Factor completely: x³ + 2x² − 9x − 18 and x⁴ − 16",
   "steps": [
    "① grouping: x²(x + 2) − 9(x + 2) = (x + 2)(x² − 9)",
    "② x² − 9 = (x + 3)(x − 3) → (x + 2)(x + 3)(x − 3)",
    "③ x⁴ − 16 = (x² + 4)(x² − 4)",
    "④ x² − 4 = (x + 2)(x − 2); x² + 4는 prime → (x² + 4)(x + 2)(x − 2)"
   ],
   "ans": "(x + 2)(x + 3)(x − 3),  (x² + 4)(x + 2)(x − 2)",
   "py": "for x in range(-6, 7):\n    assert x**3 + 2*x**2 - 9*x - 18 == (x + 2) * (x + 3) * (x - 3)\n    assert x**4 - 16 == (x**2 + 4) * (x + 2) * (x - 2)\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Factor: 8x³ + 125 and 27y³ − 1",
   "steps": [
    "① 8x³ + 125 = (2x)³ + 5³, SOAP",
    "② (2x + 5)(4x² − 10x + 25)",
    "③ 27y³ − 1 = (3y)³ − 1³",
    "④ (3y − 1)(9y² + 3y + 1)"
   ],
   "ans": "(2x + 5)(4x² − 10x + 25),  (3y − 1)(9y² + 3y + 1)",
   "py": "for x in range(-6, 7):\n    assert 8*x**3 + 125 == (2*x + 5) * (4*x**2 - 10*x + 25)\n    assert 27*x**3 - 1 == (3*x - 1) * (9*x**2 + 3*x + 1)\nprint(\"ok\")"
  },
  {
   "lvl": 3,
   "q": "Solve by factoring: 2x³ − x² − 18x + 9 = 0. Then explain why x² + 4 = 0 has no real solution.",
   "steps": [
    "① grouping: x²(2x − 1) − 9(2x − 1) = (2x − 1)(x² − 9)",
    "② (2x − 1)(x + 3)(x − 3) = 0",
    "③ 영곱 성질: x = 1/2, −3, 3",
    "④ x² + 4 ≥ 4 > 0이므로 실수 x에서 0이 될 수 없음 (x² + 4는 실수 범위 prime)"
   ],
   "ans": "x ∈ {−3, 1/2, 3}; x² + 4 = 0은 실수해 없음",
   "py": "from fractions import Fraction as F\nsols = [F(-3), F(1, 2), F(3)]\nfor x in sols:\n    assert 2*x**3 - x**2 - 18*x + 9 == 0\nassert all(x * x + 4 > 0 for x in range(-1000, 1001))\nprint(sols)"
  }
 ],
 "traps": [
  {
   "wrong": "x² + 16 = (x + 4)(x − 4)",
   "why": "(x + 4)(x − 4)를 전개하면 x² − 16이다. 제곱의 합은 실수 범위에서 인수분해되지 않는다.",
   "fix": "x² + 16은 실수 계수로 prime(복소수에서는 (x + 4i)(x − 4i))",
   "py": "x = 3\nassert (x + 4) * (x - 4) == x**2 - 16 != x**2 + 16\nprint(x**2 + 16, (x + 4) * (x - 4))"
  },
  {
   "wrong": "x³ − 8 = (x − 2)(x² − 2x + 4)",
   "why": "세제곱의 차에서 둘째 인수의 가운데 부호는 원래 부호와 반대(SOAP의 O)여야 한다. 전개하면 x³ − 4x² + 8x − 8이 되어 원래 식과 다르다.",
   "fix": "x³ − 8 = (x − 2)(x² + 2x + 4)",
   "py": "for x in range(-5, 6):\n    assert x**3 - 8 == (x - 2) * (x**2 + 2*x + 4)\nprint(\"ok\")"
  },
  {
   "wrong": "Factor completely: 3x² − 12 = 3(x² − 4)",
   "why": "x² − 4는 제곱의 차라 더 분해된다. \"completely\"를 만족하지 않는다.",
   "fix": "3(x + 2)(x − 2)"
  },
  {
   "wrong": "x³ + 2x² − 9x − 18 = x²(x + 2) − 9(x − 2)  → 공통 인수가 없으니 prime",
   "why": "−9x − 18에서 −9를 묶으면 −9(x + 2)이다. 부호를 잘못 처리해 공통 이항식 인수를 놓쳤다.",
   "fix": "x²(x + 2) − 9(x + 2) = (x + 2)(x − 3)(x + 3)",
   "py": "for x in range(-5, 6):\n    assert x**3 + 2*x**2 - 9*x - 18 == (x + 2) * (x - 3) * (x + 3)\nprint(\"ok\")"
  },
  {
   "wrong": "x² − x − 12 = 8 → (x − 4)(x + 3) = 8 → x = 4 또는 x = −3",
   "why": "영곱 성질은 곱이 0일 때만 성립한다. 곱이 8이면 인수가 각각 무엇인지 알 수 없다.",
   "fix": "x² − x − 20 = 0 → (x − 5)(x + 4) = 0 → x = 5 또는 x = −4",
   "py": "for x in (5, -4):\n    assert x**2 - x - 12 == 8\nassert 4**2 - 4 - 12 != 8\nprint(\"x = 5, -4\")"
  }
 ],
 "essay": {
  "q": "인수분해의 판단 순서를 원리와 함께 설명하고, \"완전히 인수분해\"와 \"prime\"의 의미를 예로 들어 서술하라. 인수분해가 방정식 풀이로 이어지는 근거도 밝혀라.",
  "intro": "인수분해는 추측이 아니라 GCF → 항 수에 따른 도구 선택 → 재검사라는 판단 순서로 하는 체계적 작업이다.",
  "body": [
   "첫 수는 GCF 묶기이며, 이는 분배법칙의 역이고 남은 식을 단순하게 만들어 다음 패턴이 보이게 한다.",
   "2항은 제곱의 차·세제곱 합차(SOAP), 3항은 완전제곱·곱합·ac 방법, 4항은 grouping을 쓰며, ac 방법은 (px + q)(rx + s) 전개에서 가운데 계수 조각의 곱이 ac라는 원리로 통한다.",
   "factor completely는 x⁴ − 16 = (x² + 4)(x + 2)(x − 2)처럼 모든 인수를 다시 검사하라는 뜻이고, x² + 4 같은 제곱의 합은 실수 범위에서 prime이다.",
   "영곱 성질(zero product property)에 따라 한 변이 0인 방정식에서 인수분해하면 고차 방정식이 일차 방정식들로 바뀐다."
  ],
  "concl": "판단 순서를 지키고 전개로 검산하면 인수분해는 빠르고 정확해지며, 이는 이후 방정식·유리식·다항함수 전체의 기반이 된다.",
  "kw": [
   "GCF",
   "grouping",
   "ac method",
   "difference of squares",
   "sum of cubes",
   "factor completely",
   "prime",
   "zero product property"
  ]
 },
 "rel": [
  "fn-polynomial-ops",
  "fn-rational-expressions",
  "pe-solving-quadratics"
 ],
 "runs": [
  "6x²+7x−3 쌍: [(-2, 9)]\n2x²+3x+4 쌍: [] → prime, 판별식 -23\n전개 검산 통과",
  "x⁴−16 완전 분해 검산 OK\n2x³−8x 완전 분해 검산 OK\nx⁶−1 완전 분해 검산 OK"
 ]
},
{
 "id": "fn-rational-expressions",
 "s": "fn",
 "area": "기초 대수",
 "title": "유리식: 약분·사칙연산·번분수",
 "kw": [
  "rational expression",
  "domain restriction",
  "simplify",
  "LCD",
  "reciprocal",
  "complex fraction",
  "excluded value"
 ],
 "cues": [
  [
   "유리식을 다루기 전에 가장 먼저 해야 할 일은? 왜?",
   "분모를 인수분해하고 분모를 0으로 만드는 값(excluded values)을 적는 것이다. 0으로 나누기는 정의되지 않으므로 그 값들은 처음부터 정의역에서 빠진다. 약분하면 그 인수가 식에서 사라져 제외값이 보이지 않게 되므로 미리 적어 둬야 한다."
  ],
  [
   "(x + 3)/3을 x로 약분하면 안 되는 이유는? 약분이 허용되는 조건은?",
   "약분은 분자·분모 전체에 곱해진 공통 인수(factor)를 나누는 것이다. x + 3의 3은 덧셈의 항(term)이지 인수가 아니라서 나눌 수 없다. 분자·분모를 먼저 인수분해해서 곱의 꼴로 만든 뒤 같은 인수만 지운다."
  ],
  [
   "유리식 나눗셈에서 제외값은 곱셈보다 왜 더 많을 수 있나?",
   "A/B ÷ C/D = A/B · D/C이므로 B와 D뿐 아니라 C(나누는 식의 분자)도 0이면 안 된다. 나누는 식 자체가 0이면 0으로 나누는 셈이기 때문이다. 그래서 원래 두 분모와 나누는 식의 분자에서 모두 제외값을 모은다."
  ],
  [
   "유리식 덧셈·뺄셈에서 LCD를 구하는 절차는?",
   "각 분모를 인수분해한 뒤, 나오는 모든 서로 다른 인수를 각각 가장 큰 지수로 한 번씩 곱한다. 각 분수에 부족한 인수를 분자·분모에 곱해 분모를 LCD로 맞추고 분자끼리 더한다. 마지막에 분자를 인수분해해서 약분이 되는지 확인한다."
  ],
  [
   "번분수(complex fraction)를 단순화하는 두 방법과 각각 유리한 상황은?",
   "① 분자·분모를 각각 하나의 분수로 만든 뒤 나눗셈(역수 곱)으로 처리한다. ② 안쪽 모든 분모의 LCD를 큰 분수의 분자·분모에 한꺼번에 곱한다. 안쪽 분모가 여러 개면 ② LCD 방법이 빠르고 실수가 적으며, 구조가 단순하면 ①이 직관적이다."
  ],
  [
   "단순화한 결과 (x − 3)/(x − 2)는 원래 식 (x² − 9)/(x² + x − 6)과 완전히 같은 식인가?",
   "x = −3을 제외하면 같다. 원래 식은 x = −3, 2에서 정의되지 않지만 약분한 식은 x = −3에서 값이 있다. 그래서 정확한 답은 \"(x − 3)/(x − 2), x ≠ −3, 2\"처럼 제외값을 함께 적는다. 이 차이가 유리함수 그래프의 구멍(hole)이 된다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 유리식(rational expression)은 다항식/다항식(분모 ≠ 0)이다. 분수 계산 규칙이 그대로 적용된다.\n- 모든 작업의 첫 단계는 **인수분해**와 **제외값(excluded values) 적기**.\n- 약분은 인수(factor)만, 항(term)은 절대 안 된다.\n- 덧셈·뺄셈은 LCD, 곱셈은 그냥 곱하고 약분, 나눗셈은 역수(reciprocal)를 곱한다.\n## 2. 제외값과 약분의 원리\n~~~text\n(x² − 9)/(x² + x − 6)\n= (x − 3)(x + 3) / ((x + 3)(x − 2))    ← 인수분해\n제외값: x ≠ −3, x ≠ 2                    ← 약분 전에 기록\n= (x − 3)/(x − 2),  x ≠ −3, 2           ← 공통 인수 (x + 3) 약분\n~~~\n- 약분이 정당한 이유: (x + 3)/(x + 3) = 1(단 x ≠ −3)이므로 1을 곱한 것을 지우는 것이다. 그래서 x = −3에서는 원래 식이 정의되지 않는다는 사실이 사라지지 않는다.\n- 부호 뒤집기 인수: (x − 2)/(2 − x) = −1(x ≠ 2). 2 − x = −(x − 2)이기 때문이다. 이 꼴을 못 보면 약분 기회를 놓친다.\n~~~python\nfrom fractions import Fraction as F\ndef orig(x): return F(x*x - 9, x*x + x - 6)\ndef simp(x): return F(x - 3, x - 2)\nfor x in (-5, 0, 1, 4, 10):\n    assert orig(x) == simp(x)\nprint('x = 0, 1, 4 ... 에서 같은 값:', orig(4), simp(4))\nfor x in (-3, 2):\n    try:\n        orig(x); print(x, '정의됨?')\n    except ZeroDivisionError:\n        print(f'x = {x}: 원래 식은 0으로 나누기 → 제외값')\nprint('약분식은 x = -3에서', simp(-3), '→ 그래도 원래 식의 정의역에서는 제외')\n~~~\n## 3. 사칙연산 정리\n| 연산 | 규칙 | 제외값 모으는 곳 | 마무리 |\n|---|---|---|---|\n| 곱셈 | (A/B)(C/D) = AC/BD | B, D | 인수분해 후 약분 |\n| 나눗셈 | (A/B) ÷ (C/D) = (A/B)(D/C) | B, D, 그리고 C | 역수 곱 후 약분 |\n| 덧셈 | A/B + C/B = (A + C)/B | 분모 | 분자 인수분해, 약분 확인 |\n| 뺄셈 | A/B − C/B = (A − C)/B | 분모 | 분자 전체에 괄호 |\n| 분모가 다를 때 | LCD로 통분 | 모든 분모 | 위와 같음 |\n\n### LCD 통분 절차\n~~~text\nx/(x² − 4) − 1/(x − 2)\n① 분모 인수분해: (x − 2)(x + 2),  (x − 2)\n② LCD = (x − 2)(x + 2);  제외값 x ≠ ±2\n③ 둘째 분수에 (x + 2)/(x + 2) 곱하기\n④ [x − (x + 2)] / ((x − 2)(x + 2))      ← 빼는 분자는 괄호째\n⑤ = −2 / ((x − 2)(x + 2))\n~~~\n- 뺄셈에서 빼는 분자 전체를 괄호로 감싸지 않으면 −(x + 2)가 −x + 2로 잘못 바뀐다. 다항식 뺄셈의 부호 실수와 같은 메커니즘이다.\n## 4. 번분수 (complex fraction)\n~~~text\n(1/x − 1/2) / (x − 2)\nLCD 방법: 안쪽 분모 x, 2 → LCD 2x를 위아래에 곱함\n분자: 2x(1/x − 1/2) = 2 − x\n분모: 2x(x − 2)\n(2 − x) / (2x(x − 2)) = −(x − 2)/(2x(x − 2)) = −1/(2x)\n제외값: x ≠ 0 (안쪽 분모), x ≠ 2 (큰 분모)\n~~~\n~~~python\nfrom fractions import Fraction as F\ndef cf(x): return (F(1, x) - F(1, 2)) / (x - 2)\nfor x in (-4, 1, 3, 7):\n    assert cf(x) == F(-1, 2 * x)\n    print(f'x = {x:>2}: 원식 {cf(x)}  단순화 {F(-1, 2*x)}')\n# 나눗셈 예: (x²−1)/(x+3) ÷ (x−1)/(x²+3x) = x(x+1)\ndef div(x): return F(x*x - 1, x + 3) / F(x - 1, x*x + 3*x)\nassert all(div(x) == x * (x + 1) for x in (-2, 2, 5))\nprint('나눗셈 예 검산 OK')\n~~~\n## 5. 초음파·의료 맥락\n- 서로 다른 속도로 같은 거리를 가는 시간의 합은 유리식 덧셈이다. 가상의 예: 30 km를 r km/h로 가고 r + 20 km/h로 돌아오면 총 시간 30/r + 30/(r + 20) = 60(r + 10)/(r(r + 20)). 하나의 분수로 합치면 r 값을 바꿔 가며 계산하기 쉽다.\n- 같은 구조가 \"두 층을 지나는 음파의 총 이동 시간 = d₁/c₁ + d₂/c₂\"에도 나온다. 조직별 실제 음속 값은 전공 물리에서 다루므로 여기서는 구조만 기억하자.\n- 비율 꼴의 식(예: 평균 비용, 농도)을 단순화할 때도 제외값은 \"말이 안 되는 입력\"을 알려 준다(속도 0, 인원 0 등).\n## 5-1. 답의 형태: 미국 교재 관행\n| 상황 | 관행 | 예 |\n|---|---|---|\n| 최종 답의 분모 | 인수분해된 채로 두는 경우가 많음 | −2/((x − 2)(x + 2)) |\n| 분자 | 약분 가능성을 보려고 인수분해 | 60(r + 10)/(r(r + 20)) |\n| 제한 조건 | \"State restrictions\" 지시가 있으면 반드시 | x ≠ −3, 2 |\n| 음수 부호 | 분수 앞이나 분자로 | −1/(2x) |\n\n- MyLab 같은 온라인 채점은 동치인 여러 형태를 대부분 인정하지만, 약분이 덜 된 답은 오답으로 처리될 수 있다. 분자를 인수분해해 분모와 공통 인수가 남았는지 확인하는 마지막 한 단계를 습관으로 만들자.\n## 6. 흔한 실수와 함정\n- **항을 약분**: (x + 3)/3 = x + 1, (x² + 4)/(x + 2) = x + 2(틀림). 분자 x² + 4는 x + 2를 인수로 갖지 않는다.\n- **분자·분모끼리 더하기**: 1/x + 1/y = 2/(x + y)(틀림) → (x + y)/(xy).\n- **제외값 누락**: 단순화 후의 식만 보고 제외값을 적어 x = −3 같은 구멍을 놓친다.\n- **나눗셈 제외값 누락**: 나누는 식의 분자가 0이 되는 값을 빼먹는다.\n- **뺄셈 괄호 누락**: 빼는 분자 전체에 부호를 분배하지 않는다.\n- **방정식처럼 분모 없애기**: \"Simplify\" 문제에서 LCD를 양변에 곱해 분모를 없애 버린다. 식(expression)에는 양변이 없다. 분모 없애기는 방정식에서만 허용되는 조작이다(상세는 \"유리방정식과 외근\" 주제).\n> 메타인지 포인트: 약분이 \"보이는\" 순간이 가장 위험하다. 지우려는 것이 곱해진 인수인지, 더해진 항인지 스스로 말해 보고, 약분 전에 제외값을 적었는지 확인하라.",
 "sum": "유리식은 분모를 먼저 인수분해해 제외값(excluded values)을 적은 뒤, 공통 인수만 약분한다(항은 약분 불가). 곱셈은 곱하고 약분, 나눗셈은 역수 곱(나누는 식의 분자도 제외값), 덧셈·뺄셈은 LCD로 통분하고 빼는 분자에 괄호를 쓴다. 번분수는 안쪽 LCD를 위아래에 곱하는 방법이 빠르며, 단순화한 결과에도 원래 식의 제외값을 함께 적어야 같은 식이다.",
 "terms": [
  {
   "en": "rational expression",
   "ko": "유리식",
   "d": "다항식/다항식. 발음 RASH-uh-nul"
  },
  {
   "en": "excluded value",
   "ko": "제외값",
   "d": "분모를 0으로 만드는 값. \"State any restrictions on the variable\""
  },
  {
   "en": "domain restriction",
   "ko": "정의역 제한",
   "d": "제외값을 정의역에서 뺀 것. 답에 \"x ≠ 2\"로 표시"
  },
  {
   "en": "simplify (reduce) to lowest terms",
   "ko": "기약분수로 약분",
   "d": "공통 인수를 모두 약분한 상태"
  },
  {
   "en": "common factor",
   "ko": "공통 인수",
   "d": "분자·분모 모두에 곱해진 인수. 이것만 약분 가능"
  },
  {
   "en": "least common denominator (LCD)",
   "ko": "최소공분모",
   "d": "모든 분모로 나누어지는 가장 간단한 식"
  },
  {
   "en": "reciprocal",
   "ko": "역수",
   "d": "a/b의 역수는 b/a. 나눗셈은 역수를 곱하는 것. 발음 rih-SIP-ruh-kul"
  },
  {
   "en": "complex fraction",
   "ko": "번분수",
   "d": "분자나 분모 안에 또 분수가 있는 분수. \"compound fraction\"이라고도 함"
  },
  {
   "en": "numerator / denominator",
   "ko": "분자 / 분모",
   "d": "발음 NOO-muh-ray-ter / dih-NOM-uh-nay-ter"
  },
  {
   "en": "opposite factors",
   "ko": "부호가 반대인 인수",
   "d": "(a − b)와 (b − a). 몫은 −1"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Simplify and state the restrictions: (x² − 9)/(x² + x − 6)",
   "steps": [
    "① 인수분해: (x − 3)(x + 3) / ((x + 3)(x − 2))",
    "② 제외값: x ≠ −3, 2",
    "③ (x + 3) 약분",
    "④ (x − 3)/(x − 2), x ≠ −3, 2"
   ],
   "ans": "(x − 3)/(x − 2),  x ≠ −3, 2",
   "py": "from fractions import Fraction as F\nfor x in range(-10, 11):\n    if x in (-3, 2):\n        continue\n    assert F(x*x - 9, x*x + x - 6) == F(x - 3, x - 2)\nassert (-3)**2 + (-3) - 6 == 0 and 2**2 + 2 - 6 == 0\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Add and simplify: 2/(x − 1) + 3/(x + 2)",
   "steps": [
    "① LCD = (x − 1)(x + 2), 제외값 x ≠ 1, −2",
    "② 2(x + 2) + 3(x − 1)",
    "③ = 2x + 4 + 3x − 3 = 5x + 1",
    "④ (5x + 1)/((x − 1)(x + 2))"
   ],
   "ans": "(5x + 1)/((x − 1)(x + 2))",
   "py": "from fractions import Fraction as F\nfor x in range(-10, 11):\n    if x in (1, -2):\n        continue\n    assert F(2, x - 1) + F(3, x + 2) == F(5*x + 1, (x - 1) * (x + 2))\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Subtract and simplify: x/(x² − 4) − 1/(x − 2)",
   "steps": [
    "① x² − 4 = (x − 2)(x + 2), LCD = (x − 2)(x + 2)",
    "② [x − (x + 2)] / ((x − 2)(x + 2))",
    "③ 분자 = x − x − 2 = −2",
    "④ −2/((x − 2)(x + 2)), x ≠ ±2"
   ],
   "ans": "−2/((x − 2)(x + 2))",
   "py": "from fractions import Fraction as F\nfor x in range(-10, 11):\n    if x in (2, -2):\n        continue\n    assert F(x, x*x - 4) - F(1, x - 2) == F(-2, (x - 2) * (x + 2))\nprint(\"ok\")"
  },
  {
   "lvl": 2,
   "q": "Divide and simplify, stating all restrictions: (x² − 1)/(x + 3) ÷ (x − 1)/(x² + 3x)",
   "steps": [
    "① 역수 곱: (x² − 1)/(x + 3) · (x² + 3x)/(x − 1)",
    "② 인수분해: (x − 1)(x + 1) · x(x + 3) / ((x + 3)(x − 1))",
    "③ 제외값: x + 3 ≠ 0, x² + 3x ≠ 0, 나누는 식의 분자 x − 1 ≠ 0 → x ≠ −3, 0, 1",
    "④ 약분: x(x + 1)"
   ],
   "ans": "x(x + 1),  x ≠ −3, 0, 1",
   "py": "from fractions import Fraction as F\nfor x in range(-10, 11):\n    if x in (-3, 0, 1):\n        continue\n    assert F(x*x - 1, x + 3) / F(x - 1, x*x + 3*x) == x * (x + 1)\nprint(\"ok\")"
  },
  {
   "lvl": 3,
   "q": "A courier drives 30 km to a clinic at r km/h and returns at (r + 20) km/h (가상의 예). Write the total travel time as a single simplified rational expression, then evaluate it for r = 60. Also simplify the complex fraction (1/x − 1/2)/(x − 2).",
   "steps": [
    "① 시간 = 거리/속도: 30/r + 30/(r + 20)",
    "② LCD r(r + 20): [30(r + 20) + 30r]/(r(r + 20))",
    "③ = (60r + 600)/(r(r + 20)) = 60(r + 10)/(r(r + 20))",
    "④ r = 60: 60·70/(60·80) = 0.875 h (52.5분)",
    "⑤ 번분수: 위아래 × 2x → (2 − x)/(2x(x − 2)) = −1/(2x), x ≠ 0, 2"
   ],
   "ans": "60(r + 10)/(r(r + 20)), r = 60이면 0.875 h;  −1/(2x)",
   "py": "from fractions import Fraction as F\nfor r in range(1, 50):\n    assert F(30, r) + F(30, r + 20) == F(60 * (r + 10), r * (r + 20))\nt = F(60 * 70, 60 * 80)\nassert t == F(7, 8) and float(t) * 60 == 52.5\nfor x in (-3, 1, 5):\n    assert (F(1, x) - F(1, 2)) / (x - 2) == F(-1, 2 * x)\nprint(float(t), \"h\")"
  }
 ],
 "traps": [
  {
   "wrong": "(x² + 4)/(x + 2) = x + 2  (x²를 x로, 4를 2로 나눔)",
   "why": "약분은 공통 인수만 가능하다. x² + 4는 (x + 2)를 인수로 갖지 않으며, 항끼리 따로 나누는 것은 약분이 아니다.",
   "fix": "x² + 4는 실수 범위에서 인수분해되지 않으므로 더 약분할 수 없다: (x² + 4)/(x + 2)",
   "py": "from fractions import Fraction as F\nx = 3\nassert F(x*x + 4, x + 2) != x + 2\nprint(F(x*x + 4, x + 2), \"vs\", x + 2)"
  },
  {
   "wrong": "1/x + 1/y = 2/(x + y)",
   "why": "분수의 덧셈은 분모를 통분한 뒤 분자만 더한다. 분자끼리·분모끼리 더하는 것은 덧셈 규칙이 아니다.",
   "fix": "1/x + 1/y = (y + x)/(xy)",
   "py": "from fractions import Fraction as F\nx, y = 2, 3\nassert F(1, x) + F(1, y) == F(x + y, x * y) != F(2, x + y)\nprint(F(1, x) + F(1, y))"
  },
  {
   "wrong": "(x² − 4)/(x − 2) = x + 2  (끝)",
   "why": "약분으로 (x − 2)가 사라지면서 x = 2에서 원래 식이 정의되지 않는다는 정보도 사라졌다. 같은 식이라고 하려면 제외값을 남겨야 한다.",
   "fix": "x + 2, x ≠ 2  (그래프에서는 x = 2에 구멍)"
  },
  {
   "wrong": "3/(x − 1) − (x + 2)/(x − 1) = (3 − x + 2)/(x − 1) = (5 − x)/(x − 1)",
   "why": "빼는 분자 (x + 2) 전체에 −를 분배하지 않고 첫 항에만 적용했다.",
   "fix": "(3 − (x + 2))/(x − 1) = (1 − x)/(x − 1) = −1,  x ≠ 1",
   "py": "from fractions import Fraction as F\nfor x in (-3, 0, 2, 5):\n    assert F(3, x - 1) - F(x + 2, x - 1) == -1\nprint(\"always -1 (x != 1)\")"
  },
  {
   "wrong": "(x + 1)/x ÷ (x − 3)/(x + 2) 의 제외값: x ≠ 0, −2",
   "why": "나눗셈은 나누는 식의 역수를 곱하므로, 나누는 식의 분자 x − 3도 0이면 안 된다(0으로 나누기).",
   "fix": "제외값 x ≠ 0, −2, 3; 결과 (x + 1)(x + 2)/(x(x − 3))"
  }
 ],
 "essay": {
  "q": "유리식 약분·사칙연산·번분수 단순화의 원리를 제외값(excluded value)의 관점에서 설명하고, 대표적 오류 세 가지와 그 방지 절차를 서술하라.",
  "intro": "유리식 계산은 분수 규칙의 확장이지만, 분모가 변수에 따라 0이 될 수 있으므로 제외값을 끝까지 추적하는 것이 핵심이다.",
  "body": [
   "첫 단계는 분모 인수분해와 제외값 기록이며, 약분은 (x + 3)/(x + 3) = 1을 지우는 것이므로 공통 인수(factor)에만 허용되고 항(term)에는 허용되지 않는다.",
   "곱셈은 곱한 뒤 약분, 나눗셈은 역수 곱이며 나누는 식의 분자도 제외값에 추가하고, 덧셈·뺄셈은 LCD로 통분한 뒤 빼는 분자 전체에 괄호를 쓴다.",
   "번분수는 안쪽 분모들의 LCD를 위아래에 곱해 한 번에 정리하며, 안쪽 분모와 큰 분모 모두에서 제외값을 모은다.",
   "대표적 오류는 항의 약분, 분자·분모끼리 더하기, 단순화 뒤 제외값 누락이며, 약분 전 제외값 기록과 값 대입 검산으로 막는다."
  ],
  "concl": "단순화한 결과와 원래 식은 제외값을 함께 적어야 같은 식이 되며, 이 차이가 유리함수 그래프의 구멍과 유리방정식의 외근으로 이어진다.",
  "kw": [
   "rational expression",
   "excluded value",
   "common factor",
   "LCD",
   "reciprocal",
   "complex fraction",
   "hole",
   "약분"
  ]
 },
 "rel": [
  "fn-factoring",
  "pe-rational-equations",
  "pe-rational-functions"
 ],
 "runs": [
  "x = 0, 1, 4 ... 에서 같은 값: 1/2 1/2\nx = -3: 원래 식은 0으로 나누기 → 제외값\nx = 2: 원래 식은 0으로 나누기 → 제외값\n약분식은 x = -3에서 6/5 → 그래도 원래 식의 정의역에서는 제외",
  "x = -4: 원식 1/8  단순화 1/8\nx =  1: 원식 -1/2  단순화 -1/2\nx =  3: 원식 -1/6  단순화 -1/6\nx =  7: 원식 -1/14  단순화 -1/14\n나눗셈 예 검산 OK"
 ]
}
);
