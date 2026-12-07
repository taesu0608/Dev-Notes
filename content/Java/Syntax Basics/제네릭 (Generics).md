# 1. 제네릭 (Generics)
## 1.1. 제네릭 (Generics)
**정의**: 타입을 일반화하여 하나의 클래스, 인터페이스, 메서드를 다양한 타입에 대해 재사용할 수 있도록 하는 기능
### 1.1.1. 제네릭의 목적
- 타입 안정성(Type Safety)를 보장하기 위함
```java
List<String> list = new ArrayList<>();
list.add("A");
list.add(10); // 컴파일 오류
```

### 1.1.2. 제네릭의 동작 방식
- 클래스가 사용할 타입의 결정 권한을 외부에 위임
```java
class Box<T> {
    T value;
}

Box<String> stringBox = new Box<>();
Box<Integer> integerBox = new Box<>();
```

## 1.2. 타입 파라미터(Type Parameter), 타입 인자(Type Argument)
### 1.2.1. 파라미터와 인자
- **파라미터(Parameter)**: 메서드 **정의부**에 선언된 변수 (형식적인 값)
- **인자(Argument)**: 메서드 **호출 시** 실제로 전달하는 값 (실제 값)
1. 타입 파라미터(Type Parameter)
	- Ex) `<T>`, `<E>`, `<K, V>`
	- 정의 시점에 사용
```java
// 정의부
class Box<T> {}
```

2. 타입 인자(Type Argument)
	- Ex) `<String>`, `<Integer>`
	- 사용 시점에 넣는 실제 타입
```java
//호출부
Box<String> box = new Box<>();
```

### 1.2.2. 제네릭 타입 치환 (Type Substitution)
- 타입 파라미터는 컴파일 시점에 실제 타입 인자로 대체되어 제네릭 내부 전체에 타입 정보를 전파한다.
```java
class Box<T> {
	private T value;
	
	public T getValue() {
		return value;
	}
	
	public void setValue(T value) {
		this.value = value;
	}
}
```

```java
Box<String> box = new Box<>();
```

#### 컴파일러 관점 타입 전파 이후
```java
class Box {
    private String value;

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
```

## 1.3. 제네릭 클래스/인터페이스/메서드

### 1.3.1. 제네릭 클래스 (Generic Class)
- 타입 파라미터를 사용하여 정의된 클래스
- 클래스가 사용할 타입을 외부에서 결정한다.
- 하나의 클래스를 다양한 타입에 대해 재사용할 수 있다.

```java
class Box<T> {
    private T value;

    public void setValue(T value) {
        this.value = value;
    }

    public T getValue() {
        return value;
    }
}

Box<String> stringBox = new Box<>();
Box<Integer> integerBox = new Box<>();
```

### 1.3.2. 제네릭 인터페이스 (Generic Interface)
- 타입 파라미터를 사용하여 정의된 인터페이스
- 구현 클래스가 사용할 타입을 외부에서 결정한다.

```java
interface Repository<T> {
    void save(T data);
    T find();
}

class MemberRepository implements Repository<String> {

    @Override
    public void save(String data) {
        System.out.println(data);
    }

    @Override
    public String find() {
        return "member";
    }
}
```

### 1.3.3. 제네릭 메서드 (Generic Method)
- 메서드 자체가 타입 파라미터를 선언하는 메서드
- 클래스의 제네릭과는 독립적으로 동작할 수 있다.

```java
class Util {

    public static <T> T getElement(T value) {
        return value;
    }
}

String str = Util.getElement("Hello");
Integer num = Util.getElement(100);
```

#### 클래스 제네릭과 제네릭 메서드의 차이

```java
class Box<T> {

    // 클래스의 타입 파라미터(T)를 사용하는 일반 메서드
    public T get(T value) {
        return value;
    }

    // 메서드가 독립적으로 타입 파라미터(U)를 선언
    public <U> U print(U value) {
        return value;
    }
}
```

| 구분 | 클래스 제네릭 | 제네릭 메서드 |
|------|--------------|--------------|
| 타입 선언 위치 | 클래스 | 메서드 |
| 적용 범위 | 클래스 전체 | 해당 메서드 |
| 독립성 | 클래스 생성 시 결정 | 호출 시마다 결정 |
## 1.4. 제네릭 제한(`extends`)
- https://growingsoksok.tistory.com/100
### 1.4.1. extends
- `extends` + 최상위클래스
- 최상위클래스의 하위클래스(자식클래스)들만 허용 (최상위 클래스 포함)
```java
class Box <T extends Number> {}
// Number 및 하위클래스 허용(Integer, Float, etc)
```

### 1.4.2. 타입 제한의 유형
1. 클래스 타입 제한
2. 인터페이스 타입 제한
3. 메서드 타입 제한
#### 1. 클래스 타입 제한
- 클래스의 인스턴스 생성 시, 클래스에서 사용하는 데이터의 범위를 제한
- 최상위클래스 및 해당 클래스의 하위 클래스(자식클래스)들만 허용
```java
class Age <T extends Number> {
	void add(T a, T b) {}
	void min(T a, T b) {}
}

public class Test {
	public static void main(String[] args) {
		// Number(상한)만 받도록 제한
		Age<Number> age1 = new Age<>();
		Age<Integer> age2 = new Age<>();
		Age<Float> age3 = new Age<>();
		
		
	}
}
```

#### 2. 인터페이스 타입 제한
- 인터페이스를 구현한 클래스들만 제네릭 허용
```java
// 인터페이스
interface Eating {
	public void eatingIt();
}

// 인터페이스 구현 클래스
class Animal implements Eating {
	@Override
	public void eatingIt() {
		System.out.println("사료 먹기");
	}
}

// T의 범위 제한
class FeedingCenter<T extends Eating> {
	T target;
	
	public FeedingCenter(T target) {
		this.target = target;
	}
	
	public void feed() {
		target.eatingIt();
	}
}
```

#### 3. 메서드의 타입 제한
- 해당 메서드의 매개변수 타입이 제한됨
```java
class Animal<T> {
	// 타입 파라미터로 제네릭을 사용하는 일반 메서드
	public void getElement(T x){}
	
	// 타입 파라미터 + 반환 타입을 제네릭을 사용하는 메서드
	public T getElement(T x){}
	
	// static 메서드를 위한 타입 파라미터 선언
	public static <T> T independentGetElement2(T x) {
		return x;
	}
	
	// 독립적인 제네릭 메서드 제한한
	public <T extends Number> void getAge(T num) {
		System.out.println(num);
	}
}

public class Main {
	public static void main(String[] args) {
		Animal<String> a = new Animal<>();
		
		a.getAge(10); // Integer
		a.getAge(1.11); // Double
		a.getAge(9.61F); // Float
		
		a.getAge("string 불가"); // Number타입 (하위 타입까지)이외에는 불가
	}
}
```
## 2. 제네릭 - 공변(Covariant), 불공변(Invariant), 반공변(Contravariant)
- https://amenable.tistory.com/115
## 2.1. 공변, 불공변, 반공변
- 변성(Variance): 타입의 계층 관계에서 서로 다른 타입 간에 어떠한 관계가 있는지 나타내는 것
- 변성의 3가지 종류
	- 공변(Covariant): S 가 T의 하위 타입이면,`S[]`는 `T[]`의 하위 타입이다.
	- 불공변(Invariant): `List<S>`와 `List<T>`는 관계가 없다.
	- 반공변(Contravariant): S 가 T의 하위 타입이면, `T[]`는 `S[]`의 하위 타입이다. 

### 2.1.1. 제네릭은 공변성이 없다.
- 자바에서 배열은 공변이고, 제네릭은 불공변이다.
- 객체 타입의 관계에서 A가 B의 하위 타입일 때, 배열 `A[]`는 `B[]`의 하위 타입이지만` List<A>`는 `List<B>`의 하위 타입이 아니다.

```java
public static void main(String[] args){
	//배열은 공변
	Object[] covariance = new Integer[10];
	
	// 제네릭은 불공변
	List<Object> invariance = new List<Integer>;
}
```

### 2.1.2. 불공변의 문제점
배열과 리스트의 값은 `print()` 를 이용해서 출력했을때, 배열은 다형성의 특징을 이용하여 `print()` 를 만들 수 있다.

```java
public static void print(Object[] arr) {
	for(Object i : arr){
		System.out.println(i);
	}
}

public static void main(String[] args) { 
	String[] strings = {"1", "2", "3"};
	print(strings);
	
	Integer[] integers = {1, 2, 3};
	print(integers); 
}
```

하지만, 제네릭의 경우 불공변이기에 컴파일 에러 발생
```java
public static void print(List<Object> arr) {
	for(Object i : arr) {
		System.out.println(i);
	}
}

public static void main(String[] args) {
	List<String> strings = List.of("1","2","3");
	print(strings); // 컴파일 에러
	
	List<Integer> integers = List.of(1,2,3);
	print(integers); // 컴파일 에러
	
	List<Object> objects = List.of(1,2,3);
	print(objects);  // 컴파일 성공
}
```

#### 제네릭을 사용하지 않고 타입인자로만 구현
```java
public static void printString(List<String> arr) {
	for(Object i : arr) {
		System.out.println(i);
	}
}

public static void printInteger(List<Integer> arr) {
	for(Object i : arr) {
		System.out.println(i);
	}
}

public static void main(String[] args) {
	List<String> strings = List.of("1", "2", "3");
	printString(strings);
	
	List<Integer> integers = List.of(1, 2, 3);
	printInteger(integers);
}
```


# 3. 와일드카드
- [[와일드카드 (Wildcard)]]: 불공변(invariance)인 제네릭 타입을 유연하게 사용할 수 있도록 하는 문법