# 1. 변수의 종류
변수는 선언 위치와 `static` 여부에 따라 클래스 변수, 인스턴스 변수, 지역 변수로 구분

```java
class Member {
    static int count; // 클래스 변수
    String name;      // 인스턴스 변수

    void introduce(int age) { // 매개변수
        String message = "안녕하세요"; // 지역 변수
    }
}
```

## 1.1. 멤버 변수(Member Variable)
클래스 내부이면서 메서드 외부에 선언된 변수로, 필드(Field)라고도 함
```java
class Member {
    static int count;
    String name;
}
```

- 클래스 변수:  `static` 사용
- 인스턴스 변수: `static` 미사용

### 1.1.1. 클래스 변수(Class Variable)
클래스 내부에서 `static`으로 선언된 변수

```java
class Member {
    static int count;
}
```

- 클래스에 하나만 존재
- 모든 객체가 같은 값을 공유
- 객체를 생성하지 않고 클래스명으로 접근 가능
- 클래스가 로딩될 때 생성, 언로드될 때 소멸
- 직접 초기화하지 않으면 기본값으로 초기화

```java
Member.count = 10;
System.out.println(Member.count);
```

### 1.1.2. 인스턴스 변수(Instance Variable)
클래스 내부에서 `static` 없이 선언된 변수

```java
class Member {
    String name;
    int age;
}
```
- 객체마다 별도로 존재
- 객체를 생성한 후 접근 가능
- 객체가 생성될 때 함께 생성
- 객체가 더 이상 참조되지 않으면 GC 대상
- 직접 초기화하지 않으면 기본값으로 초기화

```java
Member member1 = new Member();
member1.name = "홍길동";

Member member2 = new Member();
member2.name = "김철수";
```
## 1.2. 지역 변수(Local Variable)
메서드, 생성자 또는 블록 내부에 선언된 변수

```java
void introduce() {
    String message = "안녕하세요";
}
```

- 선언된 블록 내부에서만 사용 가능
- 해당 블록이 실행될 때 생성
- 블록 실행이 끝나면 사용할 수 없음
- 기본값이 자동으로 할당되지 않음
- 사용하기 전에 반드시 직접 초기화
## 1.3. 매개변수(Parameter)
메서드나 생성자를 호출할 때 외부에서 값을 전달받는 변수로, 지역 변수의 일종

```java
void introduce(String name, int age) {
    System.out.println(name + ", " + age);
}
```

- 메서드나 생성자 내부에서만 사용 가능
- 호출 시 인자를 통해 초기화
- 메서드 실행이 끝나면 사용할 수 없음

```java
introduce("홍길동", 20);
```

- `name`, `age`: 매개변수(Parameter)
- `"홍길동"`, `20`: 인자(Argument)
