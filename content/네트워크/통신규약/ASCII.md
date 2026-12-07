# 1. ASCII
- **American Standart Code for Information Interchange** 의 약어
![[Pasted image 20260517211435.png]]
## 1.1. ASCII Code의 특징
- 7bit를 사용한 문자 표현 체계
	- 대뭇자 알파벳 (26개)
	- 소문자 알파벳 (26개)
	- 숫자 (10개)
	- 특수문자 및 공백 (33개)
	- 제어 문자 (33개)
- 표현 가능 범위: 0 ~ 127
	- 128개의 문자 표현 가능

### Cf) 왜 ASCII는 7bit 체계일까?
> 표현해야하는 문자가 128개 이하였기 때문에

### Cf) 알파벳의 ASCII Code
- A의 ASCII Code: 65
- a의 ASCII COde: 97
- 알파벳 대소문자의 ASCII Code값의 차는 **32**

## 1.2. 제어 문자
|10진수|16진수|약어|이름|설명|
|---|---|---|---|---|
|0|0x00|NUL|Null|문자열의 끝 또는 비어있음을 표현|
|1|0x01|SOH|Start Of Heading|헤더 시작|
|2|0x02|STX|Start Of Text|본문 시작|
|3|0x03|ETX|End Of Text|본문 종료|
|4|0x04|EOT|End Of Transmission|전송 종료|
|5|0x05|ENQ|Enquiry|응답 요청|
|6|0x06|ACK|Acknowledge|수신 확인|
|7|0x07|BEL|Bell|경고음(alert) 발생|
|8|0x08|BS|Backspace|커서를 한 칸 뒤로 이동|
|9|0x09|HT|Horizontal Tab|수평 탭(tab)|
|10|0x0A|LF|Line Feed|개행 문자 (`\n`)|
|11|0x0B|VT|Vertical Tab|수직 탭|
|12|0x0C|FF|Form Feed|다음 페이지 이동|
|13|0x0D|CR|Carriage Return|커서를 줄 맨 앞으로 이동 (`\r`)|
|14|0x0E|SO|Shift Out|보조 문자 집합 전환|
|15|0x0F|SI|Shift In|기본 문자 집합 복귀|
|16|0x10|DLE|Data Link Escape|데이터 링크 제어|
|17|0x11|DC1|Device Control 1|장치 제어|
|18|0x12|DC2|Device Control 2|장치 제어|
|19|0x13|DC3|Device Control 3|장치 제어|
|20|0x14|DC4|Device Control 4|장치 제어|
|21|0x15|NAK|Negative Acknowledge|오류 응답|
|22|0x16|SYN|Synchronous Idle|동기 신호 유지|
|23|0x17|ETB|End Of Transmission Block|전송 블록 종료|
|24|0x18|CAN|Cancel|작업 취소|
|25|0x19|EM|End Of Medium|매체 종료|
|26|0x1A|SUB|Substitute|대체 문자|
|27|0x1B|ESC|Escape|이스케이프 시작|
|28|0x1C|FS|File Separator|파일 구분|
|29|0x1D|GS|Group Separator|그룹 구분|
|30|0x1E|RS|Record Separator|레코드 구분|
|31|0x1F|US|Unit Separator|단위 구분|
|127|0x7F|DEL|Delete|문자 삭제|

## 1.3. 확장된 ASCII Code (Extended ASCII)
- 기존 ASCII + 유럽어 + 추가 특수문자
- 8bit를 사용한 문자 표현 체계
- 표현 가능 범위: 0 ~ 255
	- 256개의 문자 표현 가능

![[Pasted image 20260518145856.png]]

