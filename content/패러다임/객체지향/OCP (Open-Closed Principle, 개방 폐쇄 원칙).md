- https://inpa.tistory.com/entry/OOP-%F0%9F%92%A0-%EC%95%84%EC%A3%BC-%EC%89%BD%EA%B2%8C-%EC%9D%B4%ED%95%B4%ED%95%98%EB%8A%94-OCP-%EA%B0%9C%EB%B0%A9-%ED%8F%90%EC%87%84-%EC%9B%90%EC%B9%99

# 1. 개방 폐쇄 원칙 (OCP)
**정의**: 개방적인 확장, 폐쇄적인 수정
- SOLID의 두 번째 원칙
	- S: SRP (단일 책임 원칙)
	- **O: OCP (개방-폐쇄 원칙)**
	- L: LSP (리스코프 치환 원칙)
	- I: ISP (인터페이스 분리 원칙)
	- D: DIP (의존성 역전 원칙)

## 1.2. OCP의 목적
### 1.2.1. 높은 응집도와 낮은 결합도  (High Coherence And Low Coupling)
1. **높은 응집도**
	- 하나의 모듈, 클래스가 하나의 관심사에만 집중되어 있다
	- 클래스 레벨 뿐 아니라 패키지, 컴포넌트, 모듈에 이르기까지 다양한 부분에서 적용
2. **낮은 결합도**
	- 모듈과 모듈사이의 의존 정보
### 1.2.1. 개방
- 공통 메서드 명세를 인터페이스로 오픈하여 구현체 추가, 교체를 통해 메서드 동작을 확장하는 방식
1. 조합을 통합 메서드 확장
2. 상속을 통한 메서드 확장장
### 1.2.2. 폐쇄
- 공통 인터페이스에 의존하여, 구현체가 추가·교체되어도 이를 사용하는 기존 코드는 수정하지 않도록 하는 방식

#### Ex) 정책에 따른 내부로직 변경
- 구현체 각각의 내부로직이 상이
- 가장 전형적인 OCP 확장 방식
```java
public interface DiscountPolicy {  
	int discount(int price);  
}

// 고정 금액 할인 구현체
public class FixDiscountPolicy implements DiscountPolicy {  
  
private final int discountAmount;  
  
	public FixDiscountPolicy(int discountAmount) {  
		this.discountAmount = discountAmount;  
	}  
  
@Override  
	public int discount(int price) {  
		return price - discountAmount;  
	}  
}

// 정가율 할연 구현체
public class RateDiscountPolicy implements DiscountPolicy {  
  
	private final double discountRate;  
  
	public RateDiscountPolicy(double discountRate) {  
		this.discountRate = discountRate;  
	}  
  
@Override  
	public int discount(int price) {  
		return (int) (price * (1 - discountRate));  
	}  
}
```
---
# 2. 메서드 확장
## 2.1. 메서드 확장 (조합)
**정의**: 상속 없이 다른 객체를 포함하며, 그 객체의 메서드를 호출하거나 작업을 위임하여 동작을 확장하는 방식
### 2.1.1. 위임을 위한 메서드 확장
- 내부에 협력 객체를 두고, 해당 객체에 작업을 위임
- 공통 인터페이스에 의존하여 추가, 교체된 구현체를 기존 호출 코드에서 수정하지 않고 동작을 확장할 수 있음
#### Ex) 협력 객체 사용
```java
class OrderService {  
	private final PaymentService paymentService;  
  
	public void order() {  
		paymentService.pay();  
	}  
}
```

### 2.2.2. 부가 기능을 위한 메서드 확장
- 기존 객체의 호출 전후에 로깅, 캐싱, 인증, 검증, 트랜잭션 등의 기능을 추가
- 기존 객체와 같은 인터페이스를 구현하고 해당 객체를 감싸는 방식은 [[데코레이터 패턴 (Decorator Pattern)]] 에 해당
### 2.2.3. 여러 객체를 활용한 메서드 확장
- 여러 협력 객체에 작업을 나누어 위임하여 기능을 구성
- 공통 인터페이스를 따르는 객체들을 목록 등으로 받아 순회하도록 구성하면, 기존 처리 로직을 수정하지 않고 협력 객체를 추가할 수 있음

#### Ex) 공통 인터페이스를 따르는 검증 객체 목록으로 주문 검증 확장
```java
// 공통 인터페이스
interface OrderValidator {
    void validate();
}

// 기존 검증 구현체
class StockValidator implements OrderValidator {
    @Override
    public void validate() {
        System.out.println("재고 검증");
    }
}

// 새롭게 추가한 검증 구현체
class AddressValidator implements OrderValidator {
    @Override
    public void validate() {
        System.out.println("배송지 검증");
    }
}

class OrderService {
    private final List<OrderValidator> validators;

    OrderService(List<OrderValidator> validators) {
        this.validators = validators;
    }

    public void order() {
        // 검증 객체가 추가되어도 이 처리 로직은 그대로 유지됨
        for (OrderValidator validator : validators) {
            validator.validate();
        }

        System.out.println("주문 처리");
    }
}

public class Main {
    public static void main(String[] args) {
        // 기존: 재고 검증
        OrderService before = new OrderService(List.of(
        ));
        before.order();

        // 확장: 목록에 배송지 검증 객체 추가
        // 객체를 구성하는 코드는 바뀌지만 OrderService는 수정하지 않음
        OrderService after = new OrderService(List.of(
            new StockValidator(),
            new AddressValidator()
        ));
        after.order();
    }
}
```
## 2.2. 메서드 확장 (상속)
**정의**: 부모 클래스를 상속하고, 메서드를 재정의하거나 추상 메서드를 구현하여 동작을 확장하는 방식

### 2.2.1. 기존 메서드 재정의
- 부모 클래스에 구현된 메서드를 자식 클래스에서 오버라이딩하여 동작을 변경
#### Ex) 상속관계에서의 재정의
```java
class Animal {  
	void sound() {  
	System.out.println("...");  
	}  
}  
  
class Dog extends Animal {  
@Override  
void sound() {  
	System.out.println("멍멍");  
	}  
}
```

### 2.3.2. 추상메서드 구현
- 부모 추상 클래스가 메서드 명세를 선언하고, 자식 클래스가 구체적인 동작을 구현
- 추상 메서드 구현도 오버라이딩에 해당
#### Ex) 결제 방식별 추상 메서드 구현
``` java
abstract class Payment {
    abstract void pay(); // 메서드 선언만 존재
}

class KakaoPayment extends Payment {
    @Override
    void pay() { // 추상 메서드를 오버라이딩하여 구현
        System.out.println("카카오페이 결제");
    }
}
```