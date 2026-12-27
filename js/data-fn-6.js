/* 대수 코넬 노트 데이터 (fn6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-linear-models",
 "s": "fn",
 "area": "직선·모델·그래프",
 "title": "일차 모델과 변화(직접·역·결합 변동)",
 "kw": [
  "linear model",
  "rate of change",
  "initial value",
  "direct variation",
  "inverse variation",
  "joint variation",
  "constant of variation",
  "proportional"
 ],
 "cues": [
  [
   "일차 모델 y = mx + b에서 m과 b를 응용 문제에서 어떻게 해석하나?",
   "m은 x가 1단위 늘 때 y의 변화량(rate of change)이고 단위는 y단위/x단위이다. b는 x = 0일 때의 값(initial value, 고정값)이다. 예: C(n) = 18n + 2400이면 건당 18달러씩 늘고, 0건이어도 2400달러가 든다."
  ],
  [
   "직접 변동(direct variation) y = kx와 일반 일차함수 y = mx + b의 차이는?",
   "직접 변동은 y절편이 0이라 그래프가 원점을 지나고 y/x = k가 항상 일정하다. 그래서 x를 2배 하면 y도 2배가 된다. y = 3x + 2는 일차함수지만 x를 2배 해도 y가 2배가 되지 않으므로 직접 변동이 아니다."
  ],
  [
   "변동 문제(\"y varies ... as x\")의 첫 수는?",
   "문장을 상수 k가 들어간 식으로 번역한다: \"directly\" → y = kx, \"inversely\" → y = k/x, \"jointly as x and z\" → y = kxz, \"as the square of\" → x². 그다음 주어진 한 세트의 값으로 k를 구하고, k를 넣은 식으로 질문에 답한다."
  ],
  [
   "역변동 y = k/x에서 x를 2배 하면 y는 어떻게 되고, 왜 \"선형 감소\"와 다른가?",
   "y = k/(2x) = (1/2)(k/x)이므로 y는 절반이 된다. 일정한 양씩 줄어드는 선형 감소가 아니라 곱 xy = k가 일정하게 유지되는 관계라서, 그래프는 직선이 아닌 쌍곡선 모양이다."
  ],
  [
   "초음파의 c = fλ에서 음속이 일정할 때 파장과 주파수는 어떤 변동 관계인가?",
   "같은 매질에서 c가 일정하므로 λ = c/f, 즉 파장은 주파수에 반비례(inverse variation)하고 비례상수는 c이다. 연부조직에서 c = 1.54 mm/μs이므로 λ(mm) = 1.54/f(MHz)이고, 5 MHz면 0.308 mm, 10 MHz면 그 절반인 0.154 mm이다."
  ],
  [
   "\"joint variation\"과 \"combined variation\"은 어떻게 다른가?",
   "joint variation은 한 양이 두 개 이상의 양의 곱에 비례하는 것(z = kxy)이다. combined variation은 직접 변동과 역변동이 섞인 것(z = kx/y²처럼)이다. 둘 다 k를 한 번 구하면 나머지는 대입이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **일차 모델(linear model)** y = mx + b: 일정한 변화율 m과 시작값 b로 현실을 근사한다. 해석의 핵심은 **단위**다.\n- **변동(variation)**: 두 양의 관계를 비례상수 k 하나로 표현하는 문장형 모델. 미국 교재는 \"y varies directly as x\", \"y is inversely proportional to x\" 같은 영어 문장을 식으로 옮기는 능력을 직접 묻는다.\n- 차별 포인트: 변동은 \"x가 2배 되면 y는?\"이라는 **배율 질문**에 바로 답하게 해 준다. 초음파 공식 대부분이 이 형태다.\n\n## 2. 일차 모델 해석\n- 기울기 m: x 1단위당 y의 변화량. 단위 = y단위/x단위.\n- y절편 b: x = 0일 때 y. 현실에서 x = 0이 의미 있는지(실제 정의역, practical domain) 먼저 확인한다.\n- 두 데이터 점이 주어지면 \"직선: 기울기·방정식의 형태·평행과 수직\" 주제의 절차로 식을 만든다.\n- **외삽(extrapolation) 주의**: 측정 범위 밖으로 직선을 연장하면 모델이 깨질 수 있다. 감가상각 모델이 음수 가치를 예측하는 것이 전형적인 예.\n- 일차 모델이 맞는지의 판단: x 간격이 같을 때 y의 **차이**가 일정하면 일차, y의 **비**가 일정하면 지수 모델을 의심한다(상세는 \"데이터 모델링: 모델 선택과 회귀\" 주제).\n\n## 3. 변동의 종류\n| 영어 문장 | 식 | 일정한 것 | x를 2배 하면 y는 |\n|---|---|---|---|\n| y varies directly as x | y = kx | y/x = k | 2배 |\n| y varies inversely as x | y = k/x | xy = k | 1/2배 |\n| y varies directly as the square of x | y = kx² | y/x² = k | 4배 |\n| y varies inversely as the square of x | y = k/x² | x²y = k | 1/4배 |\n| z varies jointly as x and y | z = kxy | z/(xy) = k | (y 고정 시) 2배 |\n| z varies directly as x and inversely as y² | z = kx/y² | z·y²/x = k | (y 고정 시) 2배 |\n- \"is proportional to\" = varies directly, \"is inversely proportional to\" = varies inversely. k는 **constant of variation(constant of proportionality)**.\n- 직접 변동의 그래프는 **원점을 지나는 직선**, 역변동은 **쌍곡선**(x > 0에서 감소, 축에 점점 가까워짐).\n\n## 4. 풀이 절차\n~~~text\n문제: z는 x에 정비례하고 y의 제곱에 반비례한다. x = 3, y = 2일 때 z = 6.\n      x = 5, y = 4일 때 z는?\n① 번역 : z = kx/y²\n② k 구하기 : 6 = k·3/2² → 6 = 3k/4 → k = 8\n③ 식 확정 : z = 8x/y²\n④ 대입 : z = 8·5/4² = 40/16 = 2.5\n⑤ 배율 검산 : x는 5/3배 → z도 5/3배, y는 2배 → z는 1/4배\n             6 × (5/3) × (1/4) = 2.5 ✓\n~~~\n- ⑤ 배율 검산은 k를 다시 구하지 않고 답을 확인하는 빠른 방법이다. 시험장에서 특히 유용하다.\n\n## 5. 초음파 공식 속의 변동\n| 관계 | 변동 종류 | 비례상수 |\n|---|---|---|\n| 왕복 시간 t → 깊이 d = (c/2)t | 직접 변동 | c/2 = 0.77 mm/μs (연부조직) |\n| 파장 λ = c/f | 역변동 (f에 반비례) | c = 1.54 mm/μs |\n| 감쇠(dB) ≈ 0.5 × f(MHz) × 거리(cm) | 결합 변동 (f와 거리의 곱) | 약 0.5 dB/cm/MHz (연부조직 근사값) |\n- f를 MHz(= 백만 cycle/초 = cycle/μs)로, c를 mm/μs로 쓰면 λ(mm) = 1.54/f(MHz)로 단위가 깔끔하게 맞는다.\n- 감쇠의 0.5 dB/cm/MHz는 연부조직의 **근사적 경험값**이다. 주파수가 높을수록, 깊을수록 손실이 커진다는 방향 감각이 핵심이며, 상세 계산은 \"초음파 감쇠: 지수·로그로 읽기\" 주제에서 다룬다.\n~~~python\nfrom fractions import Fraction as F\nc = F(154, 100)                      # mm/μs\nfor f in [2, F(35, 10), 5, F(75, 10), 10]:\n    lam = c / f                      # 역변동: λ = c/f\n    print(f'f = {float(f):>4} MHz → λ = {float(lam):.3f} mm')\nassert c / 5 == F(308, 1000) and c / 10 == (c / 5) / 2   # f 2배 → λ 1/2배\n~~~\n\n## 6. 데이터로 변동 종류 판별\n~~~python\nfrom fractions import Fraction as F\ndata_a = [(1, 12), (2, 6), (3, 4), (4, 3)]\ndata_b = [(1, 2.5), (2, 5.0), (4, 10.0), (6, 15.0)]\nfor name, d in [('A', data_a), ('B', data_b)]:\n    ratios = {F(y).limit_denominator() / x for x, y in d}\n    prods = {F(y).limit_denominator() * x for x, y in d}\n    kind = 'direct (y/x 일정)' if len(ratios) == 1 else ('inverse (xy 일정)' if len(prods) == 1 else 'neither')\n    print(name, '→', kind)\nassert len({x * y for x, y in data_a}) == 1\n~~~\n- 판별 규칙: y/x가 일정하면 직접 변동, xy가 일정하면 역변동. 둘 다 아니면 일차(절편 있음)·이차·지수 등 다른 모델을 의심한다.\n\n## 7. 흔한 실수와 함정\n- **역변동인데 k = y/x로 계산**: \"inversely\"를 보면 k = xy. 단어를 식으로 번역하는 ① 단계를 건너뛰면 생긴다.\n- **절편 있는 일차함수를 직접 변동으로 착각**: y = 3x + 2는 원점을 지나지 않는다. \"x가 2배 → y가 2배\"가 성립하지 않는다.\n- **\"제곱에 반비례\"에서 제곱 누락**: k/y를 쓰면 배율이 완전히 달라진다(2배 → 1/2배 vs 1/4배).\n- **기울기 해석에서 단위 누락**: \"기울기 18\"이 아니라 \"건당 18달러\"처럼 단위를 붙여 해석한다.\n- **역변동을 선형 감소로 상상**: f를 2배 하면 λ가 \"같은 양만큼\" 줄지 않고 **절반**이 된다.\n\n> 메타인지 포인트: 변동 문제를 \"공식에 대입\"으로만 풀었다면, 배율 질문(2배 하면? 절반으로 하면?)에 식 없이 답할 수 있는지 점검하라. 초음파 물리 시험의 비례·반비례 판단 문항은 대부분 계산이 아니라 이 배율 감각을 묻는다.",
 "sum": "일차 모델 y = mx + b에서 기울기 m은 단위가 붙은 변화율, b는 x = 0일 때의 시작값으로 해석한다. 변동 문장은 k를 넣은 식(direct y = kx, inverse y = k/x, joint z = kxy, combined z = kx/y²)으로 번역한 뒤 한 세트의 값으로 k를 구해 푼다. 초음파의 λ = c/f는 역변동, 깊이 d = (c/2)t는 직접 변동, 감쇠 ≈ 0.5·f·거리는 결합 변동의 예다.",
 "terms": [
  {
   "en": "linear model",
   "ko": "일차 모델",
   "d": "일정한 변화율을 가정한 y = mx + b 형태의 모델"
  },
  {
   "en": "initial value",
   "ko": "시작값(초깃값)",
   "d": "x = 0일 때의 y값. 모델에서 y절편의 해석"
  },
  {
   "en": "varies directly as",
   "ko": "~에 정비례한다",
   "d": "y = kx. \"is directly proportional to\"와 같은 뜻"
  },
  {
   "en": "varies inversely as",
   "ko": "~에 반비례한다",
   "d": "y = k/x. \"is inversely proportional to\"와 같은 뜻"
  },
  {
   "en": "varies jointly as",
   "ko": "~의 곱에 비례한다",
   "d": "z = kxy. 두 개 이상의 양의 곱에 정비례"
  },
  {
   "en": "combined variation",
   "ko": "결합 변동",
   "d": "정비례와 반비례가 섞인 관계. 예: z = kx/y²"
  },
  {
   "en": "constant of variation",
   "ko": "비례상수",
   "d": "k. \"constant of proportionality\"라고도 함"
  },
  {
   "en": "extrapolation",
   "ko": "외삽",
   "d": "데이터 범위 밖을 모델로 예측하는 것. 오차가 커질 수 있음"
  },
  {
   "en": "practical domain",
   "ko": "실제 정의역",
   "d": "응용 문제에서 의미가 있는 입력의 범위(예: 개수는 0 이상의 정수)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "y varies directly as x, and y = 12 when x = 4. Find y when x = 10.",
   "steps": [
    "① y = kx",
    "② 12 = 4k → k = 3",
    "③ y = 3x",
    "④ x = 10 → y = 30",
    "⑤ 배율 검산: x가 2.5배 → y도 2.5배: 12 × 2.5 = 30 ✓"
   ],
   "ans": "y = 30",
   "py": "from fractions import Fraction as F\nk = F(12, 4)\ny = k * 10\nassert y == 30 and F(12) * F(10, 4) == y\nprint('k =', k, ', y =', y)"
  },
  {
   "lvl": 2,
   "q": "In soft tissue the speed of sound is 1540 m/s (1.54 mm/μs). Using λ = c/f, find the wavelength for a 5 MHz transducer and for a 10 MHz transducer. Give answers in mm to three decimal places.",
   "steps": [
    "① λ = c/f, 단위: mm/μs ÷ (cycle/μs) = mm",
    "② 5 MHz: λ = 1.54/5 = 0.308 mm",
    "③ 10 MHz: λ = 1.54/10 = 0.154 mm",
    "④ f 2배 → λ 1/2배 (역변동) ✓"
   ],
   "ans": "5 MHz: 0.308 mm, 10 MHz: 0.154 mm",
   "py": "from fractions import Fraction as F\nc = F(154, 100)\nlam5, lam10 = c / 5, c / 10\nassert lam5 == F(308, 1000) and lam10 == F(154, 1000)\nassert lam10 == lam5 / 2\nprint('5 MHz:', float(lam5), 'mm, 10 MHz:', float(lam10), 'mm')"
  },
  {
   "lvl": 2,
   "q": "Approximate model: attenuation in soft tissue (dB) varies jointly as the frequency f (MHz) and the path length L (cm), with k ≈ 0.5 dB/(cm·MHz). Find the attenuation for a 3 MHz beam over an 8 cm path. Then find how the attenuation changes if the frequency is doubled.",
   "steps": [
    "① 결합 변동: A = k·f·L",
    "② A = 0.5 × 3 × 8 = 12 dB",
    "③ f 2배(6 MHz): A = 0.5 × 6 × 8 = 24 dB → 2배",
    "④ 0.5는 연부조직 근사값임을 기억"
   ],
   "ans": "약 12 dB; 주파수 2배 → 약 24 dB(2배)",
   "py": "import math\nA = lambda f, L, k=0.5: k * f * L\nassert math.isclose(A(3, 8), 12.0)\nassert math.isclose(A(6, 8), 2 * A(3, 8))\nprint('3 MHz, 8 cm:', A(3, 8), 'dB / 6 MHz:', A(6, 8), 'dB')"
  },
  {
   "lvl": 2,
   "q": "(가상의 수치) A clinic's monthly imaging cost is modeled by C(n) = 18n + 2400 dollars, where n is the number of exams. Interpret the slope and the C-intercept, and find n when C = 6000.",
   "steps": [
    "① 기울기 18: 검사 1건당 비용 18달러 증가 (dollars per exam)",
    "② 절편 2400: 검사가 0건이어도 드는 월 고정비",
    "③ 6000 = 18n + 2400 → 18n = 3600",
    "④ n = 200"
   ],
   "ans": "slope = $18 per exam, intercept = $2400 fixed cost; n = 200",
   "py": "C = lambda n: 18 * n + 2400\nn = (6000 - 2400) / 18\nassert n == 200 and C(200) == 6000\nprint('n =', int(n))"
  },
  {
   "lvl": 3,
   "q": "z varies directly as x and inversely as the square of y. When x = 3 and y = 2, z = 6. Find z when x = 5 and y = 4.",
   "steps": [
    "① z = kx/y²",
    "② 6 = k·3/4 → k = 8",
    "③ z = 8x/y²",
    "④ z = 8·5/16 = 2.5",
    "⑤ 배율 검산: 6 × (5/3) × (2/4)² = 2.5 ✓"
   ],
   "ans": "z = 2.5",
   "py": "from fractions import Fraction as F\nk = F(6) * 2 ** 2 / 3\nz = k * 5 / F(4) ** 2\nassert k == 8 and z == F(5, 2)\nassert F(6) * F(5, 3) * F(2, 4) ** 2 == z\nprint('k =', k, ', z =', float(z))"
  },
  {
   "lvl": 3,
   "q": "(가상의 수치) An ultrasound machine bought for $120,000 depreciates linearly to $20,000 after 10 years. Write a linear model V(t) for its value after t years, and find when its value will be $50,000.",
   "steps": [
    "① 두 점 (0, 120000), (10, 20000)",
    "② m = (20000 − 120000)/10 = −10000 달러/년",
    "③ V(t) = −10000t + 120000",
    "④ 50000 = −10000t + 120000 → t = 7",
    "⑤ 실제 정의역 0 ≤ t ≤ 10 (t = 12면 음수 → 외삽 주의)"
   ],
   "ans": "V(t) = 120000 − 10000t; t = 7 years",
   "py": "m = (20000 - 120000) / (10 - 0)\nV = lambda t: m * t + 120000\nt = (50000 - 120000) / m\nassert m == -10000 and t == 7 and V(7) == 50000\nprint('V(t) =', int(m), 't + 120000, t =', t)"
  }
 ],
 "traps": [
  {
   "wrong": "y는 x에 반비례하고 x = 2일 때 y = 6 → k = y/x = 3 → x = 6이면 y = 3·6 = 18",
   "why": "반비례(inverse)인데 정비례 공식으로 k를 구했다. 반비례면 xy가 일정하다",
   "fix": "k = xy = 12 → y = 12/x → x = 6이면 y = 2",
   "py": "from fractions import Fraction as F\nk = 2 * 6\nassert F(k, 6) == 2\nprint('y =', F(k, 6))"
  },
  {
   "wrong": "y = 3x + 2 는 y가 x에 정비례하는 관계다(직선이니까)",
   "why": "정비례는 y/x가 일정하고 원점을 지나야 한다. x = 1 → y = 5, x = 2 → y = 8이라 2배가 아니다",
   "fix": "y = 3x + 2는 일차함수이지만 직접 변동이 아니다. 직접 변동은 y = kx 꼴(절편 0)"
  },
  {
   "wrong": "z가 y의 제곱에 반비례 → z = k/y. y를 2배 하면 z는 1/2배",
   "why": "\"the square of y\"를 빠뜨렸다",
   "fix": "z = k/y² → y를 2배 하면 z는 1/4배",
   "py": "from fractions import Fraction as F\nz = lambda y, k=1: F(k) / y ** 2\nassert z(4) / z(2) == F(1, 4)\nprint('y 2배 → z 배율', z(4) / z(2))"
  },
  {
   "wrong": "C(n) = 18n + 2400 에서 기울기 18은 \"검사 18건을 하면 드는 비용\"이다",
   "why": "기울기는 총량이 아니라 변화율이다. 단위(달러/건)를 붙이지 않아 해석이 엉켰다",
   "fix": "기울기 18 = 검사 1건이 늘 때 비용이 18달러 늘어남. 18건이면 비용은 18·18 + 2400 = 2724달러"
  }
 ],
 "essay": {
  "q": "일차 모델과 변동 모델(직접·역·결합)의 차이를 설명하고, 초음파 공식에서 각 관계가 어떻게 나타나는지 배율 관점으로 예를 들어 서술하라.",
  "intro": "일차 모델은 일정한 변화율로 양이 더해지는 관계이고, 변동 모델은 비율이나 곱이 일정한 관계여서 \"몇 배가 되는가\"로 해석한다.",
  "body": [
   "y = mx + b에서 m은 단위가 붙은 변화율, b는 시작값이다. 절편이 0이 아니면 x를 2배 해도 y는 2배가 되지 않는다.",
   "직접 변동 y = kx는 y/x가 일정하고 원점을 지나는 직선이며, 역변동 y = k/x는 xy가 일정해 x를 2배 하면 y가 절반이 된다. 결합 변동은 z = kxy처럼 여러 양의 곱에 비례한다.",
   "초음파에서 깊이 d = (c/2)t는 왕복 시간에 정비례하고, 파장 λ = c/f는 주파수에 반비례해 5 MHz에서 0.308 mm, 10 MHz에서 0.154 mm가 된다.",
   "연부조직 감쇠는 근사적으로 0.5 dB/cm/MHz × f × 거리라는 결합 변동으로 볼 수 있어, 주파수나 거리를 2배 하면 dB 손실도 2배가 된다.",
   "풀이는 영어 문장을 k가 들어간 식으로 번역하고 k를 구한 뒤, 배율 검산으로 답을 확인한다."
  ],
  "concl": "변동 모델의 핵심은 공식 대입보다 배율 감각이며, 이것이 초음파 물리의 비례·반비례 판단 문제를 계산 없이 푸는 바탕이 된다.",
  "kw": [
   "linear model",
   "rate of change",
   "direct variation",
   "inverse variation",
   "joint",
   "constant of variation",
   "λ = c/f",
   "배율"
  ]
 },
 "rel": [
  "fn-lines",
  "pe-inverse-square-models",
  "el-sono-physics-math"
 ],
 "runs": [
  "f =  2.0 MHz → λ = 0.770 mm\nf =  3.5 MHz → λ = 0.440 mm\nf =  5.0 MHz → λ = 0.308 mm\nf =  7.5 MHz → λ = 0.205 mm\nf = 10.0 MHz → λ = 0.154 mm",
  "A → inverse (xy 일정)\nB → direct (y/x 일정)"
 ]
},
{
 "id": "fn-transformations",
 "s": "fn",
 "area": "직선·모델·그래프",
 "title": "그래프 변환: 이동·대칭·늘림",
 "kw": [
  "vertical shift",
  "horizontal shift",
  "reflection",
  "vertical stretch",
  "horizontal compression",
  "y = a·f(b(x − h)) + k",
  "order of transformations"
 ],
 "cues": [
  [
   "g(x) = f(x − 3)의 그래프가 오른쪽으로 3만큼 이동하는 이유는? (왜 \"−3\"인데 오른쪽인가)",
   "g의 x에서의 값은 f의 x − 3에서의 값과 같다. f가 x = 0에서 하던 일을 g는 x − 3 = 0, 즉 x = 3에서 한다. 같은 출력이 3만큼 늦게(오른쪽에서) 나타나므로 그래프가 오른쪽으로 이동한다. 괄호 안(입력) 변환은 직관과 반대로 작용한다."
  ],
  [
   "f 위의 점 (x, y)는 g(x) = a·f(b(x − h)) + k의 그래프에서 어느 점으로 가나?",
   "입력 쪽은 b(X − h) = x를 풀어 X = x/b + h, 출력 쪽은 Y = a·y + k이다. 즉 (x, y) → (x/b + h, a·y + k). 출력은 \"곱하고 더하는\" 순서, 입력은 그 역연산이라 \"나누고 더하는\" 순서가 된다."
  ],
  [
   "y = f(2x − 6) 같은 식을 해석할 때 첫 수는?",
   "괄호 안에서 x의 계수를 먼저 묶는다: f(2x − 6) = f(2(x − 3)). 그러면 수평 압축(1/2배)과 오른쪽 3 이동으로 읽힌다. 묶지 않고 \"오른쪽 6\"으로 읽는 것이 가장 흔한 실수다."
  ],
  [
   "y = 2f(x) + 3에서 늘림과 이동 중 무엇을 먼저 적용해야 하고, 순서를 바꾸면 어떻게 되나?",
   "출력에 대한 연산 순서는 계산 순서와 같다: f(x)에 먼저 2를 곱하고 그다음 3을 더한다. 점 (1, 1)은 (1, 5)로 간다. 이동을 먼저 하면 2(f(x) + 3) = 2f(x) + 6이 되어 (1, 8)로 가므로 다른 그래프다."
  ],
  [
   "−f(x)와 f(−x)는 각각 어떤 대칭이고, 어떻게 구별해 기억하나?",
   "−f(x)는 출력의 부호를 바꾸므로 x축에 대한 대칭(reflection across the x-axis)이고, f(−x)는 입력의 부호를 바꾸므로 y축에 대한 대칭이다. \"마이너스가 붙은 쪽의 좌표가 바뀐다\": 바깥이면 y, 안쪽이면 x."
  ],
  [
   "이차함수 꼭짓점형 y = a(x − h)² + k를 변환으로 읽으면?",
   "y = x²를 오른쪽으로 h, 위로 k만큼 이동하고 a배 수직 늘림(a < 0이면 x축 대칭 포함)한 그래프이다. 그래서 꼭짓점이 바로 (h, k)로 읽히고, a의 부호가 위·아래로 열림을 정한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 기본 함수 하나를 알면 변환으로 수십 개의 그래프를 그릴 수 있다. 일반형은 **y = a·f(b(x − h)) + k**.\n- **바깥(출력, y) 변환은 직관대로**: + k는 위로, a는 세로 a배.\n- **안쪽(입력, x) 변환은 직관과 반대**: x − h는 오른쪽으로 h, b는 가로 1/b배.\n- 미국 교재 지시어: \"Describe the transformations\", \"Graph using transformations of the parent function\", \"Write an equation for the graph\". 답은 shift / reflect / stretch / compress 단어로 쓴다.\n\n## 2. 원리: 왜 안쪽은 반대인가\n- g(x) = f(x − 3)에서 g(3) = f(0), g(5) = f(2). f가 x에서 하던 일을 g는 x + 3에서 한다 → 오른쪽 이동.\n- g(x) = f(2x)에서 g(1) = f(2), g(2) = f(4). f가 x에서 하던 일을 g는 x/2에서 한다 → 가로 1/2배 압축.\n- 정리하면 **출력 변환은 y에 그 연산을 하고, 입력 변환은 x에 그 역연산을 한다**.\n| 식 | 효과 | 점 (x, y)의 이동 |\n|---|---|---|\n| f(x) + k | 위로 k (k < 0이면 아래) | (x, y + k) |\n| f(x − h) | 오른쪽으로 h (h < 0이면 왼쪽) | (x + h, y) |\n| −f(x) | x축 대칭 | (x, −y) |\n| f(−x) | y축 대칭 | (−x, y) |\n| a·f(x), a > 1 | 세로 늘림 a배 (0 < a < 1이면 압축) | (x, a·y) |\n| f(bx), b > 1 | 가로 압축 1/b배 (0 < b < 1이면 늘림) | (x/b, y) |\n\n## 3. 순서와 점 옮기기 절차\n~~~text\n예: y = −2f(x + 1) − 3, 점 (2, 4)가 f 위에 있음\n[입력] 괄호 안 = 원래 x : x + 1 = 2 → x = 1\n[출력] 계산 순서대로   : 4 → ×(−2) → −8 → −3 → −11\n결과 점 (1, −11)\n\n예: y = f(2x − 6)\n① 계수 묶기 : f(2(x − 3))\n② 읽기     : 가로 1/2배 압축, 오른쪽 3\n③ 점 (4, 5) : 2x − 6 = 4 → x = 5 → (5, 5)\n~~~\n- 점 옮기기는 **\"괄호 안 = 원래 x\"를 풀기**가 가장 안전하다. 순서를 외우지 않아도 항상 맞는다.\n- 말로 기술할 때 권장 순서: ① 가로 늘림·대칭(b) ② 가로 이동(h) ③ 세로 늘림·대칭(a) ④ 세로 이동(k). b를 묶지 않고 이동을 먼저 하면 h가 틀어진다.\n\n### 예: √x에서 g(x) = −2√(x − 1) + 3\n| √x 위의 점 | 오른쪽 1 | ×(−2) | 위로 3 |\n|---|---|---|---|\n| (0, 0) | (1, 0) | (1, 0) | (1, 3) |\n| (1, 1) | (2, 1) | (2, −2) | (2, 1) |\n| (4, 2) | (5, 2) | (5, −4) | (5, −1) |\n- 정의역 [1, ∞), 치역 (−∞, 3]. 기준점(시작점)이 (0, 0) → (1, 3)으로 갔고, 음의 a 때문에 아래로 뻗는다.\n\n### 그래프를 보고 식 쓰기 (Write an equation for the graph)\n~~~text\n① 모양으로 기본 함수 고르기 : V자 → 절댓값, U자 → x², 반쪽 곡선 → √x\n② 기준점(꼭짓점·시작점) 위치 → h, k   예: 꼭짓점 (2, 5) → (x − 2), + 5\n③ 열린 방향 → a의 부호            예: 아래로 열린 V → a < 0\n④ 기준점에서 1칸 옆 점으로 a 크기 결정\n   꼭짓점 (2, 5)에서 x = 3일 때 y = 3 → 5 + a·1 = 3 → a = −2\n⑤ 식: y = −2·(절댓값 (x − 2)) + 5, 다른 점 하나로 검산\n~~~\n- ④에서 \"기준점에서 x로 1칸 갔을 때 y가 몇 칸 변했나\"가 바로 a다(기본 함수가 기준점에서 1칸 가면 1 변하는 x², 절댓값, √x에 해당).\n- 가로 늘림 b와 세로 늘림 a는 그래프만 보고 구별하기 어려운 경우가 많다. 예: √(4x) = 2√x. 시험에서는 보통 세로 늘림 a로 답하도록 요구한다.\n\n### 변환과 정의역·치역\n| 변환 | 정의역에 미치는 영향 | 치역에 미치는 영향 |\n|---|---|---|\n| 수평 이동 h | h만큼 이동 | 변화 없음 |\n| 수직 이동 k | 변화 없음 | k만큼 이동 |\n| x축 대칭 (a < 0) | 변화 없음 | 위아래 뒤집힘 |\n| y축 대칭 | 좌우 뒤집힘 | 변화 없음 |\n- 그래서 \"정의역은 입력 변환(h, b)만, 치역은 출력 변환(a, k)만 본다\"고 정리하면 √x, 1/x 변환의 정의역·치역 문제를 계산 없이 푼다.\n\n## 4. 파이썬으로 검산\n~~~python\nimport math\nf = math.sqrt\ng = lambda x: -2 * f(x - 1) + 3\na, b, h, k = -2, 1, 1, 3\nmove = lambda x, y: (x / b + h, a * y + k)\nfor x, y in [(0, 0), (1, 1), (4, 2), (9, 3)]:\n    X, Y = move(x, y)\n    assert math.isclose(g(X), Y)\n    print((x, y), '→', (X, Y))\n~~~\n~~~python\n# 순서 함정: 2f(x) + 3 과 2(f(x) + 3)\nf = lambda x: x * x\nright = lambda x: 2 * f(x) + 3\nwrong = lambda x: 2 * (f(x) + 3)\nprint('x=1:', right(1), 'vs', wrong(1))\nassert right(1) == 5 and wrong(1) == 8\n~~~\n\n## 5. 흔한 실수와 함정\n- **f(x − 3)을 왼쪽 이동으로 읽음**: 괄호 안 부호는 반대. x − 3 = 0이 되는 x = 3이 새 기준점.\n- **계수를 묶지 않음**: f(2x − 6)을 \"오른쪽 6\"으로 읽는다. 실제로는 f(2(x − 3)) → 오른쪽 3.\n- **세로 이동과 늘림의 순서 뒤집기**: 2f(x) + 3에서 점의 y는 \"×2 후 +3\". 반대로 하면 +6이 된다.\n- **−f(x)와 f(−x) 혼동**: √(−x)는 y축 대칭(정의역 (−∞, 0]), −√x는 x축 대칭(치역 (−∞, 0]).\n- **가로 늘림 배율 거꾸로**: f(2x)는 가로 2배가 아니라 **1/2배 압축**이다. f(x/2)가 가로 2배 늘림.\n\n## 6. 응용 맥락\n- 신호를 시간 축으로 t₀만큼 늦추면 s(t − t₀) — **수평 이동**이다. 수신 에코가 늦게 도착하는 것을 그래프로 보면 같은 모양이 오른쪽으로 밀린 것이다.\n- 신호 진폭을 a배 키우는 증폭은 a·s(t) — **세로 늘림**이다(초음파 장비의 gain을 개념적으로 이렇게 볼 수 있음. dB 단위 계산은 \"로그 척도: 데시벨과 비율\" 주제).\n- 이차함수 꼭짓점형 a(x − h)² + k의 해석은 \"이차함수: 표준형·꼭짓점·최대최소\" 주제로 이어진다.\n\n> 메타인지 포인트: 변환 순서를 \"외웠다\"고 느낀다면, 낯선 식 하나(예: y = −3f(−x + 1) + 4)에 점 하나를 옮겨 보라. \"괄호 안 = 원래 x\"로 풀어서 바로 답이 나오면 원리를 이해한 것이고, 순서 목록을 떠올리느라 멈춘다면 아직 암기 단계다.",
 "sum": "그래프 변환 y = a·f(b(x − h)) + k에서 바깥(출력) 변환은 직관대로 y에 적용되고(×a 후 +k), 안쪽(입력) 변환은 역연산으로 x에 적용된다(x − h는 오른쪽 h, b는 가로 1/b배). 점 (x, y)는 (x/b + h, a·y + k)로 이동하며, f(2x − 6)처럼 계수를 먼저 묶어야 이동량을 바르게 읽는다. −f(x)는 x축 대칭, f(−x)는 y축 대칭이다.",
 "terms": [
  {
   "en": "parent function",
   "ko": "기본 함수(부모 함수)",
   "d": "변환의 출발점이 되는 x², √x, 절댓값 x 등"
  },
  {
   "en": "vertical shift",
   "ko": "수직 이동",
   "d": "f(x) + k. \"shifted up/down k units\""
  },
  {
   "en": "horizontal shift",
   "ko": "수평 이동",
   "d": "f(x − h). \"shifted right/left h units\""
  },
  {
   "en": "reflection across the x-axis",
   "ko": "x축 대칭",
   "d": "−f(x). \"reflected over the x-axis\"라고도 함"
  },
  {
   "en": "reflection across the y-axis",
   "ko": "y축 대칭",
   "d": "f(−x)"
  },
  {
   "en": "vertical stretch / compression",
   "ko": "세로 늘림 / 압축",
   "d": "a·f(x). \"stretched vertically by a factor of 2\""
  },
  {
   "en": "horizontal stretch / compression",
   "ko": "가로 늘림 / 압축",
   "d": "f(bx). b > 1이면 compression by a factor of 1/b"
  },
  {
   "en": "by a factor of",
   "ko": "~배로",
   "d": "늘림·압축의 배율을 말하는 표현"
  },
  {
   "en": "key point",
   "ko": "기준점",
   "d": "그래프를 옮길 때 추적하는 점. 예: √x의 (0, 0), (1, 1), (4, 2)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Describe how the graph of g(x) = (x + 3)² − 4 is obtained from the graph of f(x) = x², and give the vertex.",
   "steps": [
    "① x + 3 = x − (−3) → 왼쪽으로 3",
    "② − 4 → 아래로 4",
    "③ 꼭짓점 (0, 0) → (−3, −4)"
   ],
   "ans": "shift left 3, down 4; vertex (−3, −4)",
   "py": "f = lambda x: x * x\ng = lambda x: (x + 3) ** 2 - 4\nassert all(g(x - 3) == f(x) - 4 for x in range(-5, 6))\nassert min(range(-10, 11), key=g) == -3 and g(-3) == -4\nprint('vertex:', (-3, g(-3)))"
  },
  {
   "lvl": 2,
   "q": "Graph g(x) = −2√(x − 1) + 3 using the key points (0, 0), (1, 1), (4, 2) of y = √x. Give the new points, the domain, and the range in interval notation.",
   "steps": [
    "① 오른쪽 1: (1, 0), (2, 1), (5, 2)",
    "② ×(−2): (1, 0), (2, −2), (5, −4)",
    "③ 위로 3: (1, 3), (2, 1), (5, −1)",
    "④ 정의역 [1, ∞), 치역 (−∞, 3]"
   ],
   "ans": "(1, 3), (2, 1), (5, −1); domain [1, ∞), range (−∞, 3]",
   "py": "import math\ng = lambda x: -2 * math.sqrt(x - 1) + 3\npts = [(1, 3), (2, 1), (5, -1)]\nassert all(math.isclose(g(x), y) for x, y in pts)\nassert all(g(x) <= 3 for x in [1, 1.5, 10, 100])\nprint('points:', pts)"
  },
  {
   "lvl": 2,
   "q": "The point (4, 5) is on the graph of y = f(x). Find the corresponding point on the graph of y = f(2x − 6).",
   "steps": [
    "① 괄호 안 = 원래 x: 2x − 6 = 4",
    "② x = 5",
    "③ 출력 변환 없음 → y = 5",
    "④ 해석: f(2(x − 3)) → 가로 1/2배 후 오른쪽 3: 4/2 + 3 = 5 ✓"
   ],
   "ans": "(5, 5)",
   "py": "f = lambda x: x * x - 11      # f(4) = 5 인 예시 함수\nassert f(4) == 5\ng = lambda x: f(2 * x - 6)\nx = (4 + 6) / 2\nassert x == 5 and g(x) == 5 and 4 / 2 + 3 == x\nprint('point:', (x, g(x)))"
  },
  {
   "lvl": 2,
   "q": "Write an equation for the function whose graph is the graph of f(x) = |x| reflected across the x-axis, shifted right 2 units, and shifted up 5 units.",
   "steps": [
    "① x축 대칭: −|x|",
    "② 오른쪽 2: −|x − 2|",
    "③ 위로 5: −|x − 2| + 5",
    "④ 꼭짓점 (2, 5), 아래로 열린 V"
   ],
   "ans": "g(x) = −|x − 2| + 5",
   "py": "g = lambda x: -abs(x - 2) + 5\nassert g(2) == 5 and g(0) == 3 and g(4) == 3\nassert max(g(x) for x in range(-10, 11)) == 5\nprint('vertex (2, 5), g(0) =', g(0))"
  },
  {
   "lvl": 3,
   "q": "The point (2, −3) is on the graph of y = f(x). Find the corresponding point on the graph of y = −3f(−x + 1) + 4.",
   "steps": [
    "① 괄호 안 = 원래 x: −x + 1 = 2 → x = −1",
    "② 출력: −3 → ×(−3) = 9 → +4 = 13",
    "③ 결과 (−1, 13)",
    "④ 검산: 예시 함수로 g(−1) 계산"
   ],
   "ans": "(−1, 13)",
   "py": "f = lambda x: x * x - 7       # f(2) = -3 인 예시 함수\nassert f(2) == -3\ng = lambda x: -3 * f(-x + 1) + 4\nassert g(-1) == 13\nprint('point:', (-1, g(-1)))"
  }
 ],
 "traps": [
  {
   "wrong": "g(x) = f(x − 3)은 f의 그래프를 왼쪽으로 3만큼 이동한 것",
   "why": "괄호 안(입력) 변환은 직관과 반대다. g(3) = f(0)이므로 f의 x = 0 점이 x = 3으로 간다",
   "fix": "오른쪽으로 3 이동"
  },
  {
   "wrong": "(4, 5)가 f 위에 있으면 y = f(2x − 6) 위의 점은 x좌표를 2로 나누고 6을 더한 (8, 5)",
   "why": "계수 2를 묶지 않고 이동량을 6으로 읽었다. f(2x − 6) = f(2(x − 3))이라 이동은 3이다",
   "fix": "2x − 6 = 4를 풀면 x = 5 → (5, 5). 또는 4/2 + 3 = 5",
   "py": "f = lambda x: x * x - 11\nassert f(2 * 5 - 6) == f(4) == 5\nassert f(2 * 8 - 6) != 5\nprint('(5, 5) 가 맞음')"
  },
  {
   "wrong": "y = 2f(x) + 3: 점 (1, 1)을 먼저 위로 3 → (1, 4), 그다음 2배 → (1, 8)",
   "why": "출력 변환의 순서를 뒤집었다. 2f(x) + 3은 f(x)에 2를 곱한 뒤 3을 더한다. (1, 8)은 2(f(x) + 3)의 점",
   "fix": "(1, 1) → ×2 → (1, 2) → +3 → (1, 5)"
  },
  {
   "wrong": "g(x) = √(−x)는 √x를 x축에 대해 뒤집은 그래프라 아래쪽으로 뻗는다",
   "why": "마이너스가 안쪽(입력)에 있으므로 y축 대칭이다. x축 대칭은 −√x",
   "fix": "√(−x)는 y축 대칭: 정의역 (−∞, 0], 치역 [0, ∞), 왼쪽 위로 뻗음",
   "py": "import math\ng = lambda x: math.sqrt(-x)\nassert g(-4) == 2 and g(0) == 0\nprint('g(-4) =', g(-4), '(위쪽, 왼편)')"
  }
 ],
 "essay": {
  "q": "그래프 변환 y = a·f(b(x − h)) + k에서 출력 변환과 입력 변환이 다르게 작용하는 원리를 설명하고, 점을 옮기는 안전한 절차를 예와 함께 제시하라.",
  "intro": "그래프 변환은 출력 y에 하는 연산과 입력 x에 하는 연산으로 나뉘며, 입력 변환이 직관과 반대로 보이는 이유는 같은 출력이 나타나는 x 위치를 거꾸로 찾아야 하기 때문이다.",
  "body": [
   "출력 변환 a·f(x) + k는 y값에 직접 a를 곱하고 k를 더하므로 세로 늘림·대칭·이동이 직관대로 일어난다.",
   "입력 변환 f(b(x − h))에서는 f가 x에서 하던 일을 g가 x/b + h에서 한다. 그래서 x − h는 오른쪽 이동, b > 1은 가로 압축이 된다.",
   "f(2x − 6)처럼 계수가 있으면 먼저 f(2(x − 3))로 묶어야 이동량 3을 바르게 읽는다.",
   "점 (x, y)를 옮길 때는 \"괄호 안 = 원래 x\"를 풀어 새 x를 구하고, y에는 계산 순서대로 ×a, +k를 적용한다. 예: (2, −3)은 y = −3f(−x + 1) + 4에서 (−1, 13)으로 간다."
  ],
  "concl": "변환 순서를 암기하기보다 입력·출력의 역할을 이해하면 낯선 식에서도 점 하나로 검증할 수 있고, 이 원리가 꼭짓점형 이차함수와 지수·로그 그래프 변환으로 그대로 이어진다.",
  "kw": [
   "shift",
   "reflection",
   "stretch",
   "compression",
   "horizontal",
   "vertical",
   "key point",
   "괄호 안"
  ]
 },
 "rel": [
  "fn-parent-symmetry",
  "pe-quadratic-functions",
  "el-exponential-functions"
 ],
 "runs": [
  "(0, 0) → (1.0, 3)\n(1, 1) → (2.0, 1)\n(4, 2) → (5.0, -1)\n(9, 3) → (10.0, -3)",
  "x=1: 5 vs 8"
 ]
},
{
 "id": "fn-parent-symmetry",
 "s": "fn",
 "area": "직선·모델·그래프",
 "title": "기본 함수 모음과 대칭·짝홀 함수",
 "kw": [
  "parent functions",
  "even function",
  "odd function",
  "symmetric with respect to the y-axis",
  "symmetric with respect to the origin",
  "f(−x)",
  "symmetric domain"
 ],
 "cues": [
  [
   "짝함수(even function) f(−x) = f(x)의 그래프가 y축 대칭인 이유는?",
   "(a, b)가 그래프 위에 있으면 f(−a) = f(a) = b이므로 (−a, b)도 그래프 위에 있다. 점 (a, b)와 (−a, b)는 y축에 대해 대칭이므로 그래프 전체가 y축 대칭이다."
  ],
  [
   "홀함수(odd function)가 x = 0에서 정의되면 반드시 원점을 지나는 이유는?",
   "홀함수는 f(−x) = −f(x)이므로 x = 0을 넣으면 f(0) = −f(0), 즉 2f(0) = 0이 되어 f(0) = 0이다. 그래서 0이 정의역에 있으면 그래프가 원점 (0, 0)을 지난다."
  ],
  [
   "함수가 짝·홀·둘 다 아님(neither) 중 무엇인지 판정하는 첫 수는?",
   "f(−x)를 계산해 정리한 뒤 f(x)와 같은지(even), −f(x)와 같은지(odd) 비교한다. 점 하나에서 같다고 결론 내리면 안 되며, 식 전체가 항등적으로 같아야 한다. 정의역이 원점에 대해 대칭인지도 확인한다."
  ],
  [
   "다항함수의 짝·홀을 지수로 빠르게 판정하는 규칙과 그 한계는?",
   "모든 항의 지수가 짝수이면(상수항은 x⁰이라 짝수) 짝함수, 모든 항의 지수가 홀수이면(상수항 없음) 홀함수, 섞이면 둘 다 아니다. 다항식에만 쓰는 지름길이라 √x, 유리함수, 절댓값 함수 등은 f(−x)를 직접 계산해야 한다."
  ],
  [
   "\"even function\"의 even은 무엇을 뜻하나? 짝수와 어떤 관계인가?",
   "함숫값이 짝수라는 뜻이 아니라 y축 대칭이라는 성질의 이름이다. x², x⁴처럼 짝수 거듭제곱이 대표적이라서 붙은 이름이고, odd도 x, x³처럼 홀수 거듭제곱에서 왔다. 절댓값 함수처럼 거듭제곱이 아니어도 짝함수일 수 있다."
  ],
  [
   "기본 함수 √x와 1/x의 정의역·치역은?",
   "√x는 정의역 [0, ∞), 치역 [0, ∞)이고 대칭이 없다(neither). 1/x는 정의역과 치역이 모두 (−∞, 0) ∪ (0, ∞)이고 홀함수(원점 대칭)이며 x = 0이 수직점근선, y = 0이 수평점근선이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **기본 함수(parent functions)**: 변환의 출발점이 되는 그래프 모양 10개 안팎. 모양·정의역·치역·대칭을 즉시 떠올릴 수 있어야 변환 문제와 정의역 문제가 빨라진다.\n- **짝함수(even)**: f(−x) = f(x) → y축 대칭. **홀함수(odd)**: f(−x) = −f(x) → 원점 대칭. 대부분의 함수는 **둘 다 아님(neither)**.\n- 판정의 첫 수는 항상 **f(−x)를 계산해 정리하기**.\n\n## 2. 기본 함수 모음\n| 이름 | 식 | 정의역 | 치역 | 대칭 |\n|---|---|---|---|---|\n| constant | f(x) = c | (−∞, ∞) | {c} | even |\n| identity (linear) | f(x) = x | (−∞, ∞) | (−∞, ∞) | odd |\n| square (quadratic) | f(x) = x² | (−∞, ∞) | [0, ∞) | even |\n| cube (cubic) | f(x) = x³ | (−∞, ∞) | (−∞, ∞) | odd |\n| square root | f(x) = √x | [0, ∞) | [0, ∞) | neither |\n| cube root | f(x) = ∛x | (−∞, ∞) | (−∞, ∞) | odd |\n| absolute value | f(x) = 절댓값 x | (−∞, ∞) | [0, ∞) | even |\n| reciprocal | f(x) = 1/x | x ≠ 0 | y ≠ 0 | odd |\n| reciprocal squared | f(x) = 1/x² | x ≠ 0 | (0, ∞) | even |\n| greatest integer | f(x) = ⟦x⟧ | (−∞, ∞) | 정수 전체 | neither |\n- 지수함수 b^x와 로그함수 logₐx도 기본 함수지만 \"지수함수와 그래프\", \"로그의 정의와 로그함수 그래프\" 주제에서 따로 다룬다.\n- 기억 요령: **기준점 세 개**로 모양을 고정한다. x²: (−1, 1), (0, 0), (1, 1). √x: (0, 0), (1, 1), (4, 2). 1/x: (1, 1), (−1, −1), 그리고 두 점근선.\n\n## 3. 대칭 판정\n| 대칭 | 대수 판정 | 그래프 의미 | 예 |\n|---|---|---|---|\n| y축 대칭 (even) | f(−x) = f(x) | 좌우 접어 겹침 | x⁴ − 3x², 절댓값 x |\n| 원점 대칭 (odd) | f(−x) = −f(x) | 180° 회전해 겹침 | x³ − 5x, 1/x |\n| x축 대칭 | (x, y)가 있으면 (x, −y)도 | 위아래 접어 겹침 | x = y² (함수 아님) |\n- x축 대칭인 그래프는 수직선 판정에 실패하므로 **함수가 될 수 없다**(f(x) = 0 하나만 예외).\n- 정의역이 원점에 대해 대칭이어야 짝·홀을 말할 수 있다. f(x) = x², x ≥ 0은 neither.\n~~~text\n판정 절차: f(x) = x/(x² + 1)\n① f(−x) = (−x)/((−x)² + 1)       ← −x를 괄호째 대입\n② 정리 = −x/(x² + 1)\n③ f(x)와 비교: 다름 → even 아님\n④ −f(x) = −x/(x² + 1)과 비교: 같음 → odd\n~~~\n\n### 다항식 지름길과 연산 규칙\n- 다항식: 지수가 모두 짝수(상수 포함) → even, 모두 홀수(상수 없음) → odd, 섞임 → neither.\n- 곱: even × even = even, odd × odd = even, even × odd = odd (부호 규칙 +·+ = +, −·− = +, +·− = − 와 같은 구조).\n- 합: odd + odd = odd, even + even = even, even + odd는 보통 neither.\n- 심화: 대칭 정의역의 모든 함수는 짝 부분 [f(x) + f(−x)]/2와 홀 부분 [f(x) − f(−x)]/2의 합으로 유일하게 쪼개진다.\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef classify(f, xs):\n    even = all(f(-x) == f(x) for x in xs)\n    odd = all(f(-x) == -f(x) for x in xs)\n    return 'even' if even else ('odd' if odd else 'neither')\n\nxs = [F(n, 3) for n in range(1, 13)]\ntests = {\n    'x^4 - 3x^2 + 1': lambda x: x**4 - 3*x**2 + 1,\n    'x^3 - 5x': lambda x: x**3 - 5*x,\n    'x^3 + 1': lambda x: x**3 + 1,\n    'x/(x^2 + 1)': lambda x: x / (x**2 + 1),\n    'x·abs(x)': lambda x: x * abs(x),\n}\nfor name, f in tests.items():\n    print(f'{name:<16}→ {classify(f, xs)}')\nassert classify(tests['x^3 + 1'], xs) == 'neither'\n~~~\n- 표본 점 검사는 \"neither\"를 반례로 증명할 수는 있지만 even·odd를 **증명**하지는 못한다. 증명은 위 판정 절차의 대수로 한다.\n~~~python\n# 짝 부분 + 홀 부분 분해: f(x) = x^3 + x^2 + 1\nf = lambda x: x**3 + x**2 + 1\nE = lambda x: (f(x) + f(-x)) / 2     # x^2 + 1\nO = lambda x: (f(x) - f(-x)) / 2     # x^3\nfor x in [-2, 1, 3]:\n    assert E(x) == x**2 + 1 and O(x) == x**3 and E(x) + O(x) == f(x)\nprint('짝 부분 x^2 + 1, 홀 부분 x^3 확인')\n~~~\n\n## 5. 흔한 실수와 함정\n- **상수항 무시**: x³ + 1을 \"x³이 홀수 차수니까 odd\"로 판정. 상수항 1은 x⁰(짝수 지수)이라 섞여서 neither.\n- **점 하나로 결론**: f(1) = f(−1)만 보고 even이라고 함. 식 전체(모든 x)에서 성립해야 한다.\n- **(−x)² 계산 실수**: (−x)² = x²인데 −x²로 쓰면 짝함수를 neither로 오판한다. −x는 **괄호째** 대입.\n- **홀함수 = x축 대칭으로 착각**: 홀함수는 원점 대칭이다. x축 대칭 그래프는 함수가 아니다.\n- **정의역 대칭 확인 누락**: √x는 정의역이 [0, ∞)라 f(−x)가 대부분 정의되지 않는다 → neither.\n\n## 6. 초음파 공식에서 만나는 기본 함수\n- 깊이와 왕복 시간 d = 0.77t (mm): identity형(직선, 직접 변동).\n- 파장과 주파수 λ = c/f: reciprocal형 1/x (f > 0 부분만 의미).\n- 세기와 거리의 역제곱 관계: reciprocal squared형 1/x². 상세는 \"반비례·역제곱 모델과 유리함수 응용\" 주제.\n- 깊이에 따른 세기 감소: 지수 감쇠형. 상세는 \"초음파 감쇠: 지수·로그로 읽기\" 주제.\n- 물리량은 대개 양수 구간(x > 0)만 쓰므로, 짝·홀 대칭보다 **그 구간에서의 모양(증가·감소, 점근선)**이 중요하다.\n\n> 메타인지 포인트: 기본 함수를 \"본 적 있다\"와 \"보지 않고 정의역·치역·대칭·기준점 세 개를 말할 수 있다\"는 다르다. 표를 가리고 10개를 적어 보는 자기 시험으로 점검하라. 짝·홀 판정은 f(−x)를 괄호째 대입했는지가 승부처다.",
 "sum": "기본 함수(x, x², x³, √x, ∛x, 절댓값 x, 1/x, 1/x², ⟦x⟧ 등)는 모양·정의역·치역·대칭을 기준점과 함께 기억해 변환의 출발점으로 쓴다. 짝함수는 f(−x) = f(x)로 y축 대칭, 홀함수는 f(−x) = −f(x)로 원점 대칭이며, 판정은 f(−x)를 괄호째 대입해 정리하는 것이 첫 수다. 다항식은 지수의 짝·홀로 빠르게 판정하되 상수항이 짝수 지수임에 주의한다.",
 "terms": [
  {
   "en": "parent function",
   "ko": "기본 함수",
   "d": "변환의 출발점이 되는 가장 단순한 형태의 함수"
  },
  {
   "en": "even function",
   "ko": "짝함수",
   "d": "f(−x) = f(x). 함숫값이 짝수라는 뜻이 아님"
  },
  {
   "en": "odd function",
   "ko": "홀함수",
   "d": "f(−x) = −f(x)"
  },
  {
   "en": "symmetric with respect to the y-axis",
   "ko": "y축에 대해 대칭",
   "d": "짝함수 그래프의 성질"
  },
  {
   "en": "symmetric with respect to the origin",
   "ko": "원점에 대해 대칭",
   "d": "홀함수 그래프의 성질. 180° 회전해도 같음"
  },
  {
   "en": "neither",
   "ko": "둘 다 아님",
   "d": "짝도 홀도 아닌 함수. 시험 선택지 \"even, odd, or neither\""
  },
  {
   "en": "reciprocal function",
   "ko": "역수 함수",
   "d": "f(x) = 1/x. ri-SIP-ro-kal로 발음"
  },
  {
   "en": "greatest integer function",
   "ko": "최대 정수 함수",
   "d": "⟦x⟧ 또는 floor. x 이하의 가장 큰 정수 — 계단 모양"
  },
  {
   "en": "cube root function",
   "ko": "세제곱근 함수",
   "d": "f(x) = ∛x. 모든 실수에서 정의되고 홀함수"
  },
  {
   "en": "asymptote",
   "ko": "점근선",
   "d": "그래프가 한없이 가까워지는 직선. AS-im-tote로 발음(p는 묵음)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Determine whether f(x) = x⁴ − 3x² + 1 is even, odd, or neither.",
   "steps": [
    "① f(−x) = (−x)⁴ − 3(−x)² + 1",
    "② = x⁴ − 3x² + 1 = f(x)",
    "③ (지름길) 지수 4, 2, 0 모두 짝수 → even"
   ],
   "ans": "even",
   "py": "from fractions import Fraction as F\nf = lambda x: x**4 - 3*x**2 + 1\nassert all(f(-x) == f(x) for x in [F(n, 7) for n in range(1, 30)])\nprint('even')"
  },
  {
   "lvl": 1,
   "q": "Determine whether g(x) = x³ − 5x is even, odd, or neither.",
   "steps": [
    "① g(−x) = (−x)³ − 5(−x) = −x³ + 5x",
    "② −g(x) = −(x³ − 5x) = −x³ + 5x",
    "③ g(−x) = −g(x) → odd"
   ],
   "ans": "odd",
   "py": "from fractions import Fraction as F\ng = lambda x: x**3 - 5*x\nassert all(g(-x) == -g(x) for x in [F(n, 5) for n in range(1, 30)])\nassert g(0) == 0\nprint('odd')"
  },
  {
   "lvl": 2,
   "q": "Determine whether h(x) = x³ + 1 is even, odd, or neither. Justify with a counterexample.",
   "steps": [
    "① h(−x) = −x³ + 1",
    "② h(x) = x³ + 1과 다름, −h(x) = −x³ − 1과도 다름",
    "③ 반례: h(1) = 2, h(−1) = 0 → h(−1) ≠ h(1), h(−1) ≠ −h(1)",
    "④ neither"
   ],
   "ans": "neither",
   "py": "h = lambda x: x**3 + 1\nassert h(-1) != h(1) and h(-1) != -h(1)\nprint('h(1) =', h(1), ', h(-1) =', h(-1), '→ neither')"
  },
  {
   "lvl": 2,
   "q": "Determine whether f(x) = x/(x² + 1) is even, odd, or neither.",
   "steps": [
    "① f(−x) = (−x)/((−x)² + 1) = −x/(x² + 1)",
    "② −f(x) = −x/(x² + 1)",
    "③ f(−x) = −f(x) → odd",
    "④ 정의역 (−∞, ∞)는 원점 대칭 ✓"
   ],
   "ans": "odd",
   "py": "from fractions import Fraction as F\nf = lambda x: x / (x**2 + 1)\nassert all(f(-x) == -f(x) for x in [F(n, 4) for n in range(-20, 21)])\nprint('odd')"
  },
  {
   "lvl": 2,
   "q": "The point (3, −7) is on the graph of y = f(x). Find another point on the graph if (a) f is even, (b) f is odd. (c) If f is odd and 0 is in its domain, find f(0).",
   "steps": [
    "① even: f(−3) = f(3) = −7 → (−3, −7)",
    "② odd: f(−3) = −f(3) = 7 → (−3, 7)",
    "③ odd이면 f(0) = −f(0) → f(0) = 0"
   ],
   "ans": "(a) (−3, −7) (b) (−3, 7) (c) f(0) = 0",
   "py": "even_f = lambda x: -7 * x * x / 9          # f(3) = -7 인 짝함수 예\nodd_f = lambda x: -7 * x ** 3 / 27          # f(3) = -7 인 홀함수 예\nassert even_f(3) == -7 and even_f(-3) == -7\nassert odd_f(3) == -7 and odd_f(-3) == 7 and odd_f(0) == 0\nprint('even:', (-3, even_f(-3)), ', odd:', (-3, odd_f(-3)))"
  },
  {
   "lvl": 3,
   "q": "Determine whether f(x) = x·|x| is even, odd, or neither, and describe its graph piece by piece.",
   "steps": [
    "① f(−x) = (−x)·|−x| = −x·|x| = −f(x) → odd",
    "② x ≥ 0: |x| = x → f(x) = x² (오른쪽은 포물선 오른쪽 반)",
    "③ x < 0: |x| = −x → f(x) = −x² (왼쪽은 뒤집힌 포물선 왼쪽 반)",
    "④ 원점 대칭 확인: (2, 4) ↔ (−2, −4)"
   ],
   "ans": "odd; x ≥ 0에서 y = x², x < 0에서 y = −x²",
   "py": "f = lambda x: x * abs(x)\nassert all(f(-x) == -f(x) for x in range(-10, 11))\nassert f(2) == 4 and f(-2) == -4\nassert all(f(x) == (x * x if x >= 0 else -x * x) for x in range(-10, 11))\nprint('odd, f(2) =', f(2), ', f(-2) =', f(-2))"
  }
 ],
 "traps": [
  {
   "wrong": "h(x) = x³ + 1 은 x³이 홀수 차수이므로 홀함수다",
   "why": "상수항 1은 x⁰, 즉 짝수 지수 항이다. 홀수 지수와 짝수 지수가 섞였으므로 홀함수가 아니다. h(0) = 1 ≠ 0이라 원점도 지나지 않는다",
   "fix": "neither (h(1) = 2, h(−1) = 0)"
  },
  {
   "wrong": "f(x) = x³ + x² − x 에서 f(1) = 1, f(−1) = 1 이므로 짝함수",
   "why": "점 하나에서 같다고 결론 냈다. 짝함수는 모든 x에서 f(−x) = f(x)여야 한다. f(2) = 10, f(−2) = −2",
   "fix": "f(−x) = −x³ + x² + x ≠ f(x), ≠ −f(x) → neither",
   "py": "f = lambda x: x**3 + x**2 - x\nassert f(1) == f(-1) == 1\nassert f(2) == 10 and f(-2) == -2\nprint('f(1) = f(-1) 이지만 f(2) =', f(2), ', f(-2) =', f(-2), '→ neither')"
  },
  {
   "wrong": "f(x) = x² + 4 → f(−x) = −x² + 4 이므로 f(−x) ≠ f(x), neither",
   "why": "(−x)²를 −x²로 계산했다. −x를 괄호째 대입하지 않아 부호를 잘못 처리했다",
   "fix": "f(−x) = (−x)² + 4 = x² + 4 = f(x) → even"
  },
  {
   "wrong": "홀함수의 그래프는 x축에 대해 대칭이다",
   "why": "홀함수는 (a, b)와 (−a, −b)가 함께 있는 원점 대칭이다. x축 대칭 그래프는 한 x에 y가 두 개라 함수가 아니다",
   "fix": "홀함수 = 원점 대칭(180° 회전 대칭), 짝함수 = y축 대칭"
  }
 ],
 "essay": {
  "q": "짝함수와 홀함수의 대수적 정의와 그래프 대칭의 관계를 설명하고, 판정 절차와 흔한 오판 유형을 예와 함께 서술하라.",
  "intro": "짝함수와 홀함수는 입력의 부호를 바꿨을 때 출력이 어떻게 반응하는지로 정의되며, 그 반응이 그래프의 y축 대칭과 원점 대칭으로 나타난다.",
  "body": [
   "f(−x) = f(x)이면 (a, b)와 (−a, b)가 함께 그래프 위에 있어 y축 대칭이고, f(−x) = −f(x)이면 (a, b)와 (−a, −b)가 함께 있어 원점 대칭이다. 홀함수가 0에서 정의되면 f(0) = 0이다.",
   "판정은 −x를 괄호째 대입해 f(−x)를 정리한 뒤 f(x), −f(x)와 비교한다. 예를 들어 x/(x² + 1)은 f(−x) = −f(x)라 홀함수다. 정의역이 원점에 대해 대칭인지도 확인한다.",
   "다항식은 지수가 모두 짝수면 짝함수, 모두 홀수면 홀함수라는 지름길이 있지만, 상수항이 짝수 지수라는 점을 놓치면 x³ + 1을 홀함수로 오판한다.",
   "점 하나에서 f(1) = f(−1)인 것만 보고 짝함수로 결론 내리는 것, (−x)²를 −x²로 계산하는 것, 홀함수를 x축 대칭으로 착각하는 것이 대표적인 오판이다."
  ],
  "concl": "대칭 판정은 f(−x)라는 하나의 계산으로 귀결되며, 기본 함수의 대칭을 알아 두면 그래프 변환과 정의역·치역 판단을 빠르게 검산할 수 있다.",
  "kw": [
   "even",
   "odd",
   "neither",
   "f(−x)",
   "y-axis",
   "origin",
   "parent function",
   "상수항"
  ]
 },
 "rel": [
  "fn-transformations",
  "fn-domain-range",
  "pe-poly-graphs"
 ],
 "runs": [
  "x^4 - 3x^2 + 1  → even\nx^3 - 5x        → odd\nx^3 + 1         → neither\nx/(x^2 + 1)     → odd\nx·abs(x)        → odd",
  "짝 부분 x^2 + 1, 홀 부분 x^3 확인"
 ]
}
);
