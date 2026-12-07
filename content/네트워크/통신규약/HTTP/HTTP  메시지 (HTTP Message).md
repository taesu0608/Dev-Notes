
# 1. HTTP 메시지
**정의**: 서버와 클라이언트 간에 데이터가 교환되는 방식

HTTP 메시지는 ASCII로 인코딩된 텍스트 정보

HTTP 프로토콜 초기 버전과 HTTP/1.1에서는, 클라이언트와 서버 사이의 연결을 통해 공개적으로 전달
HTTP/2에서는 최적화와 성능 향상을 위해, HTTP 프레임으로 나누

### 1.1.1. HTTP 메시지의 구조
![[Pasted image 20261112185539.png]]
- **Start Line**: HTTP 버전 + 요청메서드 OR 요청 결과 출력
- **HTTP headers**: 메시지의 메타데이터
- **Empty line**: 메시지의 메타데이터의 끝을 알림
- **Body**: 메시지의 데이터가 담김
	- Ex) Request의 POST의 내용, Reponse의 resource
	- GET Method의 경우 Body가 없을수도 있음

> 일반적으로 start-line, HTTP headers 을 포함하여 헤드라고 부름
