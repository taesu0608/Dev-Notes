- https://hianna.tistory.com/1056
# 1. 생성자 (Constructor)
**정의**: 객체가 생성될 때 자동으로 호출되는 초기화 메서드

##### 컴파일러는 super()를 자동 삽입한다.
- 생성자의 첫 문장에 `this()` 혹은 `super()` 부재 시, 컴파일러가 `super()` 삽입한다
- 모든 클래스의 부모 클래스는 `Object 클래스` 이므로 최종적으로 Object 클래스의 생성자를 호출 하는 꼴

## 1.1. 생성자 (Constructor)
- 클래스 이름과 동일한 이름
- 반환 타입을 명시 X
#### 생성자의 형태
```java
public class Person {
	public Person() {
		System.out.println("생성자가 호출되었습니다.!");
	}
}
```
### 1.1.1. 기본 생성자 (Default Constructor)
- 클래스 내부에 생성자를 따로 정의하지 않을 시, 컴파일러가 **매개변수가 없는 기본 생성자** 를 만들어줌

#### 기본 생성자
```java
public class Car {
	// 생성자 미작성 상태
}

public void main(String[] args) {
	Car car = new Car(); //기본 생성자 호출
}
```

### 1.1.2. 매개변수 생성자 (Parameterized Constructor)
- **정의**: 객체 생성시 외부로부터 초기값을 전달받아 객체의 필드를 초기화하는 생성자
#### 매개변수 생성자
```java
public class Person {
	public Person(String name) {
		this.name = name;
	}
}

Person p = new Person("Tom");
```

### 1.1.3. 생성자는 오버로딩을 통해 여러 개 정의 가능
- **생성자 오버로딩**: 같은 메서드명이지만, 매개변수가 다른 생성자를 여러개 정의 가능

#### 생성자 오버로딩
```java
public class Person {
	String name;
	int age;
	
	public Person() {}
	public Person(String name) {
		this.name = name;
	}
	
	public Person(String name, int age) {
		this.name = name;
		this.age = age;
	}
}
```

### 1.1.4. Difference between this and this()
**this**
- 객체 자신을 가리키는 참조(reference) 변수
**this()**
- 동일한 클래스에 정의된 다른 생성자를 호출하는 생성자 호출 구문
> `this()`는 생성자의 첫 번째 문장에서만 호출할 수 있다.
#### this와 this()
```java
public class Person {
	String name;
	int age;
	
	// 
	public Person() {
		this("Unknwon", 0); // 다른 생성자 호출
	}
	

	public Person(String name) {
		age = 0;
		this("Unknwon", 0); // 컴파일 오류!!
	}
	
	public Person(String name, int age) {
		this.name = name;
		this.age = age;
	}
}
```

## 1.2. 상속 관계에서의 생성자 호출
- 상속 관계에서 객체 생성시, 부모 클래스의 생성자가 먼저 실행됨
	- cause) 부모클래스가 가진 필드와 초기화 작업이 선행되어야 자식 클래스가 정상적으로 초기화 될 수 있음

### 1.2.1. 생성자 호출  및 초기화 순서
1. 부모 클래스의 생성자 호출
2. 부모 클래스의 필드 및 초기화 작업 수행
3. 자식 클래스의 생성자 호출
4. 자식 클래스의 필드 및 초기화 작업 수행

### 1.2.2. Difference between super and super()
**super**
- 부모 클래스의 멤버(필드, 메서드)를 참조하는 키워드
**super()**
- 부모 클래스의 생성자를 호출하는 생성자 호출 구문
> `super()`는 생성자의 첫 번째 문장에서만 호출할 수 있다.
#### super와 super()

```java
class Parent {
    String name;

    Parent() {
        this("Unknown");
    }

    Parent(String name) {
        this.name = name;
    }
}

class Child extends Parent {

    public Child() {
        super("Kim");      // 부모 생성자 호출
    }

    public Child(String name) {
        super();           // 부모의 기본 생성자 호출
        System.out.println(super.name); // 부모 필드 참조
    }
}
```

#### 생성자 호출 문제

``` java
class A {
    A() {
        this("A()");
        System.out.println("A-1");
    }

    A(String s) {
        System.out.println("A-2 : " + s);
    }
}

class B extends A {

    B() {
        this(100);
        System.out.println("B-1");
    }

    B(int x) {
        super("From B");
        System.out.println("B-2 : " + x);
    }
}

class C extends B {

    C() {
        System.out.println("C-1");
    }

    C(String s) {
        this();
        System.out.println("C-2 : " + s);
    }
}

public class Main {
    public static void main(String[] args) {
        new C("Java");
    }
}
```

- 실행결과
	- A-2 : From B
	- B-2: 100
	- B-1
	- C-1
	- C-2: Jave