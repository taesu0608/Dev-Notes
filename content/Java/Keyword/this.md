# 1. this

## 1.1. this의 개념
**정의**: 인스턴스 메서드나 생성자에서 현재 객체 자신을 가리키는 참조 키워드

- 클래스를 지칭하는 명령어가 아니라 객체의 참조를 나타냄
- 참조를 실제 메모리 주소 숫자처럼 직접 다루는 것은 아님
- 생성자에서는 현재 초기화 중인 객체를 가리킴
- `static` 메서드에서는 현재 객체가 정해져 있지 않으므로 사용할 수 없음

### 1.1.1. 필드와 매개변수 구분
- 필드와 매개변수의 이름이 같을 때 `this.필드명`으로 현재 객체의 필드에 접근

#### Ex) 현재 객체의 필드에 값 저장
```java
class Fruit {
	private int fruitNo;
	private String fruitName;

	Fruit(int fruitNo, String fruitName) {
		this.fruitNo = fruitNo;
		this.fruitName = fruitName;
	}

	public void setFruitNo(int fruitNo) {
		this.fruitNo = fruitNo;
	}
}
```
- `this.fruitNo`: 현재 객체의 필드
- `fruitNo`: 전달받은 매개변수

### 1.1.2. 현재 객체의 메서드 호출
- 현재 객체의 인스턴스 메서드는 `this.메서드()`로 호출 가능
- 아래 예시에서 `run()`과 `this.run()`은 같은 객체의 메서드를 호출

```java
class Runner {
	void start() {
		run();
		this.run();
	}

	void run() {
		System.out.println("실행");
	}
}
```

### 1.1.3. 현재 객체의 참조 전달 및 반환
- `this`를 인자로 전달하거나 반환할 수 있음
- 새로운 객체를 복사하는 것이 아니라 현재 객체의 참조를 전달

```java
class Fruit {
	private String name;

	Fruit rename(String name) {
		this.name = name;
		return this;
	}

	void register(FruitRegistry registry) {
		registry.add(this);
	}
}

class FruitRegistry {
	void add(Fruit fruit) {
		// 전달받은 객체를 등록
	}
}
```

### 1.1.4. 같은 클래스의 다른 생성자 호출
- `this(...)`는 같은 클래스의 다른 생성자를 호출하는 문법
- `this.필드`처럼 참조를 사용하는 표현과 구분
- 같은 객체를 초기화하며, 별도의 객체를 생성하지 않음
- 생성자끼리 순환하여 호출할 수 없음

```java
class Fruit {
	private String name;

	Fruit() {
		this("이름 없음");
	}

	Fruit(String name) {
		this.name = name;
	}
}
```

---

# 2. 상속 관계에서의 this

## 2.1. this의 타입과 실제 객체
**정의**: `this`의 컴파일 시점 타입은 코드가 선언된 클래스이며, 실제로 가리키는 객체는 해당 클래스 또는 그 자식 클래스의 객체일 수 있음

### 2.1.1. 코드 위치와 실행 대상의 구분
```java
class Parent {
	void printType() {
		System.out.println(this.getClass().getSimpleName());
	}
}

class Child extends Parent {}

// 실행 예시
// Parent object = new Child();
// object.printType(); // Child
```
- `Parent` 내부에서 `this`의 컴파일 시점 타입은 `Parent`
- 실제 호출 대상은 `Child` 객체이므로 실행 중 `this`는 그 객체를 가리킴
- 컴파일 시점에는 타입을 기준으로 접근 가능한 멤버 등을 검사
- 실행 시점에는 현재 객체를 대상으로 필드 접근과 메서드 호출을 수행
- `this`의 기능이 시점에 따라 바뀌는 것이 아니라, 참조의 타입과 실제 객체를 구분하는 것

## 2.2. 부모 생성자와 this

### 2.2.1. 자식 객체 생성 시 부모 생성자 실행
- 자식 객체를 생성하는 과정에는 부모 생성자를 통한 초기화가 포함됨
- `super(...)`는 직접 부모 클래스의 생성자를 호출
- 부모 객체를 별도로 만들거나 현재 객체를 부모 객체로 변경하지 않음

```java
class Parent {
	Parent() {
		System.out.println("부모 생성자: " + this.getClass().getSimpleName());
	}
}

class Child extends Parent {
	Child() {
		super();
		System.out.println("자식 생성자: " + this.getClass().getSimpleName());
	}
}

// new Child(); 실행시 실행결과
// 부모 생성자: Child
// 자식 생성자: Child
```

### 2.2.2. 생성 과정
1. `new Child()`로 객체 메모리를 할당하고 인스턴스 필드를 기본값으로 초기화
2. 생성자 호출 관계에 따라 부모 생성자를 실행
3. 부모 초기화가 끝나면 자식의 필드 초기화식 및 인스턴스 초기화 블록을 실행
4. 위 예시에서 `super()` 다음의 자식 생성자 코드를 실행
5. 정상적으로 생성이 완료되면 객체 참조를 반환
- 부모 생성자 실행 중에도 `this`는 같은 `Child` 객체
- 생성자는 상속되는 메서드가 아니라 초기화 과정에서 호출되는 별도의 구성 요소
- 다른 생성자 호출을 명시하지 않으면 암묵적으로 `super()`를 호출하므로, 접근 가능한 부모의 인자 없는 생성자가 필요
- `this(...)`로 같은 클래스의 다른 생성자를 호출한 경우에는 그 생성자 호출 경로를 통해 부모 생성자가 실행됨

## 2.3. this와 super의 구분

| 표현 | 의미 |
| --- | --- |
| `this.field` | 현재 클래스에서 접근 가능한 필드를 현재 객체에서 사용 |
| `this.method()` | 현재 객체의 메서드 호출. 오버라이딩된 인스턴스 메서드는 실제 객체에 따라 선택 |
| `this(...)` | 같은 클래스의 다른 생성자 호출 |
| `super.field` | 부모 쪽 필드에 접근 |
| `super.method()` | 부모 쪽 메서드 구현을 선택하여 현재 객체를 대상으로 실행 |
| `super(...)` | 부모 생성자 호출 |

- `super.method()`를 실행해도 그 메서드 내부의 `this`가 부모 객체로 바뀌지 않음

---

# 3. 데코레이터에서의 this와 참조

## 3.1. 객체 생성 및 참조 저장

- [[데코레이터 패턴 (Decorator Pattern)]] 참고
- `wrapper`: 감싸는 객체
- `wrappee`: 감싸지는 객체. 원본뿐 아니라 다른 데코레이터도 가능

#### Ex) 데코레이터를 중첩하여 생성

```java
interface IComponent {
	void operation();
}

class ConcreteComponent implements IComponent {
	@Override
	public void operation() {
		System.out.println("원본 기능");
	}
}

abstract class Decorator implements IComponent {
	protected final IComponent wrappee;

	Decorator(IComponent component) {
		this.wrappee = component;
	}

	@Override
	public void operation() {
		this.wrappee.operation();
	}
}

class ComponentDecorator1 extends Decorator {
	ComponentDecorator1(IComponent component) {
		super(component);
	}

	@Override
	public void operation() {
		super.operation();
		System.out.println("장식 1");
	}
}

class ComponentDecorator2 extends Decorator {
	ComponentDecorator2(IComponent component) {
		super(component);
	}

	@Override
	public void operation() {
		super.operation();
		System.out.println("장식 2");
	}
}

public class Main {
	public static void main(String[] args) {
		IComponent obj = new ConcreteComponent();
		IComponent deco3 =
			new ComponentDecorator1(new ComponentDecorator2(obj));
		deco3.operation();
	}
}
```

### 3.1.1. 부모 생성자에 전달되는 객체

- 안쪽 `ComponentDecorator2(obj)`의 생성이 완료된 후, 그 참조가 `ComponentDecorator1`의 생성자 인자로 전달됨
- 두 객체를 초기화하면서 `Decorator` 생성자가 각각 실행됨

| 부모 생성자 실행 시점 | `this`의 실제 객체 | 매개변수 `component` | 저장 결과 |
| --- | --- | --- | --- |
| `ComponentDecorator2` 초기화 | `ComponentDecorator2` | 원본 `obj` | Com2의 `wrappee`에 원본 참조 저장 |
| `ComponentDecorator1` 초기화 | `ComponentDecorator1` | 앞서 생성한 Com2 | Com1의 `wrappee`에 Com2 참조 저장 |

```text
deco3 → ComponentDecorator1 객체
          wrappee → ComponentDecorator2 객체
                      wrappee → ConcreteComponent 객체
```
- `wrappee`는 부모에 선언되어 있지만 각 객체에 별도로 존재하는 인스턴스 필드
- 부모 생성자 안에서 `this`의 타입은 `Decorator`지만, 실제 객체는 생성 중인 Com1 또는 Com2
- `this`와 매개변수 `component`는 서로 다른 객체를 가리킴

---

# 4. 상속 관계에서 this의 동작과 주의점

## 4.1. 부모 메서드에서 자식의 오버라이딩 메서드 호출

```java
class Parent {
	void run() {
		this.work();
	}

	void work() {
		System.out.println("부모 작업");
	}
}

class Child extends Parent {
	@Override
	void work() {
		System.out.println("자식 작업");
	}
}

// new Child().run(); // 자식 작업
```
- 부모에 작성된 메서드라도 실행 대상이 자식 객체이면 오버라이딩된 자식 메서드를 호출할 수 있음
- 자식에서 `super.run()`으로 부모 구현을 선택해도, 그 내부의 `this.work()`는 자식 구현을 호출
- `private` 메서드는 오버라이딩되지 않으며 `static` 메서드도 이와 같은 동적 선택의 대상이 아님

## 4.2. 필드 접근과 메서드 호출의 차이
```java
class Parent {
	String name = "부모";

	void print() {
		System.out.println(this.name);
		this.work();
	}

	void work() {
		System.out.println("부모 작업");
	}
}

class Child extends Parent {
	String name = "자식";

	@Override
	void work() {
		System.out.println("자식 작업");
	}
}

// new Child().print();
// 부모
// 자식 작업
```
- 필드는 오버라이딩되지 않으며, 같은 이름의 자식 필드는 부모 필드를 숨김
- 위 객체에는 부모의 `name`과 자식의 `name`이 각각 존재
- `Parent.print()`의 `this.name`은 컴파일 시점 타입을 기준으로 부모 필드를 선택
- `this.work()`는 실제 객체를 기준으로 자식의 오버라이딩 메서드를 선택

## 4.3. 부모 생성자에서 자식 메서드를 호출하는 경우

```java
class Parent {
	Parent() {
		this.print();
	}

	void print() {}
}

class Child extends Parent {
	int value = 10;

	@Override
	void print() {
		System.out.println(value);
	}
}

// new Child(); // 0
```
1. 객체 할당 시 `value`는 기본값인 `0`으로 초기화됨
2. 부모 생성자에서 자식의 `print()`가 호출됨
3. 이 시점에는 `value = 10`이 실행되지 않아 `0` 출력
4. 부모 생성자가 끝난 후 자식의 필드 초기화식으로 `10` 저장

- 생성 중에도 오버라이딩된 메서드는 실제 객체를 기준으로 선택됨
- 아직 초기화되지 않은 자식 상태에 접근할 수 있으므로, 생성자에서 오버라이딩 가능한 메서드 호출은 피하는 것이 좋음
