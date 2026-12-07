- https://rosweet-ai.tistory.com/55
# 1. 이진트리
- **정의**: [[트리 (Tree)]] 중 각 노드가 최대 2개의 자식노드를 가지는 트리
- **특징**
	- 왼쪽 자식노드와 오른쪽 자식노드는 구별
## 1.1. 이진트리의 종류

| 종류                                            | 정의                                              | 특징                            |
| --------------------------------------------- | ----------------------------------------------- | ----------------------------- |
| 정 이진트리 (Strict Binary Tree, Full Binary Tree) | 모든 노드가 자식이 0개이거나 2개인 이진트리                       | 자식이 1개인 노드가 없음                |
| 포화 이진트리 (Perfect Binary Tree)                 | 모든 레벨이 꽉 찬 이진트리                                 | 모든 리프가 같은 깊이에 존재              |
| 완전 이진트리 (Complete Binary Tree)                | 마지막 레벨을 제외한 모든 레벨이 꽉 차 있고, 마지막 레벨은 왼쪽부터 차 있는 트리 | 배열로 구현하기 적합, 힙에서 사용           |
| 편향 이진트리 (Skewed Binary Tree)                  | 모든 노드가 한쪽 자식만 가지는 이진트리                          | 왼쪽 편향 / 오른쪽 편향, 탐색 성능 저하 가능   |
| 균형 이진트리 (Balanced Binary Tree)                | 왼쪽 서브트리와 오른쪽 서브트리의 높이 차가 크지 않은 트리               | 탐색, 삽입, 삭제 성능이 비교적 안정적        |
| 이진 탐색 트리 (BST, Binary Search Tree)            | 왼쪽 자식은 부모보다 작고, 오른쪽 자식은 부모보다 큰 값을 가지는 이진트리      | 중위 순회 시 오름차순 정렬               |
| 균형 이진 트리 (Balanced Binary Search Tree)        | 균형 이진 트리 + 이진 탐색 트리                             | 좌우 서브트리의 높이 차이가 일정 범위 이하로 유지됨 |
| 힙 (Heap)                                      | 부모와 자식 간 대소 관계를 만족하는 완전 이진트리                    | 최대 힙 / 최소 힙으로 나뉨              |
| AVL 트리                                        | 높이 균형을 유지하는 이진 탐색 트리                            | 균형이 엄격하여 탐색 성능이 좋음            |
| 레드-블랙 트리 (Red-Black Tree)                     | 색상 규칙으로 균형을 유지하는 이진 탐색 트리                       | AVL보다 삽입/삭제 시 회전 부담이 적음       |
| 포화 이진트리 (Full Binary Tree)                    | 모든 레벨이 꽉 찬 이진트리                                 | 모든 리프가 같은 깊이에 존재              |

### 1.1.1. 정 이진트리 (Full Binary Tree)
- 모든 노드가 2개의 자식을 가지거나 자식이 없는 경우
	- 이명 **엄격한 이진트리(Strict Binary Tree)**
- 모든 서브 노드가 Full 한 상태
### 1.1.2. 완전 이진트리 (Complete binary tree)
- Complete한 상태: 전위 순회()
- 두가지 필요 충분 조건
	1. 마지막 레벨(level)을 제외하고 모든 노드가 채워져 있여야함
	2. 노드는 왼쪽부터 채운다.
	- Thus) 왼쪽 노드는 없지만 오른쪽 노드는 존재한다면 완전 이진트리 X
	
![[Pasted image 20260329194422.png]]
### 1.1.3. 포화 이진트리 (Perfect Binary Tree)
- 모든 노드가 2개의 자식 노드로 구성 + 모든 leaf 노드가 같은 레벨
- 높이가 $h$ 일 경우, 모든 노드의 개수 = $2^{h+1} - 1$

### 1.1.4. 편향 이진트리 (Skewed Binary Tree)
- 같은 높이의 이진 트리 중에서 최소 개수의 노드 개수를 가지면서 왼쪽 혹은 오른쪽 서브트리만을 가지는 이진트리

### 1.1.5. 균형 이진트리 (Balanced Binary Tree)
**정의**: 모든 서브트리의 높이 차이가 최대 1인 이진트리
- 삽입, 삭제시 트리의 균형을 유지하도록 구성해야함
![[Pasted image 20260623222448.png]]

### 1.1.6. 이진 탐색트리 (Binary Search Tree)
- 왼쪽 서브트리의 모든 값 < 부모 노드 < 오른쪽 서브트리의 모든 값
- 시간복잡도: 탐색, 삽입 삭제 모두 $O(log N)$

### 1.1.7. 균형 이진 탐색 트리 (Balanced Binary Search Tree)
- 왼쪽 서브트리의 모든 값 < 부모 노드 < 오른쪽 서브트리의 모든 값
- 각 노드의 좌우 서브트리 높이 차이가 일정 범위 이하로 유지
- Ex) [[Red-Black Tree]], [[AVL Tree]]
# 2. 이진 트리 순회 (Binary Tree Traversal)
- **정의**: 이진 트리의 모든 노드를 일정한 규칙에 따라 한 번씩 방문하는 과정
## 2.1. 순회의 종류
|순회 방식|방문 순서|
|---|---|
|전위 순회 (Preorder)|루트 → 왼쪽 → 오른쪽|
|중위 순회 (Inorder)|왼쪽 → 루트 → 오른쪽|
|후위 순회 (Postorder)|왼쪽 → 오른쪽 → 루트|
|레벨 순회 (Level Order)|위 → 아래, 왼쪽 → 오른쪽|
#### 이진 트리 Node 구조
```java
class Node {  
	int value;  
  
	Node left;  
	Node right;  
}
```
### 2.1.1. 전위 순회 (Preorder Traversal)
- 루트, 왼쪽 서브트리, 오른쪽 서브트리 순으로 순회
- 부모 노드 먼저 방문
```java
void preorder(Node node) {
	if (node == null) return;
	 System.out.print(node.value + " "); //노드 방문
	 preorder(node.left);
	 preorder(node.right);
}
```

### 2.1.2. 중위 순회 (Inorder Traversal)
- 왼쪽 서브트리, 루트, 오른쪽 서브트리 순으로 순회
- BST(Binary Search Tree) 정렬 결과 획득
```java
void inorder(Node node) {
	if (node == null) return;
	
	inorder(node.left);
	System.out.print(node.value + " "); //노드 방문
	inorder(node.right);
}
```

### 2.1.3. 후위 순회 (Postorder Traversal)
- 왼쪽 서브트리, 오른쪽 서브트리, 루트 순으로 순회
- 자식 노드 먼저 방문
```java
void postorder(Node node) {
	if (node == null) return;
	
	inorder(node.left);
	inorder(node.right);
	System.out.print(node.value + " "); //노드 방문
}
```

### 2.1.4. 레벨 순회 (Level Order Traversal)
- [[큐 (Queue)]] 를 사용하며, [[BFS (Breadth-First Search)]] 와 동일한 방식으로 동작

```java
void levelOrder(Node root) {
	if (root == null) return;
	
	Queue<Node> q = new LinkedList<>();
	q.offer(root);
	
	while (!q.isEmpty()) {
		Node current = q.poll();
		
		System.out.print(current.value + " ");
		
		if (current.left != null)
			q.offer(current.left);
			
		if (current.right != null)
			q.offer(current.right);
	}
}
```