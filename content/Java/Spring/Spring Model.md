# 1. Spring Model
- **정의**: Spring MVC에서 컨트롤러가 뷰에 전달할 데이터를 이름과 값의 쌍으로 담는 인터페이스
- `org.springframework.ui.Model`에 선언됨
- 컨트롤러 메서드의 매개변수에 `Model`을 선언하면 Spring MVC가 해당 요청 처리에 사용할 모델 객체를 전달함
- `addAttribute("이름", 값)`으로 데이터를 저장하며, 뷰에서는 저장한 이름으로 값을 참조함

## 1.1. MVC에서의 역할
- MVC는 Model–View–Controller의 약자
- MVC의 Model은 애플리케이션의 데이터와 비즈니스 로직을 포괄하는 역할이며, Spring의 `Model` 인터페이스는 그중 뷰에 전달할 데이터를 담는 역할을 담당함
- View는 모델 데이터를 화면으로 표현하며, Thymeleaf나 JSP 등을 사용해 구현 가능
- [[Spring DisPatcherServlet|DispatcherServlet]]은 컨트롤러 호출과 뷰 렌더링을 포함한 요청 처리 흐름을 조정함

# 2. Model을 이용한 데이터 전달

```java
import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/main")
public class BoardController {

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("name", "홍길동");
        model.addAttribute("lists", List.of("첫 번째 게시글", "두 번째 게시글"));
        return "main/index";
    }
}
```
- `GET /main/` 요청에 대해 Spring MVC가 모델 객체를 준비하여 `index()`에 전달함
- `model.addAttribute("name", "홍길동")`는 `name`이라는 이름으로 문자열을 저장함
- `lists`에는 게시글 목록을 저장하며, 실제 서비스에서는 조회한 목록을 전달할 수 있음
- `return "main/index"`는 사용할 논리적 뷰 이름을 반환함
- Spring MVC는 모델 데이터와 반환된 뷰 이름을 함께 사용하여 응답을 처리함

## 2.1. 뷰 템플릿에서 값 사용

Spring Boot에서 Thymeleaf를 사용하고 기본 템플릿 경로 설정을 유지한 경우, `main/index`는 `src/main/resources/templates/main/index.html`에 연결됨

```html
<!DOCTYPE html>
<html lang="ko" xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>게시판</title>
</head>
<body>
    <p th:text="${name}">이름</p>
    <ul>
        <li th:each="board : ${lists}" th:text="${board}">게시글</li>
    </ul>
</body>
</html>
```
1. 컨트롤러가 모델에 데이터를 담고 `main/index`를 반환함
2. `DispatcherServlet`이 `ViewResolver`를 통해 사용할 뷰를 찾음
3. 뷰가 모델 데이터를 템플릿 처리에 제공하고, Thymeleaf가 `${name}`과 `${lists}`를 평가하여 HTML을 생성함
4. 생성한 HTML을 HTTP 응답 본문으로 브라우저에 전달함


# 3. ModelAndView
- **정의**: 모델 데이터와 뷰 정보를 함께 담아 컨트롤러의 반환값으로 전달하는 클래스
- `org.springframework.web.servlet.ModelAndView`에 선언됨
- 뷰 정보로 논리적 뷰 이름 또는 `View` 객체를 지정 가능

#### Ex) 같은 이름 데이터를 ModelAndView로 전달
```java
@GetMapping("/")
public ModelAndView index() {
    ModelAndView mav = new ModelAndView();
    mav.addObject("name", "홍길동");
    mav.setViewName("main/index");
    return mav;
}
```
- `addObject()`로 모델 데이터를 저장하고 `setViewName()`으로 뷰 이름을 지정함
- 반환된 객체에서 Spring MVC가 모델 데이터와 뷰 정보를 함께 얻음

| 비교 기준 | Model 사용 | ModelAndView 사용 |
| --- | --- | --- |
| 데이터 추가 | `model.addAttribute("name", "홍길동")` | `mav.addObject("name", "홍길동")` |
| 뷰 이름 지정 | 메서드에서 `"main/index"` 반환 | `mav.setViewName("main/index")` |
| 예제의 반환 타입 | `String` | `ModelAndView` |
| 뷰에 제공되는 데이터 | `name = 홍길동` | `name = 홍길동` |
