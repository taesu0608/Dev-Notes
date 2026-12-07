# 1. 크루스칼 알고리즘 (Kruskal Algorithm)
**정의**: 연결된 무방향 가중치 그래프에서 간선을 가중치 오름차순으로 검토하여 사이클이 없는 최소 신장 트리 (Minimum Spanning Tree, MST)를 구하는 알고리즘
- 신장 트리는 그래프의 모든 정점을 사이클 없이 연결하며, 정점이 `V`개일 때 간선은 `V - 1`개
- 최소 신장 트리는 신장 트리 중 **선택한 간선의 가중치 합**이 최소인 트리
	- **신장 트리(Spanning Tree)**: 그래프 내의 모든 정점을 포함하는 트리, 최소의 간선으로 모든 정점이 연결되어 있는 순환성이 없는 그래프
- 현재 선택할 수 있는 가장 가벼운 간선을 고르는 [[그리디 알고리즘 (Greedy Algorithm)]] 중 하나

## 1.1. 상태의 의미
- `parent[v]`는 [[유니온 파인드 (Union-Find)]]에서 정점 `v`의 부모를 저장
    - `find(v)`가 반환하는 대표 정점이 같으면 두 정점은 이미 선택한 간선만으로 연결된 상태
- `selected`는 선택한 간선 수, `totalWeight`는 그 가중치 합

## 1.2. 동작과정
1. 각 정점을 서로 다른 집합으로 초기화하고 간선을 가중치 오름차순으로 정렬
2. 간선 `(v1, v2)`의 두 정점이 속한 집합을 확인
    - 대표 정점이 같으면 두 정점 사이에 이미 경로가 있으므로 이 간선을 추가할 때 사이클이 생김
    - 대표 정점이 다르면 간선을 선택하고 두 집합을 합침
3. 선택한 간선이 `V - 1`개이면 모든 정점이 연결되었으므로 종료
    - 간선을 모두 확인하고도 `V - 1`개를 고르지 못했다면 그래프가 분리되어 있어 MST가 존재하지 않음
![[Pasted image 20261118180155.png|384]]

![[Pasted image 20261118180221.png|386]]
![[Pasted image 20261118180236.png|392]]
![[Pasted image 20261118180249.png|392]]

## 1.3. 구현
정점 번호가 `0`부터 `vertexCount - 1`까지인 그래프를 가정한 Java 예제

```java
public class kruskal {  
    record Edge(int from, int to, int weight) {}  
    static int vertexCount = 6;  
    static int[] parents = new int[vertexCount];  
  
    static Edge[] edges = {  
            new Edge(3, 5, 4),  
            new Edge(1, 2, 5),  
            new Edge(3, 4, 2),  
            new Edge(2, 3, 6),  
            new Edge(0, 1, 1),  
            new Edge(4, 5, 3)  
    };  
    public static void main(String[] args) {  
        Edge[] copiedEdges = edges.clone();  
        Arrays.sort(copiedEdges, Comparator.comparingInt(Edge::weight));  
  
        // parents 초기화  
        for (int i = 0; i < vertexCount; i++) {  
            parents[i] = i;  
        }  
        int edgesCount = 0;  
        int totalCost = 0;  
        for (int i = 0; i < copiedEdges.length && edgesCount < vertexCount - 1; i++) {  
            Edge e = copiedEdges[i];  
            // 집합 연결  
            if(find(e.from()) != find(e.to())) {  
                parents[find(e.from())] = find(e.to());  
                edgesCount++;  
                totalCost += e.weight;  
            }  
        }  
  
        if (edgesCount == vertexCount - 1) {  
            System.out.println("Total cost: " + totalCost);  
        } else {  
            System.out.println("모든 정점을 연결할 수 없음");  
        }  
    }  
    public static int find(int idx) {  
        if (parents[idx] != idx) {  
            parents[idx] = find(parents[idx]);  
        }  
  
        return parents[idx];  
    }  
}
```
- 사이클 없이 간선을 선택하며, 선택한 간선이 `vertexCount - 1`개가 되면 신장 트리가 완성됨
- `find()`로 간선 양 끝 정점의 루트를 비교하여 같은 집합에 속하는지 확인
	- 같은 집합이면 이미 연결된 정점들이므로, 해당 간선을 추가하면 사이클이 생겨 건너뜀
	- 다른 집합이면 두 루트를 연결하여 집합을 합치고, 선택한 간선 수와 총비용을 갱신

## 1.5. 시간 복잡도
- 정점 초기화는 `O(V)`, 간선 정렬은 `O(E log E)`
- 경로 압축과 크기 기준 합치기를 쓰면 유니온 파인드 연산은 상각 `O(α(V))`
    - `α`는 역 아커만 함수
    - 간선마다 대표 정점을 최대 두 번 찾으므로 간선 순회는 `O(E α(V))`
- 연결 그래프에서 `V ≥ 2`이면 전체 시간 복잡도는 `O(E log(E + 1))`