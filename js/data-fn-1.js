/* 대수 코넬 노트 데이터 (fn1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fn-course-map",
 "s": "fn",
 "area": "기초 대수",
 "title": "과목 지도: MATH 1314와 초음파 과정의 수학",
 "kw": [
  "College Algebra",
  "MATH 1314",
  "prerequisite",
  "learning outcome",
  "PHYS 1410",
  "SPI",
  "word problem",
  "Desmos"
 ],
 "cues": [
  [
   "ACC 초음파(Traditional Program) 지원에서 MATH 1314는 어떤 위치인가?",
   "MATH 1314 College Algebra는 필수 선수과목(prerequisite)이다(Core Curriculum 목록의 다른 수학도 인정, 5년 이내). 게다가 PHYS 1410의 선수이기도 해서, 대수를 먼저 끝내야 물리 → 초음파 과정으로 이어진다. 선수과목은 과목별 C 이상, 선수과목 GPA 2.7이 기준이다."
  ],
  [
   "MATH 1314 강의계획서의 학습 성과(SLO) 5개를 한 줄씩 말해 보라.",
   "① 함수의 성질: 정의역·치역(domain and range), 연산, 합성, 역함수 ② 다항·유리·지수·로그 함수를 알아보고 적용, 관련 방정식 풀이 ③ 그래프·기호·수치 기법(graphical, symbolic, numeric) ④ 고차 다항식·유리함수의 모든 근 구하기 ⑤ 행렬로 연립일차방정식 풀기."
  ],
  [
   "대수 문제를 받았을 때 \"그래프·기호·수치\" 중 무엇으로 먼저 접근할지 어떻게 판단하나?",
   "정확한 해가 필요하고 식이 인수분해·변형으로 풀리는 꼴이면 기호(symbolic)가 먼저다. 해의 개수·대략 위치·추세가 궁금하거나 기호로 풀기 어려우면 그래프(Desmos)로 감을 잡고, 값 표(numeric)로 검산한다. 실전에서는 기호로 풀고 그래프·수치로 확인하는 조합이 가장 안전하다."
  ],
  [
   "초음파 물리의 \"13 microsecond rule\"이 왜 대수 문제인가?",
   "연부조직 음속 1.54 mm/μs에서 깊이 d의 반사는 왕복 2d를 가야 하므로 t = 2d/c, 즉 d = ct/2라는 일차식이다. d = 1 cm = 10 mm를 넣으면 t = 20/1.54 ≈ 13 μs가 나온다. 공식 변형(literal equation)과 단위 환산이 핵심이고 물리 지식은 거의 필요 없다."
  ],
  [
   "미국 교재의 지시어 Simplify, Solve, Evaluate는 어떻게 다른가?",
   "Simplify는 식(expression)을 더 간단한 같은 식으로 바꾸라는 뜻이라 등호를 세워 x를 구하면 틀린다. Solve는 방정식·부등식(equation/inequality)의 해를 구하라는 뜻이고 답은 값·집합·구간이다. Evaluate는 주어진 값을 대입해 수 하나를 내라는 뜻이다."
  ],
  [
   "대수 학습에서 메타인지(metacognition)를 키우는 가장 구체적인 습관은?",
   "풀기 전에 확신도(confidence)를 적고, 푼 뒤 검산 결과와 비교하는 것이다. \"맞혔지만 확신 낮음\"과 \"틀렸지만 확신 높음\"이 복습 우선순위를 알려 준다. 특히 후자는 이해했다고 착각하는 지점이라 함정 점검으로 반복한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 오스틴의 공립 초음파 과정인 ACC(Austin Community College) 초음파 Traditional Program은 **MATH 1314 College Algebra**를 필수 선수과목으로 요구한다(또는 Core Curriculum 목록의 다른 수학, 5년 이내).\n- 함께 요구되는 선수과목: BIOL 2401, BIOL 2402(해부생리), PHYS 1410, DMSO 1110. 그리고 **MATH 1314는 PHYS 1410의 선수**다. 그래서 순서는 대수 → 물리 → 초음파 전공이 자연스럽다.\n- 기준: 선수과목 GPA 2.7, 과목별 C 이상, 5년 이내, 재수강은 1회까지(높은 성적 반영). 지원 기간 4/1~6/1, 가을 입학(ACC 초음파 지원 안내, 2026-12-27 확인).\n- 졸업 뒤 ARDMS 자격 경로에서는 물리·장비 시험인 **SPI(Sonography Principles and Instrumentation)**가 모든 ARDMS 자격 트랙에 필요하다(ardms.org → inteleos.org SPI 안내). 대수는 이 물리 시험까지 이어지는 계산 기반이다.\n## 2. 강의계획서의 학습 성과(SLO) → 이 사이트의 주제 지도\nACC MATH 1314 강의계획서(2026 여름)의 SLO 5개를 사이트 주제와 연결하면 다음과 같다. 교재는 Rockswold, College Algebra with Modeling & Visualization 6판(Pearson, MyLab)이다.\n\n| SLO | 핵심 | 이 사이트의 주요 주제 |\n|---|---|---|\n| ① properties of functions | 정의역·치역, 연산, 합성, 역함수 | 함수 개념 영역 전체 |\n| ② polynomial, rational, exponential, logarithmic | 함수 인식·적용, 관련 방정식 | 이차·다항·유리·지수·로그 |\n| ③ graphical, symbolic, numeric | 세 가지 표현으로 같은 문제 보기 | 그래프 읽기, 변환, 모델링 |\n| ④ all roots of higher degree | 고차 다항식·유리함수의 모든 근 | 나눗셈·유리근 정리·대수학의 기본정리 |\n| ⑤ systems using matrices | 행렬로 연립방정식 | 첨가행렬·가우스 소거·역행렬 |\n\n- 텍사스 ACGM 과목 설명에는 수열·급수(sequences, series), 확률, 원뿔곡선(conics)이 \"추가 주제\"로 들어갈 수 있다. 이 사이트는 수열·급수를 추가 주제로 다룬다.\n- 기초 대수 영역(실수, 지수, 다항식, 인수분해, 유리식, 일차방정식, 단위)은 SLO에 직접 이름이 없지만 모든 SLO의 바닥이다. 여기가 약하면 나머지 전부에서 계산 실수가 난다.\n## 3. 초음파 과정에서 대수가 쓰이는 곳\n| 초음파 개념 | 대수 형태 | 관련 주제 |\n|---|---|---|\n| c = fλ (음속·주파수·파장) | 반비례, 공식 변형 | 일차방정식과 공식 변형, 변동 |\n| 13 μs 규칙 (왕복 시간 → 깊이) | d = ct/2 일차식 | 단위 환산·비율 |\n| 데시벨 dB | 10·log₁₀(I₂/I₁) | 로그 척도: 데시벨 |\n| 감쇠(attenuation) | dB 손실 ≈ 0.5 dB/cm/MHz × 깊이 × 주파수 (근사) | 초음파 감쇠 |\n| 세기와 거리 | 역제곱 법칙 | 반비례·역제곱 모델 |\n\n아래 코드는 13 μs 규칙과 \"3 dB ≈ 2배\" 규칙이 사실상 대수 계산임을 보여 준다.\n~~~python\nimport math\nc = 1.54                      # mm/μs  (= 1540 m/s)\nt_1cm = 2 * 10 / c            # 깊이 1 cm → 왕복 20 mm\nprint(f'깊이 1 cm 왕복 시간 = {t_1cm:.2f} μs')\nassert round(t_1cm) == 13\nfor ratio in (2, 10, 100, 0.5):\n    print(f'세기 비 {ratio:>5} → {10 * math.log10(ratio):6.2f} dB')\nassert math.isclose(10 * math.log10(2), 3.01, abs_tol=0.01)\n~~~\n## 4. 영어 수학 문장 읽기\n미국 강의·MyLab·시험은 지시어 하나로 답의 형태를 정한다. 지시어를 잘못 읽으면 계산이 맞아도 틀린다.\n\n| 지시어 | 뜻 | 답의 형태 |\n|---|---|---|\n| Simplify | 같은 식을 간단히 | 식 (등호로 풀지 않음) |\n| Solve | 방정식·부등식의 해 | 값, 해집합, 구간 |\n| Evaluate | 값을 대입해 계산 | 수 하나 |\n| Factor / Expand | 인수분해 / 전개 | 곱의 꼴 / 합의 꼴 |\n| Write in interval notation | 구간 표기로 | [a, b), (−∞, 3] |\n| Round to the nearest tenth | 소수 첫째 자리까지 반올림 | 4.7 |\n| Exact answer | 근사하지 말 것 | √2, ln 3, 2/3 |\n\n- word problem은 \"Let x be ...\"로 변수를 정의하는 습관이 핵심이다. 무엇을 x로 둘지 정하는 순간 절반이 풀린다.\n- 자주 나오는 영어 표현: \"is directly proportional to\"(정비례), \"varies inversely as\"(반비례), \"at most\"(≤), \"at least\"(≥), \"exceeds\"(>).\n## 5. 학습 전략: 이 사이트를 쓰는 순서\n~~~text\n① 주제 노트 읽기 (원리 → 절차 → 함정)\n② 단서 질문 회상: 답을 보기 전에 말로 설명, 확신도 표시\n③ 풀이 연습: 단계를 하나씩 열며 스스로 다음 단계 예측\n④ 함정 점검: 틀린 풀이에서 오류 위치 찾기\n⑤ 간격 복습: 확신 높았는데 틀린 문항부터\n⑥ 답안 연습: 도입·전개·결론으로 원리를 서술\n~~~\n- 계산기 정책: ACC MATH 1314 강의계획서는 Desmos Scientific/Graphing을 권장하고(시험 문항에 링크), 시험 중 휴대용 계산기는 쓸 수 없다. 평소에도 Desmos로 연습해 두는 것이 실전과 같다.\n- 파이썬은 개념 검산 도구로 쓴다. 손으로 푼 뒤 값 몇 개를 넣어 확인하는 습관이 시험장에서는 Desmos 검산으로 바뀐다.\n## 6. 흔한 실수와 함정\n- **지시어 무시**: Simplify 문제에 \"= 0\"을 세워 x를 구한다. 식과 방정식(expression vs equation)을 구분하라.\n- **왕복을 잊음**: 13 μs 규칙을 편도 거리로 계산해 깊이를 2배로 낸다. 초음파 반사는 항상 왕복이다.\n- **dB를 배수로 착각**: 6 dB를 \"6배\"로 읽는다. 3 dB ≈ 2배이므로 6 dB ≈ 4배다.\n- **선수과목 기준 혼동**: 과목별 C 이상과 GPA 2.7은 별개의 조건이다. 평균이 높아도 한 과목이 C 미만이면 안 된다.\n- **영어 단어를 한국식으로 번역해 의미가 바뀜**: \"at most 5\"는 \"최대 5\", 즉 ≤ 5다. \"5 이하\"와 같다.\n> 메타인지 포인트: \"대수는 고등학교 때 했으니 안다\"는 느낌이 가장 큰 착각이다. 영어 지시어로 문제를 읽고, 답의 형태(구간 표기·반올림 자리·exact)까지 맞히는지 직접 확인해야 안다고 말할 수 있다.",
 "sum": "MATH 1314 College Algebra는 ACC 초음파 과정의 필수 선수과목이자 PHYS 1410의 선수로, 함수의 성질·다항/유리/지수/로그 함수·고차식의 근·행렬 연립방정식이 핵심 SLO다. 초음파의 c = fλ, 13 μs 규칙, 데시벨, 감쇠는 모두 공식 변형·비례·로그 계산이므로, 영어 지시어를 정확히 읽고 검산하는 습관이 과목 전체의 바탕이다.",
 "terms": [
  {
   "en": "College Algebra",
   "ko": "대학 대수",
   "d": "MATH 1314의 과목명. 함수 중심의 대수 과목으로, 미적분 이전 단계"
  },
  {
   "en": "prerequisite",
   "ko": "선수과목",
   "d": "등록·지원 전에 먼저 이수해야 하는 과목. 발음 pre-REQ-ui-zit. 강의계획서와 지원 안내에 반드시 나옴"
  },
  {
   "en": "student learning outcome (SLO)",
   "ko": "학습 성과",
   "d": "과목을 마치면 할 수 있어야 하는 것. 시험 범위의 근거"
  },
  {
   "en": "expression vs equation",
   "ko": "식 vs 방정식",
   "d": "등호가 없으면 expression(Simplify 대상), 있으면 equation(Solve 대상)"
  },
  {
   "en": "evaluate",
   "ko": "값을 구하다",
   "d": "\"Evaluate f(3)\"처럼 대입해서 수 하나를 내라는 지시어"
  },
  {
   "en": "exact answer",
   "ko": "정확한 답",
   "d": "√2, π, ln 3 같은 꼴을 그대로 두라는 뜻. 반올림하면 감점"
  },
  {
   "en": "round to the nearest tenth",
   "ko": "소수 첫째 자리까지 반올림",
   "d": "tenth=0.1, hundredth=0.01. 반올림 자리를 틀리면 MyLab에서 오답 처리"
  },
  {
   "en": "word problem",
   "ko": "문장제",
   "d": "영어 문장으로 된 응용 문제. \"Let x be ...\"로 변수 정의부터"
  },
  {
   "en": "Sonography Principles and Instrumentation (SPI)",
   "ko": "초음파 원리·장비 시험",
   "d": "ARDMS의 물리·장비 시험. 모든 ARDMS 자격 트랙에 필요"
  },
  {
   "en": "graphing calculator",
   "ko": "그래프 계산기",
   "d": "ACC MATH 1314는 Desmos Graphing/Scientific을 권장, 시험 중 휴대용 계산기 불가"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An echo returns to the transducer 65 μs after the pulse is sent. Assuming soft tissue (13 μs per cm of depth), find the depth of the reflector in cm.",
   "steps": [
    "① 13 μs 규칙: 왕복 13 μs = 깊이 1 cm",
    "② 깊이 = 65 ÷ 13",
    "③ = 5 cm"
   ],
   "ans": "5 cm",
   "py": "t = 65\ndepth = t / 13\nassert depth == 5\n# 1.54 mm/μs로 직접 계산해도 거의 같다: d = c·t/2\nd_mm = 1.54 * t / 2\nassert abs(d_mm / 10 - 5) < 0.01\nprint(\"depth =\", depth, \"cm;\", round(d_mm / 10, 3), \"cm by d = ct/2\")"
  },
  {
   "lvl": 1,
   "q": "Evaluate 2x² − 3x + 4 for x = −2.  (지시어 Evaluate: 수 하나로 답)",
   "steps": [
    "① x = −2 대입: 2(−2)² − 3(−2) + 4",
    "② (−2)² = 4이므로 2·4 = 8, −3(−2) = +6",
    "③ 8 + 6 + 4 = 18"
   ],
   "ans": "18",
   "py": "x = -2\nval = 2 * x**2 - 3 * x + 4\nassert val == 18\nprint(val)"
  },
  {
   "lvl": 2,
   "q": "가상의 성적: MATH 1314 B, BIOL 2401 A, BIOL 2402 C, PHYS 1410 B, DMSO 1110 A. 텍사스 공통 과목번호의 둘째 자리를 학점(credit hours)으로 보고(3, 4, 4, 4, 1), A=4, B=3, C=2로 학점 가중 GPA를 구하라. Round to the nearest hundredth. 2.7 이상인가?",
   "steps": [
    "① 학점: 1314→3, 2401→4, 2402→4, 1410→4, 1110→1 (합 16)",
    "② 점수×학점: 3·3 + 4·4 + 2·4 + 3·4 + 4·1",
    "③ = 9 + 16 + 8 + 12 + 4 = 49",
    "④ GPA = 49/16 = 3.0625 ≈ 3.06",
    "⑤ 3.06 ≥ 2.7 → 기준 충족(각 과목 C 이상도 충족)"
   ],
   "ans": "GPA ≈ 3.06 (2.7 이상)",
   "py": "from fractions import Fraction as F\nhours = [3, 4, 4, 4, 1]\npoints = [3, 4, 2, 3, 4]\ngpa = F(sum(h * p for h, p in zip(hours, points)), sum(hours))\nassert gpa == F(49, 16)\nassert round(float(gpa), 2) == 3.06 and gpa >= F(27, 10)\nprint(\"GPA =\", gpa, \"=\", round(float(gpa), 2))"
  },
  {
   "lvl": 3,
   "q": "가상의 예: MATH 1314 C(3학점), BIOL 2401 C(4), BIOL 2402 B(4), DMSO 1110 A(1)를 받았다. PHYS 1410(4학점)에서 최소 어떤 성적을 받아야 학점 가중 선수과목 GPA가 2.7 이상이 되는가? (A=4, B=3, C=2)",
   "steps": [
    "① 현재 점수 합: 2·3 + 2·4 + 3·4 + 4·1 = 30 (12학점)",
    "② PHYS 점수를 g라 하면 (30 + 4g)/16 ≥ 2.7",
    "③ 30 + 4g ≥ 43.2 → 4g ≥ 13.2 → g ≥ 3.3",
    "④ B(3)이면 42/16 = 2.625 < 2.7, A(4)면 46/16 = 2.875",
    "⑤ 최소 A가 필요"
   ],
   "ans": "A (g ≥ 3.3이므로 B로는 부족)",
   "py": "from fractions import Fraction as F\nbase = 2*3 + 2*4 + 3*4 + 4*1\nassert base == 30\nneed = (F(27, 10) * 16 - base) / 4\nassert need == F(33, 10)\nok = [g for g in (2, 3, 4) if F(base + 4 * g, 16) >= F(27, 10)]\nassert ok == [4]\nprint(\"need g >=\", float(need), \"; B gives\", float(F(base + 12, 16)), \"; A gives\", float(F(base + 16, 16)))"
  },
  {
   "lvl": 2,
   "q": "Soft tissue speed is 1540 m/s. Convert it to mm/μs, then find the round-trip time (in μs, to the nearest tenth) for a reflector 8 cm deep.",
   "steps": [
    "① 1540 m/s = 1540 × 1000 mm / 10⁶ μs = 1.54 mm/μs",
    "② 왕복 거리 = 2 × 80 mm = 160 mm",
    "③ t = 160 / 1.54 ≈ 103.9 μs",
    "④ 13 μs 규칙 확인: 8 × 13 = 104 μs ✓"
   ],
   "ans": "1.54 mm/μs, t ≈ 103.9 μs",
   "py": "import math\nc = 1540 * 1000 / 10**6\nassert math.isclose(c, 1.54)\nt = 2 * 80 / c\nassert round(t, 1) == 103.9\nprint(c, \"mm/us;\", round(t, 1), \"us; rule:\", 8 * 13)"
  }
 ],
 "traps": [
  {
   "wrong": "Simplify: 3(x − 2) + 6 → 3x − 6 + 6 = 0 으로 놓고 3x = 0, 답 x = 0",
   "why": "Simplify는 식을 간단히 하라는 지시어다. 등호를 세워 방정식으로 바꾼 것 자체가 오류다.",
   "fix": "3(x − 2) + 6 = 3x − 6 + 6 = 3x. 답은 식 3x",
   "py": "for x in range(-5, 6):\n    assert 3 * (x - 2) + 6 == 3 * x\nprint(\"3(x-2)+6 == 3x for all tested x\")"
  },
  {
   "wrong": "반사파가 26 μs에 돌아왔다. 1.54 mm/μs × 26 μs = 40 mm이므로 깊이 4 cm",
   "why": "c × t는 왕복 거리다. 펄스는 반사체까지 갔다가 돌아오므로 깊이는 그 절반이다.",
   "fix": "d = ct/2 = 1.54 × 26 / 2 ≈ 20 mm = 2 cm. 13 μs 규칙으로도 26/13 = 2 cm",
   "py": "d = 1.54 * 26 / 2\nassert round(d / 10, 1) == 2.0\nprint(round(d, 2), \"mm\")"
  },
  {
   "wrong": "게인을 6 dB 올렸으니 세기가 6배가 되었다",
   "why": "dB는 비율의 로그다. 6 dB는 10^(0.6) ≈ 3.98배, 즉 약 4배다. 덧셈 척도와 곱셈 척도를 혼동했다.",
   "fix": "3 dB ≈ 2배이므로 6 dB = 3 dB + 3 dB ≈ 2 × 2 = 4배(세기 기준)",
   "py": "import math\nr = 10 ** (6 / 10)\nassert math.isclose(r, 3.98, abs_tol=0.01)\nprint(round(r, 2))"
  },
  {
   "wrong": "x ≥ 3 을 interval notation으로: [3, ∞]",
   "why": "∞는 수가 아니라 끝이 없다는 표시라 포함될 수 없다. ∞ 쪽은 항상 소괄호다.",
   "fix": "[3, ∞)"
  }
 ],
 "essay": {
  "q": "MATH 1314가 초음파사 과정에서 왜 선수과목인지, SLO와 초음파 물리 계산을 연결해 설명하고, 이 과목을 메타인지적으로 공부하는 계획을 제시하라.",
  "intro": "MATH 1314 College Algebra는 ACC 초음파 과정의 필수 선수과목이자 PHYS 1410의 선수로, 초음파 물리와 SPI 시험으로 이어지는 계산 기반이다.",
  "body": [
   "SLO는 함수의 성질, 다항·유리·지수·로그 함수와 방정식, 그래프·기호·수치 기법, 고차식의 모든 근, 행렬 연립방정식으로 구성된다.",
   "초음파의 c = fλ는 반비례와 공식 변형, 13 μs 규칙은 d = ct/2라는 일차식과 단위 환산, 데시벨과 감쇠는 로그 척도 계산이다.",
   "미국 강의에서는 Simplify·Solve·Evaluate 같은 지시어와 interval notation, 반올림 자리 같은 답의 형태가 채점 기준이므로 영어 문제 읽기를 함께 훈련해야 한다.",
   "공부는 단서 질문 회상과 확신도 표시, 단계형 풀이, 틀린 풀이 찾기, 간격 복습 순으로 하고, Desmos와 값 대입으로 검산하는 습관을 들인다."
  ],
  "concl": "결국 이 과목은 공식 암기가 아니라 식을 세우고 변형하고 검산하는 능력을 기르는 과정이며, 그 능력이 초음파 물리 계산의 정확성으로 이어진다.",
  "kw": [
   "MATH 1314",
   "prerequisite",
   "PHYS 1410",
   "SLO",
   "13 μs",
   "dB",
   "interval notation",
   "확신도",
   "Desmos"
  ]
 },
 "rel": [
  "fn-units-ratios",
  "el-sono-physics-math",
  "el-exam-strategy"
 ],
 "runs": [
  "깊이 1 cm 왕복 시간 = 12.99 μs\n세기 비     2 →   3.01 dB\n세기 비    10 →  10.00 dB\n세기 비   100 →  20.00 dB\n세기 비   0.5 →  -3.01 dB"
 ]
},
{
 "id": "fn-real-numbers",
 "s": "fn",
 "area": "기초 대수",
 "title": "실수 체계·연산 순서·절댓값·구간 표기",
 "kw": [
  "real numbers",
  "rational number",
  "irrational number",
  "order of operations",
  "absolute value",
  "interval notation",
  "set-builder notation"
 ],
 "cues": [
  [
   "유리수(rational)와 무리수(irrational)를 소수 표현으로 어떻게 구분하나?",
   "유리수는 두 정수의 비 p/q(q ≠ 0)로 쓸 수 있는 수로, 소수로 쓰면 유한소수이거나 순환소수다. 무리수는 비로 쓸 수 없고 소수가 끝나지도 순환하지도 않는다(√2, π). 계산기 화면에 소수가 길게 나온다고 무리수인 것은 아니다."
  ],
  [
   "−3²과 (−3)²이 다른 이유는?",
   "연산 순서에서 지수가 단항 마이너스(부호)보다 먼저다. −3²은 −(3²) = −9이고, (−3)²은 괄호 안의 −3 전체를 제곱해 9다. 계산기에 음수를 대입할 때 괄호를 빠뜨리면 이 오류가 생긴다."
  ],
  [
   "8 ÷ 2 × 4처럼 같은 순위의 연산이 이어지면 어떻게 계산하나? PEMDAS가 오해를 부르는 지점은?",
   "곱셈과 나눗셈, 덧셈과 뺄셈은 각각 같은 순위이고 왼쪽부터 계산한다. 그래서 8 ÷ 2 × 4 = 4 × 4 = 16이다. PEMDAS의 M이 D보다 앞에 있어 곱셈이 먼저라고 오해하기 쉽다."
  ],
  [
   "절댓값 |x|의 정확한 정의와, |a − b|가 뜻하는 것은?",
   "|x| = x (x ≥ 0), |x| = −x (x < 0)인 구간별 정의다. x가 음수이면 −x는 양수가 된다. |a − b|는 수직선에서 a와 b 사이의 거리(distance)이고, 그래서 |x − 4| ≤ 0.2는 \"4에서 0.2 이내\"로 읽는다."
  ],
  [
   "부등식 해를 쓸 때 interval notation의 대괄호와 소괄호는 언제 쓰나?",
   "끝점을 포함하면(≤, ≥) 대괄호 [ ], 포함하지 않으면(<, >) 소괄호 ( )를 쓴다. ±∞는 수가 아니므로 항상 소괄호다. 떨어진 두 구간은 합집합 ∪로 잇는다."
  ],
  [
   "\"x < −1 or x ≥ 2\"와 \"−1 < x and x ≤ 2\"의 구간 표기는? or/and는 어떤 집합 연산인가?",
   "or는 합집합(union)이라 (−∞, −1) ∪ [2, ∞)이고, and는 교집합(intersection)이라 (−1, 2]이다. 복합 부등식 −1 < x ≤ 2는 and의 줄임 표현이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 실수(real numbers) = 유리수(rational) ∪ 무리수(irrational). 수직선 위의 모든 점이 실수다.\n- 연산 순서(order of operations)는 괄호 → 지수 → 곱셈·나눗셈(왼쪽부터) → 덧셈·뺄셈(왼쪽부터). 미국 교실에서는 PEMDAS(\"Please Excuse My Dear Aunt Sally\")로 외운다.\n- 절댓값(absolute value)은 \"거리\"이고, 정의는 구간별(piecewise)이다.\n- 미국 교재는 부등식의 답을 거의 항상 **interval notation**으로 요구한다. 한국식 \"x ≥ 3\"만 쓰면 형식 오답이 될 수 있다.\n## 2. 수 체계\n| 집합 | 영어 | 예 | 포함 관계 |\n|---|---|---|---|\n| 자연수 | natural numbers | 1, 2, 3 | 가장 작은 집합 |\n| 0 이상의 정수 | whole numbers | 0, 1, 2 | 자연수 + 0 |\n| 정수 | integers | −2, 0, 5 | whole + 음의 정수 |\n| 유리수 | rational numbers | 3/4, −0.5, 0.272727... | p/q 꼴, 유한·순환소수 |\n| 무리수 | irrational numbers | √2, π, e | 유리수가 아닌 실수 |\n| 실수 | real numbers | 위의 모든 수 | 유리수 ∪ 무리수 |\n\n- whole numbers는 한국 교과에 딱 맞는 용어가 없다. 0을 포함하는 자연수라고 기억하자.\n- √49 = 7은 근호가 있어도 정수(유리수)다. \"근호가 보이면 무리수\"는 착각이다.\n- 순환소수는 분수로 바꿀 수 있다: x = 0.272727...이면 100x − x = 27이므로 x = 27/99 = 3/11.\n## 3. 연산 순서의 원리와 함정\n- 지수는 바로 왼쪽의 수(또는 괄호)에만 붙는다. 그래서 −3² = −9, 2·3² = 18, (2·3)² = 36.\n- 분수 막대(fraction bar)는 보이지 않는 괄호다. (6 + 4)/2 = 5이지만 계산기에 6 + 4 ÷ 2를 치면 8이 나온다.\n- 6 ÷ 2(1 + 2) 같은 식은 \"곱셈 기호 생략이 우선인가\"에 따라 9 또는 1로 읽혀 모호하다. 표준 규칙(왼쪽부터)이면 9다. 직접 식을 쓸 때는 괄호로 의도를 분명히 하라.\n~~~python\nfrom fractions import Fraction as F\nprint(-3**2, (-3)**2)          # 파이썬도 지수가 부호보다 먼저\nassert -3**2 == -9 and (-3)**2 == 9\nprint(8 / 2 * 4, 8 / (2 * 4))  # 같은 순위는 왼쪽부터\nassert 8 / 2 * 4 == 16\nprint((6 + 4) / 2, 6 + 4 / 2)  # 분수 막대 = 괄호\nx = F(27, 99)\nprint('0.272727... =', x)\nassert x == F(3, 11)\n~~~\n## 4. 절댓값: 정의와 거리\n~~~text\n|x| =  x   (x ≥ 0)\n|x| = −x   (x < 0)     ← x가 음수면 −x는 양수\n|a − b| = a와 b 사이의 거리\n|x − c| ≤ r  ⇔  c − r ≤ x ≤ c + r   (c에서 r 이내)\n~~~\n- |−5| = 5, |3 − π| = π − 3(3 − π가 음수이므로 부호를 바꾼다).\n- 의료 맥락: 측정 장비 허용 오차를 \"the measurement must be within 0.2 cm of 4.0 cm\"라고 하면 |x − 4.0| ≤ 0.2, 즉 [3.8, 4.2]다. 절댓값 부등식은 \"허용 오차(tolerance)\"의 언어다. 자세한 풀이는 \"일차·복합·절댓값 방정식과 부등식\" 주제.\n## 5. 구간 표기와 집합 표기\n| 부등식 | set-builder | interval notation | 수직선 표시 |\n|---|---|---|---|\n| −2 < x ≤ 5 | {x : −2 < x ≤ 5} | (−2, 5] | 열린 점, 닫힌 점 |\n| x ≥ 3 | {x : x ≥ 3} | [3, ∞) | 닫힌 점, 오른쪽 화살표 |\n| x < 0 | {x : x < 0} | (−∞, 0) | 열린 점, 왼쪽 화살표 |\n| x < −1 또는 x ≥ 2 | 두 조건 or | (−∞, −1) ∪ [2, ∞) | 두 조각 |\n| 모든 실수 | ℝ | (−∞, ∞) | 전체 |\n\n- 표의 콜론(:)은 세로 막대와 같은 뜻(such that)이다. 교재에서는 {x | x ≥ 3}처럼 많이 쓰고 \"the set of all x such that x is greater than or equal to 3\"으로 읽는다.\n- 미국 교재 일부는 열린 점(open circle)·닫힌 점(closed/solid dot)으로, 일부는 소괄호·대괄호 모양으로 수직선을 그린다. 뜻은 같다.\n~~~python\ndef member(x, a, b, left_closed, right_closed):\n    ok_left = x >= a if left_closed else x > a\n    ok_right = x <= b if right_closed else x < b\n    return ok_left and ok_right\nINF = float('inf')\ntests = [(-2, False), (5, True), (0, True), (5.01, False)]\nfor x, expected in tests:          # 구간 (−2, 5]\n    got = member(x, -2, 5, False, True)\n    assert got == expected\n    print(f'x = {x:>5}: in (-2, 5]? {got}')\nassert member(10**9, 3, INF, True, False)   # [3, ∞)\n~~~\n## 5-1. 반올림과 유효 자리: 미국 시험의 답 형식\n| 지시 | 뜻 | 예: 103.857 |\n|---|---|---|\n| nearest whole number | 정수로 | 104 |\n| nearest tenth | 0.1 자리 | 103.9 |\n| nearest hundredth | 0.01 자리 | 103.86 |\n| exact answer | 반올림 금지 | 분수·근호 그대로 |\n\n- 반올림은 마지막에 한 번만 한다. 13 μs 규칙처럼 근사 규칙을 쓸 때는 \"약(≈)\"을 붙여 근삿값임을 표시하는 습관을 들이자.\n- 음수의 반올림도 자리 기준은 같다: −2.46을 nearest tenth로 하면 −2.5.\n## 6. 흔한 실수와 함정\n- **−x²를 음수의 제곱으로 읽음**: x = −3일 때 −x² = −(−3)² = −9. \"x²은 항상 양수이니 −x²은 항상 0 이하\"가 맞는 직관이다.\n- **곱셈 먼저**: 8 ÷ 2 × 4를 8 ÷ 8 = 1로 계산. 같은 순위는 왼쪽부터.\n- **|x| = x라고 믿음**: x가 음수이면 |x| = −x. 변수가 들어간 절댓값은 반드시 경우를 나눈다.\n- **∞에 대괄호**: [3, ∞]는 틀린 표기.\n- **or/and 혼동**: or(합집합)를 교집합으로 써서 빈 구간이 나오거나, and를 합집합으로 써서 해가 커진다.\n- **반올림 시점**: 중간 계산에서 반올림하면 오차가 쌓인다. 끝에서 한 번만, 요구된 자리(nearest tenth 등)로 반올림한다.\n> 메타인지 포인트: 연산 순서는 \"안다\"고 느끼지만 실제 실수는 음수 대입과 계산기 입력에서 난다. 음수 대입 문제를 손으로 한 번, 계산기(Desmos)로 한 번 계산해서 두 값이 같은지로 스스로 점검하라.",
 "sum": "실수는 유리수(유한·순환소수, p/q)와 무리수의 합집합이며, 연산 순서는 괄호 → 지수 → 곱·나눗셈(왼쪽부터) → 덧·뺄셈이고 지수는 바로 앞의 수에만 붙는다(−3² = −9). 절댓값은 구간별 정의를 가진 거리 개념이고, 부등식의 답은 끝점 포함 여부에 따라 대괄호·소괄호를 쓰는 interval notation으로 쓴다(∞는 항상 소괄호).",
 "terms": [
  {
   "en": "rational number",
   "ko": "유리수",
   "d": "정수의 비 p/q로 쓸 수 있는 수. 소수로는 terminating(유한) 또는 repeating(순환)"
  },
  {
   "en": "irrational number",
   "ko": "무리수",
   "d": "비로 쓸 수 없는 실수. √2, π. 발음 ih-RASH-uh-nul"
  },
  {
   "en": "whole numbers",
   "ko": "0 이상의 정수",
   "d": "0, 1, 2, ... 한국 교과에 딱 맞는 용어가 없어 자주 헷갈림"
  },
  {
   "en": "integer",
   "ko": "정수",
   "d": "..., −2, −1, 0, 1, 2, ... 발음 IN-tuh-jer"
  },
  {
   "en": "order of operations (PEMDAS)",
   "ko": "연산 순서",
   "d": "Parentheses, Exponents, Multiplication/Division, Addition/Subtraction. 같은 순위는 왼쪽부터"
  },
  {
   "en": "absolute value",
   "ko": "절댓값",
   "d": "수직선에서 0까지의 거리. \"the absolute value of x\""
  },
  {
   "en": "interval notation",
   "ko": "구간 표기",
   "d": "[a, b), (−∞, 3] 같은 표기. \"Write your answer in interval notation\"이 단골 지시어"
  },
  {
   "en": "set-builder notation",
   "ko": "조건 제시법",
   "d": "{x | x > 2} — \"the set of all x such that x is greater than 2\""
  },
  {
   "en": "union / intersection",
   "ko": "합집합 / 교집합",
   "d": "∪는 or, ∩는 and. 복합 부등식의 해를 쓸 때 사용"
  },
  {
   "en": "closed / open interval",
   "ko": "닫힌 / 열린 구간",
   "d": "끝점 포함이면 closed [ ], 미포함이면 open ( )"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Evaluate: −2² + 3(4 − 6)² ÷ 6",
   "steps": [
    "① 괄호: 4 − 6 = −2",
    "② 지수: −2² = −4, (−2)² = 4",
    "③ 곱·나눗셈 왼쪽부터: 3·4 = 12, 12 ÷ 6 = 2",
    "④ −4 + 2 = −2"
   ],
   "ans": "−2",
   "py": "val = -2**2 + 3 * (4 - 6)**2 / 6\nassert val == -2\nprint(val)"
  },
  {
   "lvl": 1,
   "q": "Write {x | −2 < x ≤ 5} and {x | x < −1 or x ≥ 2} in interval notation.",
   "steps": [
    "① −2는 미포함 → (, 5는 포함 → ]: (−2, 5]",
    "② or는 합집합: (−∞, −1) ∪ [2, ∞)",
    "③ ∞ 쪽은 항상 소괄호"
   ],
   "ans": "(−2, 5],  (−∞, −1) ∪ [2, ∞)",
   "py": "def in_a(x): return -2 < x <= 5\ndef in_b(x): return x < -1 or x >= 2\nassert not in_a(-2) and in_a(5) and in_a(0)\nassert in_b(-1.5) and not in_b(-1) and not in_b(1.9) and in_b(2)\nprint(\"checked endpoints\")"
  },
  {
   "lvl": 2,
   "q": "Write 0.363636... as a fraction in lowest terms, and simplify |3 − π| without absolute value bars.",
   "steps": [
    "① x = 0.3636...이라 두면 100x = 36.3636...",
    "② 100x − x = 36 → 99x = 36 → x = 36/99 = 4/11",
    "③ 3 − π < 0이므로 |3 − π| = −(3 − π) = π − 3"
   ],
   "ans": "4/11,  π − 3",
   "py": "from fractions import Fraction as F\nimport math\nx = F(36, 99)\nassert x == F(4, 11)\nassert abs(float(x) - 0.363636363636) < 1e-9\nassert math.isclose(abs(3 - math.pi), math.pi - 3)\nprint(x, round(math.pi - 3, 5))"
  },
  {
   "lvl": 2,
   "q": "Classify each number as natural, whole, integer, rational, or irrational (list all that apply): √49, −7, 0, 0.75, √2, 22/7.",
   "steps": [
    "① √49 = 7 → natural, whole, integer, rational",
    "② −7 → integer, rational",
    "③ 0 → whole, integer, rational",
    "④ 0.75 = 3/4, 22/7 → rational",
    "⑤ √2 → irrational (22/7은 π의 근삿값이지만 유리수)"
   ],
   "ans": "√49: N, W, Z, Q / −7: Z, Q / 0: W, Z, Q / 0.75: Q / √2: irrational / 22/7: Q",
   "py": "import math\nfrom fractions import Fraction as F\nassert math.isqrt(49) ** 2 == 49\nassert F(3, 4) == F(\"0.75\")\nassert math.isqrt(2) ** 2 != 2    # 2는 완전제곱수가 아니므로 √2는 무리수\nprint(\"sqrt(49) =\", math.isqrt(49), \"; 22/7 =\", round(22 / 7, 6), \"vs pi =\", round(math.pi, 6))"
  },
  {
   "lvl": 3,
   "q": "A caliper used in a lab must read within 0.2 cm of the true length 4.0 cm (가상의 기준). Write the condition with absolute value, then give the acceptable readings in interval notation. Is a reading of 4.25 cm acceptable?",
   "steps": [
    "① \"within 0.2 of 4.0\" → |x − 4.0| ≤ 0.2",
    "② −0.2 ≤ x − 4.0 ≤ 0.2",
    "③ 3.8 ≤ x ≤ 4.2 → [3.8, 4.2]",
    "④ |4.25 − 4.0| = 0.25 > 0.2 → 허용 안 됨"
   ],
   "ans": "|x − 4.0| ≤ 0.2, [3.8, 4.2]; 4.25 cm는 불합격",
   "py": "from fractions import Fraction as F\ndef ok(x): return abs(F(x) - F(\"4.0\")) <= F(\"0.2\")\nassert ok(\"3.8\") and ok(\"4.2\") and not ok(\"4.25\") and not ok(\"3.79\")\nprint([x for x in (\"3.79\", \"3.8\", \"4.0\", \"4.2\", \"4.25\") if ok(x)])"
  }
 ],
 "traps": [
  {
   "wrong": "x = −3일 때 −x² + 1 = (−3)² + 1 = 10",
   "why": "−x²은 −(x²)이다. 음수를 대입할 때 괄호로 감싸 −(−3)²으로 써야 하는데, 부호를 제곱 안으로 넣어 버렸다.",
   "fix": "−(−3)² + 1 = −9 + 1 = −8",
   "py": "x = -3\nassert -x**2 + 1 == -8\nprint(-x**2 + 1)"
  },
  {
   "wrong": "8 ÷ 2 × 4 = 8 ÷ 8 = 1  (PEMDAS에서 M이 D보다 먼저니까)",
   "why": "곱셈과 나눗셈은 같은 순위이고 왼쪽부터 계산한다. PEMDAS의 글자 순서를 우선순위로 오해했다.",
   "fix": "(8 ÷ 2) × 4 = 16",
   "py": "assert 8 / 2 * 4 == 16\nprint(8 / 2 * 4)"
  },
  {
   "wrong": "|a| = a 이므로 a = −6이면 |a| = −6",
   "why": "|a| = a는 a ≥ 0일 때만 성립한다. a < 0이면 |a| = −a(양수)다. 절댓값은 음수가 될 수 없다.",
   "fix": "a = −6이면 |a| = −(−6) = 6"
  },
  {
   "wrong": "x < −1 or x > 3 → (−1, 3)",
   "why": "or는 \"둘 중 하나만 만족해도 된다\"는 합집합인데, 사이 구간을 써서 정반대의 집합을 만들었다.",
   "fix": "(−∞, −1) ∪ (3, ∞)",
   "py": "for x in (-5, -1, 0, 3, 4):\n    print(x, x < -1 or x > 3)\nassert (0 < -1 or 0 > 3) is False"
  }
 ],
 "essay": {
  "q": "연산 순서와 절댓값 정의를 근거로, 음수 대입과 허용 오차 문제에서 생기는 대표적 실수를 설명하고 바른 처리 절차를 예와 함께 제시하라.",
  "intro": "실수 계산의 오류는 대부분 \"지수는 바로 앞에만 붙는다\"와 \"절댓값은 구간별 정의\"라는 두 원칙을 놓칠 때 생긴다.",
  "body": [
   "연산 순서는 괄호 → 지수 → 곱·나눗셈(왼쪽부터) → 덧·뺄셈이며, −3²은 −9, (−3)²은 9다.",
   "음수를 대입할 때는 항상 괄호로 감싸 −x²을 −(−3)²으로 쓰고, 계산기 입력에서도 같은 괄호를 쓴다.",
   "절댓값은 x ≥ 0이면 x, x < 0이면 −x이고, |x − c| ≤ r은 c에서 r 이내의 거리로 해석된다.",
   "허용 오차 4.0 ± 0.2는 |x − 4.0| ≤ 0.2, 즉 interval notation으로 [3.8, 4.2]이며 끝점 포함 여부를 대괄호로 표시한다."
  ],
  "concl": "원칙을 식으로 적고 손 계산과 계산기 값을 대조하면 연산 순서와 절댓값 실수를 체계적으로 막을 수 있다.",
  "kw": [
   "order of operations",
   "PEMDAS",
   "−3²",
   "absolute value",
   "distance",
   "interval notation",
   "tolerance",
   "괄호"
  ]
 },
 "rel": [
  "fn-exponents-radicals",
  "pe-linear-abs-inequalities",
  "fn-domain-range"
 ],
 "runs": [
  "-9 9\n16.0 1.0\n5.0 8.0\n0.272727... = 3/11",
  "x =    -2: in (-2, 5]? False\nx =     5: in (-2, 5]? True\nx =     0: in (-2, 5]? True\nx =  5.01: in (-2, 5]? False"
 ]
},
{
 "id": "fn-exponents-radicals",
 "s": "fn",
 "area": "기초 대수",
 "title": "지수 법칙·근호·유리지수·과학적 표기법",
 "kw": [
  "exponent",
  "negative exponent",
  "rational exponent",
  "radical",
  "rationalize the denominator",
  "conjugate",
  "scientific notation",
  "SI prefix"
 ],
 "cues": [
  [
   "a⁰ = 1, a⁻ⁿ = 1/aⁿ은 왜 그렇게 정의하나?",
   "지수 법칙 aᵐ/aⁿ = aᵐ⁻ⁿ이 모든 정수 지수에서 계속 성립하도록 정한 것이다. aⁿ/aⁿ = 1이므로 a⁰ = 1이어야 하고, a⁰/aⁿ = a⁻ⁿ이므로 a⁻ⁿ = 1/aⁿ이어야 한다(a ≠ 0). 정의가 법칙을 지키도록 확장된 것이다."
  ],
  [
   "유리지수 a^(m/n)은 근호로 어떻게 바꾸고, 계산할 때 어느 쪽을 먼저 하는 게 유리한가?",
   "a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ)이다. 손 계산에서는 근호를 먼저 취해 수를 작게 만든 뒤 거듭제곱하는 편이 쉽다. 예: 27^(2/3) = (∛27)² = 3² = 9."
  ],
  [
   "√(x²) = x는 언제 틀리나?",
   "√는 0 이상의 값(principal root)만 내므로 √(x²) = |x|가 정확하다. x가 음수이면 √(x²) = −x다. 예: x = −4이면 √16 = 4 = −x. 짝수 차수 근호에서만 생기는 문제이고 ∛(x³) = x는 항상 성립한다."
  ],
  [
   "분모의 유리화에서 분모가 √3이면 무엇을, 2 + √3이면 무엇을 곱하나? 왜 통하나?",
   "√3이면 √3/√3을 곱해 √3·√3 = 3을 만든다. 2 + √3이면 켤레(conjugate) 2 − √3을 곱해 (a + b)(a − b) = a² − b²로 4 − 3 = 1을 만든다. 값이 1인 분수를 곱하므로 식의 값은 그대로이고 모양만 바뀐다."
  ],
  [
   "지수 법칙을 쓸 수 없는 대표적 경우 두 가지는?",
   "합에는 분배되지 않는다: (a + b)ⁿ ≠ aⁿ + bⁿ, √(a + b) ≠ √a + √b. 그리고 밑이 다르면 지수를 더할 수 없다: 2³·3² ≠ 6⁵. 법칙은 같은 밑의 곱·몫·거듭제곱에만 적용된다."
  ],
  [
   "5 MHz 탐촉자에서 연부조직 파장을 과학적 표기법으로 구하는 절차는?",
   "λ = c/f에 SI 단위로 넣는다: c = 1540 m/s, f = 5 MHz = 5 × 10⁶ Hz. λ = 1540/(5 × 10⁶) = 3.08 × 10⁻⁴ m = 0.308 mm. 접두사를 10의 거듭제곱으로 먼저 바꾸는 것이 첫 수다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 지수 법칙은 **같은 밑(base)의 곱·몫·거듭제곱**에만 쓴다. 합에는 쓸 수 없다.\n- 0·음의 지수, 유리지수(rational exponent)는 법칙이 계속 성립하도록 정의를 넓힌 것이다.\n- 근호(radical)는 유리지수의 다른 표기다: ⁿ√a = a^(1/n).\n- 과학적 표기법(scientific notation)과 SI 접두사(MHz, μs)는 초음파 물리에서 매일 쓰는 지수 계산이다.\n## 2. 지수 법칙과 그 원리\n| 법칙 | 식 | 원리(왜 성립하나) |\n|---|---|---|\n| 곱 | aᵐ·aⁿ = aᵐ⁺ⁿ | a를 m번, n번 곱하면 m + n번 |\n| 몫 | aᵐ/aⁿ = aᵐ⁻ⁿ | 공통인 a를 n개 약분 |\n| 거듭제곱 | (aᵐ)ⁿ = aᵐⁿ | aᵐ을 n번 곱함 |\n| 곱의 거듭제곱 | (ab)ⁿ = aⁿbⁿ | 곱은 순서를 바꿔 모을 수 있음 |\n| 몫의 거듭제곱 | (a/b)ⁿ = aⁿ/bⁿ | 위와 같음 (b ≠ 0) |\n| 0 지수 | a⁰ = 1 (a ≠ 0) | aⁿ/aⁿ = 1이 몫 법칙과 맞도록 |\n| 음의 지수 | a⁻ⁿ = 1/aⁿ | a⁰/aⁿ에 몫 법칙 적용 |\n| 유리지수 | a^(m/n) = (ⁿ√a)ᵐ | (a^(1/n))ⁿ = a가 되도록 |\n\n- 0⁰은 College Algebra에서 정의하지 않는 꼴(indeterminate form)로 다룬다.\n- 음의 지수는 \"음수\"가 아니라 \"역수\"다: 2⁻³ = 1/8 (양수).\n- 미국 교재의 \"Simplify. Write your answer using only positive exponents\"는 최종 답에 음의 지수를 남기지 말라는 뜻이다.\n## 3. 단순화 절차\n~~~text\n① 계수(수)는 수끼리, 같은 문자는 문자끼리 모은다\n② 괄호의 거듭제곱부터: (2x³y⁻²)³ = 8x⁹y⁻⁶\n③ 곱·몫 법칙으로 지수 합치기: x⁹/x⁻¹ = x¹⁰\n④ 음의 지수는 분모로 보내 양의 지수로: y⁻⁷ = 1/y⁷\n⑤ 검산: 0, 1이 아닌 값(예 x = 3, y = 2)을 넣어 처음 식과 비교\n~~~\n~~~python\nfrom fractions import Fraction as F\nimport math\nx, y = F(3), F(2)\nlhs = (2 * x**3 * y**-2)**3 / (4 * x**-1 * y)\nrhs = 2 * x**10 / y**7\nprint('식 일치:', lhs == rhs, ' 값 =', lhs)\nassert lhs == rhs\nprint('27^(2/3) =', round(27 ** (2 / 3), 10))\nassert math.isclose(27 ** (2 / 3), 9)\nprint('sqrt(72) vs 6*sqrt(2):', round(math.sqrt(72), 6), round(6 * math.sqrt(2), 6))\nassert math.isclose(math.sqrt(72), 6 * math.sqrt(2))\n~~~\n- 검산에 x = 1을 쓰면 안 된다. 1의 거듭제곱은 지수가 틀려도 같은 값이 나와 오류를 숨긴다. 0도 마찬가지로 많은 항을 지워 버린다.\n## 4. 근호: 간소화와 유리화\n- 간소화(simplify a radical): 근호 안에서 완전제곱 인수를 밖으로. √72 = √(36·2) = 6√2. 같은 근호끼리만 더할 수 있다(like radicals): 5√2 + 3√2 = 8√2.\n- √(x²) = |x|. 짝수 차수 근호는 0 이상의 값(principal root)만 낸다. 홀수 차수는 음수도 가능: ∛(−8) = −2.\n- 분모의 유리화(rationalize the denominator): 1/√3 = √3/3, 6/(3 − √3) = 6(3 + √3)/(9 − 3) = 3 + √3. 켤레(conjugate)를 곱해 제곱의 차를 만든다.\n- 파이썬 주의: (−8)**(1/3)은 실수 −2가 아니라 복소수를 낸다(주근을 복소수에서 고르기 때문). 실수 세제곱근은 math.cbrt를 쓴다. 계산기·프로그램마다 음수의 유리지수 처리가 다르다는 점은 시험장 Desmos 사용 때도 기억해 둘 만하다.\n## 5. 과학적 표기법과 SI 접두사\n| 접두사 | 기호 | 10의 거듭제곱 | 초음파 예 |\n|---|---|---|---|\n| giga | G | 10⁹ | (거의 안 씀) |\n| mega | M | 10⁶ | 탐촉자 주파수 (예: 5 MHz) |\n| kilo | k | 10³ | PRF 수 kHz |\n| centi | c | 10⁻² | 깊이 cm |\n| milli | m | 10⁻³ | 파장 mm |\n| micro | μ | 10⁻⁶ | 왕복 시간 μs |\n\n- 과학적 표기법: a × 10ⁿ, 1 ≤ abs(a) < 10. 곱셈은 계수끼리 곱하고 지수끼리 더한 뒤 계수를 다시 1~10 사이로 맞춘다: (3.2 × 10⁻⁶)(5 × 10⁴) = 16 × 10⁻² = 1.6 × 10⁻¹.\n- 표의 예(5 MHz, cm, mm, μs)는 개념 이해용 예시 값이다. 실제 장비별 수치는 전공 수업에서 다룬다.\n~~~python\nimport math\nc = 1540                       # m/s, 연부조직 평균 음속\nfor f_mhz in (2, 5, 10):\n    lam = c / (f_mhz * 10**6)  # m\n    print(f'{f_mhz:>2} MHz → λ = {lam:.2e} m = {lam * 1000:.3f} mm')\nassert math.isclose(1540 / (5 * 10**6), 3.08e-4)\nprint('(-8)**(1/3) =', (-8) ** (1 / 3))\nprint('math.cbrt(-8) =', math.cbrt(-8))\nassert math.cbrt(-8) == -2\n~~~\n- 주파수가 2배가 되면 파장은 절반: λ = c/f는 반비례다. 자세한 비례 해석은 \"일차 모델과 변화(직접·역·결합 변동)\" 주제.\n## 5-1. 지수 감각: 10배 단위로 생각하기\n- 초음파 계산에서는 값의 \"자릿수(order of magnitude)\"를 먼저 어림하면 접두사 실수를 바로 잡을 수 있다. 1540 m/s를 수 MHz로 나누면 10³/10⁶ = 10⁻³ 근처, 즉 mm 단위 파장이 나와야 한다. 결과가 m 단위(0.3 m)로 나오면 어딘가에서 10³이 빠진 것이다.\n- 13 μs 규칙도 같은 어림으로 확인할 수 있다: 왕복 2 cm = 2 × 10⁻² m를 1540 m/s로 나누면 약 1.3 × 10⁻⁵ s = 13 × 10⁻⁶ s = 13 μs.\n| 어림 대상 | 지수 계산 | 기대 단위 |\n|---|---|---|\n| 파장 λ = c/f | 10³ ÷ 10⁶ = 10⁻³ | mm |\n| 왕복 시간 2d/c | 10⁻² ÷ 10³ = 10⁻⁵ | 수십 μs |\n| 주기 T = 1/f | 1 ÷ 10⁶ = 10⁻⁶ | μs |\n## 6. 흔한 실수와 함정\n- **지수를 곱함**: x³·x⁴ = x¹²(틀림) → x⁷. 곱하는 것은 (x³)⁴일 때다.\n- **계수에도 지수를 안 줌**: (2x)³ = 2x³(틀림) → 8x³. 반대로 2x³은 2·x³이라 계수에는 지수가 안 붙는다.\n- **음의 지수를 음수로**: x⁻² = −x²(틀림) → 1/x². 그리고 2x⁻¹ = 2/x이지 1/(2x)가 아니다(지수는 x에만).\n- **합에 분배**: √(9 + 16) = 3 + 4 = 7(틀림) → √25 = 5.\n- **√(x²) = x**: 음수 x에서 틀린다. |x|.\n- **접두사 환산 오류**: 5 MHz = 5 × 10³ Hz(틀림, 그건 kHz) → 5 × 10⁶ Hz. μ는 10⁻⁶, m은 10⁻³.\n> 메타인지 포인트: 지수 법칙은 \"곱이면 더하고 거듭제곱이면 곱한다\"로 외우지만, 실제로는 x = 2, 3 같은 값을 넣어 양변이 같은지 확인할 수 있어야 진짜 안다. 1과 0으로 검산하지 않는지도 스스로 점검하라.",
 "sum": "지수 법칙(aᵐaⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ 등)은 같은 밑의 곱·몫·거듭제곱에만 성립하며, a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(m/n) = (ⁿ√a)ᵐ은 그 법칙이 유지되도록 확장한 정의다. 근호는 완전제곱 인수를 꺼내 간소화하고 켤레로 분모를 유리화하며 √(x²) = |x|에 주의한다. 과학적 표기법과 SI 접두사(M = 10⁶, μ = 10⁻⁶)는 λ = c/f 같은 초음파 계산의 기본이다.",
 "terms": [
  {
   "en": "exponent / base",
   "ko": "지수 / 밑",
   "d": "xⁿ에서 n이 exponent, x가 base. \"x to the n-th power\", \"x squared\", \"x cubed\""
  },
  {
   "en": "negative exponent",
   "ko": "음의 지수",
   "d": "a⁻ⁿ = 1/aⁿ. \"Write using only positive exponents\" 지시어와 짝"
  },
  {
   "en": "rational exponent",
   "ko": "유리지수",
   "d": "a^(m/n). \"fractional exponent\"라고도 함"
  },
  {
   "en": "radical / radicand / index",
   "ko": "근호 / 근호 안의 수 / 근호의 차수",
   "d": "ⁿ√a에서 a가 radicand(RAD-ih-kand), n이 index"
  },
  {
   "en": "principal square root",
   "ko": "주제곱근",
   "d": "√a는 0 이상의 근만 뜻함. 그래서 √(x²) = |x|"
  },
  {
   "en": "like radicals",
   "ko": "동류 근호",
   "d": "차수와 근호 안이 같은 근호. 이들만 더하고 뺄 수 있음"
  },
  {
   "en": "rationalize the denominator",
   "ko": "분모의 유리화",
   "d": "분모에서 근호를 없애기. 미국 교재는 최종 답에서 요구하는 경우가 많음"
  },
  {
   "en": "conjugate",
   "ko": "켤레",
   "d": "a + √b의 켤레는 a − √b. 발음 KON-juh-git(명사)"
  },
  {
   "en": "scientific notation",
   "ko": "과학적 표기법",
   "d": "a × 10ⁿ, 1 ≤ abs(a) < 10. 계산기에는 3.08E-4처럼 표시"
  },
  {
   "en": "SI prefix",
   "ko": "SI 접두사",
   "d": "mega(10⁶), kilo(10³), milli(10⁻³), micro(10⁻⁶). μ는 \"mew\"로 읽음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Simplify. Write your answer using only positive exponents: (2x³y⁻²)³ / (4x⁻¹y)",
   "steps": [
    "① 분자 거듭제곱: 2³x⁹y⁻⁶ = 8x⁹y⁻⁶",
    "② 계수: 8/4 = 2",
    "③ x: x⁹/x⁻¹ = x¹⁰",
    "④ y: y⁻⁶/y¹ = y⁻⁷ = 1/y⁷",
    "⑤ 결과 2x¹⁰/y⁷"
   ],
   "ans": "2x¹⁰/y⁷",
   "py": "from fractions import Fraction as F\nfor x, y in [(F(3), F(2)), (F(-2), F(5)), (F(1, 2), F(7))]:\n    assert (2 * x**3 * y**-2)**3 / (4 * x**-1 * y) == 2 * x**10 / y**7\nprint(\"identity holds at 3 test points\")"
  },
  {
   "lvl": 1,
   "q": "Evaluate without a calculator: 27^(−2/3) and 16^(3/4).",
   "steps": [
    "① 27^(1/3) = 3 → 27^(2/3) = 9",
    "② 음의 지수는 역수: 27^(−2/3) = 1/9",
    "③ 16^(1/4) = 2 → 2³ = 8"
   ],
   "ans": "1/9, 8",
   "py": "import math\nassert math.isclose(27 ** (-2 / 3), 1 / 9)\nassert math.isclose(16 ** (3 / 4), 8)\nprint(27 ** (-2 / 3), 16 ** 0.75)"
  },
  {
   "lvl": 2,
   "q": "Simplify: √50 + √18 − √8, then rationalize the denominator: 6/(3 − √3).",
   "steps": [
    "① √50 = 5√2, √18 = 3√2, √8 = 2√2",
    "② 5√2 + 3√2 − 2√2 = 6√2",
    "③ 켤레 (3 + √3)를 분모·분자에 곱함",
    "④ 분모: 9 − 3 = 6, 분자: 6(3 + √3)",
    "⑤ 6(3 + √3)/6 = 3 + √3"
   ],
   "ans": "6√2,  3 + √3",
   "py": "import math\ns = math.sqrt\nassert math.isclose(s(50) + s(18) - s(8), 6 * s(2))\nassert math.isclose(6 / (3 - s(3)), 3 + s(3))\nprint(round(6 * s(2), 6), round(3 + s(3), 6))"
  },
  {
   "lvl": 2,
   "q": "Compute and write in scientific notation: (3.2 × 10⁻⁶)(5 × 10⁴) and (4.8 × 10³)/(1.6 × 10⁻²).",
   "steps": [
    "① 계수 곱 3.2 × 5 = 16, 지수 −6 + 4 = −2 → 16 × 10⁻²",
    "② 16 = 1.6 × 10¹ → 1.6 × 10⁻¹",
    "③ 계수 몫 4.8/1.6 = 3, 지수 3 − (−2) = 5 → 3 × 10⁵"
   ],
   "ans": "1.6 × 10⁻¹,  3 × 10⁵",
   "py": "import math\na = 3.2e-6 * 5e4\nb = 4.8e3 / 1.6e-2\nassert math.isclose(a, 1.6e-1) and math.isclose(b, 3e5)\nprint(f\"{a:.1e}  {b:.1e}\")"
  },
  {
   "lvl": 3,
   "q": "The average speed of sound in soft tissue is 1540 m/s. Find the wavelength in mm for a 7.5 MHz transducer, rounded to the nearest hundredth. If the frequency is doubled, what happens to the wavelength?",
   "steps": [
    "① f = 7.5 MHz = 7.5 × 10⁶ Hz",
    "② λ = c/f = 1540/(7.5 × 10⁶) ≈ 2.053 × 10⁻⁴ m",
    "③ m → mm: × 10³ → 0.2053 mm ≈ 0.21 mm",
    "④ λ = c/f는 반비례 → f 2배면 λ는 1/2"
   ],
   "ans": "λ ≈ 0.21 mm; 주파수 2배 → 파장 절반",
   "py": "import math\nlam_mm = 1540 / (7.5e6) * 1000\nassert round(lam_mm, 2) == 0.21\nlam2 = 1540 / (15e6) * 1000\nassert math.isclose(lam2, lam_mm / 2)\nprint(round(lam_mm, 4), \"mm ->\", round(lam2, 4), \"mm\")"
  }
 ],
 "traps": [
  {
   "wrong": "x³ · x⁴ = x¹²,  (2x)³ = 2x³",
   "why": "곱의 법칙은 지수를 더한다(x⁷). 곱하는 것은 (x³)⁴처럼 거듭제곱의 거듭제곱일 때다. (2x)³은 괄호 안 전체가 세제곱되므로 계수 2도 세제곱해야 한다.",
   "fix": "x³ · x⁴ = x⁷,  (2x)³ = 8x³",
   "py": "for x in (2, 3, -5):\n    assert x**3 * x**4 == x**7 and (2 * x)**3 == 8 * x**3\nprint(\"ok\")"
  },
  {
   "wrong": "2x⁻¹ = 1/(2x)",
   "why": "지수 −1은 바로 앞의 x에만 붙는다. 계수 2는 그대로 분자에 남는다.",
   "fix": "2x⁻¹ = 2/x  (참고: (2x)⁻¹ = 1/(2x))",
   "py": "x = 4\nassert 2 * x**-1 == 2 / x and 2 * x**-1 != 1 / (2 * x)\nprint(2 * x**-1, 1 / (2 * x))"
  },
  {
   "wrong": "√(9 + 16) = √9 + √16 = 3 + 4 = 7",
   "why": "근호(= 1/2 제곱)는 합에 분배되지 않는다. 곱에만 분배된다: √(ab) = √a·√b.",
   "fix": "√(9 + 16) = √25 = 5",
   "py": "import math\nassert math.sqrt(9 + 16) == 5 != math.sqrt(9) + math.sqrt(16)\nprint(math.sqrt(25))"
  },
  {
   "wrong": "x = −4일 때 √(x²) = x = −4",
   "why": "√는 주제곱근(0 이상)만 낸다. √16 = 4이지 −4가 아니다. √(x²) = |x|를 x로 바꿔 쓴 것이 오류다.",
   "fix": "√(x²) = |x| → √((−4)²) = |−4| = 4"
  },
  {
   "wrong": "5 MHz = 5 × 10³ Hz 이므로 λ = 1540 / 5000 = 0.308 m",
   "why": "M(mega)은 10⁶이다. 10³은 k(kilo). 접두사를 잘못 바꿔 파장이 1000배 커졌다.",
   "fix": "λ = 1540 / (5 × 10⁶) = 3.08 × 10⁻⁴ m = 0.308 mm",
   "py": "import math\nassert math.isclose(1540 / 5e6 * 1000, 0.308)\nprint(1540 / 5e6, \"m\")"
  }
 ],
 "essay": {
  "q": "0·음의·유리지수가 왜 그렇게 정의되는지 지수 법칙으로 설명하고, 지수·근호 계산의 대표적 오류와 검산 방법을 초음파 파장 계산 예와 함께 서술하라.",
  "intro": "0·음의·유리지수는 새로운 규칙이 아니라 같은 밑의 지수 법칙이 모든 지수에서 계속 성립하도록 정의를 넓힌 결과다.",
  "body": [
   "몫의 법칙 aᵐ/aⁿ = aᵐ⁻ⁿ에서 m = n이면 a⁰ = 1, m = 0이면 a⁻ⁿ = 1/aⁿ이 강제되고, (a^(1/n))ⁿ = a가 되도록 a^(1/n) = ⁿ√a로 정한다.",
   "지수 법칙은 같은 밑의 곱·몫·거듭제곱에만 성립하므로 (a + b)ⁿ, √(a + b)처럼 합에 분배하면 틀리고, 짝수 차수 근호에서는 √(x²) = |x|에 주의해야 한다.",
   "초음파 파장은 λ = c/f에 SI 접두사를 10의 거듭제곱으로 바꿔 넣어 1540/(5 × 10⁶) = 3.08 × 10⁻⁴ m = 0.308 mm처럼 과학적 표기법으로 계산한다.",
   "검산은 0과 1이 아닌 값을 대입해 원래 식과 단순화한 식을 비교하고, 단위 환산은 접두사의 지수를 다시 확인하는 방식으로 한다."
  ],
  "concl": "정의의 이유를 알면 법칙을 외우지 않고도 재구성할 수 있고, 수치 대입 검산이 그 이해를 확인해 준다.",
  "kw": [
   "exponent",
   "negative exponent",
   "rational exponent",
   "radical",
   "conjugate",
   "scientific notation",
   "MHz",
   "|x|"
  ]
 },
 "rel": [
  "fn-real-numbers",
  "fn-polynomial-ops",
  "el-exponential-functions"
 ],
 "runs": [
  "식 일치: True  값 = 59049/64\n27^(2/3) = 9.0\nsqrt(72) vs 6*sqrt(2): 8.485281 8.485281",
  "2 MHz → λ = 7.70e-04 m = 0.770 mm\n 5 MHz → λ = 3.08e-04 m = 0.308 mm\n10 MHz → λ = 1.54e-04 m = 0.154 mm\n(-8)**(1/3) = (1.0000000000000002+1.7320508075688772j)\nmath.cbrt(-8) = -2.0"
 ]
}
);
