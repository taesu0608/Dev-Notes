- https://inpa.tistory.com/entry/JAVA-%E2%98%95-%EC%B6%94%EC%83%81-%ED%81%B4%EB%9E%98%EC%8A%A4Abstract-%EC%9A%A9%EB%8F%84-%EC%99%84%EB%B2%BD-%EC%9D%B4%ED%95%B4%ED%95%98%EA%B8%B0
# 1. 추상 클래스 (Abstract)
## 1.1. 추상 클래스 (Abstract)
### 1.1.1. 추상 클래스의 목적
- **목적**: 직접 객체를 만들 수 없는 공통 기반 클래스

### 1.1.2. 추상 클래스
**정의**: 하나 이상의 추상 메서드를 포함하는 클래스
```java
public abstract class Shape {
	private String type;
	
	public Shape(String type) {
		this.type = type;
	}
	
	public abstract void draw();
}
```
### 1.1.3. 추상 메서드
```java
// 추상 클래스
abstract class Pet {
    abstract public void walk(); // 추상 메소드
    abstract public void eat(); // 추상 메소드
    
    public int health; // 인스턴스 필드
    public void run() {  // 인스턴스 메소드
    	System.out.println("run run");
    }
}

class Dog extends Pet {
	// 상속 받은 부모(추상) 메소드를 직접 구현
    public void walk() {
        System.out.println("Dog walk");
    }
    public void eat() {
    	System.out.println("Dog eat");
    }
}

public class main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat(); // 부모(추상) 클래스로 부터 상속받은 추상 메소드를 직접 구현한 메소드를 실행
        d.walk();
        d.run(); // 부모(추상) 클래스의 인스턴스 메소드 실행
    }
}
```

#### HttpServlet 클래스
- `HttpServlet` 클래스는 추상클래스지만 추상메서드가 존재하지 않는다.
- **설계 목적**: `Servlet`의 직접 생성은 막되, 메서드 재정의는 선택적으로 하도록 설계된 경우

## [[Cf) Different between abstract and interface]]