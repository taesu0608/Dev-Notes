# 1. 플로이드–워셜 알고리즘 (Floyd_warshall)
**정의**: 임의의 노드에서 다른 노드까지의 최단 거리를 구하는 알고리즘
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

```java
public class floyd_warshall {  
    public static void main(String[] args) {  
        final long INF = Long.MAX_VALUE / 2;  
        int n = 5;  
        long[][] dist = new long[n][n];  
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
  
        for (int i = 0; i < n; i++) {  
            for (int j = 0; j < n; j++) {  
                dist[i][j] = Integer.MAX_VALUE;  
                if(i==j) dist[i][j] = 0;  
            }  
        }  
  
        for (int i = 0; i < edges.length; i++) {  
            dist[edges[i][0]][edges[i][1]] = edges[i][2];  
        }  
  
        for (int i = 0; i < n; i++) {  
            for (int j = 0; j < n; j++) {  
                for (int k = 0; k < n; k++) {  
                    if (dist[j][i] == INF || dist[i][k] == INF){continue;}  
                    dist[j][k] = Math.min(dist[j][k], dist[j][i] + dist[i][k]);  
                }  
            }  
        }  
  
        for (int i = 0; i < n; i++) {  
            if (dist[i][i] < 0) {  
                System.out.println("음수 사이클 존재");  
                break;  
            }  
        }  
  
        for (long[] d : dist) {  
            System.out.println(Arrays.toString(d));  
        }  
    }  
}
```