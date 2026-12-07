# 1. 유니온 파인드 (Union-Find)
- Prem. ) 서로소 집합 자료구조 (Disjoint Set Union, DSU) = 각 원소는 정확히 한 집합에 속함
- **정의**: 두 원소가 같은 집합에 속하는지 확인하거나 두 집합을 합치는 데 사용
	- `find(x)`는 원소 `x`가 속한 집합의 대표를 반환
	- `union(a, b)`는 두 원소가 속한 집합을 하나로 합침
## 1.1. 동작과정
### 초기 상태
- 모든 원소가 자기 자신을 부모로 가르킴
![[Pasted image 20261116155009.png|515]]
### 계층 관계
- 자신의 부모 노드를 가르킴
![[Pasted image 20261116155033.png|501]]

#### 계층 관계 구성 시 발생하는 문제와 해결 방법
- 트리가 한쪽으로 길어지면 `find()`가 루트에 도달하기까지 더 많은 부모를 거쳐야 함
- `union()`은 작은 집합의 루트를 큰 집합의 루트 아래에 붙여 트리 높이 증가를 억제함

1. `find(x)`는 부모를 따라가 루트를 찾음
    - 재귀 호출을 통해 루트 노드의 값을 `parent[i]` 에 저장
2. `union(a, b)`는 두 원소의 루트를 찾고 비교
    - 루트가 같으면 이미 같은 집합이므로 합치기를 건너뜀
    - 루트가 다르면 작은 집합의 루트를 큰 집합의 루트에 연결하고 큰 집합의 크기를 갱신
    - 작은 집합을 아래에 연결할수록 깊이가 늘어나기 위한 새로운 집합의 크기가 작은 집합의 크기보다 커져야하므로, 깊이 변동성이 줄어듬
## 1.2. 상태의 의미
- `parent[x]`는 원소 `x`의 부모를 저장
    - `parent[x] == x`이면 `x`가 트리의 루트이자 집합의 대표
    - 같은 집합의 원소는 부모가 서로 달라도 부모를 따라가면 같은 루트에 도달
- `size[root]`는 해당 루트가 대표하는 집합의 원소 수를 저장
    - 합쳐진 뒤 루트가 아닌 위치의 `size` 값은 사용하지 않음
- 초기에는 모든 원소가 자기 자신을 부모로 가리키며 각 집합의 크기는 1

#### Ex) 크기가 같은 두 집합 합치기

| 연산 | 상태 또는 결과 |
| --- | --- |
| `union(0, 1)` | `1 → 0` |
| `union(2, 3)` | `3 → 2` |
| `union(0, 2)` | `2 → 0`으로 바뀌어 `3 → 2 → 0`이 됨 |
| `find(3)` | 대표 `0`을 반환하고 `3 → 0`으로 경로를 압축 |

화살표는 원소에서 부모로 향하며, 이 예제의 구현은 집합 크기가 같을 때 첫 번째 인자가 속한 집합의 루트를 대표로 유지

## 2 . Java 구현
원소 번호는 `0`부터 `n - 1`까지 사용
```java
class UnionFind {
    private final int[] parent;
    private final int[] size;

    UnionFind(int n) {
        parent = new int[n];
        size = new int[n];

        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    boolean union(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA == rootB) {
            return false;
        }

        if (size[rootA] < size[rootB]) {
            int temp = rootA;
            rootA = rootB;
            rootB = temp;
        }

        parent[rootB] = rootA;
        size[rootA] += size[rootB];
        return true;
    }
}
```

- `parent[x] = find(parent[x])`는 부모를 통해 찾은 루트를 `x`의 직접 부모로 저장
- `union(a, b)`의 반환값은 이번 연산에서 두 집합을 실제로 합쳤는지 나타냄
- 초기화는 시간 `O(n)`, 배열 두 개의 공간은 `O(n)`
- 경로 압축과 크기 기준 합치기를 함께 적용하면 `find`와 `union`은 연산당 상각 `O(α(n))`
    - `α(n)`은 역 아커만 함수로, 실용적인 입력 크기에서 매우 작음

### Cf) 크루스칼에서 사이클을 확인하는 방법

[[크루스칼 알고리즘 (Kruskal Algorithm)]]에서 각 집합은 지금까지 선택한 간선으로 서로 도달할 수 있는 정점들을 나타냄
- 새 간선의 양 끝이 같은 집합이면 이미 두 정점 사이에 경로가 있으므로 간선을 추가할 때 사이클이 생김
- 양 끝이 서로 다른 집합이면 두 연결 요소를 하나로 합치는 간선이므로 선택 가능
- `union(u, v)`가 `true`를 반환한 간선만 선택하면 집합 병합과 간선 선택을 같은 조건으로 처리할 수 있음