/* 대수 코넬 노트 데이터 (el1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-exponential-functions",
 "s": "el",
 "area": "지수·로그",
 "title": "지수함수와 그래프",
 "kw": [
  "exponential function",
  "base",
  "horizontal asymptote",
  "growth factor",
  "decay factor",
  "one-to-one",
  "y-intercept",
  "transformation"
 ],
 "cues": [
  [
   "표로 주어진 데이터가 선형(linear)인지 지수(exponential)인지 판단할 때 첫 수는?",
   "x가 같은 간격으로 늘 때 y의 차이(difference)가 일정하면 linear, y의 비(ratio)가 일정하면 exponential이다. 그래서 연속한 y값끼리 빼 보고, 일정하지 않으면 나눠 본다. 비가 일정하면 그 비가 growth/decay factor b다."
  ],
  [
   "지수함수 f(x) = bˣ 에서 왜 b > 0, b ≠ 1 이라는 조건이 붙나?",
   "b < 0이면 (−2)^(1/2)처럼 실수가 아닌 값이 생겨 정의역 전체에서 함수가 되지 않는다. b = 0이면 음수 지수에서 0으로 나누게 되고, b = 1이면 1ˣ = 1인 상수함수라 지수적 변화가 없다. 그래서 b > 0, b ≠ 1이어야 정의역이 모든 실수이고 일대일(one-to-one)인 함수가 된다."
  ],
  [
   "bˣ의 수평점근선(horizontal asymptote)이 y = 0인 이유와, y = a·b^(x−h) + k에서 점근선이 어떻게 바뀌는지 설명하라.",
   "bˣ는 항상 양수이고 한쪽 방향으로 갈수록 0에 한없이 가까워지지만 0이 되지는 않으므로 y = 0이 점근선이다. 좌우 이동 h와 늘림 a는 점근선 y = 0을 그대로 두고, 상하 이동 k만 점근선을 y = k로 옮긴다. 그래서 치역(range)은 a > 0이면 (k, ∞), a < 0이면 (−∞, k)이다."
  ],
  [
   "y = 3·(1/2)^(x−1) + 2 의 그래프를 스케치할 때 어떤 순서로 정보를 뽑나?",
   "① 점근선 y = k = 2를 먼저 긋는다. ② 지수가 0이 되는 x = h = 1에서 기준점 (1, 3 + 2) = (1, 5)를 찍는다. ③ 밑 1/2 < 1이고 a > 0이므로 감소(decay)하며, 오른쪽으로 갈수록 점근선 y = 2에 붙는다. ④ y절편은 x = 0을 넣어 3·2 + 2 = 8."
  ],
  [
   "f(x) = 2ˣ 와 g(x) = 2^(−x) = (1/2)ˣ 의 그래프는 어떤 관계인가?",
   "g(x) = f(−x)이므로 y축 대칭(reflection about the y-axis)이다. 둘 다 (0, 1)을 지나고 점근선 y = 0을 공유하며, 하나는 증가 하나는 감소한다."
  ],
  [
   "영어 문제의 \"growth factor 1.05\"와 \"growth rate 5%\"는 어떻게 다른가?",
   "growth rate r은 한 단위 시간당 늘어나는 비율(5% = 0.05)이고, growth factor b는 곱해지는 배수로 b = 1 + r = 1.05다. 감소이면 decay rate 20%에 decay factor b = 1 − 0.20 = 0.8이다. 문제에서 rate를 그대로 밑에 넣는 실수(0.05ˣ)를 막는 구분이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **지수함수(exponential function)**: f(x) = a·bˣ (b > 0, b ≠ 1, a ≠ 0). 변수가 **지수(exponent)** 자리에 있다. x²처럼 변수가 밑(base)에 있는 거듭제곱 함수(power function)와 구분하는 것이 첫 관문이다.\n- 핵심 성질 네 가지: 정의역(domain) (−∞, ∞), 기본형의 치역(range) (0, ∞), 수평점근선 y = 0, 점 (0, 1)을 지남(a = 1일 때).\n- b > 1이면 증가(growth), 0 < b < 1이면 감소(decay). 같은 간격마다 **같은 배수**가 곱해지는 변화를 모형화한다.\n- 미국 강의에서 \"asymptote\"는 **AS-im-tote**처럼 발음한다. \"approaches zero but never reaches it\"가 점근선 설명의 단골 문장이다.\n\n## 2. 정의와 조건: 왜 b > 0, b ≠ 1인가\n| 밑 b | 문제 | 결과 |\n|---|---|---|\n| b < 0 | (−4)^(1/2)이 실수가 아님 | 정의역 전체에서 정의 불가 |\n| b = 0 | 0^(−1) = 1/0 | 음수 지수에서 정의 불가 |\n| b = 1 | 1ˣ = 1 | 상수함수, 지수 변화 없음 |\n| 0 < b < 1 | 없음 | 감소, decay factor |\n| b > 1 | 없음 | 증가, growth factor |\n\n- 지수 법칙(상세는 '지수 법칙·근호·유리지수·과학적 표기법' 주제)이 정의의 바탕이다. b^(m+n) = bᵐ·bⁿ 이므로 x가 1 늘면 값이 b배가 된다. 이것이 \"일정한 비(constant ratio)\"의 정체다.\n- b^(−x) = (1/b)ˣ: 음수 지수는 밑을 뒤집는다. 그래서 2^(−x)와 (0.5)ˣ는 같은 함수다.\n\n## 3. 그래프의 뼈대: 점근선 → 기준점 → 증감\n일반형 y = a·b^(x−h) + k에서 변환(상세는 '그래프 변환: 이동·대칭·늘림' 주제)은 다음처럼 읽는다.\n\n| 매개변수 | 그래프에 주는 영향 | 점근선 | 치역 |\n|---|---|---|---|\n| h | 오른쪽으로 h 이동 (x+3이면 왼쪽 3) | 그대로 | 그대로 |\n| k | 위로 k 이동 | y = k | (k, ∞) 또는 (−∞, k) |\n| a > 0 | 세로 늘림·줄임 | 그대로 | 위쪽 (k, ∞) |\n| a < 0 | x축 대칭 후 늘림 | 그대로 | 아래쪽 (−∞, k) |\n| b를 1/b로 | y축 대칭 | 그대로 | 그대로 |\n\n~~~text\n스케치 절차: y = −2·3^(x+1) + 4\n① 점근선: y = 4 (점선)\n② 기준점: 지수가 0인 x = −1 → y = −2·1 + 4 = 2 → (−1, 2)\n③ 한 점 더: x = 0 → y = −2·3 + 4 = −2 → y절편 (0, −2)\n④ 방향: b = 3 > 1 이지만 a < 0 → 오른쪽으로 갈수록 아래로 급감\n⑤ 왼쪽 끝: x → −∞ 이면 y → 4⁻ (아래에서 점근선에 접근)\n⑥ 정의역 (−∞, ∞), 치역 (−∞, 4)\n~~~\n\n## 4. 선형 vs 지수: 표에서 판별하기\n선형은 **더하기**(일정한 차), 지수는 **곱하기**(일정한 비)다. 미국 시험에서 \"Determine whether the table represents a linear or exponential function\"으로 자주 나온다.\n\n~~~python\nfrom fractions import Fraction as F\n\ndef classify(xs, ys):\n    dx = {xs[i+1] - xs[i] for i in range(len(xs) - 1)}\n    assert len(dx) == 1, 'x 간격이 일정해야 판별 가능'\n    diffs = {ys[i+1] - ys[i] for i in range(len(ys) - 1)}\n    ratios = {F(ys[i+1], ys[i]) for i in range(len(ys) - 1)}\n    if len(diffs) == 1:\n        return f'linear (차 {diffs.pop()})'\n    if len(ratios) == 1:\n        return f'exponential (비 {ratios.pop()})'\n    return 'neither'\n\nxs = [0, 1, 2, 3, 4]\nprint(classify(xs, [5, 8, 11, 14, 17]))\nprint(classify(xs, [48, 24, 12, 6, 3]))\nprint(classify(xs, [1, 2, 5, 10, 17]))\nassert classify(xs, [48, 24, 12, 6, 3]) == 'exponential (비 1/2)'\n~~~\n\n- 차와 비가 둘 다 일정하지 않으면 이차·로그 등 다른 모델을 의심한다(상세는 '데이터 모델링: 모델 선택과 회귀' 주제).\n- 장기적으로는 b > 1인 지수함수가 어떤 다항식보다도 빨리 커진다. 처음엔 x²가 2ˣ보다 클 수 있지만 결국 역전된다.\n\n~~~python\nrows = [(x, x**2, 2**x) for x in range(0, 8)]\nprint(' x  x²   2^x')\nfor x, p, e in rows:\n    print(f'{x:2d} {p:3d} {e:4d}')\ncross = [x for x, p, e in rows if p > e]\nprint('x² > 2^x 인 정수 x:', cross)\nassert cross == [3] and all(2**x > x**2 for x in range(5, 60))\n~~~\n\n## 5. 일대일성: 지수방정식의 출발점\n- bˣ는 계속 증가하거나 계속 감소하므로 수평선 판정(horizontal line test)을 통과하는 **one-to-one** 함수다. 그래서 b^u = b^v 이면 u = v다.\n- 이 성질 덕분에 4^(x−1) = 8^(x+2) 같은 식은 밑을 2로 맞춰 2^(2x−2) = 2^(3x+6) → 2x − 2 = 3x + 6 → x = −8로 푼다. 밑을 맞출 수 없을 때는 로그가 필요하다(상세는 '지수·로그 방정식' 주제).\n- 일대일이므로 역함수가 존재하고, 그 역함수가 바로 로그함수다(상세는 '로그의 정의와 로그함수 그래프' 주제).\n\n## 6. 흔한 실수와 함정\n- **계수를 밑에 곱하기**: 2·3ˣ ≠ 6ˣ. 연산 순서상 지수가 먼저다. x = 2에서 18 vs 36.\n- **−2ˣ와 (−2)ˣ 혼동**: −2ˣ = −(2ˣ)는 x축 대칭이고 지수함수의 변환이다. (−2)ˣ는 지수함수가 아니다.\n- **좌우 이동 방향**: 2^(x+3)은 왼쪽으로 3. \"x자리에 x+3\"이면 같은 y를 3만큼 먼저 얻는다.\n- **치역에 점근선 포함**: y = 2ˣ − 5의 치역은 (−5, ∞)이지 [−5, ∞)가 아니다. 점근선 값은 도달하지 않으므로 괄호 \"(\".\n- **rate를 밑에 넣기**: 5% 증가를 0.05ˣ로 쓰면 오히려 급감 함수가 된다. b = 1 + r.\n- **x² vs 2ˣ 구분 실패**: \"exponential\"은 변수가 지수에 있을 때만이다.\n\n## 7. 초음파·의료 맥락\n- 초음파 빔의 세기는 조직을 지날수록 **같은 거리마다 같은 비율로** 줄어든다. 그래서 깊이에 대한 지수 감쇠 모델로 읽는다. 가상의 예로 1 cm마다 0.8배가 되면 I(x) = I₀·0.8ˣ이고 5 cm에서 I₀의 약 32.8%가 남는다. 실제 감쇠계수(dB 단위)와의 연결은 '초음파 감쇠: 지수·로그로 읽기' 주제에서 다룬다.\n- 의학 기사·교재에서 \"exponential growth\"를 단순히 \"빠르게\"라는 뜻으로 쓰기도 하지만, 수학적으로는 **일정 시간마다 일정 배수**라는 엄밀한 뜻임을 구별하자.\n\n> 메타인지 포인트: \"지수함수 그래프를 안다\"는 느낌은 대개 y = 2ˣ 하나를 떠올리는 수준이다. 아무 식(예: y = −0.5·4^(x−2) − 1)을 주고 30초 안에 점근선·기준점·증감·치역을 말할 수 있는지, 표를 보고 차와 비를 계산해 선형·지수를 가를 수 있는지로 스스로 점검하라.",
 "sum": "지수함수 f(x) = a·bˣ (b > 0, b ≠ 1)는 같은 간격마다 같은 배수가 곱해지는 변화를 나타내며, 정의역은 모든 실수, 기본형의 치역은 (0, ∞), 수평점근선(horizontal asymptote)은 y = 0이다. 변환형 a·b^(x−h) + k는 점근선 y = k → 기준점 (h, a + k) → 증감(b와 a의 부호) 순으로 읽고, 표에서는 일정한 차(linear)와 일정한 비(exponential)로 모델을 가른다.",
 "terms": [
  {
   "en": "exponential function",
   "ko": "지수함수",
   "d": "변수가 지수 자리에 있는 함수 f(x) = a·bˣ. \"Graph the exponential function\"처럼 출제"
  },
  {
   "en": "base",
   "ko": "밑",
   "d": "bˣ에서 b. b > 0, b ≠ 1. \"the base of the exponential\""
  },
  {
   "en": "exponent",
   "ko": "지수",
   "d": "bˣ에서 x. 영어로 \"raised to the x power\"라고 읽음"
  },
  {
   "en": "horizontal asymptote",
   "ko": "수평점근선",
   "d": "그래프가 한없이 가까워지는 수평선. 발음 AS-im-tote. \"approaches the asymptote but never touches it\""
  },
  {
   "en": "growth factor",
   "ko": "성장 배수",
   "d": "한 단위 시간마다 곱해지는 b(>1). growth rate r과 b = 1 + r 관계"
  },
  {
   "en": "decay factor",
   "ko": "감소 배수",
   "d": "0 < b < 1인 배수. decay rate r이면 b = 1 − r"
  },
  {
   "en": "one-to-one",
   "ko": "일대일",
   "d": "서로 다른 입력이 서로 다른 출력을 갖는 성질. 지수방정식 풀이와 역함수 존재의 근거"
  },
  {
   "en": "y-intercept",
   "ko": "y절편",
   "d": "x = 0일 때의 값 a·b⁰ + k = a + k (h = 0일 때). \"initial value\"라고도 함"
  },
  {
   "en": "end behavior",
   "ko": "끝 행동",
   "d": "x → ±∞일 때 y가 어디로 가는지. \"As x → −∞, f(x) → 0\"처럼 서술"
  },
  {
   "en": "reflection",
   "ko": "대칭(반사)",
   "d": "y = −f(x)는 x축 대칭, y = f(−x)는 y축 대칭"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Evaluate f(x) = 5·2ˣ at x = −2, x = 0, and x = 3.",
   "steps": [
    "① f(−2) = 5·2^(−2) = 5·(1/4) = 5/4",
    "② f(0) = 5·2⁰ = 5·1 = 5",
    "③ f(3) = 5·2³ = 5·8 = 40",
    "④ 주의: 5·2ˣ ≠ 10ˣ — 지수를 먼저 계산"
   ],
   "ans": "f(−2) = 5/4, f(0) = 5, f(3) = 40",
   "py": "from fractions import Fraction as F\nf = lambda x: 5 * F(2) ** x\nassert (f(-2), f(0), f(3)) == (F(5, 4), 5, 40)\nprint(f(-2), f(0), f(3))"
  },
  {
   "lvl": 2,
   "q": "For f(x) = −2·3^(x+1) + 4, find the y-intercept and the horizontal asymptote. State the domain and range in interval notation.",
   "steps": [
    "① y절편: f(0) = −2·3¹ + 4 = −2",
    "② 점근선: 상하 이동 k = 4 → y = 4",
    "③ 정의역: 지수는 모든 실수 허용 → (−∞, ∞)",
    "④ a = −2 < 0 → 그래프는 점근선 아래쪽 → 치역 (−∞, 4)"
   ],
   "ans": "y-intercept (0, −2); asymptote y = 4; domain (−∞, ∞); range (−∞, 4)",
   "py": "import math\nf = lambda x: -2 * 3 ** (x + 1) + 4\nassert f(0) == -2\nvals = [f(x / 10) for x in range(-300, 50)]\nassert all(v < 4 for v in vals)\nassert math.isclose(f(-40), 4, abs_tol=1e-12)\nprint('y-int', f(0), '| max sample', max(vals))"
  },
  {
   "lvl": 2,
   "q": "Find an exponential function f(x) = a·bˣ whose graph passes through (0, 3) and (2, 12).",
   "steps": [
    "① (0, 3): a·b⁰ = a = 3",
    "② (2, 12): 3·b² = 12 → b² = 4",
    "③ 밑은 양수 → b = 2 (b = −2는 불가)",
    "④ f(x) = 3·2ˣ, 검산 f(2) = 12 ✓"
   ],
   "ans": "f(x) = 3·2ˣ",
   "py": "a = 3\nb = (12 / a) ** 0.5\nassert b == 2\nf = lambda x: a * b ** x\nassert f(0) == 3 and f(2) == 12\nprint(f'f(x) = {a}·{b:g}^x')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) An ultrasound beam loses 20% of its intensity for every 1 cm of tissue it travels, so I(x) = 100·0.8ˣ (arbitrary units), where x is depth in cm. (a) Find I(5), rounded to the nearest tenth. (b) At what whole-number depth does the intensity first fall below 25?",
   "steps": [
    "① decay rate 20% → decay factor b = 1 − 0.20 = 0.8",
    "② (a) I(5) = 100·0.8⁵ = 100·0.32768 = 32.768 ≈ 32.8",
    "③ (b) 표 만들기: I(6) = 26.2144, I(7) = 20.97…",
    "④ 25 미만이 처음 되는 정수 깊이는 x = 7 cm",
    "⑤ 해석: 5 cm에서 처음 세기의 약 1/3만 남음(가상 수치)"
   ],
   "ans": "(a) I(5) ≈ 32.8 (b) x = 7 cm",
   "py": "I = lambda x: 100 * 0.8 ** x\nassert round(I(5), 1) == 32.8\nfirst = next(x for x in range(0, 50) if I(x) < 25)\nassert first == 7\nprint(round(I(5), 1), first)"
  },
  {
   "lvl": 3,
   "q": "Solve 4^(x−1) = 8^(x+2) by writing both sides with the same base.",
   "steps": [
    "① 4 = 2², 8 = 2³",
    "② 2^(2(x−1)) = 2^(3(x+2)) → 2^(2x−2) = 2^(3x+6)",
    "③ 일대일성: 2x − 2 = 3x + 6",
    "④ x = −8",
    "⑤ 검산: 4^(−9) = 2^(−18), 8^(−6) = 2^(−18) ✓"
   ],
   "ans": "x = −8",
   "py": "from fractions import Fraction as F\nx = -8\nassert F(4) ** (x - 1) == F(8) ** (x + 2)\nprint('x =', x, '| both sides =', F(4) ** (x - 1))"
  }
 ],
 "traps": [
  {
   "wrong": "2·3ˣ = 6ˣ 이므로 2·3ˣ = 36 → 6ˣ = 36 → x = 2",
   "why": "연산 순서상 지수(3ˣ)를 먼저 계산하고 그다음 2를 곱한다. 계수와 밑을 곱해 새 밑을 만들 수 없다. x = 2를 넣으면 2·9 = 18 ≠ 36",
   "fix": "양변을 2로 나눠 3ˣ = 18. 정수 해가 없으므로 로그로 x = ln 18 / ln 3 ≈ 2.631",
   "py": "import math\nx = math.log(18) / math.log(3)\nassert math.isclose(2 * 3 ** x, 36)\nassert 2 * 3 ** 2 != 36\nprint(round(x, 3))"
  },
  {
   "wrong": "f(x) = (−2)ˣ 는 밑이 −2인 지수함수이고, −2ˣ 와 같은 그래프다.",
   "why": "(−2)^(1/2)은 실수가 아니므로 (−2)ˣ는 실수 전체에서 정의되는 지수함수가 아니다. 또 −2ˣ = −(2ˣ)로 지수가 먼저 계산되어 2ˣ를 x축 대칭한 것이다",
   "fix": "−2ˣ는 정의역 (−∞, ∞), 치역 (−∞, 0), 점근선 y = 0인 정상적인 변환 그래프. 밑은 항상 양수만 허용"
  },
  {
   "wrong": "y = 2^(x+3) 의 그래프는 y = 2ˣ 를 오른쪽으로 3만큼 이동한 것이다.",
   "why": "x 자리에 x + 3이 들어가면 같은 출력을 x가 3 작을 때 얻는다. 그래서 왼쪽 이동이다",
   "fix": "y = 2^(x+3)은 왼쪽으로 3 이동. 기준점 (0, 1)이 (−3, 1)로 감. 검산: x = −3이면 2⁰ = 1",
   "py": "f = lambda x: 2 ** x\ng = lambda x: 2 ** (x + 3)\nassert all(g(x - 3) == f(x) for x in range(-5, 6))\nprint('g(-3) =', g(-3))"
  },
  {
   "wrong": "y = 2ˣ − 5 의 치역은 [−5, ∞) 이다.",
   "why": "2ˣ > 0이므로 2ˣ − 5 > −5. 점근선 y = −5에는 한없이 가까워질 뿐 도달하지 않는다",
   "fix": "치역은 (−5, ∞). 점근선 값은 대괄호가 아니라 소괄호"
  }
 ],
 "essay": {
  "q": "지수함수 f(x) = a·b^(x−h) + k의 그래프를 식만 보고 스케치하는 절차를 설명하고, 표로 주어진 데이터에서 선형 모델과 지수 모델을 구별하는 기준을 예와 함께 제시하라.",
  "intro": "지수함수는 같은 간격마다 같은 배수(growth/decay factor)가 곱해지는 함수로, 그래프는 수평점근선과 기준점, 증감 방향 세 가지만 잡으면 정확히 그릴 수 있다.",
  "body": [
   "먼저 상하 이동 k로 수평점근선(horizontal asymptote) y = k를 긋는다. 좌우 이동 h와 늘림 a는 점근선을 바꾸지 않는다.",
   "지수가 0이 되는 x = h에서 기준점 (h, a + k)를 찍고, x = 0을 넣어 y절편(y-intercept)을 구한다.",
   "밑이 b > 1이면 증가, 0 < b < 1이면 감소이며 a < 0이면 x축 대칭이 더해진다. 치역(range)은 a > 0이면 (k, ∞), a < 0이면 (−∞, k)로 점근선 값을 포함하지 않는다.",
   "표에서는 x 간격이 일정할 때 연속한 y값의 차가 일정하면 linear, 비가 일정하면 exponential이다. 예를 들어 48, 24, 12, 6은 비가 1/2로 일정해 decay factor 0.5인 지수 모델이다.",
   "이 판별은 bˣ가 one-to-one이고 b^(x+1) = b·bˣ라는 지수 법칙에서 나오므로, 같은 원리로 지수방정식과 로그로 이어진다."
  ],
  "concl": "결국 지수함수는 \"점근선 → 기준점 → 방향\" 순서와 \"차 vs 비\" 판별이라는 두 개의 습관으로 그래프와 모델 선택을 모두 점검할 수 있다.",
  "kw": [
   "horizontal asymptote",
   "growth factor",
   "decay",
   "y-intercept",
   "range",
   "one-to-one",
   "비",
   "linear"
  ]
 },
 "rel": [
  "el-log-definition",
  "el-growth-decay",
  "fn-transformations"
 ],
 "runs": [
  "linear (차 3)\nexponential (비 1/2)\nneither",
  "x  x²   2^x\n 0   0    1\n 1   1    2\n 2   4    4\n 3   9    8\n 4  16   16\n 5  25   32\n 6  36   64\n 7  49  128\nx² > 2^x 인 정수 x: [3]"
 ]
},
{
 "id": "el-e-compound",
 "s": "el",
 "area": "지수·로그",
 "title": "자연상수 e와 복리·연속 성장",
 "kw": [
  "compound interest",
  "compounding period",
  "continuous compounding",
  "natural base e",
  "effective annual yield",
  "principal",
  "APR",
  "present value"
 ],
 "cues": [
  [
   "e가 (1 + 1/n)ⁿ 의 극한으로 정의되는 이유를 복리 이야기로 설명하라.",
   "연이율 100%를 1년에 n번 쪼개 복리로 붙이면 1달러는 (1 + 1/n)ⁿ달러가 된다. n을 키울수록 금액은 늘지만 무한히 커지지 않고 2.71828…에 수렴하며, 이 한계값이 자연상수 e다. 즉 e는 \"100% 연속 성장 1단위 동안의 성장 배수\"다."
  ],
  [
   "문제에서 \"compounded monthly\"와 \"compounded continuously\"를 보면 각각 어떤 공식을 고르나?",
   "복리 주기가 정해져 있으면 A = P(1 + r/n)^(nt)에서 monthly는 n = 12, quarterly는 n = 4, semiannually는 n = 2, daily는 보통 n = 365다. continuously이면 A = Pe^(rt)를 쓴다. 지시어 한 단어가 공식을 바꾸므로 먼저 밑줄 긋는다."
  ],
  [
   "연속복리 공식 A = Pe^(rt)는 A = P(1 + r/n)^(nt)와 어떤 관계인가?",
   "n → ∞로 복리 주기를 무한히 잘게 하면 (1 + r/n)^n이 e^r에 수렴하므로 (1 + r/n)^(nt) → e^(rt)가 된다. 즉 연속복리는 주기 복리의 극한이며, 같은 r에서 가능한 최대 금액이다."
  ],
  [
   "명목이율과 복리 주기가 서로 다른 두 상품을 비교할 때 첫 수는?",
   "두 상품을 effective annual yield(APY, 실효 연이율)로 바꿔 같은 잣대로 비교한다. 주기 복리는 (1 + r/n)ⁿ − 1, 연속복리는 e^r − 1이다. 명목이율(APR)이 높아도 복리 주기가 길면 실효 이율이 더 낮을 수 있다."
  ],
  [
   "$1,000을 연 6%, 분기 복리(quarterly)로 5년 두면 얼마인가? (센트 단위 반올림)",
   "A = 1000(1 + 0.06/4)^(4·5) = 1000·1.015²⁰ ≈ $1,346.86이다. r은 소수 0.06으로, 지수는 nt = 20으로 넣고 반올림은 마지막에 한 번만 한다."
  ],
  [
   "principal, APR, APY, present value는 각각 무엇을 뜻하나?",
   "principal은 원금 P, APR(annual percentage rate)은 복리를 반영하지 않은 명목 연이율 r, APY(annual percentage yield)는 복리를 반영한 실효 연이율, present value는 미래 금액 A를 만들기 위해 지금 넣어야 하는 금액 P = A/(1 + r/n)^(nt)다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **복리(compound interest)**: 이자에도 이자가 붙는다. 공식 A = P(1 + r/n)^(nt). P 원금(principal), r 연이율(소수), n 연간 복리 횟수(compounding periods per year), t 년수.\n- **연속복리(continuous compounding)**: A = Pe^(rt). n → ∞의 극한이다.\n- **자연상수 e ≈ 2.718281828**: (1 + 1/n)ⁿ의 극한. 미적분에서 \"변화율이 자기 자신과 같은 함수\" eˣ의 밑이 되므로 자연과학 모델에 기본으로 등장한다.\n- 단리(simple interest) I = Prt와 대비된다. 단리는 선형, 복리는 지수다.\n\n## 2. e는 어디서 오는가\n연 100% 이율로 1달러를 1년 맡기되 이자를 n번 나눠 붙이면 (1 + 1/n)ⁿ이 된다. 자주 붙일수록 늘지만 상한이 있다.\n\n~~~python\nimport math\nprint('       n    (1+1/n)^n')\nfor n in [1, 2, 4, 12, 365, 10**4, 10**6]:\n    v = (1 + 1 / n) ** n\n    print(f'{n:8d}   {v:.6f}')\nprint('math.e    ', round(math.e, 6))\nassert math.isclose((1 + 1 / 10**6) ** 10**6, math.e, rel_tol=1e-6)\n~~~\n\n- 매일 붙여도(n = 365) 2.7146…이고, 아무리 늘려도 2.71828…를 넘지 못한다. 이 수렴이 \"연속\" 성장의 극한이다.\n- 일반 이율 r에서도 (1 + r/n)ⁿ → e^r이다. 그래서 1년 연속복리의 성장 배수는 e^r, t년이면 e^(rt).\n\n## 3. 공식 고르기: 지시어 읽기\n| 영어 지시어 | n | 공식 |\n|---|---|---|\n| compounded annually | 1 | P(1 + r)^t |\n| compounded semiannually | 2 | P(1 + r/2)^(2t) |\n| compounded quarterly | 4 | P(1 + r/4)^(4t) |\n| compounded monthly | 12 | P(1 + r/12)^(12t) |\n| compounded daily | 365 | P(1 + r/365)^(365t) |\n| compounded continuously | ∞ | Pe^(rt) |\n| simple interest | 없음 | P(1 + rt) |\n\n~~~text\n풀이 절차 (Find the amount / Find the balance)\n① 숫자 뽑기: P, r(%를 소수로), t(년 단위로), n\n② 지시어로 공식 고르기 (위 표)\n③ 계산기에 한 번에 입력: 2000*(1+0.03/12)^(12*4)\n④ 마지막에만 반올림 (money → nearest cent)\n⑤ 감각 점검: 단리 P(1+rt)보다 약간 커야 정상\n~~~\n\n## 4. 비교의 잣대: 실효 연이율(APY)\n같은 명목이율 5%라도 복리 주기에 따라 실제로 1년에 늘어나는 비율이 다르다.\n\n~~~python\nimport math\nP, r, t = 1000, 0.05, 10\nprint('주기          10년 후 금액   APY')\nfor name, n in [('annually', 1), ('quarterly', 4), ('monthly', 12), ('daily', 365)]:\n    A = P * (1 + r / n) ** (n * t)\n    apy = (1 + r / n) ** n - 1\n    print(f'{name:12s} {A:10.2f}   {apy:.4%}')\nA_c, apy_c = P * math.exp(r * t), math.exp(r) - 1\nprint(f'{\"continuous\":12s} {A_c:10.2f}   {apy_c:.4%}')\nassert round(A_c, 2) == 1648.72\n~~~\n\n- 차이는 주기를 늘릴수록 **줄어든다**(수확 체감). 월복리와 연속복리의 차이는 10년에 몇 센트 수준이다.\n- 5.1% 연복리와 5% 연속복리를 비교하면 APY가 5.1% vs 약 5.127%로 연속복리가 근소하게 유리하다. 명목이율만 보면 반대로 판단한다.\n\n## 5. 거꾸로 풀기: 현재가치(present value)\n- \"How much should be invested now to have 10,000 dollars in 8 years?\" 같은 문장은 P를 구하는 문제다. P = A/(1 + r/n)^(nt) 또는 연속이면 P = Ae^(−rt).\n- 미래 금액 쪽으로 가는 계산은 \"곱하기\", 현재가치 쪽으로 오는 계산은 \"나누기\"다. 지수 성장의 시간을 거꾸로 돌리는 것이므로 연속이면 e^(−rt)처럼 지수의 부호만 바뀐다.\n\n| 구하는 것 | 주어진 것 | 식 | 필요한 도구 |\n|---|---|---|---|\n| A (미래 금액) | P, r, n, t | P(1 + r/n)^(nt) | 계산 |\n| P (현재가치) | A, r, n, t | A/(1 + r/n)^(nt) | 나눗셈 |\n| t (기간) | A, P, r, n | 지수에 미지수 | 로그 |\n| r (이율) | A, P, n, t | 밑에 미지수 | 거듭제곱근 |\n\n- r을 구하는 경우는 밑에 미지수가 있으므로 로그가 아니라 거듭제곱근이다. 예: P(1 + r)⁵ = A → 1 + r = (A/P)^(1/5). 무엇이 미지수인지(밑인가 지수인가)를 먼저 보는 판단이 도구를 정한다.\n- 시간 t나 이율 r을 구하는 문제는 지수에 미지수가 있어 로그가 필요하다(상세는 '지수·로그 방정식' 주제). 배가 시간 t = ln 2 / r은 '지수 성장·감쇠 모델과 반감기' 주제에서 다룬다.\n\n## 6. 흔한 실수와 함정\n- **퍼센트를 그대로 넣기**: r = 6이 아니라 0.06. 결과가 터무니없이 크면 이것부터 의심.\n- **지수에 n을 빼먹기**: (1 + r/n)^t가 아니라 (1 + r/n)^(nt). 월복리 4년이면 지수는 48.\n- **단위 불일치**: r이 연이율이면 t도 년. 24개월은 t = 2. 연속복리 e^(0.068·24)는 큰 오류.\n- **중간 반올림**: 1.0025⁴⁸ ≈ 1.13으로 잘라 곱하면 수 달러 오차. 계산기에 식 전체를 한 번에.\n- **연속복리에 n 넣기**: Pe^(rt/n) 같은 식은 없다. 연속이면 n이 사라진다.\n- **APR와 APY 혼동**: 광고의 \"APY\"는 이미 복리가 반영된 실효값이다.\n\n## 7. 초음파 과정 맥락\n- 가상의 예: ACC 과정 학비를 위해 3,000달러를 연 6.8% 월복리로 빌리고 2년간 상환을 미루면 약 3,435.73달러, 같은 이율 연속복리면 약 3,437.05달러가 된다. 지수 모델은 \"가만히 있어도 커지는 빚\"을 숫자로 보여 준다(실제 대출 조건은 기관마다 다름).\n- 영어 안내문에서 \"interest accrues\"(이자가 쌓인다), \"capitalized interest\"(미납 이자가 원금에 합쳐짐)라는 표현을 보면 복리 구조가 숨어 있다는 신호다. 원금이 커지면 다음 이자도 커지는 것이 지수 성장의 정의 그대로다.\n- e는 금융 밖에서도 등장한다. 초음파 세기의 감쇠는 I = I₀e^(−μx) 꼴로 쓸 수 있고, 데시벨 표현과의 관계는 '초음파 감쇠: 지수·로그로 읽기' 주제에서 다룬다.\n\n> 메타인지 포인트: 공식 A = P(1 + r/n)^(nt)를 외웠다는 것과 지시어를 보고 n·t·r을 단위까지 맞춰 넣을 수 있다는 것은 다르다. 문제를 읽고 \"P, r(소수), n, t(년)\"를 계산 전에 먼저 적어 보는 습관이 있는지, 그리고 결과가 단리보다 약간 큰지 감각 점검을 하는지 스스로 확인하라.",
 "sum": "복리 A = P(1 + r/n)^(nt)는 복리 주기 n을 무한히 늘리면 연속복리 A = Pe^(rt)로 수렴하며, 이때 나오는 극한 (1 + 1/n)ⁿ → 2.71828…이 자연상수 e다. 서로 다른 상품은 effective annual yield(APY)로 비교하고, r은 소수·t는 년 단위로 맞추며 반올림은 마지막에 한 번만 한다.",
 "terms": [
  {
   "en": "compound interest",
   "ko": "복리",
   "d": "원금과 쌓인 이자 모두에 이자가 붙는 방식. \"interest compounded quarterly\""
  },
  {
   "en": "principal",
   "ko": "원금",
   "d": "처음 넣거나 빌린 금액 P. 학자금 대출 안내문에도 자주 나옴"
  },
  {
   "en": "compounding period",
   "ko": "복리 주기",
   "d": "이자를 붙이는 간격. 연간 횟수가 n"
  },
  {
   "en": "continuous compounding",
   "ko": "연속복리",
   "d": "n → ∞인 극한. A = Pe^(rt). \"compounded continuously\""
  },
  {
   "en": "natural base e",
   "ko": "자연상수 e",
   "d": "(1 + 1/n)ⁿ의 극한 ≈ 2.71828. \"Euler's number\"라고도 부르며 발음은 OY-ler"
  },
  {
   "en": "APR (annual percentage rate)",
   "ko": "명목 연이율",
   "d": "복리를 반영하지 않은 표시 이율 r"
  },
  {
   "en": "APY / effective annual yield",
   "ko": "실효 연이율",
   "d": "복리를 반영해 실제로 1년에 늘어나는 비율 (1 + r/n)ⁿ − 1"
  },
  {
   "en": "present value",
   "ko": "현재가치",
   "d": "미래 금액을 만들기 위해 지금 필요한 금액. \"How much must be deposited now\""
  },
  {
   "en": "simple interest",
   "ko": "단리",
   "d": "원금에만 이자 I = Prt. 선형 증가"
  },
  {
   "en": "round to the nearest cent",
   "ko": "센트 단위 반올림",
   "d": "소수 둘째 자리 반올림. 금액 문제의 표준 지시"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the amount in an account after 4 years if $2,000 is invested at 3% compounded monthly. Round to the nearest cent.",
   "steps": [
    "① P = 2000, r = 0.03, n = 12, t = 4",
    "② A = 2000(1 + 0.03/12)^(12·4) = 2000(1.0025)⁴⁸",
    "③ 1.0025⁴⁸ ≈ 1.127328…",
    "④ A ≈ 2254.656… → $2,254.66",
    "⑤ 감각 점검: 단리 2000(1 + 0.12) = 2240보다 약간 큼 ✓"
   ],
   "ans": "$2,254.66",
   "py": "P, r, n, t = 2000, 0.03, 12, 4\nA = P * (1 + r / n) ** (n * t)\nassert round(A, 2) == 2254.66\nassert A > P * (1 + r * t)\nprint(round(A, 2))"
  },
  {
   "lvl": 1,
   "q": "$5,000 is invested at 4.5% compounded continuously. Find the balance after 6 years. Round to the nearest cent.",
   "steps": [
    "① continuously → A = Pe^(rt)",
    "② rt = 0.045 × 6 = 0.27",
    "③ e^0.27 ≈ 1.309964",
    "④ A ≈ 5000 × 1.309964 = 6549.82"
   ],
   "ans": "$6,549.82",
   "py": "import math\nA = 5000 * math.exp(0.045 * 6)\nassert round(A, 2) == 6549.82\nprint(round(A, 2))"
  },
  {
   "lvl": 2,
   "q": "Which investment earns more: 5.1% compounded annually or 5% compounded continuously? Compare their effective annual yields.",
   "steps": [
    "① 연복리 APY = (1 + 0.051)¹ − 1 = 5.1%",
    "② 연속복리 APY = e^0.05 − 1 ≈ 0.051271 = 5.127%",
    "③ 5.127% > 5.1%",
    "④ 명목이율은 낮아도 연속복리가 근소하게 유리"
   ],
   "ans": "5% compounded continuously (APY ≈ 5.127% > 5.1%)",
   "py": "import math\napy_a = 0.051\napy_c = math.exp(0.05) - 1\nassert apy_c > apy_a and round(apy_c * 100, 3) == 5.127\nprint(f'{apy_a:.3%} vs {apy_c:.3%}')"
  },
  {
   "lvl": 2,
   "q": "How much should be deposited now at 4% compounded quarterly to have $10,000 in 8 years? Round to the nearest cent.",
   "steps": [
    "① 미래 금액 A = 10000이 주어짐 → 현재가치 P를 구함",
    "② A = P(1 + 0.04/4)^(4·8) → 10000 = P(1.01)³²",
    "③ P = 10000 / 1.01³² ≈ 10000 / 1.374941",
    "④ P ≈ $7,273.04",
    "⑤ 검산: 7273.04 × 1.01³² ≈ 10000 ✓"
   ],
   "ans": "$7,273.04",
   "py": "import math\nP = 10000 / (1 + 0.04 / 4) ** 32\nassert round(P, 2) == 7273.04\nassert math.isclose(round(P, 2) * 1.01 ** 32, 10000, abs_tol=0.01)\nprint(round(P, 2))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A student borrows $3,000 for the ACC sonography program at 6.8% annual interest compounded monthly, with no payments for 2 years. (a) Find the balance after 2 years. (b) How much more would it be if the interest were compounded continuously? Round to the nearest cent.",
   "steps": [
    "① P = 3000, r = 0.068, n = 12, t = 2 (24개월이 아니라 2년)",
    "② (a) A = 3000(1 + 0.068/12)²⁴ ≈ 3435.7265 → $3,435.73",
    "③ (b) A = 3000e^(0.068·2) = 3000e^0.136 ≈ 3437.0457 → $3,437.05",
    "④ 차이: 3437.05 − 3435.73 = $1.32",
    "⑤ 해석: 복리 주기를 늘려도 차이는 작음(수확 체감)"
   ],
   "ans": "(a) $3,435.73 (b) $3,437.05, about $1.32 more",
   "py": "import math\na = round(3000 * (1 + 0.068 / 12) ** 24, 2)\nb = round(3000 * math.exp(0.068 * 2), 2)\nassert (a, b) == (3435.73, 3437.05)\nassert round(b - a, 2) == 1.32\nprint(a, b, round(b - a, 2))"
  }
 ],
 "traps": [
  {
   "wrong": "$1,000 at 6% compounded annually for 3 years: A = 1000(1 + 6)³ = 343,000",
   "why": "퍼센트를 소수로 바꾸지 않았다. r = 6은 600% 이율을 뜻한다",
   "fix": "r = 0.06 → A = 1000(1.06)³ = $1,191.02",
   "py": "A = 1000 * 1.06 ** 3\nassert round(A, 2) == 1191.02\nprint(round(A, 2))"
  },
  {
   "wrong": "$2,000 at 3% compounded monthly for 4 years: A = 2000(1 + 0.03/12)⁴ ≈ 2020.08",
   "why": "지수에 연간 횟수 n을 곱하지 않았다. 월복리 4년이면 이자는 48번 붙는다",
   "fix": "A = 2000(1 + 0.03/12)^(12·4) = 2000(1.0025)⁴⁸ ≈ $2,254.66",
   "py": "A = 2000 * (1 + 0.03 / 12) ** 48\nassert round(A, 2) == 2254.66\nprint(round(A, 2))"
  },
  {
   "wrong": "Continuous compounding at 6.8% for 24 months: A = 3000e^(0.068·24) ≈ 15,394",
   "why": "r은 연이율인데 t를 개월 수로 넣었다. 단위가 맞지 않아 24년치 성장을 계산했다",
   "fix": "t = 2 (년) → A = 3000e^(0.136) ≈ $3,437.05",
   "py": "import math\nassert round(3000 * math.exp(0.068 * 2), 2) == 3437.05\nprint('ok')"
  },
  {
   "wrong": "1.0025⁴⁸ ≈ 1.13 으로 반올림해 두고 2000 × 1.13 = $2,260.00",
   "why": "중간 단계에서 반올림해 오차가 커졌다(실제 1.127328…). 금액이 클수록 오차도 커진다",
   "fix": "식 전체를 계산기에 한 번에 넣고 마지막에만 센트 단위로 반올림 → $2,254.66"
  }
 ],
 "essay": {
  "q": "자연상수 e가 복리 계산에서 어떻게 등장하는지 설명하고, 서로 다른 복리 조건의 두 금융 상품을 비교·계산하는 절차를 예와 함께 제시하라.",
  "intro": "e는 이자를 붙이는 주기를 무한히 잘게 나눌 때 성장 배수가 수렴하는 한계값으로, 주기 복리와 연속복리를 하나의 틀로 묶어 준다.",
  "body": [
   "복리 공식 A = P(1 + r/n)^(nt)에서 r = 1, t = 1이면 (1 + 1/n)ⁿ이 되고, n이 커질수록 2.71828…에 수렴한다. 이 극한이 natural base e다.",
   "일반 이율에서도 (1 + r/n)ⁿ → e^r이므로 n → ∞인 continuous compounding의 공식은 A = Pe^(rt)이다.",
   "두 상품을 비교할 때는 명목이율(APR)이 아니라 실효 연이율 effective annual yield, 즉 (1 + r/n)ⁿ − 1 또는 e^r − 1로 통일한다. 예를 들어 5.1% 연복리(5.1%)보다 5% 연속복리(약 5.127%)가 유리하다.",
   "계산 시에는 principal P, r(소수), n, t(년)를 먼저 적고, 반올림은 마지막에 한 번만 한다. 결과가 단리 P(1 + rt)보다 약간 큰지로 감각 점검한다."
  ],
  "concl": "결국 e는 복리의 극한이라는 구체적 의미를 가지며, APY라는 공통 잣대와 단위 점검 습관이 있으면 어떤 복리 문제도 같은 절차로 풀 수 있다.",
  "kw": [
   "compound interest",
   "continuous compounding",
   "natural base e",
   "effective annual yield",
   "principal",
   "APR",
   "극한"
  ]
 },
 "rel": [
  "el-exponential-functions",
  "el-growth-decay",
  "el-exp-log-equations"
 ],
 "runs": [
  "n    (1+1/n)^n\n       1   2.000000\n       2   2.250000\n       4   2.441406\n      12   2.613035\n     365   2.714567\n   10000   2.718146\n 1000000   2.718280\nmath.e     2.718282",
  "주기          10년 후 금액   APY\nannually        1628.89   5.0000%\nquarterly       1643.62   5.0945%\nmonthly         1647.01   5.1162%\ndaily           1648.66   5.1267%\ncontinuous      1648.72   5.1271%"
 ]
},
{
 "id": "el-log-definition",
 "s": "el",
 "area": "지수·로그",
 "title": "로그의 정의와 로그함수 그래프",
 "kw": [
  "logarithm",
  "common logarithm",
  "natural logarithm",
  "inverse function",
  "vertical asymptote",
  "argument",
  "exponential form",
  "logarithmic form"
 ],
 "cues": [
  [
   "y = log_b x 의 정의를 쓰고, 로그함수가 지수함수의 역함수인 이유를 설명하라.",
   "y = log_b x는 b^y = x와 같은 뜻으로, \"b를 몇 제곱해야 x가 되는가\"의 답이다. bˣ는 one-to-one이라 역함수가 존재하고, 입력과 출력을 바꾼 b^y = x를 y에 대해 쓴 것이 log_b x다. 그래서 log_b(bˣ) = x, b^(log_b x) = x가 성립한다."
  ],
  [
   "log₂ 32 처럼 로그 값을 계산기 없이 구할 때 첫 수는?",
   "지수형(exponential form)으로 바꿔 \"2^y = 32\"를 묻는다. 32 = 2⁵이므로 y = 5다. 분수나 근호도 2^(−3) = 1/8, 9^(1/2) = 3처럼 밑의 거듭제곱으로 표현해 읽는다."
  ],
  [
   "로그의 정의역이 x > 0인 이유는 무엇인가?",
   "log_b x는 bˣ의 역함수이므로 bˣ의 치역 (0, ∞)이 그대로 로그의 정의역이 된다. b^y는 어떤 실수 y에서도 양수이므로 0이나 음수가 되게 하는 지수는 없다. 그래서 log(0), log(−5)는 실수에서 정의되지 않는다."
  ],
  [
   "f(x) = log₃(x − 2) + 1 의 그래프를 스케치할 때 어떤 순서로 정보를 뽑나?",
   "① 진수(argument) x − 2 > 0에서 정의역 (2, ∞)와 수직점근선(vertical asymptote) x = 2를 얻는다. ② 진수가 1이 되는 x = 3에서 로그값 0이므로 기준점 (3, 1). ③ 진수가 밑 3이 되는 x = 5에서 (5, 2). ④ 밑 3 > 1이므로 천천히 증가하며 치역은 (−∞, ∞)."
  ],
  [
   "미국 교재·계산기에서 log와 ln은 각각 무엇을 뜻하나?",
   "MATH 1314 같은 미국 대수 과목에서 log x는 밑이 10인 상용로그(common logarithm), ln x는 밑이 e인 자연로그(natural logarithm)다. 계산기의 LOG 키와 LN 키가 각각이며, 다른 밑은 밑 변환으로 계산한다. 상위 수학·프로그래밍에서는 log가 ln을 뜻하기도 하므로(파이썬 math.log) 문맥을 확인한다."
  ],
  [
   "log₁₀ 1000 = 3 이 초음파에서 쓰이는 데시벨과 어떻게 연결되나?",
   "데시벨은 세기 비를 상용로그로 압축한 척도 dB = 10·log₁₀(I₂/I₁)이다. 세기 비가 1000배면 log₁₀ 1000 = 3이므로 30 dB다. 곱셈 관계(몇 배)를 덧셈 척도로 바꾸는 것이 로그의 역할이다(상세는 데시벨 주제)."
  ]
 ],
 "notes": "## 1. 한눈에\n- **로그(logarithm)**: y = log_b x ⟺ b^y = x (b > 0, b ≠ 1, x > 0). \"b를 **몇 제곱**하면 x가 되나?\"의 답.\n- 로그는 **지수**를 돌려준다. 그래서 log_b x는 지수함수 bˣ의 **역함수(inverse function)**다(역함수 일반은 '일대일 함수와 역함수' 주제).\n- **상용로그(common log)** log x = log₁₀ x, **자연로그(natural log)** ln x = logₑ x.\n- 그래프 핵심: 정의역 (0, ∞), 치역 (−∞, ∞), 수직점근선(vertical asymptote) x = 0, 점 (1, 0)과 (b, 1)을 지남.\n- 영어로 log₂ 8 = 3은 \"log base 2 of 8 equals 3\"이라고 읽는다. 로그 안의 식은 **argument**(진수)라고 부른다.\n\n## 2. 지수형 ↔ 로그형 변환\n\"밑은 밑으로, 로그값은 지수로\" 옮긴다. 이 변환이 로그 문제의 대부분을 푼다.\n\n| 로그형 (logarithmic form) | 지수형 (exponential form) | 읽기 |\n|---|---|---|\n| log₂ 8 = 3 | 2³ = 8 | 2를 3제곱하면 8 |\n| log 0.01 = −2 | 10^(−2) = 0.01 | 상용로그, 밑 10 |\n| ln 1 = 0 | e⁰ = 1 | 모든 밑에서 log_b 1 = 0 |\n| log₉ 3 = 1/2 | 9^(1/2) = 3 | 유리지수 = 제곱근 |\n| log_b b = 1 | b¹ = b | 밑과 진수가 같으면 1 |\n| ln e⁵ = 5 | e⁵ = e⁵ | 역함수 관계 log_b(bˣ) = x |\n\n~~~python\nimport math\npairs = [(2, 8), (10, 0.01), (9, 3), (math.e, 1), (5, 125), (2, 1/8)]\nfor b, x in pairs:\n    y = math.log(x, b)\n    assert math.isclose(b ** y, x)\n    print(f'log_{b:.4g}({x:g}) = {y:.4g}   check {b:.4g}^{y:.4g} = {b ** y:.4g}')\nassert math.isclose(math.log10(1000), 3) and math.isclose(math.log(math.e ** 4), 4)\n~~~\n\n- 파이썬의 math.log(x)는 **자연로그**다. 상용로그는 math.log10(x). 미국 계산기의 LOG(밑 10)와 혼동하지 말자.\n\n## 3. 왜 정의역이 x > 0인가\n- 역함수는 정의역과 치역을 맞바꾼다. bˣ: 정의역 (−∞, ∞), 치역 (0, ∞) → log_b x: 정의역 (0, ∞), 치역 (−∞, ∞).\n- 어떤 지수를 넣어도 b^y는 양수이므로 \"b^y = −5\"나 \"b^y = 0\"을 만족하는 y는 없다.\n- 식에서 정의역 찾기: **진수(argument) > 0**을 부등식으로 푼다(일반적인 정의역 판정은 '정의역과 치역' 주제).\n\n~~~text\nFind the domain:\n① f(x) = log(5 − 2x)  → 5 − 2x > 0 → x < 5/2   → (−∞, 5/2)\n② g(x) = ln(x² − 9)   → (x − 3)(x + 3) > 0      → (−∞, −3) ∪ (3, ∞)\n③ h(x) = log₂ |x|     → |x| > 0 → x ≠ 0         → (−∞, 0) ∪ (0, ∞)\n④ k(x) = ln(x + 4) − 1 → x > −4                 → (−4, ∞)\n※ 부등호는 ≥ 가 아니라 > (0은 제외)\n~~~\n\n## 4. 그래프: 지수함수를 y = x에 대해 뒤집기\n| 성질 | y = bˣ | y = log_b x |\n|---|---|---|\n| 정의역 | (−∞, ∞) | (0, ∞) |\n| 치역 | (0, ∞) | (−∞, ∞) |\n| 점근선 | 수평 y = 0 | 수직 x = 0 |\n| 기준점 | (0, 1), (1, b) | (1, 0), (b, 1) |\n| b > 1일 때 | 증가, 빠르게 커짐 | 증가, 매우 천천히 커짐 |\n\n- 변환형 y = a·log_b(x − h) + k: 점근선 x = h, 기준점 (h + 1, k), 정의역 (h, ∞). 지수함수와 달리 **좌우 이동 h가 점근선을 옮긴다**.\n\n~~~python\nimport math\nf = lambda x: math.log(x - 2, 3) + 1\nprint('  x     f(x)')\nfor x in [2.001, 2.1, 3, 5, 11, 29]:\n    print(f'{x:6g}  {f(x):7.3f}')\nassert math.isclose(f(3), 1) and math.isclose(f(5), 2) and math.isclose(f(11), 3)\ntry:\n    f(2)\nexcept ValueError:\n    print('x = 2: 정의되지 않음 (수직점근선)')\n~~~\n\n- 로그는 **아주 느리게** 증가한다. x를 3배씩 늘려도 log₃는 1씩만 는다. 이 \"곱셈 → 덧셈\" 압축이 pH, 리히터 규모, 데시벨에 로그를 쓰는 이유다.\n\n## 5. 역함수 구하기 예\nf(x) = 2^(x−1) + 3의 역함수: y − 3 = 2^(x−1) → x − 1 = log₂(y − 3) → f⁻¹(x) = log₂(x − 3) + 1. f의 치역 (3, ∞)이 f⁻¹의 정의역이 된다.\n- 순서 감각: 지수함수를 풀 때는 \"더한 것(+3)을 먼저 빼고, 지수만 남긴 뒤 로그형으로\" 바꾼다. 연산을 거꾸로 되감는 것이 역함수의 본질이다.\n- 지수함수의 수평점근선 y = 3이 역함수에서 수직점근선 x = 3으로 바뀐다. 점근선도 y = x 대칭으로 함께 뒤집힌다는 것을 확인하면 답을 그래프로 검산할 수 있다.\n\n## 6. 로그값의 크기 감각 (어림)\n계산기 없이 로그값의 범위를 말할 수 있으면 답의 자릿수 실수를 잡는다.\n\n- log 50: 10¹ = 10 < 50 < 100 = 10² 이므로 1과 2 사이(실제 약 1.699).\n- log₂ 20: 2⁴ = 16 < 20 < 32 = 2⁵ 이므로 4와 5 사이(실제 약 4.32).\n- ln 10: e² ≈ 7.39 < 10 < e³ ≈ 20.09 이므로 2와 3 사이(실제 약 2.303).\n- 0과 1 사이의 수의 로그(밑 > 1)는 음수: log 0.5 ≈ −0.301. \"1보다 작으면 음수, 1이면 0, 1보다 크면 양수\"라는 부호 감각이 검산의 첫 단계다.\n- 상용로그의 정수 부분은 자릿수와 연결된다: 1540(연부조직 음속 m/s)의 log는 3과 4 사이(약 3.19)로, 네 자리 수임을 뜻한다.\n\n## 7. 흔한 실수와 함정\n- **나눗셈으로 오해**: log₂ 8 ≠ 8/2. \"2를 몇 제곱?\"이므로 3.\n- **음수·0의 로그**: log(−100)은 −2가 아니라 정의되지 않음(undefined). 로그값이 음수인 것(log 0.01 = −2)과 진수가 음수인 것은 전혀 다르다.\n- **정의역에 0 포함**: ln x의 정의역은 (0, ∞). 그래프는 y축과 만나지 않는다.\n- **점근선 이동 방향**: log₃(x − 2)의 점근선은 x = 2(오른쪽 2). x = −2가 아니다.\n- **log와 ln 키 혼동**: 미국 계산기 LOG는 밑 10. 파이썬 math.log는 밑 e.\n- **변환을 거꾸로**: log₃ 9 = 2를 2³ = 9로 쓰는 실수. 밑(3)이 거듭제곱의 밑이 된다.\n\n## 8. 초음파·의료 맥락\n- 데시벨 dB = 10·log₁₀(I₂/I₁): 세기 비 100배 → 20 dB, 1000배 → 30 dB. 비 2배는 약 3 dB(3 dB ≈ 2배 규칙). 상세는 '로그 척도: 데시벨과 비율' 주제.\n- 초음파 기기의 gain·dynamic range 표시가 dB인 것도 로그 덕분에 매우 넓은 신호 범위를 작은 숫자로 다룰 수 있기 때문이다.\n\n> 메타인지 포인트: 로그를 \"계산기 버튼\"으로만 아는 상태에서는 log₂(1/8), log₉ 3, ln √e 같은 값을 손으로 못 구한다. 지수형으로 바꿔 말하는 연습(“2를 몇 제곱하면 1/8?”)이 되는지, 진수 > 0으로 정의역을 바로 쓰는지, 그래프에서 수직점근선을 먼저 긋는지로 스스로 점검하라.",
 "sum": "로그 y = log_b x는 b^y = x와 같은 뜻으로 \"b를 몇 제곱하면 x인가\"를 돌려주는 지수함수의 역함수(inverse function)다. 그래서 정의역은 진수(argument) > 0인 (0, ∞), 치역은 모든 실수, 수직점근선(vertical asymptote)은 x = 0이며, 미국 교재에서 log는 밑 10의 상용로그, ln은 밑 e의 자연로그다.",
 "terms": [
  {
   "en": "logarithm",
   "ko": "로그",
   "d": "log_b x = y ⟺ b^y = x. 발음 LOG-uh-rith-um. \"Evaluate the logarithm\""
  },
  {
   "en": "common logarithm",
   "ko": "상용로그",
   "d": "밑 10인 로그, log x로 씀. 계산기 LOG 키"
  },
  {
   "en": "natural logarithm",
   "ko": "자연로그",
   "d": "밑 e인 로그, ln x로 씀. \"ell-en of x\" 또는 \"natural log of x\"로 읽음"
  },
  {
   "en": "argument",
   "ko": "진수",
   "d": "로그 안의 식. \"the argument must be positive\""
  },
  {
   "en": "exponential form",
   "ko": "지수형",
   "d": "b^y = x 꼴. \"Write in exponential form\""
  },
  {
   "en": "logarithmic form",
   "ko": "로그형",
   "d": "y = log_b x 꼴. \"Write in logarithmic form\""
  },
  {
   "en": "vertical asymptote",
   "ko": "수직점근선",
   "d": "log_b(x − h)에서 x = h. 그래프가 한없이 가까워지는 세로선"
  },
  {
   "en": "inverse function",
   "ko": "역함수",
   "d": "f⁻¹. 지수함수와 로그함수는 서로 역함수이며 그래프가 y = x에 대해 대칭"
  },
  {
   "en": "undefined",
   "ko": "정의되지 않음",
   "d": "\"log(−3) is undefined\" — 실수 범위에 값이 없음"
  },
  {
   "en": "evaluate without a calculator",
   "ko": "계산기 없이 값 구하기",
   "d": "지수형으로 바꿔 거듭제곱으로 읽으라는 지시"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "(a) Write in exponential form: log₅ 125 = 3. (b) Write in logarithmic form: 10^(−2) = 0.01.",
   "steps": [
    "① (a) 밑 5, 로그값 3은 지수, 진수 125 → 5³ = 125",
    "② (b) 밑 10, 지수 −2가 로그값 → log₁₀ 0.01 = −2",
    "③ 밑 10은 생략해 log 0.01 = −2"
   ],
   "ans": "(a) 5³ = 125 (b) log 0.01 = −2",
   "py": "import math\nassert 5 ** 3 == 125\nassert math.isclose(math.log10(0.01), -2)\nprint(5 ** 3, math.log10(0.01))"
  },
  {
   "lvl": 1,
   "q": "Evaluate without a calculator: log₂(1/8), log 1000, ln e⁴, log₉ 3.",
   "steps": [
    "① 2^y = 1/8 = 2^(−3) → −3",
    "② 10^y = 1000 = 10³ → 3",
    "③ ln e⁴ = 4 (역함수 관계)",
    "④ 9^y = 3 = 9^(1/2) → 1/2"
   ],
   "ans": "−3, 3, 4, 1/2",
   "py": "import math\nvals = [math.log2(1 / 8), math.log10(1000), math.log(math.e ** 4), math.log(3, 9)]\nfor v, e in zip(vals, [-3, 3, 4, 0.5]):\n    assert math.isclose(v, e)\nprint([round(v, 6) for v in vals])"
  },
  {
   "lvl": 2,
   "q": "Find the domain of f(x) = log(5 − 2x). Write your answer in interval notation.",
   "steps": [
    "① 진수 > 0: 5 − 2x > 0",
    "② −2x > −5 → 음수로 나누므로 부등호 방향 바뀜 → x < 5/2",
    "③ 구간 표기: (−∞, 5/2)",
    "④ 검산: x = 2.4는 OK(log 0.2), x = 2.5는 log 0 → 정의 안 됨"
   ],
   "ans": "(−∞, 5/2)",
   "py": "import math\ndef ok(x):\n    try:\n        math.log10(5 - 2 * x); return True\n    except ValueError:\n        return False\nassert ok(2.4) and ok(-100) and not ok(2.5) and not ok(3)\nprint('domain: (-inf, 5/2)')"
  },
  {
   "lvl": 2,
   "q": "Find the domain of g(x) = ln(x² − 9). Write your answer in interval notation.",
   "steps": [
    "① x² − 9 > 0",
    "② (x − 3)(x + 3) > 0 → 임계값 −3, 3",
    "③ 부호표: x < −3 양수, −3 < x < 3 음수, x > 3 양수",
    "④ (−∞, −3) ∪ (3, ∞)"
   ],
   "ans": "(−∞, −3) ∪ (3, ∞)",
   "py": "import math\ndef ok(x):\n    try:\n        math.log(x * x - 9); return True\n    except ValueError:\n        return False\nassert ok(-3.01) and ok(4) and not ok(-3) and not ok(0) and not ok(3)\nprint('domain: (-inf,-3) U (3,inf)')"
  },
  {
   "lvl": 3,
   "q": "Find the inverse of f(x) = 2^(x−1) + 3. State the domain and range of f⁻¹.",
   "steps": [
    "① y = 2^(x−1) + 3",
    "② x와 y 바꾸기: x = 2^(y−1) + 3 → x − 3 = 2^(y−1)",
    "③ 로그형: y − 1 = log₂(x − 3)",
    "④ f⁻¹(x) = log₂(x − 3) + 1",
    "⑤ f의 치역 (3, ∞) = f⁻¹의 정의역, f⁻¹의 치역 (−∞, ∞)",
    "⑥ 검산: f(f⁻¹(7)) = 2^(log₂4) + 3 = 7 ✓"
   ],
   "ans": "f⁻¹(x) = log₂(x − 3) + 1; domain (3, ∞), range (−∞, ∞)",
   "py": "import math\nf = lambda x: 2 ** (x - 1) + 3\ng = lambda x: math.log2(x - 3) + 1\nfor x in [3.5, 4, 7, 19, 100]:\n    assert math.isclose(f(g(x)), x)\nfor x in [-5, 0, 1, 2.5]:\n    assert math.isclose(g(f(x)), x)\nprint('f(g(7)) =', f(g(7)))"
  },
  {
   "lvl": 2,
   "q": "(데시벨 맛보기) If 10·log₁₀(R) = 20, find the intensity ratio R.",
   "steps": [
    "① 양변 ÷ 10: log₁₀ R = 2",
    "② 지수형: R = 10² = 100",
    "③ 해석: 20 dB = 세기 100배"
   ],
   "ans": "R = 100",
   "py": "import math\nR = 10 ** (20 / 10)\nassert R == 100 and math.isclose(10 * math.log10(R), 20)\nprint(R)"
  }
 ],
 "traps": [
  {
   "wrong": "log₂ 8 = 8 ÷ 2 = 4",
   "why": "로그는 나눗셈이 아니라 \"2를 몇 제곱하면 8인가\"를 묻는다",
   "fix": "2³ = 8 이므로 log₂ 8 = 3",
   "py": "import math\nassert math.isclose(math.log2(8), 3)\nprint(math.log2(8))"
  },
  {
   "wrong": "log(−100) = −2 (100 = 10² 이므로 부호만 붙임)",
   "why": "10^y는 항상 양수라서 10^y = −100이 되는 실수 y가 없다. 로그값이 음수(log 0.01 = −2)인 것과 진수가 음수인 것을 혼동했다",
   "fix": "log(−100)은 실수에서 정의되지 않음(undefined)",
   "py": "import math\ntry:\n    math.log10(-100); raise SystemExit('should fail')\nexcept ValueError:\n    print('undefined')"
  },
  {
   "wrong": "f(x) = log₃(x − 2) 의 수직점근선은 x = −2이고 정의역은 (−2, ∞)이다.",
   "why": "진수 x − 2 > 0을 풀면 x > 2. \"x − 2\"는 오른쪽으로 2 이동이다",
   "fix": "점근선 x = 2, 정의역 (2, ∞). 기준점 (3, 0)"
  },
  {
   "wrong": "log₃ 9 = 2 를 지수형으로 쓰면 2³ = 9",
   "why": "밑과 로그값의 자리를 바꿨다. 로그의 밑 3이 거듭제곱의 밑, 로그값 2가 지수가 된다(2³ = 8로 성립도 안 함)",
   "fix": "3² = 9"
  }
 ],
 "essay": {
  "q": "로그를 지수함수의 역함수로 정의하는 관점에서 로그의 정의, 정의역, 그래프의 성질을 설명하고, 로그형과 지수형 변환이 계산과 정의역 판정에 어떻게 쓰이는지 예를 들어 서술하라.",
  "intro": "로그 log_b x는 \"b를 몇 제곱하면 x가 되는가\"에 대한 답으로, 일대일인 지수함수 bˣ의 역함수(inverse function)다.",
  "body": [
   "정의 y = log_b x ⟺ b^y = x에 따라 로그형(logarithmic form)과 지수형(exponential form)은 서로 바꿔 쓸 수 있다. 예를 들어 log₂(1/8)은 2^y = 2^(−3)이므로 −3이다.",
   "역함수는 정의역과 치역을 맞바꾸므로 bˣ의 치역 (0, ∞)가 로그의 정의역이 된다. 따라서 진수(argument) > 0이어야 하고, log(5 − 2x)의 정의역은 (−∞, 5/2)이다.",
   "그래프는 bˣ를 y = x에 대해 대칭한 것으로 (1, 0)과 (b, 1)을 지나고 수직점근선(vertical asymptote) x = 0을 가진다. 변환형 log_b(x − h) + k에서는 점근선이 x = h로 이동한다.",
   "미국 교재에서 log는 밑 10의 common logarithm, ln은 밑 e의 natural logarithm이며, 데시벨처럼 곱셈 관계를 덧셈 척도로 압축할 때 쓰인다."
  ],
  "concl": "로그를 지수의 역으로 이해하면 값 계산, 정의역 판정, 그래프 스케치가 모두 \"지수형으로 바꿔 생각하기\"라는 하나의 습관으로 연결된다.",
  "kw": [
   "inverse function",
   "exponential form",
   "argument",
   "vertical asymptote",
   "common logarithm",
   "natural logarithm",
   "정의역"
  ]
 },
 "rel": [
  "el-exponential-functions",
  "el-log-properties",
  "fn-inverse"
 ],
 "runs": [
  "log_2(8) = 3   check 2^3 = 8\nlog_10(0.01) = -2   check 10^-2 = 0.01\nlog_9(3) = 0.5   check 9^0.5 = 3\nlog_2.718(1) = 0   check 2.718^0 = 1\nlog_5(125) = 3   check 5^3 = 125\nlog_2(0.125) = -3   check 2^-3 = 0.125",
  "x     f(x)\n 2.001   -5.288\n   2.1   -1.096\n     3    1.000\n     5    2.000\n    11    3.000\n    29    4.000\nx = 2: 정의되지 않음 (수직점근선)"
 ]
}
);
