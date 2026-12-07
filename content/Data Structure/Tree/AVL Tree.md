# 1. AVL Tree
- **정의**: 모든 노드에서 왼쪽 서브트리와 오른쪽 서브트리의 높이 차이(**Blance Factor**)가 최대 1 이하가 되도록 유지하는 **자가 균형 이진 탐색 트리(Selft-Balancing Binary Search Tree)**

## 1.1. Balance Factor (BF)
- **정의**: 왼쪽 서브트리의 높이에서 오른쪽 서브트리의 높이를 뺀 값
$$ Balance Factor (k) = height(left(k)) - height(right(k)) $$

#### Cf) AVL Tree
![[Pasted image 20260703020246.png|471]]

## 1.2. 시간 복잡도
| 연산            | 시간 복잡도       | 설명                                           |
| ------------- | ------------ | -------------------------------------------- |
| 탐색(Search)    | O(log n) | 트리의 높이가 항상 `O(log n)`으로 유지됨                  |
| 삽입(Insertion) | O(log n) | 삽입 후 높이를 갱신하며 균형을 확인하고, 최대 1~2회의 Rotation 수행 |
| 삭제(Deletion)  | O(log n) | 삭제 후 루트까지 균형을 확인하며 필요한 Rotation 수행           |
| 최소/최대값 탐색     | O(log n) | 가장 왼쪽(최소) 또는 오른쪽(최대) 노드까지 이동                 |
| 순회(Traversal) | O(n)     | 모든 노드를 한 번씩 방문                               |

# 2. Rotation
- Rotation의 정의 및 설명은 [[Cf) Rotation의 이점]] 참고

## 2.1. Rotation 과 Balance Factor (BF)
- Balance Factor로 Rotation 종류와 횟수를 정하는 것은 가장 훌륭한 결정과정

#### Cf) BF 상태에 따른 Rotation 결정 예시
|BF 상태|자식 BF|수행 회전|
|---|---|---|
|BF = +2|왼쪽 자식 BF ≥ 0|Right Rotation (LL)|
|BF = +2|왼쪽 자식 BF < 0|Left → Right Rotation (LR)|
|BF = -2|오른쪽 자식 BF ≤ 0|Left Rotation (RR)|
|BF = -2|오른쪽 자식 BF > 0|Right → Left Rotation (RL)|
