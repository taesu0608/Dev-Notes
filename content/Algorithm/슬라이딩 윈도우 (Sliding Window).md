# 1. 슬라이딩 윈도우(Sliding Window)
**정의**: 슬라이딩 윈도우는 배열이나 문자열 같은 연속된 구간을 다룰 때, 구간의 시작점과 끝점의 `index`를 이동시키며 원하는 조건에 부합하는 부분을 찾는 알고리즘
- 창(window)이 왼쪽에서 오른쪽으로 미끄러지듯(sliding) 탐색
**목적**: 이전 구간의 정보를 활용하여 다음 구간을 연산하기 위함

## 1.1. 슬라이딩 윈도우 휴리스틱
### 1.1.1. 인덱스 설정에서의 휴리스틱

슬라이딩 윈도우를 설계하다 보면 습관적으로 `left`, `right`를 선언하고, 두 포인터의 이동 조건부터 정하는 경우가 있다. 그러나 전체 탐색의 기준을 정하지 않은 채 이동 규칙을 조합하면 종료 조건이 복잡해지기 쉽다. 이를 보완하려고 조건을 덧붙이다 보면, 경계 상황마다 코드를 반복해서 수정하게 된다.
먼저 **어떤 기준으로 모든 후보를 빠짐없이 확인할 것인지** 정하라. 그다음 각 후보를 처리하기 위한 포인터의 역할과 이동 조건을 설계하라.

슬라이딩 윈도우에서 포인터를 앞으로만 이동시키려면, **지나간 위치를 다시 확인하지 않아도 되는 근거**가 있어야 한다. 한 번 이동한 포인터를 되돌리기 어렵다는 구현상의 문제가 아니라, 제외한 후보를 다시 고려할 필요가 없다는 논리적 보장이 핵심이다.

현재 구간이 비어 있는지와 전체 탐색이 끝났는지도 구분하라. 구간이 잠시 비어도 이후에 확인할 원소는 남아 있을 수 있다.
이동 조건보다 탐색의 기준을 먼저 정하라. 무엇을 하나씩 확인하고, 어떤 후보를 제외하며, 언제 모든 후보의 처리가 끝나는지 설명할 수 있도록 구성하라.
# 2. 기본 구조
## 2.1. 고정 길이 슬라이딩 윈도우
- 윈도우 크기가 항상 일정함
- 단계별 구조는 다른 반복문으로 구현하는 것이 코드 명확성 향상
	1. 초기 윈도우 설정
	2. 동일 패턴 반복
### 2.1.1. Ex) 길이 `K`인 구간의 합
```java
int sum = 0;

// 처음 k개 합 (초기 윈도우 설정)
for (int i = 0; i < k; i++){
	sum += arr[i];
}

int max = sum;

// 동일 패턴 반복
for (int i = k; i < arr.length; i++) {
	sum += arr[i];
	sum -= arr[i - k];
	max = Math.max(max, sum);
} 
```

## 2.2. 투 포인터(Two Pointer)
**정의**: 투 포인터(Two Pointer)는 배열, 리스트, 문자열 등에서 두 개의 `index(pointer)`를 사용하여 문제를 해결하는 알고리즘 기법
### 2.2.1. 특징
- `(right, left)` 혹은 `(start, ent)` 라는 변수로 `index` 조작
	- `right`: 일반적으로 탐색 범위를 넓힘
	- `left`: 보통 조건을 복구하거나 범위를 줄임
### 2.2.2. Ex) 백준 no30804
- 서로 다른 과일 종류가 2개 이하인 가장 긴 연속 구간
```java
public class Main {
	public static void main(String[] args) throws IOException {  
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));  
  
		int n = Integer.parseInt(br.readLine());  
		int[] arr = new int[n];  
		int[] count = new int[10]; // 과일 번호 1~9  
  
		StringTokenizer st = new StringTokenizer(br.readLine());  
		for (int i = 0; i < n; i++) {  
		arr[i] = Integer.parseInt(st.nextToken());
		}  
				  
		int left = 0;  
		int kind = 0;  
		int max = 0;  
		  
		for (int right = 0; right < n; right++) {
			if (count[arr[right]] == 0) kind++; 
			count[arr[right]]++;  
			  
			// 입력된 과일의 수를 하나씩 줄여 1종을 삭제시킴
			while (kind > 2) {  
				count[arr[left]]--;  
				if (count[arr[left]] == 0) kind--;   
				left++;
			}
			  
			max = Math.max(max, right - left + 1);  
		}  
			  
		System.out.println(max);  
	}
}
```