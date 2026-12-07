# 1. 스레드 (Thread)

**정의**: 프로세스 안에서 코드를 수행하는 **독립적인 실행 흐름**
- Java에서 `Thread` 객체는 이 실행 흐름을 나타내며 시작, 종료 대기, 인터럽트 요청에 사용함

## 1.1. 프로세스와 스레드

| 구분             | 의미                                                           |
| -------------- | ------------------------------------------------------------ |
| 프로세스 (Process) | 실행 중인 프로그램의 인스턴스. 운영체제가 주소 공간과 자원을 관리함                       |
| 스레드 (Thread)   | 프로세스 내 실행 흐름. 각 스레드는 자신만의 호출 스택을 가지며 같은 프로세스의 힙 객체를 공유할 수 있음 |
- `main()`은 `main` 스레드에서 실행되며, 다른 스레드를 시작하면 두 실행 흐름이 동시적으로 진행될 수 있음
- 공유 객체를 두 스레드가 읽고 쓰면, 어떤 쓰기를 읽을 수 있는지는 [[Java/JMM/JMM (Java Memory Model)|Java 메모리 모델]]의 동기화 규칙을 따름

## 1.2. 스레드 객체 생성

`new Thread(...)`로 스레드 객체를 만들고, `start()`로 해당 스레드의 실행을 요청함

| 생성자 | 전달하는 내용 |
| --- | --- |
| `Thread()` | 기본 이름으로 스레드 객체 생성 |
| `Thread(String name)` | 스레드 이름 지정 |
| `Thread(Runnable target)` | 스레드에서 수행할 작업 지정 |
| `Thread(Runnable target, String name)` | 작업과 스레드 이름을 함께 지정 |

### 1.2.1. Thread 상속
- 하위 클래스가 `run()`을 오버라이드하여 실행할 코드를 정의

```java
class WorkerThread extends Thread {
    WorkerThread(String name) {
        super(name);
    }

    @Override
    public void run() {
        System.out.println(getName());
    }
}

// main() 내부
new WorkerThread("worker").start();
```

### 1.2.2. Runnable 구현
- `Runnable` 객체가 **실행할 작업**을 정의하고, `Thread` 객체가 **그 작업의 실행 흐름**을 관리함

```java
class MyTask implements Runnable {
    @Override
    public void run() {
        System.out.println(Thread.currentThread().getName());
    }
}

// main() 내부
MyTask task = new MyTask();
Thread worker = new Thread(task, "worker");
worker.start();
```
- 두 예제에서 예상하는 출력은 `worker`
- `new Thread(task, "worker")`에서 `task`는 실행할 작업이며 `"worker"`는 스레드 이름
- `Runnable`을 구현하는 클래스는 필요에 따라 다른 클래스를 상속할 수 있음

## 1.3. 주요 메서드

| 반환 타입과 메서드 | 동작 |
| --- | --- |
| `void start()` | 대상 스레드가 별도의 실행 흐름에서 `run()`을 실행하도록 요청. 같은 스레드는 한 번만 시작 가능 |
| `void run()` | 작업을 수행. 위 예제에서 직접 호출하면 호출한 스레드가 그 자리에서 실행함 |
| `void join()` | 호출한 스레드가 대상 스레드의 종료를 기다림. 위 방식으로 만든 스레드가 시작 전이면 즉시 반환 |
| `void join(long millis)` | 호출한 스레드가 지정 시간까지 대상의 종료를 기다림. `0`은 시간 제한 없이 대기 |
| `static void sleep(long millis)` | 현재 스레드를 지정한 시간 동안 일시 정지. 단위는 밀리초 |
| `static void yield()` | 현재 스레드가 실행 기회를 양보할 의사가 있음을 스케줄러에 알림. 스케줄러는 힌트를 무시할 수 있음 |
| `void interrupt()` | 대상 스레드에 인터럽트 요청. 대상이 `sleep()`, `wait()`, `join()`으로 대기 중이면 해당 대기에서 `InterruptedException`이 발생하고 인터럽트 상태가 지워짐 |
| `boolean isInterrupted()` | 대상 스레드의 인터럽트 상태를 읽음. 상태는 유지됨 |
| `static boolean interrupted()` | 현재 스레드의 인터럽트 상태를 읽고 지움 |
| `static Thread currentThread()` | 현재 코드를 실행 중인 스레드 객체를 반환 |
| `boolean isAlive()` / `Thread.State getState()` | 시작 후 종료 전인지 확인하거나, 관찰 시점의 스레드 상태를 조회 |
| `String getName()` / `void setName(String name)` | 이름을 읽거나 변경 |
| `long threadId()` / `long getId()` | 스레드 식별자를 반환. `threadId()`는 Java 19부터 제공되며 `getId()`는 Java 19부터 사용 중단 권고 |
| `int getPriority()` / `void setPriority(int priority)` | 스레드 우선순위를 조회하거나 설정. 위 방식으로 만든 플랫폼 스레드의 우선순위 범위는 1~10 |
| `boolean isDaemon()` / `void setDaemon(boolean on)` | 데몬 여부를 확인하거나 설정. 위 방식으로 만든 스레드는 시작 전에 설정 |
| `ThreadGroup getThreadGroup()` / `String toString()` | 스레드 그룹이나 스레드 객체의 문자열 표현을 반환 |
#### Cf) main 스레드
- Java 프로그램을 시작할 때 진입점인 `main()` 메서드 호출 시 `main` 스레드 실행됨

### 1.3.1. start()
- 호출한 스레드가 대상 스레드의 실행을 요청하면, 대상 스레드가 `run()`을 수행함

```java
Thread worker = new Thread(() -> {
    System.out.println(Thread.currentThread().getName());
}, "worker");

worker.start();
System.out.println("main 계속 실행");
```

- `worker` 스레드가 `worker`를 출력하고, `main`이 `main 계속 실행`을 출력함
- `start()` 이후 두 스레드가 각각 진행하므로 두 줄의 출력 순서는 달라질 수 있음

### 1.3.2. run()
- `run()` 호출 시 현재 스레드에서 정의된 작업 실행
	- 호출한 스레드가 일반 메서드처럼 그 자리에서 작업을 수행
	- `start()` = 스레드 생성 + `run()`
```java
Thread worker = new Thread(() -> {
    System.out.println(Thread.currentThread().getName());
}, "worker");

worker.run();
System.out.println("run 호출 끝");
```
- `main()` 안에서 실행하면 `main`을 먼저 출력하고, `run()`이 반환한 뒤 `run 호출 끝`을 출력함
- `"worker"`는 생성한 `Thread` 객체의 이름이고, `Thread.currentThread()`는 현재 코드를 실행 중인 `main` 스레드를 반환함

### 1.3.3. join()
- `worker.join()`을 호출하면 호출한 스레드가 `worker`의 종료를 기다림

```java
int[] result = {0};
Thread worker = new Thread(() -> result[0] = 42);

worker.start();
worker.join();
System.out.println(result[0]); // 42
```
- `worker`가 아직 실행 중이면 `main`이 대기
- `worker`의 `result[0] = 42`가 `join()`의 정상 반환에 선행하므로, `main`은 다음 줄에서 `42` 출력

### 1.3.4. interrupt()
- `worker.interrupt()`는 `worker`에 인터럽트를 요청함
- `interrupt()`는 대상 스레드에 인터럽트를 요청하며, **요청에 대한 대응**은 대상 스레드가 실행하는 코드에 따름
```java
Thread worker = new Thread(() -> {
    long count = 0;
    while (!Thread.currentThread().isInterrupted()) {
        count++;
    }
    System.out.println("반복 종료, 횟수 = " + count);
});

worker.start();
worker.interrupt();
```
- `main`은 `worker.interrupt()`를 호출하고, `worker`는 `isInterrupted()`가 `true`를 반환하면 반복문을 끝냄
- 첫 조건 검사 전에 요청이 도착하면 반복문 본문을 한 번도 실행하지 않고 `반복 종료, 횟수 = 0`을 출력할 수 있음

