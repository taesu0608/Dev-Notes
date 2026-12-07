- https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%ED%85%9C%ED%94%8C%EB%A6%BF-%EB%A9%94%EC%86%8C%EB%93%9CTemplate-Method-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90
- https://medium.com/@andersonmeurerr/entendendo-hook-methods-o-jeito-sutil-de-tornar-o-c%C3%B3digo-extens%C3%ADvel-a1c8a10fb53d
# 1. Template Method Pattern
## 1.1. 템플릿 메서드 패턴 (Template Method Pattern)
### 1.1.1. 템플릿 메서드 패턴
**정의**: 여러 클래스에서 공통으로 사용하는 메서드를 템플릿화하여 상위 클래스에서 정의하고, 하위 클래스마다 세부 동작 사항을 다르게 구현하는 패턴
- 템플릿 메서드로 전체 처리 흐름을 정의, 하위 클래스가 추상 메서드와 훅 메서드를 재정의하여 각 단계의 동작을 다형적으로 구현

![[Pasted image 20260923040546.png]]
- **추상 클래스 (AbstractClass)**: 알고리즘의 전체 처리 순서를 정의하는 템플릿 메서드를 구현하고, 하위 클래스에 맡길 단계를 추상 메서드로 선언
- **구현 클래스 (ConcreteClass)**: AbstractClass를 상속하여 추상 메서드를 구체적으로 구현한다. 이 메서드는 AbstractClass에 정의된 템플릿 메서드의 실행 과정에서 호출됨3

### 1.1.2. Hook Method
**정의**: 템플릿 메서드가 정해진 실행 지점에서 호출하고, 하위 클래스가 필요에 따라 오버라이딩(재정의)할 수 있도록 상위 클래스가 기본 구현을 제공하는 메서드
#### 일반적인 훅 메서드 (in Java)
```java
public class Report {  
 public final void gerar() {
        prepareData();
        generateBody();
        finish();
    }

    protected void prepareData() {
        // 선택적으로 재정의
    }

    protected abstract void generateBody(); // 반드시 구현

    protected void finish() {
        // 선택적으로 재정의
    }
}
```
- 템플릿 메서드: `gerar()`
- 훅 메서드: `prepareData()`, `generateBody()`
- 선택적인 재정의가 가능한 메서드가 훅 메서드
	- cause) 선택적으로 오버라이드하여 자식 클래스에서 결정하도록 하기 위함

#### 실행경로를 결정하는 훅 메서드
```java
public class Report {  
 public final void gerar() {
        if (prepareData()) generateBody();
    }

    protected boolean prepareData() {
        // 선택적으로 재정의
    }

    protected abstract void generateBody(); // 반드시 구현
}
```
- 템플릿 메서드: `gerar()`
- 훅 메서드: `prepareData()`
## 1.2. 템플릿 메서드 패턴 특징
### 1.2.1. 패턴 사용 시기
- 클라이언트가 알고리즘의 특정 단계만 확장하고, 전체 알고리즘이나 해당 구조는 확장하지 않도록 할때
- 동일한 기능은 상위 클래스에서 정의하면서 확장, 변화가 필요한 부분만 하위 클래스에서 구현할 때

### 1.2.2. 패턴 장점
- 클라이언트가 대규모 알고리즘의 특정 부분만 재정의하도록 하여, 알고리즘의 다른 부분에 발생하는 변경 사항의 영향을 덜 받도록 함
- 상위 추상클래스로 로직을 공통화 하여 코드의 중복을 줄임
- 서브 클래스의 역할을 줄이고, 핵심 로직을 상위 클래스에서 관리하므로서 관리가 용이해짐
	- 할리우드 원칙 (Hollywood Principle): 고수준 구성요소에서 저수준을 다루는 원칙 (추상화에 의존)

> 할리우드 원칙
> "Don't call us, we'll call you"
> 배우가 캐스팅 담당자에게 연락하는 것이 아닌, 담당자가 필요한 배우를 부르는 관계

### 1.2.3. 패턴 단점
- 알고리즘의 제공된 골격에 의해 유연성 제한
- 알고리즘 구조가 복잡할수록 템플릿 로직 형태 유지의 어려움
- 추상 메서드가 많아질수록, 클래스의 생성, 관리가 어려워짐
- 상위 클래스에서 선언된 추상 메서드를 하위 클래스에서 구현할 때, 그 메서드가 어느 타이밍에서 호출되는지 클래스 로직을 이해해야 할 필요 있음
- **로직에 변화가 생겨 상위 클래스를 수정할 때, 모든 서브 클래스의 수정이 필요 할 수도 있음**
- 하위 클래스를 통해 기본 단계 구현을 억제하여 [[LSP (Liskov Substitution Principle 리스코프 치환 원칙)]]을 위반할 여지가 있음

# 2. 템플릿 메서드 패턴 (Template Method Pattern) 예시
## 2.1. 라이브러리, 프레임워크 내 예시
### 2.1.1. Java의 Http Servlet
- 우리가 `HttpServlet` 클래스를 상속하고 `doGet()` 과 `doPost()` 메서드를 오버라이드 하면, 상위 서블릿 객체에서 템플릿 로직을 수행하다가` doGet()`, `doPost()`를 호출해야 할 때 하위 클래스를 참조하여 메서드를 실행
#### HttpServlet
```java
public class MyHello extends HttpServlet {
	@Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
    }
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
    }
}
```

### 2.2.2. Spring의 Configuration
- `WebSecurityConfigureAdapter` 클래스를 상속하고 `configure()` 메서드를 오버라이드하면, 스프링 프로엠워크의 Config 로직의 거대한 알고리즘 중 일부를 구현하게 되는 것
```java
public static void main(String[] args) {
	JdbcTemplate jdbcTemplate = new JdbcTemplate();
	JdbcTemplate.execute("insert");
	
	// RestTemplate
        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setAccept(Arrays.asList(MediaType.APPLICATION_JSON));
        headers.set("X-COM-PERSIST", "NO");
        headers.set("X-COM-LOCATION", "USA");
        HttpEntity<String> entity = new HttpEntity<String>(headers);
        ResponseEntity<String> responseEntity = restTemplate
                .exchange("http://localhost:8080/users", HttpMethod.GET, entity, String.class);
    }
    @Configuration
    class SecurityConfig extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.authorizeRequests().anyRequest().permitAll();
        }
    }
}
```

### [[Cf) Difference Strategy Pattern between Template Method Pattern]]