- https://gmlwjd9405.github.io/2018/05/10/data-structure-heap.html
# 1. 힙(Heap)
## 1.1. 힙(heap)
- **완전 [[이진트리 (Binary Tree)]]**
	- 마지막 레벨을 제외한 모든 레벨이 꽉 차 있고, 마지막 레벨은 왼쪽부터 차 있는 트리
	- Cf) 완전 이진트리일 필요는 없지만 어떠한 경우에도 비슷한 삽입/삭제 속도를 보장하기 위한 최적의 구조
- 최댓값과 최솟값을 빠르게 찾기위해 만들어진 자료구조
- **반정렬 상태(느슨한 정렬 상태)** 를 유지
	- 부모 노드의 키값 >= 자식 노드의 키값 만 유지
	- 형제/사촌 끼리의 순서 보장 X

### 1.1.1. 힙의 종류
1. 최대 힙(max heap)
	- 부모 노드의 키 값이 자식 노드의 키 값보다 크거나 같은 완전 이진 트리
	- key(부모 노드) >= key (자식 노드)
2. 최소 힙(min heap)
	- 부모 노드의 키 값이 자식 노드의 키 값보다 크거나 같은 완전 이진 트리
	-  key(부모 노드) <= key (자식 노드)

### 1.1.2. 시간복잡도
| 구현 방식       | 생성 & 읽기 (무작위 수열) | 수정 (수 추가) | 삭제 (다음 최댓값 찾기) |
| ----------- | ---------------: | --------: | -------------: |
| 정렬된 리스트     |       O(N log N) |  O(log N) |           O(1) |
| 힙 트리 (Heap) |             O(N) |  O(log N) |       O(log N) |
| 일반 배열       |             O(N) |      O(1) |           O(N) |
## 1.3. 힙(heap)의 구현
### 1.3.1. 배열을 이용한 힙 구현
- 힙의 물리적 구현: **배열**
	- 구현의 편의성을 위해 `index 0` 미사용
- 실질적인 힙(Heap)은 대부분 연결 리스트 형태로 구현됨
	- cause) 완전 이진 트리이기 때문에 배열로 저장해도 노드 사이에 빈공간 발생 X
### 1.3.2. 부모-자식 인덱스 관계
- 힙은 배열 인덱스의 **부모-자식 관계** 규칙은 불변
	- but) 각 인덱스에 **저장되는 값**은 삽입·삭제 과정에서 변경 가눙
- 배열 인덱스의 부모-자식 관계 규칙
	- 왼쪽 자식 index = (부모 index) * 2
	- 오른쪽 자식의 index = (부모의 인덱스) * ( 2 + 1 )
	- 부모의 인덱스 = (자식의 인덱스) / 2
![[Pasted image 20260329000418.png]]
## 1.4. 힙 정렬
### 1.4.1. 힙 생성 (Heapify)
- 비정렬된 배열을 힙(Heap) 구조로 변환하여 부모-자식 간의 힙 조건을 만족시키는 과정
> 힙은 부모 - 자식 노드간의 관계에서 대소 우위만을 보장한다. 이는 얼핏보면 최초의 힙정렬은 모든 노드가 대소 비교의 필요하도록 보이지만, 해당 조건의 관점을 바꾸면 그렇지 않다.
> 모든 부모가 해당 힙 조건을 만족하면된다.
> 모든 부모에 대한 힙조건을 만들기 위한 로직은 두가지 방식이다.
> top - down과 bottom - up 이 중 bottom - up 방식을 소개하겠다.
> 왜 top - down은 비효율적이다. 왜 비효율적인지는 생각해보아라. 직접 짜보면 깨닫게 될 것이다.

#### 비정렬된상태

![[Pasted image 20260718164521.png|468]]
**정렬과정**
1. 가장 마지막 부모 노드의 `index`를 구한다.
    - `0-based` 배열에서는 마지막 노드의 부모 노드부터 시작
    - $parentIdx = \left\lfloor \frac{lastIdx - 1}{2} \right\rfloor$
2. 현재 부모 노드에서 `Sift Down`
    - 왼쪽·오른쪽 자식 중 더 큰 값을 가진 자식 선택
    - 선택한 자식이 부모보다 크면 서로 교환
    - 교환된 노드를 현재 노드로 갱신한 뒤 자식 노드와 다시 비교
    - 자식이 없거나 힙 조건을 만족할 때까지 반복
3. 이전 부모 노드로 이동
    - **`parentIdx`를 1 감소**
	    - 완전 이진 트리에서는 마지막 부모 노드 이전의 모든 노드는 부모 노드이다.
    - 루트 노드(`index 0`)까지 2~3 과정을 반복

#### 힙 생성 과정
![[Pasted image 20260719105431.png]]
### 1.3.1. Sift Up / Sift Down 연산
- **Sift Up(상향 이동)**: 힙(Heap) 에서 새로운 원소를 삽입한 뒤, 힙의 성질을 유지하기 위해 부모와 비교하며 위로 올리는 전체 과정
- **Sift Down(하향 이동)**: 현재 노드를 자식 노드와 비교하여 힙 조건을 만족할 때 까지 리프 방향으로 이동시키는 과정
##### Up Down은 이동하는 노드가 움직이는 방향에 의한 관점


![[Pasted image 20260719110026.png]]
### 1.3.2. 배열 기반 힙 구현
#### Heap in Java
```java
public class Heap<E> {
	private fianl Comparator<? super E> comparator;
	private static fianl int DEFAULT_CAPACITY = 10;
	
	private int size;
	
	private Object[] array;
	
	// 생성자 Type 1 (초기 공간 할당 X)
	public Heap() {
		this(null);
	}
	
	public Heap(Comparator<? super E> comparator){
		this.array = new Object[DEFAULT_CAPACITY];
		this.size = 0;
		this.comparator = comparator;
	}
	
	// 생성자 Type 2 (초기 공간 할당 O)
	public Heap(int capacity) {
		this(capacity, null);
	}
	
	public Heap(int capacity, Comparator<? super E> comparator) {
		this.array = new Object[capacity];
		this.size = 0;
		this.comparator = comparator;
	}
	
	// 받은 인덱스의 부모 노드 인덱스를 반환
	private int getParent(int index) {
		return index/2;
	}
	
	// 받은 인덱스의 왼쪽 자식 노드 인덱스를 반환
	private int getLeftChild(int index) {
		return index * 2;
	}
	
	// 받은 인덱스의 오른쪽 자식 노드 인덱스를 반환
	private int getRightChild(int index){
		return index * 2 + 1;
	}
}
```

#### Inserting of Heap in Java
```java
public void add(E value) {
	//용량 최대시 용량 추가
	if (size + 1 == array.length) {  
	resize(array.length * 2);  
	}  
  
	int index = ++size;  
	// 신규 값의 위치 찾는 과정
	while (index > 1) {  
		int parent = getParent(index);  
	  
		if (compare(value, (E) array[parent]) <= 0) {  break; }  
	  
		array[index] = array[parent];  
		index = parent;  
	}  
	  
	array[index] = value;  
}
```

#### Deleting of Heap in Java
- last 노드를 root 노드로 설정한뒤 알맞은 위치를 찾아가는 로직
```java
public E remove() {
	if (size == 0) {
		return null;
	}
	
	E root = (E) array[1];   //삭제할 루트값
	E last = (E) array[size];//마지막 노드값 저장
	array[size] = null; //마지막 노드 비움
	size--;
	
	if (size == 0){
		return root;
	}
	
	int index = 1;
	
	while (true) {
		int left = getLeftChild(index);
		int right = getRightChild(index);
		
		if (left > size){
			break; // 자식 없음
		}
		
		int largerChild = left;
		
		//right가 존재하고, right가 left 보다 크면
		if (right <= size && compare((E) array[right], (E) array[left]) > 0){
			largerChild = right;
		}
		
		// 마지막 노드 값이 자식노드 중 큰 값보다 크거나 같다면 
		if (compare(last, (E) array[largerChild]) >= 0) {break;}
		
		//마지막 노드 값이 자식노드 중 큰 값보다 작다면
		//루트노드를 largerChild로 변경
		array[index] = array[largerChild];
		// 마지막 노드(last)가 다음으로 내려가며 들어갈 위치로 이동
		index = largerChild;
		}
		
	array[index] = last;
	return root;
	}
```
# 2. [[우선순위 큐 (PriorityQueue)]]
- **정의**: 데이터들이 우선순위를 가지고 있고 우선순위가 높은 데이터 먼저 출력
### 1.2.1. 우선순위 큐 이용사례
1. 시뮬레이션 시스템
2. 네트워크 트래픽 제어
3. 운영 체제에서의 작업 스케쥴링
4. 수치 해석적인계산

### 1.2.2. 힙과 우선순위 큐의 연관성
![[Pasted image 20260328222045.png]]
- 우선순위 큐를 구현하는 여러 방법들 중 힙을 사용한 방식이 가장 효율적이다.
