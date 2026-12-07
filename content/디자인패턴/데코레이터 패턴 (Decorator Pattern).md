- https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%EB%8D%B0%EC%BD%94%EB%A0%88%EC%9D%B4%ED%84%B0Decorator-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90
# 1. 데코레이터 패턴
## 1.1. 데코레이터 패턴
**정의**: 객체에 대한 기능 확장이나 변경 필요시 객체의 합성을 통해 상속대신 쓸 수 있는 유연한 대안 구조 패턴

![[Pasted image 20260926231037.png]]
- **Component (Interface)**: 원본 객체와 장식된 객체 모두를 묶는 역할
- **ConcreteComponent**: 원본 객체 (데코레이팅 할 객체)
- **Decorator**: 추상화된 장식자 클래스
	- 원본 객체를 합성(composition)한 wrappee 필드와 인터페이스의 구현 메서드를 지님
- **ConcreteDecorator**: 구체적인 장식자 클래스
	- 부모 클래스가 감싸고 있는 하나의 Component를 호출하면서 호출 전/후로 부가적인 로직을 추가

### 1.1.1. 데코레이터 패턴 흐름
```java
// 원본 객체와 장식된 객체 모두를 묶는 인터페이스
interface IComponent {
	void operation();
}

// 장식된 원본 객체
class ConcreteComponent implements IComponent {
	public void operation() {
	}
}

// 장식자 추상 클래스
abstract class Decorator implements IComponent {
	IComponent wrappee; // 원본 객체를 composition
	
	Decorator(IComponent component) {
		this.wrappee = component;
	}
	
	public void operation() {
		wrappee.operation();
	}
}

//장식자 클래스
class ComponentDecorator1 extends Decorator {
	
	ComponentDecorator1(IComponent component) {
		super(component);
	}
	
	public void operation() {
		super.operation(); // 원본 객체를 상위 클래스의 위임을 통해 실행
		extraOperation(); //
	}
	
	void extraOperation() {}
}
	
class ComponentDecorator2 extends Decorator {

	ComponentDecorator2(IComponent component) {
		super(component);
	}
	
	public void operation() {
		super.operation();
		extraOperation();
	}
	
	void extraOperation(){
	}
}
```

#### 클래스 흐름
```java
public class Client {
	public static void main(String[] args) {
		//1. 원본 객체 생성
		IComponent obj = new ConcreteComponent();
		
		//2. 장식 1 하기
		IComponent deco1 = new ComponentDecorator1(obj);
		deco1.operation();
		
		//3. 장식 2 하기
		IComponent deco2 = new ComponentDecorator2(obj);
		deco2.operation();
		
		//4. 장식 1 + 2 하기
		IComponent deco3 = new ComponentDecorator1(new ComponentDecorator2(obj));
	}
}
```

- `Decorator(IComponent component)`의 `this.wrappee = component;`에서 `this`는 별도의 부모 객체가 아니라 **현재 생성 중인 자식 객체**를 가리킨다는 점을 이해하면, 4번 예시의 동작을 이해할 수 있다
	- [[this]] 참고

## 1.2. 데코레이터 패턴 특징
### 1.2.1. 패턴 사용 시기
- 객체 책임과 행동이 동적으로 상황에 따라 다양한 기능이 빈번하게 추가/삭제되는 경우
- 객체의 결합을 통해 기능이 생성될 수 있는 경우
- 객체를 사용하는 코드를 손상시키지 않고 런타임에 객체에 추가 동작을 할당할 수 있어야 하는 경우
- 상속을 통해 서브클래싱으로 객체의 동작을 확장하는 것이 어색하거나 불가능 할 때

### 1.2.2. 패턴 장점
- 데코레이터를 사용하면 서브클래스를 만들때보다 훨씬 더 유연하게 기능을 확장 가능
- 객체를 여러 데코레이터로 래핑하여 여러 동작을 결할할 수 있음
- 컴파일 타임이 아닌 런타임에 동적으로 기능 변경 가능
- 각 장식자 클래스마다 고유의 책임을 가져 [[단일 책임 원칙 (SRP)]]을 준수
- 클라이언트 코드 수정없이 기능 확장 필요시 장식자 클래스를 추가하면 되니 [[OCP (Open-Closed Principle, 개방 폐쇄 원칙)]]을 준수
- 구현체가 아닌 인터페이스를 바라봄으로써 [[의존성 역전 원칙 (DIP)]]을 준수

### 1.2.3. 패턴 단점
- 만일 장식자 일부를 제거하고 싶다면, Wrapper 스택에서 특정 wrapper를 제거하는 것은 어려움
	- 중첩된 장식자들중 중간 장식자를 빼려면, 내부 참조 연결을 바꿔야함
- 데코레이터를 조합하는 초기 생성코드가 가독성이 떨어짐
	- `new A(new B(new C(new D)))
- 데코레이팅 순서에 따라 스택 순서가 결정됨, 순서에 의존하지 않는 방식으로 데코레이터 구현은 어려움

# 2. 데코레이터 패턴 예제
## 2.1. 라이플 악세서리 설계![[Pasted image 20260928040358.png|504]]

### 2.1.1. 라이플 악세서리 설계 해결책
1. 장착 부품을 인터페이스로 정의하여 관리
2. 데코레이터 패턴을 활용

### 2.1.2. 데코레이터 패턴
```java
// 장식자 추상 클래스
abstract class WeaponAccessory implements Weapon {
    private Weapon rifle;

    WeaponAccessory(Weapon rifle) { this.rifle = rifle; }

    @Override
    public void aim_and_fire() {
        rifle.aim_and_fire(); // 위임
    }
}

// 장식자 클래스 (조준경)
class Scoped extends WeaponAccessory {

    Scoped(Weapon rifle) { super(rifle); }

    @Override
    public void aim_and_fire() {
        aiming();
        super.aim_and_fire(); // 부모 메서드를 호출함으로써 자신을 감싸고 있는 장식자의 메서드를 호출
    }

    public void aiming() {
        System.out.println("조준 중..");
    }
}

// 장식자 클래스 (개머리판)
class Buttstock extends WeaponAccessory {

    Buttstock(Weapon rifle) { super(rifle); }

    @Override
    public void aim_and_fire() {
        holding();
        super.aim_and_fire(); // 부모 메서드를 호출함으로써 자신을 감싸고 있는 장식자의 메서드를 호출
    }

    public void holding() {
        System.out.println("견착 완료");
    }
}
```

```java
public class Client {
    public static void main(String[] args) {

        // 1. 개머리판을 장착하고 스코프를 달은 총
        Weapon buttstock_scoped_rifle = new Buttstock(new Scoped(new BaseWeapon()));
        buttstock_scoped_rifle.aim_and_fire();

        //2. + 개머리판 + 스코프가 달린 총
        Weapon buttstock_scoped_generade_rifle = new Buttstock(new Scoped(new BaseWeapon()));
        buttstock_scoped_generade_rifle.aim_and_fire();
    }
}
```