# 1. Session
**정의**: 세션(Session)은 시스템 간 상호작용 과정에서 특정 사용자, 프로세스, 또는 연결 상태를 일정 기간 유지하기 위한 논리적 단위

## 1.1. 계층별 Session
- 계층 간 위치 및 사용 목적에 따라 주로 네가지 세션이 네트워크내에서 사용됨
1. 웹 세션(Web Session)
 - 클라이언트(브라우저) - 웹 애플리케이션 서버 사이에서 사용자 인증 및 상태를 유지
2. 네트워크 세션(Network Session)
- 통신하는 두 네트워크 엔드포인트(클라이언트 - 서버) 사이에서 연결 상태를 유지
3. 사용자 세션(User Session)
- 사용자 - 시스템(OS/애플리케이션) 사이에서 로그인 및 사용자 환경 상태를 유지
4. 데이터베이스 세션(Database Session)
- 애플리케이션 - 데이터베이스 서버 사이에서 연결, 트랜잭션, 사용자 컨텍스트를 유지
# 2. 웹 세션 (Web Session)
## 2.1. 웹 세션 과정
### 2.1.1. 웹 세션 인증과정
![[Pasted image 20261021005151.png|503]]
1. 클라이언트가 인증 정보를 포함한 요청을 서버에 전송
2. 서버가 인증 정보를 검증
3. 인증에 성공하면 서버가 세션을 생성하고 상태 정보를 저장
4. 서버가 세션을 식별하는 **세션 ID**를 클라이언트에 전달

#### Ex) 인증 방식별 인증 정보 예시
| 인증 방식     | 예시                             |
| --------- | ------------------------------ |
| ID/PW 로그인 | `id=kim`, `password=1234`      |
| 세션 인증     | `SESSIONID=abc123`             |
| JWT 인증    | `Authorization: Bearer eyJ...` |
| OAuth 인증  | `access_token=xyz123`          |
| API 인증    | `API-Key: a1b2c3`              |
| 생체 인증     | 지문, 얼굴 정보                      |
| 인증서 기반    | 공개키 인증서                        |

### 2.1.2. 데이터 전달 과정
1. 서버가 세션을 저장하고 세션 식별자(Session ID)를 전달
    - 서버는 사용자 ID, 인증 상태 등의 정보를 세션 객체에 저장하고, Session ID와 연결하여 관리함
    - 세션 객체는 서버 측에 보관하며, 클라이언트에는 해당 세션을 식별하는 Session ID를 전달함
    - 쿠키를 사용하는 경우, 서버는 응답의 `Set-Cookie` 헤더에 Session ID를 포함함
2. 클라이언트가 쿠키를 저장하고 이후 요청에 전달
    - 브라우저는 전달받은 Session ID를 쿠키 저장소에 저장함
    - 이후 쿠키의 전송 조건에 맞는 요청마다 `Cookie` 헤더에 Session ID를 자동으로 포함함
3. 서버가 Session ID로 세션 객체를 조회
    - 서버는 요청에 포함된 Session ID를 추출하여 세션 저장소에서 대응하는 세션 객체를 찾음
    - 세션이 유효하면 저장된 사용자 정보와 인증 상태 등을 사용하여 요청을 처리함
    - 세션이 없거나 만료되었다면 인증이 필요한 요청에 대해 재인증을 요구함
4. 세션 종료 시 서버의 세션 정보를 무효화
    - 로그아웃, 만료 시간 초과, 관리자에 의한 강제 종료 등의 조건이 발생하면 서버는 세션 객체를 삭제하거나 무효화함
    - 필요한 경우 서버는 쿠키 만료를 지시하여 브라우저에 저장된 Session ID도 제거함
    - 브라우저에 쿠키가 남아 있어도 서버의 세션이 무효화되었다면 해당 Session ID로 인증 상태를 유지할 수 없음

## 2.2. 세션 객체
- 세션 객체는 사용자 인증 이후 상태 유지(State Management)를 위해 생성되며, 사용자 정보를 클라이언트가 아닌 서버 측에 저장하여 요청 간 연속성을 제공
- Java 웹 환경에서 `HttpSession` 표준 인터페이스의 인스턴스를 가리킬 때 사용하는 표현
	- 일반적으로 세션 데이터라는 표현 사용용
### 2.2.1. 세션 생성 방법
1. `request.getSession()`
- 가장 일반적으로 사용되는 방식
- 기존 세션 존재시 반환, 부재시 새로운 세션 생성
- 내부적으로 쿠키를 통하여 `Session-ID` 반환
```java
@PostMapping("/login")
public String login(HttpServletRequest request) {
	HttpSession session = request.getSession();
	session.setAttribute("memberId","kim");
	return "success";
}
```

2. 직접 주입(HttpSession)
- 내부적으로 쿠키를 통하여 `Session-ID` 반환
```java
@PostMapping("/login")
public String login(HttpSession session) {
	session.setAttribute(
		"memberId",
		"kim"
	);
	
	return "success";
}
```

### 2.2.2. 세션 데이터 저장
- 세션 객체 내부의 데이터는 `Attribute` 형태로 (Key-Value)로 저장
- 주로 로그인 사용자 정보, 권한, 상태 데이터 저장
```java
HttpSession session = request.getSession();

// 데이터 저장
session.setAttribute(
    "memberId",
    "kim"
);

// 데이터 조회
String memberId =
    (String) session.getAttribute(
        "memberId"
    );

// 데이터 삭제
session.removeAttribute(
    "memberId"
);
```

#### Ex) 내부 저장 구조
```
Session {
    sessionId : "ABC123XYZ"

    attributes : {
        memberId : "kim",
        role : "USER",
        loginTime : "2026-05-24"
    }
}
```

### 2.2.3. Session ID 전달 방식
- 서버는 세션 식별자(Session ID)만 쿠키 형태로 전달