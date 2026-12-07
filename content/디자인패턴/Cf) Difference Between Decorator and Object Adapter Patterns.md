### 패턴 유사점
- [[데코레이터 패턴 (Decorator Pattern)]]과 [[어댑터 패턴 (Adaptor Pattern)#1.1.1. 객체 어댑터(Object Adaptor)|객체 어댑터 패턴]]은 감쌀 객체를 필드에 보관하고, 클라이언트로부터 받은 요청의 실제 작업을 그 객체에 위임함
- 두 패턴 모두 객체 합성(composition)과 위임(delegation)을 사용함

### 패턴 차이점
- **데코레이터**는 감싸는 객체와 감싸이는 객체가 **같은 공통 타입**을 따름
	- 공통 타입이 인터페이스면 구현(`implements`), 클래스면 상속(`extends`)
  - 공통 타입에 선언된 메서드를 오버라이딩하고, 내부 객체의 같은 메서드에 호출을 위임하면서 부가 동작을 추가함
  - 내부 필드와 생성자 매개변수도 공통 타입이므로 다른 데코레이터를 다시 감쌀 수 있음
- **객체 어댑터**는 클라이언트가 기대하는 대상 타입(`Target`)을 구현하거나 상속함
  - 내부 필드에는 기존 객체(`Adaptee`)를 보관하고, `Target`으로 받은 요청을 기존 객체가 처리할 수 있는 호출로 바꿔 위임함

#### 데코레이터 패턴의 합성 형태
```java
class LoggingDecorator implements IComponent {
    private final IComponent wrappee;

    LoggingDecorator(IComponent wrappee) {
        this.wrappee = wrappee;
    }

    @Override
    public void operation() {
        wrappee.operation();
        System.out.println("작업 완료");
    }
}
```
- 바깥에서 사용하는 타입과 내부 필드의 타입이 모두 `IComponent`이며, `operation()`에 로그 기록을 추가함

#### 객체 어댑터 패턴의 합성 형태
```java
class Adapter implements Target {
    private final Service adaptee;

    Adapter(Service adaptee) {
        this.adaptee = adaptee;
    }

    @Override
    public void method(int data) {
        adaptee.specificMethod(data);
    }
}
```
- 바깥에서는 `Target`의 `method(data)`로 호출하고, 어댑터는 내부 `Service`의 `specificMethod(data)`에 실제 작업을 위임함
