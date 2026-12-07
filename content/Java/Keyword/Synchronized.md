# 1. synchronized
**정의**: 여러 스레드가 공유 자원에 접근할 때, **같은 락(Lock)을 사용하는 임계 영역을 한 번에 하나의 스레드만 실행하도록 제어**하는 Java 키워드

## 1.1. 사용 목적
- **상호 배제(Mutual Exclusion)**: 공유 데이터를 변경하는 작업 사이에 다른 스레드가 개입하는 것을 방지
- **가시성(Visibility)**: 락 해제 전 변경한 내용을 이후 같은 락을 획득한 스레드가 볼 수 있도록 보장
- 여러 단계로 구성된 작업을 같은 락을 사용하는 스레드에 대해 하나의 작업처럼 보호

### Cf) 멀티스레드와 동시성
- **멀티스레드**: 여러 스레드로 작업을 나누어 실행하는 방식
- **동시성**: 여러 작업이 겹쳐 진행되는 성질
- 멀티스레드는 동시성을 구현하는 방법 중 하나
- `synchronized`는 공유 자원 접근을 조정하기 위한 수단
    - 여러 스레드를 생성하거나 병렬 실행시키는 기능 X

---
# 2. 동작 원리
- Java 객체의 **모니터 락(Monitor Lock)** 을 사용
- 락을 획득한 스레드만 해당 [[임계구역|임계 영역]] 실행 가능

## 2.1. 실행 과정
1. `synchronized` 영역 진입 전 지정된 객체의 락 획득 시도
2. 다른 스레드가 같은 락을 가지고 있으면 대기
3. 락 획득 후 내부 코드 실행
4. 영역을 벗어나면 락 자동 해제
    - 정상 종료, `return`, 예외 발생 시에도 해제

```text
스레드 A → 락 획득 → 임계 영역 실행 → 락 해제
스레드 B → 같은 락 대기 ──────────→ 락 획득 → 실행
```

## 2.2. 락과 공유 데이터의 관계
- **같은 객체의 락을 사용해야 서로의 실행을 제어 가능**
- 서로 다른 객체의 락을 사용하면 동시에 실행 가능
- 락을 획득해도 객체 전체의 접근이 자동으로 차단되는 것은 아님
    - 같은 락을 획득하지 않는 코드는 계속 실행 가능
    - 보호할 데이터의 읽기·쓰기 모두 일관된 동기화 방식 적용 필요

---
# 3. 사용 방법

| 사용 위치 | 락 대상 | 보호 범위 |
|---|---|---|
| 인스턴스 메서드 | 현재 객체 `this` | 메서드 전체 |
| `static` 메서드 | 해당 클래스의 `Class` 객체 | 메서드 전체 |
| 블록 | 괄호 안에 지정한 객체 | 블록 내부 |

## 3.1. 인스턴스 메서드
```java
class Counter {
    private int count;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}
```
- **락 대상: `this`**
- 같은 `Counter` 객체의 두 메서드는 같은 락 사용
- 서로 다른 `Counter` 객체는 서로 다른 락 사용

## 3.2. static 메서드
```java
class SharedCounter {
    private static int count;

    public static synchronized void increment() {
        count++;
    }

    public static synchronized int getCount() {
        return count;
    }
}
```
- **락 대상: `SharedCounter.class`**
- 인스턴스 생성 여부와 관계없이 같은 클래스의 락 사용
- 인스턴스 메서드의 `this` 락과는 별개

## 3.3. synchronized 블록
```java
class Counter {
    private final Object lock = new Object();
    private int count;

    public void increment() {
        synchronized (lock) {
            count++;
        }
    }

    public int getCount() {
        synchronized (lock) {
            return count;
        }
    }
}
```
- **락 대상: `lock`이 참조하는 객체**
- 필요한 코드만 임계 영역으로 지정 가능
- `private final` 락 객체 사용
    - `private`: 외부 코드의 직접적인 락 사용 제한
    - `final`: 락 참조가 다른 객체로 바뀌는 것을 방지

---
# 4. 동기화가 필요한 이유

## 4.1. count++의 실행 과정
`count++`는 한 줄이지만 여러 단계로 구성된 연산

```text
1. count 값 읽기
2. 읽은 값에 1 더하기
3. 계산 결과를 count에 저장
```

### 동기화가 없는 경우
```text
초기 count = 0

스레드 A: 0 읽기
스레드 B: 0 읽기
스레드 A: 1 저장
스레드 B: 1 저장

예상 결과: 2
실제 결과: 1
```
- 두 스레드가 같은 값을 읽어 증가 결과 하나가 사라짐
- 같은 락으로 전체 증가 과정을 보호하면 이러한 경쟁 조건 방지 가능

## 4.2. 개별 연산과 복합 연산
- 개별 메서드의 스레드 안전성 ≠ 여러 메서드를 묶은 전체 과정의 원자성
- 조건 확인과 변경을 함께 보호해야 한다면 하나의 임계 영역으로 묶음

```java
synchronized (lock) {
    if (!set.contains("A")) {
        set.add("A");
        // 추가와 함께 보호해야 하는 공유 상태 변경
    }
}
```
- 관련된 다른 접근도 **같은 락 사용 필요**
- 예외 발생 시 이미 변경한 데이터를 되돌리는 기능은 없음

---
# 5. 특징 및 주의점

## 5.1. 재진입 가능 (Reentrant)
- 락을 가진 스레드는 같은 락을 다시 획득 가능
- 같은 객체의 `synchronized` 메서드에서 다른 `synchronized` 메서드 호출 가능

## 5.2. 대기 비용
- 락을 획득하지 못한 스레드는 대기
- 임계 영역이 길수록 다른 스레드의 대기 시간 증가
- 네트워크 요청 등 오래 걸리는 작업은 필요성을 검토하여 임계 영역 최소화

## 5.3. 교착 상태 (Deadlock)
- 서로 상대가 가진 락을 기다려 진행하지 못하는 상태

```text
스레드 A: lock1 보유 → lock2 대기
스레드 B: lock2 보유 → lock1 대기
```
- 여러 락이 필요하면 스레드 간 **락 획득 순서 통일**
- 락 획득 순서나 대기 스레드의 공정성은 보장하지 않음

### Cf) volatile과의 차이

| 구분 | synchronized | volatile |
|---|---|---|
| 적용 대상 | 메서드·블록 | 필드 |
| 가시성 | 같은 락 사용 시 보장 | 해당 필드의 읽기·쓰기에서 보장 |
| 상호 배제 | 제공 | 제공 X |
| `count++` 보호 | 전체 연산을 감싸면 가능 | 불가 |

---
# 6. 동기화 컬렉션과의 관계
```java
Set<String> set =
        Collections.synchronizedSet(new HashSet<>());
```
- 반환된 Set을 통한 개별 메서드 호출은 동기화됨
- **순회나 여러 메서드를 묶은 작업은 추가 동기화 필요**

```java
synchronized (set) {
    for (String value : set) {
        System.out.println(value);
    }
}
```
- 반환된 `set` 객체를 락으로 사용
- 다른 스레드도 반환된 동기화 Set을 통해 접근해야 함
- 내부 원본 `HashSet`에 직접 접근하여 동기화를 우회하면 안전성 보장 X

---
관련 문서
- [[임계구역]]
- [[Set]]
- [[Cf) ConcurrentHashMap.newKeySet() vs Collections.synchronizedSet - 동시성 환경에서의 Set 선택]]
