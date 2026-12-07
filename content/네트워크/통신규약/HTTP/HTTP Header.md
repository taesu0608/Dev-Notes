## Response header
- HTTP 응답에서 사용될 수 있는 헤더
### 본문 형식과 전송
**Content-Type**: 본문 형식 알림 (JSON, HTML, 이미지)
- Ex) `Content-Type: application/json`
**Content-Length**: 본문의 길이 표현
- 바이트 단위
- Ex) `Content-Length: 1024` → 본문 길이는 1024바이트
**Content-Encoding**: 본문 압축 방식
- Ex) `Content-Encoding: gzip` → gzip 압축을 풀어서 읽기
**Transfer-Encoding**: HTTP/1.1에서 본문을 전송할 시 적용한 방식을 알림
- 지원하는 전송 인코딩 값은 `chunked`, `gzip`, `deflate`, `compress`
    - `identity`는 이전 HTTP 표준에서 전송 인코딩을 적용하지 않음을 나타내던 값으로, 현재 표준에서는 제외됨
- Ex) `Transfer-Encoding: chunked` → 본문을 조각으로 나눠 전송
- Ex) `Transfer-Encoding: gzip, chunked` → gzip으로 압축한 뒤 조각으로 나눠 전송

### 캐시와 변경 확인
**Cache-Control**: 캐시가 응답을 저장하고 재사용하는 규칙을 지정함
- Ex) `Cache-Control: max-age=600` → 응답을 600초 동안 최신으로 간주
**Expires**: 캐시된 응답이 오래된 것으로 간주되기 시작하는 날짜와 시각을 지정함
- `max-age`가 있으면 `Expires`보다 우선함
- CDN 같은 공유 캐시에서는 `s-maxage`가 `max-age`와 `Expires`보다 우선함
- Ex) `Expires: Wed, 11 Nov 2026 00:00:00 GMT`
**Age**: 원본 서버에서 응답을 생성하거나 재검증한 뒤 경과한 추정 시간을 초 단위로 나타냄.
- Ex) `Age: 120` → 약 120초 경과. `max-age=600`이면 최신으로 간주할 수 있는 시간이 약 480초 남음
**ETag**: 서버가 보낸 리소스의 버전을 비교하는 데 사용하는 태그
- 클라이언트가 다음 `GET` 요청의 `If-None-Match`에 이 태그를 보내면, 서버는 태그가 일치할 때 `304 Not Modified`로 응답함
- Ex) `ETag: "v1"`
**Last-Modified**: 서버가 알고 있는 리소스의 마지막 수정 시각을 나타냄
- 클라이언트는 다음 요청의 `If-Modified-Since`에 이 시각을 보내 변경 여부를 확인할 수 있음
- Ex) `Last-Modified: Tue, 10 Nov 2026 00:00:00 GMT`

#### HTTP 캐시
- 이전에 받은 HTTP 응답을 저장해 두고, 같은 리소스를 다시 요청할 때 재사용하는 방식
### 이동, 쿠키, 인증, 서버 정보
**Location**: 리다이렉트 응답에서는 이동할 주소를, `201 Created` 응답에서는 새로 생성된 리소스의 주소를 나타냄
- Ex) `Location: /posts/42`
**Set-Cookie**: 서버가 브라우저에 쿠키를 설정할 때 사용함
- 쿠키를 여러 개 설정할 때는 쿠키마다 `Set-Cookie` 필드를 따로 보냄
- Ex) `Set-Cookie: session=abc123`
**WWW-Authenticate**: 리소스에 접근할 때 사용할 수 있는 인증 방식을 나타냄
- `401 Unauthorized` 응답에 포함됨
- Ex) `WWW-Authenticate: Basic realm="admin"` → Basic 인증 요구
**Server**: 요청을 처리한 서버의 소프트웨어 정보를 나타냄
- Ex) `Server: nginx`
**Date**: 응답이 생성된 시각을 나타냄
- Ex) `Date: Tue, 10 Nov 2026 09:00:00 GMT`