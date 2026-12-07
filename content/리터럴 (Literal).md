- https://kkkdh.tistory.com/entry/Java-%EC%9E%90%EB%B0%94-%EA%B3%B5%EB%B6%80-3-%EB%A6%AC%ED%84%B0%EB%9F%B4literal%EC%9D%98-%EA%B0%9C%EB%85%90%EA%B3%BC-%EC%9E%90%EB%A3%8C%ED%98%95-%EA%B0%84%EB%8B%A8-%EC%A0%95%EB%A6%AC
# 1. 리터럴 (Literal)
**정의**: 프로그램에서 사용하는 모든 숫자(정수, 실수), 문자, 문자열, 논리 값등을 의미
- 리터럴은 값과 타입에 따라 상수 풀(constant pool) 또는 바이트코드 명령으로 표현됨
- 상수 풀과 문자열 리터럴의 관계는 1.2절 참고

## 1.1. 리터럴 종류
### 1.1.1. 정수 리터럴
- 2진수, 8진수, 10진수, 16진수 리터럴이 해당
```java
int a = 0b10; // 2진수
int a = 010; // 8진수
int a = 10 // 10 진수
int a = 0xA; // 16진수
```
- **0b**로 시작시 2진수 리터럴
- **0**으로 시작시 8진수 리터럴
- **0x**로 시작시 16진수 리터럴
### 1.1.2. 실수 리터럴
- 소수점 형태로 저장되는 리터럴을 의미. float or double type으로 컴파일 됨
```java
doubld d = 0.11111;
double d = 11111-5;
float f = 0.1111f;
```
- **E-5**는 10의 -5제곱을 의미
- **f** float type literal은 숫자 뒤에 f를 붙여야함

### 1.1.3. 문자 리터럴
- 문자 리터럴은 작은 따옴표를 붙여서 표현하며 char type으로 컴파일 됨
```java
char c = `A`;
char c = `c`;
```
- 유니코드 표준을 따름

### 1.1.4. 논리 리터럴과 null 리터럴
```java
boolean isTrue = true;
boolean statement = 10 > a;
boolean notSameCpp = 0;
```
- C 계열 언어와 다르게 0과 1을 TF로 사용 불가
```java
int num = null; // error
String str = null;
```
- String type의 경우에 null 할당 가능

## 1.2. 상수풀 (Constant Pool)

### 1.2.1. 상수 풀의 의미
- 상수 풀은 숫자 상수, 문자열 정보, 클래스·필드·메서드를 참조하기 위한 정보 등을 담는 테이블
- **클래스 파일의 상수 풀**: 컴파일된 `.class` 파일에 저장된 `constant_pool` 테이블
- **런타임 상수 풀**: 클래스 로딩 시 클래스 파일의 상수 풀을 바탕으로 만들어지며, 클래스·인터페이스마다 존재
	- 모든 리터럴이 상수 풀에 저장되는 것은 아님. 값과 타입에 따라 전용 명령이나 명령의 피연산자로 직접 표현되기도 함
	- ##### 클래스 파일의 상수 풀과 JVM의 런타임 상수 풀은 구분되는 개념

```java
int small = 1;       // 일반적으로 iconst_1: 상수 풀을 거치지 않음
int large = 100000;  // 일반적으로 ldc: 상수 풀에서 정수 값을 가져옴
String text = "hello"; // 일반적으로 ldc: 문자열 객체 참조를 가져옴
```

#### .class 파일 내 상수 풀 사용 예시
```
메서드의 바이트코드:
    ldc #7           ← 상수 풀 7번 항목을 사용하는 명령어

클래스 파일의 상수 풀:
    #7 = String #8   ← 문자열 정보를 가리키는 항목
    #8 = Utf8 hello    ← 실제 문자열 내용
```
- 상수 풀 7번 항목을 피연산자 스택에 올리는 명령
### 1.2.2. 런타임 상수 풀과 intern 풀의 관계
- **런타임 상수 풀**: 클래스별 상수와 참조 정보를 관리
- **intern 풀(문자열 풀)**: 동일한 내용의 대표 `String` 객체를 공유하도록 관리함
- 문자열 상수를 객체 참조로 연결 시 intern 풀에서 대표 객체를 찾거나 등록, 이후 해당 대표 객체의 참조값이 런타임 상수 풀에서 다른 객체의 참조 값과 같은 취급으로 동작
### 1.2.3. 문자열 리터럴과  intern 풀
- 인턴 풀(Intern pool) ==  문자열 풀(String pool)
- JVM이 런타임 중 리터럴을 실제 `String` 객체 참조로 연결할 때 자동으로 **interning** 처리
**interning**: 같은 내용의 문자열이 있으면 그 객체를 재사용하고, 없으면 대표 객체를 등록함
- **탐색**: intern 풀에서 동일한 내용의 대표 String 객체를 탐색하고, 없으면 생성하여 등록
- **재사용**: 해당 문자열 상수는 확보한 대표 객체의 참조로 연결되며, 이후 연결된 참조를 재사용

```java
String a = "hello";
String b = "hello";
String c = new String("hello");

System.out.println(a == b);        // true: 동일한 intern 객체 참조
System.out.println(a == c);        // false: c는 별도로 생성한 객체
System.out.println(a.equals(c));   // true: 문자열 내용은 같음
System.out.println(a == c.intern()); // true: 같은 내용의 대표 객체 반환
```
- `==`는 객체 참조가 같은지, `equals()`는 문자열 내용이 같은지 비교
- `c.intern()`은 대표 객체의 참조를 반환하며, 변수 `c`의 참조를 자동으로 바꾸지는 않음

### 1.2.4. 문자열 리터럴과 String 객체 생성
문자열 리터럴 `"abc"`는 실행 시 **`String` 객체의 참조**로 평가됨. 생성자에 원시 문자 데이터나 내부 배열을 직접 전달하는 표현이 아님.

```java
String a = "abc";
String text = new String("abc");
```

#### 문자열 리터럴을 인자로 전달하는 과정
- `a`에는 `"abc"`의 interning이후 대표 객체 참조가 저장됨
	- **대표 객체**: 같은 내용의 문자열이 공유하도록 intern 풀에서 관리하는 일반 `java.lang.String` 객체
- `new String("abc")`에서는 리터럴의 대표 객체 참조가 `String(String original)` 생성자의 인자로 전달됨
- 생성자는 전달받은 문자열과 같은 내용을 가진 **별도의 String 객체**를 초기화하며, `text`는 이 새 객체를 참조함


```java
String argument = "abc";              // 대표 객체의 참조
String text = new String(argument);   // 해당 참조를 생성자에 전달
```
- 아래는 인자 전달 관계를 풀어 쓴 개념 코드, JVM의 실제 메모리 할당 순서를 나타내는 코드는 아님

#### 새 객체와 내부 value 배열의 관계
![[Pasted image 20260907170217.png]]

![[Pasted image 20260907170315.png]]
- a는 문자열 리터럴 `"abc"` 의 대표 객체를참조
- b는 `new String("abc")` 로 생성한 별도의 객체를 참조
- [[String]] 객체 내 데이터를 저장하는 `value` 변수의 참조 주소는 `original.value` 로 배열 참조를 공유하기 때문에 식별해시값이 같음
