- https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%EC%A0%84%EB%9E%B5Strategy-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90
### 패턴 유사점
- [[전략 패턴 (Strategy Pattern)]]과 [[템플릿 메서드 패턴 (Template Method Pattern)]]은 알고리즘을 때에 따라 적용하는 목적으로 사용되는 패턴
- [[OCP (Open-Closed Principle, 개방 폐쇄 원칙)]] 충족

### 패턴 차이점
- 전략 패턴은 합성(composition), 템플릿 메서드 패턴은 상속(inheritance)를 통해 해결
	- 전략 패턴은 대부분 인터페이스 사용
	- 템플릿 메서드 패턴은 주로 추상 클래스나 구체적인 클래스 사용
- 전략 패턴은 전체 전략 알고리즘을 변경, 템플릿 메서드 패턴은 템플렛 클래스가 설계한 구조는 바꾸지 못하고 알고리즘의 일부만 변경
- Java에서는 전략 패턴이 더 많이 사용됨
#### 전략패턴의 합성 형태
```java
class LoginService {
	private LoginStrategy strategy; // 전략 객체를 합성
	
	void login() {
		strategy.authenticate();
	}
}
```
#### 템플릿 메서드 패턴의 상속 형태
```java
abstract class Report {
    final void generate() {
        prepare();
        generateBody();
    }

    protected void prepare() {}
    protected abstract void generateBody();
}

class PdfReport extends Report {
    @Override
    protected void generateBody() {
        // PDF 본문 생성
    }
}
```