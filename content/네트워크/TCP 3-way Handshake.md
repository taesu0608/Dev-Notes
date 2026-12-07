# 1. TCP 3-Way Handshake

## 1.1. TCP 3-Way Handshake
 **목적**: [[네트워크/통신규약/TCP-IP]] 프로토콜에서 송신자와 수신자 간 **논리적 연결(Connection)** 을 설정하기 위한 절차

![[Pasted image 20260805001145.png]]
- **TCB (Transmission Control Block)**: TCP 연결(Connection)하나를 관리하기 위한 제어 정보 구조체
- **SYN(Synchronize)** 플래그: 해당 Sequence Number가 초기 시퀀스 번호임을 알림
## 1.2. TCP 3-Way Handshake 절차
### 1. From 클라이언트 To 서버 : SYN
- 클라이언트는 연결 요청을 위해 **SYN(Synchronize)** 플래그가 설정된 TCP 세그먼트를 전송
- 이때 자신의 **초기 순서 번호(ISN, Initial Sequence Number)** 를 함께 전달
	- TCB (Transmission Control Block) 내 하나의 정보로 데이터의 순서를 관리하기 위한 시작번호
### 2. From 서버 To 클라이언트 : SYN + ACK
- 서버는 연결 요청을 수락하고, 클라이언트의 SYN을 확인했음을 알리기 위해 **ACK(Acknowledgment)** 를 전송
- 동시에 서버 자신의 초기 순서 번호를 전달하기 위해 **SYN** 플래그도 함께 설정하여 응답한다.

### 3. From 클라이언트 To 서버 : ACK
- 클라이언트는 서버의 SYN을 정상적으로 수신했음을 확인하는 **ACK**를 전송한다.
- 서버가 해당 ACK를 수신하면 양측은 초기 순서 번호를 서로 확인한 상태가 되며, TCP 연결이 설정된다.

#### 동적 윈도우 방식 (Dynamic Sliding Window)
- 클라이언트와 서버는 각각 TCP 세그먼트를 보낼 때, 자신이 추가로 수신할 수 있는 데이터의 양(수신 버퍼의 여유 공간)을 TCP 헤더의 Window Size 필드에 담아 상대방에게 알림
#### Cf) 왜 세번의 통신이 필요할까
1. 클라이언트의 송신
2. 서버측 수신 확인 + 송신
3. 클라이언트 수신확인
- 양방향 통신과정에서 서로의 상태를 일치(Synchronization)시키는 과정은 필수

## 1.2. TCP 4-Way Handshake
![[Pasted image 20260805184328.png]]

#### Cf) 왜 네 번의 통신이 필요할까
1. 클라이언트의 송신 종료(FIN)를 알림
2. 서버의 수신 확인(ACK) 알림
3. 서버의 송신 종료(FIN)를 알림
4. 클라이언트는 서버의 FIN을 정상적으로 수신했음을 확인(ACK)
