/* 대수 코넬 노트 데이터 (fn3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-linear-equations",
 "s": "fn",
 "area": "기초 대수",
 "title": "일차방정식과 공식 변형",
 "kw": [
  "linear equation",
  "equivalent equation",
  "identity",
  "contradiction",
  "conditional equation",
  "literal equation",
  "clear fractions",
  "solve for"
 ],
 "cues": [
  [
   "분수나 소수 계수가 섞인 일차방정식(linear equation)을 보면 첫 수는 무엇이고, 왜 그 조작은 외근 걱정이 없나?",
   "양변에 분모들의 LCD(소수면 10의 거듭제곱)를 곱해 계수를 정수로 만든다(clear fractions). 곱하는 값이 0이 아닌 상수이므로 동치 변형(equivalent equation)이고 해집합이 바뀌지 않는다. 분모에 변수가 있는 유리방정식과는 이 점이 다르다."
  ],
  [
   "공식을 한 변수로 정리(literal equation, \"solve for h\")할 때 대상 변수가 두 항 이상에 흩어져 있으면 어떻게 하나?",
   "대상 변수가 든 항을 모두 한쪽으로, 나머지를 반대쪽으로 모은 뒤 대상 변수로 묶어(factor out) 그 계수로 나눈다. 예: S = 2πr² + 2πrh 에서 h = (S − 2πr²)/(2πr). 나누는 식이 0이 아니라는 조건이 숨어 있다."
  ],
  [
   "양변에 같은 수를 더하거나 0이 아닌 같은 수를 곱해도 해집합이 바뀌지 않는 이유는? 0을 곱하면 왜 안 되나?",
   "이 조작들은 역연산(빼기, 같은 수로 나누기)으로 정확히 되돌릴 수 있어서, 새 방정식을 만족하는 값과 원래 방정식을 만족하는 값이 같다(동치). 0을 곱하면 0 = 0이 되어 되돌릴 수 없고 모든 수가 해처럼 보이게 된다. 같은 이유로 변수가 든 식으로 양변을 나누면 해를 잃을 수 있다."
  ],
  [
   "항등식(identity), 모순 방정식(contradiction), 조건 방정식(conditional equation)은 풀이 끝에서 어떤 모양으로 구별되고 해집합은 어떻게 쓰나?",
   "변수가 모두 소거되어 0 = 0처럼 참인 문장이 남으면 identity로 해집합은 모든 실수 (−∞, ∞), 0 = 5처럼 거짓이 남으면 contradiction으로 해집합은 ∅(no solution)이다. x = 4처럼 값 하나가 남으면 conditional equation이다."
  ],
  [
   "d = ct/2를 t에 대해 정리하고, c = 1.54 mm/μs일 때 깊이 77 mm 반사체의 왕복 시간을 구하면?",
   "양변에 2를 곱하고 c로 나누어 t = 2d/c. t = 2·77/1.54 = 100 μs. 13 μs 규칙(1 cm당 왕복 13 μs)으로 7.7 × 13 ≈ 100 μs라 검산된다."
  ],
  [
   "미국 문제 지시어 \"Solve\", \"Simplify\", \"Evaluate\", \"Solve for t\"는 각각 무엇을 요구하나?",
   "Solve는 등호가 있는 방정식의 해(값 또는 해집합)를 구하라는 뜻, Simplify는 등호 없는 식(expression)을 간단히 하라는 뜻이라 \"x = ...\"로 답하면 안 된다. Evaluate는 주어진 값을 대입해 수를 구하라는 뜻, Solve for t는 t를 나머지 문자로 나타내라는 literal equation 지시다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **일차방정식(linear equation in one variable)**: ax + b = 0 (a ≠ 0) 꼴로 정리되는 방정식. 해는 x = −b/a 하나.\n- 핵심 도구는 **동치 변형(equivalent equations)**: 해집합을 바꾸지 않는 조작만 써서 x = (수) 모양까지 간다.\n- 끝 모양이 세 가지: 값 하나(conditional), 0 = 0(identity, 모든 실수), 0 = 5(contradiction, ∅).\n- **공식 변형(literal equation)**은 같은 절차를 문자에 적용한 것. 초음파 물리에서 c = fλ, d = ct/2를 원하는 변수로 정리하는 데 그대로 쓴다.\n\n## 2. 원리: 어떤 조작이 해집합을 지키나\n방정식을 푼다는 것은 \"이 문장을 참으로 만드는 x의 집합\"을 찾는 일이다. 조작 후의 문장이 원래 문장과 **같은 x에서만 참**이면 안전하다. 되돌릴 수 있는(가역) 조작이 그런 조작이다.\n\n| 조작 | 동치인가 | 이유·주의 |\n|---|---|---|\n| 양변에 같은 수·식 더하기·빼기 | 예 | 빼기로 되돌릴 수 있음 |\n| 양변에 0이 아닌 상수 곱하기·나누기 | 예 | 같은 수로 나누어 되돌림 |\n| 양변에 0 곱하기 | 아니오 | 0 = 0이 되어 정보 소실 |\n| 양변을 변수 x로 나누기 | 아니오 | x = 0인 해를 잃을 수 있음 |\n| 양변에 변수가 든 식 곱하기 | 조건부 | 그 식이 0이 되는 값에서 외근 가능(유리방정식 주제) |\n| 양변 제곱 | 아니오 | 외근 가능(근호 방정식 주제) |\n\n일차방정식에서는 앞의 두 줄만 쓰면 된다. 분수 계수를 없애려고 LCD 6, 12 같은 **상수**를 곱하는 것은 안전하다. 분모에 x가 있으면 이야기가 달라지는데, 상세는 \"유리방정식과 외근\" 주제.\n\n## 3. 풀이 절차 (표준 5단계)\n~~~text\n① 괄호 풀기(distribute) — 앞의 부호까지 함께 분배: −2(x − 3) = −2x + 6\n② 분수·소수 없애기 — 양변의 \"모든 항\"에 LCD 곱하기 (상수항 포함)\n③ 변수 항은 한쪽, 상수항은 반대쪽으로 모으기\n④ 계수로 나누기 → x = 값  (또는 0 = 0 / 0 = 5 판정)\n⑤ 원래 식에 대입해 검산 (정리한 식이 아니라 \"원래\" 식)\n~~~\n예: (x + 2)/3 − (x − 1)/4 = 2 → LCD 12를 곱하면 4(x + 2) − 3(x − 1) = 24. 둘째 분수 앞의 빼기가 **분자 전체**에 걸린다는 것이 핵심: 4x + 8 − 3x + 3 = 24 → x = 13.\n\n소수 계수는 10, 100을 곱해 정수로 만든다: 0.05x + 0.08(2000 − x) = 130 → 양변 × 100 → 5x + 8(2000 − x) = 13000 → x = 1000.\n\n## 4. 공식 변형(literal equations)\n대상 변수만 \"미지수\"로 보고 나머지 문자는 상수처럼 다룬다. 절차는 같다: 대상 변수 항 모으기 → 묶기 → 나누기.\n\n| 공식 | 정리 대상 | 결과 | 숨은 조건 |\n|---|---|---|---|\n| c = fλ | λ | λ = c/f | f ≠ 0 |\n| d = ct/2 | t | t = 2d/c | c ≠ 0 |\n| P = 2l + 2w | w | w = (P − 2l)/2 | 없음 |\n| A = (1/2)h(b₁ + b₂) | h | h = 2A/(b₁ + b₂) | b₁ + b₂ ≠ 0 |\n| S = 2πr² + 2πrh | h | h = (S − 2πr²)/(2πr) | r ≠ 0 |\n| ax + b = cx + d | x | x = (d − b)/(a − c) | a ≠ c |\n\n마지막 줄이 일반형이다. a = c이면 x 항이 사라지고 b = d인지에 따라 identity 또는 contradiction이 된다. 즉 \"세 가지 끝 모양\"은 a − c가 0인지 아닌지로 갈린다.\n\n## 5. 파이썬으로 검산\n분수 계수 방정식은 Fraction으로 정확히 확인하고, 일반해 x = (d − b)/(a − c)로 세 가지 경우를 분류해 본다.\n~~~python\nfrom fractions import Fraction as F\n\ndef lhs(x): return F(x + 2, 3) - F(x - 1, 4)\nprint('x = 13 검산:', lhs(13), '== 2 ?', lhs(13) == 2)\n\ndef classify(a, b, c, d):\n    # ax + b = cx + d\n    if a != c:\n        return 'conditional', F(d - b, a - c)\n    return ('identity (−∞, ∞)' if b == d else 'contradiction ∅'), None\n\nfor eq in [(3, -15, 2, 7), (6, -12, 6, -12), (2, 2, 2, 5)]:   # 3x − 15 = 2x + 7 등\n    kind, val = classify(*eq)\n    print(eq, '→', kind, '' if val is None else f'x = {val}')\nassert classify(3, -15, 2, 7) == ('conditional', 22)\n~~~\n공식 변형은 숫자를 넣어 양쪽이 같은 값을 주는지 보면 검산이 된다.\n~~~python\nimport math\nc = 1.54            # mm/μs, 연부조직 평균 음속\nd = 77.0            # mm\nt = 2 * d / c       # t = 2d/c\nprint(f't = {t:.1f} μs, 13 μs 규칙: {d / 10 * 13:.1f} μs')\nassert math.isclose(c * t / 2, d)        # 원래 공식 d = ct/2 로 되돌아감\nS, r = 100.0, 2.0\nh = (S - 2 * math.pi * r**2) / (2 * math.pi * r)\nassert math.isclose(2 * math.pi * r**2 + 2 * math.pi * r * h, S)\nprint(f'h = {h:.4f}')\n~~~\n\n## 6. 흔한 실수와 함정\n- **음수 분배**: 7 − 2(x − 3)를 7 − 2x − 6으로 쓰는 실수. −2가 −3에도 곱해져 +6.\n- **LCD를 일부 항에만 곱하기**: x/2 + 3 = x/3에 6을 곱하면서 3에는 안 곱함. \"양변 전체\"는 상수항까지다.\n- **분수 앞 빼기의 범위**: −(x − 1)/4를 −x/4 − 1/4로 쓰는 실수. 분자 전체에 부호가 걸린다.\n- **0 = 0을 \"x = 0\"으로 착각**: 변수가 사라지고 참이 남으면 해는 모든 실수.\n- **양변을 x로 나누기**: 3x = 5x를 3 = 5로 만들어 \"해 없음\"이라 답함. 실제 해는 x = 0.\n- **공식 변형에서 더하기 항을 먼저 나눔**: A = (1/2)h(b₁ + b₂)에서 h = 2A − b₁ − b₂로 쓰는 실수. (b₁ + b₂)는 h에 곱해져 있으므로 나눠야 한다.\n- **검산을 정리한 식에 함**: 정리 과정의 실수를 그대로 통과시킨다. 반드시 원래 식에 대입.\n\n## 7. 초음파·의료 맥락\n- 펄스-에코 거리 방정식 d = ct/2(왕복이라 2로 나눔)는 대표적인 literal equation이다. 장비가 t를 재고 d를 계산한다. c = 1.54 mm/μs를 넣으면 d = 0.77t (mm, t는 μs).\n- c = fλ를 λ = c/f로 정리하면 주파수가 높을수록 파장이 짧다는 반비례 관계가 식에서 바로 보인다. 상세는 \"초음파 물리 공식의 대수: c=fλ·거리 방정식·펄스\" 주제.\n- 단위가 섞이면 정리는 맞아도 답이 틀린다. 공식 변형 후 단위 환산은 \"단위 환산·비율·비례식·백분율\" 주제.\n\n> 메타인지 포인트: \"일차방정식은 쉽다\"는 느낌이 가장 큰 함정이다. 틀리는 지점은 거의 항상 분배 부호, LCD 누락, 0 = 0 해석 세 곳이다. 문제를 푼 뒤 \"원래 식 대입 검산을 했나?\", \"끝 모양이 세 가지 중 무엇이었나?\"를 스스로 묻고, 공식 변형은 숫자를 넣어 되돌려 보는 습관으로 점검하라.",
 "sum": "일차방정식은 해집합을 바꾸지 않는 동치 변형(equivalent equation)만으로 x = 값까지 가는 과정이며, 분수·소수 계수는 0이 아닌 상수 LCD를 곱해 없애도 안전하다. 변수가 사라지면 0 = 0은 identity(모든 실수), 0 = 5는 contradiction(∅)이다. literal equation은 대상 변수 항을 모아 묶고 나누는 같은 절차로, d = ct/2 → t = 2d/c처럼 초음파 공식 정리에 쓰인다.",
 "terms": [
  {
   "en": "linear equation",
   "ko": "일차방정식",
   "d": "ax + b = 0 (a ≠ 0) 꼴로 정리되는 방정식. \"linear equation in one variable\"이라고도 함"
  },
  {
   "en": "equivalent equations",
   "ko": "동치 방정식",
   "d": "해집합이 같은 방정식들. 풀이의 각 단계는 equivalent equation을 만드는 과정"
  },
  {
   "en": "identity",
   "ko": "항등식",
   "d": "모든 실수에서 참인 방정식. 해집합 (−∞, ∞) 또는 \"all real numbers\"로 답함"
  },
  {
   "en": "contradiction",
   "ko": "모순 방정식",
   "d": "어떤 값에서도 거짓인 방정식. 답은 \"no solution\" 또는 ∅ (empty set)"
  },
  {
   "en": "conditional equation",
   "ko": "조건 방정식",
   "d": "특정 값에서만 참인 방정식. 보통의 일차방정식"
  },
  {
   "en": "literal equation",
   "ko": "문자 방정식(공식)",
   "d": "문자가 여럿인 방정식. \"Solve the formula for w\"처럼 한 문자로 정리하라는 문제로 나옴"
  },
  {
   "en": "distribute",
   "ko": "분배하다",
   "d": "a(b + c) = ab + ac. \"distributive property\"; 음수 분배 실수가 가장 흔함"
  },
  {
   "en": "LCD (least common denominator)",
   "ko": "최소공통분모",
   "d": "분수 계수를 없앨 때 양변에 곱하는 값. \"clear the fractions\"와 함께 나옴"
  },
  {
   "en": "coefficient",
   "ko": "계수",
   "d": "변수 앞에 곱해진 수. 발음 koh-uh-FISH-uhnt"
  },
  {
   "en": "solution set",
   "ko": "해집합",
   "d": "방정식을 참으로 만드는 값 전체. {13}, ∅, (−∞, ∞)처럼 씀"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve: 5(x − 3) − 2x = 2x + 7",
   "steps": [
    "① 분배: 5x − 15 − 2x = 2x + 7",
    "② 정리: 3x − 15 = 2x + 7",
    "③ 이항: 3x − 2x = 7 + 15 → x = 22",
    "④ 검산: 5(19) − 44 = 51, 2(22) + 7 = 51 ✓"
   ],
   "ans": "x = 22",
   "py": "x = 22\nassert 5 * (x - 3) - 2 * x == 2 * x + 7\nprint('x =', x, '검산 통과')"
  },
  {
   "lvl": 2,
   "q": "Solve: (x + 2)/3 − (x − 1)/4 = 2",
   "steps": [
    "① LCD = 12, 모든 항에 곱하기: 4(x + 2) − 3(x − 1) = 24",
    "② 분배(빼기는 분자 전체에): 4x + 8 − 3x + 3 = 24",
    "③ x + 11 = 24 → x = 13",
    "④ 검산: 15/3 − 12/4 = 5 − 3 = 2 ✓"
   ],
   "ans": "x = 13",
   "py": "from fractions import Fraction as F\nx = 13\nassert F(x + 2, 3) - F(x - 1, 4) == 2\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "Solve: 0.05x + 0.08(2000 − x) = 130",
   "steps": [
    "① 양변 × 100: 5x + 8(2000 − x) = 13000",
    "② 분배: 5x + 16000 − 8x = 13000",
    "③ −3x = −3000 → x = 1000",
    "④ 검산: 0.05(1000) + 0.08(1000) = 50 + 80 = 130 ✓"
   ],
   "ans": "x = 1000",
   "py": "from fractions import Fraction as F\nx = 1000\nassert F(5, 100) * x + F(8, 100) * (2000 - x) == 130\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "Solve the formula for h: S = 2πr² + 2πrh",
   "steps": [
    "① h가 든 항만 남기기: S − 2πr² = 2πrh",
    "② h의 계수 2πr로 나누기: h = (S − 2πr²)/(2πr)",
    "③ 조건: r ≠ 0",
    "④ 검산: r = 2, S = 100을 넣어 h를 구하고 원래 식에 되돌려 넣기"
   ],
   "ans": "h = (S − 2πr²)/(2πr), r ≠ 0",
   "py": "import math\nfor S, r in [(100.0, 2.0), (50.0, 1.5), (300.0, 4.0)]:\n    h = (S - 2 * math.pi * r**2) / (2 * math.pi * r)\n    assert math.isclose(2 * math.pi * r**2 + 2 * math.pi * r * h, S)\nprint('h 공식 검산 통과')"
  },
  {
   "lvl": 3,
   "q": "The range equation is d = ct/2. Solve it for t, then find the round-trip time for a reflector 7.0 cm deep in soft tissue (c = 1.54 mm/μs). Round to the nearest microsecond.",
   "steps": [
    "① 양변 × 2: 2d = ct",
    "② 양변 ÷ c: t = 2d/c",
    "③ 단위 맞추기: d = 7.0 cm = 70 mm",
    "④ t = 2(70)/1.54 = 90.909… μs",
    "⑤ 반올림: 91 μs (13 μs 규칙: 7 × 13 = 91 ✓)"
   ],
   "ans": "t = 2d/c, t ≈ 91 μs",
   "py": "import math\nc, d = 1.54, 70.0\nt = 2 * d / c\nassert round(t) == 91\nassert math.isclose(c * t / 2, d)\nprint(f't = {t:.3f} μs ≈ {round(t)} μs')"
  },
  {
   "lvl": 3,
   "q": "Classify each equation as an identity, a contradiction, or a conditional equation, and give the solution set: (a) 3(2x − 4) − 6x = −12   (b) 2(x + 1) = 2x + 5",
   "steps": [
    "(a) ① 6x − 12 − 6x = −12 → −12 = −12 (참)",
    "(a) ② 변수가 사라지고 참 → identity, 해집합 (−∞, ∞)",
    "(b) ③ 2x + 2 = 2x + 5 → 2 = 5 (거짓)",
    "(b) ④ contradiction, 해집합 ∅"
   ],
   "ans": "(a) identity, (−∞, ∞)   (b) contradiction, ∅",
   "py": "for x in range(-100, 101):\n    assert 3 * (2 * x - 4) - 6 * x == -12      # (a) 모든 x에서 참\n    assert 2 * (x + 1) != 2 * x + 5            # (b) 어떤 x에서도 거짓\nprint('(a) identity, (b) contradiction')"
  }
 ],
 "traps": [
  {
   "wrong": "7 − 2(x − 3) = 5 → 7 − 2x − 6 = 5 → 1 − 2x = 5 → x = −2",
   "why": "−2를 분배할 때 −3에도 곱해야 하는데 부호를 놓쳤다. (−2)(−3) = +6",
   "fix": "7 − 2x + 6 = 5 → 13 − 2x = 5 → x = 4. 검산: 7 − 2(1) = 5 ✓",
   "py": "x = 4\nassert 7 - 2 * (x - 3) == 5\nprint('x =', x)"
  },
  {
   "wrong": "x/2 + 3 = x/3 → 양변 × 6: 3x + 3 = 2x → x = −3",
   "why": "상수항 3에 6을 곱하지 않았다. \"양변에 곱한다\"는 것은 모든 항에 곱한다는 뜻",
   "fix": "3x + 18 = 2x → x = −18. 검산: −9 + 3 = −6, −18/3 = −6 ✓",
   "py": "from fractions import Fraction as F\nx = -18\nassert F(x, 2) + 3 == F(x, 3)\nprint('x =', x)"
  },
  {
   "wrong": "2(x + 3) = 2x + 6 → 2x + 6 = 2x + 6 → 0 = 0 → 답: x = 0",
   "why": "0 = 0은 \"x가 0\"이라는 뜻이 아니라 변수와 관계없이 항상 참이라는 뜻이다(identity)",
   "fix": "해집합은 모든 실수, (−∞, ∞) 또는 \"all real numbers\"",
   "py": "assert all(2 * (x + 3) == 2 * x + 6 for x in range(-50, 51))\nprint('identity: 모든 x에서 참')"
  },
  {
   "wrong": "3x = 5x → 양변 ÷ x → 3 = 5 → 해 없음",
   "why": "x로 나누는 것은 x ≠ 0을 가정한 조작이라 x = 0인 해를 잃었다. 동치 변형이 아님",
   "fix": "3x − 5x = 0 → −2x = 0 → x = 0. 해집합 {0}",
   "py": "sols = [x for x in range(-20, 21) if 3 * x == 5 * x]\nassert sols == [0]\nprint('해:', sols)"
  },
  {
   "wrong": "A = (1/2)h(b₁ + b₂)를 h에 대해: 2A = h(b₁ + b₂) → h = 2A − b₁ − b₂",
   "why": "(b₁ + b₂)는 h에 곱해진 인수인데 더하기 항처럼 빼 버렸다. 곱해진 것은 나눠서 없앤다",
   "fix": "h = 2A/(b₁ + b₂), b₁ + b₂ ≠ 0. 검산: A = 30, b₁ = 4, b₂ = 6 → h = 6, (1/2)(6)(10) = 30 ✓",
   "py": "from fractions import Fraction as F\nA, b1, b2 = 30, 4, 6\nh = F(2 * A, b1 + b2)\nassert F(1, 2) * h * (b1 + b2) == A and h == 6\nprint('h =', h)"
  }
 ],
 "essay": {
  "q": "일차방정식을 동치 변형(equivalent equations)으로 푸는 원리를 설명하고, 분수 계수 방정식과 literal equation(공식 변형)에서 각각의 첫 수와 검산 방법을 예와 함께 제시하라. 풀이 끝 모양 세 가지도 구분하라.",
  "intro": "방정식 풀이는 해집합을 바꾸지 않는 가역 조작, 즉 동치 변형만 써서 x = 값 모양까지 가는 과정이다.",
  "body": [
   "같은 수를 더하거나 0이 아닌 상수를 곱하는 조작은 되돌릴 수 있어 해집합이 보존되지만, 0을 곱하거나 x로 나누는 조작은 정보를 잃거나 해를 잃는다.",
   "분수 계수 방정식의 첫 수는 모든 항에 LCD를 곱하는 것(clear fractions)이며 상수 LCD는 0이 아니므로 외근 위험이 없다. 예: (x + 2)/3 − (x − 1)/4 = 2 → 4(x + 2) − 3(x − 1) = 24 → x = 13.",
   "literal equation은 대상 변수 항을 모으고 묶어(factor) 계수로 나눈다. 예: d = ct/2 → t = 2d/c. 숫자를 넣어 원래 공식으로 되돌아가는지 확인하는 것이 검산이다.",
   "변수가 소거되면 0 = 0은 identity(모든 실수), 0 = 5는 contradiction(∅), 값 하나가 남으면 conditional equation이다."
  ],
  "concl": "결국 동치 변형만 쓰고, 끝 모양을 판정하고, 원래 식에 대입 검산하는 세 습관이 일차방정식과 공식 변형의 정확도를 보장한다.",
  "kw": [
   "equivalent",
   "LCD",
   "literal equation",
   "identity",
   "contradiction",
   "검산",
   "distribute",
   "solve for"
  ]
 },
 "rel": [
  "fn-units-ratios",
  "pe-rational-equations",
  "el-sono-physics-math"
 ],
 "runs": [
  "x = 13 검산: 2 == 2 ? True\n(3, -15, 2, 7) → conditional x = 22\n(6, -12, 6, -12) → identity (−∞, ∞) \n(2, 2, 2, 5) → contradiction ∅",
  "t = 100.0 μs, 13 μs 규칙: 100.1 μs\nh = 5.9577"
 ]
},
{
 "id": "fn-units-ratios",
 "s": "fn",
 "area": "기초 대수",
 "title": "단위 환산·비율·비례식·백분율",
 "kw": [
  "dimensional analysis",
  "conversion factor",
  "unit fraction",
  "ratio",
  "proportion",
  "cross multiplication",
  "percent change",
  "percentage point"
 ],
 "cues": [
  [
   "단위 환산에서 1000 mm/1 m 같은 환산 인수(conversion factor)를 곱해도 값이 변하지 않는 이유는?",
   "1000 mm와 1 m는 같은 길이이므로 그 비는 1이다. 1을 곱하면 양은 그대로이고 단위 이름만 바뀐다. 그래서 여러 개를 연쇄로 곱해도(chain) 안전하다."
  ],
  [
   "환산 인수를 분자·분모 어디에 둘지 판단하는 기준은?",
   "없애고 싶은 단위가 반대쪽(분자에 있으면 분모, 분모에 있으면 분자)에 오도록 둔다. 단위가 약분되어 원하는 단위만 남는지 매 단계 확인하는 것이 dimensional analysis의 핵심이다."
  ],
  [
   "면적(cm² → mm²)이나 부피를 환산할 때 길이 환산 인수를 어떻게 쓰나, 왜?",
   "cm² = cm·cm이므로 길이 인수 10 mm/1 cm를 두 번 곱한다(10² = 100). 부피는 세 번(10³). 단위도 지수 법칙을 따르기 때문이며, 1 cm² = 10 mm²라고 하면 틀린다."
  ],
  [
   "percent change와 percentage point는 무엇이 다르며, percent change의 기준값은 무엇인가?",
   "percent change = (새 값 − 원래 값)/원래 값 × 100%로 기준은 원래 값(original)이다. 비율 자체의 차이(40% → 50%)는 10 percentage points이고 percent change로는 25% 증가다."
  ],
  [
   "비례식(proportion)을 세워도 되는지 판단하는 조건과 세우는 첫 수는?",
   "두 양이 정비례(한쪽이 2배면 다른 쪽도 2배)일 때만 a/b = c/d가 성립한다. 같은 종류의 양이 같은 위치(mg/mL = mg/mL)에 오도록 세우고 교차곱(cross multiplication)으로 푼다. 반비례 관계에는 쓰면 안 된다."
  ],
  [
   "1540 m/s를 mm/μs와 cm/μs로 바꾸고, \"13 μs 규칙\"이 어디서 나오는지 말해 보라.",
   "1540 m/s × 1000 mm/m × 1 s/10⁶ μs = 1.54 mm/μs = 0.154 cm/μs. 1 cm 깊이는 왕복 2 cm이므로 2 ÷ 0.154 ≈ 13.0 μs가 걸린다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **차원 분석(dimensional analysis)**: 양을 \"수 × 단위\"로 보고, 값이 1인 **환산 인수(conversion factor, unit fraction)**를 곱해 단위만 바꾼다.\n- **비(ratio)**와 **비례식(proportion)**: a/b = c/d. 정비례일 때만 쓸 수 있고 교차곱(cross multiplication)으로 푼다.\n- **백분율(percent)**: \"per hundred\". percent of, percent change, percentage point를 구별해야 한다.\n- 초음파 과정에서는 m/s ↔ mm/μs, Hz ↔ MHz, s ↔ μs 환산이 거의 모든 계산의 첫 단계다. SI 접두사의 지수 표기는 \"지수 법칙·근호·유리지수·과학적 표기법\" 주제와 겹치므로 여기서는 환산 절차에 집중한다.\n\n## 2. 원리: 1을 곱한다\n1 m = 1000 mm이므로 (1000 mm)/(1 m) = 1. 어떤 양에 1을 곱해도 양은 같다. 그래서 단위를 **약분되는 문자**처럼 다루면 된다.\n\n~~~text\n1540 m/s × (1000 mm / 1 m) × (1 s / 1,000,000 μs)\n = 1540 × 1000 / 1,000,000  mm/μs\n = 1.54 mm/μs\n→ m 약분, s 약분, mm/μs만 남음\n~~~\n\n| 양 | 기본 단위 | 자주 쓰는 단위 | 관계 |\n|---|---|---|---|\n| 길이 | m | cm, mm, μm | 1 m = 100 cm = 1000 mm, 1 mm = 1000 μm |\n| 시간 | s | ms, μs | 1 s = 1000 ms = 10⁶ μs |\n| 주파수 | Hz (1/s) | kHz, MHz | 1 MHz = 10⁶ Hz |\n| 속력 | m/s | mm/μs, cm/μs | 1540 m/s = 1.54 mm/μs = 0.154 cm/μs |\n| 면적 | m² | cm², mm² | 1 cm² = 100 mm² (10을 두 번) |\n| 부피 | m³ | cm³ = mL | 1 cm³ = 1000 mm³, 1 mL = 1 cm³ |\n\n주파수와 주기는 역수 관계(T = 1/f)다. 1 MHz = 10⁶ /s이면 T = 10⁻⁶ s = 1 μs. 그래서 \"MHz와 μs는 짝\"이라고 기억하면 편하다: 5 MHz → T = 1/5 μs = 0.2 μs.\n\n## 3. 비례식과 백분율\n**비례식 절차**\n~~~text\n① 정비례인지 확인 (한쪽 2배 → 다른 쪽 2배?)\n② 같은 종류끼리 같은 위치: (양1 of A)/(양2 of A) = (양1 of B)/(양2 of B)\n③ 교차곱: a·d = b·c\n④ 단위·크기 감각으로 검산 (양이 늘면 답도 늘어야 함)\n~~~\n교차곱은 양변에 bd(0 아님)를 곱한 동치 변형일 뿐이다.\n\n**백분율 세 가지**\n\n| 표현 | 식 | 예 |\n|---|---|---|\n| A is what percent of B | A/B × 100% | 12 is 30% of 40 |\n| percent change | (new − old)/old × 100% | 2.5 → 3.1 cm: +24% |\n| percentage point | 비율끼리의 차 | 40% → 50%: +10 points (+25%) |\n| 증가 후 원래 값 | new/(1 + r) | 20% 증가 후 54 → 45 |\n| 연속 변화 | (1 + r₁)(1 + r₂) | +20% 후 −20% → 0.96, 즉 −4% |\n\n연속 변화는 더하면 안 되고 **곱한다**. 각 변화의 기준값이 다르기 때문이다. 이 감각은 \"지수 성장·감쇠 모델과 반감기\" 주제의 출발점이다.\n\n## 4. 파이썬으로 검산\nFraction으로 환산 인수를 정확히 곱해 단위 환산과 13 μs 규칙을 확인한다.\n~~~python\nfrom fractions import Fraction as F\nc = F(1540)                          # m/s\nmm_per_us = c * F(1000, 1) * F(1, 10**6)\nprint('1540 m/s =', float(mm_per_us), 'mm/μs =', float(mm_per_us / 10), 'cm/μs')\nassert mm_per_us == F(154, 100)\nt_1cm = F(2) / (mm_per_us / 10)      # 왕복 2 cm ÷ cm/μs\nprint('1 cm 깊이 왕복 시간:', round(float(t_1cm), 2), 'μs')\nassert round(float(t_1cm)) == 13\nfor f_mhz in [2, 3.5, 5, 10]:\n    print(f'{f_mhz} MHz → T = {1 / f_mhz:.3f} μs, λ = {1.54 / f_mhz:.3f} mm')\n~~~\n백분율 함정은 숫자로 바로 드러난다.\n~~~python\nimport math\nold, new = 2.5, 3.1\npc = (new - old) / old * 100\nprint(f'percent change: {pc:.0f}%')\nassert math.isclose(pc, 24)\noverall = (1 + 0.20) * (1 - 0.20)\nprint(f'+20% 후 −20%: ×{overall:.2f} → {(overall - 1) * 100:.0f}%')\nassert math.isclose(overall, 0.96)\nprint('20% 증가 후 54의 원래 값:', 54 / 1.2)\n~~~\n\n## 5. 흔한 실수와 함정\n- **환산 인수를 뒤집어 곱하기**: 단위가 약분되지 않고 m²/mm처럼 이상한 단위가 남는다. 단위를 끝까지 적으면 바로 잡힌다.\n- **면적·부피에 길이 인수 한 번만**: 1 cm² = 10 mm²(틀림) → 100 mm².\n- **percentage point와 percent 혼동**: 합격률 40% → 50%를 \"10% 증가\"라고 함. 정확히는 10 percentage points, 25% 증가.\n- **연속 백분율을 더하기**: +20% 후 −20%를 0%로 계산. 실제는 −4%.\n- **역백분율을 현재 값 기준으로**: 20% 증가 후 54인 값의 원래 값을 54 − 0.2(54) = 43.2로 계산. 기준은 원래 값이므로 54/1.2 = 45.\n- **반비례에 비례식 쓰기**: 작업자 수와 걸리는 시간처럼 한쪽이 늘면 다른 쪽이 주는 관계는 a/b = c/d가 아니라 곱이 일정(xy = k)하다. 상세는 \"일차 모델과 변화(직접·역·결합 변동)\" 주제.\n- **μ(micro)와 m(milli) 혼동**: μs = 10⁻⁶ s, ms = 10⁻³ s. 손으로 쓸 때 u와 m이 헷갈리지 않게.\n\n## 6. 초음파·의료 맥락\n- 음속 1540 m/s는 계산에서 거의 항상 **1.54 mm/μs**로 바꿔 쓴다. 깊이(mm)와 시간(μs)이 같은 체계로 맞춰지기 때문이다.\n- 파장 λ = c/f: 5 MHz에서 λ = 1.54 mm/μs ÷ 5 /μs = 0.308 mm. MHz를 \"1/μs\"로 읽으면 단위가 깔끔하게 약분된다.\n- 비례식은 용량·농도 비율 연습에 자주 나온다. 여기 문제의 수치는 모두 **가상의 예**이며 실제 투약 계산 지침이 아니다.\n- 측정값의 변화(예: 크기 2.5 cm → 3.1 cm)를 percent change로 말하는 연습은 영어 word problem에서 자주 나온다.\n\n> 메타인지 포인트: 단위 환산은 \"아는 것 같지만\" 단위를 안 적는 순간 틀린다. 계산 중에 단위를 지우지 않고 끝까지 적었는지, 백분율 문제에서 \"기준값이 무엇인가?\"를 먼저 말할 수 있는지로 스스로 점검하라. 답의 크기가 감각과 맞는지(파장이 1 mm 안팎인가, 시간이 수십 μs인가)도 매번 확인한다.",
 "sum": "단위 환산은 값이 1인 환산 인수(conversion factor)를 곱해 단위만 바꾸는 dimensional analysis이며, 없앨 단위가 반대편에 오게 두고 면적·부피는 인수를 제곱·세제곱한다. 비례식(proportion)은 정비례일 때만 교차곱으로 풀고, percent change는 원래 값이 기준이며 연속 변화는 곱한다. 초음파에서는 1540 m/s = 1.54 mm/μs, MHz ↔ μs 짝이 모든 계산의 출발점이다.",
 "terms": [
  {
   "en": "dimensional analysis",
   "ko": "차원 분석",
   "d": "단위를 약분하며 환산하는 방법. \"unit analysis\", \"factor-label method\"라고도 함"
  },
  {
   "en": "conversion factor",
   "ko": "환산 인수",
   "d": "값이 1인 분수(1000 mm/1 m 등). \"unit fraction\"이라고도 함"
  },
  {
   "en": "ratio",
   "ko": "비",
   "d": "두 양의 몫 a/b 또는 a:b. \"the ratio of A to B\"는 A/B"
  },
  {
   "en": "proportion",
   "ko": "비례식",
   "d": "두 비가 같다는 식 a/b = c/d. \"set up a proportion\"으로 자주 나옴"
  },
  {
   "en": "cross multiplication",
   "ko": "교차곱",
   "d": "a/b = c/d에서 ad = bc로 바꾸는 것. \"cross-multiply\""
  },
  {
   "en": "percent change",
   "ko": "변화율(백분율)",
   "d": "(new − old)/old × 100%. \"percent increase/decrease\""
  },
  {
   "en": "percentage point",
   "ko": "퍼센트포인트",
   "d": "두 백분율의 단순 차이. 40%에서 50%는 10 percentage points"
  },
  {
   "en": "rate",
   "ko": "율, 비율",
   "d": "단위가 다른 두 양의 비(mm/μs, mg/mL). \"per\"가 나오면 rate"
  },
  {
   "en": "metric prefix",
   "ko": "SI 접두사",
   "d": "k(10³), M(10⁶), m(10⁻³), μ(10⁻⁶, \"micro\"). μ는 \"mew\"로 발음"
  },
  {
   "en": "period",
   "ko": "주기",
   "d": "한 사이클에 걸리는 시간 T = 1/f. 주파수의 역수"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Convert 1540 m/s to mm/μs using dimensional analysis.",
   "steps": [
    "① 1540 m/s × (1000 mm/1 m) → m 약분",
    "② × (1 s/10⁶ μs) → s 약분",
    "③ 1540 × 1000 ÷ 1,000,000 = 1.54",
    "④ 남은 단위: mm/μs"
   ],
   "ans": "1.54 mm/μs",
   "py": "from fractions import Fraction as F\nv = F(1540) * F(1000, 1) * F(1, 10**6)\nassert v == F(154, 100)\nprint(float(v), 'mm/μs')"
  },
  {
   "lvl": 1,
   "q": "(가상의 예) 어떤 용액 4 mL에 물질 10 mg이 들어 있다. 같은 농도에서 25 mg은 몇 mL인가? Set up a proportion.",
   "steps": [
    "① 정비례 확인: 양이 2배면 부피도 2배",
    "② 같은 위치: 4 mL/10 mg = x mL/25 mg",
    "③ 교차곱: 10x = 100 → x = 10",
    "④ 감각 검산: 25 mg은 10 mg의 2.5배 → 4 × 2.5 = 10 ✓"
   ],
   "ans": "10 mL",
   "py": "from fractions import Fraction as F\nx = F(4 * 25, 10)\nassert F(4, 10) == x / 25 and x == 10\nprint(x, 'mL')"
  },
  {
   "lvl": 2,
   "q": "A transducer operates at 3.5 MHz. Find the period in microseconds. Round to the nearest thousandth.",
   "steps": [
    "① T = 1/f",
    "② 3.5 MHz = 3.5 × 10⁶ /s",
    "③ T = 1/(3.5 × 10⁶) s = 2.857… × 10⁻⁷ s",
    "④ × 10⁶ μs/s → 0.2857… μs",
    "⑤ (빠른 길) MHz = 1/μs이므로 T = 1/3.5 μs",
    "⑥ 반올림: 0.286 μs"
   ],
   "ans": "T ≈ 0.286 μs",
   "py": "T_s = 1 / 3.5e6\nT_us = T_s * 1e6\nassert round(T_us, 3) == 0.286\nprint(f'T = {T_us:.4f} μs')"
  },
  {
   "lvl": 2,
   "q": "A measured length increased from 2.5 cm to 3.1 cm. Find the percent increase.",
   "steps": [
    "① 변화량: 3.1 − 2.5 = 0.6 cm",
    "② 기준은 원래 값: 0.6/2.5 = 0.24",
    "③ × 100% → 24%"
   ],
   "ans": "24% increase",
   "py": "import math\npc = (3.1 - 2.5) / 2.5 * 100\nassert math.isclose(pc, 24)\nprint(f'{pc:.1f}%')"
  },
  {
   "lvl": 3,
   "q": "Find the wavelength, in millimeters, of a 5 MHz ultrasound wave in soft tissue (c = 1540 m/s). Use λ = c/f and show the unit cancellation.",
   "steps": [
    "① λ = c/f = (1540 m/s)/(5 × 10⁶ /s)",
    "② s 약분 → λ = 3.08 × 10⁻⁴ m",
    "③ × 1000 mm/m → 0.308 mm",
    "④ 다른 길: 1.54 mm/μs ÷ 5 /μs = 0.308 mm ✓"
   ],
   "ans": "λ = 0.308 mm",
   "py": "import math\nlam_m = 1540 / 5e6\nlam_mm = lam_m * 1000\nassert math.isclose(lam_mm, 0.308)\nassert math.isclose(1.54 / 5, lam_mm)\nprint(f'λ = {lam_mm:.3f} mm')"
  },
  {
   "lvl": 3,
   "q": "A value is increased by 20% and then the result is decreased by 20%. (a) What is the overall percent change? (b) If a different value is 54 after a 20% increase, what was the original value?",
   "steps": [
    "(a) ① 배율로 바꾸기: ×1.20, ×0.80",
    "(a) ② 곱하기: 1.20 × 0.80 = 0.96",
    "(a) ③ 0.96 − 1 = −0.04 → 4% decrease",
    "(b) ④ 원래 값 x: 1.20x = 54",
    "(b) ⑤ x = 54/1.20 = 45 (54 − 10.8이 아님)"
   ],
   "ans": "(a) 4% decrease   (b) 45",
   "py": "from fractions import Fraction as F\noverall = F(120, 100) * F(80, 100)\nassert overall - 1 == F(-4, 100)\nx = F(54) / F(120, 100)\nassert x == 45\nprint('overall:', float((overall - 1) * 100), '%, original:', x)"
  }
 ],
 "traps": [
  {
   "wrong": "2.4 cm²를 mm²로: 1 cm = 10 mm이므로 2.4 × 10 = 24 mm²",
   "why": "cm² = cm × cm이므로 길이 인수 10을 두 번 곱해야 한다. 면적 단위는 지수 법칙을 따른다",
   "fix": "2.4 cm² × (10 mm/1 cm)² = 2.4 × 100 = 240 mm²",
   "py": "from fractions import Fraction as F\nassert F(24, 10) * 10**2 == 240\nprint('240 mm²')"
  },
  {
   "wrong": "1540 m/s × (1 m/1000 mm) = 1.54 … 단위는 mm/μs 정도겠지",
   "why": "환산 인수를 뒤집어 m가 약분되지 않고 m²/(mm·s)가 남는다. 값도 1000배가 아니라 1/1000로 틀어짐",
   "fix": "없앨 단위 m가 분모에 오도록 (1000 mm/1 m), 이어서 (1 s/10⁶ μs) → 1.54 mm/μs"
  },
  {
   "wrong": "합격률이 40%에서 50%로 올랐으니 10% 증가했다",
   "why": "비율끼리의 차이는 percentage point다. percent change는 원래 값 40을 기준으로 계산해야 한다",
   "fix": "10 percentage points 상승, percent change = 10/40 = 25% 증가",
   "py": "assert (50 - 40) / 40 * 100 == 25\nprint('25% 증가 = 10 percentage points')"
  },
  {
   "wrong": "20% 올린 뒤 20% 내리면 원래대로이므로 변화 0%",
   "why": "두 번째 20%의 기준값은 이미 오른 값이다. 연속 변화는 더하지 않고 배율을 곱한다",
   "fix": "1.2 × 0.8 = 0.96 → 전체 4% 감소",
   "py": "import math\nassert math.isclose(1.2 * 0.8, 0.96)\nprint('−4%')"
  },
  {
   "wrong": "20% 증가 후 54가 되었다 → 원래 값 = 54 − 0.20 × 54 = 43.2",
   "why": "20%는 원래 값의 20%인데 현재 값 54의 20%를 뺐다. 기준값을 잘못 잡음",
   "fix": "1.2x = 54 → x = 45. 검산: 45 × 1.2 = 54 ✓",
   "py": "assert 45 * 1.2 == 54\nprint('원래 값 45')"
  }
 ],
 "essay": {
  "q": "차원 분석(dimensional analysis)이 왜 값을 바꾸지 않고 단위만 바꾸는지 설명하고, 1540 m/s를 mm/μs로 바꾸는 과정과 13 μs 규칙의 유도를 예로 들라. 비례식과 백분율에서 흔한 판단 오류 두 가지와 그 점검법도 제시하라.",
  "intro": "단위 환산은 값이 1인 환산 인수(conversion factor)를 곱하는 일이므로 양은 그대로이고 단위 이름만 바뀐다.",
  "body": [
   "1540 m/s × (1000 mm/1 m) × (1 s/10⁶ μs) = 1.54 mm/μs처럼 없앨 단위가 반대편에 오게 두면 단위가 약분되어 원하는 단위만 남는다.",
   "1.54 mm/μs = 0.154 cm/μs이고 1 cm 깊이는 왕복 2 cm이므로 2 ÷ 0.154 ≈ 13 μs, 이것이 13 μs 규칙이다.",
   "비례식(proportion)은 정비례일 때만 세울 수 있으며 같은 종류의 양을 같은 위치에 두고 교차곱(cross multiplication)으로 푼다. 반비례에 쓰는 것이 첫째 오류다.",
   "percent change는 원래 값이 기준이고 연속 변화는 배율을 곱한다. percentage point와 혼동하거나 +20%·−20%를 더하는 것이 둘째 오류이며, \"기준값이 무엇인가\"를 먼저 말하는 것으로 점검한다."
  ],
  "concl": "단위를 끝까지 적고 기준값을 명시하는 습관이 환산·비율 문제에서 실수를 구조적으로 막는다.",
  "kw": [
   "conversion factor",
   "dimensional analysis",
   "1.54",
   "13",
   "proportion",
   "percent change",
   "percentage point",
   "기준값"
  ]
 },
 "rel": [
  "fn-linear-equations",
  "fn-exponents-radicals",
  "fn-linear-models"
 ],
 "runs": [
  "1540 m/s = 1.54 mm/μs = 0.154 cm/μs\n1 cm 깊이 왕복 시간: 12.99 μs\n2 MHz → T = 0.500 μs, λ = 0.770 mm\n3.5 MHz → T = 0.286 μs, λ = 0.440 mm\n5 MHz → T = 0.200 μs, λ = 0.308 mm\n10 MHz → T = 0.100 μs, λ = 0.154 mm",
  "percent change: 24%\n+20% 후 −20%: ×0.96 → -4%\n20% 증가 후 54의 원래 값: 45.0"
 ]
},
{
 "id": "fn-function-concept",
 "s": "fn",
 "area": "함수 개념",
 "title": "함수의 정의·표기·값 구하기",
 "kw": [
  "function",
  "relation",
  "input",
  "output",
  "vertical line test",
  "function notation",
  "independent variable",
  "difference quotient"
 ],
 "cues": [
  [
   "함수(function)의 정의는 무엇이며, 관계(relation)와 어떻게 다른가?",
   "관계는 입력과 출력의 순서쌍 집합이면 무엇이든 되지만, 함수는 각 입력(input)에 정확히 하나의 출력(output)이 대응하는 관계다. 서로 다른 입력이 같은 출력을 가지는 것은 허용된다(many-to-one은 함수)."
  ],
  [
   "수직선 판정(vertical line test)이 함수 판정에 통하는 이유는?",
   "수직선 x = a 위의 모든 점은 입력이 a로 같다. 어떤 수직선이 그래프와 두 점 이상에서 만나면 입력 a에 출력이 둘 이상이라는 뜻이므로 함수가 아니다."
  ],
  [
   "식이 y를 x의 함수로 정의하는지 판정할 때 첫 수는?",
   "y에 대해 풀어 보고 한 x에 y가 하나로 정해지는지 본다. y², |y|처럼 짝수 거듭제곱이나 절댓값이 y에 걸려 있으면 ±가 생겨 함수가 아닐 가능성이 높다. 예: x² + y² = 25는 y = ±√(25 − x²)라 함수가 아니다."
  ],
  [
   "f(x + h)나 f(−3)을 계산할 때 실수를 막는 첫 수는?",
   "x가 있는 모든 자리를 입력 전체로 괄호째 바꿔 넣는다. f(x) = x² − 5x이면 f(−3) = (−3)² − 5(−3) = 24, f(x + h) = (x + h)² − 5(x + h)이다. 괄호 없이 쓰면 −3² = −9 같은 부호 오류가 난다."
  ],
  [
   "f(x) = 3x − 4일 때 f(a + 1)과 f(a) + 1은 각각 무엇이고 왜 다른가?",
   "f(a + 1) = 3(a + 1) − 4 = 3a − 1, f(a) + 1 = 3a − 4 + 1 = 3a − 3. 앞은 입력을 바꾼 것이고 뒤는 출력에 1을 더한 것이라 다르다. 함수 표기에서 괄호 안은 입력, 밖은 출력에 대한 연산이다."
  ],
  [
   "\"f of x\", independent variable, dependent variable, \"evaluate f at 2\"는 무슨 뜻인가?",
   "f(x)는 \"f of x\"로 읽고 f와 x의 곱이 아니라 입력 x에 대한 f의 출력이다. 입력 x는 independent variable(독립변수), 출력 y = f(x)는 dependent variable(종속변수)이며 \"evaluate f at 2\"는 f(2)를 구하라는 뜻이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **관계(relation)**: 순서쌍 (입력, 출력)의 집합. **함수(function)**: 각 입력에 출력이 **정확히 하나**인 관계.\n- 네 가지 표현: 순서쌍 집합·표(table), 대응도(mapping), 그래프(graph), 식(equation). 어느 표현이든 판정 기준은 같다.\n- **함수 표기(function notation)**: y = f(x). f는 규칙의 이름, x는 입력, f(x)는 출력. **f(x)는 f × x가 아니다.**\n- 이 주제는 이후 모든 함수 주제의 바탕이다. 정의역은 \"정의역과 치역\" 주제, 평균 변화율·차분몫의 해석은 \"그래프 읽기: 증감·극값·평균 변화율\" 주제에서 깊게 다룬다.\n\n## 2. 원리: \"정확히 하나\"\n함수를 자판기로 생각하면 쉽다. 버튼(입력) 하나를 누르면 음료(출력) 하나가 나와야 한다. 같은 버튼에서 어떤 때는 콜라, 어떤 때는 물이 나오면 함수가 아니다. 반면 서로 다른 두 버튼에서 같은 콜라가 나오는 것은 괜찮다.\n\n| 상황 | 함수인가 | 이유 |\n|---|---|---|\n| 한 입력 → 한 출력 (one-to-one) | 예 | 정의 충족, 역함수도 가능 |\n| 여러 입력 → 같은 출력 (many-to-one) | 예 | 출력이 겹치는 것은 허용 |\n| 한 입력 → 여러 출력 (one-to-many) | 아니오 | 입력 하나에 출력 둘 이상 |\n| 정의역의 어떤 입력에 출력 없음 | 정의역에서 제외 | 그 값은 정의역 밖(정의역 주제) |\n\n**수직선 판정(vertical line test)**은 이 정의를 그래프에 옮긴 것이다. 수직선 x = a는 \"입력이 a인 점들\"의 모임이므로, 두 점에서 만나면 입력 a에 출력이 둘이다. 반대로 **수평선 판정**은 출력 하나에 입력이 여럿인지를 보는 것으로, 함수 판정이 아니라 일대일(one-to-one) 판정이다(상세는 \"일대일 함수와 역함수\" 주제).\n\n식 판정 예:\n- y = x² − 4: 한 x에 y 하나 → 함수.\n- x = y²: y = ±√x, x = 4에서 y = 2와 −2 → 함수 아님.\n- x² + y² = 25(원): 함수 아님. 위 반원 y = √(25 − x²)만 떼면 함수.\n- y = |x|는 함수, |y| = x는 함수 아님.\n\n## 3. 값 구하기 절차\n~~~text\n① 규칙의 x 자리를 모두 빈 괄호로 본다: f( ) = 2( )² − 3( ) + 1\n② 입력 전체를 괄호째 넣는다: f(−2) = 2(−2)² − 3(−2) + 1\n③ 연산 순서대로 계산: 2·4 + 6 + 1 = 15\n④ 식 입력(x + h 등)이면 전개 후 동류항 정리\n~~~\nf(x) = 2x² − 3x + 1에서 f(x + h) = 2(x + h)² − 3(x + h) + 1 = 2x² + 4xh + 2h² − 3x − 3h + 1.\n\n**차분몫(difference quotient)** (f(x + h) − f(x))/h, h ≠ 0은 미국 College Algebra 시험의 단골이다. 계산 절차는 ① f(x + h) 전개 ② f(x)를 빼서 h가 없는 항이 모두 소거되는지 확인 ③ h로 약분. ②에서 h 없는 항이 남으면 계산이 틀린 것이다(자기 검산 신호). f(x) = x² − 4x이면 결과는 2x + h − 4.\n\n| 표기 | 뜻 | f(x) = x² 일 때 (x = 3, h = 1) |\n|---|---|---|\n| f(x + h) | 입력을 x + h로 | f(4) = 16 |\n| f(x) + h | 출력에 h를 더함 | 9 + 1 = 10 |\n| f(2x) | 입력을 2배 | f(6) = 36 |\n| 2f(x) | 출력을 2배 | 18 |\n| f(a) + f(b) | 출력의 합 | f(3) + f(1) = 10 |\n| f(a + b) | 합의 출력 | f(4) = 16 |\n\n표의 쌍이 서로 다르다는 것이 \"f는 곱셈이 아니다\"의 구체적 증거다. 일차함수 f(x) = mx 같은 특수한 경우에만 f(a + b) = f(a) + f(b)가 성립한다.\n\n## 4. 파이썬으로 검산\n파이썬의 dict는 \"키 하나에 값 하나\"라서 함수의 정의와 구조가 같다. 순서쌍 목록이 함수인지 검사하고, f(x + h) 전개가 맞는지 여러 값에서 확인한다.\n~~~python\ndef is_function(pairs):\n    seen = {}\n    for x, y in pairs:\n        if x in seen and seen[x] != y:\n            return False\n        seen[x] = y\n    return True\n\nprint(is_function([(1, 3), (2, 5), (1, -4), (3, 5)]))   # 1 → 3, −4\nprint(is_function([(1, 5), (2, 5), (3, 7)]))            # 출력 중복은 허용\nassert not is_function([(1, 3), (1, -4)]) and is_function([(1, 5), (2, 5)])\n\nf = lambda x: 2 * x**2 - 3 * x + 1\nexpanded = lambda x, h: 2 * x**2 + 4 * x * h + 2 * h**2 - 3 * x - 3 * h + 1\nassert all(f(x + h) == expanded(x, h) for x in range(-5, 6) for h in range(-5, 6))\nprint('f(−2) =', f(-2), '/ f(x+h) 전개 검산 통과')\n~~~\n차분몫은 h가 작아질수록 2x − 4 근처로 가는 것을 표로 볼 수 있다(미적분의 도함수로 이어지는 아이디어).\n~~~python\nfrom fractions import Fraction as F\ng = lambda x: x**2 - 4 * x\nfor h in [F(1), F(1, 10), F(1, 100)]:\n    dq = (g(3 + h) - g(3)) / h\n    assert dq == 2 * 3 + h - 4          # 2x + h − 4\n    print(f'h = {str(h):>5}: 차분몫 = {float(dq)}')\n~~~\n\n## 5. 흔한 실수와 함정\n- **f(x + h) = f(x) + h**: 입력을 바꾸는 것과 출력에 더하는 것을 혼동. x²이면 (x + h)² = x² + 2xh + h².\n- **괄호 없이 음수 대입**: f(x) = x² − 5x에서 f(−3)을 −3² + 15 = 6으로 계산. (−3)² = 9이므로 24.\n- **출력이 겹치면 함수가 아니라고 판단**: {(1, 5), (2, 5)}는 함수다. 함수가 아닌 것은 입력이 겹치면서 출력이 다를 때.\n- **수평선 판정으로 함수 판정**: 포물선 y = x²은 수평선 판정에 실패하지만 함수다. 수평선은 일대일 판정.\n- **f(x)를 곱으로 읽기**: f(2 + 3) = f(2) + f(3)이라고 쓰는 실수. f(x) = x²이면 25 ≠ 13.\n- **차분몫에서 −f(x)의 괄호 누락**: −(x² − 4x)를 −x² − 4x로 써서 h 없는 항이 남는다.\n- **같은 순서쌍의 중복을 함수 위반으로 봄**: (1, 3)이 두 번 나와도 출력이 같으면 문제없다.\n\n## 6. 초음파·의료 맥락\n- 펄스-에코 장비는 왕복 시간 t(μs)를 입력으로 깊이 d를 출력한다: d(t) = 0.77t (mm), c = 1.54 mm/μs 가정. 한 t에 깊이 하나 → 함수. d(130) = 100.1 mm ≈ 10 cm로 13 μs 규칙과 일치한다.\n- 함수 표기는 \"무엇이 입력이고 무엇이 출력인가\"를 강제로 의식하게 해 준다. 영어 word problem에서 \"as a function of time\"은 시간이 입력(독립변수)이라는 뜻이다.\n\n> 메타인지 포인트: \"함수란 식이다\"라고 생각하면 판정 문제에서 흔들린다. 정의를 \"각 입력에 출력 정확히 하나\"로 한 문장에 말할 수 있는지, 수직선과 수평선 판정이 각각 무엇을 검사하는지 구분해 설명할 수 있는지 점검하라. 값 구하기에서는 괄호째 대입했는지를 매번 손으로 확인한다.",
 "sum": "함수(function)는 각 입력에 정확히 하나의 출력이 대응하는 관계(relation)이며, 출력이 겹치는 것은 허용되지만 한 입력에 출력이 둘이면 함수가 아니다. 수직선 판정(vertical line test)은 이 정의를 그래프에 옮긴 것이고, 함수 표기 f(x)는 곱이 아니라 입력 x의 출력이다. 값을 구할 때는 입력 전체를 괄호째 대입하며, f(x + h)와 차분몫(difference quotient) 계산이 그 대표 연습이다.",
 "terms": [
  {
   "en": "function",
   "ko": "함수",
   "d": "각 input에 정확히 하나의 output이 대응하는 relation"
  },
  {
   "en": "relation",
   "ko": "관계",
   "d": "순서쌍(ordered pairs)의 집합. 모든 함수는 relation이지만 역은 아님"
  },
  {
   "en": "input / output",
   "ko": "입력 / 출력",
   "d": "x값과 그에 대응하는 y = f(x) 값. 강의에서 \"plug in\"은 입력을 대입한다는 뜻"
  },
  {
   "en": "function notation",
   "ko": "함수 표기",
   "d": "y = f(x) 표기. \"f of x\"로 읽음"
  },
  {
   "en": "vertical line test",
   "ko": "수직선 판정",
   "d": "어떤 수직선도 그래프와 두 번 이상 만나지 않으면 함수"
  },
  {
   "en": "independent variable",
   "ko": "독립변수",
   "d": "입력 변수(보통 x, t). \"as a function of time\"이면 시간이 independent variable"
  },
  {
   "en": "dependent variable",
   "ko": "종속변수",
   "d": "출력 변수(보통 y). 입력에 따라 결정됨"
  },
  {
   "en": "evaluate",
   "ko": "값을 구하다",
   "d": "\"Evaluate f(−2)\": 입력 −2를 대입해 출력을 계산"
  },
  {
   "en": "difference quotient",
   "ko": "차분몫",
   "d": "(f(x + h) − f(x))/h, h ≠ 0. 평균 변화율의 일반형"
  },
  {
   "en": "ordered pair",
   "ko": "순서쌍",
   "d": "(x, y). 순서가 중요하며 (2, 3)과 (3, 2)는 다름"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Determine whether the relation {(1, 3), (2, 5), (1, −4), (3, 5)} is a function. Explain.",
   "steps": [
    "① 입력별 출력 모으기: 1 → {3, −4}, 2 → {5}, 3 → {5}",
    "② 입력 1에 출력이 둘 → 정의 위반",
    "③ 2와 3이 같은 출력 5를 갖는 것은 허용(판정과 무관)"
   ],
   "ans": "Not a function (input 1 has two outputs, 3 and −4)",
   "py": "pairs = [(1, 3), (2, 5), (1, -4), (3, 5)]\nouts = {}\nfor x, y in pairs:\n    outs.setdefault(x, set()).add(y)\nis_func = all(len(v) == 1 for v in outs.values())\nassert not is_func and outs[1] == {3, -4}\nprint('function?', is_func, outs)"
  },
  {
   "lvl": 1,
   "q": "Given f(x) = 2x² − 3x + 1, evaluate f(−2).",
   "steps": [
    "① 괄호째 대입: f(−2) = 2(−2)² − 3(−2) + 1",
    "② 지수 먼저: (−2)² = 4 → 2·4 = 8",
    "③ 8 + 6 + 1 = 15"
   ],
   "ans": "f(−2) = 15",
   "py": "f = lambda x: 2 * x**2 - 3 * x + 1\nassert f(-2) == 15\nprint('f(-2) =', f(-2))"
  },
  {
   "lvl": 2,
   "q": "Given f(x) = 2x² − 3x + 1, find and simplify f(x + h).",
   "steps": [
    "① 대입: 2(x + h)² − 3(x + h) + 1",
    "② (x + h)² = x² + 2xh + h²",
    "③ 분배: 2x² + 4xh + 2h² − 3x − 3h + 1",
    "④ 검산: x = 1, h = 2 → f(3) = 10, 식 = 2 + 8 + 8 − 3 − 6 + 1 = 10 ✓"
   ],
   "ans": "f(x + h) = 2x² + 4xh + 2h² − 3x − 3h + 1",
   "py": "f = lambda x: 2 * x**2 - 3 * x + 1\ng = lambda x, h: 2 * x**2 + 4 * x * h + 2 * h**2 - 3 * x - 3 * h + 1\nassert all(f(x + h) == g(x, h) for x in range(-6, 7) for h in range(-6, 7))\nprint('f(x+h) 전개 검산 통과')"
  },
  {
   "lvl": 2,
   "q": "Find and simplify the difference quotient (f(x + h) − f(x))/h, h ≠ 0, for f(x) = x² − 4x.",
   "steps": [
    "① f(x + h) = x² + 2xh + h² − 4x − 4h",
    "② f(x + h) − f(x) = 2xh + h² − 4h (h 없는 항 모두 소거 ✓)",
    "③ h로 묶기: h(2x + h − 4)",
    "④ h로 약분: 2x + h − 4"
   ],
   "ans": "2x + h − 4",
   "py": "from fractions import Fraction as F\nf = lambda x: x**2 - 4 * x\nfor x in range(-5, 6):\n    for h in [F(1), F(-2), F(1, 3)]:\n        assert (f(x + h) - f(x)) / h == 2 * x + h - 4\nprint('차분몫 = 2x + h − 4')"
  },
  {
   "lvl": 2,
   "q": "Does the equation x² + y² = 25 define y as a function of x? Justify with a specific x-value.",
   "steps": [
    "① y에 대해 풀기: y² = 25 − x² → y = ±√(25 − x²)",
    "② x = 3 대입: y = ±√16 = ±4",
    "③ 입력 3에 출력 4와 −4 → 함수 아님",
    "④ 그래프(원)는 수직선 x = 3과 두 점에서 만남"
   ],
   "ans": "No; for x = 3, y = 4 and y = −4",
   "py": "import math\nx = 3\nys = {math.sqrt(25 - x**2), -math.sqrt(25 - x**2)}\nassert ys == {4.0, -4.0}\nassert all(x**2 + y**2 == 25 for y in ys)\nprint('x = 3 →', sorted(ys))"
  },
  {
   "lvl": 3,
   "q": "In soft tissue (c = 1.54 mm/μs), reflector depth as a function of round-trip time is d(t) = 0.77t, where d is in mm and t is in μs. (a) Find d(65) and interpret it. (b) Find t when d(t) = 100 mm. Round to the nearest tenth.",
   "steps": [
    "① d(t) = ct/2 = 1.54t/2 = 0.77t (왕복이라 2로 나눔)",
    "(a) ② d(65) = 0.77 × 65 = 50.05 mm",
    "(a) ③ 해석: 왕복 65 μs면 반사체는 약 50.1 mm(≈ 5 cm) 깊이 (13 μs 규칙: 65/13 = 5 cm ✓)",
    "(b) ④ 0.77t = 100 → t = 100/0.77 = 129.87…",
    "(b) ⑤ t ≈ 129.9 μs"
   ],
   "ans": "(a) d(65) = 50.05 ≈ 50.1 mm: a 65 μs round trip means a depth of about 5 cm   (b) t ≈ 129.9 μs",
   "py": "import math\nd = lambda t: 1.54 * t / 2\nassert math.isclose(d(65), 50.05)\nt = 100 / 0.77\nassert round(t, 1) == 129.9 and math.isclose(d(t), 100)\nprint(f'd(65) = {d(65):.2f} mm, t = {t:.1f} μs')"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = x²일 때 f(x + h) = x² + h",
   "why": "입력을 x + h로 바꾸는 것과 출력에 h를 더하는 것을 혼동했다. x 자리 전체에 (x + h)를 넣어야 한다",
   "fix": "f(x + h) = (x + h)² = x² + 2xh + h²",
   "py": "f = lambda x: x**2\nassert all(f(x + h) == x**2 + 2 * x * h + h**2 for x in range(-4, 5) for h in range(-4, 5))\nassert f(3 + 1) != 3**2 + 1\nprint('(x+h)² = x² + 2xh + h²')"
  },
  {
   "wrong": "f(x) = x² − 5x에서 f(−3) = −3² − 5(−3) = −9 + 15 = 6",
   "why": "−3²은 −(3²) = −9로 계산된다. 입력 −3 전체를 괄호째 넣지 않았다",
   "fix": "f(−3) = (−3)² − 5(−3) = 9 + 15 = 24",
   "py": "f = lambda x: x**2 - 5 * x\nassert f(-3) == 24\nprint('f(-3) =', f(-3))"
  },
  {
   "wrong": "{(1, 5), (2, 5), (3, 7)}: 출력 5가 두 번 나오므로 함수가 아니다",
   "why": "함수의 조건은 \"한 입력에 한 출력\"이다. 서로 다른 입력이 같은 출력을 가지는 것(many-to-one)은 허용된다",
   "fix": "함수다. 다만 일대일(one-to-one)은 아니다",
   "py": "pairs = [(1, 5), (2, 5), (3, 7)]\nxs = [x for x, _ in pairs]\nassert len(xs) == len(set(xs))      # 입력이 겹치지 않음 → 함수\nprint('function: True, one-to-one: False')"
  },
  {
   "wrong": "y = x²의 그래프는 수평선 y = 4와 두 점에서 만나므로 함수가 아니다",
   "why": "수평선 판정은 일대일(one-to-one) 판정이다. 함수 판정은 수직선 판정으로 한다",
   "fix": "모든 수직선이 포물선과 한 점에서만 만나므로 y = x²은 함수(일대일은 아님)"
  },
  {
   "wrong": "f(x) = x²이면 f(2 + 3) = f(2) + f(3) = 4 + 9 = 13",
   "why": "f(x)를 f와 x의 곱처럼 분배했다. 함수 표기는 곱셈이 아니다",
   "fix": "f(2 + 3) = f(5) = 25",
   "py": "f = lambda x: x**2\nassert f(2 + 3) == 25 and f(2) + f(3) == 13\nprint('f(5) = 25 ≠ 13')"
  }
 ],
 "essay": {
  "q": "함수(function)의 정의를 관계(relation)와 비교해 설명하고, 순서쌍·그래프·식 각각에서 함수인지 판정하는 방법을 원리와 함께 제시하라. 함수 표기에서 흔한 계산 오류 두 가지와 예방법도 쓰라.",
  "intro": "함수는 각 입력(input)에 정확히 하나의 출력(output)이 대응하는 관계(relation)로, 출력의 중복은 허용하지만 한 입력의 출력이 둘이면 안 된다.",
  "body": [
   "순서쌍이나 표에서는 같은 입력이 서로 다른 출력과 짝지어졌는지 확인한다. 예: {(1, 3), (1, −4)}는 함수가 아니다.",
   "그래프에서는 수직선 판정(vertical line test)을 쓴다. 수직선 위의 점들은 입력이 같으므로 두 점에서 만나면 한 입력에 출력이 둘이다. 수평선 판정은 일대일 판정이라 구별해야 한다.",
   "식에서는 y에 대해 풀어 ±가 생기는지 본다. x² + y² = 25는 y = ±√(25 − x²)라 함수가 아니다.",
   "함수 표기 f(x)는 곱이 아니므로 f(x + h) ≠ f(x) + h이고, 음수 입력은 괄호째 대입해야 한다. f(x) = x² − 5x에서 f(−3) = 24이며 차분몫(difference quotient)에서 h 없는 항이 남으면 오류 신호다."
  ],
  "concl": "정의를 한 문장으로 말하고, 판정 도구가 무엇을 검사하는지 알고, 입력을 괄호째 대입하는 것이 함수 개념 숙달의 기준이다.",
  "kw": [
   "input",
   "output",
   "relation",
   "vertical line test",
   "function notation",
   "difference quotient",
   "괄호",
   "one-to-one"
  ]
 },
 "rel": [
  "fn-domain-range",
  "fn-graph-reading",
  "fn-inverse"
 ],
 "runs": [
  "False\nTrue\nf(−2) = 15 / f(x+h) 전개 검산 통과",
  "h =     1: 차분몫 = 3.0\nh =  1/10: 차분몫 = 2.1\nh = 1/100: 차분몫 = 2.01"
 ]
}
);
