https://inpa.tistory.com/entry/JAVA-%E2%98%95-JVM-%EB%82%B4%EB%B6%80-%EA%B5%AC%EC%A1%B0-%EB%A9%94%EB%AA%A8%EB%A6%AC-%EC%98%81%EC%97%AD-%EC%8B%AC%ED%99%94%ED%8E%B8
### Cf) 학습이유
1. JAVA에서 파생된 모던 언어(Kotlin,Scalar) 또한 JVM을 따름
JVM(Java Virtual Machine)
2. 자바 바이트 코드가 어떠한 처리를 거쳐 프로그램이 실행되는지 탐색
# 1. JVM 

![[Pasted image 20250520115718.png]]

## 1.1. JVM 동작순서
0. 자바 프로그램 실행시 JVM은 OS로부터 메모리를 할당받음
1. 컴파일 (`.java` > `.class`)
	 자바 바이트 코드(.class)파일 생성
		- 자바 바이트 코드 + 클래스 관련 메타데이터
		- 바이트 코드의 각 명령어는 1바이트 크기의 `Opcode`(연산코드)와 추가 피연산자로 구성
2. [[클래스 로더 (Class Loader)]]의 동적로딩(Dynamic Loading)
	- **로딩(Loading)**: `Class` 객체를 만듬
	- **링킹(Linking)**: 로딩된 클래스 검증(Verify), 참조 준비/해결(Prepare/Resolve)
	- i.e.) JVM 메모리 로드
3. 실행 엔진 (Execution Engine)
- JVM 메모리에 적재된 바이트 코드들을 명령어 단위로 하나씩 가져와 실행
	3.1. Runtime Data Area에 로딩 된 바이트 코드 해석
	3.2. Execution Engine에 의해 Garbage Collector의 작동과 Thread 동기화
	- 실행 엔진은 두가지 방식을 혼용
		- **인터프리터(Interpreter)**: 바이트 코드 명령어를 하나씩 읽어서 해석하고 실행
			- 단문의 실행은 빠르나, 전체적인 실행 속도가 느림
		- **JIT 컴파일러(Just-In-Time Compiler)**: 한번의 컴파일로 바이트 코드 전체를 네이티브 코드로 변환하여 이후에는 해석 없이 실행함

## 1.2. JVM 구현체
- https://mangkyu.tistory.com/301
### 1.2.1. Hotspot VM
- Java 1.3 부터 추가된 JVM 구현체
![[Pasted image 20261024165127.png|216]]
**C1**: 클라이언트 컴파일러(Client Compiler)
- 비교적 단순한 최적화를 적용하여 **컴파일 비용을 줄이고 초기 실행 성능을 빠르게 개선**
- 빠른 시작과 응답성이 중요한 Java 데스크톱 애플리케이션의 요구에 맞춰 설계됨
    - Java 데스크톱 앱 예시: IntelliJ IDEA, Eclipse
    - 이 애플리케이션들이 C1만 사용한다는 의미는 아님
**C2**: 서버 컴파일러(Server Compiler)
- 컴파일 비용은 상대적으로 크지만 **더 적극적인 최적화로 장기 실행 성능을 높이는 데 중점**
	- **Warm-up**: 프로그램 실행 초기에 실행 정보를 수집하고 JIT 컴파일, 최적화가 진행되는 과정
- 실행 중 수집한 프로파일링 정보를 최적화에 활용
- 장시간 실행되는 서버 애플리케이션의 요구에 맞춰 설계됨

### 1.2.2. 계층형 컴파일 (Tiered Complication)
![[Pasted image 20261025003520.png]]
- HotSpot Vm은 초기에 인터프리터를 사용하여 최적화 없이 코드를 실행
- 이후 각 메서드의 호출 여부를 주시하여 호출 정보를 추적
- 호출 정보가 임계값(Threshold)을 초과하면 C1 컴파일 요청
# 2. JVM 특징
#### JVM 구성요소

![[Pasted image 20260429154923.png]]
1. 클래스 로더 (Class Loader)
2. 실행 엔진 (Excution Engine)
	- 인터프리터 (Interpreter)
	-  JIT 컴파일러 (Just-in-Time)
	- 가비지 콜렉터 (Garbage collector)
3. 런타임 데이터 영역 (Runtime Data Area)
4. JNI (Native Method Interface)
5. 네이티브 메소드 라이브러리 (Native Method Library)
## 2.1. 클래스 로더 (Class Loader)
- 클래스 파일의 로딩 순서
	- Loading > Linking > Initialization
![[Pasted image 20260121195856.png]]
### 2.1.1. 클래스 로더 세부 동작
1. 로드(Loading): 클래스 파일을 가져와서 JVM의 메모리에 로드
2. 링크(Linking)
	- 검증(Verifying): 자버 언어 명세(Java Language Specification) 및 JVM 명세에 명시된 대로 구성되어 있는지 검사
	- 준비(preparing): 클래스가 필요로 하는 메모리 할당 (field, method, interface)
	- 분석(Resolving): 클래스의 상수 풀 내 모든 심볼릭 레퍼런스를 다이렉트 레퍼런스로 변경
3. 초기화: 클래스 변수들을 적절한 값으로 초기화
	 - [[Static]] 필드, Static [[초기화 블록]] 실행

**심볼릭 레퍼런스**: "java/lang/String" 등
**다이렉트 레퍼런스**: 실제 메모리 주소

# 2.2. 실행 엔진 (Execution Engine)
- 바이트 코드를 명령어 단위로 읽어서 실행
- 인터프리터(Interpreter), JIT 컴파일러(Just-In-Time Compiler)

### 2.2.1. 인터프리터 (Interpreter)
- 바이트 코드 명령어를 하나씩 읽어서 해석하고 바로 실행
- 전체적인 속도가 느림
	- 반복되는 메소드 또한 매번 해석하며 실행

### 2.2.2. JIT 컴파일러(Just-In-Time Compiler)
- 바이트 코드 전체를 컴파일하여 Native Code로 변경 후, 반복되는 메서드는 캐싱하여 실행
	- **네이티브 코드(Native Code)**: C, C++, 어셈블리어

## 2.3. 가비지 컬렉터 (Garbage Collector, GC)
- Heap 메모리 영역에는 더는 사용하지 않는 메모리를 자동을 회수
- 일반적으로 자동으로 실행됨(GC가 실행되는 시간은 정해져 있지 않음)
- Full GC시, GC를 제외한 모든 스레드가 중지됨
#### Cf) 수동으로 GC 실행은 System.gc() 메서드를 사용 가능

---
# 3. 런타임 데이터 영역 (Runtime Data Area)
- **정의**: 프로그램이 실행될 때 운영체제 또는 가상머신이 할당하는 메모리 공간들의 집합
![[Pasted image 20260429163718.png]]
## 3.1. Method Area
### 3.1.1. Runtime Constant Pool
 **런타임 상수 풀(Runtime Constant Pool)**: 클래스가 실행될 때 사용하는 상수/참조 정보 저장소
- **Constant Pool (상수 풀)**
	- 컴파일 된 `.class` 파일 내 존재
	- 문자열, 숫자, 클래스 이름, 메서드 이름, 필드 이름 등이 심볼 형태(이름)로 저장됨
- 해당 상수 풀을 JVM이 클래스 로딩 하면서 Runtime Data Areas 내 **런타임 상수 풀(Runtime Constant Pool)** 로 옮김
- 각 클래스/인터페이스의 런타임 상수 풀 존재
#### 역할
- 클래스 파일의 Constant Pool을 런타임에 적재한 영역
- 리터럴 값, 클래스/메서드/필드 참조 정보 저장
	- **리터럴(literal)**: 
- 동적 상수(String.intern 등) 관리
#### 생명 주기
- 클래스 로딩 시 생성
- 클래스 언로드 시 소멸
#### 스레드 공유
- 모든 스레드에서 공유

### 3.1.2. Method Area (Static Area)
메서드 영역(Method Area): **클래스 수준**의 메타데이터와 정적 정보를 저장하는 JVM 메모리 영역
- **클래스 메타데이터**: 클래스 이름, 부모 클래스, 인터페이스 정보, 접근 제어자 등
- **필드 정보**: 클래스 변수(`static` 변수), 필드 타입 및 접근 정보
- **메서드 정보**: 메서드 이름, 반환 타입, 매개변수, 바이트 코드
- **바이트 코드**: 각 메서드의 실제 실행 코드
- Runtime Constant Pool 포함: 각 클래스/인터페이스의 런타임 상수 풀의 물리적 저장장소

#### 역할
- 클래스 구조 및 실행에 필요한 메타데이터 관리
- static 변수 및 클래스 수준 데이터 저장
- 메서드 바이트코드 실행 지원

#### 생명 주기
- Method Area는 JVM과 같이 시작하지만, 그 안의 데이터는 클래스 단위로 생성/소멸된다
	- 클래스 로딩/언로드에 따라 데이터 생성/소멸
- (HotSpot 기준) 명시적 null 선언 시 GC 대상 가능
	- **HotSpot**: Oracle의 대표 JVM 구현체
#### 스레드 공유
- 모든 스레드에서 공유

## 3.2. Stack Area (Java Stack)
**스택 영역(Java Stack)**: 메서드 호출과 실행 과정에서 필요한 데이터를 저장하는 스레드별 메모리 영역
- 스택 프레임들의 집합
**스택 프레임(Stack Frame)**: 메서드 호출 시 생성되는 실행 단위, 메서드의 호출 정보를 일컬음
- 스택 프레임 = 지역 변수 + 연산 스택 + 프레임 데이터
	- **지역 변수 배열(Local Variable Array)**: 메서드 내 변수 및 매개변수
	- **연산 스택(Operand Stack)**: 계산 과정에서 사용하는 임시 데이터 저장
	- **프레임 데이터(Frame Data)**: 메서드 호출 정보, 반환 주소 등
 - [[Cf) 연산 스택을 활용한 연산 처리 방식]]
#### 역할
- 메서드 호출 및 실행 흐름 관리
- 지역 변수 및 매개변수 저장
- 연산 과정의 중간 값(Operand Stack) 처리
#### 생명 주기
- 스레드 생성 시 생성
- 메서드 호출 요청시 스택 프레임 생성 (push)
- 메서드 호출
- 메서드 종료 시 스택 프레임 제거 (pop)
- 스레드 종료 시 스택 영역 소멸
#### 스레드 공유
- 스레드별 **독립**적
## 3.3. Heap Area
**힙 영역(Heap Area)**: 객체와 배열이 동적으로 생성되어 저장되는 JVM 메모리 영역
- 객체(인스턴스): `new` 연산자로 생성된 모든 객체
- 배열: 모든 배열 객체 (Ex) `int[]`, `Object[]`)
- 인스턴스 변수: 객체 내부의 필드 값 저장
- 문자열 상수 풀(String Pool): 일부 문자열 리터럴 저장 (`String.intern()` 관련)
#### 역할
- 프로그램 실행 중 생성되는 객체 데이터 저장
- 동적 메모리 할당 관리
- 가비지 컬렉션(GC)을 통한 메모리 회수 대상
#### 생명 주기
- 객객체 생성 시 할당 (`new`)
- 참조가 제거되면 GC 대상
#### 스레드 공유
- 모든 스레드에서 공유
### Cf) 스택과 힙의 메모리 영역
![[Pasted image 20260501200414.png]]


### 3.3.1 Difference Heap Area and Stack Area

|구분|Heap Area|Stack Area|
|---|---|---|
|저장 대상|객체, 배열 (실제 데이터)|지역 변수, 매개변수, 참조값|
|저장 내용|인스턴스 자체|값 또는 **참조(주소)**|
|생성 방식|`new`로 생성|메서드 호출 시 자동 생성|
|접근 범위|여러 스레드 공유|스레드별 독립|
|생명 주기|GC가 관리|메서드 종료 시 즉시 제거|
|속도|상대적으로 느림|매우 빠름|
|대표 에러|OutOfMemoryError|StackOverflowError|

### 3.3.2. Heap Area ↔ Stack Area 협응 과정
1. 프로그램 시작 > `main()` 호출 > Stack Frame 생성 (in Stack Area)
2. 메서드 내 지역 변수 선언
	- 기본형은 Stack에 저장
	- 참조형 변수는 주소(reference)만 Stack에 저장
3. 객체 생성 (`new`)
	- 실제 객체는 Heap 영역에 생성됨
	- 생성된 객체의 주소가 반환됨
4. 반환된 주소를 Stack의 참조 변수에 저장
5. 메서드 호출 발생
	- 새로운 Stack Frame 생성
	- 2 ~ 4 과정
6. 메서드 종료
	- 해당 Stack Frame 제거(pop)
	- 지역 변수(참조 포함) 모두 제거됨
7. Heap 객체 상태
	- 참조가 남아있으면 유지
	- 참조가 없으면 GC 대상



## 3.5. PC Register (Program Counter Register)
**PC 레지스터(Program Counter Register)**: 현재 실행 중인 명령어의 위치를 저장하는 메모리 영역
- **실행 위치 저장**: 현재 수행 중인 JVM 명령어의 주소(또는 인덱스)
- **스레드별 독립**: 각 스레드는 자신만의 PC 레지스터 보유
- **제어 흐름 관리**: 다음에 실행할 명령어 위치 결정
#### 역할
- 현재 실행 중인 바이트코드 명령어 위치 추적
- 스레드 전환 시 실행 위치 복원 (컨텍스트 스위칭 지원)
#### 생명 주기
- 스레드 생성 시 생성
- 스레드 종료 시 소멸
#### 스레드 공유
- 스레드별 독립적

## 3.6. Native Method Stack
**네이티브 메서드 스택(Native Method Stack)**: Java가 아닌 네이티브 코드(C/C++ 등)로 작성된 메서드 실행을 위한 스레드별 메모리 영역
- 네이티브 메서드 호출 시 사용하는 스택 구조
**네이티브 메서드(Native Method)**: `native` 키워드로 선언되며, 실제 구현은 Java 외부 언어로 작성된 메서드
- 네이티브 스택 프레임 = (구현 의존적, JVM/OS에 따라 다름)
    - **네이티브 지역 변수**: C/C++ 코드에서 사용하는 변수
    - **네이티브 호출 스택**: 함수 호출 흐름 관리
    - **시스템 레벨 데이터**: OS 및 라이브러리 호출 정보
#### 역할
- Native 코드(C/C++) 실행 정보 저장
- JNI(Java Native Interface) 호출 시 사용
#### 생명 주기
- 스레드 생성 시 생성
- 스레드 종료 시 소멸
#### 스레드 공유
- 스레드별 독립적

---
