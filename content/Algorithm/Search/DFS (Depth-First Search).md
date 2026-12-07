- https://gmlwjd9405.github.io/2018/08/14/algorithm-dfs.html
# 1.깊이 우선 탐색(DFS, Depth-First Search)
**정의**: 그래프 또는 트리 구조에서 한 경로를 따라 가능한 깊게 탐색한 후, 진행 불가 시 이전 분기점으로 되돌아가 다른 경로를 탐색하는 알고리즘
## 1.1. 탐색 방법
![[Pasted image 20260313230635.png]]
1. 시작 노드를 방문
	- 방문한 노드를 방문처리
2. 현재 노드와 인접한 노드 중 방문하지 않는 노드가 있다면 그 노드로 이동
3. 이동한 노드를 시작 노드로 하여 위의 과정 반복
4. 더 이상 방문가능한 노드가 없을 시, 이전 노드로 돌아감
5. 되돌아간 노드 중 아직 방문하지 않은 인접노드가 있다면 해당 노드 탐색
6. 모든 노드 방문시, 탐색 종료

**Backtracking**: 조건에 부합하지 않으면, 탐색은 중단하고 되돌아오는 기법
- DFS 내의 백트래킹 조건: 탐색하지 않는 인접노드가 없는 경우 백트래킹

## 1.2. DFS(Depth-First Search)의 특징
- **LIFO(Last In, First Out)** 구조를 활용하여 가장 최근에 탐색한 경로부터 되돌아옴
- 자주 사용하는 구현 방법
  1. [[재귀 함수(Recursive Function)]]
  2. 명시적 스택
- 재귀 함수도 내부적으로 **함수의 호출 스택(Call Stack)** 을 사용
	- 따라서 재귀와 명시적 스택 모두 스택 구조를 활용하며, 스택을 직접 관리하는지에 차이가 있음

### 1.2.1. 호출 스택을 활용한 재귀 DFS
- 정점 번호를 인자로 전달하여 다음 정점을 재귀 호출
- 호출된 함수가 종료되면 이전 함수의 실행 위치로 돌아와 다음 이웃을 탐색

```java
class RecursiveDfsExample {
    // graph[정점 번호] = 연결된 다음 정점들
    static int[][] graph = {{}, {2, 3}, {4}, {}, {}};
    static boolean[] visited = new boolean[5];

    static void dfs(int node) {
        visited[node] = true;
        System.out.print(node + " ");

        for (int next : graph[node]) {
            if (!visited[next]) {
                dfs(next);
            }
        }
    }

    public static void main(String[] args) {
        dfs(1); // 1 2 4 3
    }
}
```

#### 호출 스택의 흐름
```text
호출: dfs(1) → dfs(2) → dfs(4)
복귀: dfs(4) 종료 → dfs(2) 종료 → dfs(1)로 복귀
호출: dfs(1)에서 다음 이웃인 dfs(3) 호출
복귀: dfs(3) 종료 → dfs(1) 종료
```

- dfs(2)를 호출한 동안 dfs(1)의 반복문은 대기
- dfs(2)가 끝나야 dfs(1)의 반복문이 이어져 dfs(3)을 호출

### 1.2.2. 노드 객체를 통한 재귀 DFS
- 정점 번호 대신 **Node 객체**를 인자로 전달
- 노드가 값, 방문 여부, 연결된 노드 목록을 직접 보관
- 1.2.1과 같은 재귀 방식이며, 그래프를 표현하는 방법만 다름

```java
import java.util.ArrayList;
import java.util.List;

class NodeDfsExample {
    static class Node {
        int value;
        boolean visited;
        List<Node> adjacent = new ArrayList<>();

        Node(int value) {
            this.value = value;
        }
    }

    static void dfs(Node node) {
        node.visited = true;
        System.out.print(node.value + " ");

        for (Node next : node.adjacent) {
            if (!next.visited) {
                dfs(next);
            }
        }
    }

    public static void main(String[] args) {
        Node a = new Node(1);
        Node b = new Node(2);
        Node c = new Node(3);
        Node d = new Node(4);

        a.adjacent.add(b);
        a.adjacent.add(c);
        b.adjacent.add(d);

        dfs(a); // 1 2 4 3
    }
}
```

### 1.2.3. 명시적 스택을 활용한 DFS
- 재귀 호출 대신 직접 스택에 정점을 넣고 꺼내며 탐색
- push(): 스택에 추가 / pop(): 가장 최근에 넣은 정점을 꺼냄
- Java에서는 ArrayDeque를 스택으로 사용 가능

```java
import java.util.ArrayDeque;
import java.util.Deque;

class StackDfsExample {
    public static void main(String[] args) {
        int[][] graph = {{}, {2, 3}, {4}, {}, {}};
        boolean[] visited = new boolean[5];
        Deque<Integer> stack = new ArrayDeque<>();

        stack.push(1);

        while (!stack.isEmpty()) {
            int node = stack.pop();
            if (visited[node]) continue;

            visited[node] = true;
            System.out.print(node + " ");

            // 먼저 방문할 이웃이 먼저 나오도록 역순으로 넣음
            for (int i = graph[node].length - 1; i >= 0; i--) {
                int next = graph[node][i];
                if (!visited[next]) {
                    stack.push(next);
                }
            }
        }
        // 출력: 1 2 4 3
    }
}
```

#### 스택의 흐름
오른쪽이 스택의 맨 위(top).

```text
[1]       → 1을 꺼내 방문, 3과 2 순서로 추가
[3, 2]    → 2를 꺼내 방문, 4 추가
[3, 4]    → 4를 꺼내 방문
[3]       → 3을 꺼내 방문
[]        → 종료
```

### Cf) 예시의 방문 처리
- 예시는 부모에서 자식으로 연결한 단순한 구조
- 일반 그래프에서는 사이클이나 여러 경로로 같은 정점에 도달할 수 있어 visited로 중복 방문을 방지
- 스택 예시는 꺼낼 때 방문 처리하므로 같은 정점이 여러 번 쌓일 수 있지만, 이미 방문한 정점은 건너뜀
- 시작 정점에서 도달할 수 있는 정점의 탐색이 끝나면 종료