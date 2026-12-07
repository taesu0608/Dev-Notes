- https://developer.mozilla.org/ko/docs/Web/HTTP/Reference/Headers/Location

# 1. Location

`Location` **리다이렉션 대상** 또는 **새로 생성된 자원의 주소**를 나타내는 HTTP 응답헤더
- `3xx (redirection)`: 다음 요청을 보낼 대상 주소
- `201 (created)`: 새로 생성된 자원의 주소

## 1.1. Location for Redirection

![[Pasted image 20261110155527.png|411]]

### Location의 후속 HTTP 메서드
브라우저가 `Location`의 주소로 리다이렉트 요청 시, 원래 요청의 메서드와 응답 상태 코드에 따라 후속 요청의 메서드가 결정됨

|상태 코드|후속 요청의 메서드|Ex) 원래 요청이 `POST`인 경우|
|---|---|---|
|`301 Moved Permanently`|`POST`는 `GET`으로 변경, 나머지는 원래 메서드 유지|`POST` → `GET`|
|`302 Found`|`POST`는 `GET`으로 변경, 나머지는 원래 메서드 유지|`POST` → `GET`|
|`303 See Other`|`GET`과 `HEAD`는 유지, 나머지는 `GET`으로 변경|`POST` → `GET`|
|`307 Temporary Redirect`|원래 메서드 유지|`POST` → `POST`|
|`308 Permanent Redirect`|원래 메서드 유지|`POST` → `POST`|
- `GET`으로 변경되는 경우 원래 요청의 본문은 제거됨
- `301`과 `302`에서 `POST`를 `GET`으로 바꾸는 동작은 HTTP 표준에서 허용하며, 위 표는 브라우저의 Fetch 표준을 기준으로 정리함
