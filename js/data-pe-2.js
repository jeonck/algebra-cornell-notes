/* 대수 코넬 노트 데이터 (pe2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-discriminant-models",
 "s": "pe",
 "area": "이차·복소수",
 "title": "판별식과 이차 모델 응용",
 "kw": [
  "discriminant",
  "two distinct real solutions",
  "repeated (double) root",
  "nonreal complex solutions",
  "x-intercepts",
  "projectile motion",
  "break-even point",
  "maximum height"
 ],
 "cues": [
  [
   "판별식(discriminant) D = b² − 4ac가 근의 개수와 종류를 결정하는 이유는?",
   "근의 공식 x = (−b ± √D)/(2a)에서 D는 √ 안의 값이다. D > 0이면 ±가 서로 다른 두 실수를, D = 0이면 ±0이라 한 실근(중근)을, D < 0이면 음수의 제곱근이라 켤레인 두 비실수 복소근을 준다. 그래프로는 x절편이 2개, 1개(꼭짓점이 x축에 닿음), 0개다."
  ],
  [
   "판별식과 꼭짓점의 y좌표 k 사이의 관계는? 그래프로 어떻게 해석하나?",
   "k = −D/(4a)이다. a > 0(위로 열림)일 때 D < 0이면 k > 0이라 꼭짓점이 x축 위에 떠서 x절편이 없고, D > 0이면 k < 0이라 꼭짓점이 x축 아래에 있어 x축을 두 번 지난다. 그래서 판별식은 \"꼭짓점이 x축의 어느 쪽에 있는가\"를 계산 하나로 알려 준다."
  ],
  [
   "유리수 계수 이차방정식에서 판별식이 완전제곱수(perfect square)로 나오면 무엇을 판단할 수 있나?",
   "√D가 정수(유리수)가 되어 두 근이 유리수이므로, 정수 계수라면 유리수 범위에서 인수분해가 가능하다는 신호다. 예: 6x² + 7x − 3은 D = 49 + 72 = 121 = 11²이라 (3x − 1)(2x + 3)으로 인수분해된다. D가 완전제곱수가 아니면 근호가 남는 무리근이라 근의 공식이 빠르다."
  ],
  [
   "포물선 운동 h(t) = −16t² + v₀t + h₀에서 \"최대 높이\"와 \"땅에 닿는 시간\"은 각각 무엇으로 구하나?",
   "최대 높이는 꼭짓점: t = −v₀/(2·(−16))에서의 h값. 땅에 닿는 시간은 h(t) = 0의 근 중 양수인 것이다(근의 공식). 음수 근은 발사 이전 시간이라 버린다. 단위는 피트 모델에서 −16(= −32/2), 미터 모델에서 −4.9(= −9.8/2)다."
  ],
  [
   "이익 모델 P(x) = R(x) − C(x)에서 손익분기점(break-even point)과 판별식은 어떤 관계인가?",
   "손익분기점은 P(x) = 0, 즉 R(x) = C(x)인 생산량이다. P가 이차식이면 판별식이 양수일 때 손익분기점이 두 개(그 사이 구간에서 이익), 0이면 하나(최대 이익이 정확히 0), 음수면 이익이 나는 생산량이 없다. 최대 이익은 꼭짓점에서 구한다."
  ],
  [
   "\"Use the discriminant to determine the number and type of solutions\"에는 어떤 형식으로 답하나?",
   "방정식을 푸는 것이 아니라 D 값을 계산해 보여 주고 결론을 문장으로 쓴다: \"D = −23 < 0, so there are two nonreal complex solutions.\" 종류 표현은 two distinct real (rational/irrational), one real (repeated, double) solution, two nonreal complex (conjugate) solutions 중 하나다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 판별식(discriminant) D = b² − 4ac는 근의 공식에서 √ 안에 있는 값이다. 방정식을 끝까지 풀지 않고도 **근의 개수·종류**와 **그래프의 x절편 개수**를 알려 준다.\n- 이차 모델은 대개 세 종류: 던진 물체 높이(projectile), 면적(geometry), 수익·이익(revenue/profit). 모두 \"꼭짓점 = 최대·최소\", \"근 = 0이 되는 순간(땅에 닿음, 손익분기)\"이라는 두 질문으로 정리된다.\n- 미국 시험 지시어: \"Use the discriminant to determine…\", \"For what value(s) of k does the equation have exactly one real solution?\", \"When does the ball hit the ground? Round to the nearest tenth of a second.\"\n\n## 2. 원리: 판별식 표\n| D의 부호 | 근의 개수·종류 (실계수) | 그래프 (a > 0 기준) | 꼭짓점 y값 k = −D/(4a) |\n|---|---|---|---|\n| D > 0, 완전제곱수 | 서로 다른 두 유리근 | x축과 두 점에서 만남 | k < 0 |\n| D > 0, 완전제곱수 아님 | 서로 다른 두 무리근 | x축과 두 점에서 만남 | k < 0 |\n| D = 0 | 한 실근(중근, double root) | 꼭짓점이 x축에 접함 | k = 0 |\n| D < 0 | 켤레 비실수 복소근 2개 | x축과 만나지 않음 | k > 0 |\n\n- 완전제곱수 구분은 계수가 유리수일 때만 의미가 있다. √2x² + … 같은 무리수 계수에는 쓰지 않는다.\n- 왜 k = −D/(4a)인가: 완전제곱 결과 a(x + b/(2a))² + (4ac − b²)/(4a)에서 상수항이 바로 k다(상세는 이차함수: 표준형·꼭짓점·최대최소 주제).\n\n## 3. 매개변수 문제: \"exactly one real solution\"\n~~~text\nFor what k does x² + kx + 16 = 0 have exactly one real solution?\n① 한 실근 ⇔ D = 0\n② k² − 4·1·16 = 0 → k² = 64\n③ k = 8 또는 k = −8   (각각 (x + 4)², (x − 4)²)\n\nFor what c does y = 2x² − 4x + c have no x-intercepts?\n① x절편 없음 ⇔ D < 0\n② 16 − 8c < 0 → c > 2\n③ interval notation: (2, ∞)\n~~~\n\n## 4. 이차 모델 세 가지\n| 모델 | 식의 예 | 꼭짓점이 뜻하는 것 | 근이 뜻하는 것 |\n|---|---|---|---|\n| projectile (ft) | h(t) = −16t² + v₀t + h₀ | 최대 높이와 그 시각 | 땅에 닿는 시각(양수 근) |\n| projectile (m) | h(t) = −4.9t² + v₀t + h₀ | 같음 | 같음 |\n| area | A(x) = x(L − x) | 최대 면적 | 면적이 0이 되는 변 길이 |\n| profit | P(x) = R(x) − C(x) | 최대 이익과 생산량 | 손익분기점(break-even) |\n\n- −16은 중력가속도 32 ft/s²의 절반, −4.9는 9.8 m/s²의 절반이다. 문제에서 단위(feet, meters)를 먼저 확인한다.\n\n## 5. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\nimport math\n\ndef classify(a, b, c):\n    D = b*b - 4*a*c\n    if D < 0: kind = 'two nonreal complex'\n    elif D == 0: kind = 'one real (double)'\n    else:\n        r = math.isqrt(D)\n        kind = 'two rational' if r*r == D else 'two irrational'\n    return D, kind\n\nfor abc in [(3, -5, 4), (4, -12, 9), (6, 7, -3), (1, 0, -2)]:\n    D, kind = classify(*abc)\n    k = F(-D, 4 * abc[0])                   # 꼭짓점 y값 = −D/(4a)\n    a, b, c = abc\n    h = F(-b, 2 * a)\n    assert a*h*h + b*h + c == k\n    print(abc, 'D =', D, kind, '| k =', k)\n~~~\n~~~python\n# 포물선 운동: h(t) = −16t² + 64t + 80\nimport math\na, b, c = -16, 64, 80\nt_top = -b / (2*a)\nh_top = a*t_top**2 + b*t_top + c\nD = b*b - 4*a*c\nroots = sorted([(-b + math.sqrt(D)) / (2*a), (-b - math.sqrt(D)) / (2*a)])\nprint('최고점 t =', t_top, 's, h =', h_top, 'ft')\nprint('근:', roots, '→ 양수 근만 사용')\nassert (t_top, h_top) == (2, 144) and roots == [-1, 5]\n~~~\n\n## 6. 흔한 실수와 함정\n- **표준형 정리 전에 a·b·c를 읽음**: 2x² = 3x − 5에서 c = −5라고 읽으면 틀린다. 먼저 2x² − 3x + 5 = 0.\n- **b가 음수일 때 b²**: b = −5면 b² = 25. −5² = −25로 계산하는 실수.\n- **D < 0을 \"no solution\"이라고 씀**: 실수 해가 없을 뿐이다. 지시어가 complex를 요구하면 복소수 해를 쓴다.\n- **최대 높이를 시간으로 답함**: t = 2는 \"언제\", h(2) = 144는 \"얼마나 높이\".\n- **음수 시간 근을 답에 포함**: t = −1은 물리적으로 의미 없음(발사 전). 답은 t = 5.\n- **반올림 지시 무시**: \"nearest tenth of a second\"면 2.3 s처럼 소수 첫째 자리.\n- **매개변수 문제에서 ± 하나 빠뜨림**: k² = 64 → k = 8만 쓰면 반쪽 답.\n\n## 7. 초음파·의료 맥락 (자연스러울 때만)\n- 초음파 물리 공식은 대부분 일차·반비례·지수 관계라 판별식이 직접 쓰이지는 않는다. 다만 \"근이 몇 개인지 먼저 예상하고 푼다\"는 판별식 습관은 어떤 공식이든 답의 개수와 부호(음수 시간·음수 길이 버리기)를 점검하는 메타인지 도구가 된다.\n- 이익 모델 연습은 \"가상의 클리닉 운영 수치\"처럼 예시 값으로만 쓴다(풀이 연습 문제).\n\n> 메타인지 포인트: 판별식은 \"푸는 공식\"이 아니라 \"풀기 전에 답의 모양을 예측하는 도구\"다. 이차방정식을 볼 때마다 D 부호로 근의 개수를 먼저 말해 보고, 풀고 난 뒤 예측과 맞는지 대조하라. 응용 문제에서는 근 중 현실 정의역에 맞는 것만 남겼는지, 질문이 꼭짓점(최대)과 근(0이 되는 순간) 중 무엇을 묻는지 한 번 더 확인한다.",
 "sum": "판별식 D = b² − 4ac의 부호로 이차방정식의 근을 풀지 않고 분류한다: D > 0이면 서로 다른 두 실근(완전제곱수면 유리근), D = 0이면 중근(double root), D < 0이면 켤레 비실수 복소근이며, 꼭짓점 y값 k = −D/(4a)와 연결돼 x절편 개수를 정한다. 포물선 운동·면적·이익 모델에서는 꼭짓점이 최대값, 근이 땅에 닿는 시각이나 손익분기점(break-even)을 뜻하고, 현실 정의역에 맞는 근만 답한다.",
 "terms": [
  {
   "en": "discriminant",
   "ko": "판별식",
   "d": "b² − 4ac. 발음 dis-KRIM-uh-nunt. \"Evaluate the discriminant\""
  },
  {
   "en": "two distinct real solutions",
   "ko": "서로 다른 두 실근",
   "d": "D > 0. rational(유리) 또는 irrational(무리)로 더 나눔"
  },
  {
   "en": "repeated root / double root",
   "ko": "중근",
   "d": "D = 0일 때의 한 실근. \"a real solution of multiplicity 2\"라고도 함"
  },
  {
   "en": "nonreal complex solutions",
   "ko": "비실수 복소근",
   "d": "D < 0. 실계수면 항상 켤레쌍(complex conjugates)"
  },
  {
   "en": "perfect square",
   "ko": "완전제곱수",
   "d": "정수의 제곱인 수(1, 4, 9, 16, …). D가 완전제곱수면 유리근"
  },
  {
   "en": "x-intercept",
   "ko": "x절편",
   "d": "그래프가 x축과 만나는 점. 판별식으로 개수를 예측"
  },
  {
   "en": "projectile motion",
   "ko": "포물선 운동(투사체 운동)",
   "d": "던지거나 발사한 물체의 높이 모델. h(t) = −16t² + v₀t + h₀ (ft)"
  },
  {
   "en": "initial velocity / initial height",
   "ko": "초기 속도 / 초기 높이",
   "d": "v₀와 h₀. 문제 문장에서 \"is thrown upward from a height of 80 feet with an initial velocity of 64 ft/s\""
  },
  {
   "en": "break-even point",
   "ko": "손익분기점",
   "d": "수익 = 비용, 즉 이익 P(x) = 0인 생산량"
  },
  {
   "en": "revenue / cost / profit",
   "ko": "수익 / 비용 / 이익",
   "d": "R(x) = 가격 × 수량, P(x) = R(x) − C(x)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Use the discriminant to determine the number and type of solutions of 3x² − 5x + 4 = 0.",
   "steps": [
    "① a = 3, b = −5, c = 4",
    "② D = (−5)² − 4·3·4 = 25 − 48 = −23",
    "③ D < 0 → 켤레 비실수 복소근 두 개"
   ],
   "ans": "D = −23, two nonreal complex solutions",
   "py": "D = (-5)**2 - 4*3*4\nassert D == -23 and D < 0\nprint('D =', D, '-> two nonreal complex solutions')"
  },
  {
   "lvl": 1,
   "q": "Use the discriminant to determine the number and type of solutions of 4x² − 12x + 9 = 0. Then solve.",
   "steps": [
    "① D = 144 − 4·4·9 = 0",
    "② D = 0 → 한 실근(중근)",
    "③ x = −b/(2a) = 12/8 = 3/2",
    "④ 실제로 (2x − 3)² = 0"
   ],
   "ans": "D = 0, one real (double) solution x = 3/2",
   "py": "from fractions import Fraction as F\nD = (-12)**2 - 4*4*9\nx = F(12, 8)\nassert D == 0 and 4*x**2 - 12*x + 9 == 0 and x == F(3, 2)\nprint('D =', D, ' x =', x)"
  },
  {
   "lvl": 2,
   "q": "Find all values of k for which x² + kx + 16 = 0 has exactly one real solution.",
   "steps": [
    "① 한 실근 ⇔ D = 0",
    "② k² − 64 = 0",
    "③ k = ±8",
    "④ 검산: k = 8 → (x + 4)², k = −8 → (x − 4)²"
   ],
   "ans": "k = 8 or k = −8",
   "py": "ks = [k for k in range(-50, 51) if k*k - 4*16 == 0]\nassert ks == [-8, 8]\nprint('k =', ks)"
  },
  {
   "lvl": 2,
   "q": "Find all values of c for which the graph of y = 2x² − 4x + c has no x-intercepts. Write your answer in interval notation.",
   "steps": [
    "① x절편 없음 ⇔ D < 0",
    "② D = (−4)² − 4·2·c = 16 − 8c",
    "③ 16 − 8c < 0 → c > 2",
    "④ (2, ∞)"
   ],
   "ans": "(2, ∞)",
   "py": "D = lambda c: 16 - 8*c\nassert D(2) == 0 and D(2.001) < 0 and D(1.999) > 0\nassert all(D(c / 10) < 0 for c in range(21, 200))\nprint('no x-intercepts for c in (2, inf)')"
  },
  {
   "lvl": 3,
   "q": "A ball is thrown upward from the top of an 80-foot building with an initial velocity of 64 ft/s. Its height is h(t) = −16t² + 64t + 80. Find the maximum height and the time it hits the ground.",
   "steps": [
    "① 꼭짓점 t = −64/(2·(−16)) = 2 s",
    "② h(2) = −64 + 128 + 80 = 144 ft",
    "③ 땅: −16t² + 64t + 80 = 0 → ÷(−16): t² − 4t − 5 = 0",
    "④ (t − 5)(t + 1) = 0 → t = 5 또는 −1",
    "⑤ 시간은 양수 → t = 5 s"
   ],
   "ans": "최대 높이 144 ft (t = 2 s), 땅에 닿는 시각 t = 5 s",
   "py": "h = lambda t: -16*t**2 + 64*t + 80\nt_top = -64 / (2 * -16)\nassert t_top == 2 and h(2) == 144\nassert h(5) == 0 and h(-1) == 0\nprint('max', h(2), 'ft at 2 s; ground at 5 s')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A small imaging clinic models its monthly profit (in thousands of dollars) as P(x) = −0.5x² + 40x − 600, where x is the number of hundreds of scans. Find the break-even points and the maximum profit.",
   "steps": [
    "① 손익분기: −0.5x² + 40x − 600 = 0 → ×(−2): x² − 80x + 1200 = 0",
    "② D = 6400 − 4800 = 1600 = 40² (완전제곱수 → 유리근)",
    "③ x = (80 ± 40)/2 → x = 20, 60",
    "④ 꼭짓점 x = −40/(2·(−0.5)) = 40",
    "⑤ P(40) = −800 + 1600 − 600 = 200"
   ],
   "ans": "손익분기 x = 20, 60 (2,000건, 6,000건), 최대 이익 200 (천 달러) at x = 40",
   "py": "P = lambda x: -0.5*x**2 + 40*x - 600\nassert P(20) == 0 and P(60) == 0\nh = -40 / (2 * -0.5)\nassert h == 40 and P(h) == 200\nassert 80**2 - 4*1200 == 1600\nprint('break-even 20, 60; max', P(40), 'at x =', h)"
  }
 ],
 "traps": [
  {
   "wrong": "2x² = 3x − 5의 판별식: a = 2, b = 3, c = −5 → D = 9 + 40 = 49 > 0 → 두 유리근",
   "why": "표준형 ax² + bx + c = 0으로 정리하지 않고 계수를 읽었다. 모든 항을 좌변으로 옮기면 b와 c의 부호가 바뀐다.",
   "fix": "2x² − 3x + 5 = 0 → D = 9 − 40 = −31 < 0 → 비실수 복소근 두 개",
   "py": "D = (-3)**2 - 4*2*5\nassert D == -31\nprint('D =', D)"
  },
  {
   "wrong": "x² − 5x + 7 = 0: D = −5² − 28 = −25 − 28 = −53",
   "why": "b = −5를 괄호 없이 제곱했다. (−5)² = 25이다.",
   "fix": "D = 25 − 28 = −3 < 0 → 비실수 복소근 두 개(결론은 같아도 값이 틀리면 감점)",
   "py": "assert (-5)**2 - 4*1*7 == -3\nprint('D = -3')"
  },
  {
   "wrong": "x² + 4x + 5 = 0: D = 16 − 20 = −4 < 0 → 답: no solution",
   "why": "D < 0은 실수 해가 없다는 뜻이다. 복소수 범위에서는 해가 두 개 있다. \"Solve\"나 \"Find all solutions\"면 복소수 해를 써야 한다.",
   "fix": "x = (−4 ± 2i)/2 = −2 ± i. 실수 해만 묻는다면 \"no real solution\"",
   "py": "for x in (-2 + 1j, -2 - 1j):\n    assert x**2 + 4*x + 5 == 0\nprint('x = -2 ± i')"
  },
  {
   "wrong": "h(t) = −16t² + 64t + 80이 땅에 닿는 시각: t² − 4t − 5 = 0 → t = 5, −1 → 답: t = −1 s 또는 5 s",
   "why": "음수 시간은 발사 이전이라 이 모델의 정의역(t ≥ 0) 밖이다. 수학적 근과 문제의 답을 구별하지 않았다.",
   "fix": "t = 5 s만 답한다"
  },
  {
   "wrong": "x² + kx + 9 = 0이 중근을 가질 k: k² − 36 = 0 → k = 6",
   "why": "k² = 36의 해는 ±6이다. 제곱근을 취하면서 음수 쪽을 빠뜨렸다.",
   "fix": "k = 6 또는 k = −6 ((x + 3)², (x − 3)²)",
   "py": "assert [k for k in range(-20, 21) if k*k == 36] == [-6, 6]\nprint('k = ±6')"
  }
 ],
 "essay": {
  "q": "판별식이 이차방정식의 근과 그래프에 대해 알려 주는 정보를 원리와 함께 설명하고, 포물선 운동 또는 이익 모델 문제에서 판별식·꼭짓점·근을 각각 어떻게 해석하는지 예를 들어 서술하라.",
  "intro": "판별식 D = b² − 4ac는 근의 공식의 √ 안에 있는 값으로, 방정식을 풀기 전에 근의 개수와 종류, 그래프가 x축과 만나는 방식을 예측하게 해 준다.",
  "body": [
   "D > 0이면 ±가 서로 다른 두 실근을 주고(완전제곱수면 유리근이라 인수분해 가능), D = 0이면 중근, D < 0이면 음수의 제곱근 때문에 켤레 비실수 복소근 두 개가 된다.",
   "꼭짓점의 y값은 k = −D/(4a)이므로 a > 0일 때 D > 0, D = 0, D < 0이면 꼭짓점이 각각 x축 아래, x축 위(접함), x축 위쪽에 놓이고, 이것이 x-intercept 개수 2, 1, 0과 대응한다.",
   "포물선 운동 h(t) = −16t² + 64t + 80에서 꼭짓점 (2, 144)는 최대 높이 144 ft와 그 시각을, h(t) = 0의 양수 근 t = 5는 땅에 닿는 시각을 뜻하고 음수 근은 정의역 밖이라 버린다.",
   "이익 모델 P(x) = −0.5x² + 40x − 600에서 D > 0이면 break-even point가 두 개(x = 20, 60) 있고 그 사이에서 이익이 나며, 꼭짓점 x = 40에서 최대 이익 200을 얻는다."
  ],
  "concl": "판별식으로 답의 모양을 먼저 예측하고, 꼭짓점은 최대·최소, 근은 0이 되는 순간으로 해석하며, 현실 정의역에 맞는 값만 남기는 것이 이차 모델 문제의 핵심이다.",
  "kw": [
   "discriminant",
   "b² − 4ac",
   "double root",
   "complex",
   "vertex",
   "break-even",
   "projectile",
   "x-intercept"
  ]
 },
 "rel": [
  "pe-solving-quadratics",
  "pe-quadratic-functions",
  "pe-optimization"
 ],
 "runs": [
  "(3, -5, 4) D = -23 two nonreal complex | k = 23/12\n(4, -12, 9) D = 0 one real (double) | k = 0\n(6, 7, -3) D = 121 two rational | k = -121/24\n(1, 0, -2) D = 8 two irrational | k = -2",
  "최고점 t = 2.0 s, h = 144.0 ft\n근: [-1.0, 5.0] → 양수 근만 사용"
 ]
},
{
 "id": "pe-quadratic-form",
 "s": "pe",
 "area": "이차·복소수",
 "title": "이차형 방정식과 고차 방정식의 인수분해 풀이",
 "kw": [
  "quadratic in form",
  "u-substitution",
  "back-substitute",
  "rational exponent",
  "factoring by grouping",
  "extraneous solution",
  "real solutions",
  "all complex solutions"
 ],
 "cues": [
  [
   "방정식이 이차형(quadratic in form)인지 알아보는 기준은?",
   "변수 부분이 \"어떤 식 u\"와 \"u의 제곱\"만으로 이루어져 au² + bu + c = 0으로 쓸 수 있으면 이차형이다. 지수가 2n과 n인 쌍을 찾는다: x⁴와 x², x^(2/3)와 x^(1/3), x와 √x, x^(−2)와 x^(−1), (x² − 1)²와 (x² − 1)."
  ],
  [
   "u-치환으로 u를 구한 뒤 반드시 해야 하는 일과 그 이유는?",
   "u는 문제의 변수가 아니므로 u = x², u = √x처럼 원래 식으로 되돌려(back-substitute) x를 구해야 한다. 이때 u의 가능한 범위를 확인한다: u = x²이나 u = √x는 실수 범위에서 음수가 될 수 없으므로 u < 0인 해는 실근을 주지 않거나(√x) 복소근이 된다(x²)."
  ],
  [
   "x³ + 2x² − 9x − 18 = 0처럼 상수항까지 네 항인 3차 방정식을 만나면 첫 수는?",
   "앞 두 항과 뒤 두 항을 묶는 grouping을 시도한다: x²(x + 2) − 9(x + 2) = (x + 2)(x² − 9) = (x + 2)(x − 3)(x + 3). 공통 인수가 나오지 않으면 유리근 정리와 조립제법으로 넘어간다(상세는 유리근 정리와 근 찾기 전략 주제)."
  ],
  [
   "x^(2/3) = 4와 x^(3/2) = 8의 해의 개수가 다른 이유는?",
   "x^(2/3) = (∛x)²이고 세제곱근은 음수에도 정의되므로 ∛x = ±2 → x = ±8 둘 다 성립한다. x^(3/2) = (√x)³은 짝수 분모(제곱근) 때문에 x ≥ 0에서만 정의되므로 x = 4만 해다. 유리지수의 분모가 짝수면 정의역 제한과 외근을 의심한다."
  ],
  [
   "x⁴ − 13x² + 36 = 0의 해를 구하는 과정을 말로 설명하면?",
   "u = x²로 놓으면 u² − 13u + 36 = 0 → (u − 4)(u − 9) = 0 → u = 4, 9이다. 되돌리면 x² = 4 → x = ±2, x² = 9 → x = ±3이라 해는 네 개 ±2, ±3이다. 4차 방정식이므로 근이 최대 4개라는 사실과도 맞는다."
  ],
  [
   "\"Find all real solutions\"와 \"Find all solutions\"는 x⁴ − 16 = 0에서 답이 어떻게 다른가?",
   "(x² − 4)(x² + 4) = 0에서 x² = 4는 ±2, x² = −4는 ±2i를 준다. \"real solutions\"면 ±2만, \"all solutions\"(복소수 포함)면 ±2, ±2i 네 개를 답한다. 지시어를 놓치면 근을 빠뜨리거나 불필요한 근을 넣어 감점된다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 이차형(quadratic in form) 방정식은 겉보기엔 4차·유리지수·음의 지수지만, 어떤 식을 u로 놓으면 au² + bu + c = 0이 되는 방정식이다.\n- 절차는 늘 같다: **u 정하기 → u에 대한 이차방정식 풀기 → 원래 변수로 되돌리기(back-substitute) → u의 범위와 외근 확인.**\n- 고차 방정식(3차 이상)은 **인수분해해서 zero product property**로 푼다: GCF 먼저, 네 항이면 grouping, 제곱차·세제곱 합차 공식.\n- 미국 시험 지시어: \"Solve\", \"Find all real solutions\", \"Find all solutions (real and complex)\", \"Check for extraneous solutions\".\n\n## 2. 원리: 무엇을 u로 놓나\n| 방정식 모양 | u | u에 대한 식 | 되돌릴 때 주의 |\n|---|---|---|---|\n| x⁴ − 13x² + 36 = 0 | x² | u² − 13u + 36 = 0 | u < 0이면 실근 없음(복소근) |\n| x^(2/3) − 5x^(1/3) + 6 = 0 | x^(1/3) | u² − 5u + 6 = 0 | 세제곱하면 됨, 음수 u도 가능 |\n| x − 7√x + 10 = 0 | √x | u² − 7u + 10 = 0 | u ≥ 0인 해만 사용 |\n| 2x^(−2) − x^(−1) − 6 = 0 | 1/x | 2u² − u − 6 = 0 | x = 1/u, u ≠ 0 |\n| (x² − 1)² − 11(x² − 1) + 24 = 0 | x² − 1 | u² − 11u + 24 = 0 | x² = u + 1로 되돌림 |\n\n- 핵심 원리: u-치환은 **구조를 드러내는 이름 바꾸기**일 뿐이다. 그래서 u를 구한 것은 절반이고, 이름을 원래대로 돌려놓아야 답이 된다.\n- 근의 개수 점검: x⁴ 꼴이면 복소수까지 세어 근이 4개(중복도 포함). real만 묻는지 all을 묻는지에 따라 답 개수가 달라진다.\n\n## 3. 풀이 절차\n~~~text\nFind all solutions: x⁴ − 3x² − 4 = 0\n① u = x²:              u² − 3u − 4 = 0\n② 인수분해:            (u − 4)(u + 1) = 0 → u = 4, u = −1\n③ 되돌리기:            x² = 4 → x = ±2\n                       x² = −1 → x = ±i\n④ 답(all solutions):   ±2, ±i   (real solutions만이면 ±2)\n~~~\n~~~text\nSolve: x + √x − 6 = 0\n① u = √x (u ≥ 0):      u² + u − 6 = 0 → (u + 3)(u − 2) = 0\n② u = −3 (버림, √x는 음수 불가), u = 2\n③ √x = 2 → x = 4\n④ 검산: 4 + 2 − 6 = 0 ✓   (x = 9를 넣으면 9 + 3 − 6 = 6 ≠ 0)\n~~~\n~~~text\nSolve by grouping: x³ + 2x² − 9x − 18 = 0\n① x²(x + 2) − 9(x + 2) = 0\n② (x + 2)(x² − 9) = (x + 2)(x − 3)(x + 3) = 0\n③ x = −2, 3, −3\n~~~\n\n## 4. 파이썬으로 검산\nu-치환으로 얻은 해를 **원래 방정식**에 대입한다. 외근은 u 단계가 아니라 원식에서 걸러진다.\n~~~python\nimport cmath, math\neqs = {\n    'x⁴−3x²−4': (lambda x: x**4 - 3*x**2 - 4, [2, -2, 1j, complex(0, -1)]),\n    'x+√x−6':   (lambda x: x + cmath.sqrt(x) - 6, [4, 9]),\n    'x³+2x²−9x−18': (lambda x: x**3 + 2*x**2 - 9*x - 18, [-2, 3, -3]),\n}\nfor name, (f, cands) in eqs.items():\n    ok = [c for c in cands if abs(f(c)) < 1e-9]\n    print(f'{name:14} 후보 {cands} → 해 {ok}')\nassert [c for c in [4, 9] if abs(c + math.sqrt(c) - 6) < 1e-9] == [4]\n~~~\n~~~python\n# 유리지수: x^(2/3) = 4 는 ±8, x^(3/2) = 8 은 4만\nimport math\ndef cbrt(x):                       # 실수 세제곱근 (파이썬 (-8)**(1/3)은 복소수 주값)\n    return math.copysign(abs(x) ** (1/3), x)\nfor x in (8, -8):\n    print('x =', x, ' (∛x)² =', round(cbrt(x)**2, 9))\n    assert math.isclose(cbrt(x)**2, 4)\nassert math.isclose(4 ** 1.5, 8)\nprint('(-8)**(1/3) in Python =', (-8) ** (1/3))\n~~~\n\n### 어떤 방법을 먼저 시도하나 (고차 방정식)\n~~~text\n① 모든 항을 한쪽으로, 내림차순 정리\n② GCF 빼기 (x³ − 4x = x(x² − 4))        ← 변수로 나누지 않는다\n③ 지수가 2n과 n 쌍? → u-치환\n④ 네 항? → grouping\n⑤ 두 항? → 제곱차 a² − b², 세제곱 합차 a³ ± b³\n⑥ 다 안 되면 → 유리근 정리 + 조립제법 (다음 단원)\n~~~\n- 세제곱 합차 예: x³ − 8 = (x − 2)(x² + 2x + 4). 뒤의 이차식은 판별식 4 − 16 < 0이라 실수 범위에서 더 인수분해되지 않고, 근의 공식으로 −1 ± i√3을 준다. 그래서 x³ = 8의 \"all solutions\"는 2, −1 ± i√3 세 개다.\n\n## 5. 흔한 실수와 함정\n- **되돌리기를 잊음**: x⁴ − 5x² + 4 = 0에서 u = 1, 4를 답으로 씀. 실제 해는 ±1, ±2.\n- **± 누락**: x² = 9 → x = 3만 씀.\n- **u의 범위 무시**: u = √x = −3을 받아들여 x = 9를 답에 넣음(외근).\n- **짝수 분모 유리지수**: x^(3/2) = 8 → x = ±4 (틀림). x^(3/2)는 x ≥ 0에서만 정의.\n- **변수로 나누기**: x³ = 4x → x² = 4 → x = ±2만 남고 x = 0을 잃음. x(x² − 4) = 0으로 GCF를 빼낸다.\n- **real과 all 혼동**: x⁴ − 16 = 0에서 real은 ±2, all은 ±2, ±2i.\n- **음의 지수 치환 후 x = u로 답함**: u = 1/x이므로 x = 1/u. u = 2이면 x = 1/2.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 초음파 공식에서 이차형 방정식이 직접 나오는 일은 드물다. 대신 \"식의 구조를 보고 새 변수로 묶는다\"는 사고는 물리 공식에서 묶음 변수(예: 왕복 거리 2d를 하나로 보기)를 다룰 때 그대로 쓰인다. 억지로 끼워 넣지 않고, 대수 기술 자체에 집중한다.\n\n> 메타인지 포인트: u-치환 문제에서 틀리는 지점은 거의 항상 u를 구한 \"다음\"이다. 풀이 끝에 ① 원래 변수로 돌아왔는가 ② u의 범위(√x ≥ 0, x² ≥ 0)를 확인했는가 ③ 원식에 대입했는가 ④ real/all 지시어에 맞는 개수인가, 네 가지를 매번 소리 내어 점검하라.",
 "sum": "이차형(quadratic in form) 방정식은 지수가 2n과 n인 쌍(x⁴와 x², x^(2/3)와 x^(1/3), x와 √x 등)을 u로 묶어 au² + bu + c = 0으로 푼 뒤, 원래 변수로 되돌리고(back-substitute) u의 범위와 외근(extraneous solution)을 원식 대입으로 확인한다. 고차 방정식은 GCF·grouping·특수 공식으로 인수분해해 zero product property로 풀며, real solutions와 all (complex) solutions 지시어에 따라 답의 개수가 달라진다.",
 "terms": [
  {
   "en": "quadratic in form",
   "ko": "이차형",
   "d": "u로 치환하면 au² + bu + c가 되는 식. \"equations that are quadratic in form\""
  },
  {
   "en": "u-substitution",
   "ko": "u-치환",
   "d": "반복되는 식을 u로 놓는 기법. 강의에서 \"let u equal x squared\""
  },
  {
   "en": "back-substitute",
   "ko": "되돌려 대입하기",
   "d": "u를 구한 뒤 원래 식(u = x² 등)에 넣어 x를 구하는 단계"
  },
  {
   "en": "rational exponent",
   "ko": "유리지수",
   "d": "x^(m/n) = (ⁿ√x)^m. 분모 n이 짝수면 x ≥ 0 제한"
  },
  {
   "en": "factoring by grouping",
   "ko": "묶어서 인수분해",
   "d": "네 항을 두 쌍으로 묶어 공통 인수를 빼내는 방법"
  },
  {
   "en": "greatest common factor (GCF)",
   "ko": "최대공약수(공통인수)",
   "d": "모든 항에 공통인 인수. 인수분해의 첫 단계"
  },
  {
   "en": "extraneous solution",
   "ko": "외근(무연근)",
   "d": "풀이 중 생겼지만 원식을 만족하지 않는 값. u의 범위 위반에서 자주 생김"
  },
  {
   "en": "real solutions / all solutions",
   "ko": "실근 / 모든 해(복소수 포함)",
   "d": "지시어에 따라 복소근 포함 여부가 달라짐"
  },
  {
   "en": "difference of squares",
   "ko": "제곱의 차",
   "d": "a² − b² = (a − b)(a + b). x⁴ − 16 = (x² − 4)(x² + 4)"
  },
  {
   "en": "sum and difference of cubes",
   "ko": "세제곱의 합·차",
   "d": "a³ ± b³ = (a ± b)(a² ∓ ab + b²)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve: x⁴ − 13x² + 36 = 0",
   "steps": [
    "① u = x²: u² − 13u + 36 = 0",
    "② (u − 4)(u − 9) = 0 → u = 4, 9",
    "③ x² = 4 → x = ±2",
    "④ x² = 9 → x = ±3"
   ],
   "ans": "x = −3, −2, 2, 3",
   "py": "sols = [x for x in range(-10, 11) if x**4 - 13*x**2 + 36 == 0]\nassert sols == [-3, -2, 2, 3]\nprint(sols)"
  },
  {
   "lvl": 2,
   "q": "Find all solutions, real and complex: x⁴ − 3x² − 4 = 0",
   "steps": [
    "① u = x²: u² − 3u − 4 = 0",
    "② (u − 4)(u + 1) = 0 → u = 4, −1",
    "③ x² = 4 → x = ±2",
    "④ x² = −1 → x = ±i"
   ],
   "ans": "x = ±2, ±i",
   "py": "for x in (2, -2, 1j, -1j):\n    assert x**4 - 3*x**2 - 4 == 0\nprint('x = ±2, ±i')"
  },
  {
   "lvl": 2,
   "q": "Solve: x^(2/3) − 5x^(1/3) + 6 = 0",
   "steps": [
    "① u = x^(1/3): u² − 5u + 6 = 0",
    "② (u − 2)(u − 3) = 0 → u = 2, 3",
    "③ x^(1/3) = 2 → x = 2³ = 8",
    "④ x^(1/3) = 3 → x = 3³ = 27",
    "⑤ 검산: 4 − 10 + 6 = 0, 9 − 15 + 6 = 0 ✓"
   ],
   "ans": "x = 8, x = 27",
   "py": "for u in (2, 3):\n    assert u**2 - 5*u + 6 == 0\nxs = [u**3 for u in (2, 3)]\nassert xs == [8, 27]\nimport math\nfor x in xs:\n    assert math.isclose(x**(2/3) - 5*x**(1/3) + 6, 0, abs_tol=1e-9)\nprint('x =', xs)"
  },
  {
   "lvl": 2,
   "q": "Solve by grouping: x³ + 2x² − 9x − 18 = 0",
   "steps": [
    "① x²(x + 2) − 9(x + 2) = 0",
    "② (x + 2)(x² − 9) = 0",
    "③ (x + 2)(x − 3)(x + 3) = 0",
    "④ x = −3, −2, 3"
   ],
   "ans": "x = −3, −2, 3",
   "py": "sols = [x for x in range(-10, 11) if x**3 + 2*x**2 - 9*x - 18 == 0]\nassert sols == [-3, -2, 3]\nprint(sols)"
  },
  {
   "lvl": 3,
   "q": "Solve: 2x^(−2) − x^(−1) − 6 = 0",
   "steps": [
    "① u = x^(−1) = 1/x (x ≠ 0): 2u² − u − 6 = 0",
    "② (2u + 3)(u − 2) = 0 → u = −3/2, 2",
    "③ x = 1/u → x = −2/3, x = 1/2",
    "④ 검산: x = 1/2 → 2·4 − 2 − 6 = 0 ✓"
   ],
   "ans": "x = 1/2, x = −2/3",
   "py": "from fractions import Fraction as F\nfor x in (F(1, 2), F(-2, 3)):\n    assert 2 / x**2 - 1 / x - 6 == 0\nprint('x =', F(1, 2), F(-2, 3))"
  },
  {
   "lvl": 3,
   "q": "Solve and check for extraneous solutions: x + √x − 6 = 0",
   "steps": [
    "① u = √x, u ≥ 0: u² + u − 6 = 0",
    "② (u + 3)(u − 2) = 0 → u = −3, 2",
    "③ u = −3은 √x ≥ 0 위반 → 버림",
    "④ √x = 2 → x = 4",
    "⑤ 검산: 4 + 2 − 6 = 0 ✓, x = 9는 9 + 3 − 6 ≠ 0"
   ],
   "ans": "x = 4 (x = 9는 외근)",
   "py": "import math\nf = lambda x: x + math.sqrt(x) - 6\nassert f(4) == 0 and f(9) != 0\nprint('x = 4; f(9) =', f(9))"
  }
 ],
 "traps": [
  {
   "wrong": "x⁴ − 5x² + 4 = 0 → u = x²: (u − 1)(u − 4) = 0 → 답: x = 1, 4",
   "why": "u의 값을 x의 답으로 썼다. u = x²이므로 되돌려야 한다. x = 4를 넣으면 256 − 80 + 4 ≠ 0.",
   "fix": "x² = 1 → ±1, x² = 4 → ±2. 답 x = ±1, ±2",
   "py": "assert [x for x in range(-10, 11) if x**4 - 5*x**2 + 4 == 0] == [-2, -1, 1, 2]\nprint('x = ±1, ±2')"
  },
  {
   "wrong": "x + √x − 6 = 0 → u = √x: u = −3, 2 → x = u² = 9, 4 → 답: x = 4, 9",
   "why": "√x는 음수가 될 수 없으므로 u = −3은 버려야 한다. x = 9는 9 + 3 − 6 = 6 ≠ 0인 외근이다.",
   "fix": "x = 4만 해",
   "py": "import math\nassert 4 + math.sqrt(4) - 6 == 0 and 9 + math.sqrt(9) - 6 != 0\nprint('x = 4')"
  },
  {
   "wrong": "x^(3/2) = 8 → 양변을 2/3제곱: x = 8^(2/3) = 4 → x = ±4",
   "why": "x^(3/2) = (√x)³은 x ≥ 0에서만 정의된다. 짝수 거듭제곱과 헷갈려 ±를 붙였다. (−4)^(3/2)는 실수가 아니다.",
   "fix": "x = 4만 해",
   "py": "import math\nassert math.isclose(4 ** 1.5, 8)\nprint('x = 4')"
  },
  {
   "wrong": "x³ = 4x → 양변 ÷ x: x² = 4 → x = ±2",
   "why": "x로 나누면서 x = 0인 해를 잃었다.",
   "fix": "x³ − 4x = 0 → x(x − 2)(x + 2) = 0 → x = 0, ±2",
   "py": "assert [x for x in range(-10, 11) if x**3 == 4*x] == [-2, 0, 2]\nprint('x = -2, 0, 2')"
  }
 ],
 "essay": {
  "q": "이차형 방정식을 u-치환으로 푸는 원리와 절차를 설명하고, 되돌리기 단계에서 생기는 오류(근 누락·외근)를 예와 함께 분석하라.",
  "intro": "이차형 방정식은 지수가 2n과 n인 쌍을 가진 식으로, 반복되는 식을 u로 놓으면 이미 아는 이차방정식 풀이를 그대로 쓸 수 있다.",
  "body": [
   "x⁴ − 13x² + 36 = 0은 u = x²로, x^(2/3) − 5x^(1/3) + 6 = 0은 u = x^(1/3)로, x + √x − 6 = 0은 u = √x로 놓으면 au² + bu + c = 0이 된다.",
   "u-substitution은 이름 바꾸기일 뿐이므로 u를 구한 뒤 반드시 back-substitute해야 하며, x² = 4에서 ±를 빠뜨리거나 u 값을 그대로 답하면 근을 잃는다.",
   "u의 가능한 범위를 확인하지 않으면 extraneous solution이 생긴다. u = √x = −3은 불가능하므로 x = 9는 외근이고, x^(3/2) = 8에서 x = −4도 정의역 밖이다.",
   "고차 방정식은 GCF와 grouping으로 인수분해해 푸는데, x³ = 4x를 x로 나누면 x = 0을 잃으므로 나누지 않고 인수로 빼낸다. 마지막으로 real solutions인지 all solutions인지 지시어에 맞춰 답 개수를 확인한다."
  ],
  "concl": "u-치환의 성패는 치환 자체보다 되돌리기와 범위·원식 검산에 달려 있다.",
  "kw": [
   "quadratic in form",
   "u-substitution",
   "back-substitute",
   "extraneous",
   "rational exponent",
   "grouping",
   "real solutions",
   "±"
  ]
 },
 "rel": [
  "pe-solving-quadratics",
  "pe-radical-equations",
  "pe-rational-zeros"
 ],
 "runs": [
  "x⁴−3x²−4       후보 [2, -2, 1j, -1j] → 해 [2, -2, 1j, -1j]\nx+√x−6         후보 [4, 9] → 해 [4]\nx³+2x²−9x−18   후보 [-2, 3, -3] → 해 [-2, 3, -3]",
  "x = 8  (∛x)² = 4.0\nx = -8  (∛x)² = 4.0\n(-8)**(1/3) in Python = (1.0000000000000002+1.7320508075688772j)"
 ]
},
{
 "id": "pe-poly-graphs",
 "s": "pe",
 "area": "다항함수",
 "title": "다항함수 그래프: 끝 행동·영점·중복도",
 "kw": [
  "end behavior",
  "leading term test",
  "leading coefficient",
  "degree",
  "zero",
  "multiplicity",
  "turning point",
  "Intermediate Value Theorem"
 ],
 "cues": [
  [
   "다항함수의 끝 행동(end behavior)이 최고차항(leading term)만으로 결정되는 이유는?",
   "f(x) = aₙxⁿ + … + a₀를 aₙxⁿ으로 묶으면 aₙxⁿ(1 + (낮은 차수 항들)/(aₙxⁿ))이 되고, 절댓값 x가 커지면 괄호 안의 나머지 항이 0으로 가서 괄호가 1에 가까워진다. 그래서 x → ±∞에서 f(x)는 aₙxⁿ처럼 움직인다. 차수의 홀짝과 최고차항 계수의 부호 두 가지만 보면 된다."
  ],
  [
   "영점의 중복도(multiplicity)가 홀수일 때와 짝수일 때 그래프 모양이 다른 이유는?",
   "(x − c)^m 인수는 x가 c를 지날 때 m이 홀수면 부호가 바뀌고(음수의 홀수제곱은 음수), 짝수면 부호가 바뀌지 않는다. 그래서 홀수면 x축을 가로지르고(crosses), 짝수면 x축에 닿았다가 되돌아간다(touches and turns, bounces). m ≥ 3 홀수면 가로지르면서 그 근처가 납작해진다(flattens)."
  ],
  [
   "그래프를 보고 다항식의 식을 쓰라는 문제의 첫 수는?",
   "① x절편에서 영점과 중복도(가로지르면 홀수, 닿으면 짝수)를 읽어 a(x − c₁)^m₁(x − c₂)^m₂… 꼴을 만든다. ② y절편 같은 한 점을 대입해 a를 정한다. ③ 끝 행동과 a의 부호, 차수 합이 그래프와 맞는지 확인한다. \"least degree\"라면 중복도를 가능한 최소로 잡는다."
  ],
  [
   "n차 다항함수의 실근 개수와 꺾이는 점(turning point) 개수의 최댓값은? 정확히 그 개수인가?",
   "실근은 최대 n개, turning point는 최대 n − 1개다. \"최대\"일 뿐 정확히 그 개수는 아니다. 예: x⁴ + 1은 4차지만 실근이 없고 turning point는 1개다. 반대로 그래프의 turning point가 3개 보이면 차수는 최소 4다."
  ],
  [
   "중간값 정리(Intermediate Value Theorem)로 영점의 존재를 보이는 조건과 한계는?",
   "다항함수는 연속이므로 f(a)와 f(b)의 부호가 반대면 a와 b 사이에 f(c) = 0인 c가 적어도 하나 있다. 한계: 영점의 개수나 정확한 위치는 알려 주지 않고, 역은 성립하지 않는다. 즉 f(a)와 f(b)의 부호가 같아도 사이에 영점이 짝수 개 있을 수 있다."
  ],
  [
   "\"as x → −∞, f(x) → ∞\" 같은 영어 끝 행동 표기를 말로 하면? f(x) = −2x⁵ + …의 경우는?",
   "\"x가 음의 무한대로 갈 때 f(x)는 양의 무한대로 간다\", 그래프로는 \"왼쪽 위로 올라간다(rises to the left)\". −2x⁵은 홀수 차수·음의 계수이므로 as x → −∞, f(x) → ∞이고 as x → ∞, f(x) → −∞, 즉 rises to the left, falls to the right이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 다항함수 그래프는 세 가지 정보로 손그림이 끝난다: **끝 행동(end behavior)**, **영점과 중복도(zeros and multiplicity)**, **y절편**. 여기에 turning point 개수 상한과 몇 개의 시험점(test point)을 더한다.\n- 끝 행동은 최고차항 aₙxⁿ 하나만 보면 된다(leading term test, leading coefficient test).\n- 미국 시험 지시어: \"Describe the end behavior\", \"Find the zeros and state the multiplicity of each\", \"State whether the graph crosses or touches the x-axis at each zero\", \"Sketch the graph\", \"Use the Intermediate Value Theorem to show that…\".\n\n## 2. 원리 ①: 끝 행동 표 (leading term aₙxⁿ)\n| 차수 n | aₙ > 0 | aₙ < 0 |\n|---|---|---|\n| 짝수 | 양 끝 모두 위로: x → ±∞에서 f → ∞ | 양 끝 모두 아래로: f → −∞ |\n| 홀수 | 왼쪽 아래, 오른쪽 위: x → −∞에서 f → −∞, x → ∞에서 f → ∞ | 왼쪽 위, 오른쪽 아래 |\n\n- 기억법: 짝수 차수는 x²처럼 양팔이 같은 방향, 홀수 차수는 x³처럼 반대 방향. 계수가 음수면 x축에 대해 뒤집는다.\n- 인수분해된 식이면 최고차항은 각 인수의 최고차항을 곱해 얻는다: f(x) = −x²(x − 3)³(2x + 1)의 최고차항은 −x²·x³·2x = −2x⁶.\n\n## 3. 원리 ②: 중복도와 x축에서의 모양\n| 중복도 m | 부호 변화 | x축에서 모양 | 영어 표현 |\n|---|---|---|---|\n| 1 | 바뀜 | 직선처럼 가로지름 | crosses |\n| 2, 4, … (짝수) | 안 바뀜 | 닿고 되돌아감 | touches and turns around (bounces) |\n| 3, 5, … (홀수 ≥ 3) | 바뀜 | 납작하게 가로지름 | crosses, flattening out |\n\n- 모든 중복도의 합 = 차수 (복소근 포함). 그래서 실근의 중복도 합이 차수보다 작으면 나머지는 비실수 복소근이다.\n\n## 4. 그래프 스케치 절차\n~~~text\nf(x) = (x + 2)(x − 1)²\n① 최고차항: x·x² = x³ → 홀수 차수, 양수 → 왼쪽 아래, 오른쪽 위\n② 영점: x = −2 (m = 1, crosses), x = 1 (m = 2, touches)\n③ y절편: f(0) = (2)(1) = 2 → (0, 2)\n④ 부호 구간: (−∞, −2) 음, (−2, 1) 양, (1, ∞) 양   ← x = 1에서 부호 안 바뀜\n⑤ turning point ≤ n − 1 = 2개 → 그래프와 일치하는지 확인\n~~~\n\n## 5. 원리 ③: 중간값 정리(IVT)와 근 근사\n- 다항함수는 끊김이 없다(continuous). f(a) < 0 < f(b)이면 사이에 영점이 있다.\n- 이분법(bisection)은 IVT를 반복 적용하는 알고리즘이다. 엔지니어에게 익숙한 이진 탐색과 같은 구조로, 매 단계 구간이 절반이 된다.\n~~~python\ndef f(x): return x**3 - 2*x - 5\na, b = 2, 3\nassert f(a) < 0 < f(b)              # IVT 조건: 부호 반대\nprint('f(2) =', f(a), ' f(3) =', f(b))\nfor _ in range(40):\n    m = (a + b) / 2\n    if f(a) * f(m) <= 0: b = m\n    else: a = m\nprint('root ≈', round(a, 4), '→ nearest tenth', round(a, 1))\nassert abs(f(a)) < 1e-9 and round(a, 1) == 2.1\n~~~\n\n## 6. 파이썬으로 끝 행동·부호표 확인\n~~~python\nf = lambda x: -2*x**5 + 3*x**2 - 1\nfor x in (-100, -10, 10, 100):\n    print(f'x = {x:>5}: f(x) 부호 {\"+\" if f(x) > 0 else \"-\"}')\nassert f(-100) > 0 and f(100) < 0          # rises left, falls right\ng = lambda x: (x + 2) * (x - 1)**2\nsigns = [('+' if g(t) > 0 else '-') for t in (-3, 0, 2)]\nprint('(x+2)(x−1)² 구간 부호 (-∞,-2),(-2,1),(1,∞):', signs)\nassert signs == ['-', '+', '+']\n~~~\n\n## 7. 그래프에서 식 쓰기 (역방향)\n~~~text\n그래프 정보: x = −1에서 닿고 되돌아감, x = 4에서 가로지름, y절편 8\n① 영점·중복도: −1 → (x + 1)² (짝수, 최소 2), 4 → (x − 4) (홀수, 최소 1)\n② f(x) = a(x + 1)²(x − 4)  (least degree = 3)\n③ (0, 8) 대입: a·1·(−4) = 8 → a = −2\n④ 점검: 최고차항 −2x³ → 왼쪽 위, 오른쪽 아래가 그래프와 맞는가?\n~~~\n- \"least degree\"라는 말이 없으면 중복도를 더 크게 잡은 식도 같은 그래프 모양을 줄 수 있다. 그래서 시험 문항은 대개 \"polynomial of least degree\"라고 못 박는다.\n- Desmos 활용: 식을 입력해 영점과 y절편을 클릭으로 확인할 수 있지만, 중복도는 화면만으로 헷갈리기 쉽다(짝수 중복도 근처의 납작한 모양). 손으로 예측한 뒤 확인용으로 쓴다.\n\n## 8. 흔한 실수와 함정\n- **처음 쓰인 항을 최고차항으로 착각**: 3x² − x⁵은 5차, 최고차항 −x⁵. 항 순서가 섞인 식은 먼저 내림차순으로 정리.\n- **인수분해형에서 차수를 셈하지 않음**: x²(x − 3)³은 5차. 지수를 더한다.\n- **영점 부호**: (x + 3)의 영점은 −3. x − c = 0을 풀어 읽는다.\n- **짝수 중복도에서 가로지르게 그림**: (x − 2)²이면 x = 2에서 닿고 되돌아간다.\n- **turning point를 정확히 n − 1개라고 단정**: 상한일 뿐.\n- **IVT의 역 오용**: 양 끝 부호가 같다고 영점이 없다고 결론 내림.\n- **y절편을 c가 아닌 값으로**: 인수분해형에서는 f(0)을 직접 계산. (x + 2)(x − 1)²의 y절편은 2.\n\n## 9. 초음파·의료 맥락 (자연스러울 때만)\n- 다항함수 그래프 자체는 초음파 공식에 직접 등장하지 않는다. 다만 데이터에 곡선을 맞출 때(곡선 맞추기, 회귀) \"차수가 높을수록 끝에서 급격히 발산한다\"는 끝 행동 감각은 모델 선택의 근거가 된다(상세는 데이터 모델링: 모델 선택과 회귀 주제).\n\n> 메타인지 포인트: 다항함수 그래프를 \"그릴 줄 안다\"는 느낌은 Desmos 화면을 많이 본 데서 오기 쉽다. 계산기 없이 ① 최고차항으로 양 끝 ② 영점마다 crosses/touches ③ y절편 ④ 구간 부호를 먼저 손으로 예측하고, 그다음 Desmos로 대조해 어긋난 지점이 어느 단계인지 기록하라.",
 "sum": "다항함수의 끝 행동(end behavior)은 최고차항(leading term)의 차수 홀짝과 계수 부호만으로 정해지고(leading term test), 영점의 중복도(multiplicity)가 홀수면 x축을 가로지르고(crosses) 짝수면 닿고 되돌아간다(touches). n차 함수는 실근 최대 n개, turning point 최대 n − 1개이며, 중간값 정리(Intermediate Value Theorem)는 부호가 바뀌는 구간에 영점이 있음을 보장하지만 개수는 알려 주지 않는다.",
 "terms": [
  {
   "en": "end behavior",
   "ko": "끝 행동(양 끝 거동)",
   "d": "x → ±∞일 때 그래프의 방향. \"Describe the end behavior\""
  },
  {
   "en": "leading term / leading coefficient",
   "ko": "최고차항 / 최고차항 계수",
   "d": "차수가 가장 높은 항과 그 계수. 끝 행동을 결정"
  },
  {
   "en": "leading term test",
   "ko": "최고차항 판정법",
   "d": "최고차항만으로 끝 행동을 판정하는 방법. leading coefficient test라고도 함"
  },
  {
   "en": "degree",
   "ko": "차수",
   "d": "가장 높은 지수. 인수분해형에서는 지수의 합"
  },
  {
   "en": "zero (of a function)",
   "ko": "영점",
   "d": "f(c) = 0인 c. x-intercept의 x좌표와 같음(실수일 때)"
  },
  {
   "en": "multiplicity",
   "ko": "중복도",
   "d": "인수 (x − c)가 곱해진 횟수. 발음 mul-tuh-PLIS-uh-tee"
  },
  {
   "en": "crosses / touches (bounces)",
   "ko": "가로지름 / 닿고 되돌아감",
   "d": "홀수 중복도 / 짝수 중복도에서 x축과의 관계"
  },
  {
   "en": "turning point",
   "ko": "꺾이는 점(극점)",
   "d": "증가↔감소가 바뀌는 점. n차 함수는 최대 n − 1개"
  },
  {
   "en": "Intermediate Value Theorem (IVT)",
   "ko": "중간값 정리",
   "d": "연속함수에서 f(a), f(b) 사이의 모든 값을 구간 안에서 가짐. 영점 존재 증명에 사용"
  },
  {
   "en": "rises / falls (to the left/right)",
   "ko": "올라감 / 내려감",
   "d": "끝 행동을 말로 표현할 때 쓰는 동사"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Describe the end behavior of f(x) = −2x⁵ + 3x² − 1.",
   "steps": [
    "① 최고차항 −2x⁵: 차수 5(홀수), 계수 −2(음수)",
    "② 홀수·음수 → 왼쪽 위, 오른쪽 아래",
    "③ as x → −∞, f(x) → ∞; as x → ∞, f(x) → −∞"
   ],
   "ans": "rises to the left, falls to the right (x → −∞이면 f → ∞, x → ∞이면 f → −∞)",
   "py": "f = lambda x: -2*x**5 + 3*x**2 - 1\nassert f(-1000) > 0 and f(1000) < 0\nprint('f(-1000) > 0, f(1000) < 0')"
  },
  {
   "lvl": 1,
   "q": "Find the zeros of f(x) = x²(x − 3)³(x + 1) and state the multiplicity of each. Does the graph cross or touch the x-axis at each zero?",
   "steps": [
    "① x² → x = 0, 중복도 2 (짝수) → touches",
    "② (x − 3)³ → x = 3, 중복도 3 (홀수) → crosses (납작하게)",
    "③ (x + 1) → x = −1, 중복도 1 → crosses",
    "④ 차수 = 2 + 3 + 1 = 6"
   ],
   "ans": "0 (mult. 2, touches), 3 (mult. 3, crosses), −1 (mult. 1, crosses); degree 6",
   "py": "f = lambda x: x**2 * (x - 3)**3 * (x + 1)\nassert f(0) == f(3) == f(-1) == 0\ne = 1e-3\n# 부호 변화: 0에서는 안 바뀜, 3과 -1에서는 바뀜\nassert (f(-e) > 0) == (f(e) > 0)\nassert (f(3 - e) > 0) != (f(3 + e) > 0)\nassert (f(-1 - e) > 0) != (f(-1 + e) > 0)\nprint('touch at 0; cross at 3 and -1')"
  },
  {
   "lvl": 2,
   "q": "For f(x) = (x + 2)(x − 1)², find the y-intercept, the zeros with multiplicities, the end behavior, and the sign of f on each interval.",
   "steps": [
    "① y절편 f(0) = 2·1 = 2 → (0, 2)",
    "② x = −2 (m = 1, crosses), x = 1 (m = 2, touches)",
    "③ 최고차항 x³ → 왼쪽 아래, 오른쪽 위",
    "④ 부호: (−∞, −2) 음, (−2, 1) 양, (1, ∞) 양"
   ],
   "ans": "y절편 (0, 2); −2 (crosses), 1 (touches); falls left, rises right; f < 0 on (−∞, −2), f > 0 on (−2, 1) ∪ (1, ∞)",
   "py": "f = lambda x: (x + 2) * (x - 1)**2\nassert f(0) == 2\nassert f(-3) < 0 and f(0) > 0 and f(2) > 0\nassert f(-1000) < 0 and f(1000) > 0\nprint('y-int', f(0), 'signs', [f(-3) > 0, f(0) > 0, f(2) > 0])"
  },
  {
   "lvl": 2,
   "q": "Use the Intermediate Value Theorem to show that f(x) = x³ − 2x − 5 has a real zero between 2 and 3. Then approximate the zero to the nearest tenth.",
   "steps": [
    "① f(2) = 8 − 4 − 5 = −1 < 0",
    "② f(3) = 27 − 6 − 5 = 16 > 0",
    "③ 다항함수는 연속, 부호가 반대 → IVT로 (2, 3)에 영점 존재",
    "④ f(2.1) = 9.261 − 4.2 − 5 = 0.061 > 0, f(2.05) ≈ −0.485 < 0",
    "⑤ 영점은 (2.05, 2.1) 안 → 약 2.1"
   ],
   "ans": "f(2) = −1 < 0 < f(3) = 16이므로 영점 존재; x ≈ 2.1",
   "py": "f = lambda x: x**3 - 2*x - 5\nassert f(2) == -1 and f(3) == 16\nassert f(2.05) < 0 < f(2.1)\na, b = 2.0, 3.0\nfor _ in range(50):\n    m = (a + b) / 2\n    a, b = (a, m) if f(a) * f(m) <= 0 else (m, b)\nassert round(a, 1) == 2.1\nprint('zero ≈', round(a, 4))"
  },
  {
   "lvl": 3,
   "q": "Write a polynomial function of least degree with real coefficients that has zeros −1 (multiplicity 2) and 4 (multiplicity 1), and whose graph passes through (0, 8).",
   "steps": [
    "① f(x) = a(x + 1)²(x − 4)",
    "② (0, 8) 대입: a·1·(−4) = 8",
    "③ a = −2",
    "④ f(x) = −2(x + 1)²(x − 4)",
    "⑤ 확인: 최고차항 −2x³ → rises left, falls right"
   ],
   "ans": "f(x) = −2(x + 1)²(x − 4)  (전개: −2x³ + 4x² + 14x + 8)",
   "py": "f = lambda x: -2 * (x + 1)**2 * (x - 4)\nassert f(0) == 8 and f(-1) == 0 and f(4) == 0\nassert all(f(x) == -2*x**3 + 4*x**2 + 14*x + 8 for x in range(-10, 11))\nprint('f(0) =', f(0))"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = 3x² − x⁵ + 2: 첫 항 3x²가 짝수 차수·양수 → 양 끝 모두 위로",
   "why": "처음 쓰인 항이 아니라 차수가 가장 높은 항이 끝 행동을 정한다. 최고차항은 −x⁵(홀수, 음수).",
   "fix": "rises to the left, falls to the right",
   "py": "f = lambda x: 3*x**2 - x**5 + 2\nassert f(-100) > 0 and f(100) < 0\nprint('rises left, falls right')"
  },
  {
   "wrong": "f(x) = (x − 2)²(x + 1): x = 2에서 그래프가 x축을 가로지른다",
   "why": "중복도 2(짝수)는 x = 2 좌우에서 부호가 바뀌지 않는다. 닿고 되돌아가야 한다.",
   "fix": "x = 2에서 touches and turns around, x = −1에서 crosses",
   "py": "f = lambda x: (x - 2)**2 * (x + 1)\nassert f(1.9) > 0 and f(2.1) > 0\nprint('touches at 2')"
  },
  {
   "wrong": "f(x) = x⁴ − 5x² + 4는 4차이므로 turning point가 정확히 3개, 실근이 정확히 4개다. 따라서 g(x) = x⁴ + 1도 실근 4개",
   "why": "n차 함수의 실근 n개, turning point n − 1개는 최댓값일 뿐이다. x⁴ − 5x² + 4는 우연히 둘 다 최대지만, x⁴ + 1은 실근이 0개다.",
   "fix": "\"at most n real zeros, at most n − 1 turning points\". x⁴ + 1은 실근 없음, turning point 1개",
   "py": "g = lambda x: x**4 + 1\nassert min(g(x / 100) for x in range(-500, 501)) == 1\nprint('x^4 + 1 > 0 always -> no real zeros')"
  },
  {
   "wrong": "f(x) = (x + 3)(x − 1)의 영점은 3과 −1",
   "why": "인수 (x − c)의 영점이 c이다. x + 3 = 0을 풀면 x = −3. 부호를 그대로 읽었다.",
   "fix": "영점 −3, 1",
   "py": "f = lambda x: (x + 3) * (x - 1)\nassert f(-3) == 0 and f(1) == 0 and f(3) != 0\nprint('zeros -3, 1')"
  },
  {
   "wrong": "f(x) = x² − 0.25에서 f(−1) = 0.75, f(1) = 0.75로 부호가 같다 → IVT에 의해 (−1, 1)에는 영점이 없다",
   "why": "IVT는 \"부호가 반대면 영점이 있다\"만 보장한다. 역은 성립하지 않으므로 부호가 같아도 영점이 짝수 개 있을 수 있다.",
   "fix": "실제로 x = ±0.5가 영점. 부호가 같으면 \"IVT로는 판단할 수 없다\"",
   "py": "f = lambda x: x**2 - 0.25\nassert f(-1) > 0 and f(1) > 0 and f(0.5) == 0 and f(-0.5) == 0\nprint('zeros at ±0.5')"
  }
 ],
 "essay": {
  "q": "다항함수 그래프를 계산기 없이 스케치하는 절차를 끝 행동, 영점과 중복도, y절편, turning point 상한을 중심으로 설명하고, 각 단계가 성립하는 원리를 서술하라.",
  "intro": "다항함수 그래프는 몇 개의 구조적 정보만으로 모양이 결정되므로, 각 정보가 왜 그 모양을 만드는지 알면 계산기 없이도 정확한 스케치와 검산이 가능하다.",
  "body": [
   "end behavior는 leading term aₙxⁿ이 결정한다. 절댓값 x가 커지면 낮은 차수 항의 비중이 0으로 가기 때문이며, 차수의 홀짝과 leading coefficient의 부호로 네 가지 경우가 나뉜다.",
   "영점 c의 multiplicity m이 홀수면 (x − c)^m의 부호가 바뀌어 그래프가 x축을 crosses하고, 짝수면 부호가 유지되어 touches and turns around한다. m ≥ 3 홀수면 가로지르는 부분이 납작해진다.",
   "y절편 f(0)과 구간별 시험점으로 부호를 확인하고, n차 함수는 실근 최대 n개, turning point 최대 n − 1개라는 상한으로 그림을 점검한다.",
   "Intermediate Value Theorem은 연속성 덕분에 부호가 바뀌는 구간에 영점이 있음을 보장하며, 이분법으로 근을 근사할 수 있지만 부호가 같다고 영점이 없다는 결론은 내릴 수 없다."
  ],
  "concl": "끝 행동 → 영점·중복도 → y절편·부호 → 상한 점검의 순서로 그리고 Desmos로 대조하면, 그래프를 보는 눈과 식을 읽는 눈이 함께 길러진다.",
  "kw": [
   "end behavior",
   "leading term",
   "multiplicity",
   "crosses",
   "touches",
   "turning point",
   "Intermediate Value Theorem",
   "degree"
  ]
 },
 "rel": [
  "pe-division",
  "pe-rational-zeros",
  "pe-poly-rational-inequalities"
 ],
 "runs": [
  "f(2) = -1  f(3) = 16\nroot ≈ 2.0946 → nearest tenth 2.1",
  "x =  -100: f(x) 부호 +\nx =   -10: f(x) 부호 +\nx =    10: f(x) 부호 -\nx =   100: f(x) 부호 -\n(x+2)(x−1)² 구간 부호 (-∞,-2),(-2,1),(1,∞): ['-', '+', '+']"
 ]
}
);
