- https://inpa.tistory.com/entry/WEB-%F0%9F%93%9A-OAuth-20-%EA%B0%9C%EB%85%90-%F0%9F%92%AF-%EC%A0%95%EB%A6%AC
- https://hudi.blog/oauth-2.0/
# 1. OAuth
인터넷 사용자들이 비밀번호를 제공하지 않고 다른 웹사이트 상의 자신들의 정보에 대해 웹사이트나 애플리케이션의 접근 권한을 부여할 수 있는 공통적인 수단으로서 사용되는, 접근 위임을 위한 개방형 표준

- OAuth 2.0은 1.0에서 알려진 보안 문제등을 개선한 버전

### 구성 요소
![[Pasted image 20261106100941.png]]

### 1. 로그인 요청 (from user to client)
- 일반적으로 사용자가 외부 서비스를 통한 `로그인` 요청

### 2. 로그인 요청 (from client to server)
- `Authorization URL`로 인가 요청을 보냄
	- `client_id`, `redirect_uri`, `scope` 등의 매개 변수를 쿼리스트링으로 보냄
#### 쿼리스트링

```
https://authorization-server.com/auth?response_type=code
&client_id=29352735982374239857
&redirect_uri=https://example-app.com/callback
&scope=create+delete
```

#### 로그인 요청의 쿼리 매개변수

| 매개변수            | 정의                                                    |
| --------------- | ----------------------------------------------------- |
| `client_id`     | 클라이언트 앱의 식별자                                          |
| `response_type` | 어떤 응답을 받을지 지정<br>`code`: 인가 코드를 요청 (요청 단계에서는 code 강제) |
| `redirect_uri`  | 로그인 절차가 끝난 뒤 브라우저가 돌아올 콜백 주소                          |
| `scope`         | 요청 범위를 지정하며, `openid`는 OpenID Connect 로그인을 요청한다는 뜻    |
| `state`         | 콜백이 처음 보낸 로그인 요청에 대한 응답인지 확인하는 데 쓰는 값                 |
### 3 ~ 4. 로그인 페이지 제공, ID/PW 제공
-  클라이언트가 빌드한 Authorization URL로 이동된 Resource Owner는 제공된 로그인 페이지에 ID와 PW등을 입력하여 인증

### 5 ~ 6. Authorization Code 발급, Redirect
- 인증 성공시, Authorization Server는 제공된 Redirect URI로 사용자를 리디렉션시킴
- Authorization Server는 `2. 로그인 요청` 과정에서 제출된 Redirect URI에 쿼리스트링 형식으로 Authorization Code 포함

#### Authorization Code가 쿼리스트링으로 포함되는 이유
- Client는 GET Method 방식으로 리다이렉트할 주소에 요청을 보냄
- GET Method 방식은 body가 없으므로, Authorization Code는 쿼리스트링 방식으로만 전달 가능
	- Ex) `https://myapp.com/callback?code=abc`
### 7 ~ 8. Authorization Code와 Access Token 교환
- Client는 Authorization Code를 전달하고 Access Token을 응답받음
- Client는 발급받은 Resource Owner의 AccessToken을 저장
- Access Token은 유출되어서는 안됨
	- HTTPS 연결을 통해서만 사용 가능
- Authorization Code와 Access Token의 교환은 `token` 엔드포인트에서 이뤄짐
#### 토큰 엔드포인트 제출 형식
- 토큰 엔드포인트 주소(일반적으로 `/auth/token`)로 제출
``` http
POST /callback HTTP/1.1
Host: myapp.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 32

code=abc%2B123&state=hello+world
```
#### Authorization Code가 필요한 이유
1. 인증 과정은 Client가 개입되지 않은 Resource Owner와 Resource Server의 협업
2. 인증 완료 + 식별자를 Client가 알아야함
	- 인증완료 + 식별자 역할을 하는 것이 Authorization Code
3. 이후 엑세스 토큰은 Client가 저장
	- 브라우저에서 접근 권한을 가지는 매개체가 존재하는 경우를 배제

### 9. 로그인 성공
- Client는 Resource Owner에 로그인 성공을 알림