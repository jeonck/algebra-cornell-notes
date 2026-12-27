/* 대수 코넬 노트 데이터 (el6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-modeling-regression",
 "s": "el",
 "area": "수열·모델링·응용",
 "title": "데이터 모델링: 모델 선택과 회귀",
 "kw": [
  "scatter plot",
  "linear regression",
  "exponential regression",
  "correlation coefficient",
  "coefficient of determination",
  "residual",
  "linearization",
  "extrapolation"
 ],
 "cues": [
  [
   "x가 등간격인 데이터 표를 보고 linear, quadratic, exponential 중 모델을 고르는 첫 수는?",
   "연속한 y값의 1차 차분(first differences)을 계산해 일정하면 linear, 1차 차분은 변하지만 2차 차분(second differences)이 일정하면 quadratic, 연속 비(ratio)가 일정하면 exponential이다. 증가 폭이 점점 줄면서 x가 몇 배가 될 때마다 y가 같은 양만큼 늘면 logarithmic을 의심한다."
  ],
  [
   "지수 데이터 y = a·bˣ에 ln을 취하면 직선이 되는 이유와, 그 직선의 기울기·절편의 뜻은?",
   "ln y = ln a + x·ln b이므로 ln y를 x에 대해 그리면 기울기 ln b, 절편 ln a인 직선이 된다(linearization). 그래서 ln y에 선형회귀를 한 뒤 b = e^(기울기), a = e^(절편)으로 되돌린다."
  ],
  [
   "상관계수 r과 결정계수 R²의 차이는? r ≈ 0이면 관계가 없다고 말해도 되나?",
   "r은 −1에서 1 사이로 선형 관계의 방향과 강도를, R²는 0에서 1 사이로 모델이 설명하는 y 변동의 비율을 나타내며 단순 선형회귀에서는 R² = r²이다. r ≈ 0은 \"직선 관계가 약하다\"는 뜻일 뿐, 포물선처럼 강한 비선형 관계가 있을 수 있으므로 산점도를 함께 봐야 한다."
  ],
  [
   "잔차(residual)는 무엇이고, 잔차 그래프가 U자 모양이면 무엇을 뜻하나?",
   "잔차 = 관측값 − 예측값(y − ŷ)이다. 좋은 모델이면 잔차가 0 주위에 무작위로 흩어지는데, U자처럼 패턴이 보이면 데이터의 곡률을 모델이 놓쳤다는 뜻이므로 quadratic이나 exponential 모델을 검토해야 한다."
  ],
  [
   "회귀식으로 예측할 때 내삽(interpolation)과 외삽(extrapolation)의 신뢰도가 다른 이유는?",
   "모델은 관측한 x 범위 안의 패턴만 근거로 만든 것이므로, 범위 안의 예측(interpolation)은 비교적 믿을 수 있지만 범위 밖(extrapolation)은 패턴이 계속된다는 보장이 없다. 특히 지수 모델의 외삽은 오차가 빠르게 커진다."
  ],
  [
   "회귀식 ŷ = 6.5x + 45.5(x: 공부 시간, y: 점수)의 기울기를 영어 시험 답안 스타일로 해석하면?",
   "\"For each additional hour of study, the predicted score increases by 6.5 points on average.\" 기울기는 x 한 단위 증가당 ŷ의 평균 변화량이며, 단위를 꼭 붙이고 \"predicted/on average\"로 확정적 인과처럼 말하지 않는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 데이터 모델링은 ① 산점도(scatter plot)로 모양 보기 → ② 후보 모델 고르기 → ③ 회귀(regression)로 계수 구하기 → ④ 잔차·R²로 평가 → ⑤ 범위 안에서 해석·예측의 다섯 단계다.\n- 교재(Rockswold, College Algebra with Modeling & Visualization)는 제목처럼 모델링·시각화를 강조하므로, 표와 그래프를 보고 함수 유형을 판단하는 문제가 자주 나온다. 계산은 Desmos가 해 주지만 **어떤 모델을 쓸지와 결과 해석은 사람 몫**이다.\n- 회귀(regression)는 점을 정확히 지나는 곡선이 아니라 **오차 제곱합이 가장 작은** 곡선을 찾는다(least squares). 세 점을 정확히 지나는 포물선은 상세는 연립방정식 응용 모델 주제.\n\n## 2. 원리: 표에서 모델 고르기\n| 패턴 (x 등간격) | 모델 | 식의 모양 | 그래프 |\n|---|---|---|---|\n| 1차 차분 일정 | linear | y = mx + b | 직선 |\n| 2차 차분 일정 | quadratic | y = ax² + bx + c | 포물선 |\n| 연속 비 일정 | exponential | y = a·bˣ | J자 곡선 또는 감쇠 곡선 |\n| x가 몇 배일 때 같은 양 증가 | logarithmic | y = a + b·ln x | 점점 완만한 증가 |\n\n- 차분 판단은 **x가 등간격일 때만** 쓸 수 있다. x 간격이 다르면 평균 변화율(Δy/Δx)로 비교한다.\n- 실제 데이터는 차분이 \"거의\" 일정할 뿐이다. 그래서 산점도 + 잔차로 함께 판단한다.\n- 문장 단서도 쓴다: \"increases by the same amount each year\"는 linear, \"grows by 5% per year\"나 \"doubles every 3 hours\"는 exponential, \"rises then falls\"는 quadratic, \"increases quickly at first and then levels off\"는 logarithmic 후보다.\n\n| 지표 | 범위 | 뜻 | 흔한 오해 |\n|---|---|---|---|\n| r (correlation coefficient) | −1 ~ 1 | 선형 관계의 방향·강도 | r이 크면 인과관계 |\n| R² (coefficient of determination) | 0 ~ 1 | 모델이 설명하는 y 변동 비율 | 점의 81%가 직선 위 |\n| residual | 실수 | 관측 − 예측 | 예측 − 관측으로 계산 |\n\n## 3. 직선화(linearization)와 되돌리기\n~~~text\n지수 모델  y = a·bˣ   →  ln y = ln a + (ln b)·x      : (x, ln y)가 직선\n거듭제곱   y = a·xᵖ   →  ln y = ln a + p·ln x       : (ln x, ln y)가 직선\n로그 모델  y = a + b·ln x                            : (ln x, y)가 직선\n절차: ① 변환한 데이터로 선형회귀 → ② 기울기·절편 얻기 → ③ a = e^(절편), b = e^(기울기)로 되돌리기\n~~~\n- 계산기·소프트웨어마다 지수 회귀를 로그 공간에서 맞추는지 원래 공간에서 맞추는지 다를 수 있어, 같은 데이터라도 계수가 조금 다르게 나올 수 있다. 시험에서는 강의에서 쓰는 도구(Desmos)의 결과를 기준으로 한다.\n\n## 4. 파이썬으로 검산\nstatistics 모듈(Python 3.10+)의 linear_regression과 correlation으로 회귀를 직접 확인할 수 있다.\n~~~python\nimport statistics as st\nx = [1, 2, 3, 4, 5]\ny = [52, 60, 63, 71, 79]                    # 예시 값: 공부 시간과 점수\nfit = st.linear_regression(x, y)\nr = st.correlation(x, y)\nprint(f'y-hat = {fit.slope}x + {fit.intercept},  r = {r:.4f},  R^2 = {r * r:.4f}')\nres = [yi - (fit.slope * xi + fit.intercept) for xi, yi in zip(x, y)]\nprint('residuals:', [round(e, 2) for e in res])\nassert (fit.slope, fit.intercept) == (6.5, 45.5)\nassert abs(sum(res)) < 1e-9                  # 최소제곱 직선의 잔차 합은 0\n~~~\n표에서 모델 고르기도 코드로 확인한다: 차분과 비를 출력해 무엇이 일정한지 본다.\n~~~python\nfrom fractions import Fraction as F\ntables = {'A': [5, 8, 11, 14, 17], 'B': [3, 6, 12, 24, 48], 'C': [1, 2, 5, 10, 17]}\nfor name, ys in tables.items():\n    d1 = [b - a for a, b in zip(ys, ys[1:])]\n    d2 = [b - a for a, b in zip(d1, d1[1:])]\n    ratio = [F(b, a) for a, b in zip(ys, ys[1:])]\n    kind = 'linear' if len(set(d1)) == 1 else 'quadratic' if len(set(d2)) == 1 else 'exponential' if len(set(ratio)) == 1 else '?'\n    print(name, 'd1', d1, 'd2', d2, 'ratio', [str(q) for q in ratio], '→', kind)\n~~~\n\n## 5. 흔한 실수와 함정\n- **r을 인과로 해석**: 상관이 높아도 원인을 증명하지 않는다(correlation is not causation).\n- **절편을 되돌리지 않음**: ln y 회귀의 절편 0.685를 그대로 a로 씀. a = e^0.685 ≈ 1.98이다.\n- **외삽 과신**: 1~5시간 데이터로 20시간 공부 점수를 예측하면 100점을 넘는 값이 나온다.\n- **등간격이 아닌데 차분 비교**: x = 1, 2, 4, 8이면 차분이 아니라 Δy/Δx나 비를 봐야 한다.\n- **R² 오해**: R² = 0.81은 \"y 변동의 81%를 모델이 설명\"이지 \"점의 81%가 직선 위\"가 아니다. r = 0.9 또는 −0.9에 해당한다.\n- **계수를 너무 일찍 반올림**: 1.98·1.48⁴ ≈ 9.50이지만 반올림 전 계수로는 9.64. 예측은 반올림 전 값으로 계산하고 마지막에 반올림한다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 지수 감쇠 데이터(가상의 측정값)는 ln을 취하면 직선이 되고, 그 기울기가 감쇠 속도다. 데시벨(dB)은 처음부터 로그 척도라서 dB 손실과 깊이는 직선 관계로 보인다. 상세는 초음파 감쇠: 지수·로그로 읽기 주제.\n- 보건 분야 연구 보고서의 회귀 결과를 읽을 때도 \"기울기 = 단위당 평균 변화\", \"R² = 설명 비율\", \"범위 밖은 주의\"라는 같은 틀이 쓰인다.\n\n> 메타인지 포인트: Desmos가 준 식을 받아 적는 것과 \"왜 이 모델인가(차분·비·산점도), 계수는 단위로 무슨 뜻인가, 범위 밖에서 믿을 수 있나\"를 말할 수 있는 것은 다르다. 회귀 결과 한 줄을 영어 문장으로 해석해 보는 것으로 이해도를 점검하자.",
 "sum": "데이터 모델링은 산점도와 차분·비 패턴으로 모델(linear·quadratic·exponential·logarithmic)을 고르고, 최소제곱 회귀로 계수를 구한 뒤 잔차(residual)와 R²로 평가하는 과정이다. 지수 데이터는 ln y를 취해 직선화한 뒤 기울기·절편을 e^로 되돌리며, r은 선형 관계의 강도일 뿐 인과가 아니다. 예측은 관측 범위 안에서(interpolation) 반올림 전 계수로 하고, 외삽(extrapolation)은 조심한다.",
 "terms": [
  {
   "en": "scatter plot",
   "ko": "산점도",
   "d": "데이터 쌍 (x, y)를 점으로 찍은 그래프. 모델 선택의 출발점"
  },
  {
   "en": "linear regression",
   "ko": "선형회귀",
   "d": "오차 제곱합이 최소인 직선(least-squares line)을 구함. \"line of best fit\""
  },
  {
   "en": "exponential regression",
   "ko": "지수회귀",
   "d": "y = a·bˣ 꼴로 데이터를 맞춤. 발음 ex-po-NEN-shul"
  },
  {
   "en": "correlation coefficient (r)",
   "ko": "상관계수",
   "d": "−1~1, 선형 관계의 방향과 강도"
  },
  {
   "en": "coefficient of determination (R²)",
   "ko": "결정계수",
   "d": "모델이 설명하는 y 변동의 비율. 단순 선형회귀에서 r²"
  },
  {
   "en": "residual",
   "ko": "잔차",
   "d": "관측값 − 예측값. residual plot에 패턴이 있으면 모델 부적합"
  },
  {
   "en": "first / second differences",
   "ko": "1차·2차 차분",
   "d": "등간격 x에서 연속 y값의 차와 그 차의 차"
  },
  {
   "en": "linearization",
   "ko": "직선화",
   "d": "로그 변환 등으로 곡선 관계를 직선으로 바꾸는 것"
  },
  {
   "en": "interpolation / extrapolation",
   "ko": "내삽 / 외삽",
   "d": "데이터 범위 안 / 밖의 예측"
  },
  {
   "en": "line of best fit",
   "ko": "최적 직선",
   "d": "회귀 직선의 다른 이름. 강의에서 \"best-fit line\"으로도 말함"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "The table shows x = 0, 1, 2, 3, 4 and y = 5, 8, 11, 14, 17. Determine whether the data are linear, quadratic, or exponential, and write an equation that models the data.",
   "steps": [
    "① 1차 차분: 3, 3, 3, 3 → 일정",
    "② linear: 기울기 m = 3",
    "③ x = 0일 때 y = 5 → b = 5",
    "④ y = 3x + 5"
   ],
   "ans": "linear, y = 3x + 5",
   "py": "xs, ys = [0, 1, 2, 3, 4], [5, 8, 11, 14, 17]\nassert len({b - a for a, b in zip(ys, ys[1:])}) == 1\nassert all(3 * x + 5 == y for x, y in zip(xs, ys))\nprint('y = 3x + 5')"
  },
  {
   "lvl": 2,
   "q": "The table shows x = 0, 1, 2, 3, 4 and y = 3, 6, 12, 24, 48. Determine the type of model and write its equation.",
   "steps": [
    "① 1차 차분: 3, 6, 12, 24 → 일정하지 않음",
    "② 비: 6/3 = 12/6 = … = 2 → 일정 → exponential",
    "③ y = a·bˣ, b = 2",
    "④ x = 0에서 y = 3 → a = 3",
    "⑤ y = 3·2ˣ"
   ],
   "ans": "exponential, y = 3·2ˣ",
   "py": "xs, ys = [0, 1, 2, 3, 4], [3, 6, 12, 24, 48]\nassert {b / a for a, b in zip(ys, ys[1:])} == {2.0}\nassert all(3 * 2 ** x == y for x, y in zip(xs, ys))\nprint('y = 3*2^x')"
  },
  {
   "lvl": 2,
   "q": "(Example data) Study hours x = 1, 2, 3, 4, 5 and quiz scores y = 52, 60, 63, 71, 79. Find the least-squares regression line, the correlation coefficient r (nearest thousandth), and predict the score for x = 6. Interpret the slope.",
   "steps": [
    "① x̄ = 3, ȳ = 65",
    "② Sxy = Σ(x − x̄)(y − ȳ) = 65, Sxx = 10",
    "③ m = 65/10 = 6.5, b = 65 − 6.5·3 = 45.5",
    "④ r = Sxy/√(Sxx·Syy) = 65/√(10·430) ≈ 0.991",
    "⑤ ŷ(6) = 6.5·6 + 45.5 = 84.5",
    "⑥ 해석: 공부 1시간 늘 때마다 예측 점수가 평균 6.5점 증가"
   ],
   "ans": "ŷ = 6.5x + 45.5, r ≈ 0.991, ŷ(6) = 84.5",
   "py": "import statistics as st\nx, y = [1, 2, 3, 4, 5], [52, 60, 63, 71, 79]\nfit = st.linear_regression(x, y)\nr = st.correlation(x, y)\nassert (fit.slope, fit.intercept) == (6.5, 45.5)\nassert round(r, 3) == 0.991\nassert fit.slope * 6 + fit.intercept == 84.5\nprint(fit, round(r, 3))"
  },
  {
   "lvl": 3,
   "q": "(Example data) x = 0, 1, 2, 3 and y = 2.0, 2.9, 4.4, 6.5. Use the transformation ln y to fit an exponential model y = a·bˣ. Round a and b to the nearest hundredth, and predict y at x = 4 to the nearest tenth (use unrounded coefficients).",
   "steps": [
    "① 비: 1.45, 1.52, 1.48 → 거의 일정 → exponential 후보",
    "② (x, ln y)에 선형회귀: 기울기 ≈ 0.3953, 절편 ≈ 0.6849",
    "③ b = e^0.3953 ≈ 1.48, a = e^0.6849 ≈ 1.98",
    "④ y ≈ 1.98·(1.48)ˣ",
    "⑤ 예측: 반올림 전 계수로 x = 4 → ≈ 9.6 (반올림한 계수로 하면 9.5로 차이 남)"
   ],
   "ans": "y ≈ 1.98(1.48)ˣ, x = 4에서 y ≈ 9.6",
   "py": "import math, statistics as st\nx, y = [0, 1, 2, 3], [2.0, 2.9, 4.4, 6.5]\nfit = st.linear_regression(x, [math.log(v) for v in y])\na, b = math.exp(fit.intercept), math.exp(fit.slope)\nassert (round(a, 2), round(b, 2)) == (1.98, 1.48)\npred = a * b ** 4\nassert round(pred, 1) == 9.6\nassert round(1.98 * 1.48 ** 4, 1) == 9.5\nprint(f'a = {a:.4f}, b = {b:.4f}, y(4) = {pred:.2f}')"
  },
  {
   "lvl": 3,
   "q": "A logarithmic model y = a + b·log₁₀x passes through (1, 4) and (10, 7). Find a and b, then predict y when x = 100. Describe in words how y changes when x is multiplied by 10.",
   "steps": [
    "① x = 1: log₁₀1 = 0 → a = 4",
    "② x = 10: 4 + b·1 = 7 → b = 3",
    "③ y = 4 + 3·log₁₀x",
    "④ x = 100: 4 + 3·2 = 10",
    "⑤ x가 10배 될 때마다 y는 3씩 증가(곱셈 변화 → 덧셈 변화)"
   ],
   "ans": "a = 4, b = 3, y(100) = 10",
   "py": "import math\nf = lambda x: 4 + 3 * math.log10(x)\nassert math.isclose(f(1), 4) and math.isclose(f(10), 7)\nassert math.isclose(f(100), 10)\nassert math.isclose(f(1000) - f(100), 3)\nprint('y(100) =', f(100))"
  }
 ],
 "traps": [
  {
   "wrong": "공부 시간과 점수의 r = 0.99이므로 \"공부 시간이 점수를 올린다는 것이 증명되었다\"",
   "why": "상관계수는 선형 관계의 강도일 뿐 인과(causation)를 증명하지 않는다. 다른 요인(이전 실력, 수업 출석)이 둘 다에 영향을 줄 수 있다",
   "fix": "\"강한 양의 선형 상관이 있다(strong positive linear association)\"까지만 말한다"
  },
  {
   "wrong": "(x, ln y) 회귀 결과 절편 0.685, 기울기 0.395 → y = 0.685·(0.395)ˣ",
   "why": "로그 공간의 계수를 원래 공간으로 되돌리지 않았다. 절편은 ln a, 기울기는 ln b다",
   "fix": "a = e^0.685 ≈ 1.98, b = e^0.395 ≈ 1.48 → y ≈ 1.98·(1.48)ˣ",
   "py": "import math\nassert round(math.exp(0.685), 2) == 1.98 and round(math.exp(0.395), 2) == 1.48\nprint('a, b =', round(math.exp(0.685), 2), round(math.exp(0.395), 2))"
  },
  {
   "wrong": "ŷ = 6.5x + 45.5 (데이터 x = 1~5시간)로 20시간 공부하면 점수 175.5점 예측",
   "why": "관측 범위 밖의 외삽(extrapolation)이다. 점수는 100점 상한이 있어 직선 패턴이 계속될 수 없다",
   "fix": "모델은 대략 1~5시간 범위에서만 쓰고, 범위 밖 예측은 \"신뢰할 수 없다\"고 밝힌다"
  },
  {
   "wrong": "x = 1, 2, 4, 8에서 y = 3, 5, 9, 17. 1차 차분 2, 4, 8이 두 배씩 → exponential",
   "why": "x가 등간격이 아니므로 차분 비교가 무의미하다. 기울기 Δy/Δx를 계산하면 2, 2, 2로 일정 → linear",
   "fix": "y = 2x + 1 (linear)",
   "py": "xs, ys = [1, 2, 4, 8], [3, 5, 9, 17]\nslopes = [(y2 - y1) / (x2 - x1) for x1, x2, y1, y2 in zip(xs, xs[1:], ys, ys[1:])]\nassert slopes == [2.0, 2.0, 2.0] and all(2 * x + 1 == y for x, y in zip(xs, ys))\nprint('slopes', slopes, '→ y = 2x + 1')"
  },
  {
   "wrong": "R² = 0.81 → \"데이터 점의 81%가 회귀 직선 위에 있다\"",
   "why": "R²는 점의 비율이 아니라 y 변동 중 모델이 설명하는 비율이다",
   "fix": "\"y 변동의 81%를 모델이 설명한다\". 단순 선형회귀라면 r = ±0.9"
  }
 ],
 "essay": {
  "q": "표나 산점도로 주어진 데이터에 대해 모델을 고르고 회귀식을 구해 해석하는 전 과정을, 직선화(로그 변환)와 평가 지표(r, R², 잔차)를 포함해 서술하라.",
  "intro": "데이터 모델링은 계산기가 계수를 주기 전에 어떤 모델이 타당한지 판단하고, 계수를 받은 뒤 그것이 무엇을 뜻하며 어디까지 믿을 수 있는지 해석하는 일이다.",
  "body": [
   "모델 선택: 등간격 x에서 1차 차분 일정 → linear, 2차 차분 일정 → quadratic, 비 일정 → exponential, x 배수에 일정 증가 → logarithmic. scatter plot으로 모양을 함께 확인한다.",
   "회귀: least squares로 계수를 구한다. 지수 모델은 ln y로 linearization 후 선형회귀하고 a = e^(절편), b = e^(기울기)로 되돌린다.",
   "평가: correlation coefficient r은 선형 관계의 방향·강도, R²는 설명 비율, residual plot에 패턴이 있으면 모델을 바꾼다.",
   "해석: 기울기는 x 한 단위당 평균 변화로 단위를 붙여 말하고, 인과로 과장하지 않으며, extrapolation은 경고한다. 예측은 반올림 전 계수로 한다."
  ],
  "concl": "모델 선택의 근거와 계수의 단위 해석, 사용 범위를 함께 말할 수 있어야 회귀 결과를 안다고 할 수 있다.",
  "kw": [
   "scatter plot",
   "regression",
   "linearization",
   "residual",
   "R²",
   "correlation",
   "extrapolation",
   "차분"
  ]
 },
 "rel": [
  "el-growth-decay",
  "fn-linear-models",
  "el-log-properties"
 ],
 "runs": [
  "y-hat = 6.5x + 45.5,  r = 0.9912,  R^2 = 0.9826\nresiduals: [0.0, 1.5, -2.0, -0.5, 1.0]",
  "A d1 [3, 3, 3, 3] d2 [0, 0, 0] ratio ['8/5', '11/8', '14/11', '17/14'] → linear\nB d1 [3, 6, 12, 24] d2 [3, 6, 12] ratio ['2', '2', '2', '2'] → exponential\nC d1 [1, 3, 5, 7] d2 [2, 2, 2] ratio ['2', '5/2', '2', '17/10'] → quadratic"
 ]
},
{
 "id": "el-sono-physics-math",
 "s": "el",
 "area": "수열·모델링·응용",
 "title": "초음파 물리 공식의 대수: c=fλ·거리 방정식·펄스",
 "kw": [
  "propagation speed",
  "frequency",
  "wavelength",
  "range equation",
  "13 microsecond rule",
  "pulse repetition frequency",
  "duty factor",
  "spatial pulse length"
 ],
 "cues": [
  [
   "같은 매질에서 c = fλ일 때 주파수를 높이면 파장은 어떻게 되고, 그 이유는?",
   "전파 속도 c는 매질이 정하므로 일정하고, 따라서 f와 λ는 반비례(inversely proportional)한다. 주파수를 두 배로 하면 파장은 절반이 된다. 연부조직에서 c ≈ 1540 m/s = 1.54 mm/μs."
  ],
  [
   "거리 방정식(range equation) d = c·t/2에서 왜 2로 나누나?",
   "pulse가 반사체까지 갔다가 돌아오는 왕복(round trip) 시간 t를 재기 때문이다. c·t는 왕복 거리이므로 반사체 깊이는 그 절반이다."
  ],
  [
   "13 μs rule(왕복 13 μs당 깊이 1 cm)은 어떻게 나오나?",
   "깊이 1 cm면 왕복 거리 2 cm = 20 mm이고, 연부조직 속도 1.54 mm/μs로 나누면 20/1.54 ≈ 13 μs다. 그래서 깊이(cm) = 왕복 시간(μs)/13으로 빠르게 계산한다."
  ],
  [
   "\"영상 깊이를 두 배로 하면 PRF는?\" 같은 문제의 첫 수는?",
   "관계식을 세워 비례·반비례를 판단한다. 다음 펄스를 보내기 전에 가장 깊은 에코가 돌아와야 하므로 PRP(pulse repetition period)는 깊이에 비례하고, PRF = 1/PRP는 깊이에 반비례한다. 따라서 깊이 두 배 → PRP 두 배 → PRF 절반."
  ],
  [
   "duty factor를 계산할 때 단위에서 주의할 점은?",
   "duty factor = pulse duration / PRP로, 소리가 실제로 나가는 시간의 비율이다. 분자와 분모를 같은 시간 단위(예: 둘 다 μs)로 맞춰야 하며, 결과는 단위 없는 0~1 값(또는 %)이다. 1.5 μs와 0.5 ms를 그대로 나누면 1000배 틀린다."
  ],
  [
   "축 분해능(axial resolution) = SPL/2에서 SPL은 무엇이고, 주파수를 높이면 분해능 값은 어떻게 되나?",
   "SPL(spatial pulse length) = 펄스 안의 주기 수 × 파장이다. 주파수를 높이면 파장이 짧아져 SPL과 SPL/2가 작아지고, 축 분해능 값이 작을수록 가까운 두 반사체를 구분하므로 화질은 좋아진다(숫자가 작을수록 좋음)."
  ]
 ],
 "notes": "## 1. 한눈에\n- ACC 초음파 과정의 선수과목인 PHYS 1410의 선수가 MATH 1314다. 즉 이 과목의 대수는 **물리 공식 변형·비례 판단·단위 환산**을 위한 도구다.\n- 이 주제는 물리 설명은 최소로 하고 **대수 기술**(공식 변형, 비례·반비례, 단위 접두어, 왕복 거리)에 집중한다.\n- 표준 값: 연부조직 평균 음속 c = 1540 m/s = 1.54 mm/μs, 왕복 13 μs당 깊이 1 cm.\n\n## 2. 단위 접두어와 환산\n| 접두어 | 기호 | 배수 | 예 |\n|---|---|---|---|\n| mega | M | 10⁶ | 5 MHz = 5,000,000 Hz |\n| kilo | k | 10³ | 4 kHz = 4,000 Hz |\n| milli | m | 10⁻³ | 1 mm = 0.001 m |\n| micro | μ | 10⁻⁶ | 13 μs = 0.000013 s |\n\n- 요령: **MHz와 μs는 짝**이다. 1/(1 MHz) = 1 μs. 그래서 c를 mm/μs로 쓰면 λ = c/f에서 mm 단위가 바로 나온다: λ(mm) = 1.54 / f(MHz).\n- 1540 m/s = 1540 × 1000 mm / 10⁶ μs = 1.54 mm/μs.\n\n## 3. 공식과 비례 관계\n~~~text\nc = f·λ            → λ = c/f,  f = c/λ\nT = 1/f            (period: 한 주기 시간)\nd = c·t/2          → t = 2d/c        (range equation, 왕복)\nd(cm) = t(μs)/13   (13 μs rule, 연부조직)\nPRP = 1/PRF        PRP(μs) ≥ 13 × 최대 깊이(cm)\npulse duration (PD) = 주기 수 × T\nduty factor (DF)  = PD / PRP        (같은 단위로!)\nSPL = 주기 수 × λ,   axial resolution = SPL/2\n~~~\n\n| 양 | 비례(∝) | 반비례(∝ 1/…) | 바꿀 수 있는 사람 |\n|---|---|---|---|\n| λ | c | f | 주파수를 고르면 바뀜 |\n| T | — | f | 탐촉자(transducer)·주파수 |\n| PRP | 영상 깊이 | — | 깊이 설정 |\n| PRF | — | 영상 깊이 | 깊이 설정 |\n| SPL | 주기 수, λ | f | 주파수·펄스 설계 |\n| 축 분해능 값 | SPL | f | 값이 작을수록 좋음 |\n\n- 반비례 판단의 대수: y = k/x이면 x를 n배 하면 y는 1/n배. 상세는 반비례·역제곱 모델과 유리함수 응용 주제.\n- 비례 판단 연습 문장: \"주파수 ×2 → 파장 ×½, 주기 ×½\", \"깊이 ×3 → PRP ×3, PRF ×⅓\", \"주기 수 ×2 → PD ×2, SPL ×2, 축 분해능 값 ×2(나빠짐)\". 공식을 쓰지 않고 이렇게 말할 수 있으면 시험 문항의 절반은 계산 없이 풀린다.\n- 최대 PRF 식의 유도: PRP(μs) = 13 × 깊이(cm)이면 PRF = 1/PRP = 10⁶/(13·d) Hz ≈ 77,000/d(cm) Hz. 외울 것이 아니라 13 μs rule에서 바로 만들 수 있다.\n\n## 4. 파이썬으로 검산\n~~~python\nimport math\nc = 1.54                                   # mm/us (= 1540 m/s)\nprint('f (MHz)  lambda (mm)  T (us)')\nfor f in (2, 3.5, 5, 10):\n    print(f'{f:>6}   {c / f:>9.3f}   {1 / f:>6.3f}')\nt_1cm = 2 * 10 / c                         # 1 cm 왕복 = 20 mm\nprint('1 cm 왕복 시간 =', round(t_1cm, 2), 'us')\nassert round(t_1cm) == 13\nprf_max = lambda depth_cm: 1e6 / (13 * depth_cm)\nprint('깊이 10 cm 최대 PRF ≈', round(prf_max(10)), 'Hz')\nassert math.isclose(prf_max(20), prf_max(10) / 2)   # 깊이 두 배 → PRF 절반\n~~~\n펄스 한 개의 계산을 한 번에: 단위를 μs와 mm로 통일하면 실수할 곳이 줄어든다.\n~~~python\nfrom fractions import Fraction as F\ncycles, f_mhz, prf_hz = 3, 2, 2000          # 예시 값\nT = F(1, f_mhz)                             # us\nPD = cycles * T                             # us\nPRP = F(10**6, prf_hz)                      # us\nDF = PD / PRP\nlam = F(154, 100) / f_mhz                   # mm\nSPL = cycles * lam\nprint('T =', T, 'us | PD =', PD, 'us | PRP =', PRP, 'us')\nprint('DF =', float(DF * 100), '% | lambda =', float(lam), 'mm | SPL =', float(SPL), 'mm | axial =', float(SPL / 2), 'mm')\nassert DF == F(3, 1000) and SPL / 2 == F(1155, 1000)\n~~~\n\n## 5. 흔한 실수와 함정\n- **왕복 2를 빠뜨림**: d = c·t로 계산해 깊이를 두 배로 답한다. 13 μs rule에는 이미 왕복이 들어 있으므로 거기서 또 2로 나누면 반대로 틀린다.\n- **접두어 무시**: λ = 1540/5 = 308로 쓰고 단위를 mm라 적음. 실제는 1540 m/s ÷ 5,000,000 /s = 0.000308 m = 0.308 mm.\n- **비례 방향 착각**: \"깊이가 깊으면 PRF도 높다\"는 틀림. 깊을수록 에코를 오래 기다려야 해서 PRF는 낮아진다.\n- **duty factor 단위 혼합**: 1.5 μs / 0.5 ms를 1.5/0.5 = 3 = 300%로 계산. duty factor는 1(100%)을 넘을 수 없다.\n- **\"분해능이 좋아진다\"를 숫자가 커진다로 오해**: 축 분해능은 구분 가능한 최소 거리이므로 값이 작을수록 좋다.\n- **공식 변형의 순서**: t = 2d/c를 t = d/(2c)로 바꾸는 실수. 양변에 2를 곱한 뒤 c로 나누는 순서를 적어서 확인.\n\n## 6. 대수 기술 정리\n- **공식 변형(literal equation)**: 구하는 문자만 한쪽에 남기는 일차방정식 풀이와 같다. 상세는 일차방정식과 공식 변형 주제.\n- **비례 상수 찾기**: λ = 1.54/f처럼 상수 k를 구해 두면 다른 주파수는 대입만 하면 된다.\n- **차원 검사(dimensional analysis)**: mm/μs × μs = mm처럼 단위가 약분되어 원하는 단위만 남는지 확인한다.\n\n> 메타인지 포인트: 공식을 외웠는지보다 \"이 양은 무엇에 비례하고 무엇에 반비례하는가\"를 공식 없이 말할 수 있는지, 그리고 답의 단위와 크기(파장이 mm 이하, duty factor가 1 미만)가 상식에 맞는지 점검하자. 단위를 끝까지 들고 다니는 습관이 이 주제의 실수 대부분을 막는다.",
 "sum": "초음파 물리의 기본 공식은 대수로 보면 공식 변형과 비례 판단이다. 매질이 같으면 c = fλ에서 f와 λ가 반비례하고(연부조직 1.54 mm/μs), 거리 방정식 d = c·t/2는 왕복 때문에 2로 나누며 13 μs rule로 간단히 계산된다. PRP는 깊이에 비례하고 PRF는 반비례하며, duty factor = PD/PRP는 같은 단위로, 축 분해능 = SPL/2 = 주기 수 × λ/2는 값이 작을수록 좋다.",
 "terms": [
  {
   "en": "propagation speed",
   "ko": "전파 속도",
   "d": "매질이 정하는 소리 속도 c. 연부조직 평균 1540 m/s"
  },
  {
   "en": "frequency",
   "ko": "주파수",
   "d": "초당 주기 수 f. 단위 Hz, 초음파 영상은 MHz 범위"
  },
  {
   "en": "wavelength",
   "ko": "파장",
   "d": "한 주기의 길이 λ(람다, LAM-duh). λ = c/f"
  },
  {
   "en": "period",
   "ko": "주기",
   "d": "한 주기에 걸리는 시간 T = 1/f"
  },
  {
   "en": "range equation",
   "ko": "거리 방정식",
   "d": "d = c·t/2. 왕복 시간으로 반사체 깊이를 구함"
  },
  {
   "en": "round-trip time",
   "ko": "왕복 시간",
   "d": "펄스가 나갔다가 에코로 돌아오기까지의 시간"
  },
  {
   "en": "pulse repetition frequency (PRF)",
   "ko": "펄스 반복 주파수",
   "d": "초당 보내는 펄스 수. 깊이에 반비례"
  },
  {
   "en": "pulse repetition period (PRP)",
   "ko": "펄스 반복 주기",
   "d": "한 펄스 시작에서 다음 펄스 시작까지 시간. PRP = 1/PRF"
  },
  {
   "en": "pulse duration (PD)",
   "ko": "펄스 지속 시간",
   "d": "펄스 하나가 실제로 소리를 내는 시간 = 주기 수 × T"
  },
  {
   "en": "duty factor",
   "ko": "듀티 팩터(송신 시간 비율)",
   "d": "PD/PRP. 0~1 또는 %로 표시"
  },
  {
   "en": "spatial pulse length (SPL)",
   "ko": "공간 펄스 길이",
   "d": "펄스 하나의 길이 = 주기 수 × λ"
  },
  {
   "en": "axial resolution",
   "ko": "축 분해능",
   "d": "빔 방향으로 구분 가능한 최소 거리 = SPL/2. 작을수록 좋음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the wavelength of a 5 MHz ultrasound wave in soft tissue (c = 1540 m/s). Give the answer in millimeters.",
   "steps": [
    "① c = 1540 m/s = 1.54 mm/μs",
    "② λ = c/f = 1.54 mm/μs ÷ 5 /μs",
    "③ λ = 0.308 mm"
   ],
   "ans": "λ = 0.308 mm",
   "py": "import math\nlam_m = 1540 / 5e6\nassert math.isclose(lam_m * 1000, 0.308)\nassert math.isclose(1.54 / 5, 0.308)\nprint('lambda =', round(lam_m * 1000, 3), 'mm')"
  },
  {
   "lvl": 1,
   "q": "거리 방정식 d = c·t/2를 t에 대해 풀고(Solve for t), 연부조직에서 깊이 8 cm 반사체의 왕복 시간을 구하라. Round to the nearest tenth of a microsecond.",
   "steps": [
    "① 양변 × 2: 2d = c·t",
    "② 양변 ÷ c: t = 2d/c",
    "③ d = 80 mm, c = 1.54 mm/μs",
    "④ t = 160/1.54 ≈ 103.9 μs",
    "⑤ 13 μs rule 확인: 8 × 13 = 104 μs ✓"
   ],
   "ans": "t = 2d/c, 약 103.9 μs",
   "py": "t = 2 * 80 / 1.54\nassert round(t, 1) == 103.9\nassert abs(t - 8 * 13) < 0.2\nprint('t =', round(t, 1), 'us')"
  },
  {
   "lvl": 2,
   "q": "An echo returns 65 μs after the pulse is transmitted. Using the 13 μs rule, how deep is the reflector? Verify with the range equation.",
   "steps": [
    "① 13 μs rule: d = 65/13 = 5 cm",
    "② range equation: d = 1.54 × 65 / 2 = 50.05 mm",
    "③ ≈ 5.0 cm로 일치 (13은 반올림한 값이라 작은 차이)"
   ],
   "ans": "약 5 cm",
   "py": "import math\nd1 = 65 / 13\nd2 = 1.54 * 65 / 2 / 10\nassert d1 == 5\nassert math.isclose(d2, 5.005)\nprint('13 us rule:', d1, 'cm, range eq.:', round(d2, 3), 'cm')"
  },
  {
   "lvl": 2,
   "q": "An ultrasound system has a PRF of 4 kHz. Find the PRP in microseconds and the maximum imaging depth in centimeters using the 13 μs rule. Round depth to the nearest tenth.",
   "steps": [
    "① PRP = 1/PRF = 1/4000 s = 250 μs",
    "② 최대 깊이: PRP = 13 × d → d = 250/13",
    "③ d ≈ 19.2 cm"
   ],
   "ans": "PRP = 250 μs, 최대 깊이 약 19.2 cm",
   "py": "prp_us = 1e6 / 4000\nassert prp_us == 250\nassert round(prp_us / 13, 1) == 19.2\nprint('PRP =', prp_us, 'us, depth =', round(prp_us / 13, 1), 'cm')"
  },
  {
   "lvl": 3,
   "q": "(Example values) A pulse has 3 cycles, frequency 2 MHz, and PRF 2 kHz in soft tissue. Find the period, pulse duration, PRP, duty factor (%), spatial pulse length, and axial resolution.",
   "steps": [
    "① T = 1/f = 1/2 MHz = 0.5 μs",
    "② PD = 3 × 0.5 = 1.5 μs",
    "③ PRP = 1/2000 s = 500 μs",
    "④ DF = 1.5/500 = 0.003 = 0.3%",
    "⑤ λ = 1.54/2 = 0.77 mm, SPL = 3 × 0.77 = 2.31 mm",
    "⑥ axial resolution = 2.31/2 = 1.155 ≈ 1.16 mm"
   ],
   "ans": "T = 0.5 μs, PD = 1.5 μs, PRP = 500 μs, DF = 0.3%, SPL = 2.31 mm, axial ≈ 1.16 mm",
   "py": "from fractions import Fraction as F\nT = F(1, 2); PD = 3 * T; PRP = F(10**6, 2000)\nDF = PD / PRP\nSPL = 3 * F(154, 100) / 2\nassert (T, PD, PRP) == (F(1, 2), F(3, 2), 500)\nassert DF * 100 == F(3, 10)\nassert SPL == F(231, 100) and round(float(SPL / 2), 2) == 1.16\nprint('DF % =', float(DF * 100), ' SPL =', float(SPL), ' axial =', float(SPL / 2))"
  },
  {
   "lvl": 3,
   "q": "In the same medium with the same number of cycles per pulse, the frequency is tripled. By what factor do the wavelength, period, SPL, and axial resolution value change? Is the image detail better or worse?",
   "steps": [
    "① λ = c/f, c 일정 → λ는 1/3배",
    "② T = 1/f → 1/3배",
    "③ SPL = n·λ → 1/3배",
    "④ axial = SPL/2 → 1/3배",
    "⑤ 값이 작아졌으므로 축 방향 세부 구분은 좋아짐"
   ],
   "ans": "네 값 모두 1/3배, 축 분해능은 좋아짐",
   "py": "from fractions import Fraction as F\nc, n, f = F(154, 100), 3, F(2)\nq = lambda f: (c / f, 1 / f, n * c / f, n * c / f / 2)\nold, new = q(f), q(3 * f)\nassert all(b / a == F(1, 3) for a, b in zip(old, new))\nprint('ratios:', [str(b / a) for a, b in zip(old, new)])"
  }
 ],
 "traps": [
  {
   "wrong": "에코가 65 μs 후에 돌아왔다: d = c·t = 1.54 × 65 = 100.1 mm ≈ 10 cm",
   "why": "t는 왕복 시간이므로 c·t는 왕복 거리다. 반사체 깊이는 그 절반이다",
   "fix": "d = c·t/2 = 50.05 mm ≈ 5 cm (13 μs rule: 65/13 = 5 cm)",
   "py": "assert round(1.54 * 65 / 2 / 10, 1) == 5.0\nprint('d =', round(1.54 * 65 / 2, 2), 'mm')"
  },
  {
   "wrong": "5 MHz의 파장: λ = 1540/5 = 308 mm",
   "why": "1540은 m/s, 5는 MHz(= 5 × 10⁶ /s)인데 접두어를 무시했다. 결과 단위도 m이지 mm가 아니다. 308 mm면 30 cm 넘는 파장으로 상식에 맞지 않는다",
   "fix": "λ = 1540 / (5 × 10⁶) m = 0.000308 m = 0.308 mm (또는 1.54 mm/μs ÷ 5 /μs)",
   "py": "import math\nassert math.isclose(1540 / 5e6 * 1000, 0.308)\nprint(round(1540 / 5e6 * 1000, 3), 'mm')"
  },
  {
   "wrong": "영상 깊이를 10 cm에서 20 cm로 늘렸으니 PRF도 두 배로 높아진다",
   "why": "깊을수록 에코가 돌아오는 시간이 길어져 PRP가 길어진다. PRF = 1/PRP라서 깊이에 반비례한다",
   "fix": "깊이 두 배 → PRP 두 배 → PRF 절반"
  },
  {
   "wrong": "PD = 1.5 μs, PRP = 0.5 ms → DF = 1.5/0.5 = 3 = 300%",
   "why": "μs와 ms를 같은 단위로 맞추지 않았다. duty factor는 비율이라 1(100%)을 넘을 수 없다는 것도 검산 신호",
   "fix": "0.5 ms = 500 μs → DF = 1.5/500 = 0.003 = 0.3%",
   "py": "from fractions import Fraction as F\nassert F(15, 10) / 500 == F(3, 1000)\nprint('DF =', float(F(15, 10) / 500 * 100), '%')"
  }
 ],
 "essay": {
  "q": "초음파 물리의 기본 공식(c = fλ, 거리 방정식, PRF·PRP·duty factor, 축 분해능)을 대수의 관점(공식 변형, 비례·반비례, 단위 환산)에서 설명하고, 흔한 실수와 검산 방법을 서술하라.",
  "intro": "초음파 물리 공식은 새로운 수학이 아니라 공식 변형, 비례·반비례 판단, 단위 접두어 환산이라는 대수 기술의 응용이다.",
  "body": [
   "c = fλ에서 매질이 정한 c가 상수이므로 frequency와 wavelength는 반비례한다. c = 1.54 mm/μs로 쓰면 λ(mm) = 1.54/f(MHz)로 단위가 자연스럽게 맞는다.",
   "range equation d = c·t/2는 왕복(round trip) 때문에 2로 나누고, 이를 1 cm에 적용하면 13 μs rule이 나온다. t = 2d/c처럼 공식 변형은 일차방정식 풀이와 같다.",
   "PRP는 깊이에 비례하고 PRF = 1/PRP는 깊이에 반비례한다. duty factor = PD/PRP는 같은 단위로 계산하며 1을 넘을 수 없다.",
   "SPL = 주기 수 × λ, axial resolution = SPL/2이므로 주파수를 높이면 값이 작아져 해상도가 좋아진다.",
   "검산: 단위가 약분되어 원하는 단위만 남는지(dimensional analysis), 크기가 상식에 맞는지(파장 mm 이하, DF < 1), 왕복 2를 한 번만 반영했는지 확인한다."
  ],
  "concl": "비례 관계를 말로 설명하고 단위를 끝까지 들고 다니면 초음파 물리 계산의 대부분의 실수를 스스로 잡을 수 있다.",
  "kw": [
   "wavelength",
   "frequency",
   "반비례",
   "round trip",
   "13 μs",
   "PRF",
   "duty factor",
   "axial resolution"
  ]
 },
 "rel": [
  "fn-units-ratios",
  "pe-inverse-square-models",
  "el-attenuation"
 ],
 "runs": [
  "f (MHz)  lambda (mm)  T (us)\n     2       0.770    0.500\n   3.5       0.440    0.286\n     5       0.308    0.200\n    10       0.154    0.100\n1 cm 왕복 시간 = 12.99 us\n깊이 10 cm 최대 PRF ≈ 7692 Hz",
  "T = 1/2 us | PD = 3/2 us | PRP = 500 us\nDF = 0.3 % | lambda = 0.77 mm | SPL = 2.31 mm | axial = 1.155 mm"
 ]
},
{
 "id": "el-exam-strategy",
 "s": "el",
 "area": "수열·모델링·응용",
 "title": "시험 전략·Desmos 활용·실수 총정리",
 "kw": [
  "direction words",
  "interval notation",
  "check by substitution",
  "Desmos",
  "exact answer",
  "rounding",
  "calibration",
  "spaced repetition"
 ],
 "cues": [
  [
   "시험 문제를 받으면 계산 전에 무엇부터 확인하나?",
   "지시어(direction word)와 요구하는 답의 형식이다. Solve(값 구하기)인지 Simplify(식 정리)인지, \"Write in interval notation\", \"Give an exact answer\", \"Round to the nearest tenth\" 같은 형식 조건을 밑줄 그어 두면 맞게 풀고도 감점되는 일을 막는다."
  ],
  [
   "대입 검산(check by substitution)이 특히 필요한 방정식 유형과 그 이유는?",
   "근호 방정식(양변 제곱), 유리방정식(LCD 곱하기), 로그 방정식(로그 합치기)이다. 이 변형들은 동치가 아니어서 원래 식을 만족하지 않는 외근(extraneous solution)이 생길 수 있고, 원래 식에 대입해야만 걸러진다."
  ],
  [
   "Desmos로 방정식의 답을 확인하는 방법과 그 한계는?",
   "좌변과 우변을 y = …로 각각 그려 교점의 x좌표를 보거나, 한쪽으로 옮겨 f(x) = 0의 x절편을 본다. 하지만 화면의 값은 소수 근사이므로 √2나 4/11 같은 exact answer를 요구하면 기호 풀이가 필요하고, 확대하지 않으면 가까운 두 근을 하나로 볼 수 있다."
  ],
  [
   "확신도 보정(calibration)이란 무엇이고, 왜 점수보다 먼저 봐야 하나?",
   "스스로 매긴 확신도와 실제 정답률이 얼마나 맞는지다. \"확실하다\"고 한 문제의 정답률이 낮으면 과신(overconfidence) 영역이고, 그곳은 본인이 복습 대상으로 인식하지 못해 시험에서 반복해서 틀린다. 그래서 보정 결과가 복습 우선순위를 정한다."
  ],
  [
   "부등식에서 부등호 방향이 바뀌는 경우를 모두 말하면?",
   "양변에 음수를 곱하거나 나눌 때, 양변의 역수를 취할 때(양변 부호가 같은 경우)다. 이차·유리 부등식은 분모가 음수일 수 있으므로 양변에 식을 곱하지 말고 한쪽을 0으로 만든 뒤 부호표(sign chart)를 쓴다."
  ],
  [
   "간격 복습(spaced repetition)과 인출 연습(retrieval practice)을 이 사이트에서 어떻게 쓰나?",
   "노트를 다시 읽는 대신 단서 질문에 먼저 답해 보고(인출), 자기 채점과 확신도를 기록한 뒤, 틀리거나 과신한 항목을 간격을 늘려 가며 다시 푼다. 함정 점검으로 틀린 풀이를 직접 찾아보는 것도 인출 연습이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- ACC MATH 1314 강의계획서(2026 여름 섹션 기준): 계산기는 **Desmos Scientific/Graphing을 권장**하며 시험 문항에 링크가 있고, **시험 중 휴대용 계산기는 쓸 수 없다**. 강의계획서는 섹션·학기마다 다를 수 있으니 본인 섹션 syllabus를 확인하자.\n- 그래서 전략은 ① 손으로 기호 풀이 → ② Desmos로 독립 검산 → ③ 요구 형식으로 답 쓰기의 3단계다.\n- ACC 초음파 Traditional Program은 선수과목을 C 이상으로 이수해야 하고 선수과목 GPA 2.7이 기준이다. 통과선보다 **안정적인 점수**가 목표다.\n\n## 2. 지시어와 답 형식\n| 지시어 (영어) | 요구하는 것 | 자주 하는 실수 |\n|---|---|---|\n| Solve | 변수 값(해집합) | 식만 정리하고 끝냄 |\n| Simplify | 동치인 더 간단한 식 | 등호를 만들어 x를 구함 |\n| Find the domain | 정의역, 보통 interval notation | 부등식 형태로만 씀 |\n| Write in interval notation | (a, b], (−∞, 3] 등 | ∞에 대괄호 [ ] 사용 |\n| Give an exact answer | √, 분수, ln 그대로 | 소수 근사로 씀 |\n| Round to the nearest tenth | 소수 첫째 자리 | 중간에 반올림 |\n| Check for extraneous solutions | 원래 식 대입 | 대입 생략 |\n| Express as a single logarithm | 로그 하나로 합침 | 로그를 계산해 버림 |\n\n## 3. 과목 전체 함정 지도\n| 단원 | 대표 함정 | 30초 검산 |\n|---|---|---|\n| 기초 대수 | 제곱의 전개 (a + b)² = a² + b² | a = b = 1 대입: 4 ≠ 2 |\n| 지수 | 2³·2⁴ = 4⁷ | 작은 수로 계산해 비교 |\n| 부등식 | 음수로 나눌 때 방향 유지 | 해 구간 안의 값 하나 대입 |\n| 유리·근호 | 외근을 답에 포함 | 원래 식에 대입 |\n| 이차 | 근의 공식 −b 부호 | 근의 합 = −b/a 확인 |\n| 로그 | log(a + b) = log a + log b | 수치 대입 (log 2 ≠ log 1 + log 1) |\n| 지수·로그 방정식 | 로그 진수가 음수인 해 | 진수 > 0 확인 |\n| 연립·행렬 | 행렬 곱 순서 AB = BA | 2×2 예로 확인 |\n| 응용 | 퍼센트·단위 변환 누락 | 답의 크기·부호·단위 |\n\n- 대부분의 함정은 **비선형 함수에 선형 규칙을 적용**하는 것(제곱, 근호, 로그, 지수)과 **동치가 아닌 변형**(제곱, LCD 곱, 음수 곱)에서 나온다.\n\n## 4. 단계 검산과 Desmos 활용\n~~~text\n① 손으로 풀기: 제외값(분모 ≠ 0, 근호 안 ≥ 0, 진수 > 0)을 맨 위에 적고 시작\n② 대입 검산: 후보를 원래 식에 넣기 (특히 제곱·LCD·로그 합치기 후)\n③ Desmos 검산: y = 좌변, y = 우변 두 그래프의 교점 x좌표 확인\n④ 형식 확인: exact / rounded, interval notation, 단위, 질문이 둘이면 둘 다\n⑤ 남은 시간: 확신도 낮게 표시한 문제부터 다시 보기\n~~~\n- 부등식은 Desmos에 부등식을 그대로 입력하면 영역이 칠해진다. 경계점 포함 여부(실선·점선)를 보고 bracket을 결정한다.\n- Desmos 결과와 손 풀이가 다르면 둘 중 하나가 틀린 것이다. 대개 손 풀이의 부호·분배 실수다.\n\n## 5. 파이썬으로 검산\n후보 해를 원래 식에 대입하는 검산기를 직접 만들어 보면 \"검산\"이 무엇인지 분명해진다.\n~~~python\nimport math\n\ndef check(name, f, g, cands, domain=lambda x: True):\n    for x in cands:\n        ok = domain(x) and math.isclose(f(x), g(x), abs_tol=1e-9)\n        print(f'{name}: x = {x:>3} → {\"해\" if ok else \"외근(버림)\"}')\n\ncheck('sqrt(x+7) = x-5', lambda x: math.sqrt(x + 7), lambda x: x - 5, [9, 2], lambda x: x + 7 >= 0)\ncheck('log2 x + log2(x-2) = 3', lambda x: math.log2(x) + math.log2(x - 2) if x > 2 else math.nan,\n      lambda x: 3, [4, -2], lambda x: x > 2)\nassert math.sqrt(9 + 7) == 9 - 5 and math.sqrt(2 + 7) != 2 - 5\n~~~\n확신도 보정: 모의고사 기록(가상의 예)으로 확신도별 정답률을 계산한다.\n~~~python\nlog = [('high', 1)] * 6 + [('high', 0)] * 4 + [('mid', 1)] * 4 + [('mid', 0)] * 2 + [('low', 1)] * 3 + [('low', 0)] * 1\nfor lvl in ('high', 'mid', 'low'):\n    rs = [ok for l, ok in log if l == lvl]\n    print(f'{lvl:>4}: {sum(rs)}/{len(rs)} = {sum(rs) / len(rs):.0%}')\nhigh = [ok for l, ok in log if l == 'high']\nassert sum(high) / len(high) == 0.6          # 확신 높음 정답률 60% → 과신 영역\n~~~\n\n## 6. 흔한 실수와 함정 (시험 운영)\n- **중간 반올림**: 1000(1.035)¹⁰에서 1.035¹⁰을 1.4로 반올림하면 1400, 정답은 $1,410.60. 마지막에만 반올림.\n- **그래프 값으로 exact answer 대체**: Desmos 교점 1.414를 √2 대신 적음.\n- **부등호 방향**: −3x + 2 > 11 → x > −3 (틀림), x < −3 (맞음).\n- **interval notation의 ∞**: [6, ∞]는 틀린 표기. ∞는 항상 소괄호 (6, ∞) 또는 [6, ∞).\n- **질문의 절반만 답함**: \"Find the vertex and the axis of symmetry\"에서 꼭짓점만 씀.\n- **시간 배분**: 한 문제에 막히면 표시하고 넘어간다. 확신도 표시가 다시 볼 순서를 정해 준다.\n\n## 7. 메타인지 복습 계획\n- 매 단원: 단서 질문 회상 → 자기 채점 + 확신도 → 틀린/과신 항목만 간격 복습(1일, 3일, 1주처럼 간격 늘리기).\n- 함정 점검을 먼저 풀어 보고 본인이 잘 속는 유형을 \"나의 함정 목록\"으로 따로 적는다.\n- 시험 1주 전: 대시보드에서 확신도는 높은데 틀린 주제를 우선 복습하고, 각 주제의 답안 연습을 소리 내어 설명해 본다.\n\n> 메타인지 포인트: 실수는 \"몰라서\"보다 \"안다고 생각해서 확인하지 않아서\" 생긴다. 확신도와 정답률을 비교해 과신 영역을 찾고, 그 영역에서만큼은 대입 검산과 Desmos 검산을 의무로 하는지가 점검 기준이다.",
 "sum": "MATH 1314 시험은 Desmos(시험 문항에 링크, 휴대용 계산기 불가)를 전제로 하므로, 손으로 기호 풀이 후 Desmos로 독립 검산하고 지시어가 요구하는 형식(exact answer, rounding, interval notation)으로 답을 쓰는 3단계가 기본 전략이다. 과목 전체의 함정은 비선형 함수에 선형 규칙을 적용하는 것과 동치가 아닌 변형에서 생기며, 대입 검산이 외근을 걸러 준다. 확신도와 정답률을 비교한 calibration으로 과신 영역을 찾아 spaced repetition으로 복습한다.",
 "terms": [
  {
   "en": "direction words",
   "ko": "지시어",
   "d": "Solve, Simplify, Evaluate, Find, Express 등 문제가 요구하는 작업을 정하는 동사"
  },
  {
   "en": "exact answer",
   "ko": "정확한 값",
   "d": "√2, 4/11, ln 5처럼 근사하지 않은 값. \"Give an exact answer\""
  },
  {
   "en": "round to the nearest tenth",
   "ko": "소수 첫째 자리까지 반올림",
   "d": "tenth 0.1, hundredth 0.01, thousandth 0.001"
  },
  {
   "en": "interval notation",
   "ko": "구간 표기",
   "d": "(a, b], (−∞, 3]처럼 쓰는 미국식 표기. ∞에는 항상 소괄호"
  },
  {
   "en": "extraneous solution",
   "ko": "외근",
   "d": "풀이에서 생겼지만 원래 식을 만족하지 않는 값. \"Check for extraneous solutions\""
  },
  {
   "en": "check by substitution",
   "ko": "대입 검산",
   "d": "후보 해를 원래 식에 넣어 확인하는 일"
  },
  {
   "en": "sign chart",
   "ko": "부호표",
   "d": "부등식의 경계점으로 수직선을 나누고 각 구간의 부호를 조사하는 표"
  },
  {
   "en": "calibration",
   "ko": "확신도 보정",
   "d": "스스로 매긴 확신도와 실제 정답률의 일치 정도"
  },
  {
   "en": "overconfidence",
   "ko": "과신",
   "d": "확신도에 비해 정답률이 낮은 상태"
  },
  {
   "en": "spaced repetition",
   "ko": "간격 복습",
   "d": "복습 간격을 점점 늘려 가며 다시 인출하는 학습법"
  },
  {
   "en": "retrieval practice",
   "ko": "인출 연습",
   "d": "보지 않고 떠올려 답해 보는 연습. 다시 읽기보다 기억에 효과적이라는 연구가 많음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve √(x + 7) = x − 5. Check for extraneous solutions.",
   "steps": [
    "① 조건: x + 7 ≥ 0, 그리고 우변 x − 5 ≥ 0",
    "② 양변 제곱: x + 7 = x² − 10x + 25",
    "③ x² − 11x + 18 = 0 → (x − 9)(x − 2) = 0",
    "④ x = 9: √16 = 4 = 9 − 5 ✓",
    "⑤ x = 2: √9 = 3 ≠ −3 → 외근"
   ],
   "ans": "x = 9",
   "py": "import math\ncands = [x for x in range(-7, 50) if x * x - 11 * x + 18 == 0]\nsols = [x for x in cands if math.sqrt(x + 7) == x - 5]\nassert cands == [2, 9] and sols == [9]\nprint('candidates', cands, '-> solution', sols)"
  },
  {
   "lvl": 2,
   "q": "Solve 2|x − 3| + 1 ≥ 7. Write the solution in interval notation.",
   "steps": [
    "① 절댓값 고립: 2|x − 3| ≥ 6 → |x − 3| ≥ 3",
    "② ≥ 이므로 \"or\": x − 3 ≤ −3 또는 x − 3 ≥ 3",
    "③ x ≤ 0 또는 x ≥ 6",
    "④ (−∞, 0] ∪ [6, ∞)",
    "⑤ 검산: x = 3 (안쪽) → 1 ≥ 7 거짓 ✓, x = 7 → 9 ≥ 7 참 ✓"
   ],
   "ans": "(−∞, 0] ∪ [6, ∞)",
   "py": "ok = lambda x: 2 * abs(x - 3) + 1 >= 7\nxs = [x / 2 for x in range(-20, 41)]\nassert all(ok(x) == (x <= 0 or x >= 6) for x in xs)\nprint('(-inf, 0] U [6, inf)')"
  },
  {
   "lvl": 2,
   "q": "Solve log₂(x) + log₂(x − 2) = 3.",
   "steps": [
    "① 진수 조건: x > 0, x − 2 > 0 → x > 2",
    "② 로그 합치기: log₂(x(x − 2)) = 3",
    "③ x(x − 2) = 2³ = 8 → x² − 2x − 8 = 0",
    "④ (x − 4)(x + 2) = 0 → x = 4 또는 −2",
    "⑤ x = −2는 x > 2 위반 → 버림"
   ],
   "ans": "x = 4",
   "py": "import math\ncands = [x for x in range(-10, 11) if x * x - 2 * x - 8 == 0]\nsols = [x for x in cands if x > 2 and math.isclose(math.log2(x) + math.log2(x - 2), 3)]\nassert cands == [-2, 4] and sols == [4]\nprint('solution', sols)"
  },
  {
   "lvl": 3,
   "q": "Solve (x − 1)/(x + 2) ≤ 0. Write the solution in interval notation.",
   "steps": [
    "① 경계점: 분자 0 → x = 1 (포함 가능), 분모 0 → x = −2 (항상 제외)",
    "② 부호표: (−∞, −2)에서 +, (−2, 1)에서 −, (1, ∞)에서 +",
    "③ ≤ 0 이므로 음수 구간 + 분자 0인 점",
    "④ (−2, 1]",
    "⑤ 주의: 양변에 (x + 2)를 곱하면 부호를 모르므로 안 됨"
   ],
   "ans": "(−2, 1]",
   "py": "from fractions import Fraction as F\nok = lambda x: x != -2 and F(x - 1) / (x + 2) <= 0\nxs = [F(k, 4) for k in range(-40, 41)]\nassert all(ok(x) == (-2 < x <= 1) for x in xs)\nprint('(-2, 1]')"
  },
  {
   "lvl": 2,
   "q": "Solve e^(2x) = 5. Give the exact answer and the answer rounded to the nearest hundredth.",
   "steps": [
    "① 양변에 ln: 2x = ln 5",
    "② exact: x = (ln 5)/2",
    "③ ln 5 ≈ 1.6094 → x ≈ 0.8047",
    "④ 마지막에 반올림: x ≈ 0.80"
   ],
   "ans": "x = (ln 5)/2 ≈ 0.80",
   "py": "import math\nx = math.log(5) / 2\nassert math.isclose(math.exp(2 * x), 5)\nassert round(x, 2) == 0.80\nprint('x =', round(x, 4))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) 모의고사 20문항에 확신도를 표시했다. high 10문항 중 6개, mid 6문항 중 4개, low 4문항 중 3개를 맞혔다. 확신도별 정답률을 구하고, 가장 먼저 복습할 영역을 판단하라.",
   "steps": [
    "① high: 6/10 = 60%",
    "② mid: 4/6 ≈ 66.7%",
    "③ low: 3/4 = 75%",
    "④ 확신이 높을수록 정답률이 낮음 → 보정이 거꾸로",
    "⑤ high로 표시하고 틀린 4문항(과신 영역)이 1순위"
   ],
   "ans": "high 60%, mid 약 66.7%, low 75% → high인데 틀린 문항(과신)부터 복습",
   "py": "from fractions import Fraction as F\nacc = {'high': F(6, 10), 'mid': F(4, 6), 'low': F(3, 4)}\nassert acc['high'] < acc['mid'] < acc['low']\nassert round(float(acc['mid']) * 100, 1) == 66.7\nprint({k: f'{float(v):.1%}' for k, v in acc.items()})"
  }
 ],
 "traps": [
  {
   "wrong": "$1,000을 연 3.5% 복리로 10년: 1.035¹⁰ ≈ 1.4 → 1000 × 1.4 = $1,400",
   "why": "중간 단계에서 반올림해 오차가 커졌다. 1.035¹⁰ = 1.41059…이므로 $10.60 차이가 난다",
   "fix": "계산기에 한 번에 입력: 1000(1.035)¹⁰ ≈ $1,410.60, 반올림은 마지막에만",
   "py": "v = 1000 * 1.035 ** 10\nassert round(v, 2) == 1410.60 and 1000 * 1.4 == 1400\nprint('exact path:', round(v, 2), ' early rounding:', 1000 * 1.4)"
  },
  {
   "wrong": "Solve x² = 2. Give an exact answer. → Desmos 교점을 읽어 x ≈ ±1.414",
   "why": "\"exact answer\"는 근사값이 아니라 √ 형태를 요구한다. Desmos 값은 검산용이다",
   "fix": "x = ±√2 (Desmos의 ±1.414는 √2 ≈ 1.41421로 검산에만 사용)"
  },
  {
   "wrong": "−3x + 2 > 11 → −3x > 9 → x > −3",
   "why": "양변을 음수 −3으로 나누면서 부등호 방향을 바꾸지 않았다. x = 0을 대입하면 2 > 11이 거짓인데 x > −3에 포함되어 모순",
   "fix": "x < −3, 구간 표기 (−∞, −3)",
   "py": "ok = lambda x: -3 * x + 2 > 11\nassert ok(-4) and not ok(0) and not ok(-3)\nprint('x < -3')"
  },
  {
   "wrong": "x ≥ 6을 interval notation으로: [6, ∞]",
   "why": "∞는 실수가 아니어서 포함될 수 없으므로 항상 소괄호를 쓴다",
   "fix": "[6, ∞)"
  },
  {
   "wrong": "검산 단계에서 (x + 3)² = x² + 9로 전개해 \"대입 결과가 맞다\"고 판단",
   "why": "(a + b)² = a² + 2ab + b²인데 가운데 항 2ab를 빠뜨렸다. 검산 자체가 틀리면 오답을 확신하게 된다",
   "fix": "(x + 3)² = x² + 6x + 9. x = 1 대입으로 확인: 16 = 1 + 6 + 9 ✓, 1 + 9 = 10 ✗",
   "py": "x = 1\nassert (x + 3) ** 2 == x * x + 6 * x + 9 != x * x + 9\nprint((x + 3) ** 2, x * x + 6 * x + 9, x * x + 9)"
  }
 ],
 "essay": {
  "q": "대수 과목 시험에서 실수를 줄이는 자기 점검 체계를 설계하라. 지시어 읽기, 유형 판별과 제외값, 대입·Desmos 검산과 그 한계, 확신도 보정과 간격 복습을 포함하라.",
  "intro": "시험의 실수는 대부분 몰라서가 아니라 안다고 생각해 확인을 건너뛰어 생기므로, 풀이 전·중·후와 시험 이후 복습까지 이어지는 점검 체계가 필요하다.",
  "body": [
   "풀이 전: direction words(Solve, Simplify, exact answer, interval notation, round to the nearest tenth)를 밑줄 긋고, 제외값(분모 ≠ 0, 근호 안 ≥ 0, 진수 > 0)을 먼저 적는다.",
   "풀이 중: 제곱·LCD 곱하기·로그 합치기처럼 동치가 아닌 변형 뒤에는 반드시 원래 식에 대입해 extraneous solution을 거른다. 음수로 나누면 부등호를 뒤집고, 반올림은 마지막에만 한다.",
   "풀이 후: Desmos로 좌변·우변 그래프의 교점을 보는 독립 검산을 하되, 화면 값은 근사이므로 exact answer는 기호 풀이로 쓴다.",
   "시험 이후: 확신도와 정답률을 비교하는 calibration으로 과신 영역을 찾고, 그 항목을 spaced repetition과 retrieval practice로 간격을 늘려 다시 푼다."
  ],
  "concl": "지시어-제외값-대입 검산-그래프 검산-확신도 보정의 순환을 습관으로 만들면 실력만큼 점수를 받을 수 있다.",
  "kw": [
   "direction words",
   "exact answer",
   "interval notation",
   "extraneous",
   "Desmos",
   "calibration",
   "spaced repetition",
   "검산"
  ]
 },
 "rel": [
  "pe-equation-strategy",
  "fn-course-map",
  "pe-radical-equations"
 ],
 "runs": [
  "sqrt(x+7) = x-5: x =   9 → 해\nsqrt(x+7) = x-5: x =   2 → 외근(버림)\nlog2 x + log2(x-2) = 3: x =   4 → 해\nlog2 x + log2(x-2) = 3: x =  -2 → 외근(버림)",
  "high: 6/10 = 60%\n mid: 4/6 = 67%\n low: 3/4 = 75%"
 ]
}
);
