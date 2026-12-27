/* 대수 코넬 노트 데이터 (pe5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-radical-equations",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "근호 방정식과 외근",
 "kw": [
  "radical equation",
  "isolate the radical",
  "extraneous solution",
  "principal square root",
  "rational exponent",
  "index",
  "square both sides"
 ],
 "cues": [
  [
   "근호 방정식을 받았을 때 첫 수는 무엇이고, 왜 그 순서인가?",
   "먼저 근호 하나를 한쪽에 고립(isolate the radical)한 뒤 지수(index)만큼 양변을 거듭제곱한다. 고립하지 않고 제곱하면 (a + b)²의 교차항 2ab에 근호가 다시 남아 근호가 없어지지 않기 때문이다."
  ],
  [
   "양변을 제곱하면 왜 외근(extraneous solution)이 생길 수 있나?",
   "a = b이면 a² = b²이지만, a² = b²이면 a = b 또는 a = −b이다. 제곱한 식은 원래 식과 부호만 다른 식(−√A = B)의 해까지 포함하므로 동치 변형이 아니고, 그 여분의 해가 외근이 된다."
  ],
  [
   "세제곱근 방정식 ∛(x − 2) = −3을 세제곱해서 풀 때도 외근을 걱정해야 하나?",
   "홀수 거듭제곱 t³은 일대일 함수라 a = b와 a³ = b³이 동치이므로 외근이 생기지 않는다. 그래서 ∛(식) = 음수도 해가 있을 수 있고, 여기서는 x − 2 = −27, x = −25이다. 계산 실수 확인용 대입은 여전히 한다."
  ],
  [
   "√(식) = (식) 꼴에서 \"숨은 조건\" 두 가지는 무엇이고 어떻게 쓰나?",
   "근호 안(radicand) ≥ 0과, 주 제곱근(principal square root)은 0 이상이므로 우변 ≥ 0이다. 후보를 구한 뒤 우변이 음수가 되는 후보는 바로 외근으로 버릴 수 있다."
  ],
  [
   "근호가 두 개인 방정식 √(x + 5) − √x = 1은 어떻게 배치해서 제곱하나?",
   "근호를 양쪽에 하나씩 두고 √(x + 5) = 1 + √x로 만든 뒤 제곱한다. 그러면 교차항 2√x 하나만 남고, 그것을 다시 고립해 한 번 더 제곱한다. 결과 x = 4이고 원래 식에 대입해 확인한다."
  ],
  [
   "x^(2/3) = 4와 x^(3/2) = 8의 해 개수가 다른 이유는?",
   "x^(2/3) = (∛x)²은 모든 실수에서 정의되고 분자가 짝수라 ±가 붙어 x = ±8 두 개다. x^(3/2) = (√x)³은 분모가 짝수라 x ≥ 0에서만 정의되므로 x = 4 하나뿐이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 근호 방정식(radical equation): 미지수가 근호(√, ∛) 안에 있거나 유리지수(rational exponent)로 올라가 있는 방정식.\n- 기본 전략: **근호 고립(isolate the radical) → 지수(index)만큼 양변 거듭제곱 → 다항식 풀기 → 원래 식에 대입 검산**.\n- 핵심 경고: 짝수 거듭제곱(제곱, 네제곱)은 동치 변형이 아니다. 그래서 **외근(extraneous solution)** 이 생긴다. 검산은 선택이 아니라 풀이의 마지막 단계다.\n- 홀수 근(∛, 다섯제곱근)은 홀수 거듭제곱해도 외근이 생기지 않는다. 그래도 계산 실수 확인을 위해 대입한다.\n- 미국 강의·시험 지시어: \"Solve and check for extraneous solutions\", \"Isolate the radical first\", \"Raise both sides to the third power\", \"Find all real solutions\".\n\n## 2. 원리: 제곱은 왜 정보를 잃나\n- a = b이면 a² = b²는 항상 참. 하지만 거꾸로 a² = b²이면 a = b **또는 a = −b**. 제곱하는 순간 \"a = −b였던 경우\"가 섞여 들어온다.\n- √(2x + 3) = x를 제곱한 2x + 3 = x²는 사실 √(2x + 3) = x와 −√(2x + 3) = x 두 방정식을 합친 것이다. 후보 x = −1은 뒤쪽(−√1 = −1)의 해라서 원래 식에서는 버려진다.\n- 주 제곱근(principal square root): √a는 항상 0 이상으로 **정의**된다. 그래서 √(식) = (식) 꼴에는 **우변 ≥ 0**이라는 숨은 조건이 있다. 이 조건으로 후보를 빠르게 거를 수 있다.\n- 홀수 거듭제곱 t ↦ t³은 증가함수(일대일)라 a³ = b³이면 반드시 a = b. 정보 손실이 없으니 외근도 없다.\n\n| 조작 | 동치인가 | 위험 | 이유 |\n|---|---|---|---|\n| 근호 고립(이항) | 예 | 없음 | 덧셈·뺄셈은 되돌릴 수 있음 |\n| 양변 제곱(짝수 거듭제곱) | 아니오 | 외근 추가 | a² = b²는 a = −b도 포함 |\n| 양변 세제곱(홀수 거듭제곱) | 예 | 없음 | t³은 일대일 함수 |\n| 양변을 근호식으로 나누기 | 아니오 | 해 손실 | 그 식이 0인 경우를 버림 |\n| 분자 짝수인 유리지수 풀기 | 주의 | ± 누락 | (∛x)² = 4는 ∛x = ±2 |\n\n## 3. 풀이 절차\n~~~text\n예: √(2x + 3) = x\n① 조건 메모: 근호 안 2x + 3 ≥ 0, 우변 x ≥ 0\n② 근호 고립(이미 고립됨) → 양변 제곱: 2x + 3 = x²\n③ x² − 2x − 3 = 0 → (x − 3)(x + 1) = 0 → 후보 3, −1\n④ 원래 식에 대입: x = 3 → √9 = 3 ✓ / x = −1 → √1 = 1 ≠ −1 ✗ (외근)\n⑤ 해집합 {3}\n~~~\n### 근호가 두 개일 때\n~~~text\n예: √(3x + 1) − √(x − 1) = 2\n① 하나만 고립: √(3x + 1) = 2 + √(x − 1)\n② 제곱: 3x + 1 = 4 + 4√(x − 1) + (x − 1)     ← (a + b)² = a² + 2ab + b²\n③ 남은 근호 고립: 2x − 2 = 4√(x − 1) → x − 1 = 2√(x − 1)\n④ 나누지 말고 인수분해: (x − 1)² = 4(x − 1) → (x − 1)(x − 5) = 0 → 후보 1, 5\n⑤ 원래 식에 대입: x = 1 → 2 − 0 = 2 ✓, x = 5 → 4 − 2 = 2 ✓ → {1, 5}\n~~~\n- 두 근호를 **양쪽에 하나씩** 두고 제곱하면 교차항이 하나만 생긴다. 두 근호를 한쪽에 둔 채 제곱하면 √(…)·√(…) 곱이 남아 오히려 복잡해진다.\n- ④에서 양변을 √(x − 1)로 나누면 x = 1을 잃는다. \"나누기 대신 한쪽으로 모아 인수분해\"가 원칙이다.\n\n### 유리지수 방정식\n- x^(m/n) = k는 양변을 n/m 제곱한다. 단 **m(분자)이 짝수면 ±** 를 붙인다. 예: x^(2/3) = 4 → x = ±4^(3/2) = ±8.\n- **n(분모)이 짝수면** x^(m/n) 자체가 x ≥ 0에서만 실수다. 예: x^(3/2) = 8 → x = 8^(2/3) = 4, 음수 후보는 없다.\n- 식 전체가 밑일 때도 같다: (x − 1)^(2/3) = 9 → x − 1 = ±27 → x = 28 또는 −26.\n\n## 4. 파이썬으로 검산\n~~~python\nimport math\ndef holds(x):\n    r = 2*x + 3\n    return r >= 0 and math.isclose(math.sqrt(r), x)\nfor x in (3, -1):            # x² − 2x − 3 = 0 의 후보\n    print(f'x = {x:>2}:', '해' if holds(x) else '외근')\nassert holds(3) and not holds(-1)\n# 제곱한 식에 대입하면 외근도 통과한다 → 검산은 반드시 원래 식에\nprint('제곱한 식에서 x = -1:', 2*(-1) + 3 == (-1)**2)\n~~~\n~~~python\nimport math\nf = lambda x: math.sqrt(3*x + 1) - math.sqrt(x - 1)\nfor x in (1, 5):\n    print(f'x = {x}: 좌변 = {f(x)}')\n    assert math.isclose(f(x), 2)\nreal23 = lambda t: math.cbrt(t) ** 2      # 실수 (t)^(2/3)\nfor x in (28, -26):\n    assert math.isclose(real23(x - 1), 9)\nprint('(x-1)^(2/3) = 9 의 해 28, -26 확인')\nz = (-27) ** (2/3)                         # 파이썬은 복소수 주값을 준다\nprint('(-27) ** (2/3) =', complex(round(z.real, 3), round(z.imag, 3)))\n~~~\n- 마지막 줄처럼 파이썬은 음수의 분수 거듭제곱을 **복소수 주값**으로 계산한다. 실수 세제곱근이 필요하면 math.cbrt를 명시적으로 쓴다. 계산기·소프트웨어마다 처리 방식이 다르니 \"실수 근을 원하는지\"를 스스로 의식하는 습관이 중요하다.\n\n## 5. 흔한 실수와 함정\n- **고립 없이 제곱**: √x + 3 = x를 그대로 제곱하면 x + 6√x + 9 = x²로 근호가 남는다. 먼저 √x = x − 3으로 만든다.\n- **교차항 누락**: (1 + √x)²을 1 + x로 계산. 정답은 1 + 2√x + x.\n- **검산 생략 또는 엉뚱한 식에 검산**: 제곱 후의 식에는 외근도 대입하면 성립한다. 반드시 **원래 식**에 대입.\n- **공통 근호로 나누기**: 해를 잃는다. 한쪽으로 모아 인수분해.\n- **유리지수의 ± 누락**: x^(2/3) = 4에서 8만 적는 실수.\n- **홀수 근을 짝수 근처럼 취급**: ∛(식) = −3을 \"근호는 음수가 될 수 없으니 해 없음\"으로 판단. 음수가 못 되는 것은 짝수 근뿐이다. 반대로 √(식) = −3은 제곱할 필요도 없이 바로 ∅(no solution).\n- **해가 없을 때의 표기**: 미국 교재는 \"no solution\" 또는 ∅로 쓴다. {∅}는 원소가 하나인 집합이라 틀린 표기다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 물리에서 매질의 음속은 c = √(B/ρ) (B: 체적탄성률 bulk modulus, ρ: 밀도)로 쓴다. B에 대해 풀면 양변 제곱으로 B = ρc². c > 0이라 외근 문제는 없다. 속도·길이 같은 물리량은 **양수라는 정의역**이 외근을 걸러 주는 실전 필터다.\n- 역제곱 법칙 I = P/(4πr²)을 r에 대해 풀면 r = √(P/(4πI)). 음의 근은 거리라서 버린다(상세는 '반비례·역제곱 모델과 유리함수 응용').\n\n> 메타인지 포인트: \"풀었다\"와 \"맞았다\"는 다르다. 근호 방정식에서 후보를 원래 식에 넣어 보지 않았다면 아직 답을 낸 것이 아니다. 스스로 점검: 내가 한 조작 중 짝수 거듭제곱이 있었나? 근호식으로 나눈 적이 있나? 둘 중 하나라도 있으면 검산 또는 해 손실 확인이 필요하다.",
 "sum": "근호 방정식은 근호를 고립(isolate the radical)한 뒤 지수만큼 거듭제곱해 다항식으로 바꿔 푼다. 짝수 거듭제곱은 a = −b인 경우까지 끌어들이므로 외근(extraneous solution)이 생길 수 있어 원래 식 대입 검산이 필수이고, 유리지수(rational exponent)는 분자가 짝수면 ±, 분모가 짝수면 x ≥ 0 조건을 챙긴다.",
 "terms": [
  {
   "en": "radical equation",
   "ko": "근호 방정식",
   "d": "미지수가 근호 안에 있는 방정식. 교재 단원명 \"Equations Involving Radicals\"로 자주 나옴"
  },
  {
   "en": "radicand",
   "ko": "근호 안의 식(피개법수)",
   "d": "√ 기호 아래의 식. \"The radicand must be nonnegative\"처럼 정의역을 말할 때 씀 (RAD-ih-kand)"
  },
  {
   "en": "index",
   "ko": "근의 지수",
   "d": "ⁿ√x에서 n. index가 짝수면 radicand ≥ 0 조건이 생김"
  },
  {
   "en": "principal square root",
   "ko": "주 제곱근",
   "d": "0 이상인 제곱근. √9는 3이지 ±3이 아님"
  },
  {
   "en": "isolate the radical",
   "ko": "근호를 고립하다",
   "d": "근호 항만 한쪽에 남기는 단계. 강의에서 \"First, isolate the radical\"로 시작"
  },
  {
   "en": "extraneous solution",
   "ko": "외근(무연근)",
   "d": "풀이 중 생겼지만 원래 식을 만족하지 않는 값. \"Check for extraneous solutions\" 지시가 거의 항상 붙음 (ek-STRAY-nee-us)"
  },
  {
   "en": "raise both sides to the nth power",
   "ko": "양변을 n제곱하다",
   "d": "근호를 없애는 조작. 짝수 n이면 외근 위험"
  },
  {
   "en": "rational exponent",
   "ko": "유리지수",
   "d": "x^(m/n) = (ⁿ√x)^m. \"Rewrite using rational exponents\" 문제로 나옴"
  },
  {
   "en": "cube root",
   "ko": "세제곱근",
   "d": "∛x. 모든 실수에서 정의되고 음수 값도 가짐"
  },
  {
   "en": "no solution",
   "ko": "해 없음",
   "d": "해집합이 공집합(∅, empty set)일 때 쓰는 답 형식"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve and check for extraneous solutions: √(2x + 3) = x",
   "steps": [
    "① 조건: 2x + 3 ≥ 0, x ≥ 0 (우변이 주 제곱근과 같아야 함)",
    "② 양변 제곱: 2x + 3 = x²",
    "③ x² − 2x − 3 = 0 → (x − 3)(x + 1) = 0 → 후보 x = 3, −1",
    "④ 검산: √9 = 3 ✓ / x = −1이면 √1 = 1 ≠ −1 → 외근"
   ],
   "ans": "x = 3  (x = −1은 extraneous)",
   "py": "import math\ncands = [3, -1]\ngood = [x for x in cands if 2*x + 3 >= 0 and math.isclose(math.sqrt(2*x + 3), x)]\nassert good == [3]\nprint('solution:', good)"
  },
  {
   "lvl": 2,
   "q": "Solve: √(x + 5) − √x = 1",
   "steps": [
    "① 근호를 양쪽에 하나씩: √(x + 5) = 1 + √x",
    "② 제곱: x + 5 = 1 + 2√x + x",
    "③ 정리: 4 = 2√x → √x = 2",
    "④ 제곱: x = 4",
    "⑤ 검산: √9 − √4 = 3 − 2 = 1 ✓"
   ],
   "ans": "x = 4",
   "py": "import math\nx = 4\nassert math.isclose(math.sqrt(x + 5) - math.sqrt(x), 1)\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "(x − 1)^(2/3) = 9 의 모든 실수해를 구하라.",
   "steps": [
    "① (∛(x − 1))² = 9 → ∛(x − 1) = ±3  (분자 2가 짝수라 ±)",
    "② 세제곱: x − 1 = ±27",
    "③ x = 28 또는 x = −26",
    "④ 검산: ∛27 = 3, 3² = 9 ✓ / ∛(−27) = −3, (−3)² = 9 ✓"
   ],
   "ans": "x = 28 또는 x = −26",
   "py": "import math\nsols = [28, -26]\nfor x in sols:\n    assert math.isclose(math.cbrt(x - 1) ** 2, 9)\nprint('solutions:', sols)"
  },
  {
   "lvl": 3,
   "q": "Solve: √(3x + 1) − √(x − 1) = 2",
   "steps": [
    "① √(3x + 1) = 2 + √(x − 1)",
    "② 제곱: 3x + 1 = 4 + 4√(x − 1) + x − 1",
    "③ 정리: 2x − 2 = 4√(x − 1) → x − 1 = 2√(x − 1)",
    "④ 제곱(나누지 않음): (x − 1)² = 4(x − 1)",
    "⑤ (x − 1)(x − 5) = 0 → 후보 1, 5",
    "⑥ 검산: x = 1 → 2 − 0 = 2 ✓ / x = 5 → 4 − 2 = 2 ✓"
   ],
   "ans": "x = 1 또는 x = 5",
   "py": "import math\nf = lambda x: math.sqrt(3*x + 1) - math.sqrt(x - 1)\nsols = [1, 5]\nassert all(math.isclose(f(x), 2) for x in sols)\nprint('solutions:', sols)"
  },
  {
   "lvl": 3,
   "q": "The speed of sound in a medium is modeled by c = √(B/ρ), where B is the bulk modulus (Pa) and ρ is the density (kg/m³). Solve for B. Then find B when ρ = 1,000 kg/m³ and c = 1,540 m/s (example values). Write in scientific notation with 3 significant digits.",
   "steps": [
    "① 양변 제곱: c² = B/ρ  (c > 0이라 외근 없음)",
    "② 양변 × ρ: B = ρc²",
    "③ 대입: B = 1000 × 1540² = 1000 × 2,371,600",
    "④ B = 2,371,600,000 Pa ≈ 2.37 × 10⁹ Pa"
   ],
   "ans": "B = ρc², B ≈ 2.37 × 10⁹ Pa",
   "py": "import math\nrho, c = 1000, 1540\nB = rho * c**2\nassert B == 2_371_600_000\nassert math.isclose(math.sqrt(B / rho), c)\nprint(f'B = {B:.2e} Pa')"
  }
 ],
 "traps": [
  {
   "wrong": "√(x + 7) = x − 5 → 제곱: x + 7 = x² − 10x + 25 → x² − 11x + 18 = 0 → (x − 2)(x − 9) = 0. 답 x = 2, 9",
   "why": "검산 누락. x = 2이면 좌변 √9 = 3, 우변 2 − 5 = −3. 주 제곱근은 음수가 될 수 없으니 x = 2는 외근이다.",
   "fix": "후보를 원래 식에 대입하거나 우변 x − 5 ≥ 0 조건으로 거른다. 해는 x = 9뿐.",
   "py": "import math\ngood = [x for x in (2, 9) if math.isclose(math.sqrt(x + 7), x - 5)]\nassert good == [9]\nprint(good)"
  },
  {
   "wrong": "√(x + 5) = 1 + √x → 제곱: x + 5 = 1 + x → 5 = 1 (모순). 답: no solution",
   "why": "(1 + √x)²을 1 + x로 계산해 교차항 2√x를 빠뜨렸다. (a + b)² ≠ a² + b².",
   "fix": "x + 5 = 1 + 2√x + x → √x = 2 → x = 4. 검산 √9 − √4 = 1 ✓",
   "py": "import math\nassert math.isclose(math.sqrt(4 + 5), 1 + math.sqrt(4))\nprint('x = 4')"
  },
  {
   "wrong": "x − 1 = 2√(x − 1) → 양변을 √(x − 1)로 나눔: √(x − 1) = 2 → x = 5. 답 {5}",
   "why": "√(x − 1)이 0일 수 있는데(x = 1) 그 식으로 나누어 해 x = 1을 잃었다. 나누기는 해를 잃는 조작이다.",
   "fix": "한쪽으로 모아 인수분해: (x − 1)² − 4(x − 1) = 0 → (x − 1)(x − 5) = 0 → {1, 5}, 둘 다 검산 통과."
  },
  {
   "wrong": "x^(2/3) = 4 → x = 4^(3/2) = 8. 답 x = 8",
   "why": "x^(2/3) = (∛x)²이므로 ∛x = ±2이다. 분자가 짝수인 지수를 되돌릴 때 ±를 빠뜨렸다.",
   "fix": "x = ±4^(3/2) = ±8. 검산: (∛(−8))² = (−2)² = 4 ✓. 답 x = −8, 8",
   "py": "import math\nassert all(math.isclose(math.cbrt(x) ** 2, 4) for x in (-8, 8))\nprint([-8, 8])"
  },
  {
   "wrong": "∛(x − 2) = −3 → 근호의 값은 음수가 될 수 없으므로 no solution",
   "why": "음수가 될 수 없는 것은 짝수 근(√)뿐이다. 세제곱근은 음수 값을 가진다.",
   "fix": "세제곱: x − 2 = −27 → x = −25. 검산 ∛(−27) = −3 ✓",
   "py": "import math\nassert math.isclose(math.cbrt(-25 - 2), -3)\nprint(-25)"
  }
 ],
 "essay": {
  "q": "근호 방정식을 풀 때 외근이 생기는 원리와 해를 잃는 원리를 대비해 설명하고, 근호가 두 개인 방정식의 풀이 절차와 검산 습관을 예와 함께 제시하라.",
  "intro": "근호 방정식은 근호를 없애기 위해 양변을 거듭제곱하는데, 이 조작이 동치가 아닐 때 외근이 생기고, 반대로 식으로 나누는 조작은 해를 잃게 만든다.",
  "body": [
   "외근의 원리: a² = b²는 a = b 또는 a = −b를 뜻하므로 짝수 거듭제곱은 부호가 다른 식의 해까지 끌어들인다. 주 제곱근은 0 이상이므로 √A = B에서 B < 0인 후보는 외근이다. 홀수 거듭제곱은 일대일이라 외근이 없다.",
   "해 손실의 원리: x − 1 = 2√(x − 1)처럼 양변을 식으로 나누면 그 식이 0인 경우(x = 1)를 버리게 된다. 한쪽으로 모아 인수분해하면 손실이 없다.",
   "두 근호의 절차: √(3x + 1) − √(x − 1) = 2에서 근호를 양쪽에 하나씩 두고 제곱하고, 남은 근호를 다시 고립해 제곱한다. 후보 1, 5를 얻는다.",
   "검산 습관: 후보는 제곱 전의 원래 식에 대입한다. 제곱한 식에는 외근도 맞기 때문이다. 정의역(radicand ≥ 0)과 물리량의 양수 조건도 함께 확인한다."
  ],
  "concl": "짝수 거듭제곱 뒤에는 반드시 원래 식 검산, 식으로 나누는 대신 인수분해라는 두 규칙이 근호 방정식 풀이의 안전장치다.",
  "kw": [
   "extraneous",
   "isolate",
   "square both sides",
   "principal square root",
   "인수분해",
   "검산",
   "radicand",
   "rational exponent"
  ]
 },
 "rel": [
  "pe-rational-equations",
  "pe-power-functions",
  "pe-equation-strategy"
 ],
 "runs": [
  "x =  3: 해\nx = -1: 외근\n제곱한 식에서 x = -1: True",
  "x = 1: 좌변 = 2.0\nx = 5: 좌변 = 2.0\n(x-1)^(2/3) = 9 의 해 28, -26 확인\n(-27) ** (2/3) = (-4.5+7.794j)"
 ]
},
{
 "id": "pe-linear-abs-inequalities",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "일차·복합·절댓값 방정식과 부등식",
 "kw": [
  "linear inequality",
  "reverse the inequality",
  "compound inequality",
  "intersection",
  "union",
  "absolute value inequality",
  "interval notation",
  "tolerance"
 ],
 "cues": [
  [
   "부등식 양변에 음수를 곱하거나 나누면 왜 부등호 방향이 바뀌나?",
   "음수를 곱하는 것은 수직선에서 0을 기준으로 뒤집는(reflect) 것이라 크기 순서가 거꾸로 된다. 예로 2 < 5에 −1을 곱하면 −2 > −5이다. 그래서 \"reverse the inequality symbol\"이 규칙이 된다."
  ],
  [
   "|x − a| < b와 |x − a| > b를 각각 어떤 형태로 바꾸나? (b > 0)",
   "|x − a| < b는 \"a에서 거리 b 미만\"이므로 a − b < x < a + b인 하나의 구간(and, intersection)이다. |x − a| > b는 \"거리 b 초과\"이므로 x < a − b 또는 x > a + b인 두 구간의 합집합(or, union)이다."
  ],
  [
   "|2x − 1| < −4와 |2x − 1| > −4를 보면 첫 수는?",
   "풀이 전에 우변 부호부터 본다. 절댓값은 항상 0 이상이므로 음수보다 작을 수 없어 첫 식은 ∅(no solution), 항상 음수보다 크므로 둘째 식은 모든 실수 (−∞, ∞)이다."
  ],
  [
   "compound inequality에서 and와 or는 집합으로 각각 무엇이고, 연쇄 부등식으로 쓸 수 있는 것은?",
   "and는 두 해집합의 교집합(intersection, ∩), or는 합집합(union, ∪)이다. a < x < b 같은 연쇄 표기는 and일 때만 가능하고, or를 연쇄로 쓰면 7 < x < −3 같은 모순이 생긴다."
  ],
  [
   "측정값이 5.0 cm ± 0.2 cm로 허용된다는 말을 절댓값 부등식과 구간 표기로 바꾸면?",
   "|L − 5.0| ≤ 0.2이고, 4.8 ≤ L ≤ 5.2, 구간 표기로 [4.8, 5.2]이다. 허용 오차(tolerance)는 \"중심에서의 거리 ≤ 오차\"라는 절댓값의 기하적 의미와 같다."
  ],
  [
   "|A| = |B| 꼴의 방정식은 왜 두 경우만 보면 되나?",
   "절댓값이 같다는 것은 두 수가 같거나 부호만 반대라는 뜻이므로 A = B 또는 A = −B 두 경우로 충분하다. 예로 |x + 1| = |2x − 4|는 x = 5와 x = 1이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 일차부등식(linear inequality)은 일차방정식과 같은 순서로 풀되, **음수를 곱하거나 나눌 때 부등호를 뒤집는다**(reverse the inequality symbol).\n- 복합부등식(compound inequality): **and = 교집합(intersection)**, **or = 합집합(union)**. 연쇄 표기 a < x < b는 and에만 쓴다.\n- 절댓값은 **거리**다. |x − a|는 \"x와 a 사이의 거리\". 이 그림 하나로 방정식·부등식이 모두 풀린다.\n- 미국 교재는 답을 거의 항상 **구간 표기(interval notation)** 로 요구한다: \"Write the solution set in interval notation\". 괄호 ( )는 끝점 제외, 대괄호 [ ]는 포함, ∞ 옆은 항상 ( ).\n\n## 2. 원리\n### 부등호가 뒤집히는 이유\n- a < b이면 b − a > 0. 양변에 −1을 곱하면 −a − (−b) = b − a > 0, 즉 −a > −b. 수직선에서 음수 곱하기는 0을 중심으로 한 **반사(reflection)** 라 순서가 바뀐다.\n- 같은 원리로 **감소함수를 양변에 적용하면** 부등호가 뒤집힌다. 예: 0 < a < b이면 1/a > 1/b. 초음파의 λ = c/f에서 주파수 범위를 파장 범위로 바꿀 때 끝점이 뒤바뀌는 이유다.\n\n### 절댓값 = 거리\n| 형태 (b > 0) | 거리 해석 | 풀어 쓴 형태 | 해집합 모양 |\n|---|---|---|---|\n| 절댓값(x − a) = b | a에서 거리 정확히 b | x = a − b 또는 x = a + b | 점 두 개 |\n| 절댓값(x − a) < b | a에서 거리 b 미만 | a − b < x < a + b | 구간 하나(and) |\n| 절댓값(x − a) > b | a에서 거리 b 초과 | x < a − b 또는 x > a + b | 바깥 두 구간(or) |\n| 절댓값 < 음수 | 거리는 음수 미만 불가 | 없음 | ∅ |\n| 절댓값 > 음수 | 거리는 항상 음수보다 큼 | 모든 실수 | (−∞, ∞) |\n\n- \"Less thAND, GreatOR\" 라는 미국 강의 암기법이 있다: 작다(<)는 and, 크다(>)는 or.\n- |ax + b| 꼴은 먼저 절댓값을 고립(isolate the absolute value)한 뒤 위 표를 적용한다. 예: 3|x − 2| + 1 ≤ 7 → |x − 2| ≤ 2 → [0, 4].\n\n## 3. 풀이 절차\n~~~text\n예 1: −4 < (2x − 1)/3 ≤ 5        (연쇄 부등식: 세 부분에 같은 조작)\n① × 3:   −12 < 2x − 1 ≤ 15\n② + 1:   −11 < 2x ≤ 16\n③ ÷ 2:   −5.5 < x ≤ 8   → (−11/2, 8]\n\n예 2: |2x − 3| ≥ 7               (크다 → or)\n① 2x − 3 ≤ −7  또는  2x − 3 ≥ 7\n② x ≤ −2  또는  x ≥ 5\n③ (−∞, −2] ∪ [5, ∞)\n\n예 3: |x + 1| = |2x − 4|         (같거나 부호 반대)\n① x + 1 = 2x − 4 → x = 5\n② x + 1 = −(2x − 4) → 3x = 3 → x = 1\n③ {1, 5}\n~~~\n- 결과를 **수직선**에 그려 보면 and/or 혼동, 끝점 포함 여부 실수가 대부분 잡힌다. 미국 시험은 수직선 그림(number line graph)을 고르는 객관식도 자주 낸다: 열린 원(open circle) = 제외, 닫힌 원(closed circle) = 포함.\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-40, 41)]          # −10 ~ 10, 0.25 간격\nclaim = lambda x: x <= -2 or x >= 5                # (−∞, −2] ∪ [5, ∞)\nassert all((abs(2*x - 3) >= 7) == claim(x) for x in grid)\nsol = [x for x in grid if abs(2*x - 3) >= 7]\nprint('경계 −2, 5 포함:', F(-2) in sol, F(5) in sol)\nprint('왼쪽 끝 최댓값:', max(x for x in sol if x < 0), '/ 오른쪽 시작:', min(x for x in sol if x > 0))\n~~~\n~~~python\ntarget, tol = 6.0, 0.3            # 가상의 팬텀 표적 깊이(cm)와 허용 오차\nlo, hi = target - tol, target + tol\nt_lo, t_hi = 13 * lo, 13 * hi     # 왕복 13 μs당 깊이 1 cm\nprint(f'깊이 [{lo:.1f}, {hi:.1f}] cm → 왕복 시간 [{t_lo:.1f}, {t_hi:.1f}] μs')\nassert round(t_lo, 1) == 74.1 and round(t_hi, 1) == 81.9\nfor f in (2, 10):                 # λ = 1.54/f (mm, f는 MHz) — 감소함수\n    print(f'f = {f:>2} MHz → λ = {1.54 / f:.3f} mm')\n~~~\n- 격자 검사(grid check)는 증명이 아니지만, 끝점 포함 여부와 and/or 혼동 같은 **구조적 실수**를 잡는 데 매우 효과적이다.\n\n## 5. 흔한 실수와 함정\n- **음수로 나누고 부등호 유지**: −2x > 6 → x > −3 (틀림). 정답 x < −3. 변수 항을 양수 쪽으로 옮겨 음수 나눗셈 자체를 피하는 방법도 있다.\n- **절댓값 > b를 연쇄로 씀**: −5 > x − 2 > 5는 성립하는 x가 없다. \"or\"는 두 부등식으로 따로 쓴다.\n- **아래쪽 경계 누락**: |x + 3| < 5를 x + 3 < 5로만 풀어 x < 2. 정답 −8 < x < 2.\n- **절댓값을 고립하지 않고 분해**: 3|x − 2| + 1 ≤ 7을 3(x − 2) + 1 ≤ 7과 −(…)로 나누는 실수. 먼저 고립.\n- **구간 표기 오류**: x ≥ −3을 (−3, ∞]로 씀. 정답 [−3, ∞). ∞는 수가 아니라 항상 ( ).\n- **우변이 음수인 경우를 기계적으로 풂**: |x − 4| < −2를 풀어 구간을 적음. 정답 ∅.\n- **감소함수 변환에서 끝점 순서**: 2 ≤ f ≤ 10을 λ = 1.54/f로 바꾸며 0.77 ≤ λ ≤ 0.154로 씀. 정답 0.154 ≤ λ ≤ 0.77.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- **허용 오차(tolerance)**: 측정·교정 사양 \"6.0 cm ± 0.3 cm\"는 |d − 6.0| ≤ 0.3. 13 μs rule(왕복 13 μs당 1 cm)을 곱하면 왕복 시간 [74.1, 81.9] μs. 양수를 곱했으므로 부등호 방향 유지.\n- **파장 범위**: c = 1.54 mm/μs, λ = c/f. 주파수 2~10 MHz라면 λ는 0.154~0.77 mm. 주파수가 커질수록 파장이 짧아지는 반비례 관계라 끝점이 뒤바뀐다. 위 수치는 이 계산을 위한 예시 범위다.\n\n> 메타인지 포인트: 부등식 문제를 다 풀었다면 두 가지를 스스로 묻는다. ① 음수 곱셈·나눗셈 또는 감소함수 변환을 했는가(했다면 방향을 바꿨나)? ② 답이 \"한 덩어리 구간\"인가 \"바깥 두 구간\"인가를 거리 그림으로 설명할 수 있는가? 설명이 안 되면 공식을 외운 것이지 이해한 것이 아니다.",
 "sum": "일차부등식은 음수를 곱하거나 나눌 때 부등호를 뒤집고(reverse the inequality), 복합부등식은 and를 교집합, or를 합집합으로 처리한다. 절댓값은 거리이므로 |x − a| < b는 한 구간(a − b, a + b), |x − a| > b는 바깥 두 구간이고, 우변이 음수면 ∅ 또는 모든 실수이며, 답은 interval notation으로 쓴다.",
 "terms": [
  {
   "en": "linear inequality",
   "ko": "일차부등식",
   "d": "ax + b < c 꼴. \"Solve the linear inequality and graph the solution set\""
  },
  {
   "en": "reverse the inequality symbol",
   "ko": "부등호 방향을 바꾸다",
   "d": "음수로 곱하거나 나눌 때. 강의에서 \"flip the sign\"이라고도 말함"
  },
  {
   "en": "compound inequality",
   "ko": "복합부등식",
   "d": "and 또는 or로 연결된 두 부등식. −3 < x ≤ 5처럼 연쇄로도 씀"
  },
  {
   "en": "intersection",
   "ko": "교집합",
   "d": "∩. and 조건의 해. \"the intersection of the two solution sets\""
  },
  {
   "en": "union",
   "ko": "합집합",
   "d": "∪. or 조건의 해. 구간 두 개를 ∪로 이어 씀"
  },
  {
   "en": "interval notation",
   "ko": "구간 표기",
   "d": "[a, b), (−∞, 3] 같은 표기. 답 형식으로 가장 자주 요구됨"
  },
  {
   "en": "set-builder notation",
   "ko": "조건제시법",
   "d": "{x | x ≥ 2}. 구간 표기 대신 요구되기도 함"
  },
  {
   "en": "absolute value",
   "ko": "절댓값",
   "d": "|x|. 0에서의 거리. \"absolute value equation/inequality\""
  },
  {
   "en": "tolerance",
   "ko": "허용 오차",
   "d": "중심값에서 허용되는 최대 편차. |x − a| ≤ t로 모델링"
  },
  {
   "en": "open circle / closed circle",
   "ko": "빈 원 / 채운 원",
   "d": "수직선 그래프에서 끝점 제외 / 포함 표시"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve 5 − 3x ≤ 14. Write the solution set in interval notation.",
   "steps": [
    "① 양변 − 5: −3x ≤ 9",
    "② 양변 ÷ (−3), 부등호 뒤집기: x ≥ −3",
    "③ 구간 표기: [−3, ∞)"
   ],
   "ans": "[−3, ∞)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-60, 61)]\nassert all((5 - 3*x <= 14) == (x >= -3) for x in grid)\nprint('[-3, oo)')"
  },
  {
   "lvl": 2,
   "q": "Solve −4 < (2x − 1)/3 ≤ 5. Write the answer in interval notation.",
   "steps": [
    "① 세 부분 × 3: −12 < 2x − 1 ≤ 15",
    "② + 1: −11 < 2x ≤ 16",
    "③ ÷ 2: −11/2 < x ≤ 8",
    "④ 구간: (−11/2, 8]"
   ],
   "ans": "(−11/2, 8]  즉 (−5.5, 8]",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-80, 81)]\nassert all((-4 < (2*x - 1) / 3 <= 5) == (F(-11, 2) < x <= 8) for x in grid)\nprint('(-11/2, 8]')"
  },
  {
   "lvl": 2,
   "q": "Solve |2x − 3| ≥ 7. Write the solution set in interval notation.",
   "steps": [
    "① \"크거나 같다\" → or: 2x − 3 ≤ −7 또는 2x − 3 ≥ 7",
    "② 2x ≤ −4 또는 2x ≥ 10",
    "③ x ≤ −2 또는 x ≥ 5",
    "④ (−∞, −2] ∪ [5, ∞)"
   ],
   "ans": "(−∞, −2] ∪ [5, ∞)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-80, 81)]\nassert all((abs(2*x - 3) >= 7) == (x <= -2 or x >= 5) for x in grid)\nprint('(-oo, -2] U [5, oo)')"
  },
  {
   "lvl": 2,
   "q": "Solve: |x + 1| = |2x − 4|",
   "steps": [
    "① 경우 1 (같다): x + 1 = 2x − 4 → x = 5",
    "② 경우 2 (부호 반대): x + 1 = −(2x − 4) = −2x + 4 → 3x = 3 → x = 1",
    "③ 검산: |6| = |6| ✓, |2| = |−2| ✓"
   ],
   "ans": "x = 1 또는 x = 5",
   "py": "sols = [1, 5]\nassert all(abs(x + 1) == abs(2*x - 4) for x in sols)\nassert [x for x in range(-100, 101) if abs(x + 1) == abs(2*x - 4)] == sols\nprint(sols)"
  },
  {
   "lvl": 3,
   "q": "A phantom target should be imaged at a depth of 6.0 cm with a tolerance of ±0.3 cm (hypothetical specification). (a) Write an absolute value inequality for the acceptable depth d and solve it. (b) Using the 13 μs per cm round-trip rule, find the acceptable range of round-trip time t. Round to the nearest tenth.",
   "steps": [
    "① (a) 중심 6.0에서 거리 ≤ 0.3: |d − 6.0| ≤ 0.3",
    "② −0.3 ≤ d − 6.0 ≤ 0.3 → 5.7 ≤ d ≤ 6.3 → [5.7, 6.3] cm",
    "③ (b) t = 13d (양수 곱 → 방향 유지)",
    "④ 13 × 5.7 = 74.1, 13 × 6.3 = 81.9 → [74.1, 81.9] μs"
   ],
   "ans": "(a) |d − 6.0| ≤ 0.3, 5.7 ≤ d ≤ 6.3 cm  (b) 74.1 ≤ t ≤ 81.9 μs",
   "py": "lo, hi = 6.0 - 0.3, 6.0 + 0.3\nassert round(lo, 1) == 5.7 and round(hi, 1) == 6.3\nassert round(13 * lo, 1) == 74.1 and round(13 * hi, 1) == 81.9\nprint([round(13 * lo, 1), round(13 * hi, 1)])"
  },
  {
   "lvl": 3,
   "q": "초음파 탐촉자 주파수 f가 2 ≤ f ≤ 10 (MHz)일 때(예시 범위), 연부조직에서 파장 λ = 1.54/f (mm)의 범위를 구하라. (c = 1.54 mm/μs) 소수 셋째 자리까지.",
   "steps": [
    "① λ = 1.54/f는 f > 0에서 감소함수 → 끝점 순서가 뒤바뀜",
    "② f = 10 → λ = 0.154 mm (최소)",
    "③ f = 2 → λ = 0.770 mm (최대)",
    "④ 0.154 ≤ λ ≤ 0.770 → [0.154, 0.770] mm"
   ],
   "ans": "0.154 ≤ λ ≤ 0.770 mm",
   "py": "import math\nlam = lambda f: 1.54 / f\nfs = [2 + k * 0.01 for k in range(801)]\nvals = [lam(f) for f in fs]\nassert math.isclose(min(vals), 0.154) and math.isclose(max(vals), 0.77)\nprint(round(min(vals), 3), round(max(vals), 3))"
  }
 ],
 "traps": [
  {
   "wrong": "−2x > 6 → 양변 ÷ (−2) → x > −3",
   "why": "음수로 나눴는데 부등호 방향을 그대로 두었다. 음수 곱셈·나눗셈은 순서를 뒤집는다.",
   "fix": "x < −3, 구간 (−∞, −3). 확인: x = −4 → 8 > 6 ✓, x = 0 → 0 > 6 ✗",
   "py": "assert all((-2*x > 6) == (x < -3) for x in range(-50, 51))\nprint('x < -3')"
  },
  {
   "wrong": "|x − 2| > 5 → −5 > x − 2 > 5 → −3 > x > 7 → 성립하는 x가 없으므로 no solution",
   "why": "\"크다\"는 or 조건인데 and처럼 연쇄 부등식으로 묶었다. 연쇄 표기는 교집합만 나타낼 수 있다.",
   "fix": "x − 2 < −5 또는 x − 2 > 5 → x < −3 또는 x > 7 → (−∞, −3) ∪ (7, ∞)",
   "py": "assert all((abs(x - 2) > 5) == (x < -3 or x > 7) for x in range(-50, 51))\nprint('(-oo,-3) U (7,oo)')"
  },
  {
   "wrong": "|x + 3| < 5 → x + 3 < 5 → x < 2. 답 (−∞, 2)",
   "why": "절댓값 기호를 그냥 지워 위쪽 조건만 풀었다. x = −10이면 |−7| = 7 > 5인데 답에 포함되어 버린다.",
   "fix": "−5 < x + 3 < 5 → −8 < x < 2 → (−8, 2)",
   "py": "assert all((abs(x + 3) < 5) == (-8 < x < 2) for x in range(-50, 51))\nprint('(-8, 2)')"
  },
  {
   "wrong": "|x − 4| < −2 → x − 4 < −2 또는 x − 4 > 2 → (−∞, 2) ∪ (6, ∞)",
   "why": "우변이 음수인데 기계적으로 공식을 적용했다(그것도 > 꼴 공식을). 절댓값은 0 이상이라 음수보다 작을 수 없다.",
   "fix": "해 없음, ∅ (no solution)",
   "py": "assert not any(abs(x - 4) < -2 for x in range(-100, 101))\nprint('no solution')"
  },
  {
   "wrong": "x ≥ −3 의 해를 구간으로 (−3, ∞] 라고 씀",
   "why": "끝점 −3은 포함(≥)이므로 대괄호여야 하고, ∞는 도달하는 수가 아니라서 대괄호를 쓸 수 없다.",
   "fix": "[−3, ∞)"
  }
 ],
 "essay": {
  "q": "절댓값 부등식 |x − a| < b와 |x − a| > b의 풀이를 거리 개념으로 설명하고, 부등호 방향이 바뀌는 경우를 정리한 뒤, 허용 오차 응용 예를 제시하라.",
  "intro": "절댓값 |x − a|는 수직선 위 x와 a 사이의 거리이므로, 절댓값 부등식은 \"중심 a에서 얼마나 떨어져 있나\"를 묻는 문제로 바꾸어 풀 수 있다.",
  "body": [
   "|x − a| < b (b > 0)는 거리가 b 미만인 점들이라 a − b < x < a + b인 한 구간, 즉 and 조건의 교집합(intersection)이다.",
   "|x − a| > b는 거리가 b 초과인 점들이라 x < a − b 또는 x > a + b인 바깥 두 구간, 즉 or 조건의 합집합(union)이며 연쇄 부등식으로 쓸 수 없다. 우변이 음수면 각각 ∅와 모든 실수가 된다.",
   "부등호 방향은 양변에 음수를 곱하거나 나눌 때, 그리고 1/x 같은 감소함수를 적용할 때 바뀐다. 음수 곱은 수직선에서 반사이기 때문이다.",
   "허용 오차(tolerance) 예: 깊이 6.0 ± 0.3 cm는 |d − 6.0| ≤ 0.3, 즉 [5.7, 6.3]이고, 13 μs rule로 바꾸면 왕복 시간 [74.1, 81.9] μs이다. 답은 interval notation으로 쓴다."
  ],
  "concl": "절댓값을 거리로, and·or를 교집합·합집합으로 해석하면 공식을 외우지 않고도 구간의 모양을 예측하고 검산할 수 있다.",
  "kw": [
   "absolute value",
   "distance",
   "intersection",
   "union",
   "reverse",
   "interval notation",
   "tolerance",
   "compound"
  ]
 },
 "rel": [
  "fn-real-numbers",
  "fn-piecewise-abs",
  "pe-poly-rational-inequalities"
 ],
 "runs": [
  "경계 −2, 5 포함: True True\n왼쪽 끝 최댓값: -2 / 오른쪽 시작: 5",
  "깊이 [5.7, 6.3] cm → 왕복 시간 [74.1, 81.9] μs\nf =  2 MHz → λ = 0.770 mm\nf = 10 MHz → λ = 0.154 mm"
 ]
},
{
 "id": "pe-poly-rational-inequalities",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "다항·유리 부등식(부호표)",
 "kw": [
  "polynomial inequality",
  "rational inequality",
  "sign chart",
  "critical value",
  "test point",
  "multiplicity",
  "interval notation"
 ],
 "cues": [
  [
   "다항·유리 부등식을 보면 가장 먼저 무엇을 하나?",
   "모든 항을 한쪽으로 옮겨 \"식 ? 0\" 꼴로 만들고 하나의 분수로 합친 뒤 인수분해한다. 부호표(sign chart)는 0과의 비교에서만 작동하기 때문이다."
  ],
  [
   "부호표 방법은 왜 통하나? (구간 안에서 부호가 일정한 이유)",
   "다항식과 유리식은 정의된 곳에서 연속이므로, 0을 지나지 않고는 부호가 바뀔 수 없다. 부호가 바뀔 수 있는 곳은 분자의 영점과 분모의 영점(임계값, critical value)뿐이라서 그 사이 구간은 시험점(test point) 하나로 부호가 결정된다."
  ],
  [
   "유리부등식 (2x − 1)/(x + 2) ≥ 1에서 양변에 x + 2를 곱하면 안 되는 이유는?",
   "x + 2의 부호를 모르기 때문이다. 음수면 부등호가 뒤집혀야 하므로 한 가지 결과로 쓸 수 없다. 대신 1을 이항해 (x − 3)/(x + 2) ≥ 0으로 만든 뒤 부호표를 쓴다. 분모가 항상 양수(예: x² + 4)라면 곱해도 된다."
  ],
  [
   "≤ 0이나 ≥ 0 문제에서 끝점을 포함할지 판단하는 규칙은?",
   "분자의 영점은 식의 값이 0이므로 ≤, ≥일 때 포함(대괄호)한다. 분모의 영점은 식이 정의되지 않으므로 부등호 종류와 관계없이 항상 제외(소괄호)한다."
  ],
  [
   "(x − 1)²(x + 4) > 0에서 x = 1 양쪽 부호가 같은 이유는?",
   "x = 1은 중복도(multiplicity) 2인 영점이고 (x − 1)²은 x = 1 양쪽에서 모두 양수라 전체 부호가 바뀌지 않는다. 짝수 중복도 영점에서는 그래프가 x축에 닿고 되돌아가(touch and turn) 부호가 유지된다. 해는 (−4, 1) ∪ (1, ∞)이다."
  ],
  [
   "x² > 9를 \"x > ±3\"으로 쓰는 것이 왜 틀렸고, 바른 해는?",
   "제곱근을 양변에 씌우면 절댓값이 되어 |x| > 3이므로 x < −3 또는 x > 3이다. 부호표로 보면 (x − 3)(x + 3) > 0이 바깥 두 구간에서 양수다. 답은 (−∞, −3) ∪ (3, ∞)이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 다항부등식(polynomial inequality), 유리부등식(rational inequality)은 **부호표(sign chart)** 로 푼다.\n- 절차 요약: **0과 비교하는 꼴로 정리 → 하나의 분수로 합치고 인수분해 → 임계값(critical value) 표시 → 구간마다 시험점(test point) → 부등호에 맞는 구간 선택 → 끝점 포함 여부 결정**.\n- 임계값 = 분자의 영점(값이 0) + 분모의 영점(정의 안 됨). 분모 영점은 **항상 제외**.\n- 그래프 관점: f(x) > 0은 \"그래프가 x축 위에 있는 x들\". Desmos로 그래프를 그려 답을 눈으로 확인하는 것이 ACC 강의에서 권장되는 습관과도 맞는다.\n\n## 2. 원리: 왜 부호표가 통하나\n- 다항식·유리식은 정의된 곳에서 **연속**이다. 연속함수는 0을 지나지 않고 부호를 바꿀 수 없다(중간값 정리, Intermediate Value Theorem의 직관).\n- 유리식은 분모가 0이 되는 곳에서 끊어지므로, 그곳에서도 부호가 바뀔 수 있다. 그래서 분모 영점도 임계값에 넣는다.\n- 각 인수 (x − r)는 x > r에서 양수, x < r에서 음수. 인수들의 곱의 부호는 \"음수 인수 개수의 짝·홀\"로 결정된다.\n- **중복도(multiplicity)**: (x − r)^k에서 k가 짝수면 r을 지나도 부호 불변, 홀수면 부호 바뀜. 그래서 \"부호가 번갈아 바뀐다\"고 가정하면 안 된다.\n\n| 상황 | 임계값 포함? | 부호 변화 | 이유 |\n|---|---|---|---|\n| 분자 영점, 부등호 ≤ 또는 ≥ | 포함 [ ] | 중복도 홀수면 바뀜 | 식의 값이 0 |\n| 분자 영점, 부등호 < 또는 > | 제외 ( ) | 중복도 홀수면 바뀜 | 0은 양수도 음수도 아님 |\n| 분모 영점 | 항상 제외 ( ) | 중복도 홀수면 바뀜 | 식이 정의되지 않음 |\n| 짝수 중복도 영점 | 위 규칙대로 | 바뀌지 않음 | 제곱 인수는 양쪽 모두 양수 |\n\n## 3. 풀이 절차\n~~~text\n예: (2x − 1)/(x + 2) ≥ 1\n① 0과 비교: (2x − 1)/(x + 2) − 1 ≥ 0\n② 통분: (2x − 1 − (x + 2))/(x + 2) = (x − 3)/(x + 2) ≥ 0\n③ 임계값: 분자 3(포함 후보), 분모 −2(항상 제외)\n④ 부호표\n      x:     (−∞, −2)     (−2, 3)     (3, ∞)\n   x − 3:       −            −           +\n   x + 2:       −            +           +\n   몫:          +            −           +\n⑤ ≥ 0 → 양수 구간 + 분자 영점: (−∞, −2) ∪ [3, ∞)\n~~~\n~~~text\n예: x³ − 4x ≥ 0\n① 인수분해: x(x − 2)(x + 2) ≥ 0      ← x로 나누지 말 것\n② 임계값 −2, 0, 2 (모두 분자 → ≥이므로 포함)\n③ 시험점 −3: (−)(−)(−) = −,  −1: (−)(−)(+) = +,  1: (+)(−)(+) = −,  3: +\n④ [−2, 0] ∪ [2, ∞)\n~~~\n- 시험점은 계산이 쉬운 정수로 고른다. 실제 값이 아니라 **부호만** 보면 된다.\n- 끝 행동(end behavior)으로 가장 오른쪽 구간 부호를 먼저 정할 수도 있다: 최고차항 계수가 양수면 오른쪽 끝은 +.\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ng = lambda x: (x - 3) / (x + 2)\nfor t in (-5, 0, 10):                       # 구간별 시험점\n    print(f'test x = {t:>3}: 부호', '+' if g(F(t)) > 0 else '−')\ngrid = [F(k, 4) for k in range(-60, 61) if k != -8]   # x = −2 제외\norig = lambda x: (2*x - 1) / (x + 2) >= 1\nclaim = lambda x: x < -2 or x >= 3\nassert all(orig(x) == claim(x) for x in grid)\nprint('(−∞, −2) ∪ [3, ∞) 와 원래 부등식 일치, 격자', len(grid), '점')\n~~~\n~~~python\nfrom fractions import Fraction as F\np = lambda x: (x - 1)**2 * (x + 4)\nfor t in (-5, 0, 2):\n    print(f'x = {t:>2}: 부호', '+' if p(F(t)) > 0 else '−')\nassert p(F(-5)) < 0 and p(F(0)) > 0 and p(F(2)) > 0   # x = 1 양쪽 부호 같음\ngrid = [F(k, 8) for k in range(-80, 81)]\nassert all((p(x) > 0) == (-4 < x and x != 1) for x in grid)\nprint('해: (−4, 1) ∪ (1, ∞)')\n~~~\n\n## 5. 흔한 실수와 함정\n- **분모를 곱해 없애기**: 부호를 모르는 식을 곱하면 부등호 방향을 확정할 수 없다. 이항·통분이 원칙. 예외는 분모가 항상 양수일 때(예: x² + 4, 또는 문제에서 t > 0).\n- **변수로 나누기**: x² − 4x ≤ 0을 x로 나누면 x − 4 ≤ 0이 되어 [0, 4] 대신 (−∞, 4]라는 틀린 답. x는 음수일 수도, 0일 수도 있다.\n- **분모 영점에 대괄호**: (x + 1)/(x − 3) ≤ 0의 답을 [−1, 3]으로 씀. 3에서는 정의되지 않으므로 [−1, 3).\n- **\"x > ±3\"**: x² > 9의 답은 바깥 두 구간 (−∞, −3) ∪ (3, ∞).\n- **부호가 무조건 번갈아 바뀐다고 가정**: 짝수 중복도에서 틀린다. 각 구간에 시험점을 직접 넣는다.\n- **0과 비교하지 않고 부호표**: (2x − 1)/(x + 2) ≥ 1 그대로 2x − 1의 부호를 보면 의미가 없다.\n- **미국식 지시 확인**: \"Solve the inequality. Express the solution in interval notation.\" — 수직선만 그리거나 부등식으로만 답하면 감점될 수 있다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 가상의 농도 곡선 모델 C(t) = 5t/(t² + 4) (t ≥ 0, 시간)에서 C(t) ≥ 1인 시간대를 묻는 문제는 유리부등식이다. 분모 t² + 4는 항상 양수라 곱해도 되고, t² − 5t + 4 ≤ 0 → [1, 4]. 실제 약물 동태가 아니라 계산 연습용 예시다.\n- 대수 과목에서는 이런 \"기준값 이상인 구간 찾기\" 문제가 word problem으로 자주 나온다. 답은 \"for t between 1 and 4 hours, inclusive\"처럼 단위와 함께 문장으로 해석한다.\n\n> 메타인지 포인트: 부호표를 \"기계적 절차\"로만 알면 짝수 중복도와 분모 영점에서 틀린다. 스스로 점검: 왜 임계값 사이에서는 부호가 일정한지(연속성), 왜 분모 영점은 항상 소괄호인지(정의되지 않음)를 한 문장씩 말할 수 있는가? 그리고 답을 Desmos 그래프의 x축 위·아래 구간과 대조해 보았는가?",
 "sum": "다항·유리 부등식은 0과 비교하는 꼴로 정리하고 하나의 분수로 인수분해한 뒤, 분자·분모의 영점(critical value)으로 수직선을 나누고 구간마다 시험점(test point)으로 부호를 정하는 부호표(sign chart)로 푼다. 분모 영점은 항상 제외하고, 짝수 중복도(multiplicity) 영점에서는 부호가 바뀌지 않으며, 부호를 모르는 식을 곱하거나 나누지 않는다.",
 "terms": [
  {
   "en": "polynomial inequality",
   "ko": "다항부등식",
   "d": "x³ − 4x ≥ 0 같은 부등식. \"Solve the polynomial inequality\""
  },
  {
   "en": "rational inequality",
   "ko": "유리부등식",
   "d": "분모에 변수가 있는 부등식. 분모를 곱해 없애면 안 됨"
  },
  {
   "en": "sign chart",
   "ko": "부호표",
   "d": "임계값으로 나눈 구간별 인수 부호 표. \"sign analysis\", \"sign diagram\"이라고도 함"
  },
  {
   "en": "critical value",
   "ko": "임계값",
   "d": "분자·분모가 0이 되는 x. \"boundary point\", \"key number\"라고도 부름"
  },
  {
   "en": "test point",
   "ko": "시험점",
   "d": "각 구간에서 골라 부호를 확인하는 값. \"test value\""
  },
  {
   "en": "multiplicity",
   "ko": "중복도",
   "d": "인수 (x − r)^k의 k. 짝수면 부호 불변 (mul-tih-PLIS-ih-tee)"
  },
  {
   "en": "undefined",
   "ko": "정의되지 않음",
   "d": "분모가 0일 때. 해에서 항상 제외"
  },
  {
   "en": "Intermediate Value Theorem",
   "ko": "중간값 정리",
   "d": "연속함수는 부호가 바뀌려면 0을 지나야 한다는 근거"
  },
  {
   "en": "end behavior",
   "ko": "끝 행동",
   "d": "x → ±∞에서 그래프의 방향. 맨 오른쪽 구간 부호를 빠르게 판단"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve x² − x − 6 < 0. Write the answer in interval notation.",
   "steps": [
    "① 인수분해: (x − 3)(x + 2) < 0",
    "② 임계값 −2, 3 (< 이므로 제외)",
    "③ 시험점 0: (−3)(2) = −6 < 0 → 가운데 구간",
    "④ (−2, 3)"
   ],
   "ans": "(−2, 3)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-60, 61)]\nassert all((x*x - x - 6 < 0) == (-2 < x < 3) for x in grid)\nprint('(-2, 3)')"
  },
  {
   "lvl": 2,
   "q": "Solve x³ − 4x ≥ 0. Write the answer in interval notation.",
   "steps": [
    "① x(x − 2)(x + 2) ≥ 0  (x로 나누지 않음)",
    "② 임계값 −2, 0, 2 (분자 영점, ≥ → 포함)",
    "③ 시험점: −3 → −, −1 → +, 1 → −, 3 → +",
    "④ [−2, 0] ∪ [2, ∞)"
   ],
   "ans": "[−2, 0] ∪ [2, ∞)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 8) for k in range(-80, 81)]\nassert all((x**3 - 4*x >= 0) == (-2 <= x <= 0 or x >= 2) for x in grid)\nprint('[-2, 0] U [2, oo)')"
  },
  {
   "lvl": 2,
   "q": "Solve (x + 1)/(x − 3) ≤ 0. Write the answer in interval notation.",
   "steps": [
    "① 임계값: 분자 −1(≤ → 포함), 분모 3(항상 제외)",
    "② 시험점: −2 → (−)/(−) = +, 0 → (+)/(−) = −, 4 → +",
    "③ ≤ 0 → 가운데 구간 + 분자 영점",
    "④ [−1, 3)"
   ],
   "ans": "[−1, 3)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-60, 61) if k != 12]\nassert all(((x + 1) / (x - 3) <= 0) == (-1 <= x < 3) for x in grid)\nprint('[-1, 3)')"
  },
  {
   "lvl": 3,
   "q": "Solve (2x − 1)/(x + 2) ≥ 1. Write the answer in interval notation.",
   "steps": [
    "① 0과 비교: (2x − 1)/(x + 2) − 1 ≥ 0",
    "② 통분: (x − 3)/(x + 2) ≥ 0",
    "③ 임계값 3(포함), −2(제외)",
    "④ 시험점: −5 → +, 0 → −, 10 → +",
    "⑤ (−∞, −2) ∪ [3, ∞)"
   ],
   "ans": "(−∞, −2) ∪ [3, ∞)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 4) for k in range(-80, 81) if k != -8]\nassert all(((2*x - 1) / (x + 2) >= 1) == (x < -2 or x >= 3) for x in grid)\nprint('(-oo, -2) U [3, oo)')"
  },
  {
   "lvl": 2,
   "q": "Solve (x − 1)²(x + 4) > 0.",
   "steps": [
    "① 임계값 −4(중복도 1), 1(중복도 2)",
    "② 시험점: −5 → (+)(−) = −, 0 → (+)(+) = +, 2 → +",
    "③ x = 1 양쪽 부호 같음(짝수 중복도), x = 1 자체는 값 0 → 제외",
    "④ (−4, 1) ∪ (1, ∞)"
   ],
   "ans": "(−4, 1) ∪ (1, ∞)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 8) for k in range(-80, 81)]\nassert all(((x - 1)**2 * (x + 4) > 0) == (x > -4 and x != 1) for x in grid)\nprint('(-4, 1) U (1, oo)')"
  },
  {
   "lvl": 3,
   "q": "A hypothetical concentration model is C(t) = 5t/(t² + 4), where t ≥ 0 is time in hours. For what times is C(t) ≥ 1? Write the answer in interval notation.",
   "steps": [
    "① 분모 t² + 4 > 0 (항상 양수) → 양변에 곱해도 방향 유지",
    "② 5t ≥ t² + 4 → t² − 5t + 4 ≤ 0",
    "③ (t − 1)(t − 4) ≤ 0 → 1 ≤ t ≤ 4",
    "④ t ≥ 0 조건과 교집합 → [1, 4] (1시간~4시간, 양끝 포함)"
   ],
   "ans": "[1, 4]  (between 1 and 4 hours, inclusive)",
   "py": "from fractions import Fraction as F\ngrid = [F(k, 20) for k in range(0, 201)]\nassert all((5*t / (t*t + 4) >= 1) == (1 <= t <= 4) for t in grid)\nprint('[1, 4]')"
  }
 ],
 "traps": [
  {
   "wrong": "(2x − 1)/(x + 2) ≥ 1 → 양변 × (x + 2): 2x − 1 ≥ x + 2 → x ≥ 3. 답 [3, ∞)",
   "why": "x + 2의 부호를 모르는데 곱했다. x < −2이면 x + 2 < 0이라 부등호가 뒤집혀야 한다. 그 결과 해 (−∞, −2)를 통째로 잃었다.",
   "fix": "이항·통분해 (x − 3)/(x + 2) ≥ 0 → 부호표 → (−∞, −2) ∪ [3, ∞). 확인: x = −3이면 (−7)/(−1) = 7 ≥ 1 ✓",
   "py": "x = -3\nassert (2*x - 1) / (x + 2) >= 1\nprint('x = -3 도 해')"
  },
  {
   "wrong": "x² > 9 → x > ±3 → x > 3. 답 (3, ∞)",
   "why": "\"x > ±3\"은 의미 없는 표기이고, 음수 쪽 해를 잃었다. √(x²) = |x|이므로 |x| > 3이다.",
   "fix": "(x − 3)(x + 3) > 0 → (−∞, −3) ∪ (3, ∞)",
   "py": "assert all((x*x > 9) == (x < -3 or x > 3) for x in range(-50, 51))\nprint('(-oo,-3) U (3,oo)')"
  },
  {
   "wrong": "(x + 1)/(x − 3) ≤ 0 → 임계값 −1, 3 → ≤ 이므로 둘 다 포함 → [−1, 3]",
   "why": "x = 3은 분모 영점이라 식이 정의되지 않는다(undefined). 분모 영점은 부등호 종류와 무관하게 항상 제외.",
   "fix": "[−1, 3)"
  },
  {
   "wrong": "(x − 1)²(x + 4) > 0 → 임계값 −4, 1 → 오른쪽부터 +, −, + 로 번갈아 → (−∞, −4) ∪ (1, ∞)",
   "why": "부호가 매 임계값마다 바뀐다고 가정했다. x = 1은 중복도 2라 부호가 바뀌지 않는다. x = 0을 넣으면 (1)(4) = 4 > 0인데 답에서 빠졌다.",
   "fix": "시험점을 직접 넣어 부호 결정: (−4, 1) ∪ (1, ∞)"
  },
  {
   "wrong": "x² − 4x ≤ 0 → 양변 ÷ x: x − 4 ≤ 0 → x ≤ 4. 답 (−∞, 4]",
   "why": "x는 음수나 0일 수 있는데 x로 나누었다. 음수면 방향이 바뀌고, 0이면 나눌 수 없다. x = −1은 1 + 4 = 5 > 0이라 해가 아니다.",
   "fix": "x(x − 4) ≤ 0 → 부호표 → [0, 4]",
   "py": "assert all((x*x - 4*x <= 0) == (0 <= x <= 4) for x in range(-50, 51))\nprint('[0, 4]')"
  }
 ],
 "essay": {
  "q": "부호표(sign chart) 방법이 다항·유리 부등식에서 통하는 이유를 설명하고, 분모 영점·짝수 중복도·분모 곱하기 금지 규칙을 예와 함께 정리하라.",
  "intro": "다항·유리 부등식은 식을 0과 비교하는 꼴로 만들고 부호가 바뀔 수 있는 점만 찾아 구간별 부호를 결정하는 부호표로 푼다.",
  "body": [
   "원리: 다항식과 유리식은 정의된 곳에서 연속이라 0을 지나지 않고 부호를 바꿀 수 없다(Intermediate Value Theorem). 따라서 분자 영점과 분모 영점(critical value) 사이 구간에서는 부호가 일정하고 시험점(test point) 하나로 결정된다.",
   "분모 영점: 식이 정의되지 않으므로 ≤, ≥여도 항상 제외한다. 예로 (x + 1)/(x − 3) ≤ 0의 해는 [−1, 3)이다.",
   "짝수 중복도(multiplicity): (x − 1)²(x + 4) > 0에서 x = 1 양쪽 부호가 같으므로 번갈아 바뀐다고 가정하면 틀린다. 해는 (−4, 1) ∪ (1, ∞)이다.",
   "분모 곱하기 금지: (2x − 1)/(x + 2) ≥ 1에서 x + 2를 곱하면 x < −2 구간을 잃는다. 이항·통분해 (x − 3)/(x + 2) ≥ 0으로 만든다. 분모가 항상 양수일 때만 예외다."
  ],
  "concl": "부호표는 연속성에 기댄 방법이므로, 부호가 바뀌는 점을 빠짐없이 찾고 각 구간을 직접 시험하며 답을 interval notation과 그래프로 대조하는 것이 핵심이다.",
  "kw": [
   "sign chart",
   "critical value",
   "test point",
   "multiplicity",
   "undefined",
   "연속",
   "interval notation",
   "rational inequality"
  ]
 },
 "rel": [
  "pe-linear-abs-inequalities",
  "pe-poly-graphs",
  "pe-rational-functions"
 ],
 "runs": [
  "test x =  -5: 부호 +\ntest x =   0: 부호 −\ntest x =  10: 부호 +\n(−∞, −2) ∪ [3, ∞) 와 원래 부등식 일치, 격자 120 점",
  "x = -5: 부호 −\nx =  0: 부호 +\nx =  2: 부호 +\n해: (−4, 1) ∪ (1, ∞)"
 ]
}
);
