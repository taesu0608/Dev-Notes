# 1. 다익스트라 알고리즘 (Dijkstra Algorithm)
**정의**: 음의 가중치가 없는 그래프의 한 노드에서 각 모든 노드까지의 최단거리를 구하는 알고리즘

## 1.1. 다익스트라 알고리즘 특징
- 최단 경로 (Shortest Path) 탐색 알고리즘
- Link-State Routing Algorigthm (LS Algorithm) 중 최단 경로를 계산하는 알고리즘
	- **LS Algorithm**: 네트워크 전체의 링크 상태(Link State)를 기반으로 최적의 경로를 계산하는 알고리즘
- [[동적 계획법 (Dynamic Programming)]] 에 속하는 알고리즘
- [[그리디 알고리즘 (Greedy Algorithm)]]
- 다익스트라 알고리즘은 [[우선순위 큐 (PriorityQueue)]] 사용
	- [[BFS (Breadth-First Search)]]는 가중치가 모두 1인 경우의 다익스트라 알고리즘에 해당


### 1.1.1. 동작과정
A 노드에서 F 노드로 가는 경로 중 최단 경로 계산
![[Pasted image 20260727162402.png]]
1. 방문하지 않은 이웃 노드 중에서 가장 비용이 적은 노드를 선택
2. 해당 노드로부터 갈 수 있는 노드들의 비용을 갱신
```
A B C D E F 
0 2 5 3 - -
```
![[Pasted image 20260727162519.png]]
1. 자기 자신 노드 방문
2. 아직 방문하지 않은 모든 노드 중에서, 최단거리가 가장 적은 노드 선정
	- 이웃하지 않는 노드 포함
	- B 선정
```
A B C D E F
0 2 5 3 - -
```
![[Pasted image 20260727163040.png]]
1. B 노드 방문
2. E 노드 가중치 계산
	- B 노드 가중치 + 간선 가중치
3. 아직 방문하지 않은 모든 노드 중에서, 최단거리가 가장 적은 노드 선정
	- D 선정
```
A B C D E F
0 2 5 3 6 -
```

![[Pasted image 20260727163342.png]]
1. D 노드 방문
2. C 노드 가중치 계산
	- D 노드 가중치 + 간선 가중치
3. 아직 방문하지 않은 모든 노드 중에서, 최단거리가 가장 적은 노드 선정
	- C 선정
```
A B C D E F
0 2 4 3 6 -
```

![[Pasted image 20260727163630.png]]
1. C 방문
2. F 노드 가중치 계산
	- C 노드 가중치 + 간선 가중치
3. 아직 방문하지 않은 모든 노드 중에서, 최단거리가 가장 적은 노드 선정
	- E 선정
```
A B C D E F
0 2 4 3 6 10
```

![[Pasted image 20260727164440.png]]
1. E 방문
2. F 노드 가중치 계산
	- E 노드 가중치 + 간선 가중치
3. 아직 방문하지 않은 모든 노드 중에서, 최단거리가 가장 적은 노드 선정
	- F 선정
```
A B C D E F
0 2 4 3 6 8
```
### 1.1.2. in Java
```java
import java.io.*;
import java.util.*;

public class Main {
    static final long INF = Long.MAX_VALUE;

    static class Edge {
        int to;
        long weight;

        Edge(int to, long weight) {
            this.to = to;
            this.weight = weight;
        }
    }

    static class State implements Comparable<State> {
        int vertex;
        long distance;

        State(int vertex, long distance) {
            this.vertex = vertex;
            this.distance = distance;
        }

        @Override
        public int compareTo(State other) {
            return Long.compare(this.distance, other.distance);
        }
    }

    static long[] dijkstra(List<List<Edge>> graph, int start) {
        long[] dist = new long[graph.size()];
        Arrays.fill(dist, INF);

        PriorityQueue<State> pq = new PriorityQueue<>();
        dist[start] = 0;
        pq.offer(new State(start, 0));

        while (!pq.isEmpty()) {
            State current = pq.poll();

            // 더 짧은 거리가 이미 발견된 오래된 항목은 건너뜁니다.
            if (current.distance != dist[current.vertex]) {
                continue;
            }

            for (Edge edge : graph.get(current.vertex)) {
                // 거리 합산 시 long 범위를 넘는 경우를 방지합니다.
                if (current.distance > Long.MAX_VALUE - edge.weight) {
                    continue;
                }

                long nextDistance = current.distance + edge.weight;

                if (nextDistance < dist[edge.to]) {
                    dist[edge.to] = nextDistance;
                    pq.offer(new State(edge.to, nextDistance));
                }
            }
        }

        return dist;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br =
                new BufferedReader(new InputStreamReader(System.in));

        StringTokenizer st = new StringTokenizer(br.readLine());
        int v = Integer.parseInt(st.nextToken());
        int e = Integer.parseInt(st.nextToken());

        int start = Integer.parseInt(br.readLine().trim());

        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i <= v; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            st = new StringTokenizer(br.readLine());
            int from = Integer.parseInt(st.nextToken());
            int to = Integer.parseInt(st.nextToken());
            long weight = Long.parseLong(st.nextToken());

            if (weight < 0) {
                throw new IllegalArgumentException("음수 가중치는 사용할 수 없습니다.");
            }

            graph.get(from).add(new Edge(to, weight));

            // 무방향 그래프라면 아래 줄도 추가합니다.
            // graph.get(to).add(new Edge(from, weight));
        }

        long[] dist = dijkstra(graph, start);

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= v; i++) {
            if (dist[i] == INF) {
                sb.append("INF");
            } else {
                sb.append(dist[i]);
            }
            sb.append('\n');
        }

        System.out.print(sb);
    }
}
```