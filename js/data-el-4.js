/* 대수 코넬 노트 데이터 (el4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-gaussian-elimination",
 "s": "el",
 "area": "연립·행렬",
 "title": "첨가행렬과 가우스(-조르당) 소거",
 "kw": [
  "augmented matrix",
  "row operations",
  "row echelon form",
  "reduced row echelon form",
  "pivot",
  "back-substitution",
  "free variable",
  "Gauss-Jordan"
 ],
 "cues": [
  [
   "세 가지 기본 행 연산(elementary row operations)은 무엇이고, 왜 해집합을 바꾸지 않나?",
   "두 행 교환, 한 행에 0이 아닌 상수 곱하기, 한 행에 다른 행의 상수배 더하기다. 각각 방정식의 순서 바꾸기, 양변에 0 아닌 수 곱하기, 선형결합 만들기에 해당하고, 모두 역연산(다시 교환, 역수 곱하기, 같은 배수 빼기)으로 되돌릴 수 있어 해집합이 보존된다."
  ],
  [
   "행 사다리꼴(row echelon form)과 기약 행 사다리꼴(reduced row echelon form, RREF)의 차이는?",
   "REF는 각 행의 첫 0 아닌 원소(pivot, 선행 원소)가 아래 행으로 갈수록 오른쪽에 있고 그 아래가 모두 0인 꼴이라 역대입(back-substitution)이 필요하다. RREF는 추가로 pivot이 모두 1이고 pivot 열의 다른 원소가 위아래 모두 0이라 해를 바로 읽는다. 가우스 소거는 REF까지, 가우스-조르당은 RREF까지 간다."
  ],
  [
   "소거 중 마지막 행이 [0 0 0 | 5]가 되면? [0 0 0 | 0]이면? [0 0 1 | 0]이면?",
   "[0 0 0 | 5]는 0 = 5라는 거짓이므로 해가 없다(inconsistent). [0 0 0 | 0]은 0 = 0이라 정보가 없는 행이고, pivot 없는 변수가 생기면 해가 무수히 많다. [0 0 1 | 0]은 z = 0이라는 정상적인 정보이지 \"해 없음\"이 아니다."
  ],
  [
   "3×3 첨가행렬을 소거할 때 첫 수와 진행 순서는? (판단)",
   "첫 열 맨 위에 0이 아닌 수, 가능하면 1을 놓는다(필요하면 행 교환이나 나누기). 그 pivot으로 아래 원소를 0으로 만들고, 다음 열·다음 행으로 내려가며 반복해 계단 모양을 만든다. 분수가 늦게 나오도록 1인 pivot을 고르는 것이 실수를 줄인다."
  ],
  [
   "RREF에서 pivot이 없는 열의 변수는 무엇이라 부르고, 해를 어떻게 쓰나?",
   "자유변수(free variable)라 하며 임의의 실수 t로 둔다. pivot 변수들을 t로 표현해 (4t − 1, 2 − 3t, t)처럼 매개변수 형태(parametric form)로 쓴다. 이렇게 하면 무수히 많은 해 전부를 한 식으로 나타낸다."
  ],
  [
   "연립방정식을 첨가행렬로 옮길 때 가장 흔한 실수 두 가지는?",
   "어떤 식에 빠진 변수의 자리에 0을 쓰지 않아 열이 밀리는 것, 그리고 변수 순서를 식마다 다르게 적는 것이다. 먼저 모든 식을 같은 변수 순서(x, y, z)와 \"상수는 우변\" 꼴로 정리한 뒤 옮긴다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 첨가행렬(augmented matrix): 연립일차방정식의 **계수와 상수만** 뽑아 적은 행렬. 세로선 오른쪽이 상수항.\n- 기본 행 연산(elementary row operations) 세 가지로 계단 모양을 만든다.\n  - ① 두 행 교환: Rᵢ ↔ Rⱼ\n  - ② 한 행에 0이 아닌 상수 곱하기: kRᵢ → Rᵢ (k ≠ 0)\n  - ③ 한 행에 다른 행의 상수배 더하기: Rᵢ + kRⱼ → Rᵢ\n- 가우스 소거(Gaussian elimination): 행 사다리꼴(REF)까지 만든 뒤 역대입(back-substitution).\n- 가우스-조르당 소거(Gauss-Jordan elimination): 기약 행 사다리꼴(RREF)까지 만들어 해를 바로 읽음.\n- ACC MATH 1314 학습 목표의 \"systems of linear equations using matrices\"가 이 주제다.\n\n## 2. 원리: 행 연산 = 방정식 조작\n| 행 연산 | 방정식에서의 의미 | 되돌리는 연산 | 해집합 |\n|---|---|---|---|\n| Rᵢ ↔ Rⱼ | 식의 순서 바꾸기 | 다시 교환 | 그대로 |\n| kRᵢ → Rᵢ (k ≠ 0) | 양변에 k 곱하기 | (1/k)Rᵢ | 그대로 |\n| Rᵢ + kRⱼ → Rᵢ | 선형결합(소거법) | Rᵢ − kRⱼ | 그대로 |\n| 0·Rᵢ (금지) | 식 하나를 지움 | 되돌릴 수 없음 | 해가 늘 수 있음 |\n\n- 행렬은 변수 이름을 적지 않는 **소거법의 장부**다. 원리는 \"연립일차방정식: 대입·소거·해의 종류\" 주제의 선형결합과 같다.\n- 계산 대상은 행 전체다. 세로선 오른쪽 상수 칸도 함께 바뀐다.\n\n## 3. 사다리꼴과 해 읽기\n~~~text\nREF (가우스)                 RREF (가우스-조르당)\n[ 1  1  1 |  2 ]             [ 1  0  0 | −1 ]\n[ 0  1 −1 | −1 ]             [ 0  1  0 |  1 ]\n[ 0  0  1 |  2 ]             [ 0  0  1 |  2 ]\n→ z = 2, 역대입 y = 1, x = −1   → 바로 (−1, 1, 2)\n~~~\n| 마지막 형태의 신호 | 의미 | 결론 |\n|---|---|---|\n| 모든 변수 열에 pivot | 각 변수가 결정됨 | 해 하나 |\n| 계수가 모두 0이고 상수 c ≠ 0인 행 | 0 = c 거짓 | 해 없음(inconsistent) |\n| pivot 없는 변수 열 + 모순 행 없음 | 자유변수 존재 | 무수히 많음(dependent) |\n\n- 표의 둘째 행을 행렬로 쓰면 [0 0 0 | 5] 같은 꼴이다. 판정은 항상 **계수 칸 전체가 0인가**를 먼저 본다.\n\n## 4. 풀이 절차 예\n~~~text\nx + y + z = 2,  2x + 3y + z = 3,  x − y − 2z = −6\n[ 1  1  1 |  2 ]\n[ 2  3  1 |  3 ]   R2 − 2R1 → R2\n[ 1 −1 −2 | −6 ]   R3 − R1  → R3\n→\n[ 1  1  1 |  2 ]\n[ 0  1 −1 | −1 ]\n[ 0 −2 −3 | −8 ]   R3 + 2R2 → R3\n→\n[ 1  1  1 |  2 ]\n[ 0  1 −1 | −1 ]\n[ 0  0 −5 |−10 ]   (−1/5)R3 → R3  → z = 2\n역대입: y − 2 = −1 → y = 1,  x + 1 + 2 = 2 → x = −1\n~~~\n- 무수한 해 예: RREF가 [1 0 −4 | −1], [0 1 3 | 2], [0 0 0 | 0]이면 z가 자유변수. z = t로 두면 x = 4t − 1, y = 2 − 3t → (4t − 1, 2 − 3t, t).\n\n## 5. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ndef rref(M):\n    M = [[F(v) for v in row] for row in M]\n    rows, cols, r = len(M), len(M[0]) - 1, 0\n    for c in range(cols):\n        p = next((i for i in range(r, rows) if M[i][c] != 0), None)\n        if p is None:\n            continue\n        M[r], M[p] = M[p], M[r]\n        M[r] = [v / M[r][c] for v in M[r]]\n        for i in range(rows):\n            if i != r and M[i][c] != 0:\n                M[i] = [a - M[i][c] * b for a, b in zip(M[i], M[r])]\n        r += 1\n    return M\nfor A in ([[1, 1, 1, 2], [2, 3, 1, 3], [1, -1, -2, -6]],\n          [[1, 1, -1, 1], [2, 3, 1, 4], [3, 4, 0, 5]],\n          [[1, 1, -1, 1], [2, 3, 1, 4], [3, 4, 0, 6]]):\n    print([[str(v) for v in row] for row in rref(A)])\nassert rref([[1, 1, 1, 2], [2, 3, 1, 3], [1, -1, -2, -6]])[2] == [0, 0, 1, 2]\nassert rref([[1, 1, -1, 1], [2, 3, 1, 4], [3, 4, 0, 6]])[2] == [0, 0, 0, 1]\n~~~\n- 출력 둘째 행렬의 마지막 행이 모두 0 → 무수한 해, 셋째 행렬의 마지막 행 [0, 0, 0, 1] → 해 없음.\n\n## 6. 흔한 실수와 함정\n- **빠진 변수에 0을 안 씀**: x + 5z = −1을 [1 5 | −1]로 적어 열이 밀림. 바르게는 [1 0 5 | −1].\n- **상수 칸을 빼고 연산**: 계수만 바꾸고 세로선 오른쪽을 그대로 둠. 행 연산은 행 전체.\n- **행에 상수 더하기**: \"R2 + 3 → R2\"는 행 연산이 아니다. 더할 수 있는 것은 **다른 행의 상수배**뿐.\n- **[0 0 1 | 0]을 해 없음으로 읽음**: z = 0이라는 정상 정보. 해 없음은 계수가 모두 0인데 상수가 0이 아닐 때.\n- **자유변수를 하나의 값으로 고정**: t = 0일 때의 한 해 (−1, 2, 0)만 쓰고 끝냄. 답은 매개변수 형태로 전부.\n- **한 단계에 두 연산을 겹치며 바뀐 행을 다시 씀**: 같은 단계에서는 바뀌기 전 pivot 행을 기준으로 계산하고, 단계마다 행렬을 새로 적는다.\n\n## 7. Desmos·계산기와의 관계\n- 미국 강의에서는 손 계산 단계와 함께 계산기의 rref 기능을 보여 주기도 하지만, ACC 강의계획서는 시험 중 휴대용 계산기를 허용하지 않고 Desmos를 권장한다. 그래서 손으로 행 연산을 적는 능력이 기본이다.\n\n> 메타인지 포인트: 행 연산을 기계적으로 하는 것과 \"이 연산이 방정식에서 무엇을 뜻하나\"를 말할 수 있는 것은 다르다. 마지막 행렬을 보고 3초 안에 해 하나·없음·무수히 많음을 판정할 수 있는지, 그리고 구한 해를 **원래** 연립방정식에 넣어 검산하는지 점검하라.",
 "sum": "첨가행렬은 연립방정식의 계수와 상수만 적은 장부이고, 행 교환·0 아닌 상수 곱·다른 행의 상수배 더하기라는 가역적인 기본 행 연산은 해집합을 보존한다. 가우스 소거는 REF까지 만든 뒤 역대입, 가우스-조르당은 RREF까지 가서 해를 바로 읽는다. 모순 행 [0 0 0 | c](c ≠ 0)는 해 없음, pivot 없는 열은 자유변수로 무수한 해를 뜻하며 매개변수 형태로 쓴다.",
 "terms": [
  {
   "en": "augmented matrix",
   "ko": "첨가행렬",
   "d": "계수행렬 옆에 상수 열을 붙인 행렬. 세로선으로 구분"
  },
  {
   "en": "coefficient matrix",
   "ko": "계수행렬",
   "d": "변수의 계수만 모은 행렬. 행렬식·역행렬 계산에 씀"
  },
  {
   "en": "elementary row operations",
   "ko": "기본 행 연산",
   "d": "행 교환, 0 아닌 상수배, 다른 행의 상수배 더하기"
  },
  {
   "en": "row echelon form (REF)",
   "ko": "행 사다리꼴",
   "d": "선행 원소 아래가 모두 0인 계단 모양. 발음 ECH-uh-lon"
  },
  {
   "en": "reduced row echelon form (RREF)",
   "ko": "기약 행 사다리꼴",
   "d": "pivot이 1이고 pivot 열의 나머지가 모두 0"
  },
  {
   "en": "pivot (leading entry)",
   "ko": "선행 원소, 피벗",
   "d": "각 행의 첫 0 아닌 원소. leading 1이라고도 함"
  },
  {
   "en": "Gaussian elimination",
   "ko": "가우스 소거법",
   "d": "REF까지 만든 뒤 back-substitution으로 해를 구함"
  },
  {
   "en": "Gauss-Jordan elimination",
   "ko": "가우스-조르당 소거법",
   "d": "RREF까지 소거해 해를 바로 읽음"
  },
  {
   "en": "back-substitution",
   "ko": "역대입",
   "d": "아래 행에서 구한 값을 위 행에 넣어 나머지 변수를 구함"
  },
  {
   "en": "free variable",
   "ko": "자유변수",
   "d": "pivot이 없는 열의 변수. 매개변수 t로 둠"
  },
  {
   "en": "parametric form",
   "ko": "매개변수 형태",
   "d": "무수한 해를 (4t − 1, 2 − 3t, t)처럼 나타낸 것"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Write the augmented matrix for the system: 2x − y + 3z = 4, x + 5z = −1, −3y + z = 0.",
   "steps": [
    "① 변수 순서 (x, y, z), 빠진 변수는 0",
    "② 1행: [2 −1 3 | 4]",
    "③ 2행: x + 0y + 5z → [1 0 5 | −1]",
    "④ 3행: 0x − 3y + z → [0 −3 1 | 0]"
   ],
   "ans": "[[2, −1, 3 | 4], [1, 0, 5 | −1], [0, −3, 1 | 0]]",
   "py": "eqs = [{'x': 2, 'y': -1, 'z': 3, 'c': 4},\n       {'x': 1, 'z': 5, 'c': -1},\n       {'y': -3, 'z': 1, 'c': 0}]\nM = [[e.get(v, 0) for v in ('x', 'y', 'z', 'c')] for e in eqs]\nassert M == [[2, -1, 3, 4], [1, 0, 5, -1], [0, -3, 1, 0]]\nprint(M)"
  },
  {
   "lvl": 2,
   "q": "Use Gaussian elimination to solve: x + 2y = 5, 3x − y = 1.",
   "steps": [
    "① [1 2 | 5], [3 −1 | 1]",
    "② R2 − 3R1 → R2: [0 −7 | −14]",
    "③ (−1/7)R2 → R2: [0 1 | 2] → y = 2",
    "④ 역대입: x + 4 = 5 → x = 1",
    "⑤ 검산: 3(1) − 2 = 1 ✓"
   ],
   "ans": "(1, 2)",
   "py": "x, y = 1, 2\nassert x + 2 * y == 5 and 3 * x - y == 1\nrow2 = [3 - 3 * 1, -1 - 3 * 2, 1 - 3 * 5]\nassert row2 == [0, -7, -14]\nprint((x, y))"
  },
  {
   "lvl": 2,
   "q": "Solve using row operations: x + y + z = 2, 2x + 3y + z = 3, x − y − 2z = −6.",
   "steps": [
    "① R2 − 2R1: [0 1 −1 | −1], R3 − R1: [0 −2 −3 | −8]",
    "② R3 + 2R2: [0 0 −5 | −10]",
    "③ z = 2",
    "④ y − z = −1 → y = 1",
    "⑤ x + y + z = 2 → x = −1",
    "⑥ 원래 세 식에 검산 ✓"
   ],
   "ans": "(−1, 1, 2)",
   "py": "x, y, z = -1, 1, 2\nassert x + y + z == 2\nassert 2 * x + 3 * y + z == 3\nassert x - y - 2 * z == -6\nprint((x, y, z))"
  },
  {
   "lvl": 3,
   "q": "Solve the system and write the solution in parametric form: x + y − z = 1, 2x + 3y + z = 4, 3x + 4y = 5.",
   "steps": [
    "① R2 − 2R1: [0 1 3 | 2], R3 − 3R1: [0 1 3 | 2]",
    "② R3 − R2: [0 0 0 | 0] → 정보 없는 행",
    "③ R1 − R2: [1 0 −4 | −1]",
    "④ z는 자유변수: z = t",
    "⑤ x = 4t − 1, y = 2 − 3t",
    "⑥ 해: (4t − 1, 2 − 3t, t), t는 실수"
   ],
   "ans": "무수히 많은 해: (4t − 1, 2 − 3t, t)",
   "py": "for t in range(-5, 6):\n    x, y, z = 4 * t - 1, 2 - 3 * t, t\n    assert x + y - z == 1\n    assert 2 * x + 3 * y + z == 4\n    assert 3 * x + 4 * y == 5\nprint('parametric solution verified for t = -5..5')"
  },
  {
   "lvl": 3,
   "q": "Show that the system has no solution: x + y − z = 1, 2x + 3y + z = 4, 3x + 4y = 6.",
   "steps": [
    "① R2 − 2R1: [0 1 3 | 2]",
    "② R3 − 3R1: [0 1 3 | 3]",
    "③ R3 − R2: [0 0 0 | 1]",
    "④ 0 = 1 거짓 → inconsistent, 해 ∅"
   ],
   "ans": "해 없음 (∅, inconsistent)",
   "py": "R1, R2, R3 = [1, 1, -1, 1], [2, 3, 1, 4], [3, 4, 0, 6]\nR2 = [a - 2 * b for a, b in zip(R2, R1)]\nR3 = [a - 3 * b for a, b in zip(R3, R1)]\nR3 = [a - b for a, b in zip(R3, R2)]\nassert R3 == [0, 0, 0, 1]\nprint('last row', R3, '-> 0 = 1, no solution')"
  }
 ],
 "traps": [
  {
   "wrong": "x + 5z = −1을 첨가행렬의 한 행으로 [1 5 | −1]이라 적음 (3원 연립방정식)",
   "why": "y가 빠진 식인데 y 자리에 0을 쓰지 않아 5가 y 열로 밀렸다. 열은 변수에 고정되어 있음",
   "fix": "[1 0 5 | −1]. 모든 식을 같은 변수 순서로 정리하고 빠진 변수에 0을 적는다"
  },
  {
   "wrong": "[1 2 | 5], [3 −1 | 1]에서 R2 − 3R1 → [0 −7 | 1]",
   "why": "계수 칸만 연산하고 상수 칸(1 − 15)을 빠뜨렸다. 행 연산은 세로선 오른쪽을 포함한 행 전체에 적용",
   "fix": "[0 −7 | −14] → y = 2, x = 1",
   "py": "assert [3 - 3 * 1, -1 - 3 * 2, 1 - 3 * 5] == [0, -7, -14]\nprint('[0, -7, -14]')"
  },
  {
   "wrong": "마지막 행이 [0 0 1 | 0]이므로 0 = 0 비슷한 꼴이라 해가 없거나 무수히 많다",
   "why": "계수 칸에 1이 있으므로 z = 0이라는 정상적인 식이다. 오른쪽이 0이라는 것만 보고 판단함",
   "fix": "z = 0을 역대입에 그대로 사용. 해 없음은 [0 0 0 | c](c ≠ 0), 무수한 해는 pivot 없는 변수가 있을 때"
  },
  {
   "wrong": "RREF [1 0 −4 | −1], [0 1 3 | 2], [0 0 0 | 0] → 답: (−1, 2, 0)",
   "why": "z = 0으로 둔 하나의 해만 적었다. z는 자유변수라 모든 실수가 가능하고 해는 무수히 많다",
   "fix": "z = t로 두어 (4t − 1, 2 − 3t, t). (−1, 2, 0)은 t = 0인 경우일 뿐",
   "py": "sol = lambda t: (4 * t - 1, 2 - 3 * t, t)\nassert sol(0) == (-1, 2, 0) and sol(1) == (3, -1, 1)\nx, y, z = sol(1)\nassert x + y - z == 1 and 2 * x + 3 * y + z == 4\nprint(sol(0), sol(1))"
  }
 ],
 "essay": {
  "q": "첨가행렬과 기본 행 연산으로 연립일차방정식을 푸는 원리를 설명하고, 최종 행렬에서 해 하나·해 없음·무수히 많음을 판정하는 방법을 예와 함께 서술하라.",
  "intro": "가우스 소거는 소거법을 변수 이름 없이 행렬로 기록하는 방법으로, 가역적인 행 연산만 써서 해집합을 보존한 채 계단 모양을 만든다.",
  "body": [
   "기본 행 연산은 행 교환, 0 아닌 상수 곱, 다른 행의 상수배 더하기이며 각각 방정식의 순서 변경, 양변 곱셈, 선형결합에 해당하고 모두 되돌릴 수 있다.",
   "Gaussian elimination은 row echelon form까지 만든 뒤 back-substitution을, Gauss-Jordan은 reduced row echelon form까지 가서 해를 바로 읽는다.",
   "최종 행렬에서 모든 변수 열에 pivot이 있으면 해 하나, [0 0 0 | c](c ≠ 0)가 있으면 inconsistent, pivot 없는 열이 있고 모순이 없으면 free variable이 생겨 무수한 해가 된다.",
   "예를 들어 RREF가 [1 0 −4 | −1], [0 1 3 | 2], [0 0 0 | 0]이면 z = t로 두어 (4t − 1, 2 − 3t, t)로 쓴다."
  ],
  "concl": "행 연산의 의미를 방정식으로 번역할 수 있고 최종 형태로 해의 종류를 판정하며 원래 식으로 검산한다면, 행렬 풀이를 이해했다고 할 수 있다.",
  "kw": [
   "augmented matrix",
   "row operations",
   "row echelon",
   "pivot",
   "back-substitution",
   "free variable",
   "inconsistent"
  ]
 },
 "rel": [
  "el-linear-systems",
  "el-inverse-determinant",
  "el-matrix-operations"
 ],
 "runs": [
  "[['1', '0', '0', '-1'], ['0', '1', '0', '1'], ['0', '0', '1', '2']]\n[['1', '0', '-4', '-1'], ['0', '1', '3', '2'], ['0', '0', '0', '0']]\n[['1', '0', '-4', '-1'], ['0', '1', '3', '2'], ['0', '0', '0', '1']]"
 ]
},
{
 "id": "el-matrix-operations",
 "s": "el",
 "area": "연립·행렬",
 "title": "행렬 연산과 행렬 곱셈",
 "kw": [
  "matrix",
  "dimension",
  "entry",
  "scalar multiplication",
  "matrix multiplication",
  "commutative",
  "identity matrix",
  "zero matrix"
 ],
 "cues": [
  [
   "행렬 곱 AB가 정의되는 조건과 결과의 차원은?",
   "A가 m×n, B가 n×p처럼 A의 열 수와 B의 행 수(안쪽 숫자)가 같아야 정의되고, 결과는 바깥 숫자인 m×p 행렬이다. 예를 들어 2×3과 3×4의 곱은 2×4이고, 반대 순서 3×4와 2×3의 곱은 4 ≠ 2라 정의되지 않는다."
  ],
  [
   "왜 안쪽 차원이 같아야 하나? 곱의 한 원소가 무엇인지로 설명하라.",
   "AB의 (i, j) 원소는 A의 i행과 B의 j열을 짝지어 곱해 더한 값(내적)이다. 짝을 지으려면 A의 한 행 길이(열 수 n)와 B의 한 열 길이(행 수 n)가 같아야 하므로 안쪽 차원이 일치해야 한다."
  ],
  [
   "행렬 곱셈은 왜 교환법칙(commutative property)이 성립하지 않나? 실수와 다른 점 세 가지는?",
   "AB는 A의 행과 B의 열을, BA는 B의 행과 A의 열을 짝지으므로 계산 자체가 다르고, 차원이 달라 한쪽만 정의되기도 한다. 그래서 일반적으로 AB ≠ BA이고, AB = 0이어도 A나 B가 영행렬이 아닐 수 있으며, AB = AC여도 B = C라고 약분할 수 없다."
  ],
  [
   "행렬의 덧셈과 곱셈 중 \"같은 자리끼리\" 계산하는 것은? 각 연산의 정의 조건은?",
   "덧셈·뺄셈은 같은 자리 원소끼리 더하므로 두 행렬의 차원이 완전히 같아야 한다. 곱셈은 같은 자리끼리 곱하는 것이 아니라 행과 열의 내적이며 안쪽 차원만 같으면 된다. 스칼라배는 모든 원소에 같은 수를 곱한다."
  ],
  [
   "항등행렬(identity matrix) I의 역할과 AI = IA = A가 성립하는 조건은?",
   "I는 주대각선이 1, 나머지가 0인 정사각행렬로 행렬 곱에서 숫자 1 역할을 한다. A가 n×n이면 n×n 항등행렬과 양쪽에서 곱해 A가 그대로 나온다. A가 m×n이면 AIₙ = A, IₘA = A처럼 양쪽 I의 크기가 다르다."
  ],
  [
   "(가상의 예) 두 검사실의 주간 검사 건수 행렬(2×3)과 검사 종류별 소요 시간(3×1)이 있을 때, 어느 순서로 곱하고 결과는 무엇을 뜻하나?",
   "건수 행렬(검사실 × 검사 종류) 뒤에 시간 열벡터(검사 종류 × 1)를 곱한다. 안쪽 \"검사 종류\" 차원이 맞아 결과는 2×1이고, 각 원소가 검사실별 총 소요 시간이다. 차원의 이름을 붙여 보면 곱하는 순서를 판단할 수 있다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 행렬(matrix): 수를 직사각형으로 배열한 것. 차원(dimension, order)은 **행 × 열**(m × n). \"rows by columns\"로 읽는다.\n- 원소(entry) aᵢⱼ: i행 j열. 첫 첨자가 행이다.\n- 덧셈·뺄셈: **같은 차원**끼리, 같은 자리 원소끼리.\n- 스칼라배(scalar multiplication): 모든 원소에 같은 수를 곱함.\n- 행렬 곱(matrix multiplication): (m×n)(n×p) → m×p. (i, j) 원소 = A의 i행 · B의 j열(곱해서 합).\n- 곱셈은 **비가환**(not commutative): 일반적으로 AB ≠ BA.\n\n## 2. 행렬 곱의 원리\n~~~text\nA (2×3)            B (3×2)            AB (2×2)\n[ 1  0  2 ]        [ 3  1 ]           [ 1·3+0·2+2·1   1·1+0·1+2·0 ]   [ 5  1 ]\n[−1  3  1 ]        [ 2  1 ]     →     [−1·3+3·2+1·1  −1·1+3·1+1·0 ] = [ 4  2 ]\n                   [ 1  0 ]\n차원 확인: (2×3)(3×2) → 안쪽 3 = 3 OK, 결과 바깥 2×2\n~~~\n- 한 원소는 \"행 하나와 열 하나의 내적(dot product)\"이다. 행의 길이와 열의 길이가 같아야 짝이 맞는다 → 안쪽 차원 일치 조건.\n- 연립일차방정식은 AX = B로 쓸 수 있다. A는 계수행렬, X는 변수 열벡터, B는 상수 열벡터. 각 행의 내적이 곧 방정식 하나다. 이것이 \"역행렬·행렬식·크래머 공식\" 주제에서 X = A⁻¹B로 푸는 토대다.\n\n## 3. 성립하는 성질과 깨지는 성질\n| 성질 | 실수 | 행렬 | 비고 |\n|---|---|---|---|\n| 덧셈 교환 A + B = B + A | 성립 | 성립 | 같은 차원일 때 |\n| 곱셈 교환 AB = BA | 성립 | 일반적으로 깨짐 | 순서가 의미를 가짐 |\n| 결합 (AB)C = A(BC) | 성립 | 성립 | 차원이 맞을 때 |\n| 분배 A(B + C) = AB + AC | 성립 | 성립 | 왼쪽·오른쪽 구분 |\n| ab = 0이면 a = 0 또는 b = 0 | 성립 | 깨짐 | 영인자 존재 |\n| ab = ac, a ≠ 0이면 b = c | 성립 | 깨짐 | 약분 불가 |\n| (a + b)² = a² + 2ab + b² | 성립 | 깨짐 | (A + B)² = A² + AB + BA + B² |\n\n- 항등행렬 Iₙ: 주대각선 1, 나머지 0. AI = IA = A(정사각일 때).\n- 영행렬(zero matrix) O: 모든 원소 0. A + O = A.\n- 행렬의 거듭제곱 A² = A·A는 **정사각행렬**에만 정의되고, 원소별 제곱이 아니다.\n\n## 4. 연립방정식을 AX = B로 쓰기\n~~~text\n2x + 3y = 7          [ 2  3 ] [ x ]   [  7 ]\n x − 4y = −2   ⇔    [ 1 −4 ] [ y ] = [ −2 ]\n                      A (2×2)  X (2×1) B (2×1)\nA의 1행 · X = 2x + 3y  → 첫째 방정식\nA의 2행 · X = x − 4y   → 둘째 방정식\n~~~\n- 행렬 곱의 정의 덕분에 방정식 여러 개가 식 하나 AX = B로 압축된다. 실수 방정식 ax = b를 x = b/a로 풀듯, 행렬에서는 \"나누기\" 대신 역행렬을 왼쪽에 곱한다. 상세는 \"역행렬·행렬식·크래머 공식\" 주제.\n\n### 영어 강의에서 듣는 표현\n| 표현 | 뜻 |\n|---|---|\n| a 2 by 3 matrix | 2×3 행렬(행 2, 열 3) |\n| the entry in row 2, column 1 | a₂₁ |\n| the product is undefined | 곱이 정의되지 않음(차원 불일치) |\n| inner dimensions must match | 안쪽 차원이 같아야 함 |\n| matrix multiplication is not commutative | 행렬 곱은 교환되지 않음 |\n\n## 5. 차원으로 순서 판단하기\n~~~text\n건수 N (검사실 2 × 검사종류 3)  ·  시간 T (검사종류 3 × 1)  →  2 × 1 (검사실별 총 시간)\nT · N  →  (3×1)(2×3): 안쪽 1 ≠ 2 → 정의 안 됨\n요령: 차원에 이름을 붙이고 \"안쪽 이름이 같은가\"를 본다\n~~~\n\n## 6. 파이썬으로 검산\n~~~python\ndef matmul(A, B):\n    assert len(A[0]) == len(B), '안쪽 차원 불일치'\n    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A]\nA = [[2, -1], [3, 4]]\nB = [[1, 5], [-2, 0]]\nprint('AB =', matmul(A, B))\nprint('BA =', matmul(B, A))\nassert matmul(A, B) != matmul(B, A)\n# 영인자: 둘 다 영행렬이 아닌데 곱이 영행렬\nP, Q = [[1, 1], [1, 1]], [[1, -1], [-1, 1]]\nprint('PQ =', matmul(P, Q))\nassert matmul(P, Q) == [[0, 0], [0, 0]]\n~~~\n~~~python\ndef matmul(A, B):\n    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A]\n# (가상의 예) 주간 검사 건수: 행 = 검사실 A, B / 열 = 복부, 산과, 혈관\nN = [[20, 15, 10], [12, 25, 8]]\nT = [[45], [30], [60]]   # 검사 1건당 분 (예시 값)\ntotal = matmul(N, T)\nprint('검사실별 총 분:', total)\nassert total == [[1950], [1770]]\n~~~\n\n## 7. 흔한 실수와 함정\n- **원소별 곱셈**: AB를 같은 자리끼리 곱함. 행렬 곱은 행·열 내적.\n- **A²를 원소별 제곱으로 계산**: [[1, 2], [3, 4]]² = [[7, 10], [15, 22]]이지 [[1, 4], [9, 16]]이 아니다.\n- **교환을 가정**: AB와 BA를 같은 것으로 취급하거나 (A + B)²를 A² + 2AB + B²로 전개.\n- **약분**: AB = AC에서 B = C라고 결론. A가 역행렬을 가질 때만 양쪽에 A⁻¹을 곱해 결론낼 수 있다.\n- **차원 무시**: 2×3 + 3×2 덧셈을 시도하거나, (3×1)(2×3)처럼 정의되지 않는 곱을 계산.\n- **행과 열을 바꿔 짝지음**: A의 행과 B의 행을 곱함. 왼쪽은 행, 오른쪽은 열.\n\n> 메타인지 포인트: 곱셈 전에 차원을 적고 \"결과가 몇 × 몇인지\"를 먼저 예측하는 습관이 있는지 점검하라. 그리고 실수에서 당연했던 법칙(교환, 약분, 영인자 없음) 중 행렬에서 깨지는 것을 반례와 함께 말할 수 있으면, 공식 암기를 넘어 구조를 이해한 것이다.",
 "sum": "행렬의 차원은 행 × 열이고, 덧셈은 같은 차원끼리 원소별로, 곱 AB는 A의 열 수와 B의 행 수가 같을 때 행·열의 내적으로 계산해 m×p 행렬을 만든다. 행렬 곱은 결합·분배법칙은 성립하지만 교환법칙·약분·영인자 없음은 깨지므로 AB ≠ BA, (A + B)² ≠ A² + 2AB + B²다. 항등행렬은 곱의 1 역할을 하며, 연립방정식은 AX = B로 표현된다.",
 "terms": [
  {
   "en": "matrix (plural matrices)",
   "ko": "행렬",
   "d": "수를 직사각형으로 배열한 것. 복수형 발음 MAY-tri-seez"
  },
  {
   "en": "dimension (order)",
   "ko": "차원(크기)",
   "d": "행 수 × 열 수. \"a 2 by 3 matrix\"처럼 읽음"
  },
  {
   "en": "entry (element)",
   "ko": "원소",
   "d": "aᵢⱼ는 i행 j열의 원소"
  },
  {
   "en": "row / column",
   "ko": "행 / 열",
   "d": "행은 가로줄, 열은 세로줄. 차원은 행을 먼저 씀"
  },
  {
   "en": "scalar multiplication",
   "ko": "스칼라배",
   "d": "모든 원소에 같은 수(scalar)를 곱함"
  },
  {
   "en": "matrix multiplication",
   "ko": "행렬 곱셈",
   "d": "행과 열의 내적으로 원소를 구하는 곱. 안쪽 차원이 같아야 함"
  },
  {
   "en": "commutative",
   "ko": "교환 가능한",
   "d": "AB = BA인 성질. 행렬 곱에서는 일반적으로 성립하지 않음"
  },
  {
   "en": "identity matrix",
   "ko": "항등행렬",
   "d": "주대각선 1, 나머지 0. 곱셈의 1 역할. 기호 I 또는 Iₙ"
  },
  {
   "en": "zero matrix",
   "ko": "영행렬",
   "d": "모든 원소가 0인 행렬. 덧셈의 0 역할"
  },
  {
   "en": "square matrix",
   "ko": "정사각행렬",
   "d": "행 수와 열 수가 같은 행렬. 거듭제곱·행렬식·역행렬은 정사각에만"
  },
  {
   "en": "main diagonal",
   "ko": "주대각선",
   "d": "a₁₁, a₂₂, …처럼 왼쪽 위에서 오른쪽 아래로 이어지는 원소"
  },
  {
   "en": "undefined",
   "ko": "정의되지 않음",
   "d": "차원이 맞지 않는 연산의 답. 시험 답으로 \"undefined\"를 써야 할 때가 있음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Let A = [[2, −1], [3, 4]] and B = [[1, 5], [−2, 0]]. Find A + B and 3A − 2B.",
   "steps": [
    "① A + B: 같은 자리끼리 → [[3, 4], [1, 4]]",
    "② 3A = [[6, −3], [9, 12]], 2B = [[2, 10], [−4, 0]]",
    "③ 3A − 2B = [[4, −13], [13, 12]]"
   ],
   "ans": "A + B = [[3, 4], [1, 4]], 3A − 2B = [[4, −13], [13, 12]]",
   "py": "A = [[2, -1], [3, 4]]\nB = [[1, 5], [-2, 0]]\nS = [[a + b for a, b in zip(r, s)] for r, s in zip(A, B)]\nD = [[3 * a - 2 * b for a, b in zip(r, s)] for r, s in zip(A, B)]\nassert S == [[3, 4], [1, 4]] and D == [[4, -13], [13, 12]]\nprint(S, D)"
  },
  {
   "lvl": 1,
   "q": "A is 2 × 3 and B is 3 × 4. Find the dimensions of AB, or state that it is undefined. Then do the same for BA.",
   "steps": [
    "① AB: (2×3)(3×4) → 안쪽 3 = 3",
    "② AB는 2 × 4",
    "③ BA: (3×4)(2×3) → 안쪽 4 ≠ 2",
    "④ BA는 undefined"
   ],
   "ans": "AB는 2 × 4, BA는 정의되지 않음(undefined)",
   "py": "def dims(a, b):\n    return (a[0], b[1]) if a[1] == b[0] else None\nassert dims((2, 3), (3, 4)) == (2, 4)\nassert dims((3, 4), (2, 3)) is None\nprint(dims((2, 3), (3, 4)), dims((3, 4), (2, 3)))"
  },
  {
   "lvl": 2,
   "q": "With A = [[2, −1], [3, 4]] and B = [[1, 5], [−2, 0]], find AB and BA. Is AB = BA?",
   "steps": [
    "① AB (1,1): 2·1 + (−1)(−2) = 4, (1,2): 2·5 + (−1)·0 = 10",
    "② AB (2,1): 3·1 + 4·(−2) = −5, (2,2): 3·5 + 4·0 = 15",
    "③ BA (1,1): 1·2 + 5·3 = 17, (1,2): 1·(−1) + 5·4 = 19",
    "④ BA (2,1): −2·2 + 0·3 = −4, (2,2): −2·(−1) + 0·4 = 2",
    "⑤ AB ≠ BA"
   ],
   "ans": "AB = [[4, 10], [−5, 15]], BA = [[17, 19], [−4, 2]], 같지 않음",
   "py": "def mm(A, B):\n    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\nA = [[2, -1], [3, 4]]\nB = [[1, 5], [-2, 0]]\nassert mm(A, B) == [[4, 10], [-5, 15]]\nassert mm(B, A) == [[17, 19], [-4, 2]]\nprint(mm(A, B), mm(B, A))"
  },
  {
   "lvl": 2,
   "q": "Find x and y so that [[x + y, 3], [2, x − y]] = [[7, 3], [2, 1]].",
   "steps": [
    "① 행렬이 같다 = 같은 자리 원소가 모두 같다",
    "② x + y = 7, x − y = 1",
    "③ 더하기: 2x = 8 → x = 4",
    "④ y = 3"
   ],
   "ans": "x = 4, y = 3",
   "py": "x, y = 4, 3\nassert [[x + y, 3], [2, x - y]] == [[7, 3], [2, 1]]\nprint(x, y)"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) Weekly exam counts: Lab A did 20 abdominal, 15 obstetric, 10 vascular exams; Lab B did 12, 25, 8. Minutes per exam are 45, 30, 60. Use matrix multiplication to find each lab’s total scanning minutes. Which lab scanned longer, and by how many hours?",
   "steps": [
    "① N(2×3) = [[20, 15, 10], [12, 25, 8]], T(3×1) = [[45], [30], [60]]",
    "② 차원: (2×3)(3×1) → 2×1",
    "③ Lab A: 20·45 + 15·30 + 10·60 = 900 + 450 + 600 = 1950",
    "④ Lab B: 12·45 + 25·30 + 8·60 = 540 + 750 + 480 = 1770",
    "⑤ 차이 180분 = 3시간"
   ],
   "ans": "Lab A 1950분, Lab B 1770분 → Lab A가 3시간 더 많음",
   "py": "def mm(A, B):\n    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\nN = [[20, 15, 10], [12, 25, 8]]\nT = [[45], [30], [60]]\nR = mm(N, T)\nassert R == [[1950], [1770]]\nassert (R[0][0] - R[1][0]) / 60 == 3\nprint(R)"
  }
 ],
 "traps": [
  {
   "wrong": "[[1, 2], [3, 4]]·[[5, 6], [7, 8]] = [[5, 12], [21, 32]]",
   "why": "같은 자리 원소끼리 곱했다. 행렬 곱은 왼쪽 행과 오른쪽 열의 내적",
   "fix": "[[1·5 + 2·7, 1·6 + 2·8], [3·5 + 4·7, 3·6 + 4·8]] = [[19, 22], [43, 50]]",
   "py": "A, B = [[1, 2], [3, 4]], [[5, 6], [7, 8]]\nP = [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\nassert P == [[19, 22], [43, 50]]\nprint(P)"
  },
  {
   "wrong": "A = [[1, 2], [3, 4]]이면 A² = [[1, 4], [9, 16]]",
   "why": "A²는 A·A(행렬 곱)이지 원소별 제곱이 아니다",
   "fix": "A² = [[1·1 + 2·3, 1·2 + 2·4], [3·1 + 4·3, 3·2 + 4·4]] = [[7, 10], [15, 22]]",
   "py": "A = [[1, 2], [3, 4]]\nA2 = [[sum(a * b for a, b in zip(r, c)) for c in zip(*A)] for r in A]\nassert A2 == [[7, 10], [15, 22]]\nprint(A2)"
  },
  {
   "wrong": "(A + B)² = A² + 2AB + B²로 전개해 계산",
   "why": "(A + B)(A + B) = A² + AB + BA + B²이고, AB ≠ BA이므로 AB + BA를 2AB로 합칠 수 없다",
   "fix": "A² + AB + BA + B²로 전개하거나 A + B를 먼저 더한 뒤 제곱. 예: A = [[2, −1], [3, 4]], B = [[1, 5], [−2, 0]]이면 두 결과가 다름",
   "py": "def mm(A, B):\n    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\ndef add(*Ms):\n    return [[sum(v) for v in zip(*rows)] for rows in zip(*Ms)]\nA, B = [[2, -1], [3, 4]], [[1, 5], [-2, 0]]\nS = add(A, B)\nright = mm(S, S)\nwrong = add(mm(A, A), mm(A, B), mm(A, B), mm(B, B))\nassert right == add(mm(A, A), mm(A, B), mm(B, A), mm(B, B)) and right != wrong\nprint(right, wrong)"
  },
  {
   "wrong": "AB = AC이므로 양변의 A를 약분하면 B = C",
   "why": "행렬에는 약분 규칙이 없다. A가 역행렬을 가질 때만 A⁻¹을 왼쪽에 곱해 B = C를 얻는다",
   "fix": "반례: A = [[1, 1], [1, 1]], B = I, C = [[0, 1], [1, 0]]이면 AB = AC = A인데 B ≠ C",
   "py": "def mm(A, B):\n    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\nA, B, C = [[1, 1], [1, 1]], [[1, 0], [0, 1]], [[0, 1], [1, 0]]\nassert mm(A, B) == mm(A, C) and B != C\nprint('AB == AC but B != C')"
  }
 ],
 "essay": {
  "q": "행렬 곱셈의 정의와 차원 조건을 원소 계산 원리로 설명하고, 실수의 곱셈과 달리 행렬 곱에서 성립하지 않는 성질을 반례와 함께 제시하라. 실제 데이터에 적용하는 예도 하나 들어라.",
  "intro": "행렬 곱은 왼쪽 행렬의 행과 오른쪽 행렬의 열을 짝지어 내적하는 연산이므로, 차원 조건과 비가환성이 정의에서 바로 나온다.",
  "body": [
   "A가 m×n, B가 n×p일 때 AB의 (i, j) entry는 A의 i행과 B의 j열의 내적이며, 짝을 짓기 위해 안쪽 차원 n이 같아야 하고 결과 dimension은 m×p다.",
   "AB와 BA는 짝짓는 대상이 달라 일반적으로 다르며(not commutative), 예로 [[2, −1], [3, 4]]와 [[1, 5], [−2, 0]]의 곱은 순서에 따라 [[4, 10], [−5, 15]]와 [[17, 19], [−4, 2]]가 된다.",
   "영인자가 있어 AB = 0이어도 A, B가 zero matrix가 아닐 수 있고, AB = AC여도 B = C라 할 수 없으며, (A + B)²는 A² + AB + BA + B²로 전개해야 한다.",
   "결합·분배법칙은 성립하고 identity matrix가 1 역할을 한다. 예시 값으로 검사실별 건수(2×3)와 건당 시간(3×1)을 곱하면 검사실별 총 시간(2×1)이 나온다."
  ],
  "concl": "행렬 연산은 차원을 먼저 적어 결과 크기를 예측하고, 실수에서의 직관 중 무엇이 깨지는지 의식하며 계산해야 한다.",
  "kw": [
   "dimension",
   "matrix multiplication",
   "entry",
   "commutative",
   "identity matrix",
   "zero matrix",
   "scalar"
  ]
 },
 "rel": [
  "el-inverse-determinant",
  "el-gaussian-elimination",
  "el-system-applications"
 ],
 "runs": [
  "AB = [[4, 10], [-5, 15]]\nBA = [[17, 19], [-4, 2]]\nPQ = [[0, 0], [0, 0]]",
  "검사실별 총 분: [[1950], [1770]]"
 ]
},
{
 "id": "el-inverse-determinant",
 "s": "el",
 "area": "연립·행렬",
 "title": "역행렬·행렬식·크래머 공식",
 "kw": [
  "determinant",
  "inverse matrix",
  "invertible",
  "singular",
  "cofactor",
  "Cramer's rule",
  "AX = B"
 ],
 "cues": [
  [
   "2×2 행렬 [[a, b], [c, d]]의 행렬식(determinant)과 역행렬 공식은? 역행렬이 없는 조건은?",
   "행렬식은 ad − bc다. 역행렬은 (1/(ad − bc))·[[d, −b], [−c, a]]로, 주대각선 a와 d를 바꾸고 b와 c의 부호만 바꾼 뒤 행렬식으로 나눈다. ad − bc = 0이면 나눌 수 없어 역행렬이 없다(singular)."
  ],
  [
   "행렬식이 0이면 왜 연립방정식 AX = B의 해가 \"하나\"로 정해지지 않나?",
   "2×2에서 ad − bc = 0은 a/c = b/d, 즉 두 직선의 기울기가 같다는 뜻이라 평행(해 없음)하거나 일치(무수히 많음)한다. 행렬식은 행들이 독립인지 재는 값이므로 0이면 정보가 부족해 유일한 해가 없고, 크래머 공식에서도 0으로 나누게 된다."
  ],
  [
   "AX = B를 역행렬로 풀 때 X = A⁻¹B이지 BA⁻¹이 아닌 이유는?",
   "AX = B의 양변 왼쪽에 A⁻¹을 곱하면 A⁻¹AX = A⁻¹B, 즉 IX = X = A⁻¹B가 된다. 행렬 곱은 교환되지 않으므로 오른쪽에 곱하면 A⁻¹이 A 옆에 오지 않아 소거되지 않고, B가 열벡터면 BA⁻¹은 차원도 맞지 않는다."
  ],
  [
   "크래머 공식(Cramer's rule)은 언제 쓰기 좋고 언제 쓰면 안 되나? (판단)",
   "계수행렬의 행렬식 D ≠ 0인 2×2나 3×3에서 한두 변수만 필요할 때 좋다(x = Dₓ/D). D = 0이면 쓸 수 없고, 해 없음인지 무수히 많음인지는 가우스 소거로 따로 판정해야 한다. 4×4 이상은 행렬식 계산이 많아 소거법이 낫다."
  ],
  [
   "3×3 행렬식을 여인수 전개(cofactor expansion)로 구할 때 부호 규칙과 행·열 선택 요령은?",
   "(i, j) 자리의 부호는 (−1)^(i+j)로 체스판처럼 + − + / − + − / + − + 이다. 각 원소에 부호와 그 행·열을 지운 2×2 소행렬식(minor)을 곱해 더한다. 0이 가장 많은 행이나 열을 골라 전개하면 계산이 줄어든다."
  ],
  [
   "(AB)⁻¹은 무엇이고, 그 순서가 되는 이유는?",
   "(AB)⁻¹ = B⁻¹A⁻¹이다. (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AIA⁻¹ = AA⁻¹ = I로 확인된다. 양말을 신고 신발을 신었으면 신발을 먼저 벗어야 하듯, 나중에 적용한 것을 먼저 되돌리기 때문이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 행렬식(determinant, det A 또는 절댓값 기호 모양의 세로줄): **정사각행렬**에만 정의되는 수.\n  - 2×2: det [[a, b], [c, d]] = **ad − bc**\n  - 3×3: 여인수 전개(cofactor expansion)\n- 역행렬(inverse matrix) A⁻¹: AA⁻¹ = A⁻¹A = I. **det A ≠ 0일 때만 존재**(invertible, nonsingular). det A = 0이면 singular.\n- 2×2 역행렬: A⁻¹ = (1/(ad − bc))·[[d, −b], [−c, a]]\n- AX = B → **X = A⁻¹B** (왼쪽에 곱함)\n- 크래머 공식(Cramer's rule): D = det A ≠ 0이면 x = Dₓ/D, y = D_y/D, z = D_z/D. Dₓ는 A의 x 열을 상수 열로 바꾼 행렬의 행렬식.\n\n## 2. 원리: 행렬식이 0이면 왜 안 되나\n- 2×2에서 ad − bc = 0 ⇔ a/c = b/d (0이 없을 때) ⇔ 두 식의 계수가 비례 ⇔ 두 직선의 기울기가 같다. 평행하거나 일치하므로 해가 하나로 정해지지 않는다.\n- 역행렬 공식의 1/(ad − bc), 크래머 공식의 분모 D가 모두 같은 행렬식이다. 세 가지 판단(역행렬 존재, 유일한 해, 크래머 사용 가능)이 **det ≠ 0 하나로** 묶인다.\n- 기하적으로 2×2 행렬식의 절댓값은 두 행벡터가 만드는 평행사변형의 넓이다. 넓이가 0이면 두 벡터가 한 직선 위에 있어 정보가 겹친다.\n\n| 질문 | det A ≠ 0 | det A = 0 |\n|---|---|---|\n| 역행렬 | 있음(invertible) | 없음(singular) |\n| AX = B의 해 | 정확히 하나: X = A⁻¹B | 없음 또는 무수히 많음 |\n| 크래머 공식 | 사용 가능 | 사용 불가(0으로 나눔) |\n| 다음 수 | 계산 진행 | 가우스 소거로 해의 종류 판정 |\n\n## 3. 3×3 행렬식: 여인수 전개\n~~~text\n부호표        예) A = [ 1  2  0 ]\n[ +  −  + ]           [ 3 −1  4 ]\n[ −  +  − ]           [ 2  0  1 ]\n[ +  −  + ]\n1행 전개: det A = +1·det[−1 4; 0 1] − 2·det[3 4; 2 1] + 0·(...)\n               = 1·(−1 − 0) − 2·(3 − 8) + 0\n               = −1 + 10 = 9\n요령: 0이 많은 행·열을 골라 전개 (여기서는 1행의 0 덕분에 항 하나 생략)\n~~~\n\n## 4. 역행렬 구하는 두 방법\n~~~text\n[2×2 공식]  A = [ 2  5 ]   det = 2·3 − 5·1 = 1\n                [ 1  3 ]   A⁻¹ = (1/1)·[  3  −5 ]\n                                       [ −1   2 ]\n[가우스-조르당]  [A | I] → 행 연산 → [I | A⁻¹]\n  왼쪽을 I로 만들 수 없으면(0 행이 생기면) A는 singular\n검산: A·A⁻¹ = I 인지 반드시 곱해 본다\n~~~\n- 행 연산으로 역행렬을 구하는 이유: [A | I]에 적용한 행 연산들을 모두 곱한 행렬을 E라 하면 EA = I이므로 E = A⁻¹이고, 같은 연산이 오른쪽 I를 EI = A⁻¹로 바꾼다. 행 연산 자체는 \"첨가행렬과 가우스(-조르당) 소거\" 주제.\n\n## 5. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ndef det(M):\n    if len(M) == 2:\n        return M[0][0] * M[1][1] - M[0][1] * M[1][0]\n    # 1행 여인수 전개\n    return sum((-1) ** j * M[0][j] * det([row[:j] + row[j+1:] for row in M[1:]])\n               for j in range(len(M)))\ndef inv(M):\n    n = len(M)\n    A = [[F(v) for v in row] + [F(int(i == j)) for j in range(n)] for i, row in enumerate(M)]\n    for c in range(n):\n        p = next(r for r in range(c, n) if A[r][c] != 0)\n        A[c], A[p] = A[p], A[c]\n        A[c] = [v / A[c][c] for v in A[c]]\n        for r in range(n):\n            if r != c:\n                A[r] = [a - A[r][c] * b for a, b in zip(A[r], A[c])]\n    return [row[n:] for row in A]\nM = [[1, 0, 2], [2, 1, 0], [0, 1, 1]]\nMi = inv(M)\nprint('det =', det(M), ' inverse =', [[str(v) for v in r] for r in Mi])\nI = [[sum(a * b for a, b in zip(r, c)) for c in zip(*Mi)] for r in M]\nassert I == [[1, 0, 0], [0, 1, 0], [0, 0, 1]]\nassert det([[1, 2, 0], [3, -1, 4], [2, 0, 1]]) == 9\n~~~\n~~~python\nfrom fractions import Fraction as F\n# 크래머 공식: 2x + 3y = 7, x − 4y = −2\na, b, c, d, e, f = 2, 3, 1, -4, 7, -2\nD = a * d - b * c\nDx = e * d - b * f\nDy = a * f - e * c\nx, y = F(Dx, D), F(Dy, D)\nprint('D =', D, 'Dx =', Dx, 'Dy =', Dy, '→ (x, y) =', (str(x), str(y)))\nassert (x, y) == (2, 1)\n~~~\n\n## 6. 흔한 실수와 함정\n- **ad + bc 또는 ab − cd**: 2×2 행렬식은 주대각선 곱 − 반대 대각선 곱 = ad − bc.\n- **역행렬 공식의 자리 바꾸기 착오**: b와 c를 서로 바꾸는 것이 아니라 **a와 d를 바꾸고 b, c는 부호만** 바꾼다.\n- **1/det를 곱하는 것을 잊음**: det = 1인 예제에 익숙해지면 생략하기 쉽다. 검산 A·A⁻¹ = I로 잡힌다.\n- **X = BA⁻¹**: 반드시 왼쪽에 곱해 X = A⁻¹B.\n- **D = 0인데 크래머 공식 적용**: \"x = 0/0\" 또는 \"x = 5/0\"을 계산하려 하거나 x = 0으로 결론. D = 0이면 크래머를 버리고 소거법으로 판정.\n- **여인수 부호 누락**: 3×3 전개에서 가운데 항의 − 부호를 빠뜨림.\n- **(AB)⁻¹ = A⁻¹B⁻¹**: 순서를 뒤집어 B⁻¹A⁻¹.\n- **비정사각행렬의 행렬식·역행렬**: 2×3 행렬에는 정의되지 않는다.\n\n## 7. 언제 무엇을 쓰나(판단)\n- 해 하나만 빨리: 2×2는 크래머나 역행렬 공식, 3×3은 가우스 소거가 보통 빠르다.\n- 같은 A에 B만 여러 번 바뀜: A⁻¹을 한 번 구해 X = A⁻¹B를 반복.\n- 해의 종류부터 의심될 때: 먼저 det를 구해 0인지 확인.\n\n> 메타인지 포인트: \"행렬식 = 0\"이 역행렬·유일한 해·크래머 공식 세 가지에 동시에 무엇을 뜻하는지 한 문장으로 연결해 말할 수 있는지 점검하라. 계산 후에는 A·A⁻¹ = I 곱셈 검산이나 원래 식 대입 검산을 했는지 확인한다. 검산 없이 맞았다고 느끼는 것은 확신도가 과대평가된 상태다.",
 "sum": "2×2 행렬식은 ad − bc이고 3×3은 부호표 (+ − +)를 따른 여인수 전개로 구하며, det A ≠ 0일 때만 역행렬이 존재하고 AX = B의 해가 X = A⁻¹B로 유일하게 정해진다. 2×2 역행렬은 a와 d를 바꾸고 b, c의 부호를 바꾼 뒤 1/det를 곱하며, 크래머 공식 x = Dₓ/D도 D ≠ 0에서만 쓴다. det = 0이면 해 없음 또는 무수히 많음이므로 가우스 소거로 판정하고, (AB)⁻¹ = B⁻¹A⁻¹이다.",
 "terms": [
  {
   "en": "determinant",
   "ko": "행렬식",
   "d": "정사각행렬에 대응하는 수. 2×2는 ad − bc. 발음 di-TER-mi-nant"
  },
  {
   "en": "inverse matrix",
   "ko": "역행렬",
   "d": "AA⁻¹ = A⁻¹A = I인 행렬 A⁻¹. \"A inverse\"라고 읽음"
  },
  {
   "en": "invertible (nonsingular)",
   "ko": "가역(정칙)",
   "d": "역행렬이 있음. det ≠ 0과 같은 뜻"
  },
  {
   "en": "singular",
   "ko": "특이",
   "d": "역행렬이 없음. det = 0"
  },
  {
   "en": "minor",
   "ko": "소행렬식",
   "d": "한 행과 한 열을 지운 작은 행렬의 행렬식"
  },
  {
   "en": "cofactor",
   "ko": "여인수",
   "d": "소행렬식에 부호 (−1)^(i+j)를 붙인 값. 발음 KOH-fak-ter"
  },
  {
   "en": "cofactor expansion",
   "ko": "여인수 전개",
   "d": "한 행이나 열을 따라 원소 × 여인수를 더해 행렬식을 구함"
  },
  {
   "en": "Cramer's rule",
   "ko": "크래머 공식",
   "d": "x = Dₓ/D처럼 행렬식 비로 해를 구하는 방법. D ≠ 0일 때만"
  },
  {
   "en": "coefficient matrix",
   "ko": "계수행렬",
   "d": "AX = B의 A. 크래머 공식의 D는 이 행렬의 행렬식"
  },
  {
   "en": "identity matrix",
   "ko": "항등행렬",
   "d": "A·A⁻¹의 결과 I. 역행렬 검산 기준"
  },
  {
   "en": "matrix equation AX = B",
   "ko": "행렬방정식",
   "d": "연립일차방정식을 행렬로 쓴 꼴. 해는 X = A⁻¹B"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Evaluate the determinant of [[3, −2], [4, 5]].",
   "steps": [
    "① ad − bc",
    "② 3·5 − (−2)·4 = 15 + 8",
    "③ = 23"
   ],
   "ans": "23",
   "py": "a, b, c, d = 3, -2, 4, 5\nassert a * d - b * c == 23\nprint(a * d - b * c)"
  },
  {
   "lvl": 2,
   "q": "Find the inverse of A = [[2, 5], [1, 3]], and verify that AA⁻¹ = I.",
   "steps": [
    "① det = 2·3 − 5·1 = 1 ≠ 0 → 역행렬 있음",
    "② a, d 교환, b, c 부호 변경: [[3, −5], [−1, 2]]",
    "③ 1/det = 1을 곱함",
    "④ 검산: [[2·3 + 5·(−1), 2·(−5) + 5·2], [1·3 + 3·(−1), 1·(−5) + 3·2]] = [[1, 0], [0, 1]] ✓"
   ],
   "ans": "A⁻¹ = [[3, −5], [−1, 2]]",
   "py": "A = [[2, 5], [1, 3]]\nAi = [[3, -5], [-1, 2]]\nP = [[sum(a * b for a, b in zip(r, c)) for c in zip(*Ai)] for r in A]\nassert P == [[1, 0], [0, 1]]\nprint(Ai)"
  },
  {
   "lvl": 2,
   "q": "Evaluate det [[1, 2, 0], [3, −1, 4], [2, 0, 1]] by cofactor expansion.",
   "steps": [
    "① 1행 전개(0이 있어 항 하나 생략), 부호 + − +",
    "② +1·((−1)·1 − 4·0) = −1",
    "③ −2·(3·1 − 4·2) = −2·(−5) = 10",
    "④ +0·(…) = 0",
    "⑤ 합: −1 + 10 = 9"
   ],
   "ans": "9",
   "py": "def det(M):\n    if len(M) == 2:\n        return M[0][0] * M[1][1] - M[0][1] * M[1][0]\n    return sum((-1) ** j * M[0][j] * det([r[:j] + r[j+1:] for r in M[1:]]) for j in range(len(M)))\nassert det([[1, 2, 0], [3, -1, 4], [2, 0, 1]]) == 9\nprint(9)"
  },
  {
   "lvl": 2,
   "q": "Use Cramer's rule to solve: 2x + 3y = 7, x − 4y = −2.",
   "steps": [
    "① D = 2·(−4) − 3·1 = −11 ≠ 0",
    "② Dₓ = 7·(−4) − 3·(−2) = −22",
    "③ D_y = 2·(−2) − 7·1 = −11",
    "④ x = −22/−11 = 2, y = −11/−11 = 1",
    "⑤ 검산: 2 − 4 = −2 ✓"
   ],
   "ans": "(2, 1)",
   "py": "D = 2 * -4 - 3 * 1\nDx = 7 * -4 - 3 * -2\nDy = 2 * -2 - 7 * 1\nx, y = Dx / D, Dy / D\nassert (x, y) == (2, 1)\nassert 2 * x + 3 * y == 7 and x - 4 * y == -2\nprint((x, y))"
  },
  {
   "lvl": 3,
   "q": "Use the inverse of A = [[2, 5], [1, 3]] to solve the system 2x + 5y = 4, x + 3y = 1.",
   "steps": [
    "① AX = B, B = [[4], [1]]",
    "② A⁻¹ = [[3, −5], [−1, 2]] (앞 문제)",
    "③ X = A⁻¹B (왼쪽에 곱함)",
    "④ x = 3·4 + (−5)·1 = 7, y = −1·4 + 2·1 = −2",
    "⑤ 검산: 2(7) + 5(−2) = 4, 7 + 3(−2) = 1 ✓"
   ],
   "ans": "(7, −2)",
   "py": "Ai = [[3, -5], [-1, 2]]\nB = [[4], [1]]\nX = [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in Ai]\nx, y = X[0][0], X[1][0]\nassert (x, y) == (7, -2)\nassert 2 * x + 5 * y == 4 and x + 3 * y == 1\nprint((x, y))"
  },
  {
   "lvl": 3,
   "q": "For what value(s) of k is the matrix [[k, 2], [8, k]] singular? For those k, can the system kx + 2y = 1, 8x + ky = 3 be solved with the inverse matrix?",
   "steps": [
    "① singular ⇔ det = 0",
    "② k·k − 2·8 = k² − 16 = 0",
    "③ k = 4 또는 k = −4",
    "④ 그 k에서는 역행렬이 없어 X = A⁻¹B 불가 → 가우스 소거로 해의 종류 판정",
    "⑤ (예: k = 4면 4x + 2y = 1과 8x + 4y = 3 → 0 = 1, 해 없음)"
   ],
   "ans": "k = ±4, 이때 역행렬 방법은 쓸 수 없음",
   "py": "sing = [k for k in range(-20, 21) if k * k - 2 * 8 == 0]\nassert sing == [-4, 4]\n# k = 4: 둘째 식 − 2×첫째 식 → 0x + 0y = 3 − 2 = 1 (모순)\nassert (8 - 2 * 4, 4 - 2 * 2, 3 - 2 * 1) == (0, 0, 1)\nprint(sing)"
  }
 ],
 "traps": [
  {
   "wrong": "det [[3, −2], [4, 5]] = 3·5 + (−2)·4 = 7",
   "why": "ad − bc인데 빼기 대신 더하기를 했다. 반대 대각선 곱은 뺀다",
   "fix": "3·5 − (−2)·4 = 15 + 8 = 23",
   "py": "assert 3 * 5 - (-2) * 4 == 23\nprint(23)"
  },
  {
   "wrong": "[[2, 5], [1, 3]]의 역행렬 = [[2, 1], [5, 3]]의 부호를 바꿔 [[2, −1], [−5, 3]]",
   "why": "b와 c의 자리를 바꾸는(전치) 것이 아니라 a와 d의 자리를 바꾸고 b, c는 부호만 바꿔야 한다",
   "fix": "(1/1)·[[3, −5], [−1, 2]]. A·A⁻¹ = I로 검산",
   "py": "A = [[2, 5], [1, 3]]\nfor cand, ok in (([[2, -1], [-5, 3]], False), ([[3, -5], [-1, 2]], True)):\n    P = [[sum(a * b for a, b in zip(r, c)) for c in zip(*cand)] for r in A]\n    assert (P == [[1, 0], [0, 1]]) == ok\nprint('correct inverse: [[3, -5], [-1, 2]]')"
  },
  {
   "wrong": "AX = B를 풀 때 양변 오른쪽에 A⁻¹을 곱해 X = BA⁻¹",
   "why": "행렬 곱은 교환되지 않는다. A⁻¹이 A 바로 왼쪽에 와야 A⁻¹A = I로 소거되며, B가 n×1이면 BA⁻¹은 차원도 맞지 않는다",
   "fix": "양변 왼쪽에 곱함: A⁻¹AX = A⁻¹B → X = A⁻¹B"
  },
  {
   "wrong": "x + 2y = 3, 2x + 4y = 5에 크래머 공식: D = 4 − 4 = 0, Dₓ = 12 − 10 = 2 → x = 2/0이라 x = 0",
   "why": "D = 0이면 크래머 공식을 쓸 수 없다. 0으로 나누는 것은 정의되지 않으며 x = 0이라는 결론은 근거가 없다",
   "fix": "D = 0이므로 소거법으로 판정: 둘째 식 − 2×첫째 식 → 0 = −1, 해 없음(inconsistent)",
   "py": "D = 1 * 4 - 2 * 2\nassert D == 0\nassert (2 - 2 * 1, 4 - 2 * 2, 5 - 2 * 3) == (0, 0, -1)\nprint('D = 0 -> 0 = -1, no solution')"
  },
  {
   "wrong": "(AB)⁻¹ = A⁻¹B⁻¹",
   "why": "역행렬은 적용 순서를 거꾸로 되돌려야 한다. A⁻¹B⁻¹은 AB와 곱해도 일반적으로 I가 아님",
   "fix": "(AB)⁻¹ = B⁻¹A⁻¹. (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = I",
   "py": "from fractions import Fraction as F\ndef mm(A, B):\n    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]\ndef inv2(M):\n    (a, b), (c, d) = M\n    D = F(a * d - b * c)\n    return [[d / D, -b / D], [-c / D, a / D]]\nA, B = [[2, 5], [1, 3]], [[1, 1], [0, 2]]\nI = [[1, 0], [0, 1]]\nassert mm(mm(A, B), mm(inv2(B), inv2(A))) == I\nassert mm(mm(A, B), mm(inv2(A), inv2(B))) != I\nprint('(AB)^-1 = B^-1 A^-1')"
  }
 ],
 "essay": {
  "q": "행렬식이 0인지 아닌지가 역행렬의 존재, 연립방정식 해의 유일성, 크래머 공식의 사용 가능성을 동시에 결정하는 이유를 설명하고, 2×2 역행렬로 연립방정식을 푸는 과정을 예와 함께 서술하라.",
  "intro": "행렬식은 계수행렬의 행들이 서로 독립적인 정보를 주는지를 재는 수이므로, 그 값이 0인지가 역행렬·유일한 해·크래머 공식의 가능 여부를 한꺼번에 결정한다.",
  "body": [
   "2×2에서 determinant ad − bc = 0은 두 식의 계수가 비례해 직선이 평행하거나 일치한다는 뜻이므로, 해가 없거나 무수히 많아 유일한 해가 없다.",
   "역행렬 공식 (1/(ad − bc))·[[d, −b], [−c, a]]와 Cramer's rule의 분모가 모두 같은 행렬식이라, det = 0이면 둘 다 0으로 나누게 되어 singular 행렬에는 쓸 수 없다.",
   "det ≠ 0이면 AX = B의 양변 왼쪽에 A⁻¹을 곱해 X = A⁻¹B로 푼다. 예로 A = [[2, 5], [1, 3]]은 det = 1, inverse는 [[3, −5], [−1, 2]]이고 B = [[4], [1]]이면 X = (7, −2)다.",
   "3×3은 cofactor expansion이나 [A | I]의 가우스-조르당 소거로 구하며, 어느 경우든 A·A⁻¹ = I 또는 원래 식 대입으로 검산한다."
  ],
  "concl": "따라서 행렬 풀이의 첫 수는 행렬식을 구해 0인지 판정하는 것이고, 0이면 소거법으로 해의 종류를 따로 확인해야 한다.",
  "kw": [
   "determinant",
   "inverse",
   "singular",
   "Cramer's rule",
   "A⁻¹B",
   "cofactor",
   "identity"
  ]
 },
 "rel": [
  "el-matrix-operations",
  "el-gaussian-elimination",
  "el-linear-systems"
 ],
 "runs": [
  "det = 5  inverse = [['1/5', '2/5', '-2/5'], ['-2/5', '1/5', '4/5'], ['2/5', '-1/5', '1/5']]",
  "D = -11 Dx = -22 Dy = -11 → (x, y) = ('2', '1')"
 ]
}
);
