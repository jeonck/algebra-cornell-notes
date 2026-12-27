/* 대수 코넬 노트 데이터 (fn5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-operations-composition",
 "s": "fn",
 "area": "함수 개념",
 "title": "함수의 연산과 합성",
 "kw": [
  "sum and difference of functions",
  "product",
  "quotient",
  "composite function",
  "f∘g",
  "domain of a composition",
  "decomposition"
 ],
 "cues": [
  [
   "(f/g)(x)의 정의역은 왜 \"f와 g의 정의역의 교집합\"에서 g(x) = 0인 점을 더 빼야 하나?",
   "(f/g)(x) = f(x)/g(x)는 x에서 f(x)와 g(x)가 둘 다 정의되어야 계산할 수 있으므로 우선 교집합(intersection)이다. 그 위에 나눗셈이므로 분모 g(x) = 0인 x는 값이 없다. 그래서 domain = {x ∈ D_f ∩ D_g : g(x) ≠ 0}."
  ],
  [
   "합성함수 (f∘g)(x)의 정의역이 \"x ∈ D_g 이고 g(x) ∈ D_f\"인 이유와, 정리된 식만 보고 정의역을 정하면 안 되는 이유는?",
   "f(g(x))는 먼저 g에 x를 넣고(그러려면 x ∈ D_g), 그 출력을 f에 넣는다(그러려면 g(x) ∈ D_f). 식을 약분·정리하면 g 단계에서 생긴 제한이 사라져 보일 수 있다. 예: f(x) = 1/x, g(x) = 1/(x − 2)이면 f(g(x))가 x − 2로 정리되지만 x = 2는 g에서 이미 정의되지 않으므로 제외해야 한다."
  ],
  [
   "\"Find (f∘g)(3)\" 같은 값 문제의 첫 수는?",
   "공식 전체를 합성하지 말고 안쪽부터 숫자로 계산한다: 먼저 g(3)을 구해 수 하나로 만든 뒤 그 수를 f에 넣는다. 식 합성은 실수 위험이 크고, 숫자 계산은 검산이 쉽다. 표나 그래프로 주어져도 같은 순서(안쪽 → 바깥)."
  ],
  [
   "h(x) = (2x − 5)⁷을 h = f∘g로 분해(decompose)할 때 무엇을 안쪽 g로 고르나?",
   "x에 대해 \"먼저 하는 계산\"을 g, \"마지막에 하는 계산\"을 f로 잡는다. 여기서는 2x − 5를 먼저 계산하고 7제곱을 마지막에 하므로 g(x) = 2x − 5, f(x) = x⁷. 분해는 유일하지 않지만 괄호 안·근호 안·분모 전체가 보통 안쪽 후보다."
  ],
  [
   "f∘g와 g∘f는 일반적으로 같은가? 같아지는 대표적인 경우는?",
   "일반적으로 다르다(합성은 교환법칙 commutative가 성립하지 않음). 예: f(x) = x + 2, g(x) = 3x이면 f(g(x)) = 3x + 2, g(f(x)) = 3x + 6. 같아지는 대표 경우는 서로 역함수인 쌍(둘 다 x가 됨)과 항등함수 I(x) = x와의 합성이다."
  ],
  [
   "\"f composed with g\", \"f of g of x\"는 무엇을 뜻하고 기호로 어떻게 쓰나?",
   "둘 다 (f∘g)(x) = f(g(x))를 읽는 말이다. 기호 ∘(small circle)는 곱셈 점(·)이 아니다. 강의에서 \"plug g into f\"라고 하면 g의 출력을 f의 입력으로 넣으라는 뜻이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 두 함수 f, g로 새 함수를 만드는 방법은 두 종류다: **산술 연산**(f + g, f − g, fg, f/g)과 **합성(composition)** f∘g.\n- 산술 연산은 같은 x에서 두 출력을 더하거나 곱한다. 합성은 **g의 출력을 f의 입력으로** 넣는다. 전혀 다른 연산이다: (f∘g)(x) ≠ f(x)·g(x).\n- 시험에서 점수가 갈리는 곳은 계산보다 **정의역(domain)**이다. 미국 교재 문제는 거의 항상 \"Find ... and state its domain\"처럼 정의역을 함께 묻고, 답을 **interval notation**으로 요구한다.\n\n## 2. 원리: 새 함수의 정의역\n| 연산 | 정의 | 정의역 |\n|---|---|---|\n| (f + g)(x) | f(x) + g(x) | D_f ∩ D_g |\n| (f − g)(x) | f(x) − g(x) | D_f ∩ D_g |\n| (fg)(x) | f(x)·g(x) | D_f ∩ D_g |\n| (f/g)(x) | f(x)/g(x) | D_f ∩ D_g 에서 g(x) = 0인 x 제외 |\n| (f∘g)(x) | f(g(x)) | x ∈ D_g 이고 g(x) ∈ D_f |\n- 산술 연산의 교집합(intersection)은 직관 그대로다. 두 출력이 모두 있어야 더하거나 곱할 수 있다.\n- 합성은 **두 관문**을 지나야 한다. ① x가 g에 들어갈 수 있는가(x ∈ D_g) ② g가 내놓은 값이 f에 들어갈 수 있는가(g(x) ∈ D_f).\n- 예: f(x) = √x, g(x) = x − 3\n  - (f∘g)(x) = √(x − 3): 관문 ②에서 x − 3 ≥ 0 → 정의역 [3, ∞)\n  - (g∘f)(x) = √x − 3: 관문 ①에서 x ≥ 0 → 정의역 [0, ∞)\n  - 같은 두 함수인데 순서만 바꾸어도 식과 정의역이 모두 달라진다.\n\n## 3. 합성 풀이 절차\n~~~text\n문제: f(x) = 1/(x − 3), g(x) = 2/x 일 때 (f∘g)(x)와 정의역\n① 관문 ① : g의 정의역 → x ≠ 0\n② 관문 ② : g(x)가 f에 들어가려면 g(x) ≠ 3 → 2/x ≠ 3 → x ≠ 2/3\n③ 대입    : f(g(x)) = 1/(2/x − 3)\n④ 정리    : 분자·분모에 x를 곱함 → x/(2 − 3x)\n⑤ 정의역  : 정리된 식은 x = 0에서도 값이 있어 보이지만 ①의 제한은 유지\n           → (−∞, 0) ∪ (0, 2/3) ∪ (2/3, ∞)\n~~~\n- 핵심: 제한은 **정리하기 전에** 적는다. 정리(약분·번분수 정리)는 제한을 지울 수 있지만 원래 함수의 성질은 바뀌지 않는다.\n- 값만 묻는 문제(Find (f∘g)(4))는 식 합성을 건너뛰고 g(4)를 먼저 숫자로 계산한다. 표나 그래프로 주어진 함수도 같은 순서다.\n\n## 4. 분해(decomposition)\n- h(x) = (3x + 1)⁵ → 안쪽 g(x) = 3x + 1, 바깥 f(x) = x⁵.\n- h(x) = √(x² + 5) → g(x) = x² + 5, f(x) = √x.\n- h(x) = 4/(x − 1)² → g(x) = x − 1, f(x) = 4/x² (또는 g(x) = (x − 1)², f(x) = 4/x — 분해는 유일하지 않다).\n- 판단 기준: x로 계산을 시작할 때 **처음 하는 일**이 g, **마지막에 하는 일**이 f. 이 감각은 나중에 미적분의 연쇄법칙(chain rule)에서 그대로 다시 쓰인다.\n\n## 5. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef f(x): return F(1) / (x - 3)\ndef g(x): return F(2) / x\ndef simplified(x): return F(x) / (2 - 3 * x)\n\nfor x in [F(-2), F(1), F(5, 2), F(7)]:\n    assert f(g(x)) == simplified(x)\nprint('x = -2, 1, 5/2, 7 에서 f(g(x)) = x/(2 - 3x) 일치')\n\nfor bad in [0, F(2, 3)]:\n    try:\n        f(g(bad))\n        print(bad, '정의됨?')\n    except ZeroDivisionError:\n        print('x =', bad, '→ 정의되지 않음 (정의역에서 제외)')\nprint('정리된 식의 x = 0 값:', simplified(0), '← 원래 합성에는 없는 값')\n~~~\n~~~python\n# 순서가 바뀌면 결과가 바뀐다\nf = lambda x: x + 2\ng = lambda x: 3 * x\nrows = [(x, f(g(x)), g(f(x))) for x in range(0, 4)]\nfor x, fg, gf in rows:\n    print(f'x={x}: f(g(x))={fg}, g(f(x))={gf}')\nassert all(fg == 3 * x + 2 and gf == 3 * x + 6 for x, fg, gf in rows)\n~~~\n\n## 6. 흔한 실수와 함정\n- **합성을 곱셈으로 착각**: (f∘g)(x)를 f(x)·g(x)로 계산. 기호 ∘는 곱셈 점이 아니다.\n- **순서 뒤집기**: (f∘g)(x) = f(g(x))는 **오른쪽 함수가 먼저**다. 읽는 순서(왼→오)와 계산 순서(오→왼)가 반대라서 헷갈린다.\n- **정리된 식으로 정의역 판단**: 위 예처럼 약분 뒤에 x = 0이 살아나 보인다. 관문 ①의 제한을 먼저 적는 습관으로 막는다.\n- **(f/g)에서 분모의 0 누락**: f(x) = √x, g(x) = x − 1이면 교집합은 [0, ∞)지만 x = 1을 빼야 해서 [0, 1) ∪ (1, ∞).\n- **(f∘g)(x)에서 x 대신 g를 \"덧붙이기\"**: f(x) = x² + 1에 g(x) = x − 4를 넣을 때 x² − 4 + 1로 쓰는 실수. 정답은 (x − 4)² + 1. 대입할 때는 **괄호째** 넣는다.\n\n## 7. 초음파 맥락: 단위 변환은 합성이다\n연부조직 평균 음속 1540 m/s = 1.54 mm/μs이고, 에코는 왕복(round trip)하므로 반사체 깊이는 이동 거리의 절반이다.\n| 단계 | 함수 | 입력 → 출력 |\n|---|---|---|\n| 시간 → 깊이(mm) | g(t) = 0.77t | 왕복 시간 μs → mm |\n| mm → cm | f(d) = d/10 | mm → cm |\n| 합성 | (f∘g)(t) = 0.077t | 왕복 시간 μs → cm |\n~~~python\ng = lambda t: 1.54 * t / 2     # 왕복 시간(μs) → 깊이(mm)\nf = lambda d: d / 10           # mm → cm\nfor t in [13, 65, 130]:\n    print(f't = {t:>3} μs → 깊이 {f(g(t)):.3f} cm')\nimport math\nassert math.isclose(f(g(13)), 1.001)   # 13 μs ≈ 1 cm (\"13 microsecond rule\")\n~~~\n- 합성의 순서가 곧 단위의 흐름이다. 단위가 맞물리지 않는 순서(cm를 받아야 하는 함수에 μs를 넣기)는 합성 정의역 위반과 같은 구조의 실수다.\n- 13 μs 규칙을 역함수로 보는 관점은 \"일대일 함수와 역함수\" 주제에서 다룬다.\n\n> 메타인지 포인트: \"합성 계산이 된다\"와 \"정의역까지 맞힌다\"는 다른 능력이다. 답을 낸 뒤 ① g에서 걸리는 값 ② g(x)가 f에서 걸리는 값을 따로 적어 보았는지, 그리고 정리된 식이 아니라 원래 두 함수로 판단했는지 스스로 확인하라.\n> 자가 점검: 임의의 f, g 두 개로 f∘g와 g∘f를 만들어 정의역이 같은지 다른지 미리 예측하고, 파이썬으로 경계값을 넣어 확인해 보라.",
 "sum": "함수의 산술 연산(f ± g, fg, f/g)은 같은 x에서 출력끼리 계산하므로 정의역이 교집합이고, f/g는 g(x) = 0을 더 뺀다. 합성 (f∘g)(x) = f(g(x))는 g의 출력을 f에 넣는 연산이라 \"x ∈ D_g, g(x) ∈ D_f\" 두 관문을 정리 전에 확인해야 하며, 일반적으로 f∘g ≠ g∘f이다.",
 "terms": [
  {
   "en": "composite function",
   "ko": "합성함수",
   "d": "(f∘g)(x) = f(g(x)). 강의에서 \"the composition of f and g\"라고도 함"
  },
  {
   "en": "f of g of x",
   "ko": "f(g(x))의 읽는 법",
   "d": "(f∘g)(x)를 소리 내 읽는 표현. \"f composed with g\"도 같은 뜻"
  },
  {
   "en": "inner function / outer function",
   "ko": "안쪽 함수 / 바깥 함수",
   "d": "f(g(x))에서 g가 inner(먼저 계산), f가 outer"
  },
  {
   "en": "intersection of domains",
   "ko": "정의역의 교집합",
   "d": "f ± g, fg, f/g의 정의역. 기호 ∩"
  },
  {
   "en": "quotient of functions",
   "ko": "함수의 몫",
   "d": "(f/g)(x) = f(x)/g(x), g(x) ≠ 0"
  },
  {
   "en": "decompose",
   "ko": "분해하다",
   "d": "\"Find f and g such that h = f∘g\" 형태의 문제 지시어. 답은 유일하지 않음"
  },
  {
   "en": "plug in / substitute",
   "ko": "대입하다",
   "d": "\"plug g(x) into f\" = g(x)를 f의 x 자리에 괄호째 넣기"
  },
  {
   "en": "state the domain in interval notation",
   "ko": "정의역을 구간 표기로 쓰라",
   "d": "미국 시험의 단골 지시어. 예: (−∞, 0) ∪ (0, 2/3) ∪ (2/3, ∞)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Let f(x) = 2x − 1 and g(x) = x² + 3. Find (f∘g)(2) and (g∘f)(2).",
   "steps": [
    "① 안쪽 먼저: g(2) = 2² + 3 = 7",
    "② (f∘g)(2) = f(7) = 2·7 − 1 = 13",
    "③ f(2) = 2·2 − 1 = 3",
    "④ (g∘f)(2) = g(3) = 3² + 3 = 12",
    "⑤ 13 ≠ 12 → 합성 순서가 결과를 바꾼다"
   ],
   "ans": "(f∘g)(2) = 13, (g∘f)(2) = 12",
   "py": "f = lambda x: 2 * x - 1\ng = lambda x: x ** 2 + 3\nassert f(g(2)) == 13 and g(f(2)) == 12\nprint('(f∘g)(2) =', f(g(2)), ', (g∘f)(2) =', g(f(2)))"
  },
  {
   "lvl": 2,
   "q": "Let f(x) = x + 4 and g(x) = x² − 9. Find (f/g)(x) and state its domain in interval notation.",
   "steps": [
    "① (f/g)(x) = (x + 4)/(x² − 9)",
    "② D_f ∩ D_g = 모든 실수",
    "③ 분모 0 제외: x² − 9 = 0 → x = ±3",
    "④ 분자 x + 4와 약분되는 인수 없음 → 제외값은 −3, 3 두 개"
   ],
   "ans": "(f/g)(x) = (x + 4)/(x² − 9), domain (−∞, −3) ∪ (−3, 3) ∪ (3, ∞)",
   "py": "from fractions import Fraction as F\nf = lambda x: x + 4\ng = lambda x: x * x - 9\nexcluded = [x for x in range(-20, 21) if g(x) == 0]\nassert excluded == [-3, 3]\nfor x in [-5, 0, 2, 10]:\n    print(x, F(f(x), g(x)))\nprint('제외값:', excluded)"
  },
  {
   "lvl": 2,
   "q": "Let f(x) = √x and g(x) = 4 − x. Find (f∘g)(x) and (g∘f)(x), and give the domain of each.",
   "steps": [
    "① (f∘g)(x) = f(4 − x) = √(4 − x)",
    "② 관문 ②: 4 − x ≥ 0 → x ≤ 4 → (−∞, 4]",
    "③ (g∘f)(x) = g(√x) = 4 − √x",
    "④ 관문 ①: √x가 정의되려면 x ≥ 0 → [0, ∞)"
   ],
   "ans": "(f∘g)(x) = √(4 − x), domain (−∞, 4]; (g∘f)(x) = 4 − √x, domain [0, ∞)",
   "py": "import math\nfg = lambda x: math.sqrt(4 - x)\ngf = lambda x: 4 - math.sqrt(x)\nassert fg(4) == 0 and fg(-5) == 3\nassert gf(0) == 4 and gf(9) == 1\nfor bad, fn in [(5, fg), (-1, gf)]:\n    try:\n        fn(bad); ok = True\n    except ValueError:\n        ok = False\n    assert not ok\nprint('f∘g 정의역 (-inf, 4], g∘f 정의역 [0, inf) 확인')"
  },
  {
   "lvl": 2,
   "q": "Let f(x) = 1/(x − 3) and g(x) = 2/x. Find (f∘g)(x) in simplest form and state its domain.",
   "steps": [
    "① 관문 ①: x ≠ 0",
    "② 관문 ②: g(x) ≠ 3 → 2/x ≠ 3 → x ≠ 2/3",
    "③ f(g(x)) = 1/(2/x − 3)",
    "④ 분자·분모 × x: x/(2 − 3x)",
    "⑤ 정리된 식이 x = 0을 허용해 보여도 ①의 제한 유지"
   ],
   "ans": "(f∘g)(x) = x/(2 − 3x), domain (−∞, 0) ∪ (0, 2/3) ∪ (2/3, ∞)",
   "py": "from fractions import Fraction as F\nf = lambda x: F(1) / (x - 3)\ng = lambda x: F(2) / x\nfor x in [F(-4), F(1), F(3, 4), F(9)]:\n    assert f(g(x)) == x / (2 - 3 * x)\nfor bad in [F(0), F(2, 3)]:\n    try:\n        f(g(bad)); ok = True\n    except ZeroDivisionError:\n        ok = False\n    assert not ok\nprint('f(g(x)) = x/(2-3x), x ≠ 0, 2/3')"
  },
  {
   "lvl": 3,
   "q": "Ultrasound: the depth (in mm) of a reflector is g(t) = 0.77t, where t is the round-trip time in microseconds, and f(d) = d/10 converts mm to cm. Find (f∘g)(t) and the depth in cm when t = 65 μs. Round to the nearest tenth.",
   "steps": [
    "① 0.77 = 1.54 mm/μs ÷ 2 (왕복이므로 절반)",
    "② (f∘g)(t) = f(0.77t) = 0.77t/10 = 0.077t",
    "③ t = 65: 0.077·65 = 5.005 cm",
    "④ 반올림 → 5.0 cm",
    "⑤ 검산: 13 μs ≈ 1 cm 규칙 → 65 μs ≈ 5 cm ✓"
   ],
   "ans": "(f∘g)(t) = 0.077t (cm); t = 65 μs → 약 5.0 cm",
   "py": "import math\ng = lambda t: 0.77 * t\nf = lambda d: d / 10\ndepth = f(g(65))\nassert math.isclose(depth, 5.005)\nassert round(depth, 1) == 5.0\nprint('depth =', round(depth, 3), 'cm ≈', round(depth, 1), 'cm')"
  },
  {
   "lvl": 3,
   "q": "Find functions f and g such that h(x) = √(x² + 5) = (f∘g)(x). Neither f nor g may be the identity function.",
   "steps": [
    "① x로 먼저 하는 계산: x² + 5 → 안쪽 g(x) = x² + 5",
    "② 마지막 계산: 제곱근 → 바깥 f(x) = √x",
    "③ 검산: f(g(x)) = √(x² + 5) ✓",
    "④ 다른 답도 가능: g(x) = x², f(x) = √(x + 5)"
   ],
   "ans": "예: g(x) = x² + 5, f(x) = √x (분해는 유일하지 않음)",
   "py": "import math\nh = lambda x: math.sqrt(x * x + 5)\ng = lambda x: x * x + 5\nf = lambda x: math.sqrt(x)\ng2 = lambda x: x * x\nf2 = lambda x: math.sqrt(x + 5)\nfor x in [-3, -1, 0, 2, 7.5]:\n    assert math.isclose(f(g(x)), h(x)) and math.isclose(f2(g2(x)), h(x))\nprint('두 분해 모두 h(x)와 일치')"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = x + 1, g(x) = x² 일 때 (f∘g)(x) = f(x)·g(x) = (x + 1)x² = x³ + x²",
   "why": "∘(합성)를 곱셈으로 읽었다. 합성은 g의 출력을 f의 입력으로 넣는 연산이다",
   "fix": "(f∘g)(x) = f(x²) = x² + 1",
   "py": "f = lambda x: x + 1\ng = lambda x: x ** 2\nassert all(f(g(x)) == x * x + 1 for x in range(-5, 6))\nassert f(g(2)) != f(2) * g(2)\nprint('f(g(2)) =', f(g(2)), ', f(2)g(2) =', f(2) * g(2))"
  },
  {
   "wrong": "f(x) = 1/x, g(x) = 1/(x − 2) → f(g(x)) = x − 2 이므로 정의역은 모든 실수 (−∞, ∞)",
   "why": "정리된 식만 보고 정의역을 정했다. x = 2이면 g(2)부터 정의되지 않으므로 합성도 정의되지 않는다",
   "fix": "관문 ①: x ≠ 2. 관문 ②: g(x) = 1/(x − 2)는 0이 될 수 없으므로 추가 제한 없음. 정의역 (−∞, 2) ∪ (2, ∞)",
   "py": "from fractions import Fraction as F\nf = lambda x: F(1) / x\ng = lambda x: F(1) / (x - 2)\nassert all(f(g(F(x))) == x - 2 for x in [-3, 0, 1, 5])\ntry:\n    f(g(F(2))); ok = True\nexcept ZeroDivisionError:\n    ok = False\nassert not ok\nprint('x = 2 에서 합성은 정의되지 않음')"
  },
  {
   "wrong": "f(x) = x + 2, g(x) = 3x 일 때 (f∘g)(x) = 3(x + 2) = 3x + 6",
   "why": "계산 순서를 뒤집어 g(f(x))를 구했다. (f∘g)(x) = f(g(x))는 오른쪽 g가 먼저다",
   "fix": "(f∘g)(x) = f(3x) = 3x + 2. (3x + 6은 (g∘f)(x))"
  },
  {
   "wrong": "f(x) = √x, g(x) = x − 1 일 때 (f/g)(x) = √x/(x − 1)의 정의역은 [0, ∞)",
   "why": "교집합만 구하고 분모 g(x) = 0이 되는 x = 1을 빼지 않았다",
   "fix": "정의역 [0, 1) ∪ (1, ∞)"
  }
 ],
 "essay": {
  "q": "함수의 산술 연산과 합성의 정의역을 구하는 원리를 비교하고, 정리된 식만 보고 합성함수의 정의역을 정하면 생기는 오류를 예와 함께 설명하라.",
  "intro": "f ± g, fg, f/g는 같은 입력에서 두 출력을 계산하는 연산이고, f∘g는 g의 출력을 f의 입력으로 넣는 연산이라 정의역을 정하는 논리가 다르다.",
  "body": [
   "산술 연산은 두 출력이 모두 있어야 하므로 정의역이 D_f ∩ D_g이고, 몫 f/g는 분모 g(x) = 0인 x를 추가로 제외한다.",
   "합성 f∘g는 두 관문, 즉 x ∈ D_g와 g(x) ∈ D_f를 모두 만족해야 한다. f(x) = √x, g(x) = x − 3이면 f∘g는 [3, ∞), g∘f는 [0, ∞)로 순서에 따라 정의역이 달라진다.",
   "f(x) = 1/(x − 3), g(x) = 2/x의 합성은 x/(2 − 3x)로 정리되지만, 정리된 식은 x = 0을 허용하는 것처럼 보인다. x = 0은 g에서 이미 정의되지 않으므로 제외해야 한다.",
   "따라서 제한은 정리하기 전에 적고, 경계값을 원래 두 함수에 넣어 보는 검산(파이썬 Fraction, ZeroDivisionError 확인)으로 확인한다."
  ],
  "concl": "정의역은 정리된 결과가 아니라 계산 과정 전체가 가능한 입력의 집합이며, 이 관점이 합성·역함수·유리식 전반의 외근과 제외값 실수를 막는다.",
  "kw": [
   "intersection",
   "composite",
   "domain",
   "g(x) ≠ 0",
   "관문",
   "정리",
   "interval notation"
  ]
 },
 "rel": [
  "fn-domain-range",
  "fn-inverse",
  "fn-units-ratios"
 ],
 "runs": [
  "x = -2, 1, 5/2, 7 에서 f(g(x)) = x/(2 - 3x) 일치\nx = 0 → 정의되지 않음 (정의역에서 제외)\nx = 2/3 → 정의되지 않음 (정의역에서 제외)\n정리된 식의 x = 0 값: 0 ← 원래 합성에는 없는 값",
  "x=0: f(g(x))=2, g(f(x))=6\nx=1: f(g(x))=5, g(f(x))=9\nx=2: f(g(x))=8, g(f(x))=12\nx=3: f(g(x))=11, g(f(x))=15",
  "t =  13 μs → 깊이 1.001 cm\nt =  65 μs → 깊이 5.005 cm\nt = 130 μs → 깊이 10.010 cm"
 ]
},
{
 "id": "fn-inverse",
 "s": "fn",
 "area": "함수 개념",
 "title": "일대일 함수와 역함수",
 "kw": [
  "one-to-one function",
  "horizontal line test",
  "inverse function",
  "f⁻¹(x)",
  "reflection about y = x",
  "restricted domain",
  "verify by composition"
 ],
 "cues": [
  [
   "역함수가 존재하려면 왜 함수가 일대일(one-to-one)이어야 하나?",
   "역함수는 출력을 받아 원래 입력을 돌려주는 규칙이다. 서로 다른 두 입력이 같은 출력을 내면(f(−2) = f(2) = 4처럼) 출력 4를 받았을 때 돌려줄 입력이 하나로 정해지지 않아 함수가 될 수 없다. 그래서 서로 다른 입력은 서로 다른 출력을 내야 한다."
  ],
  [
   "f와 f⁻¹의 그래프가 직선 y = x에 대해 대칭인 이유는?",
   "점 (a, b)가 f의 그래프 위에 있으면 f(a) = b이고, 정의상 f⁻¹(b) = a이므로 점 (b, a)가 f⁻¹의 그래프 위에 있다. (a, b)와 (b, a)는 x와 y를 맞바꾼 점이라 y = x에 대해 서로 대칭이다."
  ],
  [
   "주어진 함수가 일대일인지 판단하는 첫 수는? (그래프로 주어질 때와 식으로 주어질 때)",
   "그래프면 수평선 판정(horizontal line test): 어떤 수평선도 그래프와 두 번 이상 만나지 않으면 일대일. 식이면 f(a) = f(b)를 가정해 a = b가 나오는지 보거나, 정의역 전체에서 계속 증가(또는 감소)하는지 확인한다. 짝수 차수 항·절댓값이 있으면 일대일이 아닐 가능성이 크다."
  ],
  [
   "구한 역함수가 맞는지 검증하는 방법은?",
   "두 합성을 모두 확인한다: f(f⁻¹(x)) = x (f⁻¹의 정의역에서), f⁻¹(f(x)) = x (f의 정의역에서). 한쪽만 확인하면 정의역 제한 실수를 놓칠 수 있다. 숫자 몇 개를 넣어 보는 수치 검산도 빠르다."
  ],
  [
   "f⁻¹(x)와 1/f(x)는 어떻게 다른가?",
   "f⁻¹(x)의 −1은 지수가 아니라 \"역함수\"를 뜻하는 기호다. 1/f(x)는 역수(reciprocal)로 [f(x)]⁻¹라고 써야 한다. 예: f(x) = 2x이면 f⁻¹(x) = x/2이지만 1/f(x) = 1/(2x)."
  ],
  [
   "초음파의 \"13 microsecond rule\"을 역함수로 설명하면?",
   "왕복 시간 t(μs)로부터 깊이를 주는 함수는 d(t) = 0.077t (cm)이다. 이 함수는 증가하는 일차함수라 일대일이고, 역함수는 t(d) = d/0.077 ≈ 12.99d이다. 즉 깊이 1 cm당 왕복 약 13 μs가 걸린다는 규칙은 깊이 함수의 역함수의 기울기다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 역함수(inverse function) f⁻¹는 f가 한 일을 **되돌리는** 함수다: f(a) = b 이면 f⁻¹(b) = a.\n- 존재 조건은 **일대일(one-to-one)**: 서로 다른 입력은 서로 다른 출력. 그래프에서는 **수평선 판정(horizontal line test)**.\n- 정의역과 치역이 **맞바뀐다**: f⁻¹의 정의역 = f의 치역, f⁻¹의 치역 = f의 정의역.\n- 기호 주의: f⁻¹(x)는 1/f(x)가 아니다.\n\n## 2. 원리: 왜 일대일이어야 하나\n- f(x) = x²이면 f(−3) = f(3) = 9. \"9를 받으면 무엇을 돌려줄까?\"에 답이 두 개 → 역함수가 함수가 되지 못한다.\n- 그래서 일대일이 아닌 함수는 **정의역을 제한(restrict the domain)**해서 일대일인 부분만 쓴다. f(x) = x², x ≥ 0 → f⁻¹(x) = √x. 계산기의 √ 버튼이 음수를 돌려주지 않는 이유가 이 선택 때문이다.\n| 항목 | f | f⁻¹ |\n|---|---|---|\n| 정의역 | A | B (= f의 치역) |\n| 치역 | B | A (= f의 정의역) |\n| 그래프 위의 점 | (a, b) | (b, a) |\n| 그래프 관계 | — | y = x에 대해 대칭 |\n| 합성 | f⁻¹(f(x)) = x, x ∈ A | f(f⁻¹(x)) = x, x ∈ B |\n\n### 일대일 판정 방법\n| 주어진 형태 | 판정 방법 | 예 |\n|---|---|---|\n| 그래프 | 수평선 판정 | 포물선은 실패, 직선(기울기 ≠ 0)은 통과 |\n| 식 | f(a) = f(b) ⇒ a = b 인지 | 3a − 7 = 3b − 7 ⇒ a = b → 일대일 |\n| 식 | 정의역 전체에서 증가 또는 감소 | √x, x³, 2^x |\n| 표 | 출력값에 중복이 있는가 | 중복 있으면 일대일 아님 |\n\n## 3. 역함수 구하는 절차\n~~~text\n예: f(x) = (2x + 1)/(x − 3)\n① 일대일 확인 (유리함수 — 수평점근선 y = 2, 각 출력이 한 번씩)\n② y = (2x + 1)/(x − 3)\n③ x와 y를 바꾼다: x = (2y + 1)/(y − 3)\n④ y에 대해 푼다: x(y − 3) = 2y + 1\n                xy − 3x = 2y + 1\n                xy − 2y = 3x + 1\n                y(x − 2) = 3x + 1  →  y = (3x + 1)/(x − 2)\n⑤ f⁻¹(x) = (3x + 1)/(x − 2), 정의역 x ≠ 2 (= f의 치역, y ≠ 2)\n⑥ 검증: f(f⁻¹(x)) = x, f⁻¹(f(x)) = x 둘 다\n~~~\n- ④에서 y가 여러 곳에 있으면 **y가 있는 항을 한쪽으로 모으고 y로 묶는다**. 유리함수 역함수의 표준 동작이다.\n- 정의역 제한이 있는 경우: f(x) = (x − 2)² + 1, x ≥ 2 → x = (y − 2)² + 1 → y − 2 = ±√(x − 1). 원래 정의역 x ≥ 2가 f⁻¹의 치역 y ≥ 2이므로 **+만 택한다**: f⁻¹(x) = 2 + √(x − 1), 정의역 [1, ∞).\n\n### 식 없이 표·그래프에서 역함수 값 읽기\n- \"Use the graph to find f⁻¹(3)\"은 **y = 3인 점을 찾아 그 x를 읽으라**는 뜻이다. 입력 축과 출력 축을 바꿔 읽는 것이 전부다.\n- 표로 주어지면 출력 열에서 값을 찾아 같은 행의 입력을 답한다. 출력 열에 같은 값이 두 번 있으면 그 표의 함수는 일대일이 아니므로 역함수가 없다.\n- 역함수 그래프를 그릴 때는 f의 그래프 위 점 몇 개의 좌표를 맞바꿔 찍고 y = x 점선을 함께 그려 대칭을 확인한다. 점근선도 바뀐다: f에 수평점근선 y = 2가 있으면 f⁻¹에는 수직점근선 x = 2가 생긴다(위 예와 일치).\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\nf = lambda x: (2 * x + 1) / (x - 3)\nfinv = lambda x: (3 * x + 1) / (x - 2)\n\npts = [F(-5), F(0), F(1, 2), F(4), F(10)]\nfor x in pts:\n    assert finv(f(x)) == x          # f의 정의역(x ≠ 3)에서\n    assert f(finv(x)) == x          # f⁻¹의 정의역(x ≠ 2)에서\nprint('양쪽 합성 모두 x:', [str(p) for p in pts])\nprint('f(4) =', f(F(4)), '→ f⁻¹(9) =', finv(F(9)))\n~~~\n~~~python\n# 표로 일대일 판정: 출력 중복 찾기\ndef one_to_one(fn, xs):\n    ys = [fn(x) for x in xs]\n    return len(set(ys)) == len(ys)\n\nxs = range(-5, 6)\nprint('x^2  :', one_to_one(lambda x: x * x, xs))\nprint('x^3  :', one_to_one(lambda x: x ** 3, xs))\nprint('3x-7 :', one_to_one(lambda x: 3 * x - 7, xs))\nassert not one_to_one(lambda x: x * x, xs)\n~~~\n- 표본 점 검사는 \"일대일이 아니다\"는 증명하지만(반례 하나면 충분) \"일대일이다\"는 증명하지 못한다. 증명은 대수(f(a) = f(b) ⇒ a = b)로 한다.\n\n## 5. 흔한 실수와 함정\n- **f⁻¹를 역수로 착각**: f(x) = 3x − 7 → f⁻¹(x) = 1/(3x − 7) ✗. 정답 (x + 7)/3.\n- **역연산 순서 실수**: f(x) = (x + 5)/2는 \"5를 더하고 2로 나눈다\". 되돌리려면 **역순**으로 \"2를 곱하고 5를 뺀다\" → f⁻¹(x) = 2x − 5. (x − 5)/2는 역순을 지키지 않은 답.\n- **정의역 제한 누락**: f(x) = √(x − 1)의 역함수를 x² + 1 \"모든 실수\"로 쓰면 틀린다. f의 치역이 [0, ∞)이므로 f⁻¹(x) = x² + 1, x ≥ 0.\n- **± 처리**: 제곱을 풀 때 ±가 나오면 원래 정의역(= 역함수의 치역)을 보고 한 부호를 고른다.\n- **한쪽 합성만 검증**: f(f⁻¹(x)) = x만 보고 끝내면 정의역 제한 오류를 놓친다.\n\n## 6. 초음파·의료 맥락\n- 왕복 시간 → 깊이: d(t) = 0.077t (cm). 1540 m/s = 1.54 mm/μs이고 왕복이라 절반 → 0.77 mm/μs = 0.077 cm/μs.\n- 역함수: t(d) = d/0.077 ≈ 12.99d (μs). 깊이 1 cm마다 왕복 약 13 μs → 교과서의 **13 microsecond rule**이 바로 이 역함수다.\n~~~python\nd = lambda t: 0.077 * t          # μs → cm\nt = lambda depth: depth / 0.077  # cm → μs (역함수)\nfor depth in [1, 5, 8]:\n    print(f'{depth} cm ← {t(depth):.1f} μs')\nimport math\nassert math.isclose(d(t(8)), 8) and round(t(1)) == 13\n~~~\n- 지수함수와 로그함수도 서로 역함수다(데시벨 계산에서 다시 나온다). 상세는 \"로그의 정의와 로그함수 그래프\" 주제.\n\n> 메타인지 포인트: 역함수를 \"x, y 바꾸고 풀기\" 절차로만 기억하면 정의역 제한과 ± 선택에서 무너진다. 답을 낸 뒤 ① 원래 함수가 일대일이었는가 ② 정의역·치역을 맞바꿔 적었는가 ③ 두 합성을 모두 검증했는가를 스스로 체크하라.",
 "sum": "역함수 f⁻¹는 f(a) = b일 때 f⁻¹(b) = a로 f를 되돌리는 함수이며, 일대일(one-to-one, 수평선 판정 통과)일 때만 존재한다. 구할 때는 x와 y를 바꿔 y에 대해 풀고, f의 치역을 f⁻¹의 정의역으로 적으며 f(f⁻¹(x)) = x와 f⁻¹(f(x)) = x를 모두 확인한다. 그래프는 y = x에 대해 대칭이고, f⁻¹(x)는 역수 1/f(x)가 아니다.",
 "terms": [
  {
   "en": "one-to-one function",
   "ko": "일대일 함수",
   "d": "서로 다른 입력이 서로 다른 출력을 내는 함수. 교재에 \"1-1\"로도 표기"
  },
  {
   "en": "horizontal line test",
   "ko": "수평선 판정",
   "d": "그래프와 두 번 이상 만나는 수평선이 있으면 일대일이 아님"
  },
  {
   "en": "inverse function",
   "ko": "역함수",
   "d": "\"f inverse\"라고 읽음. 기호 f⁻¹(x)"
  },
  {
   "en": "reciprocal",
   "ko": "역수",
   "d": "1/f(x). f⁻¹(x)와 혼동 금지 — 강의에서 \"not the reciprocal\"이라고 자주 강조"
  },
  {
   "en": "interchange x and y",
   "ko": "x와 y를 바꾸다",
   "d": "역함수 구하기 절차의 핵심 지시어. \"switch x and y\"라고도 함"
  },
  {
   "en": "restrict the domain",
   "ko": "정의역을 제한하다",
   "d": "x² 같은 함수를 x ≥ 0으로 제한해 일대일로 만들 때"
  },
  {
   "en": "reflection across the line y = x",
   "ko": "직선 y = x에 대한 대칭",
   "d": "f와 f⁻¹ 그래프의 관계"
  },
  {
   "en": "verify",
   "ko": "검증하다",
   "d": "\"Verify that f and g are inverses\" = f(g(x)) = x와 g(f(x)) = x를 모두 보이라"
  },
  {
   "en": "increasing / decreasing on its domain",
   "ko": "정의역에서 증가 / 감소",
   "d": "계속 증가하거나 감소하는 함수는 일대일"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find f⁻¹(x) for f(x) = 3x − 7.",
   "steps": [
    "① y = 3x − 7",
    "② x와 y 바꾸기: x = 3y − 7",
    "③ x + 7 = 3y → y = (x + 7)/3",
    "④ 검증: f((x + 7)/3) = (x + 7) − 7 = x ✓"
   ],
   "ans": "f⁻¹(x) = (x + 7)/3",
   "py": "from fractions import Fraction as F\nf = lambda x: 3 * x - 7\nfinv = lambda x: F(x + 7, 3)\nfor x in range(-10, 11):\n    assert f(finv(x)) == x and finv(f(x)) == x\nprint('f⁻¹(x) = (x + 7)/3 검증 완료')"
  },
  {
   "lvl": 1,
   "q": "A one-to-one function f satisfies f(2) = 5 and f(5) = 9. Find f⁻¹(5) and f⁻¹(f⁻¹(9)).",
   "steps": [
    "① f(2) = 5 → f⁻¹(5) = 2",
    "② f(5) = 9 → f⁻¹(9) = 5",
    "③ f⁻¹(f⁻¹(9)) = f⁻¹(5) = 2"
   ],
   "ans": "f⁻¹(5) = 2, f⁻¹(f⁻¹(9)) = 2",
   "py": "f = {2: 5, 5: 9}\nfinv = {v: k for k, v in f.items()}\nassert len(finv) == len(f)          # 일대일이어야 뒤집을 수 있음\nassert finv[5] == 2 and finv[finv[9]] == 2\nprint('f⁻¹(5) =', finv[5], ', f⁻¹(f⁻¹(9)) =', finv[finv[9]])"
  },
  {
   "lvl": 2,
   "q": "Find the inverse of f(x) = (2x + 1)/(x − 3) and state the domain of f⁻¹.",
   "steps": [
    "① x = (2y + 1)/(y − 3)",
    "② x(y − 3) = 2y + 1 → xy − 3x = 2y + 1",
    "③ y항을 모음: xy − 2y = 3x + 1",
    "④ y(x − 2) = 3x + 1 → y = (3x + 1)/(x − 2)",
    "⑤ f⁻¹의 정의역 = f의 치역: x ≠ 2"
   ],
   "ans": "f⁻¹(x) = (3x + 1)/(x − 2), domain (−∞, 2) ∪ (2, ∞)",
   "py": "from fractions import Fraction as F\nf = lambda x: (2 * x + 1) / (x - 3)\nfinv = lambda x: (3 * x + 1) / (x - 2)\nfor x in [F(-7), F(0), F(5, 3), F(11)]:\n    assert finv(f(x)) == x and f(finv(x)) == x\nprint('f⁻¹(x) = (3x + 1)/(x - 2), x ≠ 2')"
  },
  {
   "lvl": 2,
   "q": "Find f⁻¹(x) for f(x) = ∛(x − 4) + 1.",
   "steps": [
    "① x = ∛(y − 4) + 1",
    "② x − 1 = ∛(y − 4)",
    "③ 세제곱: (x − 1)³ = y − 4",
    "④ y = (x − 1)³ + 4",
    "⑤ 세제곱근은 모든 실수에서 증가 → 정의역 제한 불필요"
   ],
   "ans": "f⁻¹(x) = (x − 1)³ + 4",
   "py": "import math\nf = lambda x: math.cbrt(x - 4) + 1\nfinv = lambda x: (x - 1) ** 3 + 4\nfor x in [-20, -1.5, 0, 4, 31]:\n    assert math.isclose(finv(f(x)), x, abs_tol=1e-9)\n    assert math.isclose(f(finv(x)), x, abs_tol=1e-9)\nprint('f⁻¹(x) = (x - 1)^3 + 4')"
  },
  {
   "lvl": 2,
   "q": "Let f(x) = (x − 2)² + 1 with domain x ≥ 2. Find f⁻¹(x) and give its domain and range in interval notation.",
   "steps": [
    "① x = (y − 2)² + 1",
    "② (y − 2)² = x − 1 → y − 2 = ±√(x − 1)",
    "③ f⁻¹의 치역 = f의 정의역 [2, ∞) → + 선택",
    "④ f⁻¹(x) = 2 + √(x − 1)",
    "⑤ 정의역 = f의 치역 [1, ∞), 치역 [2, ∞)"
   ],
   "ans": "f⁻¹(x) = 2 + √(x − 1), domain [1, ∞), range [2, ∞)",
   "py": "import math\nf = lambda x: (x - 2) ** 2 + 1\nfinv = lambda x: 2 + math.sqrt(x - 1)\nfor x in [2, 2.5, 3, 7, 12]:\n    assert math.isclose(finv(f(x)), x)\nfor x in [1, 2, 5, 10]:\n    assert math.isclose(f(finv(x)), x)\nassert finv(1) == 2\nprint('f⁻¹(x) = 2 + √(x - 1), 정의역 [1, inf), 치역 [2, inf)')"
  },
  {
   "lvl": 3,
   "q": "Ultrasound: d(t) = 0.077t gives reflector depth in cm for a round-trip time of t microseconds. Find d⁻¹(x), interpret it, and find the round-trip time for a reflector at 8 cm. Round to the nearest tenth.",
   "steps": [
    "① y = 0.077t → t와 깊이를 바꿔 풀기: t = d/0.077",
    "② d⁻¹(x) = x/0.077 ≈ 12.99x",
    "③ 해석: 깊이 x cm의 반사체가 돌아오는 데 걸리는 왕복 시간(μs). 기울기 ≈ 13 μs/cm",
    "④ x = 8: 8/0.077 = 103.896… ≈ 103.9 μs",
    "⑤ 13 μs 규칙 검산: 8·13 = 104 μs ✓"
   ],
   "ans": "d⁻¹(x) = x/0.077 (μs); 8 cm → 약 103.9 μs",
   "py": "import math\nd = lambda t: 0.077 * t\ndinv = lambda x: x / 0.077\nassert math.isclose(d(dinv(8)), 8)\nassert round(dinv(8), 1) == 103.9\nprint('8 cm →', round(dinv(8), 1), 'μs (13 μs 규칙: 104 μs)')"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = 3x − 7 이므로 f⁻¹(x) = 1/(3x − 7)",
   "why": "f⁻¹의 −1을 지수로 읽어 역수(reciprocal)를 구했다. f⁻¹는 역함수 기호다",
   "fix": "x = 3y − 7을 y에 대해 풀어 f⁻¹(x) = (x + 7)/3",
   "py": "from fractions import Fraction as F\nf = lambda x: 3 * x - 7\nright = lambda x: F(x + 7, 3)\nwrong = lambda x: F(1, 3 * x - 7)\nassert f(right(2)) == 2 and f(wrong(2)) != 2\nprint('f(right(2)) =', f(right(2)), ', f(wrong(2)) =', f(wrong(2)))"
  },
  {
   "wrong": "f(x) = x²의 역함수는 f⁻¹(x) = √x 이므로 f⁻¹(f(−3)) = −3",
   "why": "x²는 모든 실수에서 일대일이 아니라 역함수가 없다. √(9) = 3 ≠ −3이다",
   "fix": "정의역을 x ≥ 0으로 제한해야 f⁻¹(x) = √x가 성립한다(그때만 f⁻¹(f(x)) = x)"
  },
  {
   "wrong": "f(x) = (x + 5)/2 → 역연산은 \"5를 빼고 2로 나누기\" → f⁻¹(x) = (x − 5)/2",
   "why": "역연산의 순서를 뒤집지 않았다. f는 \"5 더하기 → 2로 나누기\"이므로 되돌릴 때는 역순 \"2 곱하기 → 5 빼기\"",
   "fix": "f⁻¹(x) = 2x − 5. 검산: f(2x − 5) = (2x − 5 + 5)/2 = x ✓",
   "py": "f = lambda x: (x + 5) / 2\nright = lambda x: 2 * x - 5\nwrong = lambda x: (x - 5) / 2\nassert all(f(right(x)) == x for x in range(-5, 6))\nassert f(wrong(3)) != 3\nprint('f(2x - 5) = x 확인')"
  },
  {
   "wrong": "f(x) = √(x − 1) → x = √(y − 1) → y = x² + 1. 답: f⁻¹(x) = x² + 1 (모든 실수)",
   "why": "f의 치역이 [0, ∞)인데 f⁻¹의 정의역을 제한하지 않았다. x = −2를 넣으면 f(f⁻¹(−2)) = 2 ≠ −2",
   "fix": "f⁻¹(x) = x² + 1, x ≥ 0 (정의역 [0, ∞), 치역 [1, ∞))"
  }
 ],
 "essay": {
  "q": "일대일 함수와 역함수의 관계를 정의역·치역·그래프 관점에서 설명하고, 일대일이 아닌 함수의 역함수를 다루는 방법을 예와 함께 제시하라.",
  "intro": "역함수는 출력에서 입력을 되찾는 규칙이므로, 서로 다른 입력이 서로 다른 출력을 내는 일대일 함수에만 존재한다.",
  "body": [
   "f(a) = b이면 f⁻¹(b) = a이므로 f의 정의역과 치역이 f⁻¹에서 맞바뀌고, 그래프의 점 (a, b)가 (b, a)로 바뀌어 y = x에 대해 대칭이 된다.",
   "일대일 여부는 그래프의 수평선 판정, 또는 식에서 f(a) = f(b) ⇒ a = b로 확인한다. 정의역 전체에서 증가하거나 감소하는 함수는 일대일이다.",
   "x²처럼 일대일이 아닌 함수는 정의역을 x ≥ 0으로 제한하면 f⁻¹(x) = √x를 얻는다. (x − 2)² + 1, x ≥ 2의 역함수를 구할 때 ±가 나오면 원래 정의역을 보고 +를 택해 2 + √(x − 1)이 된다.",
   "구한 역함수는 f(f⁻¹(x)) = x와 f⁻¹(f(x)) = x를 모두 확인해 검증하며, f⁻¹(x)는 역수 1/f(x)와 다르다."
  ],
  "concl": "역함수의 핵심은 계산 절차보다 일대일 조건과 정의역·치역의 교환이며, 13 μs 규칙처럼 응용에서도 \"출력에서 입력을 되찾는\" 질문으로 나타난다.",
  "kw": [
   "one-to-one",
   "horizontal line test",
   "inverse",
   "domain",
   "range",
   "y = x",
   "restrict"
  ]
 },
 "rel": [
  "fn-operations-composition",
  "fn-domain-range",
  "el-log-definition"
 ],
 "runs": [
  "양쪽 합성 모두 x: ['-5', '0', '1/2', '4', '10']\nf(4) = 9 → f⁻¹(9) = 4",
  "x^2  : False\nx^3  : True\n3x-7 : True",
  "1 cm ← 13.0 μs\n5 cm ← 64.9 μs\n8 cm ← 103.9 μs"
 ]
},
{
 "id": "fn-lines",
 "s": "fn",
 "area": "직선·모델·그래프",
 "title": "직선: 기울기·방정식의 형태·평행과 수직",
 "kw": [
  "slope",
  "rise over run",
  "slope-intercept form",
  "point-slope form",
  "standard form",
  "parallel lines",
  "perpendicular lines",
  "undefined slope"
 ],
 "cues": [
  [
   "직선 위 어느 두 점을 골라도 기울기가 같은 이유는?",
   "직선 위 두 점으로 만든 \"rise와 run\" 직각삼각형들은 모두 닮음(similar triangles)이라 rise/run 비가 같다. 그래서 기울기 m은 직선 하나에 대해 하나로 정해지고, 이것이 \"일정한 변화율(constant rate of change)\"의 뜻이다."
  ],
  [
   "기울기 0과 \"정의되지 않는 기울기(undefined slope)\"는 각각 어떤 직선이고 왜 그런가?",
   "수평선 y = b는 y 변화(rise)가 0이라 m = 0/run = 0이다. 수직선 x = a는 x 변화(run)가 0이라 rise/0이 되어 나눗셈이 정의되지 않는다. 수직선은 함수도 아니다(수직선 판정에 실패)."
  ],
  [
   "두 점이 주어지고 직선의 방정식을 구하라는 문제의 첫 수는? 어떤 형태로 시작하나?",
   "먼저 기울기 m = (y₂ − y₁)/(x₂ − x₁)를 구하고, 점-기울기형(point-slope form) y − y₁ = m(x − x₁)에 바로 넣는다. y절편을 따로 구할 필요가 없어 실수가 적고, 마지막에 문제가 요구하는 형태(slope-intercept 또는 standard form)로 정리한다."
  ],
  [
   "수직인 두 직선의 기울기 곱이 −1이 되는 조건과 예외는?",
   "두 직선이 모두 수직·수평이 아닐 때 m₁·m₂ = −1, 즉 m₂ = −1/m₁(negative reciprocal)이다. 예외는 수평선(m = 0)과 수직선(기울기 정의 안 됨)의 쌍으로, 서로 수직이지만 곱을 계산할 수 없다."
  ],
  [
   "standard form Ax + By = C에서 기울기를 빨리 읽는 법은?",
   "y에 대해 풀면 y = −(A/B)x + C/B이므로 기울기는 −A/B, y절편은 C/B이다(B ≠ 0). 부호를 놓치기 쉬워서, 직접 풀어 확인하는 습관이 안전하다."
  ],
  [
   "기울기의 단위는 어떻게 정해지고 응용 문제에서 왜 중요한가?",
   "기울기 = y의 변화/x의 변화이므로 단위는 (y의 단위)/(x의 단위)이다. 예: °F/°C, 달러/건, cm/μs. 단위를 붙여 읽으면 \"x가 1 늘 때 y가 얼마 변하는가\"라는 해석이 자동으로 나온다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 기울기(slope) m = (y₂ − y₁)/(x₂ − x₁) = rise/run = **x가 1 늘 때 y가 변하는 양**.\n- 직선 방정식은 세 형태를 상황에 따라 골라 쓴다. 방정식의 형태가 다를 뿐 같은 직선이다.\n- 평행(parallel): 기울기가 같다. 수직(perpendicular): 기울기 곱이 −1(negative reciprocal).\n- 미국 교재 지시어 주의: \"Write the equation in slope-intercept form\" → y = mx + b로, \"in standard form\" → Ax + By = C(보통 A ≥ 0, 정수 계수)로 답해야 정답 처리된다.\n\n## 2. 원리\n- 직선 위 어떤 두 점을 골라도 rise와 run으로 만든 직각삼각형이 **닮음**이라 기울기가 같다. 이것이 직선 = **일정한 변화율(constant rate of change)**이라는 뜻이다.\n- 수평선은 rise = 0 → m = 0. 수직선은 run = 0 → 0으로 나눌 수 없어 기울기가 **정의되지 않음(undefined)**. \"no slope\"라는 표현은 교재마다 뜻이 달라 혼동을 부르므로 \"undefined\"로 기억하라.\n| 형태 | 식 | 언제 쓰나 |\n|---|---|---|\n| 기울기-절편형 slope-intercept | y = mx + b | 그래프 그리기, 기울기·절편 읽기 |\n| 점-기울기형 point-slope | y − y₁ = m(x − x₁) | 점 하나와 기울기를 알 때 (가장 자주 씀) |\n| 일반형 standard form | Ax + By = C | 절편 구하기, 연립방정식, 정수 계수 답 |\n| 수평선 horizontal | y = b | 기울기 0 |\n| 수직선 vertical | x = a | 기울기 정의 안 됨, 함수 아님 |\n\n| 관계 | 조건 | 예 |\n|---|---|---|\n| 평행 parallel | m₁ = m₂, 절편 다름 | y = 4x − 1 과 y = 4x + 6 |\n| 수직 perpendicular | m₁·m₂ = −1 | 기울기 2/3 과 −3/2 |\n| 수직 (예외) | 수평선과 수직선 | y = 2 와 x = −1 |\n| 일치 coincident | 기울기·절편 모두 같음 | 2x − y = 1 과 4x − 2y = 2 |\n\n## 3. 풀이 절차\n~~~text\n예 1: (−2, 5)와 (4, −1)을 지나는 직선\n① m = (−1 − 5)/(4 − (−2)) = −6/6 = −1\n② 점-기울기형: y − 5 = −1(x − (−2)) = −(x + 2)\n③ 정리: y = −x + 3\n④ 검산: 다른 점 (4, −1)을 넣음 → −4 + 3 = −1 ✓\n\n예 2: 2x − 3y = 6 에 수직이고 (4, 1)을 지나는 직선\n① 주어진 직선의 기울기: −3y = −2x + 6 → y = (2/3)x − 2 → m = 2/3\n② 수직 기울기: −1/(2/3) = −3/2  (뒤집고 부호 바꾸기)\n③ y − 1 = −(3/2)(x − 4) → y = −(3/2)x + 7\n~~~\n- **절편(intercept)**: x절편은 y = 0을 넣고, y절편은 x = 0을 넣는다. standard form에서 특히 빠르다: 3x + 2y = 12 → x절편 (4, 0), y절편 (0, 6).\n- 점-기울기형에서 점의 좌표가 음수이면 **괄호째** 빼야 한다: x − (−2) = x + 2.\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef slope(p, q):\n    return F(q[1] - p[1], q[0] - p[0])\n\ndef line_through(p, q):\n    m = slope(p, q)\n    b = p[1] - m * p[0]\n    return m, b\n\nm, b = line_through((-2, 5), (4, -1))\nprint('예 1: y =', m, 'x +', b)\nassert (m, b) == (-1, 3)\n\nm1 = F(2, 3)\nm2 = -1 / m1\nb2 = 1 - m2 * 4\nprint('예 2: 수직 기울기', m2, ', y절편', b2, ', 곱', m1 * m2)\nassert m1 * m2 == -1 and b2 == 7\n~~~\n- Fraction을 쓰면 −3/2 같은 기울기가 0.6666… 부동소수 오차 없이 정확히 나온다. x₂ = x₁이면 ZeroDivisionError가 나는데, 이것이 곧 \"기울기 정의 안 됨\"이다.\n\n### 세 점이 한 직선 위에 있나 (collinear)\n- 세 점 A, B, C가 한 직선 위에 있으려면 AB의 기울기와 BC의 기울기가 같아야 한다. 데이터가 \"정확히 일차\"인지 확인할 때도 같은 원리로 연속한 두 점씩 기울기를 비교한다.\n~~~python\nfrom fractions import Fraction as F\nslope = lambda p, q: F(q[1] - p[1], q[0] - p[0])\npts_a = [(0, 32), (37, F(986, 10)), (100, 212)]   # 섭씨-화씨\npts_b = [(1, 2), (3, 7), (5, 11)]\nfor name, pts in [('C→F', pts_a), ('B', pts_b)]:\n    s = [slope(pts[i], pts[i + 1]) for i in range(2)]\n    print(name, '기울기들:', [str(x) for x in s], '→ 한 직선' if s[0] == s[1] else '→ 아님')\nassert slope(*pts_a[:2]) == slope(*pts_a[1:]) == F(9, 5)\n~~~\n- 그래프에서 기울기를 읽을 때는 **격자점(좌표가 정수인 점)** 두 개를 고르고, 축 눈금이 1이 아닐 수 있음(예: x축 2칸 = 1 μs)에 주의한다. 눈금을 확인하지 않으면 기울기 값이 배수만큼 틀린다.\n- Desmos에서 두 점을 찍고 y − y₁ = m(x − x₁)을 입력해 겹치는지 보는 것도 빠른 시각 검산이다(ACC 강의는 Desmos 사용을 권장).\n\n## 5. 흔한 실수와 함정\n- **빼는 순서 섞기**: 분자는 y₂ − y₁인데 분모를 x₁ − x₂로 쓰면 부호가 뒤집힌다. 두 차이 모두 **같은 점에서 시작**.\n- **수직 기울기를 뒤집기만 / 부호만 바꾸기**: 2/3의 수직 기울기는 3/2도 −2/3도 아닌 −3/2.\n- **수직선의 기울기를 0이라고 답함**: x = 4의 기울기는 정의되지 않는다. 0은 수평선.\n- **standard form 정리 부호**: 3x + 2y = 8 → 2y = −3x + 8 → y = −(3/2)x + 4. 이항할 때 부호를 놓치면 3/2가 된다.\n- **x절편과 y절편 혼동**: x절편은 (a, 0) 꼴의 **점**이다. 답을 \"x-intercept: 4\"로 쓸지 \"(4, 0)\"으로 쓸지 강의 지시를 확인하라.\n\n## 6. 의료 맥락: 직선 변환식\n- 섭씨-화씨 변환은 직선이다. 두 기준점(물의 어는점 0 °C = 32 °F, 끓는점 100 °C = 212 °F)으로 기울기 180/100 = 9/5 °F/°C → F = (9/5)C + 32. 체온 37 °C는 98.6 °F.\n- 기울기의 단위 9/5 °F/°C는 \"섭씨 1도 오를 때 화씨는 1.8도 오른다\"는 해석이다. 일차 모델의 기울기·절편 해석은 \"일차 모델과 변화(직접·역·결합 변동)\" 주제에서 깊게 다룬다.\n\n> 메타인지 포인트: 직선 문제는 쉬워 보여서 부호 실수가 가장 많이 나온다. 답을 낸 뒤 **주어지지 않은 쪽 점**(또는 절편)을 넣어 식이 성립하는지 확인하는 10초 검산을 습관으로 만들었는지 점검하라. 수직 기울기는 \"곱해서 −1인가?\"로 확인한다.",
 "sum": "기울기 m = (y₂ − y₁)/(x₂ − x₁)는 직선의 일정한 변화율로, 단위는 y단위/x단위이다. 두 점이 주어지면 기울기를 구해 point-slope form에 넣고 요구 형태(slope-intercept, standard form)로 정리한다. 평행은 기울기가 같고, 수직은 기울기 곱이 −1(negative reciprocal)이며, 수평선의 기울기는 0, 수직선은 정의되지 않는다.",
 "terms": [
  {
   "en": "slope",
   "ko": "기울기",
   "d": "m으로 표기. \"rise over run\"이라는 표현이 강의에서 자주 나옴"
  },
  {
   "en": "rate of change",
   "ko": "변화율",
   "d": "직선의 기울기는 constant rate of change(일정한 변화율)"
  },
  {
   "en": "slope-intercept form",
   "ko": "기울기-절편형",
   "d": "y = mx + b"
  },
  {
   "en": "point-slope form",
   "ko": "점-기울기형",
   "d": "y − y₁ = m(x − x₁)"
  },
  {
   "en": "standard form",
   "ko": "일반형(표준형)",
   "d": "Ax + By = C. 미국 교재는 보통 정수 계수, A ≥ 0으로 씀"
  },
  {
   "en": "x-intercept / y-intercept",
   "ko": "x절편 / y절편",
   "d": "그래프가 x축 / y축과 만나는 점. INT-er-sept로 발음"
  },
  {
   "en": "parallel",
   "ko": "평행",
   "d": "기울기가 같고 절편이 다른 두 직선"
  },
  {
   "en": "perpendicular",
   "ko": "수직",
   "d": "기울기 곱이 −1. per-pen-DIK-yoo-ler로 발음"
  },
  {
   "en": "negative reciprocal",
   "ko": "음의 역수",
   "d": "수직인 직선의 기울기: 2/3 → −3/2"
  },
  {
   "en": "undefined slope",
   "ko": "정의되지 않는 기울기",
   "d": "수직선 x = a의 기울기. \"zero slope\"(수평선)와 구별"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the slope of the line passing through (3, −2) and (7, 6).",
   "steps": [
    "① m = (6 − (−2))/(7 − 3)",
    "② = 8/4 = 2"
   ],
   "ans": "m = 2",
   "py": "from fractions import Fraction as F\nm = F(6 - (-2), 7 - 3)\nassert m == 2\nprint('m =', m)"
  },
  {
   "lvl": 2,
   "q": "Write the equation of the line through (−2, 5) and (4, −1) in slope-intercept form.",
   "steps": [
    "① m = (−1 − 5)/(4 + 2) = −1",
    "② y − 5 = −1(x + 2)",
    "③ y = −x − 2 + 5 = −x + 3",
    "④ 검산: (4, −1) → −4 + 3 = −1 ✓"
   ],
   "ans": "y = −x + 3",
   "py": "from fractions import Fraction as F\nm = F(-1 - 5, 4 - (-2))\nb = 5 - m * (-2)\nassert (m, b) == (-1, 3)\nassert m * 4 + b == -1\nprint('y =', m, 'x +', b)"
  },
  {
   "lvl": 2,
   "q": "Find the equation of the line perpendicular to 2x − 3y = 6 that passes through (4, 1). Write it in slope-intercept form.",
   "steps": [
    "① 주어진 직선: y = (2/3)x − 2 → m = 2/3",
    "② 수직 기울기 = −3/2",
    "③ y − 1 = −(3/2)(x − 4)",
    "④ y = −(3/2)x + 6 + 1 = −(3/2)x + 7"
   ],
   "ans": "y = −(3/2)x + 7",
   "py": "from fractions import Fraction as F\nm1 = F(2, 3)\nm2 = -1 / m1\nb = 1 - m2 * 4\nassert m2 == F(-3, 2) and b == 7 and m1 * m2 == -1\nprint('y =', m2, 'x +', b)"
  },
  {
   "lvl": 2,
   "q": "Find the equation of the line parallel to y = 4x − 1 that passes through (−1, 2). Write the answer in standard form Ax + By = C.",
   "steps": [
    "① 평행 → m = 4",
    "② y − 2 = 4(x + 1) → y = 4x + 6",
    "③ 이항: 4x − y = −6",
    "④ 검산: 4(−1) − 2 = −6 ✓"
   ],
   "ans": "4x − y = −6",
   "py": "A, B, C = 4, -1, -6\nassert A * (-1) + B * 2 == C\nassert -A / B == 4          # 기울기 -A/B = 4 (평행)\nprint(f'{A}x + ({B})y = {C}')"
  },
  {
   "lvl": 3,
   "q": "Water freezes at 0 °C (32 °F) and boils at 100 °C (212 °F). Assuming F is a linear function of C, write F in terms of C, interpret the slope, and convert a body temperature of 37 °C to °F.",
   "steps": [
    "① 두 점 (0, 32), (100, 212)",
    "② m = (212 − 32)/(100 − 0) = 180/100 = 9/5 °F/°C",
    "③ y절편 32 → F = (9/5)C + 32",
    "④ 해석: 섭씨 1도 상승 ↔ 화씨 1.8도 상승",
    "⑤ C = 37: (9/5)(37) + 32 = 66.6 + 32 = 98.6 °F"
   ],
   "ans": "F = (9/5)C + 32; slope 9/5 °F per °C; 37 °C = 98.6 °F",
   "py": "from fractions import Fraction as F\nm = F(212 - 32, 100 - 0)\nFc = lambda c: m * c + 32\nassert m == F(9, 5) and Fc(0) == 32 and Fc(100) == 212\nassert Fc(37) == F(986, 10)\nprint('m =', m, ', 37 °C =', float(Fc(37)), '°F')"
  }
 ],
 "traps": [
  {
   "wrong": "(1, 2)와 (4, 8)의 기울기: m = (8 − 2)/(1 − 4) = 6/(−3) = −2",
   "why": "분자는 두 번째 점에서 첫 번째 점을 뺐는데 분모는 첫 번째에서 두 번째를 뺐다. 빼는 순서가 섞이면 부호가 뒤집힌다",
   "fix": "m = (8 − 2)/(4 − 1) = 6/3 = 2",
   "py": "from fractions import Fraction as F\nassert F(8 - 2, 4 - 1) == F(2 - 8, 1 - 4) == 2\nprint('같은 순서로 빼면 m = 2')"
  },
  {
   "wrong": "기울기 2/3인 직선에 수직인 직선의 기울기는 3/2",
   "why": "역수만 취하고 부호를 바꾸지 않았다. 2/3 × 3/2 = 1이지 −1이 아니다",
   "fix": "음의 역수(negative reciprocal) −3/2. 검산: (2/3)(−3/2) = −1"
  },
  {
   "wrong": "x = 4 는 기울기가 0인 직선이다",
   "why": "x = 4는 수직선이라 run = 0 → 기울기를 계산하면 0으로 나누게 된다. 기울기 0은 수평선 y = b",
   "fix": "x = 4의 기울기는 정의되지 않는다(undefined)"
  },
  {
   "wrong": "3x + 2y = 8 → 2y = 3x + 8 → y = (3/2)x + 4, 기울기 3/2",
   "why": "3x를 우변으로 옮기면서 부호를 바꾸지 않았다",
   "fix": "2y = −3x + 8 → y = −(3/2)x + 4, 기울기 −3/2 (= −A/B)",
   "py": "from fractions import Fraction as F\nA, B, C = 3, 2, 8\nm = F(-A, B)\nassert m == F(-3, 2)\nassert A * 2 + B * (m * 2 + F(C, B)) == C   # x = 2 점이 원래 식을 만족\nprint('기울기', m, ', y절편', F(C, B))"
  }
 ],
 "essay": {
  "q": "직선의 기울기가 일정하다는 것의 의미를 설명하고, 직선 방정식의 세 형태를 언제 어떻게 쓰는지와 평행·수직 조건을 예와 함께 정리하라.",
  "intro": "기울기는 x가 1 늘 때 y의 변화량이며, 직선 위 어느 두 점으로 구해도 같다는 점이 직선을 \"일정한 변화율\"의 모델로 만든다.",
  "body": [
   "직선 위 두 점으로 만든 rise·run 직각삼각형은 모두 닮음이라 m = (y₂ − y₁)/(x₂ − x₁)가 일정하다. 수평선은 m = 0, 수직선은 run = 0이라 기울기가 정의되지 않는다.",
   "두 점이 주어지면 기울기를 구해 point-slope form y − y₁ = m(x − x₁)에 넣는 것이 가장 짧다. 그래프 읽기에는 slope-intercept form, 정수 계수 답이나 절편 계산에는 standard form을 쓴다.",
   "평행한 두 직선은 기울기가 같고, 수직인 두 직선은 기울기 곱이 −1이다. 예를 들어 2x − 3y = 6에 수직이고 (4, 1)을 지나는 직선은 y = −(3/2)x + 7이다.",
   "응용에서 기울기의 단위(y단위/x단위)를 붙여 읽으면 해석이 나온다. F = (9/5)C + 32의 기울기 9/5 °F/°C가 그 예다."
  ],
  "concl": "직선은 변화율이라는 개념의 가장 단순한 모델이므로, 형태 선택과 부호 검산 습관이 이후 모든 함수 모델링의 기초가 된다.",
  "kw": [
   "slope",
   "rate of change",
   "point-slope",
   "slope-intercept",
   "standard form",
   "parallel",
   "perpendicular",
   "−1"
  ]
 },
 "rel": [
  "fn-linear-models",
  "fn-graph-reading",
  "el-linear-systems"
 ],
 "runs": [
  "예 1: y = -1 x + 3\n예 2: 수직 기울기 -3/2 , y절편 7 , 곱 -1",
  "C→F 기울기들: ['9/5', '9/5'] → 한 직선\nB 기울기들: ['5/2', '2'] → 아님"
 ]
}
);
