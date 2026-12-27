/* 대수 코넬 노트 데이터 (el2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-log-properties",
 "s": "el",
 "area": "지수·로그",
 "title": "로그 법칙과 밑 변환",
 "kw": [
  "product rule",
  "quotient rule",
  "power rule",
  "change of base",
  "expand",
  "condense",
  "inverse properties",
  "single logarithm"
 ],
 "cues": [
  [
   "로그의 곱 법칙 log_b(MN) = log_b M + log_b N 이 성립하는 이유를 지수 법칙으로 설명하라.",
   "M = bᵐ, N = bⁿ이라 두면 log_b M = m, log_b N = n이다. MN = bᵐ·bⁿ = b^(m+n)이므로 log_b(MN) = m + n이다. 즉 \"밑이 같은 거듭제곱의 곱은 지수의 합\"이라는 지수 법칙을 로그 언어로 다시 쓴 것이다."
  ],
  [
   "\"Write as a single logarithm(condense)\" 문제의 첫 수는?",
   "먼저 각 로그 앞의 계수를 power rule로 진수의 지수로 올린다(2 ln x → ln x²). 그다음 더하기는 곱, 빼기는 나눗셈으로 묶는다. 계수를 남긴 채 합치면 2 ln x + ln y를 ln(2xy)로 잘못 묶게 된다."
  ],
  [
   "왜 log(a + b) ≠ log a + log b 인가?",
   "로그 법칙은 진수의 곱을 로그의 합으로 바꾸는 것이지 진수의 합에 대한 법칙이 아니다. 반례로 log(1 + 1) = log 2 ≈ 0.301이지만 log 1 + log 1 = 0이다. log(a + b)는 더 이상 나눌 수 없는 형태로 그대로 둔다."
  ],
  [
   "밑 변환 공식(change of base)을 쓰고, log₇ 50 을 계산하라.",
   "log_b x = ln x / ln b = log x / log b이다. log₇ 50 = ln 50 / ln 7 ≈ 3.9120 / 1.9459 ≈ 2.010이다. 분자에 진수, 분모에 밑이 온다는 것을 7² = 49 < 50으로 어림해 2보다 약간 큰지 확인한다."
  ],
  [
   "log₂ 3 · log₃ 8 같은 서로 다른 밑의 로그 곱은 어떻게 처리하나?",
   "밑 변환으로 모두 ln으로 바꾸면 (ln 3/ln 2)(ln 8/ln 3) = ln 8/ln 2 = log₂ 8 = 3처럼 가운데가 약분되는 연쇄가 된다. 밑이 다른 로그가 섞이면 공통 밑으로 통일하는 것이 첫 수다."
  ],
  [
   "ln(x²) = 2 ln x 는 언제나 성립하는가?",
   "아니다. 왼쪽은 x ≠ 0인 모든 x에서 정의되지만 오른쪽은 x > 0에서만 정의된다. power rule은 진수가 양수일 때의 법칙이므로 일반적으로는 ln(x²) = 2 ln|x|이다. 방정식에서 이 차이를 무시하면 해를 잃거나 외근이 생긴다."
  ]
 ],
 "notes": "## 1. 한눈에\n로그 법칙(properties of logarithms)은 **지수 법칙의 번역**이다. 로그는 지수를 돌려주므로, 지수끼리의 연산 규칙이 그대로 로그의 연산 규칙이 된다(M, N > 0, b > 0, b ≠ 1).\n\n| 법칙 | 로그 형태 | 대응하는 지수 법칙 |\n|---|---|---|\n| Product Rule | log_b(MN) = log_b M + log_b N | bᵐ·bⁿ = b^(m+n) |\n| Quotient Rule | log_b(M/N) = log_b M − log_b N | bᵐ/bⁿ = b^(m−n) |\n| Power Rule | log_b(Mᵖ) = p·log_b M | (bᵐ)ᵖ = b^(mp) |\n| Inverse Properties | log_b(bˣ) = x, b^(log_b x) = x | 역함수 관계 |\n| 특수값 | log_b 1 = 0, log_b b = 1 | b⁰ = 1, b¹ = b |\n| Change of Base | log_b x = ln x / ln b | 모든 밑을 한 밑으로 |\n\n- 미국 교재 지시어: **expand**(하나의 로그 → 여러 로그의 합·차), **condense / write as a single logarithm**(여러 로그 → 하나의 로그). 방향이 반대인 두 가지 연습이 짝으로 나온다.\n\n## 2. 원리: 왜 성립하나\nM = bᵐ, N = bⁿ으로 두면 m = log_b M, n = log_b N.\n- MN = b^(m+n) → log_b(MN) = m + n.\n- Mᵖ = b^(mp) → log_b(Mᵖ) = p·m.\n- 밑 변환: y = log_b x ⟺ b^y = x. 양변에 ln을 취하면 y·ln b = ln x → y = ln x / ln b.\n\n~~~python\nimport math\nM, N, p, b = 12.5, 0.8, 3.7, 7\nL = lambda x: math.log(x, b)\nassert math.isclose(L(M * N), L(M) + L(N))\nassert math.isclose(L(M / N), L(M) - L(N))\nassert math.isclose(L(M ** p), p * L(M))\nassert math.isclose(L(M), math.log(M) / math.log(b)) and math.isclose(L(M), math.log10(M) / math.log10(b))\nprint('product, quotient, power, change-of-base: 모두 성립')\na, c = 1, 1\nprint('log(1+1) =', round(math.log10(a + c), 4), '| log 1 + log 1 =', math.log10(a) + math.log10(c))\nassert not math.isclose(math.log10(a + c), math.log10(a) + math.log10(c))\n~~~\n\n## 3. Expand와 Condense 절차\n~~~text\nExpand: log₃( 9x² / y )          (x, y > 0)\n① 몫 → 차:   log₃(9x²) − log₃ y\n② 곱 → 합:   log₃ 9 + log₃ x² − log₃ y\n③ 거듭제곱 → 계수: 2 + 2·log₃ x − log₃ y\n\nCondense: 2 ln x + 3 ln y − ln z\n① 계수 → 지수: ln x² + ln y³ − ln z\n② 합 → 곱, 차 → 몫: ln( x²y³ / z )\n\n근호가 있으면: √A = A^(1/2) 로 바꾼 뒤 power rule\nlog √( x³(x+1)/(x−2)⁵ ) = (3/2)log x + (1/2)log(x+1) − (5/2)log(x−2)\n~~~\n\n- 빼기 뒤에 여러 항이 오면 괄호를 지켜라: log(x/(yz)) = log x − (log y + log z) = log x − log y − log z.\n- 계수가 분수이면 거듭제곱근: (1/3)ln x = ln ∛x.\n\n## 4. 밑 변환과 계산기\n- 계산기에는 LOG(밑 10)와 LN(밑 e)만 있다. log₅ 17 = ln 17 / ln 5 ≈ 1.7604. 분자 = 진수, 분모 = 밑.\n- 어림 검산: 5¹ = 5 < 17 < 25 = 5² 이므로 답은 1과 2 사이여야 한다.\n- 연쇄 성질: log_a b · log_b c = log_a c. 밑 변환하면 가운데가 약분된다.\n\n~~~python\nimport math\nprint('log_5 17 =', round(math.log(17) / math.log(5), 4))\nprint('log_7 50 =', round(math.log(50) / math.log(7), 3))\nchain = (math.log(3) / math.log(2)) * (math.log(8) / math.log(3))\nprint('log_2 3 · log_3 8 =', round(chain, 10))\nassert math.isclose(chain, 3)\nfor x in [-3, -0.5, 0.5, 3]:\n    assert math.isclose(math.log(x * x), 2 * math.log(abs(x)))\nprint('ln(x²) = 2 ln|x| : x = -3 에서도 성립, 2 ln x 는 x = -3 에서 정의 안 됨')\n~~~\n\n## 5. 정의역과 법칙의 조건\n- 모든 법칙은 **진수가 양수**일 때만 성립한다. 식을 변형하면 정의역이 바뀔 수 있다.\n- log x + log(x − 3)은 x > 3에서만 정의되지만, 합친 log(x(x − 3))은 x < 0에서도 정의된다. 이 \"정의역 확장\"이 로그 방정식에서 외근(extraneous solution)이 생기는 원인이다(상세는 '지수·로그 방정식' 주제).\n- 반대로 ln(x²)를 2 ln x로 바꾸면 x < 0 부분을 잃는다. 방향에 따라 해가 생기거나 사라진다.\n\n## 6. 흔한 실수와 함정\n| 틀린 식 | 왜 틀렸나 | 맞는 처리 |\n|---|---|---|\n| log(x + 3) = log x + log 3 | 합에 대한 법칙은 없음 | 그대로 둠 |\n| log x / log y = log x − log y | 로그의 몫과 몫의 로그 혼동 | log(x/y) = log x − log y |\n| log x² = (log x)² | 지수 위치 혼동 | log x² = 2 log x |\n| ln(x²) = 2 ln x (모든 x) | x < 0 정의역 손실 | 2 ln 절댓값 x |\n| log₅ 17 = ln 5 / ln 17 | 분자·분모 뒤바뀜 | ln 17 / ln 5 |\n| 2 ln x + ln y = ln(2xy) | 계수를 지수로 안 올림 | ln(x²y) |\n\n- (log x)²는 \"로그값을 제곱\", log x²는 \"x²의 로그\"다. 미국 교재는 log² x라는 표기를 거의 쓰지 않고 (log x)²로 쓴다.\n\n## 7. 초음파·의료 맥락\n- 데시벨이 **더해지는** 이유가 곱 법칙이다. 가상의 예로 증폭 단계가 세기 100배, 1000배로 이어지면 전체 배수는 100 × 1000 = 10⁵이고, 10·log₁₀(10⁵) = 10(2 + 3) = 50 dB = 20 dB + 30 dB다.\n- 감쇠도 마찬가지로 각 구간의 dB 손실을 더하면 전체 손실이 된다. \"곱하기를 더하기로\" 바꾸는 성질 덕분에 초음파 물리에서 dB가 표준 단위다(상세는 '로그 척도: 데시벨과 비율', '초음파 감쇠: 지수·로그로 읽기' 주제).\n- 진폭은 세기의 제곱에 비례하므로 power rule에 의해 20·log₁₀(A₂/A₁) = 10·log₁₀((A₂/A₁)²)이 되어 진폭 dB 공식의 계수가 20이 된다.\n\n> 메타인지 포인트: 법칙 세 줄을 외우는 것과 \"이 법칙은 지수 법칙의 어느 줄인가\"를 설명하는 것은 다르다. log(a + b)를 쪼개고 싶은 충동이 들 때 반례 log(1 + 1)을 바로 떠올리는지, 식을 변형할 때마다 정의역이 넓어졌는지 좁아졌는지를 확인하는지로 스스로 점검하라.",
 "sum": "로그 법칙(product, quotient, power rule)은 지수 법칙 bᵐbⁿ = b^(m+n), bᵐ/bⁿ = b^(m−n), (bᵐ)ᵖ = b^(mp)를 로그로 옮긴 것이며, 진수가 양수일 때만 성립한다. 밑 변환 log_b x = ln x / ln b로 어떤 밑이든 계산하고, log(a + b)처럼 합에 대한 법칙은 없으며 식 변형 시 정의역이 바뀌는지 확인해야 한다.",
 "terms": [
  {
   "en": "product rule",
   "ko": "곱의 법칙",
   "d": "log_b(MN) = log_b M + log_b N. \"Use the product rule to expand\""
  },
  {
   "en": "quotient rule",
   "ko": "몫의 법칙",
   "d": "log_b(M/N) = log_b M − log_b N. quotient 발음 KWOH-shunt"
  },
  {
   "en": "power rule",
   "ko": "거듭제곱 법칙",
   "d": "log_b(Mᵖ) = p·log_b M. 계수를 지수로 올리거나 내릴 때"
  },
  {
   "en": "change-of-base formula",
   "ko": "밑 변환 공식",
   "d": "log_b x = ln x / ln b. \"Use the change-of-base formula to approximate\""
  },
  {
   "en": "expand",
   "ko": "전개하다",
   "d": "하나의 로그를 여러 로그의 합·차로 풀어 쓰기"
  },
  {
   "en": "condense",
   "ko": "하나로 묶다",
   "d": "여러 로그를 하나의 로그로 묶기. \"write as a single logarithm\"과 같은 뜻"
  },
  {
   "en": "single logarithm",
   "ko": "단일 로그",
   "d": "로그가 하나만 남은 형태. condense 문제의 목표"
  },
  {
   "en": "inverse properties",
   "ko": "역함수 성질",
   "d": "log_b(bˣ) = x, b^(log_b x) = x"
  },
  {
   "en": "approximate to four decimal places",
   "ko": "소수 넷째 자리까지 어림",
   "d": "반올림 자리 지시. 계산 끝에 한 번만 반올림"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Expand: log₃(9x²/y). Assume x > 0 and y > 0.",
   "steps": [
    "① quotient rule: log₃(9x²) − log₃ y",
    "② product rule: log₃ 9 + log₃ x² − log₃ y",
    "③ power rule와 log₃ 9 = 2: 2 + 2 log₃ x − log₃ y"
   ],
   "ans": "2 + 2·log₃ x − log₃ y",
   "py": "import math\nL = lambda v: math.log(v, 3)\nfor x, y in [(2, 5), (0.3, 7), (11, 0.2)]:\n    assert math.isclose(L(9 * x * x / y), 2 + 2 * L(x) - L(y))\nprint('identity holds')"
  },
  {
   "lvl": 1,
   "q": "Write as a single logarithm: 2 ln x + 3 ln y − ln z.",
   "steps": [
    "① power rule: ln x² + ln y³ − ln z",
    "② product rule: ln(x²y³) − ln z",
    "③ quotient rule: ln(x²y³/z)"
   ],
   "ans": "ln(x²y³/z)",
   "py": "import math\nfor x, y, z in [(2, 3, 5), (0.7, 1.9, 0.4)]:\n    assert math.isclose(2 * math.log(x) + 3 * math.log(y) - math.log(z), math.log(x**2 * y**3 / z))\nprint('ok')"
  },
  {
   "lvl": 2,
   "q": "Use the change-of-base formula to approximate log₅ 17. Round to four decimal places.",
   "steps": [
    "① log₅ 17 = ln 17 / ln 5",
    "② ≈ 2.833213 / 1.609438",
    "③ ≈ 1.7604",
    "④ 어림: 5¹ < 17 < 5² → 1과 2 사이 ✓"
   ],
   "ans": "≈ 1.7604",
   "py": "import math\nv = math.log(17) / math.log(5)\nassert round(v, 4) == 1.7604 and 1 < v < 2\nprint(round(v, 4))"
  },
  {
   "lvl": 2,
   "q": "Given log_b 2 ≈ 0.3562 and log_b 3 ≈ 0.5646, find log_b 12.",
   "steps": [
    "① 12 = 2²·3",
    "② log_b 12 = 2 log_b 2 + log_b 3",
    "③ = 2(0.3562) + 0.5646 = 1.2770",
    "④ (참고: 이 값들은 b = 7에 해당, log₇ 12 ≈ 1.2770)"
   ],
   "ans": "≈ 1.2770",
   "py": "import math\nv = 2 * 0.3562 + 0.5646\nassert round(v, 4) == 1.2770\nassert math.isclose(math.log(12, 7), v, abs_tol=5e-4)\nprint(round(v, 4))"
  },
  {
   "lvl": 3,
   "q": "Expand completely: log √( x³(x + 1) / (x − 2)⁵ ). Assume x > 2.",
   "steps": [
    "① √ → 지수 1/2: (1/2)·log( x³(x + 1)/(x − 2)⁵ )",
    "② 몫과 곱: (1/2)[ log x³ + log(x + 1) − log(x − 2)⁵ ]",
    "③ power rule: (1/2)[ 3 log x + log(x + 1) − 5 log(x − 2) ]",
    "④ 분배: (3/2)log x + (1/2)log(x + 1) − (5/2)log(x − 2)",
    "⑤ log(x + 1)은 더 쪼갤 수 없음(합의 로그)"
   ],
   "ans": "(3/2)log x + (1/2)log(x + 1) − (5/2)log(x − 2)",
   "py": "import math\nL = math.log10\nfor x in [2.5, 5, 13.7]:\n    lhs = L(math.sqrt(x**3 * (x + 1) / (x - 2)**5))\n    rhs = 1.5 * L(x) + 0.5 * L(x + 1) - 2.5 * L(x - 2)\n    assert math.isclose(lhs, rhs)\nprint('x=5:', round(rhs, 6))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) An ultrasound receiver has two amplifier stages with intensity gains of 100 and 1000. Using the product rule, find the total gain in decibels, where dB = 10·log₁₀(ratio).",
   "steps": [
    "① 전체 세기 배수 = 100 × 1000 = 10⁵",
    "② dB = 10·log₁₀(100·1000) = 10(log₁₀ 100 + log₁₀ 1000)",
    "③ = 10(2 + 3) = 50 dB",
    "④ 해석: 단계별 dB(20 dB, 30 dB)를 더하면 전체 dB"
   ],
   "ans": "50 dB",
   "py": "import math\ntotal = 10 * math.log10(100 * 1000)\nassert math.isclose(total, 10 * math.log10(100) + 10 * math.log10(1000)) and math.isclose(total, 50)\nprint(round(total, 6), 'dB')"
  }
 ],
 "traps": [
  {
   "wrong": "log(x + 3) = log x + log 3",
   "why": "곱 법칙은 log(x·3)에 대한 것이다. 진수의 합은 쪼갤 수 없다. x = 1이면 log 4 ≈ 0.602 vs log 3 ≈ 0.477",
   "fix": "log(x + 3)은 그대로 둔다. log x + log 3 = log(3x)",
   "py": "import math\nassert not math.isclose(math.log10(1 + 3), math.log10(1) + math.log10(3))\nprint(round(math.log10(4), 3), round(math.log10(3), 3))"
  },
  {
   "wrong": "log 8 / log 2 = log 8 − log 2 = log 4",
   "why": "\"로그의 몫\"과 \"몫의 로그\"를 혼동했다. 몫의 법칙은 log(8/2) = log 8 − log 2에 대한 것이다",
   "fix": "log 8 / log 2는 밑 변환으로 log₂ 8 = 3 (log 4 ≈ 0.602가 아님)",
   "py": "import math\nassert math.isclose(math.log10(8) / math.log10(2), 3)\nprint(math.log10(8) / math.log10(2))"
  },
  {
   "wrong": "Condense: 2 ln x + ln y = ln(2xy)",
   "why": "계수 2를 진수의 지수로 올리지 않고 진수에 곱했다",
   "fix": "먼저 power rule: ln x² + ln y = ln(x²y)"
  },
  {
   "wrong": "ln(x²) = 4 를 풀 때 2 ln x = 4 → ln x = 2 → x = e². 해는 하나",
   "why": "ln(x²)는 x < 0에서도 정의되는데 2 ln x로 바꾸며 음수 영역을 잃었다",
   "fix": "x² = e⁴ → x = ±e² (두 해 모두 원식 만족). 또는 2 ln|x| = 4로 처리",
   "py": "import math\nfor x in (math.e**2, -math.e**2):\n    assert math.isclose(math.log(x * x), 4)\nprint('x = ±e² =', round(math.e**2, 4))"
  },
  {
   "wrong": "log₅ 17 = ln 5 / ln 17 ≈ 0.568",
   "why": "밑 변환에서 분자·분모를 뒤집었다. 5¹ = 5 < 17이므로 답은 1보다 커야 한다",
   "fix": "log₅ 17 = ln 17 / ln 5 ≈ 1.7604 (분자 = 진수, 분모 = 밑)"
  }
 ],
 "essay": {
  "q": "로그의 곱·몫·거듭제곱 법칙과 밑 변환 공식이 지수 법칙에서 어떻게 도출되는지 설명하고, 이 법칙들을 쓸 때 흔히 생기는 오용과 정의역 문제를 예와 함께 서술하라.",
  "intro": "로그 법칙은 지수 법칙을 로그 언어로 옮긴 것으로, 곱을 합으로, 거듭제곱을 곱으로 바꾸어 계산을 단순하게 만든다.",
  "body": [
   "M = bᵐ, N = bⁿ으로 두면 MN = b^(m+n)이므로 product rule log_b(MN) = log_b M + log_b N이, 같은 방식으로 quotient rule과 power rule이 나온다.",
   "b^y = x의 양변에 ln을 취하면 y = ln x / ln b가 되어 change of base 공식을 얻고, 계산기에서 어떤 밑이든 계산할 수 있다.",
   "expand와 condense는 같은 법칙을 반대 방향으로 쓰는 것이며, condense할 때는 계수를 먼저 지수로 올려야 2 ln x + ln y = ln(x²y)처럼 바르게 묶인다.",
   "흔한 오용은 log(a + b) = log a + log b, log x / log y = log x − log y, log₅ 17을 ln 5 / ln 17로 뒤집는 것이며, 반례 log(1 + 1) ≠ 0으로 바로 확인할 수 있다.",
   "법칙은 진수가 양수일 때만 성립하므로 ln(x²) = 2 ln x처럼 변형하면 정의역이 바뀐다. 이는 로그 방정식에서 해를 잃거나 extraneous solution이 생기는 원인이 된다."
  ],
  "concl": "결국 로그 법칙은 \"지수 법칙의 번역\"이라는 원리와 \"진수 > 0\"이라는 조건을 함께 기억할 때 안전하게 쓸 수 있다.",
  "kw": [
   "product rule",
   "quotient rule",
   "power rule",
   "change of base",
   "condense",
   "정의역",
   "extraneous"
  ]
 },
 "rel": [
  "el-log-definition",
  "el-exp-log-equations",
  "el-decibels"
 ],
 "runs": [
  "product, quotient, power, change-of-base: 모두 성립\nlog(1+1) = 0.301 | log 1 + log 1 = 0.0",
  "log_5 17 = 1.7604\nlog_7 50 = 2.01\nlog_2 3 · log_3 8 = 3.0\nln(x²) = 2 ln|x| : x = -3 에서도 성립, 2 ln x 는 x = -3 에서 정의 안 됨"
 ]
},
{
 "id": "el-exp-log-equations",
 "s": "el",
 "area": "지수·로그",
 "title": "지수·로그 방정식",
 "kw": [
  "exponential equation",
  "logarithmic equation",
  "one-to-one property",
  "take the logarithm of both sides",
  "extraneous solution",
  "exact answer",
  "quadratic in form"
 ],
 "cues": [
  [
   "지수방정식을 보면 첫 수로 무엇을 판단하나?",
   "양변을 같은 밑의 거듭제곱으로 쓸 수 있는지 본다. 가능하면(예: 4^(x−1) = 8^(x+2) → 밑 2) one-to-one property로 지수를 같게 놓는다. 불가능하면(예: 3^(2x) = 7) 지수항을 한쪽에 고립시킨 뒤 양변에 ln을 취한다."
  ],
  [
   "로그방정식을 보면 첫 수로 무엇을 판단하나?",
   "\"로그 = 숫자\" 꼴이면 로그를 하나로 모아 지수형으로 바꾼다(log_b M = c → M = bᶜ). \"로그 = 로그\" 꼴이면 같은 밑의 로그 하나씩으로 정리해 진수를 같게 놓는다(log_b M = log_b N → M = N). 어느 쪽이든 마지막에 원래 식의 정의역으로 검산한다."
  ],
  [
   "로그방정식에서 외근(extraneous solution)이 생기는 원리는?",
   "log x + log(x − 3)은 x > 3에서만 정의되지만 곱 법칙으로 합친 log(x(x − 3))은 x < 0에서도 정의된다. 정의역이 넓어진 식을 풀었으므로 원래 식에서는 정의되지 않는 후보가 섞여 나온다. 그래서 후보를 원래 식의 모든 진수에 넣어 양수인지 확인해야 한다."
  ],
  [
   "지수방정식에서 양변에 로그를 취하는 것이 동치 변형인 이유는?",
   "양변이 모두 양수이고 로그함수가 one-to-one이기 때문이다. A = B(A, B > 0)이면 ln A = ln B이고 그 역도 성립하므로 해가 늘거나 줄지 않는다. 그래서 지수방정식은 로그방정식과 달리 이 단계에서 외근이 생기지 않는다."
  ],
  [
   "3^(2x) = 7 을 풀어 정확한 답과 소수 셋째 자리 근삿값을 구하라.",
   "양변에 ln: 2x·ln 3 = ln 7 → x = ln 7 / (2 ln 3)이 exact answer이고, 약 0.886이다. 미국 시험은 \"exact answer\"와 \"round to three decimal places\"를 따로 요구하므로 두 형태를 모두 쓸 수 있어야 한다."
  ],
  [
   "e^(2x) − 4eˣ − 5 = 0 같은 방정식은 어떻게 알아보고 푸나?",
   "e^(2x) = (eˣ)²이므로 u = eˣ로 치환하면 u² − 4u − 5 = 0인 quadratic in form이다. (u − 5)(u + 1) = 0에서 u = 5, u = −1인데 eˣ > 0이므로 u = −1은 버리고 x = ln 5만 남는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **지수방정식(exponential equation)**: 미지수가 지수에 있다. 도구는 ① 같은 밑 + 일대일 성질 ② 양변에 로그.\n- **로그방정식(logarithmic equation)**: 미지수가 진수에 있다. 도구는 ① 지수형으로 변환 ② 로그 = 로그이면 진수 비교. **반드시 정의역 검산**.\n- 두 방정식은 서로 거울이다. 지수방정식은 로그로 풀고, 로그방정식은 지수로 푼다.\n- 미국 시험 지시어: \"Solve. Give the exact answer and an approximation rounded to three decimal places.\" exact answer는 ln 7 / (2 ln 3) 같은 식 그대로다.\n\n## 2. 유형별 첫 수\n| 보이는 꼴 | 첫 수 | 예 | 외근 위험 |\n|---|---|---|---|\n| 같은 밑으로 맞출 수 있음 | 밑 통일 → 지수 비교 | 2^(x+3) = 32 → x + 3 = 5 | 없음 |\n| 밑을 못 맞춤 | 지수항 고립 → 양변 ln | 5·3ˣ = 40 → 3ˣ = 8 | 없음 |\n| eˣ의 이차식 | u = eˣ 치환 | e^(2x) − 4eˣ − 5 = 0 | u ≤ 0 버림 |\n| log(…) = 숫자 | 로그 하나로 → 지수형 | log₂ x + log₂(x − 2) = 3 | 있음 |\n| log(…) = log(…) | 진수끼리 같게 | ln(x + 1) − ln(x − 1) = ln 3 | 있음 |\n\n~~~text\n양변 로그 절차: 5^(x−1) = 3^(2x)\n① 양변 ln: (x − 1)ln 5 = 2x ln 3\n② 전개:    x ln 5 − ln 5 = 2x ln 3\n③ x항 모으기: x(ln 5 − 2 ln 3) = ln 5\n④ exact:  x = ln 5 / (ln 5 − 2 ln 3) = ln 5 / ln(5/9)\n⑤ approx: x ≈ −2.738\n※ ln 5, ln 3 은 숫자(상수)다. x와 섞어 나누거나 약분하지 말 것\n~~~\n\n## 3. 로그방정식의 외근\n로그를 합치는 순간 정의역이 넓어진다. 그래서 풀이 끝의 검산은 선택이 아니라 절차의 일부다(외근 일반론은 '방정식 유형 판별과 풀이 전략 총정리' 주제).\n\n~~~python\nimport math\n# log2(x) + log2(x - 2) = 3  →  x(x - 2) = 8  →  x² - 2x - 8 = 0\na, b, c = 1, -2, -8\nd = math.sqrt(b * b - 4 * a * c)\ncands = sorted([(-b - d) / (2 * a), (-b + d) / (2 * a)])\ndef valid(x):\n    return x > 0 and x - 2 > 0 and math.isclose(math.log2(x) + math.log2(x - 2), 3)\nfor x in cands:\n    print(f'후보 x = {x:g}:', '해' if valid(x) else '외근 (진수 ≤ 0)')\nsol = [x for x in cands if valid(x)]\nassert sol == [4]\n~~~\n\n- 검산은 \"원래 식\"의 모든 진수에 대해 한다. 합친 식 log₂(x(x − 2))에 x = −2를 넣으면 log₂ 8 = 3으로 맞아 보여서 속는다.\n\n## 4. 지수방정식: 고립 → 로그 → 근사\n~~~python\nimport math\nx1 = math.log(7) / (2 * math.log(3))\nx2 = math.log(5) / (math.log(5) - 2 * math.log(3))\nx3 = math.log(5)\nprint('3^(2x) = 7          →', round(x1, 3))\nprint('5^(x-1) = 3^(2x)    →', round(x2, 3))\nprint('e^(2x)-4e^x-5 = 0   →', round(x3, 3))\nassert math.isclose(3 ** (2 * x1), 7)\nassert math.isclose(5 ** (x2 - 1), 3 ** (2 * x2))\nassert math.isclose(math.exp(2 * x3) - 4 * math.exp(x3) - 5, 0, abs_tol=1e-9)\n~~~\n\n- 계수가 있으면 **먼저 나눠** 지수항을 고립한다. 5·3ˣ = 40 → 3ˣ = 8 → x = ln 8 / ln 3 ≈ 1.893.\n- 지수방정식에서 eˣ = −3처럼 지수식 = 음수가 나오면 해가 없다(no solution). eˣ는 항상 양수다.\n\n## 5. 그래프로 확인하기 (Desmos)\n- ACC MATH 1314 시험은 휴대용 계산기 대신 Desmos를 쓰므로, 대수 풀이 후 **양변을 각각 그래프로 그려 교점의 x좌표**를 확인하는 습관이 유용하다. y₁ = 5^(x−1), y₂ = 3^(2x)의 교점 x ≈ −2.738.\n- 로그방정식은 원래 식의 양변을 그대로 그린다. log₂ x + log₂(x − 2)의 그래프는 x > 2에서만 나타나므로 y = 3과의 교점이 하나(x = 4)뿐임이 눈으로 보인다. 합친 식 log₂(x² − 2x)를 그리면 x < 0 쪽 가지가 생겨 외근 x = −2가 교점으로 보인다. 정의역 확장을 그래프로 체험하는 좋은 실험이다.\n\n| 확인 방법 | 무엇을 잡나 | 한계 |\n|---|---|---|\n| 대입 검산 | 계산 실수, 외근 | 근사값 대입 시 반올림 오차 |\n| 그래프 교점 | 해의 개수, 외근, 부호 | 정확한 값(exact)은 못 줌 |\n| 어림 | 자릿수·부호 실수 | 대략적 범위만 |\n| 파이썬 isclose | 근사해의 정확성 | 식 세우기 오류는 못 잡음 |\n\n- 어림 예: 3ˣ = 8이면 3¹ < 8 < 3² 이므로 1 < x < 2. 계산 결과 1.893이 범위 안이면 통과.\n\n## 6. 흔한 실수와 함정\n- **로그 정의역 검산 생략**: log x + log(x − 3) = 1에서 x = −2를 해로 남김.\n- **나눗셈으로 지수 풀기**: 2ˣ = 10 → x = 10/2 = 5 (틀림). x = ln 10 / ln 2 ≈ 3.322.\n- **계수를 밑에 곱하기**: 3·2ˣ = 24 → 6ˣ = 24 (틀림). 먼저 3으로 나눠 2ˣ = 8 → x = 3.\n- **지수형 변환에서 밑·지수 뒤바꿈**: log₃(x + 1) = 2 → x + 1 = 2³ (틀림). x + 1 = 3² = 9 → x = 8.\n- **ln 약분**: ln 7 / ln 3 = 7/3 또는 ln(7/3)으로 착각. ln 7 / ln 3 ≈ 1.771이고 ln(7/3) ≈ 0.847이다.\n- **음수의 로그 만들기**: eˣ = −3 → x = ln(−3). 해 없음이 정답.\n- **치환 후 되돌리기 누락**: u = 5에서 멈추고 답을 5로 씀. x = ln 5로 돌아가야 한다.\n\n## 7. 초음파·의료 맥락\n- 가상의 예: 감쇠 모델 I = 80·e^(−0.115x)에서 세기가 20이 되는 깊이는 e^(−0.115x) = 1/4 → x = ln 4 / 0.115 ≈ 12.1 cm다. 여기서 0.115/cm는 세기 기준 0.5 dB/cm에 해당하는 값(0.5·ln 10 / 10 ≈ 0.1151)으로, 연부조직 감쇠계수 근사 0.5 dB/cm/MHz를 1 MHz에 적용한 예시다. 실제 감쇠 계산은 '초음파 감쇠: 지수·로그로 읽기' 주제에서 다룬다.\n- \"몇 시간 뒤\", \"몇 cm 깊이에서\"처럼 **시간·거리를 구하는 질문**은 거의 언제나 지수방정식이고, 답을 구하는 도구는 로그다.\n\n> 메타인지 포인트: 답이 맞았는지보다 \"첫 수를 왜 그렇게 골랐는가\"를 말할 수 있는지 점검하라. 지수방정식은 외근이 없고 로그방정식은 외근이 있다는 비대칭의 이유(일대일 변환 vs 정의역 확장)를 설명할 수 있다면 검산 단계를 빼먹지 않는다.",
 "sum": "지수방정식은 같은 밑으로 맞춰 one-to-one property로 지수를 비교하거나, 지수항을 고립한 뒤 양변에 로그를 취해 푼다. 로그방정식은 로그를 하나로 모아 지수형으로 바꾸거나 진수를 비교하며, 로그를 합칠 때 정의역이 넓어져 extraneous solution이 생길 수 있으므로 원래 식의 진수가 모두 양수인지 반드시 검산한다.",
 "terms": [
  {
   "en": "exponential equation",
   "ko": "지수방정식",
   "d": "미지수가 지수에 있는 방정식. \"Solve the exponential equation\""
  },
  {
   "en": "logarithmic equation",
   "ko": "로그방정식",
   "d": "미지수가 로그의 진수에 있는 방정식"
  },
  {
   "en": "one-to-one property",
   "ko": "일대일 성질",
   "d": "b^u = b^v ⇒ u = v, log_b u = log_b v ⇒ u = v"
  },
  {
   "en": "take the natural log of both sides",
   "ko": "양변에 자연로그를 취하다",
   "d": "지수방정식에서 지수를 끌어내리는 단계. 강의에서 \"take ln of both sides\"라고 말함"
  },
  {
   "en": "isolate",
   "ko": "고립시키다",
   "d": "\"isolate the exponential term\" — 지수항만 한쪽에 남기기"
  },
  {
   "en": "extraneous solution",
   "ko": "외근",
   "d": "풀이 중 나왔지만 원래 식을 만족하지 않는 값. \"check for extraneous solutions\""
  },
  {
   "en": "exact answer",
   "ko": "정확한 답",
   "d": "ln 7 / (2 ln 3)처럼 근사하지 않은 식 형태"
  },
  {
   "en": "quadratic in form",
   "ko": "이차식 꼴",
   "d": "e^(2x) − 4eˣ − 5 = 0처럼 치환하면 이차방정식이 되는 형태"
  },
  {
   "en": "no solution",
   "ko": "해 없음",
   "d": "eˣ = −3처럼 만족하는 실수가 없을 때. 기호 ∅"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve: 2^(x+3) = 32.",
   "steps": [
    "① 32 = 2⁵ → 2^(x+3) = 2⁵",
    "② one-to-one: x + 3 = 5",
    "③ x = 2",
    "④ 검산: 2⁵ = 32 ✓"
   ],
   "ans": "x = 2",
   "py": "x = 2\nassert 2 ** (x + 3) == 32\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "Solve 5^(x−1) = 3^(2x). Give the exact answer and an approximation rounded to three decimal places.",
   "steps": [
    "① 밑을 못 맞춤 → 양변 ln: (x − 1)ln 5 = 2x ln 3",
    "② x ln 5 − ln 5 = 2x ln 3",
    "③ x(ln 5 − 2 ln 3) = ln 5",
    "④ exact: x = ln 5 / (ln 5 − 2 ln 3) = ln 5 / ln(5/9)",
    "⑤ ≈ 1.609438 / (−0.587787) ≈ −2.738"
   ],
   "ans": "x = ln 5 / (ln 5 − 2 ln 3) ≈ −2.738",
   "py": "import math\nx = math.log(5) / (math.log(5) - 2 * math.log(3))\nassert math.isclose(5 ** (x - 1), 3 ** (2 * x)) and round(x, 3) == -2.738\nprint(round(x, 3))"
  },
  {
   "lvl": 2,
   "q": "Solve: log₂ x + log₂(x − 2) = 3.",
   "steps": [
    "① 정의역: x > 0 이고 x − 2 > 0 → x > 2",
    "② 곱 법칙: log₂(x(x − 2)) = 3",
    "③ 지수형: x² − 2x = 8 → x² − 2x − 8 = 0",
    "④ (x − 4)(x + 2) = 0 → x = 4 또는 x = −2",
    "⑤ x = −2는 x > 2 위반 → 외근. 해 x = 4",
    "⑥ 검산: log₂ 4 + log₂ 2 = 2 + 1 = 3 ✓"
   ],
   "ans": "x = 4 (x = −2 is extraneous)",
   "py": "import math\nx = 4\nassert math.isclose(math.log2(x) + math.log2(x - 2), 3)\ntry:\n    math.log2(-2); raise SystemExit('bad')\nexcept ValueError:\n    pass\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "Solve: ln(x + 1) − ln(x − 1) = ln 3.",
   "steps": [
    "① 정의역: x > 1",
    "② 몫 법칙: ln((x + 1)/(x − 1)) = ln 3",
    "③ one-to-one: (x + 1)/(x − 1) = 3",
    "④ x + 1 = 3x − 3 → x = 2",
    "⑤ 검산: ln 3 − ln 1 = ln 3 ✓, x = 2 > 1"
   ],
   "ans": "x = 2",
   "py": "import math\nx = 2\nassert math.isclose(math.log(x + 1) - math.log(x - 1), math.log(3))\nprint('x =', x)"
  },
  {
   "lvl": 3,
   "q": "Solve e^(2x) − 4eˣ − 5 = 0. Give the exact answer and round to three decimal places.",
   "steps": [
    "① u = eˣ (u > 0) → u² − 4u − 5 = 0",
    "② (u − 5)(u + 1) = 0 → u = 5 또는 u = −1",
    "③ eˣ = −1은 불가(eˣ > 0) → 버림",
    "④ eˣ = 5 → x = ln 5",
    "⑤ ≈ 1.609"
   ],
   "ans": "x = ln 5 ≈ 1.609",
   "py": "import math\nx = math.log(5)\nassert math.isclose(math.exp(2 * x) - 4 * math.exp(x) - 5, 0, abs_tol=1e-9)\nassert round(x, 3) == 1.609\nprint(round(x, 3))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) The intensity of an ultrasound beam is modeled by I(x) = 80·e^(−0.115x), where x is depth in cm. At what depth does the intensity fall to 20? Round to the nearest tenth of a centimeter.",
   "steps": [
    "① 80e^(−0.115x) = 20",
    "② 지수항 고립: e^(−0.115x) = 1/4",
    "③ 양변 ln: −0.115x = ln(1/4) = −ln 4",
    "④ x = ln 4 / 0.115 ≈ 1.386294 / 0.115 ≈ 12.05",
    "⑤ ≈ 12.1 cm (세기가 1/4, 즉 약 6 dB 감소한 깊이)"
   ],
   "ans": "x ≈ 12.1 cm",
   "py": "import math\nx = math.log(4) / 0.115\nassert math.isclose(80 * math.exp(-0.115 * x), 20) and round(x, 1) == 12.1\nprint(round(x, 1), 'cm')"
  }
 ],
 "traps": [
  {
   "wrong": "log x + log(x − 3) = 1 → x(x − 3) = 10 → x² − 3x − 10 = 0 → x = 5, x = −2. 답 {5, −2}",
   "why": "x = −2를 원래 식에 넣으면 log(−2)가 정의되지 않는다. 로그를 합친 식은 정의역이 넓어져 외근을 만든다",
   "fix": "원래 식의 진수 x > 0, x − 3 > 0을 확인 → 해는 x = 5뿐",
   "py": "import math\nassert math.isclose(math.log10(5) + math.log10(2), 1)\nprint('x = 5 only')"
  },
  {
   "wrong": "2ˣ = 10 → x = 10 ÷ 2 = 5",
   "why": "지수방정식을 나눗셈으로 풀었다. 2⁵ = 32 ≠ 10",
   "fix": "양변 ln: x = ln 10 / ln 2 ≈ 3.322",
   "py": "import math\nx = math.log(10) / math.log(2)\nassert math.isclose(2 ** x, 10)\nprint(round(x, 3))"
  },
  {
   "wrong": "3·2ˣ = 24 → 6ˣ = 24 → x = ln 24 / ln 6 ≈ 1.774",
   "why": "계수 3을 밑 2에 곱했다. 연산 순서상 2ˣ가 먼저 계산된다",
   "fix": "양변 ÷ 3: 2ˣ = 8 = 2³ → x = 3",
   "py": "assert 3 * 2 ** 3 == 24\nprint('x = 3')"
  },
  {
   "wrong": "log₃(x + 1) = 2 → x + 1 = 2³ = 8 → x = 7",
   "why": "지수형으로 바꿀 때 밑과 로그값을 뒤바꿨다. 밑 3이 거듭제곱의 밑이다",
   "fix": "x + 1 = 3² = 9 → x = 8. 검산 log₃ 9 = 2 ✓"
  },
  {
   "wrong": "eˣ = −3 → x = ln(−3) ≈ 1.099",
   "why": "eˣ는 모든 실수 x에서 양수라 −3이 될 수 없다. ln(−3)은 정의되지 않는다",
   "fix": "해 없음(no solution, ∅)"
  }
 ],
 "essay": {
  "q": "지수방정식과 로그방정식의 풀이 전략을 비교하고, 로그방정식에서만 외근이 생기는 이유와 이를 막는 검산 절차를 예와 함께 설명하라.",
  "intro": "지수방정식과 로그방정식은 서로 역함수 관계를 이용해 푸는 거울 같은 방정식이지만, 풀이 과정의 동치성에서 중요한 차이가 있다.",
  "body": [
   "exponential equation은 양변을 같은 밑으로 쓸 수 있으면 one-to-one property로 지수를 비교하고, 그렇지 않으면 지수항을 고립한 뒤 양변에 로그를 취한다. 예: 3^(2x) = 7 → x = ln 7 / (2 ln 3).",
   "양변이 양수일 때 로그를 취하는 것은 일대일 변환이므로 해가 늘거나 줄지 않는다. 단 eˣ = −3처럼 음수가 나오면 해가 없다.",
   "logarithmic equation은 로그를 하나로 모아 지수형으로 바꾸거나 진수를 비교한다. 그런데 log x + log(x − 3)을 log(x(x − 3))로 합치면 정의역이 x > 3에서 x < 0까지 넓어진다.",
   "그래서 log x + log(x − 3) = 1의 후보 x = 5, −2 중 x = −2는 extraneous solution이다. 처음에 원래 식의 정의역을 적고, 마지막에 모든 진수가 양수인지 확인하는 검산이 필수다.",
   "e^(2x) − 4eˣ − 5 = 0처럼 quadratic in form인 경우는 u = eˣ로 치환하고 u > 0 조건으로 후보를 거른다."
  ],
  "concl": "결국 첫 수의 선택은 \"미지수가 지수에 있나 진수에 있나\"로 정해지고, 정의역 확장이 일어나는 단계마다 검산을 붙이는 습관이 정확성을 보장한다.",
  "kw": [
   "exponential equation",
   "logarithmic equation",
   "one-to-one property",
   "extraneous solution",
   "정의역",
   "exact answer",
   "검산"
  ]
 },
 "rel": [
  "el-log-properties",
  "el-growth-decay",
  "pe-equation-strategy"
 ],
 "runs": [
  "후보 x = -2: 외근 (진수 ≤ 0)\n후보 x = 4: 해",
  "3^(2x) = 7          → 0.886\n5^(x-1) = 3^(2x)    → -2.738\ne^(2x)-4e^x-5 = 0   → 1.609"
 ]
},
{
 "id": "el-growth-decay",
 "s": "el",
 "area": "지수·로그",
 "title": "지수 성장·감쇠 모델과 반감기",
 "kw": [
  "exponential growth",
  "exponential decay",
  "continuous growth rate",
  "half-life",
  "doubling time",
  "Newton's Law of Cooling",
  "initial value",
  "growth constant"
 ],
 "cues": [
  [
   "A = A₀e^(kt) 에서 k의 의미와 부호는 무엇을 뜻하나?",
   "k는 연속 성장률(continuous growth rate)로, 매 순간 현재 양에 대한 상대 변화율이다. k > 0이면 지수 성장, k < 0이면 지수 감쇠다. 단위는 시간의 역수(예: per hour)이며 A₀는 t = 0의 초기값(initial value)이다."
  ],
  [
   "반감기(half-life)가 처음 양과 관계없이 일정한 이유는?",
   "T시간 후 양의 비는 A(t + T)/A(t) = A₀e^(k(t+T)) / A₀e^(kt) = e^(kT)로 A₀와 t가 약분된다. 그래서 언제 측정을 시작하든, 처음 양이 얼마든 같은 시간 T마다 절반이 된다. 일정 시간마다 일정 배수라는 지수함수의 정의 그대로다."
  ],
  [
   "두 데이터 점이 주어진 성장·감쇠 문제에서 첫 수는?",
   "t = 0의 점으로 A₀를 정하고, 다른 점 (t₁, A₁)을 A₁ = A₀e^(kt₁)에 넣어 k = ln(A₁/A₀)/t₁을 구한다. 모델이 완성되면 원하는 시간의 양을 계산하거나 지수방정식을 풀어 시간을 구한다. k는 반올림하지 않은 값으로 계속 쓴다."
  ],
  [
   "반감기 T가 주어진 문제는 어떤 모델 형태를 고르나?",
   "A = A₀(1/2)^(t/T)를 쓰면 바로 계산할 수 있다. 연속 모델이 필요하면 k = −ln 2 / T로 바꿔 A = A₀e^(kt)를 쓴다. 두 식은 같은 함수다."
  ],
  [
   "배가 시간(doubling time)을 구하는 공식과 어림 규칙은?",
   "A₀e^(kt) = 2A₀에서 t = ln 2 / k ≈ 0.693/k다. 백분율 r%로 쓰면 약 70/r이라는 \"rule of 70\"이 나온다. 예를 들어 연속 3.5% 성장이면 ln 2 / 0.035 ≈ 19.8년이다."
  ],
  [
   "Newton's Law of Cooling에서 지수 감쇠하는 것은 정확히 무엇인가?",
   "온도 자체가 아니라 물체 온도와 주변 온도의 차이다. T(t) = Tₛ + (T₀ − Tₛ)e^(−kt)로, 차이 T − Tₛ가 지수 감쇠하고 T는 주변 온도 Tₛ에 수평점근선처럼 다가간다. 온도를 0으로 감쇠시키는 모델은 틀린다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **지수 성장·감쇠 모델**: A(t) = A₀e^(kt). A₀ 초기값(initial value), k 연속 성장률(growth constant). k > 0 성장, k < 0 감쇠.\n- 같은 현상을 배수 형태로도 쓴다: A(t) = A₀bᵗ. 둘의 관계는 b = e^k, k = ln b.\n- **반감기(half-life) T**: 양이 절반이 되는 시간. A = A₀(1/2)^(t/T), k = −ln 2 / T.\n- **배가 시간(doubling time)**: 양이 2배가 되는 시간. t = ln 2 / k.\n- **뉴턴 냉각 법칙(Newton's Law of Cooling)**: T(t) = Tₛ + (T₀ − Tₛ)e^(−kt). 주변 온도와의 **차이**가 감쇠한다.\n\n## 2. 모델 형태 고르기\n| 문제에 주어진 것 | 모델 | 예 |\n|---|---|---|\n| 연속 성장률 k | A₀e^(kt) | P = 500e^(0.04t) |\n| 주기당 % 변화 r | A₀(1 ± r)ᵗ | 매년 5% 증가 → 1.05ᵗ |\n| 반감기 T | A₀(1/2)^(t/T) | T = 6 h |\n| 배가 시간 D | A₀·2^(t/D) | 3시간마다 2배 |\n| 두 데이터 점 | A₀e^(kt), k = ln(A₁/A₀)/t₁ | 2000 → 5000 (3 h) |\n| 주변 온도 있음 | Tₛ + (T₀ − Tₛ)e^(−kt) | 커피 냉각 |\n\n- **\"매년 5% 성장\"과 \"연속 5% 성장\"은 다르다**. 앞은 1.05ᵗ(연 5.0%), 뒤는 e^(0.05t)(실효 연 약 5.127%). 상세 비교는 '자연상수 e와 복리·연속 성장' 주제.\n\n~~~python\nimport math\nA0, T = 80, 6\nhalf = lambda t: A0 * 0.5 ** (t / T)\nk = -math.log(2) / T\ncont = lambda t: A0 * math.exp(k * t)\nprint(' t(h)   (1/2)^(t/T)   e^(kt)')\nfor t in [0, 6, 12, 15, 24]:\n    print(f'{t:4d}   {half(t):10.4f}   {cont(t):9.4f}')\n    assert math.isclose(half(t), cont(t))\nfor start in [0, 3.7, 10]:\n    assert math.isclose(cont(start + T) / cont(start), 0.5)\nprint('어느 시점에서 시작해도 6시간 뒤 비율 = 0.5')\n~~~\n\n## 3. 데이터로 k 구하기와 시간 구하기\n~~~text\nBacteria: t = 0 에 2,000, t = 3 h 에 5,000. 언제 20,000?\n① A₀ = 2000\n② 5000 = 2000e^(3k) → e^(3k) = 2.5 → k = ln 2.5 / 3 ≈ 0.3054\n③ 20000 = 2000e^(kt) → e^(kt) = 10 → t = ln 10 / k\n④ t = 3·ln 10 / ln 2.5 ≈ 7.5 h\n※ k 를 0.31 로 반올림해 쓰면 t ≈ 7.43 → 7.4 h 로 답이 바뀜. 반올림은 마지막에\n~~~\n\n~~~python\nimport math\nk = math.log(2.5) / 3\nt = math.log(10) / k\nt_bad = math.log(10) / 0.31\nprint('k =', round(k, 4), '| t =', round(t, 1), 'h | k 반올림 시', round(t_bad, 1), 'h')\nassert round(t, 1) == 7.5 and round(t_bad, 1) != 7.5\nprint(' r%   ln2/r   70/r')\nfor r in [1, 2, 5, 7, 10]:\n    exact = math.log(2) / (r / 100)\n    print(f'{r:3d}  {exact:6.1f}  {70 / r:5.1f}')\n~~~\n\n- rule of 70은 연속 성장률에서 거의 정확하고(ln 2 ≈ 0.693), 주기 복리에서는 약간 어긋난다(연 5% 복리의 배가 시간은 약 14.2년, 70/5 = 14).\n\n## 4. 반감기 감각\n- 반감기 n번 지나면 (1/2)ⁿ: 1번 50%, 2번 25%, 3번 12.5%, 5번 약 3.1%, 10번 약 0.1%.\n- 반감기 수가 정수가 아니어도 된다. 15시간 / 6시간 = 2.5번 → (1/2)^2.5 ≈ 0.177.\n- \"일정 비율로 줄어든다\"는 말은 \"일정 양씩 줄어든다\"가 아니다. 매시간 20% 감소는 5시간 후 0이 아니라 0.8⁵ ≈ 32.8%가 남는다.\n\n## 5. 뉴턴 냉각 법칙\n- 90°C 커피를 20°C 방에 두면 차이 70°C가 지수 감쇠한다. 10분 후 60°C(차이 40)이면 e^(−10k) = 4/7.\n- 온도는 20°C에 다가가지만 도달하지 않는다. 그래프로 보면 수평점근선 y = Tₛ를 가진 지수함수다(점근선 개념은 '지수함수와 그래프' 주제).\n- 같은 구조가 \"목표값에 다가가는\" 여러 현상에 나온다: 약물 주입 중 농도가 정상상태에 다가가는 모양, 학습 곡선 등. 차이 = (처음 − 목표)·e^(−kt)라는 틀로 읽는다.\n\n## 6. 로그를 취하면 직선이 된다\n- A = A₀e^(kt)의 양변에 ln을 취하면 ln A = ln A₀ + kt. t에 대해 **기울기 k, 절편 ln A₀인 직선**이다.\n- 그래서 데이터의 ln A를 t에 대해 그렸을 때 직선이면 지수 모델이 맞고, 그 기울기가 k다. 이것이 로그 변환으로 지수 데이터를 직선화하는 원리다(상세는 '데이터 모델링: 모델 선택과 회귀' 주제).\n- 두 점만 있으면 기울기 공식 그대로 k = (ln A₁ − ln A₀)/(t₁ − t₀) = ln(A₁/A₀)/(t₁ − t₀). 3절의 공식과 같은 식이 직선의 기울기로 다시 나온다.\n- 의학 문헌의 \"semi-log plot\"(한쪽 축만 로그 눈금)에서 감쇠 곡선이 직선으로 보이는 것도 이 때문이다.\n\n## 7. 흔한 실수와 함정\n- **반감기 3번 = 1/6**: 반감기는 곱하기다. (1/2)³ = 1/8.\n- **감쇠에 양수 k**: 반감기에서 k = +ln 2 / T로 두면 양이 늘어난다. 감쇠면 k < 0 확인.\n- **선형 사고**: 매시간 20% 감소 → 5시간이면 100% 소멸(틀림).\n- **냉각 모델에서 주변 온도 무시**: T = T₀e^(−kt)는 온도가 0°C로 간다고 가정한 것.\n- **% 비율을 연속률로 넣기**: \"5% per year\"를 e^(0.05t)로 쓰면 연 5.127%가 된다. 연속이라는 말이 없으면 (1.05)ᵗ.\n- **k 중간 반올림**: 시간 답의 소수 첫째 자리가 바뀐다.\n- **단위 혼동**: k가 per hour인데 t를 분으로 넣음.\n\n## 8. 초음파·의료 맥락\n- 방사성 추적자나 약물의 체내 감소를 반감기로 설명하는 경우가 많다. 이 노트의 의료 예시는 **가상의 수치**이며 투약·검사 지침이 아니다.\n- 초음파 세기의 깊이에 따른 감쇠도 같은 수학이다. 시간 대신 깊이 x를 쓰면 I = I₀e^(−μx)이고, \"세기가 절반이 되는 깊이\"가 반값층(half-value layer)이다(상세는 '초음파 감쇠: 지수·로그로 읽기' 주제). 3 dB 감소 ≈ 세기 절반이라는 규칙과 연결된다.\n- 미생물 배양처럼 일정 시간마다 2배가 되는 성장은 배가 시간 모델 A₀·2^(t/D)로 읽는다.\n\n> 메타인지 포인트: \"반감기를 안다\"를 점검하려면 처음 양을 바꿔도 반감기가 같은 이유를 식으로 보일 수 있는지, % 변화·연속률·반감기·두 데이터 점 중 무엇이 주어졌는지 보고 모델 형태를 10초 안에 고를 수 있는지 확인하라. 답이 틀렸다면 모델 선택, k의 부호, 중간 반올림 중 어디서 틀렸는지 분류해 기록하라.",
 "sum": "지수 성장·감쇠는 A = A₀e^(kt)로, k > 0이면 성장, k < 0이면 감쇠이며 k = ln(A₁/A₀)/t₁처럼 데이터로 구한다. 반감기 T는 처음 양과 무관하게 일정해 A = A₀(1/2)^(t/T), k = −ln 2/T로 쓰고, 배가 시간은 ln 2/k, 뉴턴 냉각 법칙에서는 주변 온도와의 차이가 지수 감쇠한다.",
 "terms": [
  {
   "en": "exponential growth",
   "ko": "지수 성장",
   "d": "A₀e^(kt), k > 0. 일정 시간마다 일정 배수로 증가"
  },
  {
   "en": "exponential decay",
   "ko": "지수 감쇠",
   "d": "k < 0 또는 0 < b < 1. 방사성 붕괴, 약물 제거, 신호 감쇠"
  },
  {
   "en": "initial value",
   "ko": "초기값",
   "d": "t = 0일 때의 양 A₀. \"initial amount\", \"initial population\""
  },
  {
   "en": "growth constant / continuous growth rate",
   "ko": "성장 상수(연속 성장률)",
   "d": "A₀e^(kt)의 k. 단위는 per hour, per year 등"
  },
  {
   "en": "half-life",
   "ko": "반감기",
   "d": "양이 절반이 되는 시간. 의료 영상·약리학 영어에서 자주 등장"
  },
  {
   "en": "doubling time",
   "ko": "배가 시간",
   "d": "양이 2배가 되는 시간 ln 2 / k"
  },
  {
   "en": "Newton's Law of Cooling",
   "ko": "뉴턴 냉각 법칙",
   "d": "T = Tₛ + (T₀ − Tₛ)e^(−kt). surrounding temperature(주변 온도) Tₛ"
  },
  {
   "en": "rule of 70",
   "ko": "70의 법칙",
   "d": "배가 시간 ≈ 70 / (% 성장률). 어림 검산용"
  },
  {
   "en": "decay constant",
   "ko": "붕괴 상수",
   "d": "감쇠 모델에서 k의 크기. 반감기와 k = ln 2 / T 관계"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A population grows according to P(t) = 500e^(0.04t), where t is in years. Find P(10), rounded to the nearest whole number.",
   "steps": [
    "① P(10) = 500e^(0.04·10) = 500e^0.4",
    "② e^0.4 ≈ 1.491825",
    "③ P ≈ 745.91 → 746"
   ],
   "ans": "P(10) ≈ 746",
   "py": "import math\nP = 500 * math.exp(0.04 * 10)\nassert round(P) == 746\nprint(round(P, 2))"
  },
  {
   "lvl": 2,
   "q": "A substance has a half-life of 6 hours (example value). How much of an 80-mg sample remains after 15 hours? Round to the nearest hundredth.",
   "steps": [
    "① A = A₀(1/2)^(t/T) = 80(1/2)^(15/6)",
    "② 15/6 = 2.5번의 반감기",
    "③ (1/2)^2.5 ≈ 0.176777",
    "④ A ≈ 14.142 → 14.14 mg",
    "⑤ 감각: 2번(20 mg)과 3번(10 mg) 사이 ✓"
   ],
   "ans": "≈ 14.14 mg",
   "py": "A = 80 * 0.5 ** (15 / 6)\nassert round(A, 2) == 14.14 and 10 < A < 20\nprint(round(A, 2))"
  },
  {
   "lvl": 2,
   "q": "A bacteria culture has 2,000 bacteria at t = 0 and 5,000 after 3 hours. Assuming exponential growth, find k (to four decimal places) and the time when the population reaches 20,000 (to the nearest tenth of an hour).",
   "steps": [
    "① A₀ = 2000, 5000 = 2000e^(3k)",
    "② e^(3k) = 2.5 → k = ln 2.5 / 3 ≈ 0.3054",
    "③ 20000 = 2000e^(kt) → e^(kt) = 10",
    "④ t = ln 10 / k (반올림하지 않은 k 사용) ≈ 7.54",
    "⑤ t ≈ 7.5 h"
   ],
   "ans": "k ≈ 0.3054 per hour; t ≈ 7.5 hours",
   "py": "import math\nk = math.log(2.5) / 3\nt = math.log(10) / k\nassert round(k, 4) == 0.3054 and round(t, 1) == 7.5\nassert math.isclose(2000 * math.exp(k * t), 20000)\nprint(round(k, 4), round(t, 1))"
  },
  {
   "lvl": 2,
   "q": "An investment grows continuously at an annual rate of 3.5%. Find the doubling time, rounded to the nearest tenth of a year.",
   "steps": [
    "① A₀e^(0.035t) = 2A₀ → e^(0.035t) = 2",
    "② t = ln 2 / 0.035",
    "③ ≈ 0.693147 / 0.035 ≈ 19.80",
    "④ ≈ 19.8 years (rule of 70: 70/3.5 = 20 ✓)"
   ],
   "ans": "≈ 19.8 years",
   "py": "import math\nt = math.log(2) / 0.035\nassert round(t, 1) == 19.8 and abs(t - 70 / 3.5) < 0.5\nprint(round(t, 1))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예, 투약 지침 아님) The concentration of a drug in the bloodstream falls to 70% of its initial value after 4 hours. Assuming exponential decay, find the half-life to the nearest tenth of an hour.",
   "steps": [
    "① C = C₀e^(kt), 0.7C₀ = C₀e^(4k)",
    "② k = ln 0.7 / 4 ≈ −0.08917 (음수 = 감쇠 ✓)",
    "③ 반감기: e^(kT) = 1/2 → T = ln(1/2)/k = ln 2 / 0.08917",
    "④ T ≈ 7.77 → 7.8 h",
    "⑤ 감각: 4시간에 30%만 감소했으니 반감기는 4시간보다 길어야 함 ✓"
   ],
   "ans": "half-life ≈ 7.8 hours",
   "py": "import math\nk = math.log(0.7) / 4\nT = math.log(0.5) / k\nassert k < 0 and round(T, 1) == 7.8\nassert math.isclose(math.exp(k * T), 0.5)\nprint(round(k, 5), round(T, 1))"
  },
  {
   "lvl": 3,
   "q": "A cup of coffee at 90°C is placed in a 20°C room. After 10 minutes it is 60°C. Using Newton's Law of Cooling, when will it reach 40°C? Round to the nearest minute.",
   "steps": [
    "① T(t) = 20 + 70e^(−kt)",
    "② 60 = 20 + 70e^(−10k) → e^(−10k) = 4/7 → k = ln(7/4)/10 ≈ 0.05596",
    "③ 40 = 20 + 70e^(−kt) → e^(−kt) = 2/7",
    "④ t = ln(7/2)/k ≈ 1.25276/0.05596 ≈ 22.39",
    "⑤ ≈ 22 minutes"
   ],
   "ans": "≈ 22 minutes",
   "py": "import math\nk = math.log(7 / 4) / 10\nt = math.log(7 / 2) / k\nT = lambda s: 20 + 70 * math.exp(-k * s)\nassert math.isclose(T(10), 60) and math.isclose(T(t), 40) and round(t) == 22\nprint(round(t, 2))"
  }
 ],
 "traps": [
  {
   "wrong": "반감기 3번이 지나면 처음 양의 1/(2·3) = 1/6 이 남는다.",
   "why": "반감기마다 절반을 \"곱하는\" 것이지 2씩 나눈 횟수를 더하는 것이 아니다",
   "fix": "(1/2)³ = 1/8이 남는다",
   "py": "from fractions import Fraction as F\nassert F(1, 2) ** 3 == F(1, 8)\nprint(F(1, 2) ** 3)"
  },
  {
   "wrong": "반감기 6시간인 물질: k = ln 2 / 6 ≈ 0.1155 → A = A₀e^(0.1155t)",
   "why": "감쇠인데 k가 양수라 양이 6시간마다 2배로 늘어나는 모델이 되었다",
   "fix": "k = −ln 2 / 6 ≈ −0.1155 → A = A₀e^(−0.1155t). 또는 A₀(1/2)^(t/6)",
   "py": "import math\nk = -math.log(2) / 6\nassert math.isclose(math.exp(k * 6), 0.5)\nprint(round(k, 4))"
  },
  {
   "wrong": "매시간 20%씩 줄어들므로 5시간 뒤에는 20% × 5 = 100%, 즉 모두 사라진다.",
   "why": "비율 감소는 매번 \"남은 양\"의 20%가 줄어드는 것이다. 선형(일정 양 감소)으로 착각했다",
   "fix": "남은 비율 0.8⁵ ≈ 0.328, 약 32.8%가 남는다",
   "py": "r = 0.8 ** 5\nassert round(r, 3) == 0.328\nprint(round(r * 100, 1), '%')"
  },
  {
   "wrong": "90°C 커피, 20°C 방: T(t) = 90e^(−kt) 로 두고 풀었다.",
   "why": "이 모델은 온도가 0°C로 떨어진다고 가정한다. 감쇠하는 것은 주변 온도와의 차이다",
   "fix": "T(t) = 20 + (90 − 20)e^(−kt) = 20 + 70e^(−kt)"
  },
  {
   "wrong": "\"The population grows 5% per year\" → P = P₀e^(0.05t)",
   "why": "연속 성장률이라는 말이 없으면 매년 1.05배다. e^(0.05t)는 1년에 약 5.127% 성장",
   "fix": "P = P₀(1.05)ᵗ. 연속 모델이 필요하면 k = ln 1.05 ≈ 0.04879",
   "py": "import math\nassert math.isclose(math.exp(math.log(1.05)), 1.05)\nprint(round(math.log(1.05), 5), round(math.exp(0.05) - 1, 5))"
  }
 ],
 "essay": {
  "q": "지수 성장·감쇠 모델 A = A₀e^(kt)의 각 요소의 의미를 설명하고, 반감기가 초기량과 무관하게 일정한 이유와 데이터로부터 모델을 세워 시간을 구하는 절차를 예와 함께 서술하라.",
  "intro": "지수 성장·감쇠 모델은 \"일정 시간마다 일정 배수\"라는 변화를 A = A₀e^(kt)로 표현하며, 인구·이자·약물 제거·신호 감쇠를 같은 틀로 다룬다.",
  "body": [
   "A₀는 t = 0의 initial value, k는 continuous growth rate로 k > 0이면 exponential growth, k < 0이면 exponential decay다.",
   "T시간 후의 비 A(t + T)/A(t) = e^(kT)에서 A₀와 t가 약분되므로 half-life는 초기량과 측정 시점에 무관하게 일정하며, k = −ln 2 / T, A = A₀(1/2)^(t/T)로 쓸 수 있다.",
   "두 데이터 점이 있으면 t = 0 값으로 A₀를, 다른 점으로 k = ln(A₁/A₀)/t₁을 구한다. 예: 2,000에서 3시간 후 5,000이면 k ≈ 0.3054이고 20,000이 되는 시간은 t = ln 10 / k ≈ 7.5시간이다.",
   "시간을 구하는 단계는 지수방정식이므로 지수항을 고립한 뒤 양변에 로그를 취하며, k는 반올림하지 않은 값을 계속 써야 답이 바뀌지 않는다.",
   "Newton's Law of Cooling처럼 주변값이 있는 경우는 그 차이가 지수 감쇠하며, doubling time ln 2 / k와 rule of 70으로 답을 어림 검산한다."
  ],
  "concl": "결국 모델 선택, k의 부호 확인, 마지막 반올림이라는 세 가지 점검 습관이 성장·감쇠 문제의 정확성을 결정한다.",
  "kw": [
   "initial value",
   "exponential decay",
   "half-life",
   "doubling time",
   "continuous growth rate",
   "반올림",
   "ln"
  ]
 },
 "rel": [
  "el-exponential-functions",
  "el-exp-log-equations",
  "el-attenuation"
 ],
 "runs": [
  "t(h)   (1/2)^(t/T)   e^(kt)\n   0      80.0000     80.0000\n   6      40.0000     40.0000\n  12      20.0000     20.0000\n  15      14.1421     14.1421\n  24       5.0000      5.0000\n어느 시점에서 시작해도 6시간 뒤 비율 = 0.5",
  "k = 0.3054 | t = 7.5 h | k 반올림 시 7.4 h\n r%   ln2/r   70/r\n  1    69.3   70.0\n  2    34.7   35.0\n  5    13.9   14.0\n  7     9.9   10.0\n 10     6.9    7.0"
 ]
}
);
