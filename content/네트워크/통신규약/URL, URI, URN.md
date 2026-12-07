- https://inpa.tistory.com/entry/WEB-%F0%9F%8C%90-URL-URI-%EC%B0%A8%EC%9D%B4
- https://inpa.tistory.com/entry/WEB-%F0%9F%8C%90-URL-%EA%B5%AC%EC%84%B1-%EC%9A%94%EC%86%8C-%EC%9A%94%EC%B2%AD-%ED%9D%90%EB%A6%84-%EC%A0%95%EB%A6%AC
# 1. URI (Uniform Resource Identifier)
- **통합 자원 식별자(URI, Uniform Resource Identifier)**: 인터넷상의 자원을 식별하기 위한 문자열
- `https:`, `mailto:`, `urn:`처럼 자원을 식별하는 방식을 나타내는 스킴(scheme)으로 시작하며, 스킴이 항상 인터넷 프로토콜을 뜻하는 것은 아님
- 자원의 위치를 나타내는 **URL**과 자원의 이름을 나타내는 **URN**을 포함

# 2. URL (Uniform Resource Locator)
- 파일식별자(Uniform Resource Locator)는 네트워크 상에서 자원이 ㅇ

## 2.1. URL 구성

#### URL 기본 구성
![[Pasted image 20261106111451.png]]
**scheme가 https 일 경우**
`https://www.google.com:443/search?q=hello&hl=ko`
- 프로토콜: `http
- 호스트명: `www.google.com`
- 포트번호: `443`
- 패스: `/search`
- 쿼리 파라미터: `q=hello&hl=ko`

### 2.1.1. scheme
![[Pasted image 20261106121303.png]]
- 주로 프로토콜 사용
	- Ex) http, https, ftp

### 2.1.2. userinfo
![[Pasted image 20261106121325.png]]
- URL에 사용자 정보를 포함한 인증
- 거의 사용 X
### 2.1.3. host
![[Pasted image 20261106121345.png]]
- 호스트명
- 도메인명 또는 IP 주소를 직접 사용 가능

> 도메인 이름: DNS의 이름 체계에 속하는 이름
> 호스트명: 호스트를 식별하는데 사용하는 이름
> IP 주소: 실제 통신에 사용하는 주소
### 2.1.4. port
![[Pasted image 20261106121410.png]]
- 접속 포트
	- 일반적으로 생략 가능
### 2.1.5. path
![[Pasted image 20261106121430.png]]
- 리소스 경로
- 계층적 구조로 구성됨
	- Ex) `/home/file1.jpg`
### 2.1.6. query
![[Pasted image 20261106122237.png]]
- `query parameter`, `query string` 등으로 불림
- `?` 로 시작되며, `&`로 여러 개 추가 가능
### 2.1.7. fragment
![[Pasted image 20261106142123.png]]
- Fragment는 자원의 형식에 따라 특정 부분을 가리키는 데 사용된다.
	- Ex) HTML 문서에서는 fragment와 일치하는 `id`를 가진 요소의 위치로 이동


# 3. URN (Uniform Resource Name)
- **통합 자원 이름 (Uniform Resource Name)**: 자원의 위치가 아닌 이름을 통해 자원을 식별하는 URI
- 자원의 저장 위치가 바뀌더라도 동일한 이름으로 식별할 수 있다.
- 기본 형식: `urn:<이름 공간 식별자>:<이름 공간 내 고유 식별자>`
    - 예: `urn:isbn:9780131103627`
    - `isbn`: 책을 식별하는 이름 공간
    - `9780131103627`: 해당 책의 ISBN
- URL이 **자원에 접근할 위치와 방법**을 나타낸다면, URN은 **자원이 무엇인지 식별하는 이름**을 나타냄
- URN 자체가 자원에 바로 접근할 수 있는 주소를 제공 X