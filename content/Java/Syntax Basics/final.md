# 1. final
**정의**: 변수, 메서드, 클래스에 적용하여 변경을 제한하는 키워드

- `final 변수`: 한 번 할당한 값을 다시 할당할 수 없음
- `final 메서드`: 자식 클래스에서 **오버라이딩**할 수 없음
- `final 클래스`: 다른 클래스가 상속할 수 없음

| 적용 대상 | 제한되는 것 |
| --- | --- |
| 변수 | 재할당 |
| 메서드 | 오버라이딩 |
| 클래스 | 상속 |

> `final`은 대상을 변경할 수 없게 만드는 하나의 기능이 아니라, 적용 대상에 따라 서로 다른 변경을 제한한다.

---
# 2. final 변수
**정의**: 최초 할당 이후 다른 값을 다시 할당할 수 없는 변수

```java
final int number = 10;
number = 20; // 컴파일 오류
```

## 2.1. 선언과 초기화

### 2.1.1. 선언과 동시에 초기화
```java
final int number = 10;
```

### 2.1.2. 선언 이후 최초 한 번 초기화
- 선언 시 값을 할당하지 않았다면 이후 한 번만 할당 가능
- 최초 할당 이후에는 재할당 불가
```java
final int number;
number = 10; // 최초 할당
number = 20; // 컴파일 오류
```

---
다음글 읽기전 [[Cf) 변수의 종류]] 확인
## 2.2. final 인스턴스 변수
- 객체마다 독립적으로 존재하며, 생성 과정에서 한 번 초기화된 후 재할당할 수 없는 변수
- 선언 시점 또는 생성자에서 초기화
	- 생성자를 이용하면 객체마다 서로 다른 값을 가질 수 있음
### 2.2.1. 객체마다 다른 final 인스턴스 변수의 값
```java
class Member {
    private final String name;

    public Member(String name) {
        this.name = name;
    }
}

Member member1 = new Member("Kim");
Member member2 = new Member("Lee");
```

### 2.2.2. 생성자에서 반드시 초기화
- 초기화되지 않은 `final` 인스턴스 변수는 모든 생성자 실행 경로에서 값이 할당되어야 함
```java
class Member {
    private final String name;

    public Member() {
        // name이 초기화되지 않아 컴파일 오류
    }
}
```

## 2.3. final 지역 변수
- 메서드 내부의 지역 변수에 사용
- 최초 할당 이후 재할당 불가

```java
void print() {
    final String message = "Hello";
    message = "Java"; // 컴파일 오류
}
```

## 2.4. final 매개변수
- 메서드 내부에서 매개변수에 다른 값을 재할당할 수 없음
- `final` 참조 변수는 참조의 재할당만 제한하므로 얕은 불변성만 제공

```java
void update(final Member member) {
    member = new Member("Lee"); // 컴파일 오류
}
```

### Cf) final 기본 자료형과 참조 자료형

####  기본 자료형
- 변수에 저장된 값 자체를 변경할 수 없음

```java
final int age = 20;
age = 30; // 컴파일 오류
```

#### 참조 자료형
- 참조 변수가 다른 객체를 가리키도록 재할당할 수 없음
- 참조하고 있는 객체의 내부 상태는 변경될 수 있음
```java
final List<String> names = new ArrayList<>();

names.add("Kim");                  // 가능: 객체 내부 상태 변경
names = new ArrayList<>();         // 컴파일 오류: 참조 재할당
```

> `final` 참조 변수는 참조를 고정할 뿐, 참조 대상 객체의 불변성을 보장하지 않는다.

## 2.5. static final 상수
- 모든 객체가 공유하며 변경되지 않는 값을 표현
- 상수명은 일반적으로 대문자와 언더스코어(`_`)를 사용

```java
class Member {
    public static final int MAX_AGE = 150;
    public static final String DEFAULT_NAME = "Unknown";
}

System.out.println(Member.MAX_AGE);
```

- `static`: 클래스에 하나만 존재
- `final`: 최초 할당 이후 재할당 불가

### 2.5.1. 컴파일 타임 상수 (Compile-Time Constant)
- Java 명세에서 **상수 변수(constant variable)**는 기본형 또는 `String` 타입의 `final` 변수를 **상수 표현식**으로 초기화한 경우를 뜻함
- 상수 표현식은 리터럴이나 다른 상수 변수, 허용된 연산 등으로 구성되며 컴파일 시 값이 결정됨. 일반 메서드 호출과 `new`는 상수 표현식에 포함되지 않음

| 선언 | 상수 변수 여부 | 이유 |
| --- | --- | --- |
| `static final int LIMIT = 10 * 10;` | O | 컴파일 시 `100`으로 계산됨 |
| `static final String NAME = "A" + "B";` | O | 컴파일 시 `"AB"`로 계산됨 |
| `static final int RUNTIME_LIMIT = getLimit();` | X | 값이 항상 같아도 메서드 호출은 상수 표현식에 포함되지 않음 |
| `static final A INSTANCE = new A();` | X | `A`는 기본형이나 `String`이 아니며, `new A()`는 상수 표현식에 포함되지 않음 |

#### Ex) 상수 필드 접근과 클래스 초기화

```java
class A {
    static final int LIMIT = 10 * 10;
    private static final A INSTANCE = new A();

    private A() {}

    static A getInstance() {
        return INSTANCE;
    }
}

class Client {
    static void run() {
        System.out.println(A.LIMIT);
        A.getInstance();
    }
}
```

- 컴파일러가 `A.LIMIT`을 사용처의 바이트코드에 `100`으로 넣어 둠. 런타임에는 `println()`이 실행되고, 인자 `100`을 넘기는 과정에서 `A.LIMIT` 필드를 읽지 않으므로 이 접근만으로는 `A`가 초기화되지 않음
- `A.getInstance()` 호출 시 `A`가 아직 초기화되지 않았다면, JVM이 메서드 본문을 실행하기 전에 `A`를 초기화함. 이때 `new A()`가 실행되어 `INSTANCE`에 참조가 저장됨
- 관련 노트: [[클래스 로더 (Class Loader)]]

- 참고: [JLS §4.12.4 final Variables](https://docs.oracle.com/javase/specs/jls/se26/html/jls-4.html#jls-4.12.4), [§13.1 The Form of a Binary](https://docs.oracle.com/javase/specs/jls/se26/html/jls-13.html#jls-13.1), [§12.4.1 When Initialization Occurs](https://docs.oracle.com/javase/specs/jls/se26/html/jls-12.html#jls-12.4.1)

---
# 3. final 메서드
**정의**: 자식 클래스에서 오버라이딩할 수 없는 메서드

```java
class Parent {
    public final void print() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    @Override
    public void print() { // 컴파일 오류
        System.out.println("Child");
    }
}
```

## 3.1. 사용 목적
- 상속 관계에서 핵심 동작이 변경되는 것을 방지
- 부모 클래스가 정의한 규칙과 불변 조건 유지
- 일부 메서드의 확장은 허용하면서 특정 메서드만 오버라이딩 제한

```java
class Account {
    public final void withdraw(int amount) {
        validate(amount);
        System.out.println(amount + "원 출금");
    }

    protected void validate(int amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException();
        }
    }
}
```

## 3.2. 오버로딩은 가능
- `final`은 오버라이딩을 제한하는 키워드
- 매개변수가 다른 동일 이름의 메서드를 정의하는 오버로딩은 가능

```java
class Printer {
    public final void print(String value) {
        System.out.println(value);
    }

    public void print(int value) { // 가능: 오버로딩
        System.out.println(value);
    }
}
```

## 3.3. private 메서드와 final
- `private` 메서드는 자식 클래스에 상속되지 않으므로 오버라이딩 대상이 아님
- 따라서 `private final` 조합에서 `final`은 실질적인 의미가 없음

```java
class Parent {
    private final void print() {}
}
```

## 3.4. static 메서드와 final
- `static` 메서드는 인스턴스 메서드처럼 오버라이딩되지 않고, 동일한 이름으로 선언하면 숨김(Method Hiding) 발생
- `final static` 메서드는 자식 클래스에서 같은 시그니처로 숨길 수 없음

```java
class Parent {
    public static final void print() {}
}

class Child extends Parent {
    public static void print() {} // 컴파일 오류
}
```

---
# 4. final 클래스
- 클래스 선언부 앞에 `final`이 붙으면, 해당 클래스는 더 이상 부모 클래스가 될 수 없음

```java
final class Member {
}

class Admin extends Member { // 컴파일 오류
}
```

## 4.1. 사용 목적
- 클래스의 동작이 상속과 오버라이딩으로 변경되는 것을 방지
- 클래스의 설계와 불변 조건 유지
- 상속을 허용하지 않는다는 설계 의도를 명확하게 표현

## 4.2. final 클래스의 메서드
- 클래스를 상속할 수 없으므로 메서드 역시 자식 클래스에서 오버라이딩될 수 없음
- 따라서 `final` 클래스와 `final` 메서드의 상속 관련 동작이 같음
	- Cf) `final` 변수는 상속 관련 동작이 다름

```java
final class A {
    int value = 10;

    void change() {
        value = 20;
    }

    void execute() {
        System.out.println(value);
    }
}
```

## 4.3. final 클래스와 불변 객체
- `final` 클래스는 상속만을 통제
- 불변 객체를 만들려면 필드와 상태 변경 방식도 함께 제한해야 함

#### 불변객체가 아닌 final 클래스
```java
final class Member {
    private String name;

    public void setName(String name) {
        this.name = name;
    }
}
```

####  불변 객체
```java
final class Member {
    private final String name;

    public Member(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
```

## 4.4. Record와 final 클래스
- [[레코드 (Record)]]는 암묵적으로 `final` 클래스
- 선언부에 `final`을 작성하지 않아도 다른 클래스가 `Record`를 상속할 수 없음
- 인터페이스 구현은 가능

```java
interface Identifiable {
    long id();
}

record Member(long id, String name) implements Identifiable {
}

class Admin extends Member { // 컴파일 오류
}
```

---
# 5. final 정리

```java
final class Parent {                  // 상속 불가
    private final String name;        // 재할당 불가

    Parent(String name) {
        this.name = name;
    }

    public final String getName() {   // 오버라이딩 불가
        return name;
    }
}
```

| 선언 | 의미 | 허용되지 않는 동작 |
| --- | --- | --- |
| `final int number` | final 변수 | 값 재할당 |
| `final Member member` | final 참조 변수 | 다른 객체로 참조 변경 |
| `final void print()` | final 메서드 | 자식 클래스의 오버라이딩 |
| `final class Member` | final 클래스 | 다른 클래스의 상속 |

> `final` 클래스라고 해서 모든 필드가 `final`이 되는 것은 아니며, `final` 참조 변수라고 해서 참조 대상 객체가 불변이 되는 것도 아니다.
