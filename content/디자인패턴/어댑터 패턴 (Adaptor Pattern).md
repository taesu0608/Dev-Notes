# 1. 어댑터 패턴
**정의**: 호환성이 없는 인터페이스 
1. 합성(Composition)을 통한 호환
	- 객체 어댑터
2. 상속(Inheritance)을 통한 호환
	- 클래스 어댑터

> 상속과 합성으로 발생되는 차이는 객체의 생성 유무
### 1.1.1. 객체 어댑터(Object Adaptor)
- 합성(Composition)된 멤버에게 위임을 이용한 어댑터 패턴
- 클라이언트의 요청을 받아, 자신이 참조하는 **Adaptee**의 메서드를 호출해 실제 작업을 **Adaptee**에 위임함
	- 위임(Delegation): 요청을 받은 객체가 요청 처리의 전부 혹은 일부를 다른 객체에 맡기는 것
- 합성을 사용하면 같은 어댑터 클래스에서 생성 시점에 전달받은 객체에 따라 위임 대상을 선택할 수 있다
![[Pasted image 20261123210209.png]]

```java
class Service {
	void specificMethod(int specialData) {
		System.out.println("기존 서비스 기능 호출 + " + specialData);
	}
}

// Clien Interface: 클라이언트가 접근해서 사용할 고수준의 어댑터 모듈

interface Target {
	void method(int data);
}

class Adapter implements Target {
	Service adaptee;
	
	// 어댑터가 인스턴스화되면 호환시킬 기존 서비스를 결정
	Adapter(Service adaptee) {
		this.adaptee = adaptee;
	}
	
	public void method(int data) {
		adaptee.specificMethod(data);
	}
}
```
``` java
class Client {
	public static void main(String[] args) {
		Target adapter = new Ad
	}
}
```

### 1.1.2. 클래스 어댑터 (Class Adapter)
- 클래스 상속을 이용한 어댑터 패턴
- Adaptee(Service)를 상속했기 때문에 따로 **객체 구현없이** 코드 재사용 가능
- Java는 클래스의 다중 상속을 지원하지 않으므로, `Target`과 `Adaptee`가 모두 클래스라면 두 클래스를 상속하는 방식의 클래스 어댑터를 구현할 수 없음
![[Pasted image 20261125015839.png]]
```java
class Service {
	void specificMethod (int specialData) {
		System.out.println("기존 서비스 기능 호출 + " + specialData);
	}
	
	interface Target {
		void method (int data);
	}
	
	class Adapter extends Service implements Target {
		public void method (int data) {
			specificMethod(data);
		}
	}
}
```

```java
class Client {
	public static void main(String[] args) {
		Target adapter = new Adapter();
		adapter.method(1);
	}
}
```

## 1.2. 어댑터 패턴 특징
### 1.2.1. 패턴 사용 시기
- 기존의 클래스(레거시 코드)를 새로운 인터페이스에 맞게 수정하고 싶을때

### 1.2.2. 패턴 장점
- [[단일 책임 원칙 (SRP)]]을 만족
- 기존 클래스 코드를 수정하지 않고 클라이언트 인터페이스를 통해 어댑터와 작동하기에 [[OCP (Open-Closed Principle, 개방 폐쇄 원칙)]]을 만족
- 어댑터 패턴 적용 이후 버그 발생 시, 어댑터 클래스를 중점으로 조사하면 됨

### 1.2.3. 패턴 단점
- 새로운 인터페이스와 어댑터 클래스 도입으로 복잡성 증가
- 직접 기존 클래스를 변경하는 것이 비용이 적을 경우도 존재