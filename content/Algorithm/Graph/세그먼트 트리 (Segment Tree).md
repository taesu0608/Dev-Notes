# 1. 세그먼트 트리 (Segment Tree)
**정의**: 배열 간격에 대한 정보를 이진 트리에 저장하는 자료구조
- 정이진트리
- 균형이진트리
## 1.1. 세그먼트 트리 구조
![[Pasted image 20260914225806.png]]

## 1.2. 특징
- 세그먼트 트리에는 세 가지(Build, Query, Update) 작업 존재
- 정 이진트리(Full Binary Tree): 노드의 자식 수가 0 or 2개인 이진트리
$$
1 + 2 + 4 + \cdots + 2^{\lceil \log_2 n \rceil}<
 2^{\lceil \log_2 n \rceil + 1} - 1< 4n
$$
- 리프 노드개 n개인 세그먼트 트리를 만들 때 필요한 노드 수
- 높이 $h = \lceil \log_2 n \rceil$

### 1.2.1. Build
- 세그먼트 트리를 만드는 작업
- [[동적 계획법 (Dynamic Programming)]] 활용
	- source data인 리프노드를 `arr` 배열에 유지
	- object data인 배열 구간의 총합을 `tree`배열에 유지
	- `tree` 배열은 subproblem 방식으로 구성
```java
class SegmentTree {
    int[] arr;
    long[] tree;

    SegmentTree(int[] arr) {
        this.arr = arr;
        this.tree = new long[4 * arr.length];

        if (arr.length > 0) {
            build(1, 0, arr.length - 1);
        }
    }

    // node: 트리에서의 번호 (루트 = 1)
    // start, end: 이 노드가 담당하는 원본 배열 구간
    void build(int node, int start, int end) {
        // 원소 하나만 담당하면 리프
        if (start == end) {
            tree[node] = arr[start];
            return;
        }

        int mid = start + (end - start) / 2;

        build(node * 2, start, mid);         // 왼쪽 자식
        build(node * 2 + 1, mid + 1, end);   // 오른쪽 자식

        // 자식이 완성된 후 부모 계산
        tree[node] = tree[node * 2] + tree[node * 2 + 1];
    }
}
```
- `arr`: 원본 데이터를 저장하는 배열
- `tree`: 원본 배열의 각 담당 구간 합을 노드별로 저장하는 배열

### 1.2.2. Query
``` java
class SegmentTree {
    int[] arr;
    long[] tree;

    SegmentTree(int[] arr) {
        this.arr = arr;
        this.tree = new long[4 * arr.length];

        if (arr.length > 0) {
            build(1, 0, arr.length - 1);
        }
    }
    
	public long query(int left, int right) {
	    if (left < 0 || right >= arr.length || left > right) {
        throw new IllegalArgumentException("잘못된 조회 범위");
	    }

    return query(1, 0, arr.length - 1, left, right);
	}

    // left, right: 합을 구하려는 원본 배열 구간 (양 끝 포함)
    long query(int node, int start, int end, int left, int right) {
        // 담당 구간과 요청 구간이 겹치지 않음
        if (start > end || end < left || right < start) {
            return 0;
        }

        // 담당 구간 전체가 요청 구간 안에 들어감
        if (left <= start && end <= right) {
            return tree[node];
        }

        // 일부만 겹치므로 자식 구간으로 나눠서 계산
        int mid = start + (end - start) / 2;

        long leftSum = query(node * 2, start, mid, left, right);
        long rightSum = query(node * 2 + 1, mid + 1, end, left, right);

        return leftSum + rightSum;
    }
}
```
#### query 메서드 인자 관계도
![[Pasted image 20260915015408.png|347]]

### 1.2.3. Update
``` java
// node: 트리에서의 번호 (루트 = 1)
// start, end: 이 노드가 담당하는 원본 배열 구간
// index: 변경할 원본 배열 인덱스
// value: 새로 저장할 값
void update(int node, int start, int end, int index, int value) {
    // 변경할 원소가 담당 구간 밖에 있으면 종료
    if (index < start || end < index) {
        return;
    }

    // 변경할 원소의 리프에 도착
    if (start == end) {
        arr[index] = value;
        tree[node] = value;
        return;
    }

    int mid = start + (end - start) / 2;

    update(node * 2, start, mid, index, value);
    update(node * 2 + 1, mid + 1, end, index, value);

    // 변경된 자식 값을 반영해 부모의 합 갱신
    tree[node] = tree[node * 2] + tree[node * 2 + 1];
}
```