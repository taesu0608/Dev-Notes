# 1. 벨만-포드 알고리즘 (Bellman-Ford Algorithm)
**정의**: 한 노드에서 다른 노드까지의 최단 거리를 구하는 알고리즘
- 간선의 가중치가 음수일 때도 최단 거리를 구할 수 있음

## 1.1. 벨만-포드 알고리즘 (Bellman-Ford Algorithm)
1. 최단 경로 (Shortest Path) 탐색 알고리즘
    - 하나의 시작 정점에서 다른 모든 정점까지의 최단 경로 계산
2. 거리 벡터 라우팅 (Distance-Vector Routing)의 기반이 되는 알고리즘
    - **Distance-Vector Routing**: 이웃 라우터가 알려준 목적지까지의 거리와 이웃까지의 비용을 이용해 경로를 갱신하는 방식
3. 동적 계획법 (Dynamic Programming)에 기반한 알고리즘
4. **음수 가중치가 있는 간선도 처리 가능**
    - 다익스트라 알고리즘과 달리 정점의 최단 거리를 조기에 확정하지 않음
5. 모든 간선을 반복적으로 확인하며 최단 거리를 갱신하는 **완화(Relaxation)** 수행
    - 정점 수가 V개일 때 최대 **V − 1회** 전체 간선 확인
    - 한 회차에서 거리 갱신이 없으면 조기 종료 가능
6. 시작 정점에서 도달 가능한 **음수 사이클(Negative Cycle) 탐지 가능*
    - V − 1회 이후에도 거리 갱신이 가능하면 음수 사이클이 존재
    - 음수 사이클을 거쳐 도달하는 정점은 최단 거리를 유한한 값으로 정할 수 없음
7. 우선순위 큐가 필수적이지 않으며, 일반적으로 간선 목록을 반복 순회하여 구현
#### [[다익스트라 알고리즘 (Dijkstra Algorithm)]]과 벨만-포드 알고리즘의 차이
1. 다익스트라 알고리즘 (Dijkstra Algorithm)과 달리 
- 벨만-포드 알고리즘은 음수 가중치인 간선이 존재하므로 새로운 노드 발견시 다른 노드의 최단 경로값이 변경될 수가 있음

### 1.1.1. 동작과정
1. 출발 노드를 설정
	- 출발 노드의 `dist` = 0, 그 외 노드의 `dist` = INF 로 설정
2. 모든 간선을 1회씩 탐색하여 갱신가능한 `dist` 갱신
	- 갱신 조건: `dist[F] != INF && dist[T] > dist[F] + weight`
		- F: 간선의 시작지점
		- T: 간선의 종료지점
		- wight: 간선의 비용
3. 2번의 과정을 노드의 수만큼 반복
4. 모든 간선을 1회씩 갱신을 더 시도
	- cause) 음수 간선 순환 존재 확인을 위해
	- 갱신이후 변화하는 값 존재 시, 음수 간선 순환의 존재로 간주
#### 음수 간선 순환 (Negative Cycle)
- **정의**: 방향 그래프에서 사이클을 구성하는 간선 가중치의 합이 0보다 작은 사이클을 의미
- 벨만-포드 알고리즘에서 음수 간선 순환 탐지
	- 예방, 방지 X
	- 벨만-포드 알고리즘의 동작과정을 전체 수행 후 1회 더 실행하여, 최단 거리 테이블이 갱신된다면 음수 간선 순환이 존재하는 것

```java
public class Bellman_Ford {  
    public static class Edge{  
        int from;  
        int to;  
        int weight;  
  
        public Edge(int from, int to, int weight){  
            this.from = from;  
            this.to = to;  
            this.weight = weight;  
        }  
    }  
    static int[] dist;  
    public static void main(String[] args) {  
        String[] nodes = {"A", "B", "C", "D", "E"};  
        dist = new int[nodes.length];  
        Arrays.fill(dist, Integer.MAX_VALUE);  
        dist[0] = 0;        // 정점 번호: A=0, B=1, C=2, D=3, E=4  
        // 각 간선: {출발 정점, 도착 정점, 가중치}  
        int[][] edges = {  
                {0, 1, 6},  
                {0, 2, 7},  
                {1, 2, 8},  
                {1, 3, 5},  
                {1, 4, -4},  
                {2, 3, -3},  
                {2, 4, 9},  
                {3, 1, -2},  
                {4, 0, 2},  
                {4, 3, 7}  
        };  
        ArrayList<Edge> edgesList = new ArrayList<>();  
  
        for(int[] e: edges){  
            edgesList.add(new Edge(e[0], e[1], e[2]));  
        }  
        bellman(edgesList, nodes.length);  
  
        System.out.println(Arrays.toString(dist));  
    }
    // n: 간선의 개수
    public static void bellman(ArrayList<Edge> edges, int n){  
        for (int i = 0; i < n - 1; i++){  
            for (int j = 0; j < edges.size(); j++){  
                Edge edge = edges.get(j);  
                if(dist[edge.from] != Integer.MAX_VALUE && dist[edge.to] > dist[edge.from] + edge.weight){  
                    dist[edge.to] = dist[edge.from] + edge.weight;  
                }  
            }  
        }  
  
        // 음수 사이클 검사  
        for (int i = 0; i < edges.size(); i++){  
            Edge edge = edges.get(i);  
            if(dist[edge.from] != Integer.MAX_VALUE && dist[edge.to] > dist[edge.from] + edge.weight){  
                System.out.println("음의 사이클 발생" + " to: "+edge.to + " from: "+ edge.from + " weight: "+ edge.weight);  
            }  
        }  
    }  
}
```