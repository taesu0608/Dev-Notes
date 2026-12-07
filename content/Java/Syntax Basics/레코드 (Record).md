# 1. 레코드 (Record)
**정의**: 데이터를 간결하게 표현하기 위한 특수한 형태의 클래스
- Java 14에서 Preview 기능으로 도입, Java 16부터 정식 지원
- 주로 값(Value)을 저장하고 전달하는 객체를 정의할 때 사용
- `record` 키워드와 레코드 컴포넌트(Record Component)를 이용하여 선언

```java
public record Member(String name, int age) {}
```
- **레코드 헤더(Record Header)**: 레코드 클래스명 뒤에 위치하며, 레코드의 상태를 구성하는 컴포넌트 목록을 선언하는 부분
    - Ex) `(String name, int age)`
- **레코드 컴포넌트(Record Component)**: 레코드 헤더에 생성자 매개변수와 같은 `타입 변수명` 형식으로 선언되는 데이터 항목
    - Ex) `String name`, `int age`

## 1.1. 일반 클래스와 레코드 클래스 차이

### 1.1.1. 일반 클래스로 데이터 객체 정의
- POJO(Plain Old Java Object) 객체 작성
```java
public final class Member {
    private final String name;
    private final int age;

    public Member(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String name() {
        return name;
    }

    public int age() {
        return age;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Member member)) return false;
        return age == member.age && name.equals(member.name);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(name, age);
    }

    @Override
    public String toString() {
        return "Member[name=" + name + ", age=" + age + "]";
    }
}
```

### 1.1.2. 레코드 클래스로 데이터 객체 정의
```java
public record Member(String name, int age) {}
```
- 레코드 헤더의 `String name`, `int age`를 **레코드 컴포넌트**라 부름
- 컴파일러가 컴포넌트를 기반으로 다음 멤버를 자동 생성
    - `private final` 필드
    - `Canonical Constructor`: 모든 컴포넌트를 초기화하는 생성자
    - 컴포넌트와 동일한 이름의 접근자 메서드
    - `equals()`, `hashCode()`, `toString()`

```java
Member member = new Member("Kim", 20);

System.out.println(member.name()); // Kim
System.out.println(member.age());  // 20
System.out.println(member);        // Member[name=Kim, age=20]
```

> Record의 접근자는 JavaBean 형태의 `getName()`이 아니라 컴포넌트와 동일한 `name()` 형태로 생성된다.

---
# 2. 레코드 (Record)의 특징

## 2.1. record 클래스의 상속관계

### 2.2.1. 레코드 클래스는 java.lang.Record를 상속한다
- 모든 레코드 클래스의 직접 부모 클래스는 `java.lang.Record` 이다.
- 레코드 클래스는 다른 클래스를 명시적으로 상속할 수 없음
	- Java는 클래스의 다중 상속을 허용 X
	- 레코드 클래스의 직접 부모 클래스는 `java.lang.Record`로 고정
- but) `java.lang.Record` 상속은 컴파일러가 암묵적으로 처리하므로 `extends Record`를 직접 작성하면 컴파일 오류가 발생
``` java
record Member() extends Record {} // 컴파일 오류
```

### 2.2.2. 레코드 클래스는 final 클래스이다
- final 클래스의 주된 특징은 상속할수 없는것이다.
#### 컴파일러 관점에서 record 클래스
```java
// 해당 record는
record Member(long id, String name) {}
// 컴파일러 관점에서 이와 같이 해석된다.
final class Member extends java.lang.Record{}
```

### 2.2.3. 인터페이스 구현은 가능하다
```java
interface Identifiable {
	long id();
}

record Member(long id, Stirng name) implements Identifiable{}
```
## 2.2. 컴포넌트와 인스턴스 필드

### 2.2.1. Record는 얕은 불변 객체만을 보장한다
- 레코드의 컴포넌트에 대응하는 인스턴스 필드는 모두 `private final` 로 생성됨
	- 생성 이후 다른 값으로 재할당할 수 없음

```java
Member member = new Member("Kim", 20);
member.name = "Lee"; // 컴파일 오류
```

- 컴포넌트의 참조 자체는 변경할 수 없지만, 참조 대상 객체의 내부 상태는 변경될 수 있음
	- [[Cf) 얕은복사(shallow copy)와 깊은복사(deep copy)]]
```java
public record Team(List<String> members) {}

List<String> members = new ArrayList<>();
members.add("Kim");

Team team = new Team(members);
members.add("Lee");

System.out.println(team.members()); // [Kim, Lee]
```

#### 깊은 불변성 위한 방어적 복사 수행
```java
public record Team(List<String> members) {
    public Team {
        members = List.copyOf(members);
    }
}
```
- `List.copyOf()`를 통해 원본 리스트와 레코드 내부 리스트가 분리되어, 요소인 `String`도 불변이므로 레코드는 깊은 불변성을 가진다.
	- 해당 레코드의 생성 문법은 [[#3. Record 생성자]] 참고

### 2.2.2. 인스턴스 필드를 추가할 수 없다.
- 레코드 헤더에 선언한 컴포넌트 외의 인스턴스 필드는 선언 불가
- `static` 필드는 선언 가능

```java
public record Member(String name, int age) {
    private String address;              // 컴파일 오류
    public static final int MIN_AGE = 0; // 가능
}
```

### 2.2.3. 인스턴스 초기화 블록을 사용할 수 없다.
- 레코드에는 인스턴스[[초기화 블록]] 선언 불가
- 정적(static) 초기화 블록은 사용 가능

```java
public record Member(String name, int age) {
    static {
        System.out.println("Record loaded");
    }

    {
        System.out.println("instance initialized"); // 컴파일 오류
    }
}
```

---
# 3. Record 생성자
- 모든 컴포넌트는 반드시 초기화되어야 함
- Record만의 특이한 생성자 선언 방식
	1. Canonical Constructor
	2. Compact Constructor
## 3.1. Canonical Constructor
**정의**: 레코드 헤더에 선언된 모든 컴포넌트를 동일한 순서와 타입으로 전달받아 초기화하는 생성자
```java
public record Member(String name, int age) {
    public Member(String name, int age) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("이름은 비어 있을 수 없습니다.");
        }

        this.name = name;
        this.age = age;
    }
}
```

## 3.2. Compact Constructor
**정의**: Canonical Constructor의 매개변수 목록과 필드 할당을 생략한 축약 생성자
- 레코드 컴포넌트의 검증 및 정규화에 주로 사용
- 생성자 본문이 끝난 뒤 컴파일러가 각 컴포넌트 값을 필드에 자동 할당
- 필드에 직접 값을 할당할 수 없으며, 같은 이름의 생성자 매개변수는 변경 가능

```java
public record Member(String name, int age) {
    public Member {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("이름은 비어 있을 수 없습니다.");
        }

        if (age < 0) {
            throw new IllegalArgumentException("나이는 음수일 수 없습니다.");
        }

        name = name.trim();
    }
}
```

```java
Member member = new Member("  Kim  ", 20);
System.out.println(member.name()); // Kim
```

## 3.3. 보조 생성자
- Canonical Constructor 외의 생성자 정의 가능
- 보조 생성자는 첫 문장에서 `this(...)`를 통해 Canonical Constructor를 호출해야 함
```java
public record Member(String name, int age) {
    public Member(String name) {
        this(name, 0);
    }
}
```

---
# 4. Record 메서드
## 4.1. 인스턴스 메서드
### 4.1.1. 새로운 인스턴스 메서드 정의
```java
public record Rectangle(int width, int height) {
    public int area() {
        return width * height;
    }
}

Rectangle rectangle = new Rectangle(3, 4);
System.out.println(rectangle.area()); // 12
```

### 4.1.2. 접근자 재정의
- 자동 생성되는 접근자 메서드를 명시적으로 재정의 가능
- 반환 타입은 해당 컴포넌트의 타입과 동일해야 함
```java
public record Member(String name, int age) {
    @Override
    public String name() {
        return name.toUpperCase();
    }
}
```

### 4.1.3. equals(), hashCode(), toString() 재정의
- 컴파일러가 자동 생성하지만 필요에 따라 명시적으로 재정의 가능
- 기본 `equals()`는 같은 Record 타입의 모든 컴포넌트 값이 같을 때 `true` 반환

```java
Member member1 = new Member("Kim", 20);
Member member2 = new Member("Kim", 20);

System.out.println(member1 == member2);      // false
System.out.println(member1.equals(member2)); // true
```

---

### Cf) Difference between Record and Lombok `@Value`

| 구분         | Record                              | Lombok `@Value`   |
| ---------- | ----------------------------------- | ----------------- |
| 종류         | Java 언어 기능                          | 외부 라이브러리 기능       |
| 상속         | `java.lang.Record` 상속, 다른 클래스 상속 불가 | 클래스 설계에 따라 제약이 다름 |
| 접근자        | `name()`                            | 기본적으로 `getName()` |
| 인스턴스 필드 추가 | 레코드 컴포넌트 외 추가 불가                    | 가능                |
| 목적         | 데이터 집합을 표현하는 투명한 데이터 캐리어            | 불변 클래스의 반복 코드 제거  |
