# 1. 비트마스크
**정의**: 정수형 데이터의 각 비트를 하나의 상태값처럼 사용하여 데이터를 효율적으로 표현하고 처리하는 기법

## 1.1. 비트마스크 특징
### 1.1.1. 비트연산자

| 연산자  | 이름          | 의미             |
| ---- | ----------- | -------------- |
| `&`  | AND         | 둘 다 1이면 1      |
| \|   | OR          | 둘 중 하나라도 1이면 1 |
| `^`  | XOR         | 서로 다르면 1       |
| `~`  | NOT         | 비트 반전          |
| `<<` | Left Shift  | 비트를 왼쪽으로 이동    |
| `>>` | Right Shift | 비트를 오른쪽으로 이동   |
### 1.2. 비트마스크 장단점
**장점**
1. 메모리 절약
	- 비트마스크는 정수 내부의 각 비트를 하나의 상태값(true/false)처럼 사용하므로 메모리 사용량이 감소함
2. 빠른 연산
	- 비트연산이기에 CPU 처리속도가 매우 빠름
3. 상태 관리의 간결함
	- 여러 상태를 하나의 변수에 통합하여 관리

**단점**
1. 가독성 부족
2. 디버깅 어려움
3. 제한된 크기
	- Int 형은 32개, Long 형은 64개의 상태만 담을 수 있음

## 1.2. 비트마스크 활용
### 1.2.1. Shift 연산과 기준값 설정
- int값을 비트단위로 값을 설정하는 2가지 방식
	1. Shift 연산 사용 (`1 << n`)
	2. 이진수 리터럴(Binary Literal) 사용 (`0b`)

```java
// Shift 연산 사용
static final int MON = 1<<0;
// 이진수 리터럴 사용
static final int TUE = 0b00000010;
static final int WED = 1 << 2;  
static final int THU = 1 << 3;  
static final int FRI = 1 << 4;  
static final int SAT = 1 << 5;  
static final int SUN = 1 << 6;
```

### 1.2.2. | 연산과 상태값 부여
- 상태값을 부여할때 `|=` 연산 주로 사용
```java
int workDay = 0;

workDay |= MON;
workDay |= WED;
workDay |= FRI;

System.out.println(  
        Integer.toBinaryString(workDay)  
);

// 10101 (10진수로 21) 값 출력
```


### 1.2.3. & 연산과 상태값 검사
- 상태값 검사시 `&` 연산 주로 사용
```java
boolean isWorking = (workDay & TUE) != 0;
```