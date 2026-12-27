/* 대수 코넬 노트 데이터 (pe1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-quadratic-functions",
 "s": "pe",
 "area": "이차·복소수",
 "title": "이차함수: 표준형·꼭짓점·최대최소",
 "kw": [
  "quadratic function",
  "standard form",
  "vertex form",
  "vertex",
  "axis of symmetry",
  "completing the square",
  "maximum value",
  "minimum value"
 ],
 "cues": [
  [
   "f(x) = ax² + bx + c의 꼭짓점(vertex)을 구할 때 완전제곱(completing the square)과 x = −b/(2a) 중 무엇을 먼저 고르나?",
   "꼭짓점 좌표만 필요하면 x = −b/(2a)로 h를 구하고 k = f(h)를 대입하는 것이 가장 빠르다. 문제가 \"Write in vertex form\"처럼 형태 변환을 요구하거나 변환(이동·늘림)을 읽어야 하면 완전제곱을 쓴다. 두 방법은 같은 계산의 다른 표현이므로 하나로 구하고 다른 하나로 검산하면 좋다."
  ],
  [
   "꼭짓점의 x좌표가 왜 −b/(2a)인가?",
   "완전제곱하면 a(x + b/(2a))² + (c − b²/(4a))가 되어 제곱 항이 0이 되는 x = −b/(2a)에서 함수값이 가장 작거나(a > 0) 가장 크다(a < 0). 또 포물선은 대칭축에 대해 좌우 대칭이라 두 x절편이 있으면 그 평균 (x₁ + x₂)/2 = −b/(2a)가 축이 된다(근의 합 = −b/a)."
  ],
  [
   "vertex form f(x) = a(x − h)² + k에서 a의 부호가 최대·최소를 결정하는 이유는?",
   "(x − h)²는 항상 0 이상이고 x = h에서만 0이다. a > 0이면 a(x − h)² ≥ 0이라 f(x) ≥ k, 즉 최솟값(minimum value) k를 갖고 위로 열린다(opens upward). a < 0이면 f(x) ≤ k라 최댓값 k를 갖고 아래로 열린다. 절댓값 a는 폭(늘림·줄임)만 바꾸고 꼭짓점은 바꾸지 않는다."
  ],
  [
   "최대·최소 word problem에서 모델이 f(x) = ax² + bx + c로 세워졌을 때 답을 쓰기 전에 무엇을 확인하나?",
   "① a의 부호가 묻는 것(maximum이면 a < 0)과 맞는지 ② 꼭짓점의 x값이 현실 정의역(길이 > 0, 개수 ≥ 0 등) 안에 있는지 ③ 질문이 \"어디에서(at what x)\"인지 \"얼마(what is the maximum value)\"인지 구분해 h와 k 중 맞는 것을 단위와 함께 답하는지. 정의역이 닫힌 구간이면 끝점 값도 비교한다."
  ],
  [
   "\"Find the vertex, the axis of symmetry, and the maximum or minimum value\"를 받았을 때 각 답의 형식은?",
   "꼭짓점은 순서쌍 (h, k), 대칭축(axis of symmetry)은 직선의 방정식 x = h, 최댓값·최솟값은 y값 k 하나다. \"x = 3\"을 최솟값으로 쓰거나 축을 숫자 3만 쓰면 형식 오류로 감점될 수 있다."
  ],
  [
   "f(x) = −2(x − 1)² + 7의 치역(range)을 구간 표기로 쓰면? 판단 근거는?",
   "a = −2 < 0이라 아래로 열리고 최댓값이 꼭짓점의 y값 7이므로 range는 (−∞, 7]이다. 정의역은 모든 실수 (−∞, ∞)이고, 치역의 끝값 7은 실제로 도달하므로 대괄호를 쓴다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 이차함수(quadratic function) f(x) = ax² + bx + c (a ≠ 0)의 그래프는 포물선(parabola, 퍼-RA-벌라)이다.\n- 핵심은 **꼭짓점(vertex)** 하나: 대칭축(axis of symmetry), 최댓값·최솟값, 치역(range)이 전부 꼭짓점에서 나온다.\n- 꼭짓점을 얻는 길은 두 가지: 공식 h = −b/(2a), k = f(h) 또는 완전제곱(completing the square)으로 vertex form a(x − h)² + k 만들기.\n- 미국 시험은 \"Find the vertex\", \"Write in vertex form\", \"State the range in interval notation\", \"Find the maximum value\"처럼 **지시어마다 답의 형식이 다르다.** 지시어를 먼저 밑줄 긋는 습관이 점수를 지킨다.\n\n## 2. 원리: 세 가지 형태가 각각 드러내는 것\n| 형태 | 식 | 바로 보이는 것 | 언제 쓰나 |\n|---|---|---|---|\n| standard form | ax² + bx + c | y절편 c, 열린 방향(a 부호) | 문제에 처음 주어지는 형태 |\n| vertex form | a(x − h)² + k | 꼭짓점 (h, k), 축 x = h, 최대·최소 k | 그래프 변환, 최적화, 치역 |\n| factored (intercept) form | a(x − r₁)(x − r₂) | x절편 r₁, r₂, 축 x = (r₁ + r₂)/2 | 영점에서 출발하는 모델 |\n\n- 세 형태는 같은 함수다. a는 세 형태 모두에서 같은 값이라는 점이 검산 포인트다.\n- 왜 h = −b/(2a)인가: 완전제곱을 일반식으로 하면\n~~~text\nax² + bx + c\n= a(x² + (b/a)x) + c\n= a(x² + (b/a)x + b²/(4a²)) − b²/(4a) + c      ← 괄호 안에 더한 만큼 밖에서 a배로 뺀다\n= a(x + b/(2a))² + (4ac − b²)/(4a)\n→ h = −b/(2a),  k = (4ac − b²)/(4a) = −D/(4a)   (D = b² − 4ac, 판별식)\n~~~\n- 같은 축을 factored form에서도 얻는다: 두 x절편 r₁, r₂의 한가운데 x = (r₁ + r₂)/2. 예: f(x) = (x − 1)(x − 5)의 축은 x = 3.\n- k = −D/(4a)는 다음 주제(판별식)와 연결된다: a > 0인데 k > 0이면 그래프가 x축 위에만 있어 실근이 없다(D < 0).\n\n## 3. 풀이 절차\n~~~text\n[vertex form으로 바꾸기]  f(x) = 2x² + 8x − 3\n① x² 항과 x 항을 a로 묶기:      2(x² + 4x) − 3\n② (x 계수/2)² 더하고 빼기:       2(x² + 4x + 4 − 4) − 3\n③ 빼는 4를 괄호 밖으로(×a):      2(x + 2)² − 8 − 3\n④ 정리:                          2(x + 2)² − 11  → 꼭짓점 (−2, −11)\n⑤ 검산: h = −b/(2a) = −8/4 = −2, f(−2) = 8 − 16 − 3 = −11 ✓\n~~~\n\n## 4. 파이썬으로 검산\n공식으로 구한 꼭짓점이 실제로 최소점인지, 표준형과 vertex form이 같은 함수인지 정수 여러 점에서 확인한다.\n~~~python\nfrom fractions import Fraction as F\n\ndef vertex(a, b, c):\n    h = F(-b, 2 * a)\n    return h, a * h**2 + b * h + c\n\na, b, c = 2, 8, -3\nh, k = vertex(a, b, c)\nprint(f'vertex = ({h}, {k})')\nstd = lambda x: a * x**2 + b * x + c\nvtx = lambda x: a * (x - h)**2 + k\nassert all(std(x) == vtx(x) for x in range(-20, 21))\n# 꼭짓점이 최소인지: 주변 값이 모두 k 이상\nassert all(std(F(x, 10)) >= k for x in range(-100, 101))\nprint('vertex form = 2(x + 2)² − 11, 최솟값', k)\n~~~\n\n## 5. 최대·최소 응용: 모델 세우기\n- 절차: ① 변수 하나 정하고 단위 쓰기 ② 제약(둘레·예산)으로 다른 양을 그 변수로 표현 ③ 목적량(면적·수익)을 이차식으로 ④ 꼭짓점 ⑤ 정의역 확인 후 단위와 함께 답.\n- 대표 유형: 둘레 고정 직사각형 면적, 강가 울타리(3면), 가격-수요 선형 관계에서 수익 R = p·q, 던진 물체 높이.\n- 정의역이 닫힌 구간 [p, q]로 주어지면 꼭짓점이 그 안에 있는지 먼저 본다. 안에 있으면 꼭짓점 값과 두 끝점 값을 비교하고, 밖에 있으면 최대·최소는 끝점에서 나온다. 예: f(x) = x² − 6x + 5를 [4, 7]에서 보면 꼭짓점 x = 3이 구간 밖이라 최솟값은 f(4) = −3, 최댓값은 f(7) = 12.\n\n### 그래프 스케치 5단계 (손으로 그릴 때)\n~~~text\n① a 부호 → 열린 방향           ② 꼭짓점 (h, k)와 축 x = h\n③ y절편 (0, c)와 축 대칭점 (2h, c)\n④ x절편: f(x) = 0 풀기 (판별식 < 0이면 없음)\n⑤ 점들을 매끄러운 U자로 연결, 꼭짓점에서 뾰족하게 그리지 않기\n~~~\n- 대칭점 (2h, c)는 계산 없이 얻는 공짜 점이다. y절편이 축에서 h만큼 떨어져 있으니 반대편에도 같은 높이의 점이 있다.\n~~~python\n# 강가 울타리: 울타리 200 m로 3면만 두른 직사각형의 최대 면적\nbest = max((x * (200 - 2 * x), x) for x in range(0, 101))\nprint('정수 탐색 최대 (면적, 폭):', best)\na, b = -2, 200            # A(x) = −2x² + 200x\nh = -b / (2 * a)\nassert h == 50 and best == (5000, 50)\nprint('공식: 폭 50 m, 길이 100 m, 면적 5000 m²')\n~~~\n\n## 6. 흔한 실수와 함정\n- **부호 뒤집힘**: a(x + 4)² + k의 꼭짓점은 (−4, k). 괄호 안이 x − h 꼴이므로 x + 4 = x − (−4).\n- **a ≠ 1인 완전제곱에서 빼는 값 실수**: 괄호 안에 4를 더했다면 실제로 더한 것은 a·4. 밖에서 a·4를 빼야 한다.\n- **b가 음수일 때 −b/(2a)**: f(x) = x² − 6x이면 h = −(−6)/2 = 3. 음수 부호 두 개를 한 번에 처리하지 말고 괄호에 넣어 대입.\n- **최댓값을 x로 답함**: \"What is the maximum height?\"에는 k(높이), \"When?\"에는 h(시간).\n- **치역 괄호**: 꼭짓점 값은 실제로 도달하므로 [k, ∞) 또는 (−∞, k]. 소괄호로 쓰면 틀린다.\n- **정의역을 잊음**: 폭은 0 < x < 100 같은 제약이 있다. 꼭짓점이 제약 밖이면 끝점에서 최대·최소.\n\n## 7. 초음파·의료 맥락 (자연스러울 때만)\n- 이 과목의 이차함수는 초음파 물리 공식에 직접 등장하는 일은 드물다. 대신 \"제약 하나 + 목적량 하나\"로 모델을 세우는 연습이 PHYS 1410과 이후 물리 공식 변형의 기초가 된다.\n- 예: 가상의 교육 워크숍에서 수강료를 올리면 등록자가 줄어드는 선형 관계가 있을 때 수익이 최대가 되는 수강료 찾기(풀이 연습 문제).\n\n> 메타인지 포인트: 꼭짓점을 \"구할 줄 안다\"는 느낌은 공식 암기에서 온다. 진짜 이해 점검은 ① 일반식 완전제곱으로 −b/(2a)와 −D/(4a)를 스스로 유도할 수 있는가 ② 답이 순서쌍·방정식·y값 중 무엇이어야 하는지 지시어로 판단하는가 ③ 공식과 완전제곱, 두 길로 같은 꼭짓점이 나오는지 교차 검산하는가로 한다.",
 "sum": "이차함수의 모든 핵심 정보(대칭축, 최대·최소, 치역)는 꼭짓점(vertex)에서 나오며, 꼭짓점은 h = −b/(2a), k = f(h) 또는 완전제곱(completing the square)으로 얻는 vertex form a(x − h)² + k에서 읽는다. a의 부호가 열린 방향과 최대(a < 0)·최소(a > 0)를 정하고, 응용 문제는 정의역과 지시어(값인지 위치인지)를 확인해 단위와 함께 답한다.",
 "terms": [
  {
   "en": "quadratic function",
   "ko": "이차함수",
   "d": "f(x) = ax² + bx + c, a ≠ 0. 강의에서 \"a quadratic\"이라고 줄여 말하기도 함"
  },
  {
   "en": "parabola",
   "ko": "포물선",
   "d": "이차함수의 그래프. 발음 puh-RAB-uh-luh"
  },
  {
   "en": "vertex",
   "ko": "꼭짓점",
   "d": "포물선의 최고점 또는 최저점 (h, k). 복수형 vertices"
  },
  {
   "en": "axis of symmetry",
   "ko": "대칭축",
   "d": "꼭짓점을 지나는 수직선 x = h. 답은 반드시 방정식 형태로"
  },
  {
   "en": "vertex form",
   "ko": "꼭짓점 형태(표준형)",
   "d": "a(x − h)² + k. 한국 교과서의 \"표준형\"에 해당하므로 용어 혼동 주의"
  },
  {
   "en": "standard form",
   "ko": "일반형",
   "d": "ax² + bx + c. 미국 교재의 standard form은 한국의 \"일반형\"에 해당"
  },
  {
   "en": "completing the square",
   "ko": "완전제곱식 만들기",
   "d": "x² + bx에 (b/2)²를 더해 완전제곱으로 바꾸는 조작"
  },
  {
   "en": "opens upward / downward",
   "ko": "위로 / 아래로 열림",
   "d": "a > 0이면 upward(최솟값), a < 0이면 downward(최댓값)"
  },
  {
   "en": "maximum value / minimum value",
   "ko": "최댓값 / 최솟값",
   "d": "함수값(y) 자체. \"occurs at x = h\"와 구별"
  },
  {
   "en": "coefficient",
   "ko": "계수",
   "d": "항 앞의 수. 발음 koh-uh-FISH-uhnt. leading coefficient는 최고차항 계수"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the vertex and the axis of symmetry of f(x) = x² − 6x + 5.",
   "steps": [
    "① a = 1, b = −6, c = 5",
    "② h = −b/(2a) = −(−6)/2 = 3",
    "③ k = f(3) = 9 − 18 + 5 = −4",
    "④ 꼭짓점 (3, −4), 대칭축 x = 3"
   ],
   "ans": "vertex (3, −4), axis of symmetry x = 3",
   "py": "a, b, c = 1, -6, 5\nh = -b / (2 * a)\nk = a * h**2 + b * h + c\nassert (h, k) == (3, -4)\nprint('vertex', (h, k), 'axis x =', h)"
  },
  {
   "lvl": 2,
   "q": "Write f(x) = 2x² + 8x − 3 in vertex form. Then state the range in interval notation.",
   "steps": [
    "① 2(x² + 4x) − 3",
    "② 괄호 안에 4를 더하고 빼기: 2(x² + 4x + 4 − 4) − 3",
    "③ −4를 밖으로: 2(x + 2)² − 8 − 3",
    "④ 2(x + 2)² − 11, a = 2 > 0 → 최솟값 −11",
    "⑤ range [−11, ∞)"
   ],
   "ans": "f(x) = 2(x + 2)² − 11, range [−11, ∞)",
   "py": "for x in range(-30, 31):\n    assert 2*x**2 + 8*x - 3 == 2*(x + 2)**2 - 11\nassert min(2*(x/100 + 2)**2 - 11 for x in range(-1000, 1000)) == -11\nprint('vertex form ok, min =', -11)"
  },
  {
   "lvl": 2,
   "q": "Find the range of g(x) = −3x² + 12x − 7. Write your answer in interval notation.",
   "steps": [
    "① a = −3 < 0 → 아래로 열림, 최댓값 존재",
    "② h = −12/(2·(−3)) = 2",
    "③ k = g(2) = −12 + 24 − 7 = 5",
    "④ range (−∞, 5]"
   ],
   "ans": "(−∞, 5]",
   "py": "g = lambda x: -3*x**2 + 12*x - 7\nh = -12 / (2 * -3)\nassert h == 2 and g(h) == 5\nassert all(g(x / 10) <= 5 for x in range(-500, 500))\nprint('max =', g(h), '-> range (-inf, 5]')"
  },
  {
   "lvl": 2,
   "q": "Find the quadratic function in vertex form whose graph has vertex (1, −2) and passes through the point (3, 6).",
   "steps": [
    "① f(x) = a(x − 1)² − 2",
    "② (3, 6) 대입: 6 = a(2)² − 2",
    "③ 4a = 8 → a = 2",
    "④ f(x) = 2(x − 1)² − 2"
   ],
   "ans": "f(x) = 2(x − 1)² − 2",
   "py": "f = lambda x: 2*(x - 1)**2 - 2\nassert f(1) == -2 and f(3) == 6\nprint('f(1) =', f(1), ' f(3) =', f(3))"
  },
  {
   "lvl": 3,
   "q": "A farmer has 200 m of fencing to enclose a rectangular field along a straight river. No fence is needed along the river. Find the dimensions that maximize the area, and the maximum area.",
   "steps": [
    "① 강에 수직인 변 = x m, 강과 평행한 변 = 200 − 2x m",
    "② A(x) = x(200 − 2x) = −2x² + 200x, 정의역 0 < x < 100",
    "③ h = −200/(2·(−2)) = 50",
    "④ 평행한 변 = 200 − 100 = 100 m",
    "⑤ A(50) = 50·100 = 5000 m²"
   ],
   "ans": "50 m × 100 m (100 m 변이 강과 평행), 최대 면적 5000 m²",
   "py": "A = lambda x: x * (200 - 2 * x)\nh = -200 / (2 * -2)\nassert h == 50 and A(h) == 5000\nassert all(A(x / 10) <= 5000 for x in range(1, 1000))\nprint('x =', h, 'length =', 200 - 2*h, 'area =', A(h))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) 초음파 기초 교육 워크숍의 수강료가 p달러일 때 등록자 수가 q = 400 − 20p명이라고 하자. 수익(revenue) R = p·q를 최대로 하는 수강료와 최대 수익을 구하라.",
   "steps": [
    "① R(p) = p(400 − 20p) = −20p² + 400p",
    "② a = −20 < 0 → 최댓값 존재",
    "③ h = −400/(2·(−20)) = 10",
    "④ R(10) = 10·(400 − 200) = 2000",
    "⑤ 정의역 0 ≤ p ≤ 20 안에 있음 ✓"
   ],
   "ans": "수강료 10달러, 최대 수익 2000달러 (등록자 200명)",
   "py": "R = lambda p: p * (400 - 20 * p)\nh = -400 / (2 * -20)\nassert h == 10 and R(h) == 2000\nassert max(R(p / 100) for p in range(0, 2001)) == 2000\nprint('price', h, 'revenue', R(h), 'enrollment', 400 - 20*h)"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = 3(x + 4)² − 1 → 꼭짓점 (4, −1)",
   "why": "vertex form은 a(x − h)² + k이므로 x + 4 = x − (−4), 즉 h = −4. 괄호 안의 부호를 그대로 옮겼다.",
   "fix": "꼭짓점 (−4, −1). 검산: x = −4를 넣으면 제곱 항이 0이 되어 f(−4) = −1",
   "py": "f = lambda x: 3*(x + 4)**2 - 1\nassert f(-4) == -1 and all(f(x) >= -1 for x in range(-20, 20))\nprint('vertex (-4, -1)')"
  },
  {
   "wrong": "2x² + 8x + 1 = 2(x² + 4x + 4) + 1 = 2(x + 2)² + 1",
   "why": "괄호 안에 4를 더하면 실제로는 2·4 = 8을 더한 것이다. 더한 만큼 빼지 않아 식이 바뀌었다(x = 0에서 1 ≠ 9).",
   "fix": "2(x² + 4x + 4) − 8 + 1 = 2(x + 2)² − 7. 꼭짓점 (−2, −7)",
   "py": "assert all(2*x**2 + 8*x + 1 == 2*(x + 2)**2 - 7 for x in range(-10, 11))\nprint('2(x + 2)^2 - 7 ok')"
  },
  {
   "wrong": "f(x) = x² − 6x + 2의 대칭축: h = −b/(2a) = −6/2 = −3 → x = −3",
   "why": "b = −6이므로 −b = 6. 부호 두 개를 머릿속에서 한 번에 처리하다가 b의 부호를 빠뜨렸다.",
   "fix": "h = −(−6)/(2·1) = 3, 대칭축 x = 3. b는 괄호째 대입하는 습관을 들인다"
  },
  {
   "wrong": "h(t) = −16t² + 64t + 5. \"What is the maximum height?\" → t = −64/(2·(−16)) = 2, 답: 2",
   "why": "2는 최대 높이에 도달하는 시간(초)이지 높이가 아니다. 질문이 값(maximum value)을 묻는데 위치(h)를 답했다.",
   "fix": "최대 높이 h(2) = −64 + 128 + 5 = 69 ft (2초에 도달)",
   "py": "h = lambda t: -16*t**2 + 64*t + 5\nassert h(2) == 69\nprint('max height', h(2), 'ft at t = 2 s')"
  }
 ],
 "essay": {
  "q": "이차함수의 세 가지 형태(standard form, vertex form, factored form)가 각각 무엇을 드러내는지 설명하고, 최대·최소 응용 문제를 푸는 절차를 예와 함께 제시하라.",
  "intro": "이차함수는 형태를 바꿔도 같은 함수이지만 형태마다 바로 읽히는 정보가 다르므로, 필요한 정보에 맞춰 형태를 고르는 것이 풀이의 첫 판단이다.",
  "body": [
   "standard form ax² + bx + c는 y절편 c와 열린 방향(a의 부호)을, vertex form a(x − h)² + k는 꼭짓점 (h, k)와 대칭축 x = h, 최댓값·최솟값 k를, factored form a(x − r₁)(x − r₂)는 x절편을 바로 보여 준다.",
   "꼭짓점은 h = −b/(2a), k = f(h)로 구하거나 completing the square로 구하며, 일반식을 완전제곱하면 k = −D/(4a)가 되어 판별식과도 연결된다.",
   "응용 문제는 변수와 단위 정의 → 제약으로 다른 양 표현 → 목적량을 이차식으로 → 꼭짓점 → 정의역 확인의 순서로 푼다. 예를 들어 울타리 200 m로 강가 3면을 두르면 A(x) = −2x² + 200x, 폭 50 m에서 최대 면적 5000 m²이다.",
   "답을 쓸 때는 지시어가 묻는 것이 위치(at what x)인지 값(maximum value)인지 구분하고, 치역은 꼭짓점 값을 포함하는 대괄호로 쓴다."
  ],
  "concl": "결국 이차함수 문제의 핵심은 꼭짓점을 두 가지 방법으로 구해 교차 검산하고, 지시어와 정의역에 맞는 형식으로 답하는 것이다.",
  "kw": [
   "vertex",
   "axis of symmetry",
   "completing the square",
   "−b/(2a)",
   "maximum",
   "range",
   "정의역",
   "vertex form"
  ]
 },
 "rel": [
  "pe-solving-quadratics",
  "pe-discriminant-models",
  "pe-optimization"
 ],
 "runs": [
  "vertex = (-2, -11)\nvertex form = 2(x + 2)² − 11, 최솟값 -11",
  "정수 탐색 최대 (면적, 폭): (5000, 50)\n공식: 폭 50 m, 길이 100 m, 면적 5000 m²"
 ]
},
{
 "id": "pe-solving-quadratics",
 "s": "pe",
 "area": "이차·복소수",
 "title": "이차방정식 풀이: 인수분해·완전제곱·근의 공식",
 "kw": [
  "zero product property",
  "square root property",
  "completing the square",
  "quadratic formula",
  "standard form",
  "factoring",
  "exact solution",
  "approximate solution"
 ],
 "cues": [
  [
   "이차방정식을 보고 풀이법을 고르는 순서는?",
   "① 표준형 ax² + bx + c = 0으로 정리한다. ② b = 0이거나 (x − h)² = k 꼴이면 square root property. ③ 정수 범위에서 쉽게 인수분해되면 zero product property. ④ 그 밖에는 quadratic formula. 지시어가 \"by completing the square\"이면 그 방법을 써야 하고, 공식은 검산용으로 쓴다."
  ],
  [
   "zero product property가 우변이 0일 때만 쓰이는 이유는?",
   "AB = 0이면 A = 0 또는 B = 0이라는 성질은 실수에서 0만 가진 특별한 성질이다. AB = 4이면 A = 1, B = 4나 A = 8, B = 0.5처럼 경우가 무한히 많아 각 인수를 4로 놓을 근거가 없다. 그래서 먼저 모든 항을 한쪽으로 옮겨 0을 만든다."
  ],
  [
   "근의 공식(quadratic formula)은 어디서 나왔나?",
   "ax² + bx + c = 0을 a로 나누고 완전제곱하면 (x + b/(2a))² = (b² − 4ac)/(4a²)가 되고, square root property로 양변의 제곱근을 취해 x = (−b ± √(b² − 4ac))/(2a)를 얻는다. 즉 근의 공식은 완전제곱을 일반식에 한 번 해 둔 결과다."
  ],
  [
   "x² = 5x를 풀 때 양변을 x로 나누면 안 되는 이유는?",
   "x로 나누는 것은 x ≠ 0을 가정하는 것이라, 실제 해인 x = 0을 잃는다. x² − 5x = 0 → x(x − 5) = 0으로 인수분해하면 x = 0, 5 둘 다 얻는다. 변수를 포함한 식으로 나누는 조작은 해를 잃고, 곱하는 조작은 외근을 만들 수 있다."
  ],
  [
   "x² = 49의 해와 √49의 값은 왜 다른가?",
   "√49는 주제곱근(principal square root)이라 7 하나다. 반면 방정식 x² = 49는 제곱해서 49가 되는 모든 수를 묻기 때문에 x = ±7이다. square root property에서 ±를 붙이는 이유가 바로 이것이다."
  ],
  [
   "미국 시험에서 \"Give exact solutions\"와 \"Round to the nearest hundredth\"는 어떻게 다르게 답하나?",
   "exact는 (3 ± √65)/4, −3 ± √13처럼 근호를 남긴 정확한 형태(간소화된 근호, 약분된 분수)로 쓴다. nearest hundredth는 소수 둘째 자리까지 반올림한 근삿값 2.77, −1.27처럼 쓴다. 계산 중간에는 반올림하지 않고 마지막에 한 번만 반올림한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 이차방정식 풀이법은 네 가지지만 뿌리는 하나다: **제곱을 풀어내는 것(square root property)**. 인수분해는 특수한 경우의 지름길, 근의 공식은 완전제곱을 일반식에 미리 해 둔 결과다.\n- 시작은 언제나 **표준형 ax² + bx + c = 0**으로 정리하기. 우변이 0이 아니면 zero product property도, a·b·c 읽기도 틀린다.\n- 미국 강의 지시어: \"Solve by factoring\", \"Solve using the square root property\", \"Solve by completing the square\", \"Use the quadratic formula\", \"Give exact answers / Round to the nearest tenth\".\n\n## 2. 방법 비교\n| 방법 | 쓰는 조건 | 장점 | 대표 함정 |\n|---|---|---|---|\n| zero product property | 우변 0, 쉽게 인수분해 | 가장 빠름 | 우변이 0이 아닌데 적용 |\n| square root property | b = 0 또는 (x − h)² = k 꼴 | 계산 최소 | ± 빠뜨림 |\n| completing the square | 지시어, vertex form 필요, a = 1이고 b 짝수 | 근의 공식의 원리 | 한쪽 변에만 더함 |\n| quadratic formula | 항상 | 기계적, 실패 없음 | 부호, 분수선 범위 |\n\n## 3. 근의 공식 유도 (완전제곱의 일반화)\n~~~text\nax² + bx + c = 0                     (a ≠ 0)\nx² + (b/a)x = −c/a                   ← a로 나누고 상수항 이동\nx² + (b/a)x + b²/(4a²) = b²/(4a²) − c/a   ← (b/(2a))²를 **양변에** 더하기\n(x + b/(2a))² = (b² − 4ac)/(4a²)\nx + b/(2a) = ±√(b² − 4ac)/(2a)       ← square root property (± 필수)\nx = (−b ± √(b² − 4ac)) / (2a)\n~~~\n- 분수선은 −b까지 포함한 분자 전체 아래에 있다. \"−b ± √(…) / 2a\"처럼 √만 나누면 틀린다.\n- √ 안의 b² − 4ac가 판별식(discriminant). 음수면 복소근(상세는 판별식과 이차 모델 응용 주제).\n\n### 방법 고르기 흐름\n~~~text\n표준형으로 정리했나? ─ 아니오 → 먼저 ax² + bx + c = 0\nb = 0 또는 (x − h)² = k 꼴? ─ 예 → square root property\n정수 인수분해가 10초 안에 보이나? ─ 예 → zero product property\n지시어가 completing the square? ─ 예 → 완전제곱 (근의 공식은 검산용)\n그 외 → quadratic formula (판별식 먼저 계산해 근의 종류 예상)\n~~~\n- 판별식을 먼저 계산하면 이점이 둘: 완전제곱수(예: 49, 121)면 인수분해가 가능하다는 신호이고, 음수면 복소근을 예상해 \"no real solution\"인지 복소수 답을 쓸지 지시어를 다시 본다.\n\n## 4. 풀이 절차 예\n~~~text\nSolve by completing the square: x² + 6x − 4 = 0\n① 상수 이동:            x² + 6x = 4\n② (6/2)² = 9 양변에:    x² + 6x + 9 = 13\n③ 완전제곱:             (x + 3)² = 13\n④ ±제곱근:              x + 3 = ±√13\n⑤ 해:                   x = −3 ± √13  (≈ 0.61, −6.61)\n~~~\n\n## 5. 파이썬으로 검산\n근의 공식을 함수로 만들고, 근을 원래 식에 넣어 0이 되는지, 근과 계수의 관계(합 −b/a, 곱 c/a)가 맞는지 확인한다.\n~~~python\nimport math\n\ndef solve(a, b, c):\n    D = b * b - 4 * a * c\n    r = math.sqrt(D)\n    return (-b + r) / (2 * a), (-b - r) / (2 * a)\n\nfor a, b, c in [(1, 6, -4), (2, -3, -7), (6, 7, -3)]:\n    x1, x2 = solve(a, b, c)\n    assert math.isclose(a*x1**2 + b*x1 + c, 0, abs_tol=1e-9)\n    assert math.isclose(x1 + x2, -b / a) and math.isclose(x1 * x2, c / a)\n    print(f'{a}x²+({b})x+({c})=0 → {x1:.4f}, {x2:.4f}')\n~~~\n\n### 엔지니어를 위한 덤: 수치 상쇄(cancellation)\n- b² ≫ 4ac이면 −b + √D에서 거의 같은 두 수를 빼서 부동소수 유효숫자가 사라진다. 손계산 시험과는 무관하지만, 계산기·코드 결과가 이상할 때 원인을 아는 것이 \"검산 습관\"이다.\n~~~python\nimport math\na, b, c = 1, -1e8, 1          # 두 근 ≈ 1e8, 1e-8\nD = math.sqrt(b*b - 4*a*c)\nnaive = (-b - D) / (2*a)       # 작은 근: 상쇄 발생\nbig = (-b + D) / (2*a)\nstable = c / (a * big)         # 근의 곱 = c/a 이용\nprint('naive  =', naive)\nprint('stable =', stable)\nassert math.isclose(stable, 1e-8, rel_tol=1e-12)\n~~~\n\n## 6. 흔한 실수와 함정\n- **0이 아닌 우변에 zero product**: x(x − 3) = 4 → x = 4 또는 x − 3 = 4 (틀림). 먼저 x² − 3x − 4 = 0.\n- **변수로 나누기**: x² = 5x → x = 5만 남고 x = 0을 잃음.\n- **± 누락**: (x + 3)² = 13 → x + 3 = √13만 쓰면 근 하나를 잃는다.\n- **완전제곱을 한쪽에만**: x² + 6x = 4에서 좌변에만 9를 더하면 등식이 깨진다.\n- **b가 음수일 때 b²**: b = −3이면 b² = (−3)² = 9. 계산기에 −3²를 치면 −9가 나온다(연산 순서).\n- **a·b·c를 정리 전 식에서 읽기**: 2x² = 3x + 7은 2x² − 3x − 7 = 0으로 정리한 뒤 a = 2, b = −3, c = −7.\n- **중간 반올림**: √65 ≈ 8.06으로 끊고 계산하면 마지막 자리가 틀릴 수 있다.\n\n## 7. 초음파·의료 맥락 (자연스러울 때만)\n- 초음파 물리의 기본 공식(c = fλ, 거리 = 속도 × 시간)은 대부분 일차·반비례 관계라 이차방정식은 주로 면적·모델 문제에서 나온다. 예: 가로가 세로보다 3 cm 긴 직사각형 젤 패드 면적이 40 cm²일 때 치수(가상의 예, 풀이 연습).\n\n> 메타인지 포인트: 근의 공식을 외웠다고 이차방정식을 이해한 것은 아니다. 백지에 완전제곱으로 근의 공식을 유도할 수 있는지, 그리고 \"이 문제에 왜 이 방법을 골랐는가\"를 한 문장으로 말할 수 있는지로 점검하라. 풀고 나면 근을 원식에 대입하거나 근의 합·곱으로 10초 검산하는 것을 루틴으로 만든다.",
 "sum": "이차방정식은 표준형 ax² + bx + c = 0으로 정리한 뒤 zero product property(쉽게 인수분해될 때), square root property(b = 0 또는 완전제곱 꼴), completing the square, quadratic formula 중 고른다. 근의 공식은 완전제곱을 일반식에 적용한 결과 x = (−b ± √(b² − 4ac))/(2a)이며, ± 누락·변수로 나누기·0 아닌 우변의 인수 분리가 대표 실수다.",
 "terms": [
  {
   "en": "zero product property",
   "ko": "영의 곱 성질",
   "d": "AB = 0이면 A = 0 또는 B = 0. 우변이 0일 때만 사용"
  },
  {
   "en": "square root property",
   "ko": "제곱근 성질",
   "d": "x² = k이면 x = ±√k. \"take the square root of both sides\"라고 말함"
  },
  {
   "en": "quadratic formula",
   "ko": "근의 공식",
   "d": "x = (−b ± √(b² − 4ac))/(2a). 강의에서 \"plug into the quadratic formula\""
  },
  {
   "en": "completing the square",
   "ko": "완전제곱식 만들기",
   "d": "(b/2)²를 양변에 더해 (x + b/2)² 꼴로 만들기"
  },
  {
   "en": "standard form (of a quadratic equation)",
   "ko": "이차방정식의 표준형",
   "d": "ax² + bx + c = 0. 미국 교재는 방정식에서 이 형태를 standard form이라 부름"
  },
  {
   "en": "solution / root / zero",
   "ko": "해 / 근 / 영점",
   "d": "방정식의 해(solution, root)와 함수의 영점(zero, x-intercept의 x값)은 같은 수를 가리킴"
  },
  {
   "en": "exact solution",
   "ko": "정확한 해",
   "d": "√나 분수를 남긴 형태. \"Give exact answers\"면 소수로 바꾸지 않음"
  },
  {
   "en": "round to the nearest hundredth",
   "ko": "소수 둘째 자리까지 반올림",
   "d": "tenth는 첫째 자리, thousandth는 셋째 자리"
  },
  {
   "en": "plus or minus (±)",
   "ko": "플러스 마이너스",
   "d": "± 기호를 읽는 말. 두 해를 한 번에 나타냄"
  },
  {
   "en": "trinomial",
   "ko": "삼항식",
   "d": "ax² + bx + c처럼 항이 셋인 다항식. factor a trinomial"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve by factoring: x² − 5x − 14 = 0",
   "steps": [
    "① 곱 −14, 합 −5인 두 수: −7, 2",
    "② (x − 7)(x + 2) = 0",
    "③ zero product property: x − 7 = 0 또는 x + 2 = 0",
    "④ x = 7, x = −2"
   ],
   "ans": "x = 7, x = −2",
   "py": "for x in (7, -2):\n    assert x**2 - 5*x - 14 == 0\nprint('solutions {7, -2}')"
  },
  {
   "lvl": 1,
   "q": "Solve using the square root property: 3(x − 2)² = 48",
   "steps": [
    "① 양변 ÷ 3: (x − 2)² = 16",
    "② x − 2 = ±4",
    "③ x = 2 + 4 = 6 또는 x = 2 − 4 = −2"
   ],
   "ans": "x = 6, x = −2",
   "py": "for x in (6, -2):\n    assert 3*(x - 2)**2 == 48\nprint('solutions {6, -2}')"
  },
  {
   "lvl": 2,
   "q": "Solve by completing the square. Give exact solutions: x² + 6x − 4 = 0",
   "steps": [
    "① x² + 6x = 4",
    "② (6/2)² = 9를 양변에: x² + 6x + 9 = 13",
    "③ (x + 3)² = 13",
    "④ x + 3 = ±√13",
    "⑤ x = −3 ± √13"
   ],
   "ans": "x = −3 ± √13 (≈ 0.61, −6.61)",
   "py": "import math\nfor x in (-3 + math.sqrt(13), -3 - math.sqrt(13)):\n    assert math.isclose(x**2 + 6*x - 4, 0, abs_tol=1e-12)\nprint(round(-3 + math.sqrt(13), 2), round(-3 - math.sqrt(13), 2))"
  },
  {
   "lvl": 2,
   "q": "Use the quadratic formula to solve 2x² − 3x − 7 = 0. Round to the nearest hundredth.",
   "steps": [
    "① a = 2, b = −3, c = −7",
    "② b² − 4ac = 9 + 56 = 65",
    "③ x = (3 ± √65)/4",
    "④ √65 ≈ 8.0623 → (11.0623)/4 ≈ 2.7656, (−5.0623)/4 ≈ −1.2656",
    "⑤ x ≈ 2.77, x ≈ −1.27"
   ],
   "ans": "x = (3 ± √65)/4 ≈ 2.77, −1.27",
   "py": "import math\nr = [(3 + math.sqrt(65)) / 4, (3 - math.sqrt(65)) / 4]\nfor x in r:\n    assert math.isclose(2*x**2 - 3*x - 7, 0, abs_tol=1e-12)\nassert [round(x, 2) for x in r] == [2.77, -1.27]\nprint([round(x, 2) for x in r])"
  },
  {
   "lvl": 2,
   "q": "Solve: 6x² + 7x = 3",
   "steps": [
    "① 표준형: 6x² + 7x − 3 = 0",
    "② ac = −18, 합 7인 두 수: 9, −2",
    "③ 6x² + 9x − 2x − 3 = 3x(2x + 3) − (2x + 3) = (3x − 1)(2x + 3)",
    "④ x = 1/3, x = −3/2"
   ],
   "ans": "x = 1/3, x = −3/2",
   "py": "from fractions import Fraction as F\nfor x in (F(1, 3), F(-3, 2)):\n    assert 6*x**2 + 7*x == 3\nprint('solutions', F(1, 3), F(-3, 2))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A rectangular gel pad is 3 cm longer than it is wide. Its area is 40 cm². Find its dimensions.",
   "steps": [
    "① 폭 w cm, 길이 w + 3 cm",
    "② w(w + 3) = 40 → w² + 3w − 40 = 0",
    "③ (w + 8)(w − 5) = 0 → w = −8 또는 5",
    "④ 길이는 양수 → w = 5, 길이 8",
    "⑤ 검산: 5 × 8 = 40 ✓"
   ],
   "ans": "5 cm × 8 cm",
   "py": "sols = [w for w in range(-20, 21) if w*(w + 3) == 40]\nassert sols == [-8, 5]\nw = max(sols)\nassert (w, w + 3) == (5, 8)\nprint('width', w, 'cm, length', w + 3, 'cm')"
  }
 ],
 "traps": [
  {
   "wrong": "x(x − 3) = 4 → x = 4 또는 x − 3 = 4 → x = 4, 7",
   "why": "zero product property는 곱이 0일 때만 성립한다. 곱이 4일 때 각 인수가 4라는 근거는 없다. x = 7을 넣으면 7·4 = 28 ≠ 4.",
   "fix": "x² − 3x − 4 = 0 → (x − 4)(x + 1) = 0 → x = 4, −1",
   "py": "for x in (4, -1):\n    assert x*(x - 3) == 4\nassert 7*(7 - 3) != 4\nprint('solutions {4, -1}')"
  },
  {
   "wrong": "x² = 5x → 양변을 x로 나누면 x = 5",
   "why": "x로 나누는 것은 x ≠ 0을 몰래 가정한 것이라 x = 0이라는 해를 잃었다.",
   "fix": "x² − 5x = 0 → x(x − 5) = 0 → x = 0, 5",
   "py": "assert [x for x in range(-10, 11) if x**2 == 5*x] == [0, 5]\nprint('solutions {0, 5}')"
  },
  {
   "wrong": "(x + 3)² = 13 → x + 3 = √13 → x = −3 + √13",
   "why": "제곱근을 취할 때 ±를 빠뜨렸다. √13은 양의 제곱근 하나일 뿐이고, (−√13)²도 13이다.",
   "fix": "x + 3 = ±√13 → x = −3 ± √13 (두 해)"
  },
  {
   "wrong": "2x² − 3x − 7 = 0에서 b² − 4ac = −3² − 4(2)(−7) = −9 + 56 = 47",
   "why": "b = −3을 괄호 없이 제곱해 −9가 되었다. 지수는 부호보다 먼저 계산되므로 −3² = −(3²)이다.",
   "fix": "b² = (−3)² = 9 → 판별식 65, x = (3 ± √65)/4",
   "py": "b = -3\nassert b**2 == 9 and -3**2 == -9\nprint('(-3)^2 =', (-3)**2, ' but -3**2 =', -3**2)"
  },
  {
   "wrong": "x² + 8x = 5 → x² + 8x + 16 = 5 → (x + 4)² = 5",
   "why": "완전제곱을 위해 좌변에만 16을 더해 등식이 깨졌다.",
   "fix": "양변에 16: (x + 4)² = 21 → x = −4 ± √21",
   "py": "import math\nfor x in (-4 + math.sqrt(21), -4 - math.sqrt(21)):\n    assert math.isclose(x**2 + 8*x, 5)\nprint('x = -4 ± √21')"
  }
 ],
 "essay": {
  "q": "이차방정식의 네 가지 풀이법(인수분해, 제곱근 성질, 완전제곱, 근의 공식)이 서로 어떻게 연결되는지 설명하고, 문제 유형에 따라 방법을 고르는 기준과 검산 절차를 제시하라.",
  "intro": "이차방정식의 네 풀이법은 별개의 기술이 아니라 \"제곱을 풀어낸다\"는 하나의 원리에서 나온 변형이며, 상황에 맞는 방법을 고르는 판단이 풀이 속도와 정확도를 결정한다.",
  "body": [
   "square root property는 x² = k에서 x = ±√k를 얻는 가장 기본 도구이고, completing the square는 임의의 이차식을 (x + h)² = k 꼴로 만들어 이 도구를 쓸 수 있게 한다.",
   "quadratic formula는 ax² + bx + c = 0에 completing the square를 한 번 적용해 둔 결과이므로 언제나 쓸 수 있지만, 부호와 분수선 범위 실수가 잦다.",
   "zero product property는 표준형의 좌변이 쉽게 인수분해될 때의 지름길로, 우변이 0이어야만 성립한다.",
   "선택 기준은 표준형 정리 → b = 0이면 제곱근 성질 → 쉬운 인수분해 → 그 외 근의 공식이며, 지시어가 방법을 지정하면 따른다. 끝나면 근을 대입하거나 근의 합 −b/a와 곱 c/a로 검산한다."
  ],
  "concl": "네 방법의 연결을 이해하면 공식을 잊어도 유도할 수 있고, 각 방법의 함정(± 누락, 변수로 나누기, 0 아닌 우변)을 원리로 피할 수 있다.",
  "kw": [
   "zero product property",
   "square root property",
   "completing the square",
   "quadratic formula",
   "±",
   "standard form",
   "검산"
  ]
 },
 "rel": [
  "pe-quadratic-functions",
  "pe-discriminant-models",
  "fn-factoring"
 ],
 "runs": [
  "1x²+(6)x+(-4)=0 → 0.6056, -6.6056\n2x²+(-3)x+(-7)=0 → 2.7656, -1.2656\n6x²+(7)x+(-3)=0 → 0.3333, -1.5000",
  "naive  = 7.450580596923828e-09\nstable = 1e-08"
 ]
},
{
 "id": "pe-complex-numbers",
 "s": "pe",
 "area": "이차·복소수",
 "title": "복소수",
 "kw": [
  "imaginary unit",
  "complex number",
  "standard form a + bi",
  "real part",
  "imaginary part",
  "complex conjugate",
  "powers of i",
  "principal square root"
 ],
 "cues": [
  [
   "√(−4)·√(−9)를 √36 = 6으로 계산하면 왜 틀리나?",
   "√a·√b = √(ab)는 a, b ≥ 0일 때만 성립하는 성질이다. 음수의 제곱근은 먼저 i로 바꿔야 한다: √(−4) = 2i, √(−9) = 3i이므로 곱은 6i² = −6이다. \"i를 먼저 꺼내고 계산\"이 규칙이다."
  ],
  [
   "켤레복소수(complex conjugate)를 곱하면 왜 실수가 되나?",
   "(a + bi)(a − bi) = a² − (bi)² = a² − b²i² = a² + b²로, 합차 공식에서 허수부가 상쇄되고 i² = −1 때문에 실수만 남는다. 그래서 분모에 i가 있는 나눗셈에서 분모의 켤레를 분자·분모에 곱하면 분모가 실수가 된다."
  ],
  [
   "(3 + 2i)/(1 − i)처럼 복소수 나눗셈을 만나면 첫 수는?",
   "분모의 켤레 1 + i를 분자와 분모에 같이 곱한다(값 1을 곱하는 것이므로 동치). 분모는 1² + 1² = 2가 되고, 분자를 전개해 i² = −1로 정리한 뒤 실수부와 허수부를 각각 2로 나눠 a + bi 형태로 쓴다."
  ],
  [
   "iⁿ의 값을 빠르게 구하는 방법과 그 이유는?",
   "i¹ = i, i² = −1, i³ = −i, i⁴ = 1로 4주기가 반복되므로 n을 4로 나눈 나머지만 보면 된다. 예를 들어 i⁴⁷은 47 = 4·11 + 3이라 i³ = −i이다. i⁴ = 1이므로 (i⁴)¹¹ 부분이 1이 되기 때문이다."
  ],
  [
   "\"Write the answer in standard form a + bi\"라는 지시가 있으면 어떤 형태가 정답인가?",
   "실수부 a와 허수부 b를 분리해 a + bi로 쓰고, 분모에 i가 남거나 i²가 남으면 안 된다. 예: (7 + 17i)/13은 7/13 + (17/13)i로 쓴다. b가 음수면 a − bi로 쓰고, 1/i는 −i로 바꾼다."
  ],
  [
   "실계수 이차방정식의 판별식이 음수일 때 두 근은 어떤 관계인가?",
   "근의 공식의 √(b² − 4ac)가 i√(4ac − b²)가 되므로 두 근은 −b/(2a) ± (√(4ac − b²)/(2a))i로 서로 켤레다. 실계수 다항식의 비실수 근은 항상 켤레쌍으로 나온다(conjugate pairs). 이것이 이후 대수학의 기본정리 주제로 이어진다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 허수 단위(imaginary unit) i는 i² = −1을 만족하는 수로 정의한다. 그래서 √(−1) = i, 일반적으로 b > 0이면 √(−b) = i√b.\n- 복소수(complex number)의 표준형(standard form)은 a + bi: a는 실수부(real part), b는 허수부(imaginary part, b는 실수임에 주의).\n- 실수는 b = 0인 복소수, 순허수(pure imaginary)는 a = 0, b ≠ 0인 복소수.\n- 이 과목에서 복소수가 필요한 이유: 판별식이 음수인 이차방정식, 고차 다항식의 모든 근(SLO \"evaluate all roots\"), 대수학의 기본정리.\n\n### 왜 i를 \"발명\"했나: 수 체계의 확장\n- 자연수에서 x + 5 = 2가 안 풀려 음수를, 2x = 1이 안 풀려 분수를, x² = 2가 안 풀려 무리수를 받아들였다. 같은 흐름에서 x² = −1을 풀기 위해 i를 정의한 것이다.\n- 그 결과 복소수 범위에서는 모든 n차 다항방정식이 중복도를 세어 정확히 n개의 근을 갖는다(Fundamental Theorem of Algebra, 상세는 대수학의 기본정리와 복소근 주제).\n- 단, 복소수에는 대소 관계가 없다. 3 + 2i > 1 같은 비교는 정의되지 않으므로 부등식 문제의 해는 항상 실수에서만 찾는다.\n\n## 2. 연산 규칙 한 장\n| 연산 | 방법 | 예 |\n|---|---|---|\n| 덧셈·뺄셈 | 실수부끼리, 허수부끼리 | (3 + 2i) − (1 − 4i) = 2 + 6i |\n| 곱셈 | 다항식처럼 전개 후 i² = −1 | (3 − 2i)(4 + 5i) = 22 + 7i |\n| 켤레 | 허수부 부호만 바꿈 | −2 + 5i의 켤레 = −2 − 5i |\n| 나눗셈 | 분모의 켤레를 분자·분모에 곱함 | (5 + i)/(2 − 3i) = 7/13 + (17/13)i |\n| 음수의 제곱근 | i를 먼저 꺼냄 | √(−50) = 5i√2 |\n\n| n을 4로 나눈 나머지 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| iⁿ | 1 | i | −1 | −i |\n\n## 3. 풀이 절차\n~~~text\nSolve over the complex numbers: x² + 2x + 5 = 0\n① 판별식: 4 − 20 = −16 < 0 → 켤레 복소근 예상\n② x = (−2 ± √(−16))/2 = (−2 ± 4i)/2\n③ x = −1 ± 2i   (분자 각 항을 2로 나누기: −1, 2i)\n~~~\n~~~text\nDivide and write in standard form: (5 + i)/(2 − 3i)\n① 분모의 켤레 2 + 3i를 위아래에 곱함\n② 분자: (5 + i)(2 + 3i) = 10 + 15i + 2i + 3i² = 10 + 17i − 3 = 7 + 17i\n③ 분모: (2 − 3i)(2 + 3i) = 4 + 9 = 13\n④ 결과: 7/13 + (17/13)i\n⑤ 검산: (7/13 + (17/13)i)(2 − 3i) = 5 + i 인지 곱해 보기\n~~~\n- 음수의 제곱근이 섞인 곱셈은 **반드시 i로 먼저 바꾼다**:\n~~~text\n√(−6)·√(−3) = (i√6)(i√3) = i²√18 = −3√2      (O)\n√(−6)·√(−3) = √18 = 3√2                      (X, 성질 오용)\n~~~\n\n## 4. 파이썬으로 검산\n- 파이썬은 허수 단위를 **j**로 쓴다(전기공학 관례: i는 전류 기호). 3 − 2i는 3 - 2j. math.sqrt(−4)는 ValueError, cmath.sqrt(−4)는 2j를 준다.\n~~~python\nimport cmath, math\nz = (3 - 2j) * (4 + 5j)\nq = (5 + 1j) / (2 - 3j)\nprint('곱:', z)\nprint('몫:', q, '≈', (7/13, 17/13))\nassert z == 22 + 7j\nassert cmath.isclose(q, complex(7/13, 17/13))\nassert cmath.isclose(q * (2 - 3j), 5 + 1j)          # 역검산\n# 성질 오용 확인: √(−4)·√(−9)\nprint('√(−4)·√(−9) =', cmath.sqrt(-4) * cmath.sqrt(-9), ' vs √36 =', math.sqrt(36))\nassert cmath.isclose(cmath.sqrt(-4) * cmath.sqrt(-9), -6)\n~~~\n~~~python\n# iⁿ의 4주기와 켤레곱\nfor n in (0, 1, 2, 3, 4, 47, 102):\n    v = 1j ** n\n    print(n, '→', complex(round(v.real), round(v.imag)))\na, b = 3, 4\nassert (a + b*1j) * (a - b*1j) == a*a + b*b\nprint('(3+4i)(3−4i) =', (a + b*1j) * (a - b*1j))\n~~~\n\n## 5. 흔한 실수와 함정\n- **√a·√b = √(ab)를 음수에 적용**: 가장 흔하고 가장 감점이 큰 실수. 음수 제곱근은 i부터.\n- **i² = 1로 착각**: (3i)² = 9i² = −9. (2 + 3i)²도 4 + 12i + 9i² = −5 + 12i.\n- **분모에 i 남김**: 3/i는 표준형이 아니다. 3/i = 3i/i² = −3i.\n- **켤레 부호**: 켤레는 허수부 부호만 바꾼다. −2 + 5i의 켤레는 2 − 5i가 아니라 −2 − 5i.\n- **허수부를 bi로 답함**: \"imaginary part of 4 − 7i\"는 −7 (i 없이). 강의·시험 문항에서 자주 확인한다.\n- **\"no solution\"과 \"no real solution\" 혼동**: x² + 9 = 0은 실수 해가 없지만 복소수 해 ±3i가 있다. 지시어 \"Solve over the complex numbers\"나 \"Find all solutions\"면 복소수 해를 써야 한다.\n- **파이썬 함정**: (−8) ** (1/3)은 −2가 아니라 복소수 주값(principal value) 1 + 1.732j를 준다. 실수 세제곱근이 필요하면 부호를 따로 처리한다.\n\n### 영어 문장으로 읽기\n- \"Express in terms of i\" → √(−b)를 i√b로 바꾸라는 뜻.\n- \"Perform the indicated operation and write the result in standard form\" → 계산 후 a + bi.\n- \"Find the complex conjugate and the product of the number and its conjugate\" → a − bi와 a² + b².\n- \"two complex solutions that are conjugates of each other\" → 판별식 < 0인 실계수 이차방정식의 해 설명.\n- 강의에서 \"eye squared is negative one\"처럼 i를 영문자 이름 eye로 읽는다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- MATH 1314 범위 밖의 참고: 초음파 장비 내부의 신호처리(예: 도플러 신호의 I/Q 표현)에서는 복소수 표기가 쓰인다. 시험 대비에는 위 연산 규칙과 이차방정식의 복소근만 확실히 하면 충분하다.\n\n> 메타인지 포인트: 복소수 계산은 \"규칙 몇 개만 지키면 되는\" 영역이라 쉽게 안다고 느끼지만, 실제 오답은 거의 전부 √(−a)·√(−b)와 i² 처리에서 나온다. 풀이마다 ① i를 먼저 꺼냈는가 ② i²를 −1로 바꿨는가 ③ 최종 답이 a + bi이고 분모에 i가 없는가, 세 줄 체크리스트로 점검하라.",
 "sum": "허수 단위 i는 i² = −1로 정의되며, 복소수는 표준형 a + bi(실수부 a, 허수부 b)로 쓴다. 곱셈은 전개 후 i² = −1, 나눗셈은 분모의 켤레(complex conjugate)를 곱해 분모를 실수 a² + b²로 만들고, 음수의 제곱근은 반드시 i로 먼저 바꾼 뒤 계산해야 √a·√b = √(ab) 오용을 피한다. iⁿ은 4주기이고, 실계수 방정식의 비실수 근은 켤레쌍으로 나온다.",
 "terms": [
  {
   "en": "imaginary unit",
   "ko": "허수 단위",
   "d": "i, i² = −1. 강의에서 \"i is defined as the square root of negative one\""
  },
  {
   "en": "complex number",
   "ko": "복소수",
   "d": "a + bi 꼴의 수. 모든 실수도 복소수에 포함됨"
  },
  {
   "en": "standard form a + bi",
   "ko": "복소수의 표준형",
   "d": "\"Write in standard form\" = 실수부와 허수부를 분리하고 분모에 i 없이"
  },
  {
   "en": "real part / imaginary part",
   "ko": "실수부 / 허수부",
   "d": "4 − 7i의 real part는 4, imaginary part는 −7 (i 없이)"
  },
  {
   "en": "complex conjugate",
   "ko": "켤레복소수",
   "d": "a + bi의 켤레는 a − bi. 나눗셈과 근의 짝에 쓰임. 발음 KON-juh-git"
  },
  {
   "en": "pure imaginary number",
   "ko": "순허수",
   "d": "a = 0, b ≠ 0인 bi"
  },
  {
   "en": "principal square root",
   "ko": "주제곱근",
   "d": "√ 기호가 가리키는 하나의 값. √(−9)의 주값은 3i"
  },
  {
   "en": "nonreal complex solutions",
   "ko": "비실수 복소수 해",
   "d": "판별식이 음수일 때의 두 해. \"two complex (nonreal) solutions\""
  },
  {
   "en": "powers of i",
   "ko": "i의 거듭제곱",
   "d": "i, −1, −i, 1의 4주기"
  },
  {
   "en": "rationalize the denominator",
   "ko": "분모의 유리화(실수화)",
   "d": "복소수에서는 켤레를 곱해 분모를 실수로 만드는 것도 같은 표현을 씀"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Simplify: √(−50)",
   "steps": [
    "① √(−50) = i√50",
    "② √50 = √(25·2) = 5√2",
    "③ 5i√2 (또는 5√2 i)"
   ],
   "ans": "5i√2",
   "py": "import cmath, math\nv = cmath.sqrt(-50)\nassert cmath.isclose(v, 5 * math.sqrt(2) * 1j)\nprint(v, '= 5√2 i')"
  },
  {
   "lvl": 1,
   "q": "Find i⁴⁷.",
   "steps": [
    "① 47 ÷ 4 = 11 나머지 3",
    "② i⁴⁷ = (i⁴)¹¹·i³ = 1·i³",
    "③ i³ = −i"
   ],
   "ans": "−i",
   "py": "assert 47 % 4 == 3\nv = 1j ** 47\nassert abs(v - (-1j)) < 1e-9\nprint('i^47 ≈', complex(round(v.real), round(v.imag)))"
  },
  {
   "lvl": 2,
   "q": "Multiply and write in standard form: (3 − 2i)(4 + 5i)",
   "steps": [
    "① 전개: 12 + 15i − 8i − 10i²",
    "② i² = −1: 12 + 7i + 10",
    "③ 22 + 7i"
   ],
   "ans": "22 + 7i",
   "py": "z = (3 - 2j) * (4 + 5j)\nassert z == 22 + 7j\nprint(z)"
  },
  {
   "lvl": 2,
   "q": "Divide and write in standard form: (5 + i)/(2 − 3i)",
   "steps": [
    "① 분모의 켤레 2 + 3i를 위아래에 곱함",
    "② 분자: 10 + 15i + 2i + 3i² = 7 + 17i",
    "③ 분모: 4 + 9 = 13",
    "④ 7/13 + (17/13)i"
   ],
   "ans": "7/13 + (17/13)i",
   "py": "from fractions import Fraction as F\n# (a+bi)/(c+di) = ((ac+bd) + (bc-ad)i)/(c²+d²)\na, b, c, d = 5, 1, 2, -3\nre, im = F(a*c + b*d, c*c + d*d), F(b*c - a*d, c*c + d*d)\nassert (re, im) == (F(7, 13), F(17, 13))\nassert abs((5 + 1j) / (2 - 3j) - complex(re, im)) < 1e-12\nprint(re, '+', im, 'i')"
  },
  {
   "lvl": 2,
   "q": "Solve over the complex numbers: x² − 4x + 13 = 0",
   "steps": [
    "① 판별식 b² − 4ac = 16 − 52 = −36",
    "② √(−36) = 6i",
    "③ x = (4 ± 6i)/2",
    "④ x = 2 ± 3i (켤레쌍)"
   ],
   "ans": "x = 2 + 3i, x = 2 − 3i",
   "py": "for x in (2 + 3j, 2 - 3j):\n    assert x**2 - 4*x + 13 == 0\nprint('x = 2 ± 3i')"
  },
  {
   "lvl": 3,
   "q": "Simplify: √(−6)·√(−3). Then explain why the answer is not 3√2.",
   "steps": [
    "① i를 먼저: √(−6) = i√6, √(−3) = i√3",
    "② 곱: i²√18",
    "③ i² = −1, √18 = 3√2 → −3√2",
    "④ √a·√b = √(ab)는 a, b ≥ 0에서만 성립하므로 √18로 합치면 부호를 잃음"
   ],
   "ans": "−3√2",
   "py": "import cmath, math\nv = cmath.sqrt(-6) * cmath.sqrt(-3)\nassert cmath.isclose(v, -3 * math.sqrt(2))\nprint(v, ' vs wrong', math.sqrt(18))"
  }
 ],
 "traps": [
  {
   "wrong": "√(−4)·√(−9) = √((−4)(−9)) = √36 = 6",
   "why": "√a·√b = √(ab)는 음이 아닌 a, b에서만 성립한다. 음수 둘의 곱으로 합치면 i² = −1이 사라진다.",
   "fix": "2i·3i = 6i² = −6",
   "py": "import cmath\nassert cmath.isclose(cmath.sqrt(-4) * cmath.sqrt(-9), -6)\nprint('-6')"
  },
  {
   "wrong": "(2 + 3i)² = 4 + 9i² = 4 + 9 = 13",
   "why": "두 가지 오류: 제곱을 각 항에 나눠 주어 가운데 항 2·2·3i = 12i를 빠뜨렸고, i²를 +1로 처리했다.",
   "fix": "(2 + 3i)² = 4 + 12i + 9i² = −5 + 12i",
   "py": "assert (2 + 3j)**2 == -5 + 12j\nprint((2 + 3j)**2)"
  },
  {
   "wrong": "(3 + 4i)/i = 3/i + 4 → 답: 4 + 3/i",
   "why": "분모에 i가 남아 표준형 a + bi가 아니다. 3/i는 −3i로 바꿔야 한다.",
   "fix": "위아래에 i를 곱하면 (3i + 4i²)/i² = (3i − 4)/(−1) = 4 − 3i",
   "py": "assert abs((3 + 4j) / 1j - (4 - 3j)) < 1e-12\nprint('4 - 3i')"
  },
  {
   "wrong": "−2 + 5i의 켤레복소수는 2 − 5i",
   "why": "켤레는 허수부의 부호만 바꾼다. 실수부까지 바꾸면 켤레가 아니라 −(−2 + 5i)의 켤레가 된다.",
   "fix": "−2 − 5i. 검산: (−2 + 5i)(−2 − 5i) = 4 + 25 = 29 (실수)",
   "py": "z = -2 + 5j\nassert z.conjugate() == -2 - 5j and z * z.conjugate() == 29\nprint(z.conjugate())"
  },
  {
   "wrong": "x² + 9 = 0 → x² = −9 → 계산기(또는 math.sqrt)가 에러 → \"no solution\"",
   "why": "실수 범위에서 해가 없다는 뜻일 뿐이다. 복소수 범위에서는 해가 있고, 지시어가 \"solve over the complex numbers\"나 \"find all solutions\"면 복소수 해를 답해야 한다.",
   "fix": "x = ±3i. 실수 해만 묻는다면 \"no real solution\"이라고 정확히 쓴다",
   "py": "for x in (3j, -3j):\n    assert x**2 + 9 == 0\nprint('x = ±3i')"
  }
 ],
 "essay": {
  "q": "복소수의 정의와 사칙연산 규칙을 설명하고, 음수의 제곱근 계산에서 생기는 대표 오류와 켤레복소수가 나눗셈·이차방정식에서 하는 역할을 예와 함께 서술하라.",
  "intro": "복소수는 i² = −1인 허수 단위 i를 도입해 실수에서 풀리지 않던 x² + 1 = 0 같은 방정식에 해를 주는 수 체계로, 실수의 연산 규칙을 대부분 그대로 쓰되 몇 가지 예외를 지켜야 한다.",
  "body": [
   "복소수는 standard form a + bi로 쓰며, 덧셈·뺄셈은 실수부와 허수부끼리, 곱셈은 다항식처럼 전개한 뒤 i² = −1로 정리한다. iⁿ은 i, −1, −i, 1의 4주기다.",
   "음수의 제곱근은 √(−b) = i√b로 먼저 바꿔야 하며, √(−4)·√(−9)를 √36으로 합치면 6이 되어 바른 답 −6과 부호가 달라진다. √a·√b = √(ab)는 a, b ≥ 0에서만 성립하기 때문이다.",
   "complex conjugate a − bi를 곱하면 (a + bi)(a − bi) = a² + b²로 실수가 되므로, 나눗셈에서는 분모의 켤레를 분자·분모에 곱해 결과를 a + bi 형태로 만든다.",
   "실계수 이차방정식에서 판별식이 음수이면 두 근은 −b/(2a) ± (√(4ac − b²)/(2a))i로 켤레쌍이 되며, 예를 들어 x² − 4x + 13 = 0의 해는 2 ± 3i이다."
  ],
  "concl": "따라서 복소수 계산의 정확도는 i를 먼저 꺼내고, i²를 −1로 바꾸고, 최종 답을 분모에 i가 없는 표준형으로 쓰는 세 가지 습관에 달려 있다.",
  "kw": [
   "imaginary unit",
   "i² = −1",
   "standard form",
   "conjugate",
   "√(−",
   "discriminant",
   "a + bi"
  ]
 },
 "rel": [
  "pe-solving-quadratics",
  "pe-discriminant-models",
  "pe-fta"
 ],
 "runs": [
  "곱: (22+7j)\n몫: (0.5384615384615384+1.307692307692308j) ≈ (0.5384615384615384, 1.3076923076923077)\n√(−4)·√(−9) = (-6+0j)  vs √36 = 6.0",
  "0 → (1+0j)\n1 → 1j\n2 → (-1+0j)\n3 → -1j\n4 → (1+0j)\n47 → -1j\n102 → (-1+0j)\n(3+4i)(3−4i) = (25+0j)"
 ]
}
);
