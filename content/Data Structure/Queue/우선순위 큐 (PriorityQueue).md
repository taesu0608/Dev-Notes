- [https://yoongrammer.tistory.com/81](https://innovation123.tistory.com/112)
# 1. 우선순위 큐 (PriorityQueue)
- 우선순위 큐는 우선순위에 따라 높은 데이터가 출력되는 자료구조

## 1.1. 우선순위 큐 특징
1. 모든 항목에는 우선순위 존재
2. 우선 순위가 높은 요소는 우선 순위가 낮은 요소보다 먼저 queue에서 제외
3. 두 요소의 우선 순위가 같으면 queue의 순서에 따라 제공

# 2. PriorityQueue 클래스
## 2.1. 기본 생성
```java
PriorityQueue<Integer> queue = new PriorityQueue<>();
```
- 기본 정렬 방법(오름차순)을 따른다.

## 2.2. 커스텀 클래스
```java
PriorityQueue<Node> pq = new PriorityQueue<>(
    (a, b) -> Integer.compare(a.distance, b.distance)
);
```