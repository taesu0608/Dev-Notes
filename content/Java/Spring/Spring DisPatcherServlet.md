- https://zzang9ha.tistory.com/441#google_vignette

# 1. DispatcherServlet
- **정의**: Spring MVC에서 HTTP 요청을 받아 적절한 컨트롤러로 전달하고, 실행 결과에 따른 응답 처리 흐름을 조정하는 프런트 컨트롤러 역할의 서블릿
- HTTP 프로토콜로 들어오는 모든 요청을 먼저 받아 적합한 컨트롤러에 **위임**
  
  ![[Pasted image 20261119223238.png]]

## 1.1. DispatcherServlet 특징

### 1.1.1. DispatcherServlet 동작 과정
![[Pasted image 20261120162429.png]]
1. DispatcherServlet이 클라이언트의 모든 요청을 받음
2. 요청 정보에 대해 **HandlerMapping**에 위임하여 처리할 Handler(Contoller)를 찾음
3. 2번 과정에서 찾은 Handler을 수행할 수 있는 **HandlerAdapter**를 찾음
4. HandlerAdapter는 Contoller에 비즈니스 로직 처리를 호출
5. Contoller는 비즈니스 로직을 수행하고, 처리 결과를 Model에 설정하며 HandlerAdapter에 view name을 반환
	- 모델을 반환하면 View가 렌더링이 되고, 그렇지 않은 경우 View가 렌더링 되지 않음
6. 5번 과정에서 반환 받은 view name을 ViewResolver에게 전달하고, ViewResolver은 해당하는 View 객체를 반환
7. DispatcherServlet은 View에게 Model을 전달하고 화면 표시를 요청
8. 최종적으로 서버의 응답을 클라이언트에게 반환

### 1.1.2. Servlet 관련 용어
1. Servlet
	- Servlet은 웹 서버 내에서 실행되는 자바 프로그램
	- HTTP 통신을 사용하여 웹 클라이언트로부터 요청을 받고 응답하는 기술
	- 일반적으로 서블릿을 상속하는 GenericServlet, HTTP 서블릿을 상속하는 HttpServlet이 존재
2. GenericServlet
	- 프로토콜에 독립적인 일반 서블릿
	- 웹에서 사용할 HTTP 서블릿을 작성하려면 HttpServlet을 상속 받음
3. HttpServlet
	- **웹 사이트에 적합한 HTTP 서블릿**
	- HttpServlet의 하위 클래스는 아래 메서드 중 최소 하나의 메서드는 재정의 해야함
		- `doGet()`, `doPost()`,` doPut()`, `doDelete()`
		- `init()`, `destory()`: 서블릿 라이프 사이클의 초기화 및 파기
		- `getServletInfo()`: 서블릿에 대한 정보
4. HttpServletBean
	- HttpServlet의 단순 확장 클래스로 Spring이 구현한 모든 서블릿 유형에 적합한 서블릿 (Spring 패키지)
5. FrameworkServlet
	- 스프링 웹 프레임워크의 기본 서블릿
	- 하위 클래스 요청을 처리하기 위해 `doService()` 메서드를 구현해야함
6. DispatcherServlet
	- HTTP 요청을 처리하는 **중앙 집중형 Dispatcher**
	- 적절한 어댑터 클래스를 통해 어떠한 work