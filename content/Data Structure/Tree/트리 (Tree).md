- https://yoongrammer.tistory.com/68
# 1. Tree
## 1.1. Tree
- **정의**: 계층적인 부모-자식 관계를 표현하는 비선형 자료구조

## 1.2. Tree의 구성요소
### 1.2.1. Node 와 Edge
- **Node**: 트리를 구성하는 데이터 저장 단위, 하나의 값과 다른 노드와의 연결 정보를 가지는 요소
- **Edge**: 두 노드를 연결하여 부모-자식 관계를 나타내는 연결선

### 1.2.2. Node의 종류
![[Pasted image 20260703063112.png]]
- 루트 노드(Root Node): 트리 구조에서 부모가 없는 최상위 노드
- 부모 노드(Parent Node): 자식 노드를 가진 노드
- 자식 노드(Child Node): 부모 노드의 하위 노드
- 형제 노드(Sibling Node): 같은 부모를 가지는 노드
- 외부 노드(External Node, Outer Node), 리프 노드(leaf Node): 자식 노드가 없는 노드

### 1.2.3. Depth 와 Height
- 깊이(depth): 루트에서 어떤 노드까지의 간선(Edge)의 수
- 높이(heigjt): 어떤 노드에서 리프 노드까지 가장 긴 경로의 간선(Edge)의 수
![[Pasted image 20260706232926.png|373]]

### 1.2.4. Level
- 노드의 계층을 표현하기 위한 용어
- 일반적으로 Depth와 같은 **Zero-based**
	- **One-based**인 경우도 존재
# 1.3. etc
| 개념          | 설명                              |
| ----------- | ------------------------------- |
| Degree      | 노드가 가진 자식 노드의 수                 |
| Path        | 한 노드에서 다른 노드까지 이동하는 노드들의 순서     |
| Path Length | 경로를 구성하는 간선(Edge)의 수            |
| Size        | 자신을 포함한 서브트리의 전체 노드 수           |
| Width       | 특정 레벨(Level)에 존재하는 노드의 수        |
| Breadth     | 트리 전체의 리프(Leaf) 노드 수            |
| Distance    | 두 노드 사이의 최단 경로에 포함된 간선(Edge)의 수 |
| Order       | 부모 노드가 가질 수 있는 최대 자식 노드의 수      |
