# 1. 카프카 (Kafka)
- 대량의 이벤트를 발행·구독하고, 지속적으로 저장·처리하는 분산 이벤트 스트리밍 플랫폼
- [[Event-Driven Programming]] 기반 시스템을 구성하는 데 사용
- 이벤트 발생 시각으로 자동 정렬하지 않으며, 각 파티션에 기록된 순서를 유지
- Producer / Consumer 모델을 통해 책임을 분리, 데이터 생산과 소비의 결합을 낮춤
- **클러스터 메타데이터**와 **합의**를 관리하여  분산 환경에서도 **일관된 로그 처리**와 **장애 복구**를 가능하게 함
	- 클러스터 메타데이터
		- 토픽·파티션 정보, 복제본 배치, 리더 정보 등 클러스터 운영에 필요한 정보
	- 합의
		- KRaft의 컨트롤러 쿼럼이 메타데이터 로그에 합의하는 절차. 일반 데이터 파티션의 리더·팔로워 복제와 구분
## 1.1. 카프카 클러스터

![[Pasted image 20260216055935.png]]

### 1.1.1. Producer / Consumer
- Producer(= 데이터 생산자, source application)
- Consumer(= 데이터 소비자, target application)

### 1.1.2. Kafka Cluster / Brokers
- Kafka는 여러 대의 서버(Broker)를 묶어 **클러스터(Cluster)** 단위로 동작
- 각 **Broker**는 클러스터를 구성하는 개별 노드
#### Kafka Cluster  
- 여러 Broker를 하나의 논리적 시스템으로 묶은 단위  
- 복제본과 컨트롤러 쿼럼 등 필요한 조건이 유지되면 일부 Broker 장애에도 서비스 지속 가능
- Kafka 클러스터를 구성하는 각 Broker에 파티션과 파티션 복제본이 분산 배치됨
	- 각 Broker가 이를 저장·처리한다.
  
#### Broker  
- Kafka 클러스터를 구성하는 서버 인스턴스 
- 토픽의 파티션을 분산 저장 및 관리
- Producer로부터 메시지를 수신, Consumer의 요청에 의해 메시지 전달  
- 같은 파티션의 복제본 역할
	- 리더 파티션 (Leader partition)
	- 팔로워 파티션 (follower partition)


## 1.2. 레코드 (Record)
- https://kafka.apache.org/43/getting-started/introduction/
### 1.2.1. 레코드 (Record)  
- Kafka에서 실제로 저장 및 전송되는 데이터 단위  
- 레코드는 Key, Value, Timestamp 등의 정보로 구성  

#### 레코드 구조  
![[Pasted image 20260606170651.png]]

#### Producer Application에서 레코드 생성 방법
- Producer가 보내는 1건의 데이터가 곧 1개의 레코드
```java
producer.send(new ProducerRecord<>("order", orderJson));
```

| 구성 요소     | 설명                 |
| --------- | ------------------ |
| Key       | 파티션 결정에 사용될 수 있는 값 |
| Value     | 실제 데이터             |
| Timestamp | 레코드 생성 또는 저장 시각    |
| Headers   | 추적 ID 등 부가 메타데이터 |
| Offset    | 브로커가 저장 시 부여하는 파티션 내부 위치 |

- Offset은 Producer가 Value 안에 넣는 값이 아니라 저장 시 부여되는 메타데이터. ConsumerRecord.offset()으로 조회
- 레코드 위치는 **토픽 + 파티션 + 오프셋**으로 식별. 오프셋으로 저장할 브로커를 결정하지 않음

### 1.2.2. 레코드(Record)의 특징
1. **목적**: 발생한 이벤트를 저장하고 전달하기 위함
	- 변경 알림뿐 아니라 이벤트의 실제 데이터나 상태를 Value에 담을 수 있음
#### 대용량 파일의 위치와 메타데이터를 Value에 담는 설계 예시
```
{
  "eventId": "550e8400-e29b-41d4-a716-446655440000",
  "userId": 100,
  "imageUrl": "https://profile-images.s3.ap-northeast2.amazonaws.com/users/100/profile.jpg",
  "contentType": "image/jpeg",
  "size": 183214,
  "uploadedAt": "2026-07-11T10:30:15Z"
}
```
- 이미지 자체가 아닌 이미지 데이터의 위치를 포함

2. 모든 레코드는 하나의 토픽에 속한다
	- 토픽 > 파티션 > 레코드
	- 레코드가 없는 토픽은 존재 가능

3. Kafka 레코드의 Key는 데이터베이스의 Primary Key와 달리 레코드의 유일성 보장이 아닌 **파티션 결정** 및 **순서 보장**을 위한 기준으로 사용 ([[#2.2.2. 카프카 파티셔닝(Partitioning)]])
## 1.3. Topic
### 1.3.1. 토픽 (Topic)
- 레코드(메시지)를 분류하는 논리적 단위
- **분류 기준**: 동일한 토픽의 메시지는 논리적으로 같은 문맥(context)를 지님
	- Ex) Order 토픽: 주문 관련 레코드
> Message와 Record는 Kafka 문서에서 같은 데이터 단위를 가리키는 표현. 의미가 엄격하게 구분되는 용어는 아님

### 1.3.2. 토픽(Topic)의 특징
1. 토픽은 1개 이상의 파티션으로 구성
#### 파티션 수를 생략한 토픽 생성
- 파티션이 없는 토픽을 만드는 것이 아니라, 브로커의 num.partitions 기본 설정을 사용
``` Bash
# 파티션 수 미지정 후 토픽 생성
kafka-topics.sh \
--bootstrap-server localhost:9092 \
--create \
--topic order

# 실제 적용된 파티션 수 확인 (num.partitions 설정에 따라 달라짐)
kafka-topics.sh \
--bootstrap-server localhost:9092 \
--describe \
--topic order
```

2. 파티션을 통해 데이터의 병렬 처리 및 확장성 제공

# 2. 카프카 파티션
## 2.1. 카프카 메시지
- 카프카 메시지(message) = 카프카 레코드(record)
### 2.1.1. 카프카 데이터 생산 및 소비 과정
1. Producer가 메시지 생성 및 전송  
2. Broker가 메시지 저장  
3. Consumer가 메시지 조회(Poll)  
4. Consumer가 메시지 처리 및 Offset Commit

### 2.1.2. 카프카 메시지
- K - V 형태로 구성
	- Key: Producer가 대상 Partition을 선택할 때 사용할 수 있는 값
	- Value: 전달하고자 하는 데이터
		- Ex) 문자열, 특정 객체, JSON
		- Key와 Value에 각각 맞는 Serializer/Deserializer를 사용해 객체와 바이트 배열 사이를 변환. Producer와 Consumer가 데이터 형식을 맞춰야 함
![[Pasted image 20260606170651.png]]
- https://www.slideshare.net/PaoloCastagna1/introduction-to-apache-kafka-confluent-and-why-they-matter


## 2.2. 카프카 파티션(Partition)
- 카프카에서 효율적으로 데이터를 처리하기 위한 핵심 요소
![[Pasted image 20260606201649.png]]
- https://www.researchgate.net/figure/Kafkas-architecture-illustrated-with-3-partitions-3-replicas-and-5-brokers_fig2_326564203

#### 토픽, 파티션, 레코드의 관계
- Topic은 여러 Partition으로 구성되고, 각 Partition은 여러 Record를 저장
 ```
 Topic
 └─ Partition
      └─ Record
 ```
 
### 2.2.1. 카프카 파티션(Partition)
- Producer가 대상 파티션을 선택하고, 해당 파티션의 리더 브로커가 레코드를 저장
- 파티션 내부에서는 레코드 저장 순서가 보장됨
- 각 파티션은 독립적인 오프셋(Offset)을 가짐

#### 카프카 파티션의 순서 보장 과정
1. Producer가 특정 파티션으로 레코드 전송  
	- 파티셔너를 통해 대상 파티션 결정  
2. 리더 파티션이 레코드를 로그(Log)의 끝에 순차적으로 저장(Append)  
	- 기존 레코드 중간에 삽입되지 않음 
	- 브로커는 자신이 맡은 파티션 복제본마다 로그를 저장하며, 로그는 여러 세그먼트 파일로 구성
3. 저장된 레코드에 오프셋(Offset) 부여  
	- 새 파티션에서 0부터 증가. 보관 기간 만료나 로그 압축 후에는 조회 가능한 첫 오프셋이 0이 아닐 수 있고 중간 번호도 비어 있을 수 있음  
	- 오프셋은 파티션 내부 레코드의 논리적 순번  
4. Consumer는 오프셋 순서대로 레코드 조회  
	- Offset 0 → Offset 1 → Offset 2 ...  
5. 동일 파티션 내에서는 저장 순서와 조회 순서가 동일하게 유지  
	- 따라서 파티션 내부에서 순서 보장

#### 순서 보장의 범위
- 순서는 **파티션 내부에 기록된 순서**이며, 토픽 전체의 순서나 이벤트 발생 시각순 정렬을 의미하지 않음
- Consumer가 조회한 뒤 병렬로 처리하면 처리 완료 순서는 달라질 수 있음
- Producer 재시도 시 전송 순서를 유지하려면 멱등성 및 관련 설정도 고려해야 함

### 2.2.2. 카프카 파티셔닝(Partitioning)
- Producer가 대상 파티션을 결정한 뒤, 메타데이터를 통해 확인한 해당 파티션의 리더 브로커로 전송
- 어떤 브로커가 파티션을 맡는지는 클러스터가 관리. Key나 Offset이 브로커 번호를 직접 의미하지 않음

![[Pasted image 20260604222421.png|431]]

#### 파티션 분배 방식
**1. Sticky 분배**
- 한동안 같은 파티션에 레코드를 모아 보내고, 일정 배치 크기에 도달하면 파티션을 다시 선택하는 방식
- 레코드를 배치로 묶어 전송하여 요청 횟수를 줄이고 전송·압축 효율을 높임
- 관련 데이터의 순서를 보장하기 위한 방식은 아니므로, 같은 대상의 이벤트가 계속 같은 파티션으로 전달된다는 보장은 없음

**2. Round Robin(RR) 분배**
- 레코드를 파티션에 차례대로 돌아가며 분배하는 방식
- Java Producer에서 `RoundRobinPartitioner`를 지정하면, 파티션을 명시하지 않은 레코드는 Key 유무와 관계없이 순환 분배
```
레코드 1 → P0
레코드 2 → P1
레코드 3 → P2
레코드 4 → P0
```

**3. 키 기반 해시 분배**
- Key의 해시를 기준으로 대상 파티션을 결정하는 방식
- Java Producer의 기본 설정에서, 파티션을 명시하지 않고 Key를 지정하면 적용
- 같은 Key는 같은 파티션으로 분배됨. 단, 파티션 수와 키 직렬화·분배 방식이 유지되어야 함

```
Key A → P0
Key B → P2
Key A → P0
Key B → P2
```
#### 기본 분배 방식으로 Sticky가 적용되는 조건
Kafka 4.3 Java Producer의 기본 설정에서 **Partition과 Key 미지정시** Sticky 분배가 적용
```
// Partition과 Key를 생략 → Sticky 분배
producer.send(new ProducerRecord<>("order", orderJson));
```

 **Key만 지정시** Key의 해시를 기준으로 파티션을 선택
- Partition을 직접 지정하면 해당 파티션으로 전송
```
// Key 지정 → Key의 해시로 파티션 선택
producer.send(new ProducerRecord<>("order", orderId, orderJson));

// Partition 지정 → 파티션 0으로 전송
producer.send(new ProducerRecord<>("order", 0, orderId, orderJson));
```
- 사용자 정의 Partitioner나 `partitioner.ignore.keys` 설정을 사용하면 동작이 달라질 수 있음
#### 이벤트 발행 순서와 상태 검증을 통한 선후관계 보장
Kafka는 서로 다른 파티션에 저장된 메시지 간의 순서를 보장하지 않는다.
업무상 선후관계가 필요하다면, Consumer가 메시지를 처리할 때 DB 등에서 관련 도메인의 현재 상태를 조회하여 **선행 작업의 완료 여부를 확인**한다.
## 2.3. 복제와 ISR (In-Sync Replicas)
### 2.3.1. 리더 / 팔로워 복제본
- 하나의 논리적 파티션의 여러 복제본을 두고 서로 다른 브로커에 배치
- Replication Factor=3은 **리더 1개 + 팔로워 2개**, 총 3개의 복제본을 의미
	- 리더(Leader): 해당 파티션의 쓰기를 처리하고 기본적으로 읽기도 처리
	- 팔로워(Follower): 리더의 로그를 복제. 설정에 따라 Consumer의 읽기를 처리할 수도 있음
- 리더 장애 시 적합한 복제본을 새 리더로 선출. 데이터 손실 방지와 서비스 지속 여부는 복제 상태 및 설정에 영향을 받음

### 2.3.2. ISR (In-Sync Replicas)
- **정의**: 특정 파티션의 복제본 중 리더와의 동기화 조건을 만족하는 복제본들의 집합
	- 리더 포함
- 팔로워는 리더를 허용된 시간 내에 따라잡아야 ISR에 유지됨
	- 뒤처지거나 장애가 난 복제본은 ISR에서 제외
- ISR이라고 해서 매 순간 모든 복제본의 마지막 레코드까지 완전히 동일하다는 뜻은 아님
- ISR은 안전한 리더 선출과 쓰기 내구성을 판단하는 핵심 기준
	- 쓰기: Producer가 보낸 레코드를 파티션의 로그에 추가해 저장하는 것
### 2.3.3. 쓰기 확인과 내구성

| 설정                  | 의미                                         |
| ------------------- | ------------------------------------------ |
| acks=0              | Producer가 브로커의 쓰기 응답을 기다리지 않음              |
| acks=1              | 리더의 기록 확인을 기다림. 복제 전 리더 장애 시 손실 가능         |
| acks=all            | 현재 ISR 전체의 기록 확인을 기다림. 배치된 모든 복제본을 뜻하지는 않음 |
| min.insync.replicas | acks=all 쓰기를 허용하기 위해 필요한 최소 ISR 수          |
- Producer가 메시지를 전송하면 브로커는 `acks`에 지정된 저장·복제 조건 충족 후 성공 응답을 전송
# 7. 공식 참고 자료
- [Kafka 소개](https://kafka.apache.org/43/getting-started/introduction/)
- [Producer 설정: 파티셔닝·acks·멱등성](https://kafka.apache.org/43/configuration/producer-configs/)
- [설계: 소비자·전달 보장·복제·로그 압축](https://kafka.apache.org/43/design/design/)
- [KRaft: 메타데이터와 컨트롤러 쿼럼](https://kafka.apache.org/43/operations/kraft/)