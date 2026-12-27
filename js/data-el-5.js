/* 대수 코넬 노트 데이터 (el5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-system-applications",
 "s": "el",
 "area": "연립·행렬",
 "title": "연립방정식 응용 모델",
 "kw": [
  "system of equations",
  "mixture problem",
  "simple interest",
  "total value",
  "curve fitting",
  "three points",
  "unknowns",
  "reasonableness check"
 ],
 "cues": [
  [
   "Word problem을 연립방정식으로 바꿀 때 첫 수는? 변수와 식은 몇 개가 필요한가?",
   "구하라는 양마다 변수 하나를 두고 \"x = 성인 티켓 수\"처럼 단위까지 적는다. 그다음 독립인 식을 변수 개수만큼 찾는데, 대부분 \"개수(양)의 합\" 식 하나와 \"가치·성분의 합\" 식 하나로 짝을 이룬다."
  ],
  [
   "혼합 문제(mixture problem)에서 농도를 그대로 더하지 않고 \"농도 × 양\"을 더하는 이유는?",
   "섞기 전후에 보존되는 것은 순수 성분(소금, 약물 등)의 양이지 농도가 아니다. 농도는 비율이라 가산적이지 않으므로, 성분량 = 농도 × 전체 양으로 바꾼 뒤 더해야 한다."
  ],
  [
   "세 점을 지나는 포물선 y = ax² + bx + c를 구하는 첫 수는? 미지수는 무엇인가?",
   "미지수는 x, y가 아니라 계수 a, b, c다. 각 점 (x, y)를 대입하면 a, b, c에 대한 일차식이 하나씩 생기므로 3원 연립일차방정식을 푼다(소거법 또는 augmented matrix)."
  ],
  [
   "x좌표가 서로 다른 세 점이면 포물선이 정확히 하나로 정해지는 이유와, 예외는?",
   "x좌표가 모두 다르면 a, b, c에 대한 계수행렬의 행렬식(Vandermonde determinant)이 0이 아니어서 해가 유일하다. 세 점이 일직선 위에 있으면 a = 0이 나와 포물선이 아닌 직선으로 퇴화하고, x좌표가 같은 두 점이 있으면 함수가 될 수 없어 해가 없거나 정해지지 않는다."
  ],
  [
   "단리(simple interest) 투자 문제의 기본 식은? 1년짜리일 때는?",
   "I = Prt (원금 P, 연이율 r을 소수로, 기간 t년). 1년이면 I = Pr이므로 \"원금의 합 = 총액\", \"0.03x + 0.05y = 총이자\" 두 식이 된다. 3%를 3으로 쓰지 않고 0.03으로 바꾸는 것이 핵심이다."
  ],
  [
   "연립방정식 응용 문제에서 답을 구한 뒤 해석 검산(reasonableness check)으로 무엇을 보나?",
   "원래 문장에 대입해 두 조건을 모두 만족하는지, 티켓 수처럼 정수여야 하는 값이 정수인지, 음수나 총량을 넘는 값이 나오지 않는지 본다. 이런 값이 나오면 계산보다 식 세우기(퍼센트 변환, 단위)에서 틀렸을 가능성이 크다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 응용 문제의 핵심은 계산이 아니라 **보존되는 양(conserved quantity)** 두 개를 찾아 식 두 개를 세우는 것이다.\n- 미국 교재의 word problem은 \"How many ... of each?\", \"How much should be invested at each rate?\"처럼 **변수 두세 개를 동시에 묻는** 문장으로 나온다.\n- 곡선 맞추기(curve fitting)는 같은 기술을 거꾸로 쓴다. 점은 알고 **계수(coefficient)가 미지수**다.\n- 풀이 도구는 대입·소거(상세는 연립일차방정식: 대입·소거·해의 종류 주제)와 행렬(상세는 첨가행렬과 가우스(-조르당) 소거 주제)이다. 이 주제는 **모델링 판단**에 집중한다.\n\n## 2. 원리: 유형별 보존되는 양\n| 유형 | 식 ① (개수·양의 합) | 식 ② (가치·성분의 합) | 단위 확인 |\n|---|---|---|---|\n| 티켓·동전 | a + s = 전체 장수 | 12a + 7s = 총수입 | 장, 달러 |\n| 혼합(mixture) | x + y = 최종 부피 | 0.10x + 0.40y = 0.20 × 최종 부피 | L, 성분 L |\n| 단리 투자 | x + y = 총 원금 | 0.03x + 0.05y = 1년 이자 | 달러 |\n| 속력(rate × time) | 시간 관계 | 거리 = 속력 × 시간 | km, h |\n| 곡선 맞추기 | 점 1 대입 | 점 2, 점 3 대입 | 계수 a, b, c |\n\n- 식 ②는 항상 **\"단가(또는 농도·이율) × 양\"의 합**이다. 단가와 양을 곱한 결과가 같은 단위(달러, 성분 L)인지 확인하면 식이 맞는지 절반은 검증된다.\n- 왜 두 식이 \"독립\"이어야 하나: 같은 정보를 두 번 쓰면(예: 식 ②가 식 ①의 배수) 직선 두 개가 겹쳐 해가 무수히 많아진다(dependent system).\n\n## 3. 풀이 절차\n~~~text\n① 변수 정의: x = 10% 용액의 L 수, y = 40% 용액의 L 수 (단위까지)\n② 표 만들기: 행 = 재료, 열 = 양 · 비율 · 성분량(양×비율)\n③ 열의 합으로 식 두 개: x + y = 30,  0.10x + 0.40y = 0.20·30 = 6\n④ 소수 정리: 두 번째 식 × 10 → x + 4y = 60\n⑤ 소거: (x + 4y) − (x + y) = 60 − 30 → 3y = 30 → y = 10, x = 20\n⑥ 해석 검산: 0.1·20 + 0.4·10 = 2 + 4 = 6 L = 30 L의 20% ✓, 음수·초과 없음 ✓\n~~~\n- 미국 교재는 이 표를 \"table method\"로 자주 보여 준다. 표를 그리면 퍼센트 변환 누락이 눈에 띈다.\n\n## 4. 곡선 맞추기: 세 점을 지나는 포물선\n~~~text\n점 (1, 4), (2, 9), (−1, 6)을 y = ax² + bx + c에 대입\n(1, 4):   a +  b + c = 4\n(2, 9):  4a + 2b + c = 9\n(−1, 6):  a −  b + c = 6\n첫 식 − 셋째 식: 2b = −2 → b = −1\n둘째 식 − 첫 식: 3a + b = 5 → a = 2\nc = 4 − a − b = 3   →   y = 2x² − x + 3\n~~~\n- 대입할 때 **x 자리에 x좌표, y 자리에 y좌표**를 넣는다. 순서를 바꾸면 전혀 다른 연립이 된다.\n- 세 점이 일직선이면 a = 0이 나온다. 이것은 오류가 아니라 \"이 데이터는 포물선이 필요 없다\"는 정보다.\n\n## 5. 파이썬으로 검산\n작은 연립은 Fraction으로 정확하게 가우스 소거를 돌리면 반올림 없이 확인할 수 있다.\n~~~python\nfrom fractions import Fraction as F\n\ndef solve(A, b):\n    n = len(A)\n    M = [[F(v) for v in row] + [F(bb)] for row, bb in zip(A, b)]\n    for c in range(n):\n        p = next(r for r in range(c, n) if M[r][c] != 0)\n        M[c], M[p] = M[p], M[c]\n        M[c] = [v / M[c][c] for v in M[c]]\n        for r in range(n):\n            if r != c:\n                M[r] = [a - M[r][c] * b2 for a, b2 in zip(M[r], M[c])]\n    return [row[-1] for row in M]\n\nx, y = solve([[1, 1], [F(1, 10), F(4, 10)]], [30, 6])\nprint('혼합 x, y =', x, y)\nassert (x, y) == (20, 10)\npts = [(1, 4), (2, 9), (-1, 6)]\na, b, c = solve([[x * x, x, 1] for x, _ in pts], [y for _, y in pts])\nprint('포물선 계수 a, b, c =', a, b, c)\nassert all(a * x * x + b * x + c == y for x, y in pts)\n~~~\n- 해석 검산은 코드로도 한다. 해를 원래 조건 문장에 다시 넣어 확인하는 습관이 핵심이다.\n~~~python\na, s = 170, 130\nchecks = {'장수 합 300': a + s == 300, '수입 2950': 12 * a + 7 * s == 2950,\n          '정수·양수': all(isinstance(v, int) and v >= 0 for v in (a, s))}\nfor k, v in checks.items():\n    print(f'{k:>10}: {v}')\nassert all(checks.values())\n~~~\n\n## 6. 흔한 실수와 함정\n- **퍼센트를 소수로 안 바꿈**: 3x + 5y = 480처럼 쓰면 해가 총액을 넘거나 음수가 나온다. 이상한 해는 식 세우기 오류의 신호다.\n- **식 ②의 우변에 농도를 씀**: 0.10x + 0.40y = 0.20 (틀림). 우변도 성분량 0.20 × 30 = 6이어야 한다.\n- **분배 누락**: 7(300 − a)를 7·300 − a로 씀. 티켓 수가 소수로 나오면 분배부터 의심.\n- **변수 정의를 안 적음**: 끝에 x = 20을 얻고 \"20 L가 어느 용액인지\" 헷갈린다. ①에서 단위까지 적는다.\n- **곡선 맞추기에서 좌표 순서 바꿈**: (1, 4)를 a·16 + b·4 + c = 1로 대입하는 실수.\n- **질문이 둘인데 하나만 답함**: \"How many of each?\"는 두 값을 모두 답해야 한다.\n\n## 7. 초음파·의료 맥락 (자연스러울 때만)\n- 혼합 문제는 희석(dilution)과 같은 구조다. 가상의 예: 10% 용액과 40% 용액으로 20% 용액 30 mL 만들기. 실제 약물 조제 지침이 아니라 비율 연습이다.\n- 실습실 소모품 구매(가상의 수치)처럼 \"개수 합 · 금액 합 · 추가 조건\" 세 식이 나오면 3원 연립이 된다.\n- 측정 보정(calibration) 데이터 세 점으로 이차 보정곡선을 만드는 것도 곡선 맞추기다. 점이 더 많으면 정확히 지나는 곡선 대신 회귀(상세는 데이터 모델링: 모델 선택과 회귀 주제)를 쓴다.\n\n> 메타인지 포인트: \"풀었다\"와 \"식을 맞게 세웠다\"는 다르다. 답을 원래 문장에 넣어 두 조건이 모두 맞는지, 정수·양수·범위가 말이 되는지 30초 검산을 하지 않았다면 아직 모르는 것이다. 표(양·비율·성분량)를 그리지 않고 식을 바로 쓸 수 있는지로 이해도를 점검하자.",
 "sum": "응용 연립방정식은 문제 속 보존되는 양 두 가지(개수·양의 합, 단가·농도·이율 × 양의 합)를 찾아 독립인 식을 세우는 것이 핵심이다. 혼합(mixture)·투자(simple interest)·티켓 문제는 표로 정리하면 퍼센트 변환 실수를 막을 수 있고, 세 점을 지나는 포물선은 계수 a, b, c를 미지수로 하는 3원 연립으로 푼다. 마지막에 원래 문장에 대입해 정수·양수·범위가 맞는지 reasonableness check를 한다.",
 "terms": [
  {
   "en": "system of equations",
   "ko": "연립방정식",
   "d": "여러 식을 동시에 만족하는 값을 찾는 문제. \"Set up a system of equations and solve\"가 응용 문제의 전형적 지시어"
  },
  {
   "en": "mixture problem",
   "ko": "혼합 문제",
   "d": "농도가 다른 두 재료를 섞는 문제. 보존되는 것은 순수 성분의 양"
  },
  {
   "en": "concentration",
   "ko": "농도",
   "d": "전체 중 성분의 비율. 20% solution = 성분이 전체의 0.20"
  },
  {
   "en": "simple interest",
   "ko": "단리",
   "d": "I = Prt. 원금에만 이자가 붙음. \"invested at 3% simple annual interest\""
  },
  {
   "en": "principal",
   "ko": "원금",
   "d": "투자·대출의 처음 금액 P. principle(원리)과 철자 혼동 주의"
  },
  {
   "en": "total value",
   "ko": "총가치·총액",
   "d": "단가 × 개수의 합. 티켓·동전 문제의 두 번째 식"
  },
  {
   "en": "curve fitting",
   "ko": "곡선 맞추기",
   "d": "주어진 점을 지나거나 가장 가깝게 지나는 함수식을 찾는 일"
  },
  {
   "en": "coefficient",
   "ko": "계수",
   "d": "ax² + bx + c의 a, b, c. 발음 koh-uh-FISH-uhnt"
  },
  {
   "en": "dependent system",
   "ko": "종속 연립(해가 무수히 많음)",
   "d": "식이 사실상 같은 정보를 담아 해가 무수히 많은 경우"
  },
  {
   "en": "inconsistent system",
   "ko": "모순 연립(해 없음)",
   "d": "조건이 서로 충돌해 해가 없는 경우. 소거 결과 0 = 5 같은 식"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A school play sold 300 tickets. Adult tickets cost $12 and student tickets cost $7. Total revenue was $2,950. How many of each type were sold?",
   "steps": [
    "① a = adult tickets, s = student tickets",
    "② a + s = 300,  12a + 7s = 2950",
    "③ s = 300 − a 대입: 12a + 7(300 − a) = 2950",
    "④ 5a + 2100 = 2950 → a = 170",
    "⑤ s = 300 − 170 = 130",
    "⑥ 검산: 12·170 + 7·130 = 2040 + 910 = 2950 ✓"
   ],
   "ans": "adult 170장, student 130장",
   "py": "a = (2950 - 7 * 300) // (12 - 7)\ns = 300 - a\nassert (a, s) == (170, 130)\nassert 12 * a + 7 * s == 2950\nprint('adult', a, 'student', s)"
  },
  {
   "lvl": 2,
   "q": "How many liters of a 10% saline solution and a 40% saline solution must be mixed to obtain 30 L of a 20% saline solution?",
   "steps": [
    "① x = L of 10%, y = L of 40%",
    "② x + y = 30",
    "③ 0.10x + 0.40y = 0.20(30) = 6",
    "④ ③×10: x + 4y = 60, ④ − ②: 3y = 30 → y = 10",
    "⑤ x = 20",
    "⑥ 검산: 2 + 4 = 6 L 성분 ✓"
   ],
   "ans": "10% 용액 20 L, 40% 용액 10 L",
   "py": "from fractions import Fraction as F\nx, y = 20, 10\nassert x + y == 30\nassert F(10, 100) * x + F(40, 100) * y == F(20, 100) * 30\nprint('10%:', x, 'L, 40%:', y, 'L')"
  },
  {
   "lvl": 2,
   "q": "A total of $12,000 is invested, part at 3% and the rest at 5% simple annual interest. The total interest after one year is $500. How much is invested at each rate?",
   "steps": [
    "① x = amount at 3%, y = amount at 5%",
    "② x + y = 12000",
    "③ 0.03x + 0.05y = 500",
    "④ y = 12000 − x 대입: 0.03x + 600 − 0.05x = 500",
    "⑤ −0.02x = −100 → x = 5000, y = 7000",
    "⑥ 검산: 150 + 350 = 500 ✓"
   ],
   "ans": "3%에 $5,000, 5%에 $7,000",
   "py": "from fractions import Fraction as F\nx = (F(5, 100) * 12000 - 500) / (F(5, 100) - F(3, 100))\ny = 12000 - x\nassert (x, y) == (5000, 7000)\nassert F(3, 100) * x + F(5, 100) * y == 500\nprint('3%:', x, ' 5%:', y)"
  },
  {
   "lvl": 3,
   "q": "Find the quadratic function y = ax² + bx + c whose graph passes through (1, 4), (2, 9), and (−1, 6).",
   "steps": [
    "① (1, 4): a + b + c = 4",
    "② (2, 9): 4a + 2b + c = 9",
    "③ (−1, 6): a − b + c = 6",
    "④ ① − ③: 2b = −2 → b = −1",
    "⑤ ② − ①: 3a + b = 5 → a = 2",
    "⑥ c = 4 − 2 + 1 = 3",
    "⑦ 검산: x = −1 → 2 + 1 + 3 = 6 ✓"
   ],
   "ans": "y = 2x² − x + 3",
   "py": "a, b, c = 2, -1, 3\npts = [(1, 4), (2, 9), (-1, 6)]\nassert all(a * x * x + b * x + c == y for x, y in pts)\nprint('y = 2x^2 - x + 3 passes through', pts)"
  },
  {
   "lvl": 3,
   "q": "(가상의 수치) 초음파 실습실이 프로브 커버를 세 종류 샀다. 소형 $2, 중형 $3, 대형 $6이고 모두 100개, 총 $310이며, 대형 개수는 소형의 절반이다. Find the number of each size.",
   "steps": [
    "① x = 소형, y = 중형, z = 대형",
    "② x + y + z = 100,  2x + 3y + 6z = 310,  z = x/2",
    "③ z 대입: 1.5x + y = 100 → y = 100 − 1.5x",
    "④ 2x + 3(100 − 1.5x) + 3x = 310",
    "⑤ 300 + 0.5x = 310 → x = 20",
    "⑥ z = 10, y = 70",
    "⑦ 검산: 40 + 210 + 60 = 310 ✓"
   ],
   "ans": "소형 20개, 중형 70개, 대형 10개",
   "py": "sols = [(x, y, z) for x in range(101) for y in range(101) for z in range(101)\n        if x + y + z == 100 and 2 * x + 3 * y + 6 * z == 310 and 2 * z == x]\nassert sols == [(20, 70, 10)]\nprint('small, medium, large =', sols[0])"
  }
 ],
 "traps": [
  {
   "wrong": "10%와 40% 용액으로 20% 용액 30 L: x + y = 30, 0.10x + 0.40y = 0.20 → x = 39.33…, y = −9.33…",
   "why": "두 번째 식의 우변에 농도(0.20)를 썼다. 좌변은 성분량(L)인데 우변은 비율이라 단위가 맞지 않는다. 음수 부피가 나온 것이 신호",
   "fix": "우변도 성분량: 0.20 × 30 = 6. 0.10x + 0.40y = 6 → x = 20 L, y = 10 L",
   "py": "from fractions import Fraction as F\nx = (F(4, 10) * 30 - 6) / (F(4, 10) - F(1, 10))\nassert (x, 30 - x) == (20, 10)\nprint('x =', x, 'y =', 30 - x)"
  },
  {
   "wrong": "$12,000 투자, 3%와 5%, 이자 $500: x + y = 12000, 3x + 5y = 500 → x = 29,750, y = −17,750",
   "why": "퍼센트를 소수로 바꾸지 않아 이자를 100배로 셈했다. 원금 합을 넘는 값과 음수 투자액은 식이 틀렸다는 해석 검산 신호",
   "fix": "0.03x + 0.05y = 500 → x = $5,000, y = $7,000"
  },
  {
   "wrong": "티켓: 12a + 7·300 − a = 2950 → 11a = 850 → a ≈ 77.27장",
   "why": "7(300 − a)의 분배에서 −7a가 −a로 됐다. 티켓 수가 정수가 아니면 계산 오류를 의심해야 한다",
   "fix": "12a + 2100 − 7a = 2950 → 5a = 850 → a = 170, s = 130",
   "py": "a = 170\nassert 12 * a + 7 * (300 - a) == 2950\nprint('a =', a, 's =', 300 - a)"
  },
  {
   "wrong": "포물선이 (1, 4)를 지나므로 a·4² + b·4 + c = 1",
   "why": "x와 y 자리를 바꿔 대입했다. y = ax² + bx + c에서 x 자리에는 x좌표 1, 좌변 y에는 4가 들어간다",
   "fix": "a·1² + b·1 + c = 4 → a + b + c = 4. 세 점 모두 같은 방식으로 대입"
  }
 ],
 "essay": {
  "q": "연립방정식 word problem을 \"보존되는 양\" 관점에서 모델링하는 절차를 설명하고, 혼합 문제와 세 점을 지나는 포물선 구하기를 예로 들어 해의 타당성 검산까지 서술하라.",
  "intro": "응용 연립방정식의 난점은 계산이 아니라 문장 속에서 독립인 두(세) 개의 보존 관계를 찾아 식으로 옮기는 데 있다.",
  "body": [
   "변수를 구하는 양마다 하나씩, 단위까지 정의하고 \"양·비율·성분량\" 표를 만든다. 열의 합이 곧 식이다.",
   "혼합 문제에서 보존되는 것은 순수 성분의 양이므로 농도 × 양을 더한다(10%·40% → 20% 30 L이면 0.1x + 0.4y = 6). 투자 문제도 이율 × 원금으로 같은 구조다.",
   "곡선 맞추기는 미지수가 계수 a, b, c인 3원 연립이다. 점을 대입해 식 세 개를 얻고 소거나 augmented matrix로 푼다. x좌표가 다르면 해가 유일하다.",
   "해석 검산(reasonableness check): 원래 문장의 모든 조건 대입, 정수·양수·총량 이하 확인. 음수나 소수 티켓은 퍼센트 변환·분배 오류의 신호다."
  ],
  "concl": "표로 보존량을 정리하고 결과를 문장으로 되돌려 검산하는 습관이 응용 연립 문제의 정확도를 결정한다.",
  "kw": [
   "보존",
   "mixture",
   "농도",
   "simple interest",
   "curve fitting",
   "계수",
   "검산",
   "augmented matrix"
  ]
 },
 "rel": [
  "el-linear-systems",
  "el-gaussian-elimination",
  "fn-units-ratios"
 ],
 "runs": [
  "혼합 x, y = 20 10\n포물선 계수 a, b, c = 2 -1 3",
  "장수 합 300: True\n   수입 2950: True\n     정수·양수: True"
 ]
},
{
 "id": "el-nonlinear-systems",
 "s": "el",
 "area": "연립·행렬",
 "title": "비선형 연립방정식과 연립부등식",
 "kw": [
  "nonlinear system",
  "substitution",
  "elimination",
  "points of intersection",
  "system of inequalities",
  "feasible region",
  "linear programming",
  "corner point"
 ],
 "cues": [
  [
   "y = x² − 1과 x + y = 1을 동시에 풀 때 첫 수는? 왜 그 방법인가?",
   "일차식을 y = 1 − x로 풀어 이차식에 대입(substitution)한다. 그러면 한 변수의 이차방정식 x² + x − 2 = 0이 되어 인수분해·근의 공식으로 풀 수 있다. 일차식에서 한 변수를 표현하는 것이 가장 깔끔하다."
  ],
  [
   "x² + y² = 13과 x² − y = 1처럼 두 식에 같은 x² 항이 있으면 첫 수는? 이때 주의할 점은?",
   "x² = y + 1을 원 식에 대입하거나 두 식을 빼서 x²를 소거해 y에 대한 이차방정식을 만든다. 얻은 y마다 x² = y + 1로 되돌아가 x를 구하는데, x²가 음수가 되는 y는 실수 교점이 없으므로 버리고, x² = 4처럼 양수면 x = ±2 두 값을 모두 챙긴다."
  ],
  [
   "직선과 포물선(또는 원)의 교점이 0개, 1개, 2개가 되는 이유는?",
   "직선 식을 대입하면 한 변수의 이차방정식이 되고, 그 판별식(discriminant) D의 부호가 실근 개수를 정한다. D > 0이면 두 점에서 만나고, D = 0이면 접한다(tangent, 한 점), D < 0이면 만나지 않는다."
  ],
  [
   "연립부등식 영역을 그릴 때 경계선을 실선·점선 중 무엇으로 그리고, 왜 시험점(test point) 하나로 영역이 결정되나?",
   "≤, ≥는 경계 위의 점도 포함하므로 실선(solid), <, >는 제외하므로 점선(dashed)이다. 경계선이 평면을 두 쪽으로 나누고 한쪽 안에서는 부등식의 참·거짓이 바뀌지 않으므로, 경계 위가 아닌 점 하나만 대입해 참인 쪽을 칠하면 된다."
  ],
  [
   "선형계획(linear programming)에서 최댓값·최솟값을 꼭짓점(corner point)에서만 찾아도 되는 이유는?",
   "목적함수(objective function) P = ax + by의 값이 같은 점들은 평행한 직선이고, P를 키우면 이 직선이 평행이동한다. 유계인 가능영역(feasible region)을 마지막으로 스치는 곳은 꼭짓점(또는 꼭짓점을 잇는 변 전체)이므로 꼭짓점 값만 비교하면 된다."
  ],
  [
   "feasible region, constraint, objective function을 한국어로 구분해 말하면?",
   "constraint는 x + y ≤ 12 같은 제약조건, feasible region은 모든 제약조건을 동시에 만족하는 가능영역, objective function은 최대화·최소화하려는 목적함수(예: P = 30x + 40y)다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 비선형 연립방정식(nonlinear system)의 해 = **두 그래프의 교점(points of intersection)**. 기하로 보면 개수를 미리 예상할 수 있다.\n- 연립부등식(system of inequalities)의 해 = **여러 영역의 공통부분**. 그 영역에서 일차식을 최대·최소로 만드는 것이 선형계획(linear programming)이다.\n- 교과 위치: ACC MATH 1314 강의계획서의 SLO는 연립방정식을 \"systems of linear equations using matrices\" 중심으로 적지만, 그래프·기호·수치를 함께 쓰는 기법(graphical, symbolic and numeric techniques)으로 비선형 연립을 다루는 교재가 많다. 본인 섹션 일정표에서 범위를 확인하자.\n\n## 2. 원리: 교점 개수는 미리 예상한다\n| 두 그래프 | 최대 실수 교점 | 추천 첫 수 |\n|---|---|---|\n| 직선 − 포물선 | 2 | 직선을 y = 또는 x = 로 풀어 대입 |\n| 직선 − 원 | 2 | 대입 → 이차방정식, 판별식으로 개수 확인 |\n| 포물선 − 원 | 4 | x² 또는 y를 대입, 되돌아갈 때 ± 챙기기 |\n| 원 − 원 | 2 | 두 식을 빼면 x², y²가 사라져 직선(공통현) |\n| 두 이차곡선 일반 | 4 | 같은 제곱항 소거 |\n\n- 대입 후 이차방정식의 판별식 D = b² − 4ac: D > 0 두 점, D = 0 접함(tangent), D < 0 만나지 않음. 상세는 판별식과 이차 모델 응용 주제.\n- **되돌아가기(back-substitution)는 일차식으로**: x를 구한 뒤 원의 식에 넣으면 y = ±…가 나와 가짜 짝이 생긴다. 직선 식에 넣으면 x 하나에 y 하나가 정확히 짝지어진다.\n\n## 3. 풀이 절차\n~~~text\n예) x² + y² = 13,  x² − y = 1\n① 같은 항 찾기: 둘 다 x² → x² = y + 1\n② 대입: (y + 1) + y² = 13 → y² + y − 12 = 0 → (y + 4)(y − 3) = 0\n③ y = 3  → x² = 4  → x = ±2      (두 점)\n   y = −4 → x² = −3 → 실수 x 없음 (버림)\n④ 해: {(2, 3), (−2, 3)}\n⑤ 검산: 4 + 9 = 13 ✓, 4 − 3 = 1 ✓\n~~~\n- 그림으로 확인: 원(반지름 √13 ≈ 3.6)과 위로 열린 포물선 y = x² − 1. 포물선 꼭짓점 (0, −1)이 원 안에 있으므로 교점은 위쪽 두 개가 자연스럽다.\n\n## 4. 연립부등식과 선형계획\n| 부등호 | 경계선 | 경계 위 점 |\n|---|---|---|\n| < 또는 > | 점선(dashed) | 포함 안 함 |\n| ≤ 또는 ≥ | 실선(solid) | 포함 |\n\n~~~text\n선형계획 4단계\n① 제약조건(constraints) 그리기: x + y ≤ 12, x + 2y ≤ 16, x ≥ 0, y ≥ 0\n② 가능영역(feasible region) 꼭짓점 구하기: (0, 0), (12, 0), (0, 8), 그리고\n   x + y = 12와 x + 2y = 16의 교점 → y = 4, x = 8 → (8, 4)\n③ 목적함수 P = 30x + 40y를 각 꼭짓점에서 계산\n④ 최대 400 at (8, 4)\n~~~\n- 꼭짓점을 빠뜨리기 쉬운 곳은 **두 제약 직선의 교점**이다. 절편만 보고 끝내지 말 것.\n\n## 5. 파이썬으로 검산\n~~~python\nimport math\n\ndef line_parabola(m, k):\n    # y = x^2 - 1 과 y = m x + k 의 교점: x^2 - m x - (1 + k) = 0\n    b, c = -m, -(1 + k)\n    D = b * b - 4 * c\n    if D < 0:\n        return D, []\n    r = math.sqrt(D)\n    xs = sorted({(-b - r) / 2, (-b + r) / 2})\n    return D, [(x, x * x - 1) for x in xs]\n\nfor m, k in [(-1, 1), (2, -2), (0, -3)]:\n    D, pts = line_parabola(m, k)\n    kind = '두 점' if D > 0 else ('접함' if D == 0 else '만나지 않음')\n    print(f'y = {m}x + ({k}): D = {D:>2} → {kind} {[(round(x, 3), round(y, 3)) for x, y in pts]}')\nD, pts = line_parabola(-1, 1)\nassert pts == [(-2, 3), (1, 0)]\n~~~\n선형계획은 꼭짓점 값을 표로 비교하고, 격자점 전수 검사로 \"꼭짓점이 최대\"임을 확인해 볼 수 있다.\n~~~python\ncons = lambda x, y: x + y <= 12 and x + 2 * y <= 16 and x >= 0 and y >= 0\nP = lambda x, y: 30 * x + 40 * y\ncorners = [(0, 0), (12, 0), (0, 8), (8, 4)]\nfor c in corners:\n    print(c, 'feasible' if cons(*c) else 'NO', 'P =', P(*c))\ngrid_best = max(P(x / 4, y / 4) for x in range(0, 61) for y in range(0, 61) if cons(x / 4, y / 4))\nassert grid_best == max(P(*c) for c in corners) == 400\nprint('격자 최대 =', grid_best)\n~~~\n\n## 6. 흔한 실수와 함정\n- **± 누락**: x² = 4에서 x = 2만 적어 교점 하나를 잃는다.\n- **허수 x를 교점으로 적음**: x² = −3에서 x = ±√3으로 부호를 슬쩍 바꾸는 실수. 실수 교점이 없다는 뜻이다.\n- **잘못된 짝짓기**: x 값을 원의 식에 넣어 y = ±3을 얻고 네 점을 답으로 적음. 반드시 두 원래 식 모두에 대입해 확인.\n- **경계선 종류와 칠하는 쪽**: > 를 실선으로 그리거나, 시험점을 대입해 거짓이 나온 쪽을 칠함.\n- **꼭짓점 누락**: 선형계획에서 절편만 비교하고 제약 직선끼리의 교점을 빠뜨림.\n- **\"Solve the system\" 답 형식**: 미국 교재는 순서쌍의 집합 {(1, 0), (−2, 3)}으로 답을 요구한다. x 값만 적으면 감점될 수 있다.\n\n## 7. 초음파·의료 맥락 (자연스러울 때만)\n- 일정 계획의 선형계획(가상의 수치): 하루 스캐너 슬롯 12칸, 판독 시간 16단위라는 제약 아래 두 종류 검사의 조합으로 지표를 최대화. 실제 운영 기준이 아니라 모델링 연습이다.\n- 접선 조건(D = 0)은 \"딱 한 점에서 만나는\" 설계 조건을 찾는 계산으로, 이후 물리·공학 응용에서 자주 쓰인다.\n\n> 메타인지 포인트: 답을 쓰기 전에 \"교점이 몇 개여야 자연스러운가\"를 그림으로 먼저 예상했는지 점검하자. 예상과 계산 결과의 개수가 다르면 ± 누락, 허수 처리, 짝짓기 오류 중 하나다. 선형계획은 꼭짓점 목록을 빠짐없이 만들었는지가 이해의 기준이다.",
 "sum": "비선형 연립방정식의 해는 두 그래프의 교점이며, 일차식이나 공통 제곱항을 대입·소거해 한 변수 이차방정식으로 바꾸고 판별식으로 교점 개수를 확인한다. 되돌아갈 때는 ±를 챙기고 실수가 아닌 값은 버리며, 두 식 모두에 대입해 짝을 검산한다. 연립부등식은 경계선(실선·점선)과 시험점으로 가능영역(feasible region)을 정하고, 선형계획에서는 목적함수를 꼭짓점(corner point)에서 비교한다.",
 "terms": [
  {
   "en": "nonlinear system",
   "ko": "비선형 연립방정식",
   "d": "적어도 하나의 식이 일차가 아닌 연립. 해는 그래프의 교점"
  },
  {
   "en": "substitution method",
   "ko": "대입법",
   "d": "한 식을 한 변수에 대해 풀어 다른 식에 넣는 방법"
  },
  {
   "en": "elimination method",
   "ko": "소거법",
   "d": "식을 더하거나 빼서 한 변수(또는 x² 같은 항)를 없애는 방법"
  },
  {
   "en": "point of intersection",
   "ko": "교점",
   "d": "두 그래프가 만나는 점. 답은 순서쌍 (x, y)로"
  },
  {
   "en": "tangent",
   "ko": "접선·접하는",
   "d": "한 점에서만 닿는 경우. 대입한 이차방정식의 판별식이 0. 발음 TAN-jent"
  },
  {
   "en": "system of inequalities",
   "ko": "연립부등식",
   "d": "여러 부등식을 동시에 만족하는 점들의 영역을 구하는 문제"
  },
  {
   "en": "boundary line",
   "ko": "경계선",
   "d": "부등호를 등호로 바꾼 직선. ≤·≥는 solid line, <·>는 dashed line"
  },
  {
   "en": "test point",
   "ko": "시험점",
   "d": "경계 위가 아닌 점을 대입해 칠할 쪽을 정함. 보통 (0, 0)"
  },
  {
   "en": "feasible region",
   "ko": "가능영역",
   "d": "모든 제약조건을 만족하는 영역"
  },
  {
   "en": "objective function",
   "ko": "목적함수",
   "d": "최대화·최소화할 식. 예: P = 30x + 40y"
  },
  {
   "en": "corner point",
   "ko": "꼭짓점",
   "d": "가능영역의 모서리 점. \"Corner Point Theorem\"으로 최적값 위치를 설명"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve the system: y = x² − 1 and x + y = 1.",
   "steps": [
    "① 일차식에서 y = 1 − x",
    "② 대입: 1 − x = x² − 1 → x² + x − 2 = 0",
    "③ (x + 2)(x − 1) = 0 → x = −2 또는 1",
    "④ 직선 식으로 되돌림: x = −2 → y = 3, x = 1 → y = 0",
    "⑤ 검산: (−2)² − 1 = 3 ✓, 1² − 1 = 0 ✓"
   ],
   "ans": "{(1, 0), (−2, 3)}",
   "py": "sol = {(x, 1 - x) for x in range(-10, 11) if x * x - 1 == 1 - x}\nassert sol == {(1, 0), (-2, 3)}\nprint(sorted(sol))"
  },
  {
   "lvl": 2,
   "q": "Solve the system: x² + y² = 25 and x − y = 1.",
   "steps": [
    "① x = y + 1",
    "② (y + 1)² + y² = 25 → 2y² + 2y − 24 = 0 → y² + y − 12 = 0",
    "③ (y + 4)(y − 3) = 0 → y = 3 또는 −4",
    "④ x = y + 1 → (4, 3), (−3, −4)",
    "⑤ 검산: 16 + 9 = 25 ✓, 9 + 16 = 25 ✓, 차 1 ✓"
   ],
   "ans": "{(4, 3), (−3, −4)}",
   "py": "sol = {(x, y) for x in range(-10, 11) for y in range(-10, 11) if x * x + y * y == 25 and x - y == 1}\nassert sol == {(4, 3), (-3, -4)}\nprint(sorted(sol))"
  },
  {
   "lvl": 2,
   "q": "Solve the system: x² + y² = 13 and x² − y = 1. Give all real solutions.",
   "steps": [
    "① x² = y + 1",
    "② 대입: y + 1 + y² = 13 → y² + y − 12 = 0",
    "③ y = 3 또는 y = −4",
    "④ y = 3 → x² = 4 → x = ±2",
    "⑤ y = −4 → x² = −3 → 실수해 없음",
    "⑥ 검산: 4 + 9 = 13 ✓, 4 − 3 = 1 ✓"
   ],
   "ans": "{(2, 3), (−2, 3)}",
   "py": "import math\nsols = set()\nfor y in (3, -4):\n    x2 = y + 1\n    if x2 >= 0:\n        r = math.isqrt(x2)\n        sols |= {(r, y), (-r, y)}\nassert sols == {(2, 3), (-2, 3)}\nassert all(x * x + y * y == 13 and x * x - y == 1 for x, y in sols)\nprint(sorted(sols))"
  },
  {
   "lvl": 3,
   "q": "(가상의 수치) 초음파실이 하루에 A형 검사 x건, B형 검사 y건을 배정한다. 스캐너 슬롯 제약 x + y ≤ 12, 판독 시간 제약 x + 2y ≤ 16, x ≥ 0, y ≥ 0. 지표 P = 30x + 40y를 maximize하라. Find the maximum and where it occurs.",
   "steps": [
    "① 꼭짓점: (0, 0), (12, 0), (0, 8)",
    "② x + y = 12와 x + 2y = 16의 교점: 빼면 y = 4, x = 8",
    "③ P(0, 0) = 0, P(12, 0) = 360, P(0, 8) = 320, P(8, 4) = 400",
    "④ 최대 400 at (8, 4)"
   ],
   "ans": "최댓값 P = 400, (x, y) = (8, 4)",
   "py": "cons = lambda x, y: x + y <= 12 and x + 2 * y <= 16 and x >= 0 and y >= 0\nbest = max(((30 * x + 40 * y), (x, y)) for x in range(13) for y in range(13) if cons(x, y))\nassert best == (400, (8, 4))\nprint('max P =', best[0], 'at', best[1])"
  },
  {
   "lvl": 3,
   "q": "Find the value of k so that the line y = 2x + k is tangent to the parabola y = x². Then find the point of tangency.",
   "steps": [
    "① 대입: x² = 2x + k → x² − 2x − k = 0",
    "② 접하려면 D = 0: (−2)² − 4(1)(−k) = 4 + 4k = 0",
    "③ k = −1",
    "④ x² − 2x + 1 = 0 → x = 1, y = 1",
    "⑤ 검산: 직선 y = 2·1 − 1 = 1 ✓"
   ],
   "ans": "k = −1, 접점 (1, 1)",
   "py": "k = -1\nD = (-2) ** 2 - 4 * 1 * (-k)\nassert D == 0\nx = 2 / 2\nassert x * x == 2 * x + k == 1\nprint('k =', k, 'point =', (x, x * x))"
  }
 ],
 "traps": [
  {
   "wrong": "x² + y² = 13, x² − y = 1 → y = 3 → x² = 4 → x = 2. 답 {(2, 3)}",
   "why": "x² = 4의 해는 x = ±2인데 양수만 적었다. 포물선이 y축 대칭이므로 교점도 좌우 대칭으로 쌍이 나와야 자연스럽다",
   "fix": "x = ±2 → {(2, 3), (−2, 3)}. y = −4는 x² = −3이라 실수해 없음",
   "py": "sols = {(x, 3) for x in range(-5, 6) if x * x == 4}\nassert sols == {(2, 3), (-2, 3)}\nprint(sorted(sols))"
  },
  {
   "wrong": "x² + y² = 25, x − y = 1 → x = 4 또는 −3. 원의 식에서 x = 4 → y = ±3, x = −3 → y = ±4. 답 네 점",
   "why": "x 값을 원의 식에 넣으면 y가 둘씩 나와 가짜 짝이 생긴다. (4, −3)은 4 − (−3) = 7 ≠ 1이라 직선 위에 없다",
   "fix": "일차식 x − y = 1로 되돌린다: (4, 3), (−3, −4) 두 점만 해",
   "py": "cand = [(4, 3), (4, -3), (-3, 4), (-3, -4)]\ngood = [p for p in cand if p[0] - p[1] == 1]\nassert good == [(4, 3), (-3, -4)]\nprint(good)"
  },
  {
   "wrong": "y > −x + 3: 경계선을 실선으로 그리고 원점 (0, 0)이 있는 쪽을 칠함",
   "why": "> 는 경계를 포함하지 않으므로 점선이어야 한다. 또 원점을 대입하면 0 > 3은 거짓이므로 원점 쪽은 해가 아니다",
   "fix": "점선 y = −x + 3을 그리고 원점 반대쪽(위쪽)을 칠한다"
  },
  {
   "wrong": "x + y ≤ 12, x + 2y ≤ 16, x, y ≥ 0에서 P = 30x + 40y: 꼭짓점 (12, 0), (0, 8)만 비교 → 최대 360",
   "why": "두 제약 직선의 교점 (8, 4)도 가능영역의 꼭짓점인데 빠뜨렸다",
   "fix": "꼭짓점 (0, 0), (12, 0), (0, 8), (8, 4) 모두 계산 → 최대 400 at (8, 4)",
   "py": "P = lambda x, y: 30 * x + 40 * y\nassert max(P(*c) for c in [(0, 0), (12, 0), (0, 8), (8, 4)]) == P(8, 4) == 400\nprint('max 400 at (8, 4)')"
  }
 ],
 "essay": {
  "q": "비선형 연립방정식과 연립부등식·선형계획을 \"교점과 영역\"이라는 하나의 관점으로 설명하고, 대입·소거 선택 기준, 교점 개수 예상, 검산 방법을 예와 함께 서술하라.",
  "intro": "연립방정식의 해는 그래프의 교점이고 연립부등식의 해는 영역의 공통부분이므로, 두 문제 모두 그림으로 답의 모양을 먼저 예상할 수 있다.",
  "body": [
   "일차식이 있으면 한 변수로 풀어 대입(substitution), 두 식에 같은 제곱항이 있으면 소거(elimination)를 고른다. 결과는 한 변수 이차방정식이다.",
   "대입 후 판별식(discriminant)으로 교점 개수(2, 1=tangent, 0)를 확인하고, 그래프 조합별 최대 교점 수(직선-원 2, 포물선-원 4)와 비교한다.",
   "되돌아갈 때는 일차식을 써서 짝을 맞추고, x² = 4의 ±를 챙기며 x² < 0인 경우는 버린다. 모든 해를 두 원래 식에 대입해 검산한다.",
   "연립부등식은 경계선(≤ 실선, < 점선)과 test point로 feasible region을 정하고, 선형계획은 목적함수를 corner point에서 비교한다. 제약 직선끼리의 교점을 빠뜨리지 않는다."
  ],
  "concl": "그림으로 개수와 위치를 예상한 뒤 대수로 계산하고 다시 대입해 확인하는 순환이 비선형 연립 문제의 실수를 막는다.",
  "kw": [
   "substitution",
   "elimination",
   "교점",
   "discriminant",
   "tangent",
   "feasible region",
   "corner point",
   "검산"
  ]
 },
 "rel": [
  "el-linear-systems",
  "pe-discriminant-models",
  "pe-linear-abs-inequalities"
 ],
 "runs": [
  "y = -1x + (1): D =  9 → 두 점 [(-2.0, 3.0), (1.0, 0.0)]\ny = 2x + (-2): D =  0 → 접함 [(1.0, 0.0)]\ny = 0x + (-3): D = -8 → 만나지 않음 []",
  "(0, 0) feasible P = 0\n(12, 0) feasible P = 360\n(0, 8) feasible P = 320\n(8, 4) feasible P = 400\n격자 최대 = 400.0"
 ]
},
{
 "id": "el-sequences-series",
 "s": "el",
 "area": "수열·모델링·응용",
 "title": "수열과 급수(추가 주제)",
 "kw": [
  "arithmetic sequence",
  "common difference",
  "geometric sequence",
  "common ratio",
  "partial sum",
  "infinite geometric series",
  "sigma notation",
  "converge"
 ],
 "cues": [
  [
   "주어진 수열이 등차(arithmetic)인지 등비(geometric)인지 판별하는 첫 수는?",
   "연속한 항의 차 aₙ₊₁ − aₙ가 일정하면 등차(공차 d), 비 aₙ₊₁/aₙ가 일정하면 등비(공비 r)다. 둘 다 일정하지 않으면 다른 규칙(이차 등)이고, 상수수열은 d = 0이면서 r = 1이라 둘 다에 해당한다."
  ],
  [
   "등차수열 부분합 Sₙ = n(a₁ + aₙ)/2가 성립하는 원리는?",
   "합을 앞에서부터 한 번, 뒤에서부터 한 번 써서 더하면 각 자리의 합이 모두 a₁ + aₙ로 같고 그런 쌍이 n개다. 따라서 2Sₙ = n(a₁ + aₙ)이고, 평균 항 × 항 수라고 이해해도 된다."
  ],
  [
   "등비수열 부분합 Sₙ = a₁(1 − rⁿ)/(1 − r)은 어떻게 유도하나?",
   "Sₙ에서 rSₙ을 빼면 가운데 항이 모두 지워지고(telescoping) a₁ − a₁rⁿ만 남는다. 그래서 (1 − r)Sₙ = a₁(1 − rⁿ)이고 r ≠ 1일 때 양변을 1 − r로 나눈다. r = 1이면 Sₙ = n·a₁이다."
  ],
  [
   "무한등비급수(infinite geometric series)의 합이 존재할 조건과 그 값은?",
   "공비의 절댓값이 1보다 작을 때(−1 < r < 1)만 rⁿ → 0이 되어 합이 수렴(converge)하고, S = a₁/(1 − r)이다. 절댓값이 1 이상이면 항이 작아지지 않아 발산(diverge)하므로 공식을 쓰면 안 된다."
  ],
  [
   "일반항 aₙ = a₁ + (n − 1)d와 aₙ = a₁·rⁿ⁻¹에서 n − 1이 붙는 이유는?",
   "첫째 항에서 n번째 항까지 가려면 d를 더하는(r을 곱하는) 단계가 n − 1번이기 때문이다. 울타리 기둥 n개 사이의 칸은 n − 1개인 것과 같은 off-by-one 구조다."
  ],
  [
   "초음파에서 반사체가 1 cm, 2 cm, 3 cm 깊이에 있을 때 에코 도착 시간, 그리고 매 cm 같은 비율로 세기가 줄 때의 세기는 각각 어떤 수열인가?",
   "13 μs rule(왕복 13 μs당 1 cm)에 따라 도착 시간은 13, 26, 39 μs로 공차 13 μs인 등차수열이다. 매 cm 같은 비율로 세기가 줄면 각 깊이의 세기는 공비가 1보다 작은 등비수열이며, 이는 지수 감쇠의 이산 버전이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 범위 위치: ACC MATH 1314 강의계획서의 SLO 다섯 개에는 수열이 없고, 텍사스 ACGM 과목 설명에 sequences, series, probability, conics가 **추가 주제**로 포함될 수 있다고 되어 있다. 본인 섹션의 일정표에 있는지 먼저 확인하자.\n- 등차수열(arithmetic sequence)은 **일차함수를 정수에서만 본 것**, 등비수열(geometric sequence)은 **지수함수를 정수에서만 본 것**이다. 이 연결을 알면 공식을 외울 필요가 크게 줄어든다.\n- 급수(series)는 항을 더한 것. 유한 개를 더하면 부분합(partial sum) Sₙ, 끝없이 더하면 무한급수(infinite series)다.\n\n## 2. 원리: 두 수열 비교\n| 구분 | 등차 arithmetic | 등비 geometric |\n|---|---|---|\n| 규칙 | 같은 수 d를 더함 | 같은 수 r을 곱함 |\n| 판별 | 차 aₙ₊₁ − aₙ 일정 | 비 aₙ₊₁ / aₙ 일정 |\n| 일반항 | aₙ = a₁ + (n − 1)d | aₙ = a₁ · rⁿ⁻¹ |\n| 대응 함수 | 일차함수 (기울기 d) | 지수함수 (밑 r) |\n| 부분합 | Sₙ = n(a₁ + aₙ)/2 | Sₙ = a₁(1 − rⁿ)/(1 − r), r ≠ 1 |\n| 무한합 | d ≠ 0이면 발산 | 절댓값 r < 1이면 a₁/(1 − r) |\n\n- 등차 부분합의 짝짓기: S = 1 + 2 + … + 100을 거꾸로 써서 더하면 101이 100번 → 2S = 10100 → S = 5050.\n- 등비 부분합의 빼기: S − rS를 하면 가운데가 다 지워진다. 이것이 공식의 전부다.\n\n| 공비 r | rⁿ의 행동 | 무한등비급수 |\n|---|---|---|\n| −1 < r < 1 | 0으로 감 | 수렴, S = a₁/(1 − r) |\n| r = 1 | 항상 1 | 발산 (a₁ ≠ 0) |\n| r = −1 | ±1 진동 | 발산 |\n| 절댓값 r > 1 | 크기가 무한히 커짐 | 발산 |\n\n## 3. 시그마 표기 (sigma notation)\n~~~text\nΣ_{k=1}^{n} aₖ = a₁ + a₂ + … + aₙ      (k: index, 1: lower limit, n: upper limit)\n선형성:  Σ (c·aₖ + bₖ) = c·Σ aₖ + Σ bₖ\n상수의 합: Σ_{k=1}^{n} c = n·c        ← 상수도 n번 더해진다\n기본 합:  Σ_{k=1}^{n} k = n(n + 1)/2\n예) Σ_{k=1}^{25} (3k − 2) = 3·(25·26/2) − 2·25 = 975 − 50 = 925\n~~~\n- 항의 개수 = upper − lower + 1. Σ_{k=3}^{10}는 8개 항이다.\n- 미국 교재 지시어: \"Write the sum using sigma notation\"(합을 Σ로 쓰기)과 \"Expand and evaluate\"(펼쳐서 계산)는 방향이 반대다.\n\n## 판단 흐름: 문제를 보면\n~~~text\n① 항 몇 개를 적고 차와 비를 계산 → 등차 / 등비 / 기타 결정\n② 질문이 항(term)인가 합(sum)인가, 유한인가 무한인가 밑줄\n③ 무한등비면 먼저 −1 < r < 1 확인 → 아니면 \"diverges\"로 답\n④ 공식 적용 후 처음 3~4항을 직접 더해 작은 n으로 검산\n~~~\n\n## 4. 파이썬으로 검산\n공식은 \"직접 더한 값\"과 비교하면 바로 검증된다. Fraction을 쓰면 무한급수의 정확한 분수 값도 확인할 수 있다.\n~~~python\nfrom fractions import Fraction as F\na1, d, n = 7, 4, 20\narith = [a1 + (k - 1) * d for k in range(1, n + 1)]\nassert arith[-1] == a1 + (n - 1) * d == 83\nassert sum(arith) == n * (a1 + arith[-1]) // 2\ng1, r = 3, 2\ngeo = [g1 * r ** (k - 1) for k in range(1, 11)]\nassert sum(geo) == g1 * (1 - r ** 10) // (1 - r) == 3069\nprint('a20 =', arith[-1], ' S20 =', sum(arith), ' geo S10 =', sum(geo))\n# 0.363636... = 36/100 + 36/100^2 + ...\ns_inf = F(36, 100) / (1 - F(1, 100))\npartial = sum(F(36, 100) * F(1, 100) ** k for k in range(8))\nprint('무한합 =', s_inf, ' 8항까지 =', float(partial))\nassert s_inf == F(4, 11)\n~~~\n초음파 맥락: 13 μs rule의 도착 시간(등차)과, 근사 감쇠계수 0.5 dB/cm/MHz로 본 세기(등비)를 나란히 만든다(예시 값, 2 MHz, 편도 기준).\n~~~python\nimport math\nf_mhz, alpha = 2, 0.5          # 감쇠계수는 근사값\nloss_per_cm = alpha * f_mhz    # dB/cm (편도)\nr = 10 ** (-loss_per_cm / 10)  # cm당 세기 비율\nprint('depth  echo time  rel. intensity')\nfor n in range(1, 6):\n    print(f'{n:>3} cm  {13 * n:>5} us   {r ** n:.3f}')\nassert math.isclose(r ** 10, 0.1)\n~~~\n\n## 5. 흔한 실수와 함정\n- **off-by-one**: a₂₀ = a₁ + 20d로 계산(정답은 19d). 단계 수는 n − 1.\n- **발산 급수에 공식 적용**: 1 + 2 + 4 + … = 1/(1 − 2) = −1. 절댓값 r ≥ 1이면 합이 없다.\n- **음의 공비 부호 누락**: 8, −4, 2, …의 r = −1/2인데 1/2로 계산.\n- **시그마의 상수 처리**: Σ(3k − 2)에서 −2를 한 번만 빼는 실수. 상수도 n번 더해진다.\n- **등비 부분합 지수**: Sₙ 공식에 rⁿ⁻¹을 넣는 실수. 부분합은 rⁿ, 일반항은 rⁿ⁻¹.\n- **\"term\"과 \"sum\" 혼동**: \"Find the 10th term\"과 \"Find the sum of the first 10 terms\"는 다른 질문이다. 지시어를 밑줄 긋자.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 깊이가 1 cm씩 늘 때 왕복 시간은 13 μs씩 늘어난다(등차). 깊이와 시간이 비례한다는 사실의 이산 표현이다.\n- 연부조직 감쇠를 약 0.5 dB/cm/MHz로 근사하면(근사값), 2 MHz에서 편도 1 cm당 1 dB 손실 → 세기는 cm마다 10^(−0.1) ≈ 0.794배(등비). 10 cm면 10 dB 손실 = 0.1배. 왕복이면 손실 dB가 두 배다. 상세는 초음파 감쇠: 지수·로그로 읽기 주제.\n- 등비수열을 연속으로 만들면 지수 감쇠 I = I₀·rˣ가 된다. 상세는 지수 성장·감쇠 모델과 반감기 주제.\n\n> 메타인지 포인트: 공식을 외웠는지가 아니라 \"차가 일정한가, 비가 일정한가\"를 먼저 확인하는지, 그리고 부분합 공식을 짝짓기·빼기로 30초 안에 다시 유도할 수 있는지로 점검하자. 유도가 안 되면 n − 1, rⁿ과 rⁿ⁻¹, 수렴 조건에서 실수가 나온다.",
 "sum": "등차수열은 같은 수 d를 더하는 수열로 일차함수와, 등비수열은 같은 수 r을 곱하는 수열로 지수함수와 대응한다. 일반항에는 단계 수 n − 1이 들어가고, 부분합은 등차는 짝짓기 n(a₁ + aₙ)/2, 등비는 S − rS 빼기로 a₁(1 − rⁿ)/(1 − r)을 얻는다. 무한등비급수는 공비의 절댓값이 1보다 작을 때만 a₁/(1 − r)로 수렴하며, 시그마 표기에서는 상수도 항 수만큼 더해짐에 주의한다.",
 "terms": [
  {
   "en": "sequence",
   "ko": "수열",
   "d": "순서대로 나열한 수. 각 수를 term(항)이라 함"
  },
  {
   "en": "arithmetic sequence",
   "ko": "등차수열",
   "d": "공차 d를 계속 더하는 수열. 형용사 발음 air-ith-MET-ik"
  },
  {
   "en": "common difference",
   "ko": "공차",
   "d": "등차수열의 연속 항의 차 d"
  },
  {
   "en": "geometric sequence",
   "ko": "등비수열",
   "d": "공비 r을 계속 곱하는 수열"
  },
  {
   "en": "common ratio",
   "ko": "공비",
   "d": "등비수열의 연속 항의 비 r"
  },
  {
   "en": "general term (nth term)",
   "ko": "일반항",
   "d": "aₙ을 n의 식으로 나타낸 것. \"Find a formula for the nth term\""
  },
  {
   "en": "partial sum",
   "ko": "부분합",
   "d": "처음 n개 항의 합 Sₙ. \"the sum of the first n terms\""
  },
  {
   "en": "series",
   "ko": "급수",
   "d": "수열의 항을 더한 것. 단수·복수 모두 series"
  },
  {
   "en": "infinite geometric series",
   "ko": "무한등비급수",
   "d": "공비 절댓값 < 1이면 a₁/(1 − r)로 수렴"
  },
  {
   "en": "converge / diverge",
   "ko": "수렴 / 발산",
   "d": "합이 일정한 값에 다가가면 converge, 아니면 diverge"
  },
  {
   "en": "sigma notation (summation notation)",
   "ko": "시그마(합) 표기",
   "d": "Σ 기호로 합을 표기. index, lower limit, upper limit"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the 20th term of the arithmetic sequence 7, 11, 15, 19, …",
   "steps": [
    "① a₁ = 7, d = 11 − 7 = 4",
    "② aₙ = a₁ + (n − 1)d",
    "③ a₂₀ = 7 + 19·4 = 83"
   ],
   "ans": "a₂₀ = 83",
   "py": "seq = [7 + 4 * k for k in range(20)]\nassert seq[:4] == [7, 11, 15, 19]\nassert seq[19] == 83\nprint('a20 =', seq[19])"
  },
  {
   "lvl": 2,
   "q": "Find a₁ and d for the arithmetic sequence with a₅ = 17 and a₁₂ = 45. Then write the nth term.",
   "steps": [
    "① a₁₂ − a₅ = 7d (12 − 5 = 7단계)",
    "② 45 − 17 = 28 = 7d → d = 4",
    "③ a₅ = a₁ + 4d → 17 = a₁ + 16 → a₁ = 1",
    "④ aₙ = 1 + (n − 1)·4 = 4n − 3"
   ],
   "ans": "a₁ = 1, d = 4, aₙ = 4n − 3",
   "py": "a = lambda n: 4 * n - 3\nassert a(5) == 17 and a(12) == 45 and a(1) == 1 and a(2) - a(1) == 4\nprint('a_n = 4n - 3')"
  },
  {
   "lvl": 2,
   "q": "Find the sum of the first 10 terms of the geometric sequence 3, 6, 12, 24, …",
   "steps": [
    "① a₁ = 3, r = 6/3 = 2",
    "② Sₙ = a₁(1 − rⁿ)/(1 − r)",
    "③ S₁₀ = 3(1 − 2¹⁰)/(1 − 2) = 3·1023",
    "④ = 3069"
   ],
   "ans": "S₁₀ = 3069",
   "py": "terms = [3 * 2 ** k for k in range(10)]\nassert sum(terms) == 3 * (1 - 2 ** 10) // (1 - 2) == 3069\nprint('S10 =', sum(terms))"
  },
  {
   "lvl": 2,
   "q": "Evaluate Σ_{k=1}^{25} (3k − 2).",
   "steps": [
    "① 첫 항 k = 1: 1, 끝 항 k = 25: 73 (등차, 공차 3)",
    "② 항 수 25",
    "③ S = 25(1 + 73)/2 = 925",
    "④ 다른 길: 3·(25·26/2) − 2·25 = 975 − 50 = 925"
   ],
   "ans": "925",
   "py": "s = sum(3 * k - 2 for k in range(1, 26))\nassert s == 925 == 3 * 25 * 26 // 2 - 2 * 25\nprint('sum =', s)"
  },
  {
   "lvl": 3,
   "q": "Write the repeating decimal 0.363636… as a fraction in lowest terms by using an infinite geometric series.",
   "steps": [
    "① 0.3636… = 0.36 + 0.0036 + 0.000036 + …",
    "② a₁ = 36/100, r = 1/100 (절댓값 < 1 → 수렴)",
    "③ S = (36/100)/(1 − 1/100) = (36/100)/(99/100) = 36/99",
    "④ 약분: 4/11",
    "⑤ 검산: 4 ÷ 11 = 0.363636…"
   ],
   "ans": "4/11",
   "py": "from fractions import Fraction as F\nS = F(36, 100) / (1 - F(1, 100))\nassert S == F(4, 11)\nassert str(4 / 11).startswith('0.363636')\nprint('0.3636... =', S)"
  },
  {
   "lvl": 3,
   "q": "(예시 값) 2 MHz 펄스가 연부조직을 지난다. 감쇠계수를 약 0.5 dB/cm/MHz로 근사하면(편도 기준) 1 cm마다 세기는 몇 배가 되는가? 깊이 n cm에서의 상대 세기 Iₙ/I₀를 일반항으로 쓰고, 10 cm에서의 값을 구하라. Round r to the nearest thousandth.",
   "steps": [
    "① cm당 손실 = 0.5 × 2 = 1 dB",
    "② −1 dB = 10·log₁₀(r) → r = 10^(−0.1) ≈ 0.794",
    "③ 매 cm 같은 비율 → 등비수열: Iₙ/I₀ = rⁿ = 10^(−0.1n)",
    "④ n = 10: 10^(−1) = 0.1 (총 10 dB 손실)"
   ],
   "ans": "r ≈ 0.794, Iₙ/I₀ = 10^(−0.1n), 10 cm에서 0.1",
   "py": "import math\nr = 10 ** (-0.5 * 2 / 10)\nassert round(r, 3) == 0.794\nassert math.isclose(r ** 10, 0.1)\nassert math.isclose(10 * math.log10(r ** 10), -10)\nprint('r =', round(r, 3), ' I10/I0 =', round(r ** 10, 3))"
  }
 ],
 "traps": [
  {
   "wrong": "7, 11, 15, …의 20번째 항: a₂₀ = 7 + 20·4 = 87",
   "why": "첫 항에서 20번째 항까지 d를 더하는 단계는 19번이다(off-by-one). 공식 aₙ = a₁ + (n − 1)d의 n − 1을 n으로 썼다",
   "fix": "a₂₀ = 7 + 19·4 = 83",
   "py": "assert [7 + 4 * k for k in range(20)][-1] == 83\nprint(83)"
  },
  {
   "wrong": "1 + 2 + 4 + 8 + … = a₁/(1 − r) = 1/(1 − 2) = −1",
   "why": "무한등비급수 공식은 공비 절댓값 < 1일 때만 쓸 수 있다. r = 2이면 항이 커지기만 해서 합은 발산(diverge)한다. 양수만 더했는데 음수가 나온 것도 신호",
   "fix": "r = 2이므로 이 급수는 발산하며 합이 없다"
  },
  {
   "wrong": "8, −4, 2, −1, …의 무한합: r = 1/2 → S = 8/(1 − 1/2) = 16",
   "why": "부호가 번갈아 바뀌므로 공비는 −1/2이다. 비를 구할 때 부호를 버렸다",
   "fix": "S = 8/(1 − (−1/2)) = 8/(3/2) = 16/3",
   "py": "from fractions import Fraction as F\nr = F(-4, 8)\nassert r == F(-1, 2)\nassert F(8) / (1 - r) == F(16, 3)\nprint('S =', F(8) / (1 - r))"
  },
  {
   "wrong": "Σ_{k=1}^{25} (3k − 2) = 3·Σk − 2 = 3·325 − 2 = 973",
   "why": "상수 −2도 k = 1부터 25까지 25번 더해진다. 시그마는 각 항에 −2가 들어 있다는 뜻이다",
   "fix": "3·325 − 2·25 = 975 − 50 = 925"
  },
  {
   "wrong": "3, 6, 12, …의 S₁₀ = 3(1 − 2⁹)/(1 − 2) = 1533",
   "why": "부분합 공식에는 rⁿ(여기서 2¹⁰)이 들어간다. 일반항의 rⁿ⁻¹과 섞었다",
   "fix": "S₁₀ = 3(1 − 2¹⁰)/(1 − 2) = 3069"
  }
 ],
 "essay": {
  "q": "등차수열과 등비수열을 일차함수·지수함수와 연결해 설명하고, 부분합과 무한등비급수 공식의 유도 원리와 수렴 조건을 서술한 뒤 초음파 맥락의 예를 하나 들어라.",
  "intro": "등차수열과 등비수열은 각각 일차함수와 지수함수를 자연수에서만 본 것이므로, 함수의 성질로 이해하면 공식과 판별 기준이 함께 정리된다.",
  "body": [
   "판별: 차가 일정하면 arithmetic sequence(common difference d), 비가 일정하면 geometric sequence(common ratio r). 일반항에는 단계 수 n − 1이 들어간다.",
   "등차 partial sum은 앞뒤로 짝지으면 각 쌍이 a₁ + aₙ이라 Sₙ = n(a₁ + aₙ)/2, 등비는 S − rS로 가운데 항이 지워져 Sₙ = a₁(1 − rⁿ)/(1 − r)이다.",
   "infinite geometric series는 rⁿ → 0이 되는 −1 < r < 1에서만 converge하여 a₁/(1 − r)이고, 그 밖에서는 diverge한다. 0.3636… = 4/11 같은 순환소수 변환이 대표 응용이다.",
   "초음파 예: 13 μs rule에서 깊이 1, 2, 3 cm의 에코 시간 13, 26, 39 μs는 등차수열이고, 근사 감쇠 0.5 dB/cm/MHz로 2 MHz에서 cm마다 세기가 약 0.794배가 되는 것은 등비수열이다."
  ],
  "concl": "수열을 함수로, 공식을 유도 과정으로 기억하면 off-by-one·지수·수렴 조건 실수를 스스로 잡을 수 있다.",
  "kw": [
   "arithmetic",
   "geometric",
   "common ratio",
   "partial sum",
   "converge",
   "sigma",
   "n − 1",
   "13 μs"
  ]
 },
 "rel": [
  "el-growth-decay",
  "el-attenuation",
  "fn-linear-models"
 ],
 "runs": [
  "a20 = 83  S20 = 900  geo S10 = 3069\n무한합 = 4/11  8항까지 = 0.3636363636363636",
  "depth  echo time  rel. intensity\n  1 cm     13 us   0.794\n  2 cm     26 us   0.631\n  3 cm     39 us   0.501\n  4 cm     52 us   0.398\n  5 cm     65 us   0.316"
 ]
}
);
