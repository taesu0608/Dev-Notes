- https://code-lab1.tistory.com/62
# 1. Red-Black Tree
**정의**: 레드-블랙 트리(Red-Black Tree)는 자가 균형 이진 탐색 트리(Self-Balancing Binary Search Tree)
## 1.1. Red-Black Tree
### 1.1.1. 특징
1. 균형 이진 탐색 트리
	- 일반적으로 균형이진트리의 균형은 좌우 서브트리 높이 차를 기준으로 하지만, Red-Black Tree는 모든 루트 노드에서 NIL 노드까지의 경로에서 블랙노드의 개수(Black Height)가 동일하도록 균형을 맞춤
2. 자가 균형 조정 방식
	- [[#2.1.2. 리스트럭처링(Restructuring, Rotation)]]
		- 부모(P)는 Red이고 삼촌(U)가 Black 또는 NIL인 경우  
		- 회전(Rotation)과 색상 변경을 통해 균형을 복구
	- [[#2.1.3. 리컬러링(Recoloring)]]
		- 부모(P)와 삼촌(U)이 모두 Red인 경우  
		- 노드의 색상만 변경하여 균형을 복구

## 1.2. 트리 구조
#### Cf) 전체 구조


![[Pasted image 20260309181302.png]]
#### Cf) 레드블랙 트리의 주요 노드 명칭
![[Pasted image 20260628074857.png|164]]
- N(new): 새로 삽입할 노드
- P(Parent): 부모 노드
- G(Grand Parent): 조상 노드
- U(Uncle): 삼촌 노드

---
# 2. Red-Black Tree 삽입 과정
## 2.1. 삽입 규칙
### 2.1.1. 레드블랙 트리의 불변 조건(Invariants)
1. 모든 노드가 빨간색 혹은 검은색
2. 루트 노드는 검은색
3. 모든 리프 노드(NIL)은 검은색
	- NIL: null leaf, 자료를 갖지 않고 트리의 끝을 나타내는 노드
4. 빨간색 노드의 자식은 검은색
	- No Double Red
5. 모든 리프 노드에서 Black Depth는 같다
	- 리프 노드에서 루트 노드 까지 가는 경로에서 만나는 검은색 노드의 개수가 동일
6. 새로운 노드는 항상 빨간색

#### A. 새로운 노드 삽입 시
![[Pasted image 20260309181947.png]]
- 새로운 노드는 항상 빨간색으로 삽입한다.

#### B. Double Red 발생 시
![[Pasted image 20260309182145.png]]
**Double Red 발생 시**
- 삼촌 노드가 검은색 이라면 > Restructuring
- 삼촌 노드가 빨간색 이라면 > Recoloring

### 2.1.2. 리스트럭처링(Restructuring, Rotation)
**Rotation**: 이진 탐색 트리(BST)의 정렬 순서를 유지하면서 부모와 자식 노드의 연결 관계를 변경하여 트리의 균형을 조정하는 연산
1. 새로운 노드(N), 부모 노드(P), 조상 노드(G)를 오름차순으로 정렬한다.  
2. 셋 중 중간값을 부모로 만들고 나머지 둘을 자식으로 만든다.  
3. 새로 부모가 된 노드를 검은색으로 만들고 나머지 자식들을 빨간색으로 만든다.
[[ Cf) Rotation의 이점]]
![[Pasted image 20260309182808.png]]
- NIL은 생략되어 있음

### 2.1.3. 리컬러링(Recoloring)
새로운 노드(N)의 부모(P)와 삼촌(U)을 검은색으로 바꾸고 조상(G)을 빨간색으로 바꾼다.
	- 조상(G)이 루트 노드라면 검은색으로 바꾼다.
	- 조상(G) 빨간색 변경 이후 DoubleRed가 발생한다면 Recoloring 혹은 Restructuring 재시도

#### 기본 Recoloring
![[Pasted image 20260309183241.png]]

#### 조상노드가 루트노드일 경우
![[Pasted image 20260309183322.png]]

#### 조상노드를 빨간색 변경이후 Red Double 발생
![[Pasted image 20260309183352.png]]
- 해당 경우는 Recoloring으로 해결하였지만, Restructuring으로 해결해야 할 경우도 존재
---
# 2. Red-Black Tree의 주요 활용 사례

| 사용처               | 이유                    |
| ----------------- | --------------------- |
| TreeMap / TreeSet | 정렬된 Map / Set         |
| C++ STL map       | 정렬 Map                |
| C++ STL set       | 정렬 Set                |
| Linux kernel      | scheduler, memory     |
| Java HashMap      | bucket이 많아지면 tree로 변환 |
