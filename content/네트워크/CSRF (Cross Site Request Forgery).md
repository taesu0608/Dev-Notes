- https://sheow13.tistory.com/46
# 1. CSRF
**정의**
- 웹 어플리케이션에서 정상적인 경로를 통한 요청과 비정상적인 경로를 통한 요청을 서버가 구분하지 못할 경우 공격자가 스크립트 구문을 이용하여 정상적인 사용자로 하여금 조작된 요청을 전송 하도록 하여 게시판 설정 변경 및 자동 댓글, 회원 등급 변경 등의 문제가 발생할 수 있는 취약점

- CSRF(Cross Site Request Forgery)는 기본적으로 XSS 공격을 이용한 것이며, 가짜, 허위(forgery)로 요청한 값을 게시판에 숨겨 놓았을 경우, 접근자들이 클릭하면 그 접근자가 피해(패스워드 변경, 권한 변경 등)를 받을 수 있는 취약점
### Cf) Diffence betweeb XSS and CSRF
- XSS는 브라우저 내에서 임의의 JavaScript를 실행하여 클라이언트를 공격하지만
- CSRF는 악성 스크립트를 살입후, 클라이언트 권한으로 악의적인 행위 진행
- XSS는 인증된 세션 없이 공격하는 방법을 주로 사용
- CSRF는 주로 인증된세션을 악용하는 방법

``` javascript
<form method="[메소드]" action="[URL]">  
	<input  
	type="hidden"  
	name="[CSRF로 변경할 대상 선택]"  
	value="[CSRF로 변경할 값 입력]"  
> 	 
</form>  
  
<script>  
	document.forms[0].submit();  
</script>
```

# 2. CSRF 방지
CSRF를 준수하기 위해 보통 2가지 방법이 사용됨
1. SameSite
2. CSRF Token
## 2.1. SameSite it true
### 2.1.1.SameSite
- `SameSite`는 현재 요청이 동일 사이트(Same-site)에서 발생했는지, 다른 사이트(Cross-site)에서 발생했는지를 브라우저가 판단해서 쿠키 전송 여부를 결정하는 정책
- 서버가 클라이언트에게 쿠키를 발급할 때 응답(Response)에 포함하는 설정이다
	- HTTP 헤더 중 Set-Cookie 헤더의 속성(attribute)중 하나
``` http
Set-Cookie: SESSIONID=abc123; SameSite=Strict
```

### 2.1.2. SameSite 옵션
- `Strict`: 다른 사이트에서 오는 요청이면 쿠키 전송 안 함
- `Lax`: 일반 링크이동(GET)은 허용, POST 같은 위험 요청은 차단
- `None`: 모든 요청 허용

### 2.1.3. SameSite 판단 방식

#### 타 사이트(Cross-Site) 요청 판단 예시
1. 현재 사용자가 있는 페이지: `https://now.com`
2. 해당 페이지 내 url 존재시
```HTML
<img src = "https://bank.com/logout">
```
3. 브라우저 판단
- 요청 발생 위치: evil.com
- 요청 대상: bank.com

#### 동일 사이트(Same-Site) 요청 판단 예시
1. 현재 사용자가 있는 페이지: `https://shop.bank.com`
2. 해당 페이지에서 다음 요청 발생
```html
<form method="POST" action="https://api.bank.com/profile">
    <input type="hidden" name="nickname" value="홍길동">
    <button type="submit">변경</button>
</form>
```
- 두 주소 모두 기준 사이트가 `bank.com` 에 해당
## 2.2. CSRF Token
- CSRF Token은 요청이 서버가 허용한 정상 흐름에서 발생했는지 확인하기 위해 사용하는 검증용 토큰

기본적인 로그아웃은 과거에는 `GET` 방식으로 구현되는 경우가 많았다.  
이유는 로그아웃 시 별도의 요청 데이터를 전달할 필요가 없다고 생각했기 때문이다.

하지만 `GET` 방식은 브라우저가 사용자의 의도 없이 자동 요청할 수 있으므로 CSRF 공격에 취약하다.

예를 들어 공격자가 다음과 같은 태그를 삽입할 수 있다.

```
<img src="https://my-service.com/logout">
```

사용자가 해당 페이지를 방문하면 브라우저는 자동으로 로그아웃 요청을 전송할 수 있다.

따라서 로그아웃처럼 서버 상태를 변경하는 작업은 `POST` 방식으로 변경하고, 요청 시 `CSRF Token`을 함께 전달하여 정상적인 요청인지 검증해야 한다.

이러한 원칙은 로그아웃에만 한정되지 않는다.

`GET` 요청을 통해 사용자 정보, 권한, 비밀번호, 게시글 수정/삭제 등 서버 상태를 변경하는 기능을 구현하면 CSRF 위험이 발생할 수 있다.

따라서 서버 상태를 변경하는 모든 작업은 `POST`, `PUT`, `PATCH`, `DELETE` 등의 메서드를 사용하고 CSRF Token 검증을 수행해야 한다.