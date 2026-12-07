# 1. 자바 메모리 모델 (Java Memory Model)
- **정의**: 메모리 모델은 프로그램의 실행 방식과 메모리 접근 규칙을 정의
- 멀티 스레드 환경에서 변수의 값을 어떻게 읽고 쓰는지, 동기화를 어떻게 수행하는지를 규정

## 1.1. 명령어 재정렬 (Instruction Reorder)
- https://velog.io/@hellomatia/%EC%9E%90%EB%B0%94-%EB%8F%99%EC%8B%9C%EC%84%B1%EC%9D%98-%EA%B7%9C%EC%B9%99-Java-Memory-Model-JMM
**정의**: 컴파일러나 CPU가 메모리 읽기·쓰기의 **실행 순서 또는 다른 스레드에서 관측되는 순서**를 프로그램에 적힌 순서와 다르게 만드는 현상


## 1.2. 메모리 가시성 (Memory Visibility)
### 1.2.1. Happens - Before 관계
**정의**: Java 메모리 모델(JMM)이 정의하는 동작 사이의 논리적 선행 관계로, 동작의 순서와 메모리 가시성을 판단하는 기준
- Ex) A happens - before B
	- A가 B에 선행한다
	- B는 A를 볼 수 있다
		- Ex) A가 쓰기 작업이고, B가 읽기 작업인 경우에 B는 A의 작업 결과를 볼 수 있다

#### Happens-Before 관계가 발생하는 경우
- https://madeprogame.tistory.com/390
- [[Java/Library/Thread/스레드 (Thread)#1.3. 주요 메서드|스레드 주요 메서드]]
1. 프로그램 순서 규칙
	- 단일 스레드 내에서, 프로그램의 순서대로 작성된 모든 명령문 
2. `volatile` 변수 규칙
	- 한 스레드에서 `volatile` 변수에 대한 쓰기 작업은 해당 변수를 읽는 모든 스레드에 보이도록 함
	- `volatile` 변수에 대한 쓰기 작업은 그 변수를 읽는 작업보다 `happens-before` 관계를 형성함
3. 스레드 시작 규칙
	- `Thread.start()` 에 관한 사용 규칙
	- `start()` 호출 전에 수행된 모든 작업은 새로운 스레드가 시작된 후의 작업보다 `happens-before`관계를 가진다
4. 스레드 종료 규칙
	- `Thread.join()` 에 관한 규칙
	- 한 스레드에서 `Thread.join()` 호출시, join 대상 스레드의 모든 작업은 `join()`이 반환된 후의 작업보다` happens-before` 관계를 가짐
5. 인터럽트 규칙
	- 대상 스레드에 대한 `interrupt()` 호출은 그 인터럽트의 발생을 감지한 동작에 `happens-before` 관계를 가짐
6. 객체 생성 규칙
	- 객체의 생성자는 객체가 완전히 생성된 후에만 다른 스레드에 의해 참조될 수 있도록 보장
7. 모니터 락 규칙
	- 한 스레드에서 `synchronized` 블록을 종료한 후, 그 모니터 락을 얻는 모든 스레드는 해당 블록 내의 모든 작업을 볼 수 있음
8. 전이 규칙 (Transitivity Rule)
	- A 가 B 보다 선행(`happens-before`)되고, B 가 C 보다 선행(`happens-before`)되면, A는 C 보다 선행(`happens-before`)됨