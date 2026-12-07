- https://inpa.tistory.com/entry/JAVA-%E2%98%95-%EC%A0%9C%EB%84%A4%EB%A6%AD-%EC%99%80%EC%9D%BC%EB%93%9C-%EC%B9%B4%EB%93%9C-extends-super-T-%EC%99%84%EB%B2%BD-%EC%9D%B4%ED%95%B4
# 1. 와일드카드
**정의**: 제네릭 내 `?` 키워드
- [[제네릭 (Generics)]]에서 타입을 특정하지 않고 범위를 표현하기 위한 문법
```java
List<?> list;
// 어떤 타입이든 올 수 있음
```
**목적**
- 타입 호환이 되지 않는 제네릭은 불공변(invariant)의 문제점을 보완하기 위해 사용됨

## 1.1. 타입 제한 연산자 (Type Bound Operator)
**정의**: 제네릭에서 허용 가능한 타입 범위를 제한하는 연산자
- `<?>` 형태의 와일드카드는 `Object` 클래스를 허용하는 것과 다를 바가 없음
### 1.1.1. 상한 제한(Upper Bound)
- `<? extends T>`: T 또는 T의 하위 타입(자식 타입)만 허용
```java
List<? extends Number>
// 아래의 제네릭 허용
List<Integer>
List<Double>
List<Long>
```
### 1.1.2. 하한 제한(Lower Bound)
- `<? super T>` : T 또는 T의 상위 타입(부모 타입)만 허용
```java
List<? super Integer>
// 아래의 제네릭 허용
List<Integer>
List<Number>
List<Object>
```

### Cf) 와일드 카드를 사용하지 않는 타입 한정 연산자
```java
List<T extends Q>
```

## 1.2. 공변성과 반공변성
- 자바의 제네릭(Generic)은 기본적으로 불공변(Invariant)이다.  
	- 즉, 클래스 간에 상속 관계가 존재하더라도 제네릭 타입 간에는 자동으로 상속 관계가 성립하지 않는다.  
	- 예를 들어 `Integer`는 `Number`의 하위 타입이지만, `List<Integer>`는 `List<Number>`의 하위 타입이 아니다.
  
### 1.2.1. 변성(Variance)의 종류  
- 공변(Covariant)  
	- `S`가 `T`의 하위 타입이면, `S[]`는 `T[]`의 하위 타입이다.  
	- 자바 배열은 공변성을 지원한다.  
	- 예: `Integer[]` → `Number[]` 
- 불공변(Invariant)  
	- `List<S>`와 `List<T>`는 서로 아무 관계가 없다.  
	- 자바 제네릭은 기본적으로 불공변이다.  
- 반공변(Contravariant)  
	- `S`가 `T`의 하위 타입이면, `Consumer<T>`는 `Consumer<S>`의 하위 타입이다.  
	- 자바에서는 주로 `? super T` 형태로 표현한다.

### 1.2.2. 와일드카드로 변성의 적용
1. 상한 경계 와일드카드 (`<? extends T>`): 공변성 적용
2. 하한 경계 와일드카드 (`<? super T>`): 반공변성 적용

이러한 부분적 변성을 부여하여 유연한 코드를 구현토록 만드는 자바의 방식을
**사용지점 변성(use0site variance)** 라고 한다.


## 1.3. 와일드카드 + 타입 한정 연산자 사용시 휴리스틱
- 해당 경우 제네릭이 변성을 가져 객체를 다루는데 유연함을 가지지만 결국 해당 객체의 특정 사용 시점에서는 객체를 어떤 클래스로 특정해줘야 하는지에 대한 어려움이 생긴다.
- 이를 저장(GET)과 삽입(SET)의 관점에서 바라보고 적용편한 휴리스틱을 제공하겠다.
1. 상한 경계 와일드카드(`List<? extends U>`) 사용 시 휴리스틱
	- GET: U 타입으로 객체 받기
	- SET: 어떠한 타입의 자료도 특정하지 않기 (null만 허용)
```java
class FruitBox {
    public static void method(List<? extends Fruit> item) {
        // 안전하게 꺼내려면 Fruit 타입으로만 받아야한다
        Fruit f1 = item.get(0);

        Apple f2 = (Apple) item.get(0); // ! 잠재적 ERROR
        Banana f3 = (Banana) item.get(0); // ! 잠재적 ERROR
    }
}

public class Main {
    public static void main(String[] args) {
        List<Banana> bananas = new ArrayList<>(
                Arrays.asList(new Banana(), new Banana(), new Banana())
        );
        FruitBox.method(bananas);
    }
}
```
- `item`은 `Fruit`의 다양한 하위 타입 리스트가 전달될 수 있다.
- 따라서 컴파일러는 요소를 “최소한 `Fruit`이다” 까지만 보장할 수 있다.
- 즉, `Apple`인지 `Banana`인지와 같은 구체 타입은 확정할 수 없다.

2. 하한 경계 와일드카드(`List<? super U>`) 사용 시 휴리스틱
	- GET: Object 타입으로 객체 받기
	- SET: U와 U의 자손 객체만 받을 수 있음
```java
class FruitBox {
	public static void method(List<? super Fruit> item) {
		// 안전하게 꺼내려면 Object 타입으로만 받아야한다
		Object f1 = item.get(0);
	}
}

public class Main {
	public static void main(String[] args) {
		List<Food> foods = new ArrayList<>(
			Arrays.asList(new Food(), new Food(), new Food())
		);
		FruitBox.method(foods);
	}
}
```
- `item`은 `Fruit`의 최종 상위 타입인` Object`까지 포함하기에 받을땐 `Object로` 받는 경우가 가장 안전함
- 반대로 값을 저장할 때는 `Fruit` 또는 `Fruit`의 자손 타입만 안전하게 넣을 수 있다.  
- `Food`, `Object`처럼 하한 경계 타입인 `Fruit`보다 상위 타입의 객체는 저장할 수 없다.

3. 와일드카드(`List<?>`)만 사용 시 휴리스틱
	- GET: 안전하게 받을시 `Object` 로 받아야함 **super의 특징**
	- SET: 어떠한 타입의 자료도 넣을수 없음 (null 만 가능) **extends의 특징**
```java
class FruitBox {
    static void method(List<?> item) { 
        // 꺼내는건 Object 타입만 가능
        Object f1 = item.get(0);

        Food f2 = (Food) item.get(0); // ! 잠재적 ERROR
        Fruit f3 = (Fruit) item.get(0); // ! 잠재적 ERROR
        Apple f4 = (Apple) item.get(0); // ! 잠재적 ERROR
        Banana f5 = (Banana) item.get(0); // ! 잠재적 ERROR
    }
    static void method2(List<?> item) {
        // 저장은 NO (null만 저장)
        item.add(new Object()); // ! ERROR
        item.add(new Food()); // ! ERROR
        item.add(new Fruit()); // ! ERROR
        item.add(new Apple()); // ! ERROR
        item.add(new Banana()); // ! ERROR
        item.add(null);
    }
}
```

## 1.4. 와일드카드의 사용
- 와일드카드는 이미 설계된 제네릭 클래스나 메서드를 사용할 때 타입 관계를 유연하게 만들기 위해 사용
- 와일드카드는 “**타입 변수 선언**”에는 사용불가
```java
// 1.잘못된 방식
class Sample<? extends T>{} //Error

// 2.옳은 방식
class Sample<T extends Fruit>{
	private T value;
}
```
- 만약 1의 문법이 존재한다 하더라도, 2의 문법은 1의 문법의 목적을 포함하며 타입 파라미터에 이름을 부여하여 재사용성을 높이는 추가적인 기능을 수행한다.
### Cf) 와일드카드의 올바른 사용
```java
class Sample<T> {
	public static <E> void run(List<? super E> l) {}
}

public class Main {
	public static void main(String[] args) {
		Sample<?> s2 = new Sample<String>();
		Sample<? extends Number> s1 = new Sample<Integer>();
        Sample.run(new ArrayList<>());
	}
}
```
# 2. PECS
- 상한 경계 와일드카드(`List<? extends U>`)와 하한 경계 와일드카드(`List<? super U>`)를 적절한 시점에 사용을 도와주는 공식
- 조슈아 블로흐(Joshua J. Bloch)의 Effective Java에서 언급됨

## 2.1. PECS 공식
**정의**: Producer-Extends / Consumer-Super 의 약어
- 생산자
	- 컬렉션이 T 타입 객체를 외부에 제공하는 역할이면 `<? extends T>` 사용  
- 소비자
	- 컬렉션이 T 타입 객체를 전달받는 역할이면 `<? super T>` 사용

> **생산과 소비는 컬렉션의 입장이다.**
### 2.1.1. Producer(생산자)
```java
public class Main {
	static void printFruit(List<? extends Fruit> box) {
		// box.get(0)을 통해 fruit 객체가 생산됨
		Fruit fruit = box.get(0);
		System.out.println(fruit);
	}
	
	public static void main(String[] args) {
		List<Apple> apples = List.of(new Apple());
		
		printFruit(apples);
	}
}
```
- 해당 구조는 객체지향의 [[LSP (Liskov Substitution Principle 리스코프 치환 원칙)]]과 연결된다.
	- LSP가 준수되어있다면 `Fruit`의 하위 타입 객체는 `Fruit` 타입으로 안전하게 치환 가능할 것이다.
	- 따라서 컬렉션 내부 객체를 `Fruit` 타입 받는 것이 안전한 생산이다.

### 2.1.2. Consumer(소비자)
```java
public class Main {
	static void putFruit(List<? super Fruit> box) {
	// new 객체()를 통해 box 컬렉션 안으로 Fruit 객체가 받아들여짐
		box.add(new Fruit());
		box.add(new Apple());
	}
	
	public static void main(String[] args) {
		List<Object> objects = new ArrayList<>();
		
		putFruit(objects);
	}
}
```
- `Fruit` 혹은 `Fruit`의 하위 타입 객체는 최소한 `Fruit` 타입으로 취급 가능하므로 컬렉션 내부로 안전하게 전달할 수 있다.
-  반면 실제 컬렉션의 타입이 `List<Object>`인지 `List<Fruit>`인지 알 수 없기 때문에 객체를 꺼낼 때(GET)는 `Object` 타입으로만 안전하게 받을 수 있다.