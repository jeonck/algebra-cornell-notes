/* 대수 코넬 노트 데이터 (fn4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-domain-range",
 "s": "fn",
 "area": "함수 개념",
 "title": "정의역과 치역",
 "kw": [
  "domain",
  "range",
  "interval notation",
  "implied domain",
  "excluded value",
  "radicand",
  "set-builder notation",
  "practical domain"
 ],
 "cues": [
  [
   "식으로 주어진 함수의 정의역(domain)을 구할 때 가장 먼저 확인하는 세 곳은?",
   "분모(0이 되면 안 됨), 짝수 근호의 안쪽 radicand(0 이상이어야 함), 로그의 진수(0보다 커야 함)다. 이 셋이 없으면 다항식처럼 정의역은 모든 실수 (−∞, ∞)이고, 여러 개가 있으면 조건을 모두 만족하는 교집합을 구한다."
  ],
  [
   "√(5 − x)는 x ≤ 5에서 정의되는데, 1/√(5 − x)는 왜 x < 5만 허용되나?",
   "근호 조건(5 − x ≥ 0)과 분모 조건(√(5 − x) ≠ 0)이 겹치기 때문이다. x = 5에서 근호 값이 0이 되어 분모가 0이 된다. 그래서 근호가 분모에 있으면 radicand > 0(엄격한 부등호)이 되고 정의역은 (−∞, 5)이다."
  ],
  [
   "f(x) = (x² − 4)/(x − 2)를 x + 2로 약분하기 전에 정의역을 정해야 하는 이유는?",
   "정의역은 원래 식이 정의되는 입력의 집합이고 약분은 x ≠ 2라는 전제 위에서만 성립하는 조작이다. 원래 f(2)는 0/0이라 정의되지 않으므로 정의역은 x ≠ 2이고, 그래프는 직선 y = x + 2에서 (2, 4)에 구멍(hole)이 뚫린 모양이다."
  ],
  [
   "그래프에서 치역(range)을 읽는 절차와 주의할 기호는?",
   "그래프를 y축으로 납작하게 눌렀을 때 생기는 그림자(투영)가 치역이다. 가장 낮은 y와 가장 높은 y를 찾고, 닫힌 점(closed dot)은 대괄호 [ ], 열린 점(open circle)은 소괄호 ( ), 끝없이 이어지는 화살표는 ∞로 쓴다. 정의역은 같은 방식으로 x축에 투영한다."
  ],
  [
   "interval notation을 쓸 때 규칙은? x ≥ 3 또는 x ≠ 2를 어떻게 쓰나?",
   "포함하면 [ ], 제외하면 ( )를 쓰고, ∞와 −∞는 수가 아니므로 항상 소괄호다. x ≥ 3은 [3, ∞), x ≠ 2인 모든 실수는 (−∞, 2) ∪ (2, ∞)처럼 합집합 기호 ∪로 잇는다. 작은 수를 왼쪽에 쓴다."
  ],
  [
   "식의 정의역(implied domain)과 응용 문제의 실제 정의역(practical domain)은 어떻게 다른가?",
   "식만 보면 모든 실수가 가능해도 문맥이 제한을 더한다. 시간·길이·깊이는 0 이상, 물건 개수는 정수, 장비의 측정 범위 안 등이다. 예를 들어 d(t) = 0.77t는 식으로는 모든 실수에서 정의되지만 왕복 시간이므로 실제 정의역은 t ≥ 0이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **정의역(domain)**: 함수에 넣을 수 있는 입력 x 전체. **치역(range)**: 실제로 나오는 출력 y 전체.\n- 식만 주어지고 정의역이 명시되지 않으면 \"식이 실수로 정의되는 모든 x\"를 정의역으로 본다(**implied domain**, 자연스러운 정의역).\n- 위험 지점은 세 곳: **분모 ≠ 0**, **짝수 근호 radicand ≥ 0**, **로그 진수 > 0**.\n- 미국 강의·시험은 답을 거의 항상 **interval notation**으로 요구한다(\"Write your answer in interval notation\"). 부등식으로 답하면 감점될 수 있으니 지시어를 확인하라.\n\n## 2. 원리: 왜 이 세 곳인가\n실수 체계 안에서 계산이 불가능한 연산은 사실상 세 가지뿐이다. 0으로 나누기(값이 없음), 음수의 짝수 제곱근(실수가 아님, 복소수 주제), 0 이하의 로그(지수 b^y가 0 이하가 될 수 없음, 로그 주제). 그래서 정의역 문제는 \"이 세 연산이 어디서 막히나?\"를 묻는 문제다.\n\n| 식의 모양 | 조건 | 예 | 정의역 |\n|---|---|---|---|\n| 다항식 | 없음 | 3x² − x + 7 | (−∞, ∞) |\n| 분모에 식 | 분모 ≠ 0 | (x + 1)/(x² − 9) | (−∞, −3) ∪ (−3, 3) ∪ (3, ∞) |\n| 짝수 근호 | radicand ≥ 0 | √(6 − 2x) | (−∞, 3] |\n| 홀수 근호 | 없음 | ∛(x − 8) | (−∞, ∞) |\n| 분모 속 짝수 근호 | radicand > 0 | 1/√(5 − x) | (−∞, 5) |\n| 로그 | 진수 > 0 | log(x − 1) | (1, ∞) |\n| 혼합 | 모든 조건의 교집합 | √(x + 3)/(x − 2) | [−3, 2) ∪ (2, ∞) |\n\n홀수 근호(∛)는 음수에도 실수 값이 있으므로 조건이 없다는 점이 자주 시험에 나온다.\n\n**치역**은 정의역보다 어렵다. 공식이 정해진 절차가 없고, 그래프의 모양(꼭짓점, 점근선, 끝 행동)을 알아야 한다. College Algebra에서 쓰는 방법:\n- 그래프(Desmos)를 그려 y축 투영을 읽는다.\n- 기본 함수의 치역을 알고 변환을 적용한다: x² → [0, ∞), √x → [0, ∞), 1/x → (−∞, 0) ∪ (0, ∞). 변환은 \"그래프 변환: 이동·대칭·늘림\" 주제.\n- 이차함수는 꼭짓점의 y값이 최소 또는 최대다: f(x) = x² − 4x + 1 = (x − 2)² − 3 → 치역 [−3, ∞). 상세는 \"이차함수: 표준형·꼭짓점·최대최소\" 주제.\n- y = f(x)를 x에 대해 풀었을 때 x가 존재하는 y의 범위를 찾는다(역함수 아이디어).\n\n## 3. 정의역 구하기 절차\n~~~text\n① 식에서 분모·짝수 근호·로그를 모두 표시\n② 각각 조건을 부등식/≠로 적기\n   분모: x − 2 ≠ 0 → x ≠ 2\n   근호: x + 3 ≥ 0 → x ≥ −3\n③ 부등식 풀기 (음수로 나누면 부등호 뒤집기!)\n④ 수직선에 모두 그려 교집합 구하기\n⑤ interval notation으로 쓰기: [−3, 2) ∪ (2, ∞)\n⑥ 경계값 하나를 넣어 검산 (x = −3 → 0/(−5) = 0 정의됨 ✓, x = 2 → 분모 0 ✗)\n~~~\n\n## 4. 표기 세 가지\n\n| 부등식 | interval notation | set-builder notation | 수직선 |\n|---|---|---|---|\n| −3 ≤ x < 2 | [−3, 2) | {x : −3 ≤ x < 2} | 닫힌 점 −3, 열린 점 2 |\n| x > 1 | (1, ∞) | {x : x > 1} | 열린 점 1, 오른쪽 화살표 |\n| x ≤ 3 | (−∞, 3] | {x : x ≤ 3} | 닫힌 점 3, 왼쪽 화살표 |\n| x ≠ 2 | (−∞, 2) ∪ (2, ∞) | {x : x ≠ 2} | 2에 구멍 |\n| 모든 실수 | (−∞, ∞) | ℝ | 전체 |\n\n한국 교과서는 {x : x ≠ 2} 같은 조건제시법을 많이 쓰지만, 미국 College Algebra는 interval notation이 기본이다. set-builder는 {x | x ≠ 2}처럼 세로 막대로 쓰기도 한다.\n\n## 5. 파이썬으로 검산\n정의역 판정을 코드로 하면 \"어디서 막히나\"가 분명해진다. 실수 범위에서 계산이 실패(ValueError, ZeroDivisionError)하는 입력을 찾는다.\n~~~python\nimport math\n\ndef f(x):\n    return math.sqrt(x + 3) / (x - 2)\n\ndef defined(func, x):\n    try:\n        func(x)\n        return True\n    except (ValueError, ZeroDivisionError):\n        return False\n\ntests = [-4, -3, 0, 1.99, 2, 2.01, 10]\nprint({x: defined(f, x) for x in tests})\n# 기대: [−3, 2) ∪ (2, ∞)\nassert [defined(f, x) for x in tests] == [False, True, True, True, False, True, True]\ng = lambda x: 1 / math.sqrt(5 - x)\nprint('g(5) 정의?', defined(g, 5), '/ g(4.99) 정의?', defined(g, 4.99))\n~~~\n치역은 촘촘한 표로 최솟값을 확인할 수 있다(증명이 아니라 감각 확인).\n~~~python\nfrom fractions import Fraction as F\nf = lambda x: x**2 - 4 * x + 1\nxs = [F(k, 10) for k in range(-50, 91)]\nys = [f(x) for x in xs]\nprint('표본 최솟값:', min(ys), '위치 x =', xs[ys.index(min(ys))])\nassert min(ys) == -3 and f(2) == -3          # (x − 2)² − 3 → 치역 [−3, ∞)\nassert all(f(x) == (x - 2)**2 - 3 for x in xs)\n~~~\n\n## 6. 흔한 실수와 함정\n- **근호가 분모에 있는데 ≥로 처리**: 1/√(5 − x)의 정의역을 (−∞, 5]로 씀. x = 5에서 분모가 0 → (−∞, 5).\n- **약분 후 정의역**: (x² − 4)/(x − 2)를 x + 2로 바꾸고 정의역을 모든 실수라 함. 원래 식 기준으로 x ≠ 2.\n- **∞에 대괄호**: [3, ∞]는 틀림. ∞는 도달하는 수가 아니므로 [3, ∞).\n- **부등호 방향**: 6 − 2x ≥ 0 → −2x ≥ −6 → x ≤ 3. 음수로 나눌 때 뒤집기를 놓쳐 x ≥ 3이라 씀.\n- **치역을 정의역처럼 답함**: y = x² + 1의 치역을 (−∞, ∞)로 씀. 출력은 1 이상 → [1, ∞).\n- **홀수 근호에도 조건을 붙임**: ∛(x − 8)에 x ≥ 8 조건을 붙이는 실수. ∛(−8) = −2로 실수다.\n- **분모 인수분해를 안 하고 한 값만 제외**: x² − 9 = 0의 해는 ±3 두 개.\n\n## 7. 초음파·의료 맥락\n- 깊이 함수 d(t) = 0.77t (mm, t는 μs)는 식만 보면 모든 실수가 정의역이지만 왕복 시간은 음수가 될 수 없다. 장비가 기다리는 최대 시간(가상의 예: 260 μs)까지로 정하면 practical domain은 [0, 260], 치역은 [0, 200.2] mm.\n- λ = c/f에서 f = 0은 정의역 밖이다. 물리적으로도 \"주파수 0인 파동\"은 의미가 없어 식의 제한과 문맥이 일치하는 예다.\n- 로그가 들어가는 데시벨 식 dB = 10·log₁₀(I₂/I₁)에서 세기의 비는 양수여야 한다. 이 정의역 조건은 \"로그 척도: 데시벨과 비율\" 주제로 이어진다.\n\n> 메타인지 포인트: 정의역 문제는 계산보다 \"빠뜨린 조건이 없나\"의 문제다. 식을 보고 세 위험 지점을 소리 내어 짚었는지, 근호가 분모에 있을 때 ≥가 >로 바뀌는 이유를 설명할 수 있는지, 답을 interval notation으로 썼고 경계값 하나를 대입해 검산했는지 점검하라.",
 "sum": "정의역(domain)은 함수에 넣을 수 있는 입력 전체로, 식에서는 분모 ≠ 0, 짝수 근호 radicand ≥ 0, 로그 진수 > 0 세 조건의 교집합으로 구하고 약분 전 원래 식 기준으로 정한다. 치역(range)은 출력 전체이며 그래프의 y축 투영, 기본 함수의 치역과 변환, 꼭짓점으로 찾는다. 답은 interval notation으로 쓰고(∞는 항상 소괄호), 응용 문제는 문맥이 정하는 practical domain을 함께 고려한다.",
 "terms": [
  {
   "en": "domain",
   "ko": "정의역",
   "d": "입력 가능한 x값 전체. \"Find the domain of f. Write your answer in interval notation.\""
  },
  {
   "en": "range",
   "ko": "치역",
   "d": "함수가 실제로 내는 출력 y값 전체"
  },
  {
   "en": "interval notation",
   "ko": "구간 표기",
   "d": "[a, b), (−∞, 3] 같은 표기. 미국 시험의 기본 답 형식"
  },
  {
   "en": "set-builder notation",
   "ko": "조건제시법",
   "d": "{x : x ≠ 2} 또는 {x | x ≠ 2}"
  },
  {
   "en": "implied domain",
   "ko": "자연스러운 정의역",
   "d": "정의역이 명시되지 않았을 때 식이 실수로 정의되는 모든 x. \"natural domain\"이라고도 함"
  },
  {
   "en": "practical domain",
   "ko": "실제(문맥상) 정의역",
   "d": "응용 문제에서 문맥(시간 ≥ 0 등)이 더하는 제한. \"reasonable domain\"이라고도 함"
  },
  {
   "en": "radicand",
   "ko": "근호 안의 식",
   "d": "√ 안에 있는 식. 짝수 근호면 radicand ≥ 0"
  },
  {
   "en": "excluded value",
   "ko": "제외값",
   "d": "분모를 0으로 만들어 정의역에서 빠지는 값"
  },
  {
   "en": "union",
   "ko": "합집합",
   "d": "∪ 기호. \"(−∞, 2) union (2, ∞)\"로 읽음"
  },
  {
   "en": "open circle / closed dot",
   "ko": "열린 점 / 닫힌 점",
   "d": "그래프에서 끝점 제외 / 포함. 구간의 ( )와 [ ]에 대응"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the domain of f(x) = (x + 1)/(x² − 9). Write your answer in interval notation.",
   "steps": [
    "① 분모 ≠ 0: x² − 9 ≠ 0",
    "② 인수분해: (x − 3)(x + 3) ≠ 0 → x ≠ 3, x ≠ −3",
    "③ 두 값을 뺀 모든 실수: (−∞, −3) ∪ (−3, 3) ∪ (3, ∞)"
   ],
   "ans": "(−∞, −3) ∪ (−3, 3) ∪ (3, ∞)",
   "py": "f = lambda x: (x + 1) / (x**2 - 9)\nbad = []\nfor x in range(-10, 11):\n    try:\n        f(x)\n    except ZeroDivisionError:\n        bad.append(x)\nassert bad == [-3, 3]\nprint('제외값:', bad)"
  },
  {
   "lvl": 1,
   "q": "Find the domain of g(x) = √(6 − 2x). Write your answer in interval notation.",
   "steps": [
    "① radicand ≥ 0: 6 − 2x ≥ 0",
    "② −2x ≥ −6",
    "③ −2로 나누며 부등호 뒤집기: x ≤ 3",
    "④ (−∞, 3]"
   ],
   "ans": "(−∞, 3]",
   "py": "import math\nok = [x for x in [-5, 0, 2.9, 3, 3.1, 5] if 6 - 2 * x >= 0]\nassert ok == [-5, 0, 2.9, 3]\nprint('정의되는 표본:', ok, '/ g(3) =', math.sqrt(6 - 2 * 3))"
  },
  {
   "lvl": 2,
   "q": "Find the domain of h(x) = √(x + 3)/(x − 2). Write your answer in interval notation.",
   "steps": [
    "① 근호: x + 3 ≥ 0 → x ≥ −3",
    "② 분모: x − 2 ≠ 0 → x ≠ 2",
    "③ 교집합: x ≥ −3 이면서 x ≠ 2",
    "④ [−3, 2) ∪ (2, ∞)",
    "⑤ 검산: h(−3) = 0/(−5) = 0 정의됨, h(2) 분모 0"
   ],
   "ans": "[−3, 2) ∪ (2, ∞)",
   "py": "import math\ndef h(x): return math.sqrt(x + 3) / (x - 2)\ndef ok(x):\n    try:\n        h(x); return True\n    except (ValueError, ZeroDivisionError):\n        return False\nassert [ok(x) for x in [-3.01, -3, 0, 2, 2.01]] == [False, True, True, False, True]\nprint('[-3, 2) U (2, inf) 확인')"
  },
  {
   "lvl": 2,
   "q": "Find the domain and range of f(x) = x² − 4x + 1.",
   "steps": [
    "① 다항식 → 정의역 (−∞, ∞)",
    "② 완전제곱: x² − 4x + 4 − 4 + 1 = (x − 2)² − 3",
    "③ (x − 2)² ≥ 0 이므로 f(x) ≥ −3, 등호는 x = 2",
    "④ 치역 [−3, ∞)"
   ],
   "ans": "Domain (−∞, ∞); Range [−3, ∞)",
   "py": "from fractions import Fraction as F\nf = lambda x: x**2 - 4 * x + 1\nxs = [F(k, 4) for k in range(-40, 60)]\nassert all(f(x) == (x - 2)**2 - 3 for x in xs)\nassert min(f(x) for x in xs) == -3 == f(2)\nprint('range [-3, inf)')"
  },
  {
   "lvl": 3,
   "q": "Find the domain of f(x) = log(x − 1) + √(4 − x). Write your answer in interval notation.",
   "steps": [
    "① 로그 진수 > 0: x − 1 > 0 → x > 1",
    "② radicand ≥ 0: 4 − x ≥ 0 → x ≤ 4",
    "③ 교집합: 1 < x ≤ 4",
    "④ (1, 4]",
    "⑤ 검산: x = 4 → log 3 + 0 정의됨, x = 1 → log 0 정의 안 됨"
   ],
   "ans": "(1, 4]",
   "py": "import math\ndef f(x): return math.log10(x - 1) + math.sqrt(4 - x)\ndef ok(x):\n    try:\n        f(x); return True\n    except ValueError:\n        return False\nassert [ok(x) for x in [1, 1.001, 2.5, 4, 4.001]] == [False, True, True, True, False]\nprint('(1, 4] 확인, f(4) =', round(f(4), 4))"
  },
  {
   "lvl": 3,
   "q": "(가상의 설정) An imaging system listens for echoes for at most 260 μs after each pulse. Depth is d(t) = 0.77t (mm), t in μs. State the practical domain and the range of d in interval notation, and give the maximum depth in cm.",
   "steps": [
    "① 식의 정의역은 모든 실수지만 시간은 0 이상: t ≥ 0",
    "② 최대 대기 시간: t ≤ 260 → practical domain [0, 260]",
    "③ d는 증가하는 일차함수 → 끝점에서 최소·최대",
    "④ d(0) = 0, d(260) = 0.77 × 260 = 200.2 mm",
    "⑤ 치역 [0, 200.2], 최대 깊이 ≈ 20.0 cm (13 μs 규칙: 260/13 = 20 ✓)"
   ],
   "ans": "Domain [0, 260]; Range [0, 200.2] mm; max depth ≈ 20.0 cm",
   "py": "import math\nd = lambda t: 0.77 * t\nassert d(0) == 0 and math.isclose(d(260), 200.2)\nassert math.isclose(d(260) / 10, 260 / 13, rel_tol=1e-3)\nprint(f'range [0, {d(260):.1f}] mm = {d(260)/10:.2f} cm')"
  }
 ],
 "traps": [
  {
   "wrong": "k(x) = 1/√(5 − x)의 정의역: 5 − x ≥ 0 → x ≤ 5 → (−∞, 5]",
   "why": "x = 5이면 √0 = 0이 분모가 되어 0으로 나누게 된다. 근호가 분모에 있으면 radicand > 0이어야 한다",
   "fix": "5 − x > 0 → x < 5 → (−∞, 5)",
   "py": "import math\ntry:\n    1 / math.sqrt(5 - 5)\n    ok5 = True\nexcept ZeroDivisionError:\n    ok5 = False\nassert not ok5\nprint('x = 5 는 정의역 밖')"
  },
  {
   "wrong": "f(x) = (x² − 4)/(x − 2) = x + 2 이므로 정의역은 (−∞, ∞)",
   "why": "정의역은 원래 식 기준이다. 약분은 x ≠ 2일 때만 성립하고, f(2)는 0/0이라 정의되지 않는다",
   "fix": "정의역 (−∞, 2) ∪ (2, ∞). 그래프는 y = x + 2에서 (2, 4)에 구멍(hole)",
   "py": "f = lambda x: (x**2 - 4) / (x - 2)\ntry:\n    f(2); ok = True\nexcept ZeroDivisionError:\n    ok = False\nassert not ok and f(3) == 5\nprint('x = 2 제외, 나머지에서는 x + 2 와 같음')"
  },
  {
   "wrong": "x ≥ 3을 interval notation으로: [3, ∞]",
   "why": "∞는 실수가 아니라 \"끝없이 커진다\"는 표시라 포함할 수 없다. 항상 소괄호",
   "fix": "[3, ∞)"
  },
  {
   "wrong": "g(x) = √(6 − 2x): 6 − 2x ≥ 0 → x ≥ 3 → [3, ∞)",
   "why": "−2로 나눌 때 부등호 방향을 뒤집지 않았다. x = 4를 넣으면 √(−2)가 되어 바로 모순",
   "fix": "−2x ≥ −6 → x ≤ 3 → (−∞, 3]",
   "py": "assert 6 - 2 * 4 < 0 and 6 - 2 * 0 >= 0\nprint('x = 4 는 불가, x = 0 은 가능 → (−∞, 3]')"
  },
  {
   "wrong": "y = x² + 1은 다항식이므로 치역도 (−∞, ∞)",
   "why": "다항식이라는 사실은 정의역에 대한 정보다. x² ≥ 0이므로 출력은 1 이상이다",
   "fix": "정의역 (−∞, ∞), 치역 [1, ∞)",
   "py": "assert min(x**2 + 1 for x in range(-100, 101)) == 1\nprint('range [1, inf)')"
  }
 ],
 "essay": {
  "q": "식으로 주어진 함수의 정의역(domain)을 구하는 원리와 절차를 설명하고, 분모·짝수 근호·로그가 섞인 예를 들어 interval notation으로 답하라. 치역(range)을 구하는 방법과 응용 문제의 practical domain도 함께 논하라.",
  "intro": "정의역은 실수 범위에서 계산이 막히는 세 연산, 즉 0으로 나누기·음수의 짝수 제곱근·0 이하의 로그를 피하는 입력 전체다.",
  "body": [
   "절차는 위험 지점 표시 → 조건 부등식 작성 → 풀기(음수로 나누면 부등호 반전) → 교집합 → interval notation → 경계값 검산이다.",
   "예: h(x) = √(x + 3)/(x − 2)는 x ≥ −3과 x ≠ 2의 교집합인 [−3, 2) ∪ (2, ∞)이고, 근호가 분모에 있으면 radicand > 0이 되어 1/√(5 − x)의 정의역은 (−∞, 5)이다.",
   "정의역은 약분 전 원래 식 기준이며 ∞는 항상 소괄호로 쓴다.",
   "치역은 그래프의 y축 투영, 기본 함수의 치역과 변환, 이차함수 꼭짓점으로 구한다. 예: x² − 4x + 1 = (x − 2)² − 3 → [−3, ∞).",
   "응용 문제에서는 시간·길이 ≥ 0 같은 문맥 제한이 practical domain을 정한다. d(t) = 0.77t는 t ≥ 0에서만 의미가 있다."
  ],
  "concl": "세 위험 지점을 빠짐없이 짚고, 표기 규칙을 지키고, 문맥 제한까지 반영하는 것이 정의역·치역 문제의 완성 기준이다.",
  "kw": [
   "domain",
   "range",
   "interval notation",
   "radicand",
   "분모",
   "교집합",
   "practical domain",
   "∞"
  ]
 },
 "rel": [
  "fn-function-concept",
  "fn-rational-expressions",
  "pe-rational-functions"
 ],
 "runs": [
  "{-4: False, -3: True, 0: True, 1.99: True, 2: False, 2.01: True, 10: True}\ng(5) 정의? False / g(4.99) 정의? True",
  "표본 최솟값: -3 위치 x = 2"
 ]
},
{
 "id": "fn-graph-reading",
 "s": "fn",
 "area": "함수 개념",
 "title": "그래프 읽기: 증감·극값·평균 변화율",
 "kw": [
  "increasing",
  "decreasing",
  "relative maximum",
  "relative minimum",
  "zero",
  "average rate of change",
  "secant line",
  "difference quotient"
 ],
 "cues": [
  [
   "평균 변화율(average rate of change) (f(b) − f(a))/(b − a)가 기하학적으로 무엇이며, 왜 그렇게 해석되나?",
   "그래프 위 두 점 (a, f(a)), (b, f(b))를 잇는 할선(secant line)의 기울기다. 분자는 출력의 변화 Δy, 분모는 입력의 변화 Δx이므로 직선의 기울기 공식과 같다. 단위는 (출력 단위)/(입력 단위)이다."
  ],
  [
   "\"Where is f increasing?\"라는 질문에 답의 형태는 무엇이어야 하나?",
   "y값이 아니라 x값의 구간(interval)으로 답한다. 왼쪽에서 오른쪽으로 갈 때 그래프가 올라가는 x 범위를 쓰며, 많은 미국 교재는 열린 구간(open interval)으로 쓴다. 예: increasing on (−∞, −1) ∪ (1, ∞)."
  ],
  [
   "relative maximum과 absolute maximum은 무엇이 다른가?",
   "relative(local) maximum은 그 근처의 점들보다 높은 봉우리의 y값이고, absolute maximum은 정의역 전체에서 가장 큰 y값이다. y = x³ − 3x는 x = −1에서 relative max 2를 갖지만 오른쪽으로 끝없이 올라가므로 absolute max는 없다."
  ],
  [
   "어떤 구간에서 평균 변화율이 0이라는 결과를 보고 내릴 수 있는 결론과 없는 결론은?",
   "구간 양 끝의 출력이 같다(f(a) = f(b))는 것만 확실하다. 그 사이에서 함수가 일정했다는 뜻은 아니며, 올라갔다 내려왔을 수 있다. 평균은 과정 정보를 지우므로 중간 모양은 그래프나 추가 값으로 확인해야 한다."
  ],
  [
   "f(x) = x²의 [1, 4]에서의 평균 변화율은? 같은 함수의 [−1, 1]에서는?",
   "[1, 4]: (16 − 1)/(4 − 1) = 5. [−1, 1]: (1 − 1)/2 = 0. 같은 함수라도 구간에 따라 평균 변화율이 다르며, 이것이 일차함수(어디서나 같은 기울기)와 비선형 함수의 차이다."
  ],
  [
   "\"zero of f\", \"root\", \"x-intercept\"는 어떻게 구별해 쓰나?",
   "zero of f는 f(x) = 0이 되는 입력값 x(수), root는 방정식 f(x) = 0의 해(같은 수를 방정식 관점에서 부른 말), x-intercept는 그래프가 x축과 만나는 점 (x, 0)이다. 실수 zero 하나마다 x-intercept 하나가 대응한다."
  ]
 ],
 "notes": "## 1. 한눈에\n그래프 읽기 문제는 \"무엇을 물으면 어떤 형태로 답하나\"를 정확히 아는 것이 절반이다.\n\n| 질문(영어) | 답의 형태 | y = x³ − 3x의 답 |\n|---|---|---|\n| Find f(2) | y값 하나 | f(2) = 2 |\n| Find the zeros of f | x값들 | 0, −√3, √3 |\n| Find the y-intercept | 점 (0, f(0)) | (0, 0) |\n| Where is f increasing? | x 구간 | (−∞, −1) ∪ (1, ∞) |\n| Where is f decreasing? | x 구간 | (−1, 1) |\n| Find the relative maximum | y값 (위치는 x) | 2, at x = −1 |\n| Find the relative minimum | y값 (위치는 x) | −2, at x = 1 |\n| Solve f(x) > 0 | x 구간 | (−√3, 0) ∪ (√3, ∞) |\n| Average rate of change on [0, 2] | 수(단위 포함) | 1 |\n\n이 표의 핵심: **증감·부호는 x 구간**, **극값은 y값**(어디서 생기는지는 x)으로 답한다.\n\n## 2. 원리\n**증가(increasing)**: 구간 안의 어떤 x₁ < x₂에 대해서도 f(x₁) < f(x₂). 그래프를 왼쪽에서 오른쪽으로 따라가며 올라가는 부분. 감소(decreasing)는 반대, 일정(constant)은 f(x₁) = f(x₂).\n\n**상대 극값(relative extrema)**: 증가에서 감소로 바뀌는 곳이 relative maximum, 감소에서 증가로 바뀌는 곳이 relative minimum. 그래서 극값은 증감 구간의 **경계**에 있다. College Algebra에서는 미적분 없이 그래프(Desmos)에서 꼭대기·바닥 점을 클릭해 읽는다. Desmos는 극값 점을 회색 점으로 표시해 준다.\n\n**평균 변화율(average rate of change)**\n~~~text\n평균 변화율 = (f(b) − f(a)) / (b − a) = Δy / Δx\n            = 두 점을 잇는 할선(secant line)의 기울기\n단위 = (출력 단위) / (입력 단위)   예: mm/μs, mg/L per hour\n~~~\n일차함수는 어느 구간에서나 평균 변화율이 기울기와 같다. 비선형 함수는 구간마다 다르다. 이 차이가 \"선형 모델이 맞는가\"를 판단하는 기준이 된다(상세는 \"데이터 모델링: 모델 선택과 회귀\" 주제).\n\n**차분몫(difference quotient)** (f(x + h) − f(x))/h는 [x, x + h]에서의 평균 변화율을 일반식으로 쓴 것이다. 계산 기법은 \"함수의 정의·표기·값 구하기\" 주제에서 다뤘고, 여기서는 의미가 중요하다: h를 작게 하면 할선이 점점 접선에 가까워진다.\n\n| 구분 | 일차함수 f(x) = 3x + 1 | 이차함수 f(x) = x² |\n|---|---|---|\n| [0, 1] 평균 변화율 | 3 | 1 |\n| [1, 2] 평균 변화율 | 3 | 3 |\n| [2, 3] 평균 변화율 | 3 | 5 |\n| 차분몫 | 3 | 2x + h |\n| 해석 | 변화가 일정 | 변화 자체가 커짐 |\n\n## 3. 그래프 읽기 절차\n~~~text\n① 축의 눈금·단위 확인 (한 칸이 1인가 2인가?)\n② 정의역 경계, 열린/닫힌 점 확인\n③ zeros(x축 교점), y-intercept 표시\n④ 봉우리·골짜기 표시 → 극값 (x, y) 기록\n⑤ 극값 x를 경계로 증가·감소 구간 나누기 (x 구간으로)\n⑥ 평균 변화율은 두 점의 y를 읽어 Δy/Δx\n⑦ 영어 질문의 답 형태(값/구간/점) 대조\n~~~\n\n## 4. 파이썬으로 검산\n그래프 대신 값 표를 만들고, 이웃한 값의 차이 부호로 증가·감소와 극값을 찾는다(촘촘한 표본으로 보는 수치 확인).\n~~~python\nf = lambda x: x**3 - 3 * x\nxs = [k / 100 for k in range(-250, 251)]\nys = [f(x) for x in xs]\nturns = []\nfor i in range(1, len(xs) - 1):\n    if ys[i - 1] < ys[i] > ys[i + 1]:\n        turns.append(('rel max', xs[i], round(ys[i], 4)))\n    if ys[i - 1] > ys[i] < ys[i + 1]:\n        turns.append(('rel min', xs[i], round(ys[i], 4)))\nprint(turns)\nassert turns == [('rel max', -1.0, 2.0), ('rel min', 1.0, -2.0)]\nfor x in [-2, -1, 0, 1, 2]:\n    print(f'x = {x:>2}: f(x) = {f(x):>3}')\n~~~\n평균 변화율 함수 하나로 여러 구간을 비교하면 일차·비선형의 차이가 바로 보인다.\n~~~python\nfrom fractions import Fraction as F\ndef arc(f, a, b):\n    return F(f(b) - f(a), b - a)\nlin = lambda x: 3 * x + 1\nsq = lambda x: x**2\nprint('일차:', [str(arc(lin, a, a + 1)) for a in range(3)])\nprint('이차:', [str(arc(sq, a, a + 1)) for a in range(3)])\nassert [arc(sq, a, a + 1) for a in range(3)] == [1, 3, 5]\nassert arc(lambda x: x**3 - 3 * x, 0, 2) == 1\n~~~\n\n## 5. 흔한 실수와 함정\n- **증가 구간을 y값으로 답함**: y = x³ − 3x를 \"(−2, 2)에서 감소\"라고 y 범위로 씀. 정답은 x 구간 (−1, 1).\n- **극값을 x로 답함**: \"relative maximum is −1\"이라고 위치를 답함. 극값은 y값 2, 위치가 x = −1. 시험에서 \"at x = \" 지시를 잘 읽을 것.\n- **평균 변화율 분자·분모 뒤집기**: (b − a)/(f(b) − f(a))로 계산. Δy가 분자다.\n- **평균 변화율 0 = 일정하다고 결론**: 양 끝 값이 같다는 뜻일 뿐, 중간에 봉우리가 있을 수 있다.\n- **눈금 확인 생략**: 한 칸이 2나 0.5인데 1로 읽음. 축 숫자를 먼저 본다.\n- **zero를 하나만 찾음**: f(0) = 0을 보고 끝냄. x³ − 3x = x(x² − 3) = 0 → 0, ±√3.\n- **열린 점의 값을 그 점의 함수값으로 읽음**: 열린 점(open circle)은 그 값이 아니다. 같은 x의 닫힌 점을 찾아야 한다.\n\n## 6. 초음파·의료 맥락\n- 왕복 시간과 깊이의 관계 t(d) = 13d (t는 μs, d는 cm)는 일차함수라 어느 구간에서도 평균 변화율이 13 μs/cm이다. 단위까지 붙여 \"깊이 1 cm 늘 때마다 왕복 시간 13 μs 증가\"로 해석하는 것이 영어 word problem의 \"interpret\" 지시에 대한 모범 답이다.\n- 시간에 따라 변하는 양의 가상의 농도 모델(예: C(t) = 20t/(t² + 4))에서는 평균 변화율이 0이어도 중간에 최대가 있을 수 있다. 평균만 보고 과정을 판단하면 안 된다는 메타인지 교훈이다(이 수치는 가상의 예로, 실제 약물 정보가 아님).\n\n> 메타인지 포인트: 그래프 문제에서 틀리는 이유는 대개 계산이 아니라 \"답의 형태\"다. 문제를 읽고 답이 x값인지, y값인지, 구간인지, 점인지 먼저 말해 보라. 평균 변화율은 단위를 붙여 한 문장으로 해석할 수 있는지, 그리고 평균이 지우는 정보가 무엇인지 설명할 수 있는지로 이해도를 점검한다.",
 "sum": "그래프 읽기의 핵심은 답의 형태로, 증가·감소(increasing/decreasing)와 부호는 x 구간, relative maximum/minimum은 y값(위치는 x), zero는 f(x) = 0인 x값으로 답한다. 평균 변화율(average rate of change) (f(b) − f(a))/(b − a)는 할선(secant line)의 기울기이며 단위는 출력/입력이다. 일차함수는 평균 변화율이 일정하고 비선형 함수는 구간마다 다르며, 평균 변화율 0은 양 끝 값이 같다는 뜻일 뿐이다.",
 "terms": [
  {
   "en": "increasing / decreasing",
   "ko": "증가 / 감소",
   "d": "왼쪽에서 오른쪽으로 갈 때 그래프가 올라감/내려감. 답은 x 구간으로"
  },
  {
   "en": "constant",
   "ko": "일정",
   "d": "구간에서 출력이 변하지 않음. 수평선 모양"
  },
  {
   "en": "relative maximum",
   "ko": "극댓값",
   "d": "근처보다 높은 봉우리의 y값. \"local maximum\"이라고도 함. extrema(EK-struh-muh)는 극값의 복수"
  },
  {
   "en": "relative minimum",
   "ko": "극솟값",
   "d": "근처보다 낮은 골짜기의 y값. \"local minimum\""
  },
  {
   "en": "absolute maximum",
   "ko": "최댓값",
   "d": "정의역 전체에서 가장 큰 y값. 없을 수도 있음"
  },
  {
   "en": "zero (of a function)",
   "ko": "함수의 영점",
   "d": "f(x) = 0이 되는 x값. root, x-intercept와 연결"
  },
  {
   "en": "x-intercept",
   "ko": "x절편",
   "d": "그래프가 x축과 만나는 점 (x, 0)"
  },
  {
   "en": "average rate of change",
   "ko": "평균 변화율",
   "d": "(f(b) − f(a))/(b − a). \"Find the average rate of change from x = 1 to x = 3\""
  },
  {
   "en": "secant line",
   "ko": "할선",
   "d": "그래프 위 두 점을 잇는 직선. 기울기 = 평균 변화율. 발음 SEE-kant"
  },
  {
   "en": "difference quotient",
   "ko": "차분몫",
   "d": "(f(x + h) − f(x))/h. [x, x + h]의 평균 변화율"
  },
  {
   "en": "interpret",
   "ko": "해석하다",
   "d": "\"Interpret the slope\": 단위를 붙여 문맥 속 의미를 문장으로 설명"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the average rate of change of f(x) = x³ − 3x from x = 0 to x = 2.",
   "steps": [
    "① f(0) = 0, f(2) = 8 − 6 = 2",
    "② Δy/Δx = (2 − 0)/(2 − 0)",
    "③ = 1"
   ],
   "ans": "1",
   "py": "f = lambda x: x**3 - 3 * x\narc = (f(2) - f(0)) / (2 - 0)\nassert arc == 1\nprint('ARC =', arc)"
  },
  {
   "lvl": 2,
   "q": "Use a graphing utility (Desmos) to graph f(x) = x³ − 3x. Find the intervals on which f is increasing and decreasing. Use interval notation.",
   "steps": [
    "① 그래프에서 봉우리 (−1, 2), 골짜기 (1, −2) 확인",
    "② 극값의 x를 경계로 나누기: x = −1, x = 1",
    "③ 왼쪽 끝 → −1: 올라감, −1 → 1: 내려감, 1 → 오른쪽: 올라감",
    "④ increasing (−∞, −1) ∪ (1, ∞), decreasing (−1, 1)  (답은 x 구간)"
   ],
   "ans": "Increasing on (−∞, −1) ∪ (1, ∞); decreasing on (−1, 1)",
   "py": "f = lambda x: x**3 - 3 * x\ndef inc(a, b, n=200):\n    xs = [a + (b - a) * k / n for k in range(n + 1)]\n    return all(f(xs[i]) < f(xs[i + 1]) for i in range(n))\ndef dec(a, b, n=200):\n    xs = [a + (b - a) * k / n for k in range(n + 1)]\n    return all(f(xs[i]) > f(xs[i + 1]) for i in range(n))\nassert inc(-5, -1) and dec(-1, 1) and inc(1, 5)\nprint('inc (-inf,-1)U(1,inf), dec (-1,1) 표본 확인')"
  },
  {
   "lvl": 2,
   "q": "For f(x) = x³ − 3x, find the relative maximum and relative minimum values and where they occur.",
   "steps": [
    "① 증가 → 감소 경계 x = −1: f(−1) = −1 + 3 = 2 → relative max 2",
    "② 감소 → 증가 경계 x = 1: f(1) = 1 − 3 = −2 → relative min −2",
    "③ 극값은 y값, 위치는 x값으로 구분해 쓰기",
    "④ 끝 행동이 ±∞라 absolute max/min은 없음"
   ],
   "ans": "Relative maximum 2 at x = −1; relative minimum −2 at x = 1",
   "py": "f = lambda x: x**3 - 3 * x\nassert f(-1) == 2 and f(1) == -2\neps = 0.01\nassert f(-1) > f(-1 - eps) and f(-1) > f(-1 + eps)\nassert f(1) < f(1 - eps) and f(1) < f(1 + eps)\nprint('rel max 2 at x=-1, rel min -2 at x=1')"
  },
  {
   "lvl": 2,
   "q": "The round-trip time for an echo is t(d) = 13d, where d is depth in cm and t is in μs. Find the average rate of change of t from d = 2 to d = 6 and interpret it with units.",
   "steps": [
    "① t(2) = 26 μs, t(6) = 78 μs",
    "② (78 − 26)/(6 − 2) = 52/4 = 13",
    "③ 단위: μs/cm",
    "④ 해석: 깊이가 1 cm 늘 때마다 왕복 시간이 평균 13 μs 늘어난다(일차함수라 어느 구간이든 같음)"
   ],
   "ans": "13 μs/cm: each additional cm of depth adds 13 μs of round-trip time",
   "py": "t = lambda d: 13 * d\narc = (t(6) - t(2)) / (6 - 2)\nassert arc == 13\nassert all((t(b) - t(a)) / (b - a) == 13 for a, b in [(0, 1), (3, 10), (1, 2)])\nprint('ARC =', arc, 'μs/cm')"
  },
  {
   "lvl": 3,
   "q": "Find and simplify the difference quotient (f(x + h) − f(x))/h, h ≠ 0, for f(x) = 1/x. Then use it to find the average rate of change on [1, 2].",
   "steps": [
    "① f(x + h) − f(x) = 1/(x + h) − 1/x",
    "② 통분: (x − (x + h))/(x(x + h)) = −h/(x(x + h))",
    "③ h로 나누기: −1/(x(x + h))",
    "④ x = 1, h = 1: −1/(1·2) = −1/2",
    "⑤ 검산: (f(2) − f(1))/1 = 1/2 − 1 = −1/2 ✓"
   ],
   "ans": "−1/(x(x + h)); average rate of change on [1, 2] is −1/2",
   "py": "from fractions import Fraction as F\nf = lambda x: F(1) / x\nfor x in [F(1), F(2), F(-3), F(1, 2)]:\n    for h in [F(1), F(1, 5), F(-1, 4)]:\n        assert (f(x + h) - f(x)) / h == -1 / (x * (x + h))\nassert (f(2) - f(1)) / 1 == F(-1, 2)\nprint('DQ = -1/(x(x+h)), ARC[1,2] = -1/2')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A concentration model is C(t) = 20t/(t² + 4) mg/L, t in hours. (a) Find the average rate of change of C from t = 1 to t = 4. (b) Does this mean C stayed constant? Evaluate C(2) to justify.",
   "steps": [
    "① C(1) = 20/5 = 4, C(4) = 80/20 = 4",
    "② (4 − 4)/(4 − 1) = 0 mg/L per hour",
    "③ C(2) = 40/8 = 5 > 4",
    "④ 중간에 올라갔다 내려옴 → 일정하지 않음. 평균 변화율 0은 양 끝 값이 같다는 뜻뿐"
   ],
   "ans": "(a) 0 mg/L per hour   (b) No; C(2) = 5, so C rose and then fell",
   "py": "from fractions import Fraction as F\nC = lambda t: F(20 * t, t**2 + 4)\nassert (C(4) - C(1)) / (4 - 1) == 0\nassert C(2) == 5 and C(2) > C(1)\nprint('ARC = 0, but C(2) =', C(2))"
  }
 ],
 "traps": [
  {
   "wrong": "y = x³ − 3x의 그래프는 y가 2에서 −2로 내려가므로 \"(−2, 2)에서 감소\"",
   "why": "증가·감소 구간은 입력 x의 구간으로 쓴다. (−2, 2)는 그 부분의 y 범위다",
   "fix": "decreasing on (−1, 1) — x = −1에서 x = 1까지",
   "py": "f = lambda x: x**3 - 3 * x\nxs = [-1 + k / 100 for k in range(201)]\nassert all(f(xs[i]) > f(xs[i + 1]) for i in range(200))\nprint('x 구간 (−1, 1)에서 감소')"
  },
  {
   "wrong": "f(x) = x³ − 3x의 relative maximum은 −1이다",
   "why": "−1은 극대가 생기는 위치(x값)다. 극댓값(relative maximum value)은 그 점의 y값이다",
   "fix": "relative maximum은 2이며 x = −1에서 생긴다. 점으로는 (−1, 2)",
   "py": "assert (-1)**3 - 3 * (-1) == 2\nprint('rel max value 2 at x = -1')"
  },
  {
   "wrong": "f(x) = x²의 [1, 3] 평균 변화율 = (3 − 1)/(9 − 1) = 1/4",
   "why": "분자·분모를 뒤집었다. 평균 변화율은 출력의 변화(Δy)를 입력의 변화(Δx)로 나눈 것",
   "fix": "(9 − 1)/(3 − 1) = 4",
   "py": "assert (3**2 - 1**2) / (3 - 1) == 4\nprint('ARC = 4')"
  },
  {
   "wrong": "[1, 4]에서 평균 변화율이 0이므로 이 구간에서 함수는 일정(constant)하다",
   "why": "평균 변화율 0은 f(1) = f(4)라는 뜻일 뿐 중간 모양을 알려 주지 않는다",
   "fix": "중간 값을 확인해야 한다. 예: C(t) = 20t/(t² + 4)는 C(1) = C(4) = 4지만 C(2) = 5로 일정하지 않음",
   "py": "from fractions import Fraction as F\nC = lambda t: F(20 * t, t**2 + 4)\nassert C(1) == C(4) == 4 and C(2) == 5\nprint('끝 값은 같지만 중간은 다름')"
  },
  {
   "wrong": "f(x) = x³ − 3x: f(0) = 0이므로 zero는 x = 0 하나",
   "why": "zero를 그래프나 대입으로 하나 찾고 멈췄다. f(x) = 0을 끝까지 풀어야 한다",
   "fix": "x(x² − 3) = 0 → x = 0, x = √3, x = −√3 (세 개)",
   "py": "import math\nf = lambda x: x**3 - 3 * x\nfor z in [0, math.sqrt(3), -math.sqrt(3)]:\n    assert math.isclose(f(z), 0, abs_tol=1e-12)\nprint('zeros: 0, ±√3')"
  }
 ],
 "essay": {
  "q": "그래프에서 증가·감소 구간, 상대 극값, 영점을 읽을 때 각각 답이 어떤 형태여야 하는지 설명하고, 평균 변화율(average rate of change)의 기하학적 의미와 해석 방법, 그리고 평균 변화율로 알 수 없는 정보를 예를 들어 논하라.",
  "intro": "그래프 읽기 문제는 계산보다 무엇을 x로, 무엇을 y로 답하는지를 정확히 구분하는 것이 핵심이다.",
  "body": [
   "증가·감소(increasing/decreasing)는 왼쪽에서 오른쪽으로 갈 때의 변화를 보는 것이라 x 구간으로 답한다. y = x³ − 3x는 (−∞, −1) ∪ (1, ∞)에서 증가, (−1, 1)에서 감소한다.",
   "relative maximum/minimum은 증감이 바뀌는 경계에서 생기며 값은 y로, 위치는 x로 쓴다. 위 함수는 x = −1에서 극댓값 2, x = 1에서 극솟값 −2를 갖는다. zero는 f(x) = 0인 x값이다.",
   "평균 변화율 (f(b) − f(a))/(b − a)는 두 점을 잇는 할선(secant line)의 기울기이며 단위는 출력/입력이다. t(d) = 13d이면 13 μs/cm로, 깊이 1 cm당 왕복 시간 13 μs 증가라고 해석한다.",
   "평균 변화율은 양 끝 값만 쓰므로 중간 과정을 지운다. C(t) = 20t/(t² + 4)는 [1, 4]에서 평균 변화율이 0이지만 C(2) = 5로 중간에 최대가 있다."
  ],
  "concl": "답의 형태를 먼저 정하고, 평균 변화율을 단위와 함께 해석하며, 평균이 숨기는 정보를 의식하는 것이 그래프 읽기의 메타인지다.",
  "kw": [
   "increasing",
   "relative maximum",
   "zero",
   "average rate of change",
   "secant",
   "단위",
   "interval",
   "x값"
  ]
 },
 "rel": [
  "fn-function-concept",
  "fn-lines",
  "pe-poly-graphs"
 ],
 "runs": [
  "[('rel max', -1.0, 2.0), ('rel min', 1.0, -2.0)]\nx = -2: f(x) =  -2\nx = -1: f(x) =   2\nx =  0: f(x) =   0\nx =  1: f(x) =  -2\nx =  2: f(x) =   2",
  "일차: ['3', '3', '3']\n이차: ['1', '3', '5']"
 ]
},
{
 "id": "fn-piecewise-abs",
 "s": "fn",
 "area": "함수 개념",
 "title": "구간별 정의 함수와 절댓값 함수",
 "kw": [
  "piecewise-defined function",
  "absolute value function",
  "vertex",
  "step function",
  "greatest integer function",
  "open circle",
  "closed dot",
  "continuous"
 ],
 "cues": [
  [
   "구간별 정의 함수(piecewise-defined function)의 값을 구할 때 첫 수는?",
   "식을 계산하기 전에 입력이 어느 조건(구간)에 속하는지 먼저 정한다. 특히 경계값에서는 ≤, <, ≥ 중 어느 조각에 등호가 붙어 있는지 확인한다. 예: x < 2와 x ≥ 2로 나뉘면 f(2)는 두 번째 조각으로 계산한다."
  ],
  [
   "|x|를 구간별로 쓰면 x < 0일 때 왜 −x인가?",
   "절댓값은 0에서의 거리라 항상 0 이상이어야 한다. x가 음수이면 −x는 양수가 되므로 |x| = −x이다. 예: |−5| = −(−5) = 5. 그래서 |x| = x (x ≥ 0), −x (x < 0)이고, 일반적으로 |x| = √(x²)이다."
  ],
  [
   "구간별 정의 함수에서 조건 구간이 겹치면 왜 문제가 되나? 그래프의 열린 점·닫힌 점은 무엇을 뜻하나?",
   "두 조각이 같은 x를 포함하면서 다른 값을 주면 한 입력에 출력이 둘이 되어 함수가 아니다. 닫힌 점(closed dot)은 그 끝값이 해당 조각에 포함됨, 열린 점(open circle)은 제외됨을 뜻하며, 같은 x에 닫힌 점은 하나만 있어야 한다."
  ],
  [
   "y = a|x − h| + k의 그래프를 그릴 때 첫 수는?",
   "꼭짓점(vertex) (h, k)를 찍고 a의 부호로 방향을 정한다(a > 0이면 V, a < 0이면 뒤집힌 V). 그다음 꼭짓점에서 오른쪽으로 1칸 갈 때 a만큼 오르내리는 두 반직선을 그린다. h는 괄호 안의 부호와 반대 방향 이동이다."
  ],
  [
   "greatest integer function ⟦x⟧로 ⟦2.7⟧, ⟦−2.3⟧, ⟦5⟧를 구하면?",
   "⟦x⟧는 x 이하의 가장 큰 정수(floor)다. ⟦2.7⟧ = 2, ⟦5⟧ = 5, ⟦−2.3⟧ = −3이다. 음수에서 소수 부분을 버리면 −2가 되어 틀리며, 수직선에서 왼쪽 정수로 내려간다고 생각해야 한다."
  ],
  [
   "\"piecewise-defined\", \"open circle\", \"jump\"는 무슨 뜻이며, 절댓값을 거리로 읽는 |a − b|는 응용에서 어떻게 쓰이나?",
   "piecewise-defined는 구간마다 다른 식으로 정의된 함수, open circle은 그 점 제외, jump는 경계에서 그래프가 끊겨 뛰는 것(불연속)이다. |a − b|는 수직선에서 a와 b 사이의 거리라 측정값과 기준값의 오차(error), 허용 범위(tolerance)를 나타낼 때 쓴다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **구간별 정의 함수(piecewise-defined function)**: 입력 구간마다 다른 식을 쓰는 하나의 함수. 요금표, 세율 구간, 배송비처럼 현실 규칙이 대개 이 모양이다.\n- **절댓값 함수(absolute value function)** f(x) = |x|는 두 조각짜리 piecewise 함수의 대표다: x ≥ 0이면 x, x < 0이면 −x.\n- **계단 함수(step function)**: 구간마다 값이 일정하고 경계에서 뛰는 함수. 대표가 **greatest integer function** ⟦x⟧ (floor, x 이하 최대 정수). 교재·계산기에 따라 ⟦x⟧, [x], int(x), floor(x)로 쓴다.\n- 핵심 기술 세 가지: 값 구하기(어느 조각?), 그래프(경계의 열린/닫힌 점), 절댓값을 piecewise로 바꾸기.\n\n## 2. 원리\n**왜 하나의 함수인가?** 각 입력이 정확히 한 조각에만 속하면 출력이 하나로 정해지므로 함수의 정의를 만족한다. 조건들이 정의역을 **겹치지 않게, 빠짐없이** 나누는지가 핵심이다.\n\n~~~text\nf(x) = { x² − 1,   x < 2\n       { 3x − 1,   x ≥ 2\nf(−3): −3 < 2 → 첫 조각 → 9 − 1 = 8\nf(2):  2 ≥ 2  → 둘째 조각 → 6 − 1 = 5   (첫 조각에 넣으면 3: 오답)\nf(5):  5 ≥ 2  → 둘째 조각 → 14\n~~~\n\n**경계에서의 모양**: 왼쪽 조각을 경계까지 연장한 값과 오른쪽 조각의 경계값이 같으면 그래프가 이어지고(연속, continuous), 다르면 뛴다(jump). 위 예에서 x → 2 왼쪽 값은 2² − 1 = 3, 오른쪽 값은 5 → 높이 2만큼 jump. 그래프에서는 (2, 3)이 열린 점, (2, 5)가 닫힌 점이다.\n\n**절댓값 = 거리**: |x|는 0에서 x까지의 거리, |x − a|는 a에서 x까지의 거리. 그래서 |x − 3| = 2는 \"3에서 거리 2\" → x = 1 또는 5. 이 거리 해석은 \"일차·복합·절댓값 방정식과 부등식\" 주제의 허용 오차 문제로 이어진다.\n\n| 함수 | 조각별 표현 | 꼭짓점 | 치역 |\n|---|---|---|---|\n| 절댓값 x | x (x ≥ 0), −x (x < 0) | (0, 0) | [0, ∞) |\n| 절댓값 (x − 3) | x − 3 (x ≥ 3), −x + 3 (x < 3) | (3, 0) | [0, ∞) |\n| 절댓값 (2x − 6) | 2x − 6 (x ≥ 3), −2x + 6 (x < 3) | (3, 0) | [0, ∞) |\n| −2·절댓값 (x + 1) + 4 | −2x + 2 (x ≥ −1), 2x + 6 (x < −1) | (−1, 4) | (−∞, 4] |\n\n절댓값 안의 식이 0이 되는 x가 조각을 나누는 경계이자 꼭짓점의 x좌표다.\n\n**y = a|x − h| + k 읽기**: 꼭짓점 (h, k), a > 0이면 위로 열린 V(최솟값 k), a < 0이면 아래로 열린 V(최댓값 k), 기울기는 오른쪽 반직선 a, 왼쪽 반직선 −a. 이동·늘림의 일반 규칙은 \"그래프 변환: 이동·대칭·늘림\" 주제.\n\n**계단 함수**\n\n| x | 2.7 | 2 | 0.4 | −0.4 | −2.3 |\n|---|---|---|---|---|---|\n| ⟦x⟧ (floor) | 2 | 2 | 0 | −1 | −3 |\n| 올림 ⌈x⌉ (ceiling) | 3 | 2 | 1 | 0 | −2 |\n\n\"1시간 또는 그 일부마다 요금\" 같은 문장은 올림(ceiling)이 필요하다. ⌈x⌉ = −⟦−x⟧ 관계로 floor만 있는 교재에서도 표현할 수 있다.\n\n## 3. 그래프 그리기 절차\n~~~text\n① 경계값을 수직 점선으로 표시해 정의역을 조각으로 나눈다\n② 각 조각의 식을 \"그 구간 안에서만\" 그린다 (직선이면 두 점)\n③ 경계에서 각 조각의 값을 계산하고 등호 유무로 ● 또는 ○\n④ 같은 x에 ●가 둘이면 → 함수 아님 (조건 겹침 오류)\n⑤ 경계 양쪽 값 비교 → 이어짐(continuous) 또는 jump\n⑥ Desmos로 확인: y = {x < 2: x^2 − 1, x ≥ 2: 3x − 1}\n~~~\nDesmos는 중괄호 조건 문법으로 piecewise를 그대로 입력할 수 있다. 시험 문항에 Desmos 링크가 있으면 이렇게 확인하라.\n\n## 4. 파이썬으로 검산\n파이썬의 if/elif가 곧 piecewise 함수다. 경계값과 jump를 표로 확인한다.\n~~~python\ndef f(x):\n    if x < 2:\n        return x**2 - 1\n    return 3 * x - 1\n\nfor x in [-3, 1.9, 1.999, 2, 2.001, 5]:\n    print(f'f({x}) = {f(x):.3f}')\nassert f(-3) == 8 and f(2) == 5 and f(5) == 14\nleft = 2**2 - 1          # 왼쪽 조각을 x = 2까지 연장한 값\nprint('jump 크기:', f(2) - left)\nassert f(2) - left == 2\n~~~\n절댓값의 piecewise 표현, 꼭짓점, floor·ceiling을 확인한다.\n~~~python\nimport math\ng = lambda x: -2 * abs(x + 1) + 4\ng_piece = lambda x: -2 * x + 2 if x >= -1 else 2 * x + 6\nxs = [k / 4 for k in range(-20, 21)]\nassert all(g(x) == g_piece(x) for x in xs)\nassert max(g(x) for x in xs) == 4 == g(-1)      # 꼭짓점 (−1, 4)\nassert all(abs(x) == math.sqrt(x**2) for x in xs)\nprint('x-intercepts:', [x for x in xs if g(x) == 0])\nprint('floor:', [math.floor(v) for v in (2.7, -0.4, -2.3)], 'ceil:', [math.ceil(v) for v in (2.7, -0.4, -2.3)])\n~~~\n\n## 5. 흔한 실수와 함정\n- **경계값을 엉뚱한 조각에**: x < 2, x ≥ 2로 나뉠 때 f(2)를 첫 조각으로 계산. 등호가 붙은 쪽을 쓴다.\n- **꼭짓점 이동 방향**: y = |x − 3|을 왼쪽으로 3 이동이라 함. x − 3 = 0인 x = 3이 꼭짓점 → 오른쪽.\n- **절댓값을 분배**: |−3 + 1| = |−3| + |1| = 4라고 계산. 안을 먼저: |−2| = 2. 일반적으로 |a + b| ≤ |a| + |b| (삼각부등식)이고 같지 않을 수 있다.\n- **음수의 floor**: ⟦−2.3⟧ = −2라고 함. x 이하 최대 정수는 −3.\n- **조건 구간 겹침**: x ≤ 2에서 x + 1, x ≥ 2에서 2x로 정의 → x = 2에서 3과 4 두 출력. 함수가 아니다. 경계는 한쪽에만 등호.\n- **열린 점의 값을 함수값으로**: 그래프에서 ○의 높이를 f(경계)로 읽음. ●가 있는 쪽이 함수값.\n- **|−x| = x라고 단정**: x = −4이면 |−x| = 4 ≠ −4. 항상 성립하는 것은 |−x| = |x|.\n\n## 6. 초음파·의료 맥락\n- 측정 오차는 절댓값으로 쓴다: 기준 깊이가 40.0 mm인 테스트 팬텀(예시 값)에서 측정값 m의 오차 E(m) = |m − 40.0|. 오차 0.6 mm인 측정값은 39.4 mm 또는 40.6 mm로 둘이다(거리 해석).\n- 요금·과금 규칙(가상의 예: 주차 요금 \"첫 1시간 3달러, 이후 1시간 또는 그 일부마다 2달러\")은 계단 함수다. word problem에서 \"or any fraction thereof\", \"or part of an hour\"가 나오면 올림(ceiling) 신호다.\n- 장비 설정이 구간마다 다른 규칙을 따르는 경우도 같은 사고방식(입력 구간 → 규칙 선택)으로 읽을 수 있지만, 구체적 장비 규칙은 해당 과목에서 배운다.\n\n> 메타인지 포인트: piecewise 문제의 실수는 거의 경계에서 난다. 값을 구하기 전에 \"이 입력은 어느 조각인가, 경계 등호는 어디 붙었나\"를 먼저 말했는지, 절댓값 식을 보면 안이 0이 되는 점(꼭짓점·경계)을 바로 찾는지, 음수의 floor를 수직선 왼쪽으로 내려가며 구하는지 스스로 점검하라.",
 "sum": "구간별 정의 함수(piecewise-defined function)는 입력 구간마다 다른 식을 쓰는 하나의 함수로, 값을 구할 때는 입력이 속한 조각과 경계의 등호를 먼저 확인하고 그래프에서는 열린 점·닫힌 점으로 포함 여부를 표시한다. 절댓값 함수 |x|는 x ≥ 0이면 x, x < 0이면 −x인 두 조각 함수이며 y = a|x − h| + k의 꼭짓점(vertex)은 (h, k)이고 |a − b|는 거리·오차를 뜻한다. 계단 함수 ⟦x⟧는 x 이하 최대 정수(floor)라 ⟦−2.3⟧ = −3이다.",
 "terms": [
  {
   "en": "piecewise-defined function",
   "ko": "구간별 정의 함수",
   "d": "구간마다 다른 식으로 정의된 함수. 줄여서 \"piecewise function\""
  },
  {
   "en": "absolute value function",
   "ko": "절댓값 함수",
   "d": "f(x) = |x|. 그래프는 V자. \"abs(x)\"로 입력하는 계산기도 있음"
  },
  {
   "en": "vertex",
   "ko": "꼭짓점",
   "d": "V자 그래프의 꺾이는 점 (h, k). 복수형 vertices(VER-tih-seez)"
  },
  {
   "en": "step function",
   "ko": "계단 함수",
   "d": "구간마다 일정한 값을 갖고 경계에서 뛰는 함수"
  },
  {
   "en": "greatest integer function",
   "ko": "최대 정수 함수",
   "d": "⟦x⟧ = x 이하 최대 정수. floor function과 같음"
  },
  {
   "en": "ceiling function",
   "ko": "올림 함수",
   "d": "⌈x⌉ = x 이상 최소 정수. \"or any part of\"가 나오는 요금 문제"
  },
  {
   "en": "open circle",
   "ko": "열린 점",
   "d": "그래프에서 그 점은 제외(○). 구간의 소괄호에 대응"
  },
  {
   "en": "closed dot",
   "ko": "닫힌 점",
   "d": "그래프에서 그 점은 포함(●). \"solid dot\", \"filled circle\"이라고도 함"
  },
  {
   "en": "continuous",
   "ko": "연속",
   "d": "그래프가 끊기지 않고 이어짐. 경계에서 끊기면 discontinuous, \"jump\""
  },
  {
   "en": "tolerance",
   "ko": "허용 오차",
   "d": "측정값이 기준값에서 벗어나도 되는 범위. 절댓값 부등식으로 표현"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Let f(x) = { x² − 1 if x < 2;  3x − 1 if x ≥ 2 }. Evaluate f(−3), f(2), and f(5).",
   "steps": [
    "① f(−3): −3 < 2 → 첫 조각: 9 − 1 = 8",
    "② f(2): 2 ≥ 2 → 둘째 조각: 6 − 1 = 5",
    "③ f(5): 5 ≥ 2 → 둘째 조각: 15 − 1 = 14"
   ],
   "ans": "f(−3) = 8, f(2) = 5, f(5) = 14",
   "py": "def f(x):\n    return x**2 - 1 if x < 2 else 3 * x - 1\nassert (f(-3), f(2), f(5)) == (8, 5, 14)\nprint(f(-3), f(2), f(5))"
  },
  {
   "lvl": 2,
   "q": "Let f(x) = { −x + 1 if x ≤ 0;  2 if 0 < x < 3;  x − 1 if x ≥ 3 }. Find f(0), f(1), and f(3). Is the graph connected (no jump) at x = 0? At x = 3?",
   "steps": [
    "① f(0): x ≤ 0 조각 → 1",
    "② f(1): 0 < x < 3 조각 → 2",
    "③ f(3): x ≥ 3 조각 → 2",
    "④ x = 0: 왼쪽 값 1, 오른쪽 조각 값 2 → jump (끊김)",
    "⑤ x = 3: 왼쪽 조각 값 2, f(3) = 2 → 이어짐"
   ],
   "ans": "f(0) = 1, f(1) = 2, f(3) = 2; jump at x = 0, connected at x = 3",
   "py": "def f(x):\n    if x <= 0:\n        return -x + 1\n    if x < 3:\n        return 2\n    return x - 1\nassert (f(0), f(1), f(3)) == (1, 2, 2)\neps = 1e-9\nassert abs(f(0) - f(eps)) > 0.5          # x = 0 에서 jump\nassert abs(f(3 - eps) - f(3)) < 1e-6     # x = 3 에서 이어짐\nprint('f(0)=1, f(1)=2, f(3)=2')"
  },
  {
   "lvl": 2,
   "q": "Write g(x) = |2x − 6| as a piecewise-defined function.",
   "steps": [
    "① 경계: 2x − 6 = 0 → x = 3",
    "② x ≥ 3이면 안이 0 이상 → 2x − 6",
    "③ x < 3이면 안이 음수 → −(2x − 6) = −2x + 6",
    "④ g(x) = { 2x − 6 if x ≥ 3; −2x + 6 if x < 3 }"
   ],
   "ans": "g(x) = 2x − 6 if x ≥ 3; −2x + 6 if x < 3",
   "py": "g = lambda x: abs(2 * x - 6)\ngp = lambda x: 2 * x - 6 if x >= 3 else -2 * x + 6\nassert all(g(k / 4) == gp(k / 4) for k in range(-40, 41))\nprint('piecewise 표현 일치')"
  },
  {
   "lvl": 2,
   "q": "For f(x) = −2|x + 1| + 4, find the vertex, the direction the graph opens, the x-intercepts, and the range.",
   "steps": [
    "① 꼭짓점: x + 1 = 0 → x = −1, y = 4 → (−1, 4)",
    "② a = −2 < 0 → 아래로 열린 V (최댓값 4)",
    "③ x절편: −2|x + 1| + 4 = 0 → |x + 1| = 2 → x + 1 = ±2",
    "④ x = 1, x = −3",
    "⑤ 치역 (−∞, 4]"
   ],
   "ans": "Vertex (−1, 4); opens down; x-intercepts (−3, 0) and (1, 0); range (−∞, 4]",
   "py": "f = lambda x: -2 * abs(x + 1) + 4\nassert f(-1) == 4 and f(1) == 0 and f(-3) == 0\nxs = [k / 10 for k in range(-100, 101)]\nassert max(f(x) for x in xs) == 4\nprint('vertex (-1, 4), zeros -3, 1')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A parking garage charges $3 for the first hour (or any part of it) and $2 for each additional hour or part of an hour. (a) Write the cost C(t) for 0 < t ≤ 24 using the ceiling function. (b) Find C(1), C(1.25), and C(2.5).",
   "steps": [
    "① \"or part of an hour\" → 올림(ceiling) 신호",
    "② 첫 1시간 $3, 나머지 시간 t − 1을 올림해 $2씩: C(t) = 3 + 2⌈t − 1⌉",
    "③ C(1) = 3 + 2⌈0⌉ = 3",
    "④ C(1.25) = 3 + 2⌈0.25⌉ = 5",
    "⑤ C(2.5) = 3 + 2⌈1.5⌉ = 3 + 4 = 7"
   ],
   "ans": "C(t) = 3 + 2⌈t − 1⌉; C(1) = $3, C(1.25) = $5, C(2.5) = $7",
   "py": "import math\nC = lambda t: 3 + 2 * math.ceil(t - 1)\nassert (C(1), C(1.25), C(2.5)) == (3, 5, 7)\nassert C(0.5) == 3 and C(2) == 5\nprint('C(1)=3, C(1.25)=5, C(2.5)=7')"
  },
  {
   "lvl": 3,
   "q": "(예시 값) A test phantom has a reference depth of 40.0 mm. The measurement error is E(m) = |m − 40.0|, where m is the measured depth in mm. (a) Write E as a piecewise function. (b) Find all m with E(m) = 0.6.",
   "steps": [
    "① 경계: m − 40.0 = 0 → m = 40.0",
    "② E(m) = { m − 40.0 if m ≥ 40.0; 40.0 − m if m < 40.0 }",
    "③ |m − 40.0| = 0.6 → m − 40.0 = 0.6 또는 −0.6",
    "④ m = 40.6 또는 m = 39.4 (40.0에서 거리 0.6인 두 점)"
   ],
   "ans": "(a) E(m) = m − 40.0 if m ≥ 40.0; 40.0 − m if m < 40.0   (b) m = 39.4 or 40.6 mm",
   "py": "from fractions import Fraction as F\nE = lambda m: abs(m - F(400, 10))\nsols = [F(406, 10), F(394, 10)]\nassert all(E(m) == F(6, 10) for m in sols)\nprint('m =', [float(m) for m in sols])"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = { x² − 1 if x < 2; 3x − 1 if x ≥ 2 }에서 f(2) = 2² − 1 = 3",
   "why": "x = 2는 x < 2를 만족하지 않는다. 등호가 붙은 둘째 조각(x ≥ 2)에 넣어야 한다. 3은 그래프의 열린 점 높이",
   "fix": "f(2) = 3(2) − 1 = 5",
   "py": "f = lambda x: x**2 - 1 if x < 2 else 3 * x - 1\nassert f(2) == 5\nprint('f(2) = 5')"
  },
  {
   "wrong": "y = |x − 3|의 그래프는 y = |x|를 왼쪽으로 3만큼 이동한 것이고 꼭짓점은 (−3, 0)",
   "why": "괄호 안이 0이 되는 x가 꼭짓점이다. x − 3 = 0 → x = 3이므로 오른쪽 이동",
   "fix": "꼭짓점 (3, 0), 오른쪽으로 3 이동",
   "py": "f = lambda x: abs(x - 3)\nassert f(3) == 0 and f(-3) == 6\nprint('vertex (3, 0)')"
  },
  {
   "wrong": "|−3 + 1| = |−3| + |1| = 3 + 1 = 4",
   "why": "절댓값은 덧셈에 분배되지 않는다. 안을 먼저 계산해야 한다. 일반적으로 |a + b| ≤ |a| + |b|",
   "fix": "|−3 + 1| = |−2| = 2",
   "py": "assert abs(-3 + 1) == 2 and abs(-3) + abs(1) == 4\nprint('|−2| = 2')"
  },
  {
   "wrong": "⟦−2.3⟧ = −2 (소수 부분을 버림)",
   "why": "greatest integer는 x 이하의 가장 큰 정수다. −2는 −2.3보다 크므로 조건을 어긴다. 소수점 버림은 양수에서만 floor와 같다",
   "fix": "⟦−2.3⟧ = −3",
   "py": "import math\nassert math.floor(-2.3) == -3 and int(-2.3) == -2\nprint('floor(-2.3) = -3, int() 버림은 -2 (다름)')"
  },
  {
   "wrong": "f(x) = { x + 1 if x ≤ 2; 2x if x ≥ 2 }는 구간별 정의 함수다",
   "why": "x = 2가 두 조건에 모두 속하고 값이 3과 4로 다르다. 한 입력에 출력이 둘이라 함수가 아니다",
   "fix": "경계는 한쪽에만 등호: 예 { x + 1 if x ≤ 2; 2x if x > 2 }",
   "py": "vals = {2 + 1, 2 * 2}\nassert len(vals) == 2\nprint('x = 2 에서 출력', sorted(vals), '→ 함수 아님')"
  }
 ],
 "essay": {
  "q": "구간별 정의 함수(piecewise-defined function)가 하나의 함수가 되기 위한 조건을 설명하고, 값 구하기와 그래프 그리기에서 경계 처리 방법을 예와 함께 제시하라. 절댓값 함수를 piecewise로 바꾸는 원리와 거리로서의 해석, 계단 함수의 함정도 논하라.",
  "intro": "구간별 정의 함수는 입력 구간마다 다른 식을 쓰지만, 각 입력이 정확히 한 조각에만 속하면 출력이 하나로 정해지므로 하나의 함수다.",
  "body": [
   "조건들은 정의역을 겹치지 않게 빠짐없이 나눠야 하며, 경계값은 등호가 붙은 조각 하나에만 속한다. 겹치면 한 입력에 출력이 둘이 되어 함수가 아니다.",
   "값을 구할 때는 입력이 어느 조각인지부터 정한다. f(x) = { x² − 1 (x < 2), 3x − 1 (x ≥ 2) }에서 f(2) = 5이며, 그래프에서는 (2, 3)이 열린 점(open circle), (2, 5)가 닫힌 점(closed dot)이고 높이 2의 jump가 있다.",
   "|x|는 거리라 항상 0 이상이므로 x < 0이면 −x로 쓴다. |2x − 6|은 안이 0이 되는 x = 3을 경계로 나누며, y = a|x − h| + k의 꼭짓점(vertex)은 (h, k)다.",
   "|m − 40.0| = 0.6처럼 절댓값을 거리로 읽으면 해가 기준값 양쪽 두 개(39.4, 40.6)라는 것이 바로 보인다.",
   "계단 함수 ⟦x⟧는 x 이하 최대 정수(floor)라 ⟦−2.3⟧ = −3이며, \"or part of an hour\" 같은 요금 문장은 올림(ceiling)이 필요하다."
  ],
  "concl": "경계의 등호와 열린·닫힌 점을 먼저 확인하고 절댓값은 안이 0이 되는 점에서 나누는 습관이 이 주제의 실수를 막는다.",
  "kw": [
   "piecewise",
   "boundary",
   "open circle",
   "closed dot",
   "vertex",
   "absolute value",
   "greatest integer",
   "거리"
  ]
 },
 "rel": [
  "fn-function-concept",
  "fn-transformations",
  "pe-linear-abs-inequalities"
 ],
 "runs": [
  "f(-3) = 8.000\nf(1.9) = 2.610\nf(1.999) = 2.996\nf(2) = 5.000\nf(2.001) = 5.003\nf(5) = 14.000\njump 크기: 2",
  "x-intercepts: [-3.0, 1.0]\nfloor: [2, -1, -3] ceil: [3, 0, -2]"
 ]
}
);
