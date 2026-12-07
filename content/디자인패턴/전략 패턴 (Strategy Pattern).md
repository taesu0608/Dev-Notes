- https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%EC%A0%84%EB%9E%B5Strategy-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90
# 1. 전략 패턴 (Strategy Pattern)
## 1.1. 전략 패턴
**정의**: 같은 목적을 수행하는 여러 알고리즘을 각각의 클래스로 분리하고, 공통 인터페이스를 통해 교체해서 사용할 수 있게 하는 패턴
### 1.1.1. 전략 패턴 구조
![[Pasted image 20261002070334.png|629]]
- **전략 알고리즘 객체들**: 알고리즘, 행위, 동작을 객체로 정의한 구현체
- **전략 인터페이스**: 모든 전략 구현체에 대한 공용 인터페이스
- **컨텍스트(Context)**: 알고리즘을 실행해야 할 때마다 알고리즘과 연결된 전략 객체의 메서드를 호출
- **클라이언트**: 특정 전략 객체를 컨텍스트에 전달 함으로써 전략을 등록하거나 변경하여 전략 알고리즘을 실행한 결과를 누림

> 프로그래밍에서의 컨텍스트(Context)란 콘텐츠(Contents)를 담는 그 무엇인가를 뜻함
> i.e.) 물컵에 물이 담겨있는 경우, 물이 콘텐츠이고 물컵이 컨텍스트이다.

### 1.1.2. OOP와 전략패턴
[[OOP]] 기술들의 집약체
- SOLID의 OCP
- SOLID의 DIP
- 합성(Composition)
- 다형성(Polymorphism)
- 캡슐화(encapsulation)

#### 전략 패턴 예제
1. 전략 인터페이스 정의
```java
// 클라이언트(전략 교체/전략 실행한 결과를 얻음)
class Client {
    public static void main(String[] args) {
        // 1. 컨텍스트 생성
        Context c = new Context();
        // 2. 전략 설정
        c.setStrategy(new ConcreteStrateyA());
        // 3. 전략 실행
        c.doSomething();
        // 4. 다른 전략 설정
        c.setStrategy(new ConcreteStrateyB());
        // 5. 다른 전략 시행
        c.doSomething();
    }
}
```

#### 시퀀스 다이어그램
![[Pasted image 20261002090016.png]]

## 1.2. 전략 패턴 특징
### 1.2.1. 전략 패턴 사용시기
- 전략 알고리즘의 여러 버전 또는 변형이 필요할 때
- 알고리즘 코드가 노출되어서는 안되는 데이터에 엑세스 하거나 데이터를 활용 할때
	- i.e.) 캡슐화 필요시
- 알고리즘의 동작이 런타임에 실시간으로 교체되어야 할 때

### 1.2.2. 전략 패턴 주의점
- 전략 클래스 수가 많아질수록 관리해야할 객체의 수가 늘어남
- 알고리즘이 많지 않고 자주 변경되지 않는다면, 전략 패턴을 적용하는 도입비용을 고려해야함
- 개발자는 적절한 전략 선택을 위해 전략 간의 차이점을 파악해야함  

#### Node.js의 Passport 인증 전략
- Passport는 Node.js의 로그인 인가를 위한 미들웨어
- 여러 플랫폼의 로그인 방식을 전략 패턴을 활용하여 쉽게 적용 거능
```java
const KakaoStrategy = require('passport-kakao').Strategy;

passport.use(new KakaoStrategy(

    {
        clientID: process.env.KAKAO_REST_API_KEY,
        clientSecret: process.env.KAKAO_CLIENT_SECRET,
        callbackURL: 'http://localhost:3000/auth/kakao/callback',
        state: true
    },

    (accessToken, refreshToken, profile, done) => {
        const user = {
            id: 'kakao:' + profile.id,
            username: profile.displayName || '카카오 사용자'
        };

        return done(null, user);
    }
));
```