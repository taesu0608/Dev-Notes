# 1. 클래스 로더(Class Loader)

**클래스 로더(Class Loader)**: 실행에 필요한 클래스와 인터페이스의 바이너리 표현(`.class`)을 찾아 JVM 내부에 클래스 또는 인터페이스를 생성하는 구성 요소

- 프로그램 시작 시 모든 클래스를 한 번에 불러오지 않고 필요한 시점에 동적으로 로딩
- 클래스의 바이너리 데이터를 읽어 `java.lang.Class` 객체 생성
- 클래스 로딩 요청을 상위 클래스 로더에 위임하여 핵심 클래스의 중복 로딩 방지
- **바이너리 표현(Binary Representation)**: 바이트 코드 + 클래스 메타데이터

클래스 로더(Class Loader) 컴파일, 런타임 중 시점에 따라 역할을 구분할 수 있다.
## 1.1. 컴파일 시점의 클래스 로더 역할
- javac가 파일을 탐색·분석하여 .class 생성
### 1.1.1. 컴파일러 검사
- 소스·클래스·모듈 경로에서 필요한 타입의 선언 정보 탐색
	  - 소스 경로: `.java`
	  - 클래스 경로: `.class`, JAR
	  - 모듈 경로: 모듈과 타입
- 클래스, 필드 및 메서드의 존재 여부 확인
- 변수의 선언 및 초기화 여부 확인
- 타입과 상속 관계 확인
- 접근 제어 규칙 확인
- 메서드의 매개변수와 인수 타입 확인
- 반환값과 반환 타입 확인
- `final` 클래스의 상속 및 `final` 메서드의 오버라이딩 제한 확인

#### 소스 경로와 클래스 경로
**소스 경로(Source Path)**: 자바 컴파일러가 컴파일에 필요한 자바 소스 파일(`.java`)을 탐색하는 경로
**클래스 경로(Class Path)**: 자바 컴파일러와 JVM이 컴파일된 클래스(`.class`)와 JAR 라이브러리를 탐색하는 경로
**모듈 경로(Module Path)**: [[JPMS(Java Platform Module System, 모듈)]]에서 `javac`와 JVM이 **이름있는 모듈(Named Module)** 을 탐색하는 경로

``` shell
# 필요한 .java 파일을 src 디렉터리에서 탐색하여 컴파일
javac -sourcepath src -d out src/com/example/Main.java

# 필요한 .class 파일과 JAR을 지정된 클래스 경로에서 탐색하여 컴파일
javac -cp "libs/library.jar;out" Main.java

# 모듈 경로를 지정하여 컴파일
javac --module-path libs -d out src/com.example.myapp/module-info.java src/com.example.myapp/com/example/Main.java
```

## 1.2. 런타임 시점의 클래스 로더 역할

### 1.1.1. 로딩(Loading)
### 1.1.2. 링킹(Linking)
#### 검증(Verification)
https://www.geeksforgeeks.org/java/verification-java-jvm/
- 클래스 파일의 구조와 형식 확인
- JVM 명령어와 피연산자 형식의 유효성 확인
- 피연산자 스택의 오버플로 및 언더플로 가능성 확인
	- 명령 실행에 필요한 값의 개수와 타입이 스택에 옳게 저장됐는지 검사
- 스택에 저장된 값이 명령어가 요구하는 타입과 일치하는지 확인
- 메서드 호출 대상 객체와 메서드 참조의 타입 호환성 확인
- 필드와 메서드 접근 규칙 확인
- `final` 클래스 및 메서드의 상속·오버라이딩 규칙 확인
#### 준비(Preparation)

#### 해석(Resolution)

### 1.1.3. 초기화(Initialization)


## 1.2. 클래스 초기화 시점

# 2. 내장 클래스 로더

## 2.1. 실행환경
- JAVA 바이트코드는 일반적인 네이티브 실행활경처럼 OS에서 직접 실행 X
- JVM(Java Virtual Machine)이 바이트코드를 해석하거나 JIT 컴파일을 통해 실행
- JRE(Java Runtime Environment)는 JVM과 표준 라이브러리, 실행에 필요한 구성요소를 포함하는 환경
### 2.1.1. 샌드박스 (SandBox)
- **정의**: 프로그램이 접근할 수 있는 자원과 수행할 수 있는 작업을 제한하는 실행 환경
- 파일 접근, 네트워크 연결 등의 권한을 제한하여 실행 코드의 영향을 통제
- 과거 Java 애플릿에서는 클래스 로더, 바이트코드 검증, Security Manager 등의 장치를 활용
- JVM에서 실행된다는 것만으로 모든 코드가 자동으로 안전하게 격리되는 것은 아님
- JDK 24부터 Security Manager는 영구적으로 비활성화됨
	- 과거의 Java 샌드박스 설명과 현재 환경을 구분해야함

## 2.2. 내장 클래스 로더
### 2.2.1. Java 8 기준 구조
![[Pasted image 20261024021148.png|379]]
- 상속 관계가 아닌, 클래스 로딩을 위임하는 관계

**위임(delegation)**: 아마 위임구조인것은 수량때문일것 같은데
### 2.2.2. 부트스트랩 클래스 로더(Bootstrap Class Loader)
- JVM에 내장된 클래스로더로, 기본 위임 계층의 최상위에 위치
- Java 8에서는 `rt.jar` 등에 있는 핵심 Java 클래스를 로딩
	- JDK 내부 JRE 기준: `$JAVA_HOME/jre/lib/rt.jar`
- HotSpot에서는 네이티브 코드로 구현되며, 일반적인 `Java ClassLoader` 객체로 노출되지 않음

Cf) 로더의 구현 언어와 로딩되는 클래스의 구현 언어는 별개
### 2.2.3. 확장 클래스 로더(Extension Class Loader) / 플랫폼 클래스 로더(Platform Class Loader)
#### 확장 클래스 로더(Extension Class Loader)
- Java 8에서 확장 라이브러리를 로딩
- 주로 JRE의 `lib/ext` 또는 `java.ext.dirs`에 지정된 디렉터리를 사용
- `Java`로 구현되며 부트스트랩 로더에 로딩을 위임
- 부트스트랩 로더의 하위 클래스라는 뜻은 아님
#### 플랫폼 클래스 로더(Platform Class Loader)
- Java 9 이후 **Extension Class Loader 대신 Platform Class Loader**라는 이름과 역할 체계를 사용
- 기존 확장 디렉터리 방식은 제거됨
- `rt.jar`는 제거되고 모듈 기반 런타임 이미지 구조로 변경됨
### 2.2.4. 애플리케이션 클래스 로더(Application Class Loader)
- i.e.) **시스템 클래스 로더(System Class Loader)**
- 일반적으로 애플리케이션 클래스와 의존 라이브러리를 로딩
- `java -cp`, `java -classpath` 등으로 설정한 클래스패스를 사용
- JAR의 META-INF/MANIFEST.MF에 지정된 Class-Path도 관련 라이브러리 검색에 사용될 수 있음
- Java로 구현되며, 기본 구조에서 확장 로더를 부모로 사용

### 2.2.5. 사용자 정의 클래스 로더
- java.lang.ClassLoader 또는 그 하위 클래스를 상속하여 구현
- 파일 시스템, 네트워크, 메모리 등에서 클래스 데이터를 가져오는 방식을 정의할 수 있음
- 사용자 정의 클래스 로더 객체에도 부모 로더를 지정할 수 있음
- 기본 생성자를 사용하면 일반적으로 시스템 클래스 로더가 부모가 되지만, 다른 부모를 명시적으로 지정할 수도 있음
- 따라서 시스템 클래스 로더 가 모든 사용자 정의 로더의 필수 부모나 최상위 루트인 것은 아님
- Ex) 실행 환경(Ex) Tomcat) 이나 플러그인 시스템을 만드는 경우 주로 구현