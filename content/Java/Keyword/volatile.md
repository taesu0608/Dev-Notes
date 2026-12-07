# 1. volatile
- 사전적 의미: 휘발성 물질

## 1.1. volatile 필요성

### 1.1.1. 메모리 구조
https://ttl-blog.tistory.com/238
![[Pasted image 20261203054529.png|467]]
- **Thread (스레드)**: 프로그램의 명령어를 실행하는 흐름. 운영체제가 실행할 스레드를 코어에 배정함
- **Core (코어)**: 명령어를 해석하고 연산을 수행하는 CPU 내부의 실행 장치. 메모리의 명령어나 데이터가 필요하면 캐시를 통해 읽음. 캐시에 있으면 바로 가져오고, 없으면 하위 캐시나 RAM에서 가져와 캐시에 채움. 연산에 필요한 값은 레지스터에 올려 사용함
- **CPU Registers (CPU 레지스터)**: 코어가 명령어를 실행할 때 사용하는 값을 담는 저장 공간. 연산에 필요한 값, 중간 결과, 다음 명령어의 위치 등을 저장함
- **CPU**: 명령어를 실행하는 프로세서.
- **L1 Cache**: 코어에 가장 가깝고 빠른 캐시. 코어가 사용할 명령어와 데이터를 보관함
- **L2 Cache**: 보통 L1보다 크고 느린 캐시. L1에 없는 데이터를 여기서 찾을 수 있음
- **L3 Cache**: 보통 L2보다 크고 느리며 여러 코어가 공유하는 캐시. RAM 접근을 줄여줌
- **Main RAM (주 메모리)** — 실행 중인 프로그램의 코드와 데이터를 보관하는 메모리. JVM의 힙과 스택도 실행 중에 RAM을 사용함
- **Cache Coherence (캐시 일관성)** — 여러 코어의 캐시에 같은 메모리 위치의 사본이 있을 때, 한 코어가 값을 쓰면 다른 코어가 오래된 사본을 계속 사용하지 않도록 관리하는 메커니즘
### 1.1.2. CPU Cache
- CPU 캐시(CPU Cache)는 L1, L2, L3 Cache 모두를 말함
- 같은 데이터를 다시 사용할 때 메인 메모리(RAM)에 접근하는 횟수를 줄이기 위해, 해당 데이터를 CPU 캐시에 저장함
## 1.2. volatile의 잘못된 오해

### 1.2.1. 잘못된 오해
#### CPU 캐시 불일치로 설명하는 메모리 가시성 문제
> 대부분의 글들은 메모리 가시성 문제의 원인을, CPU 코어별 캐시 사본의 불일치로 설명함
> 여러 스레드가 같은 변수를 사용하더라도, 한 스레드가 실행되는 코어에서 값을 변경했을 때 다른 코어의 캐시 사본이 갱신되지 않으면, 다른 스레드는 변경 전 값을 계속 읽을 수 있다고 봄

#### 올바른 메모리 가시성
- https://stackoverflow.com/questions/36853986/does-java-volatile-prevent-caching-or-enforce-write-through-caching
한 스레드가 공유 변수에 쓰고 다른 스레드가 같은 변수를 읽을 때, 두 동작 사이에 적절한 `happens-before` 관계가 없으면 Java 메모리 모델은 읽는 스레드가 변경된 값을 관찰한다고 보장하지 않음
- 예를 들어 반복문에서 일반 필드를 읽는 코드는 JIT가 필드를 한 번만 읽고 그 값을 재사용하도록 최적화할 수 있음. 이 경우 코어 간 캐시 일관성이 유지되더라도, 읽는 스레드가 공유 필드를 다시 읽지 않으므로 다른 스레드의 변경을 관찰하지 못할 수 있음

####  CPU 캐시 불일치로 설명하는 volatile 사용
> 많은 글들은 `volatile` 사용 시, `volatile` 변수가 더 이상 CPU Cache가 아닌 Main Memory에 직접 값을 수정하기 때문에 서로 다른 여러 쓰레드가 해당 변수의 가시성을 가지게 된다고 서술한다

### 1.2.2. volatile 사용시 happens - before 관계로 인해 가시성이 보장된다
- [[JMM (Java Memory Model)#Happens-Before 관계가 발생하는 경우|Happens-Before 성립 규칙]] 을 통해 다양한 `happens - before` 관계 성립을 확인 가능

> 아래의 예시를 확인하면 volatile이 MM로 flush하여 스레드 간 특정한 변수의 가시성을 확보한다는 것이 개소리라는 것을 직관할 수 있다.


#### Ex) `volatile` 쓰기 순서에 따른 일반 필드의 가시성
```java
public class Volatile2 {  
    private int value = 0;  
    private volatile boolean ready = false;  
  
    public static void main(String[] args) throws InterruptedException {  
        new Volatile2().runExperiment("실험군", true);  
        new Volatile2().runExperiment("대조군", false);  
    }  
  
    private void runExperiment(String label, boolean writeValueFirst)  
            throws InterruptedException {  
        Thread reader = new Thread(() -> {  
            while (!ready) {  
                Thread.onSpinWait();  
            }  
            System.out.println(label + " → " + value);  
        });  
  
        reader.start();  
  
        if (writeValueFirst) {  
            value = 42;  
            ready = true;  
        } else {  
            ready = true;  
            Thread.sleep(1_000);  
            value = 42;  
        }  
  
        reader.join();  
    }  
}
```
- 예상 결과: `실험군 → 42`, `대조군 → 0`

## 1.3. volatile

### 1.3.1. happens-before 규칙
- `volatile` 변수에 대한 쓰기는 동기화 순서상 그 뒤에 오는 **같은 변수의 모든 읽기**에 happens-before 관계를 가짐
- [[JMM (Java Memory Model)#Happens-Before 관계가 발생하는 경우|Happens-Before 성립 규칙]]

### 1.3.2. volatile이 가시성을 확보하는 방식

1. **JIT의 읽기 최적화 제한**: 반복문에서 일반 필드를 읽을 때 JIT는 한 번 읽은 값을 레지스터에 두고 재사용할 수 있음. `volatile` 읽기는 반복되는 읽기를 이전에 읽은 값의 재사용으로 대체할 수 없음
2. **CPU 캐시 일관성**: 한 코어가 캐시 라인을 수정하면 다른 코어의 이전 복사본이 무효화될 수 있음. 읽는 코어는 같은 주소의 수정된 값을 다른 코어의 캐시에서 받을 수 있으므로 RAM에 먼저 기록할 필요가 없음
3. **메모리 접근 순서 보장**: JVM은 JIT의 재정렬을 제한하고, CPU가 기본으로 보장하는 순서를 활용하거나 필요한 곳에 메모리 배리어를 사용함. 이로써 쓰는 쪽의 앞선 일반 필드 쓰기가 `volatile` 쓰기보다 먼저 관찰되고, 읽는 쪽의 뒤따르는 일반 필드 읽기가 `volatile` 읽기보다 먼저 수행된 것처럼 관찰되는 일을 막음
