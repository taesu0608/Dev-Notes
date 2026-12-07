- https://inpa.tistory.com/entry/REDIS-%F0%9F%93%9A-%EB%8D%B0%EC%9D%B4%ED%84%B0-%EC%98%81%EA%B5%AC-%EC%A0%80%EC%9E%A5%ED%95%98%EB%8A%94-%EB%B0%A9%EB%B2%95-%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%9D%98-%EC%98%81%EC%86%8D%EC%84%B1
# 1. Redis
- 고성능 Key - Value 구조의 저장소
- 비정형 데이터를 저장, 관리하기 위한 오픈 소스 기반의 NoSQL
	- Redis의 **비정형 데이터(Unstructured Data)**: 고정된 스키마가 없는 다양한 형태의 데이터
- In-Memory 구조
	- 데이터 저장: RAM
	- 필요시 디스크에 백업
- DB, [[캐시 (Cache)]], 메세지 큐, 공유 메모리 용도로 사용됨

## 1.1. Redis의 특징
### 1.1.1. Redis 데이터의 영속성
>Redis는 In-Memory DB 구조 임에도, 메모리 데이터를 disk에 저장 가능
이는 서버가 restart 되더라도, disk에 저장된 데이터를 다시 메모리에 로드하기때문에 데이터가 유실되지 않음

Redis의 데이터 저장 방법
1. RDB (Snapshotting)
	- 특정한 간격마다 메모리에 있는 레디스 데이터 전체를 디스크에 저장
2. AOF (Append only file)
	- 명령이 실행 될 때마다 데이터를 파일에 기록

# 2. Redis의 영속성
## 2.1. RDB (Snapshotting) 방식
### 2.1.1. RDB (Redis Database)의 스냅샷 
**스냅샷(snapShot)**: 특정 시점의 시스템 상태를 그대로 복사하여 저장한 데이터![[Pasted image 20260519225957.png]]

1. Redis 메모리 상태 전체를 바이너리 데이터로 직렬화(serialization)
2. 기본 설정으로 dump.rdb 파일 내 저장

- RDB 방식은 AOF 파일보다 사이즈가 작음, 따라서 로딩 속도가 더 빠름
- snapshot 추출시 시간이 오래걸림
	- Ex) SAVE 옵션으로 50GB 메모리 저장시 7 ~ 8 분 소요
- 스냅샷 방식의 특성을 활용한 추가 기능
	- 데이터 복구 가능
	- 레디스 데이터의 버저닝 가능

### 2.1.2. 스냅샷 (snapshot) 설정
- redis.conf(Redis 설정 파일) 파일 조작을 통하여 RDB 방식 사용 설정
#### Redis RDB 설정 항목

| 설정 항목                         |               예시 | 설명                                    |
| ----------------------------- | ---------------: | ------------------------------------- |
| `save`                        |     `save 900 1` | 일정 시간 내 특정 횟수 이상 데이터 변경 시 스냅샷(RDB) 저장 |
| `stop-writes-on-bgsave-error` |            `yes` | RDB 저장 실패 시 쓰기 작업 차단 여부               |
| `rdbcompression`              |            `yes` | RDB 파일 생성 시 LZF 압축 사용 여부              |
| `rdbchecksum`                 |            `yes` | RDB 파일 저장 시 체크섬 추가 여부                 |
| `dbfilename`                  |       `dump.rdb` | 생성되는 RDB 파일 이름                        |
| `dir`                         | `/var/lib/redis` | RDB 파일 저장 디렉터리                        |
| `rdb-del-sync-files`          |             `no` | 복제 환경에서 사용 종료된 RDB 파일 삭제 여부           |
``` conf
// 900초(15분) 동안 1개 이상 키 변경 시 저장
save 900 1
// 300초(5분) 동안 10개 이상 키 변경 시 저장
save 300 10
// 60초 동안 10000개 이상 키 변경 시 저장
save 60 10000
```

### 2.1.3. RDB 저장 방법
1. SAVE (Blocking 방식)
	- 순간적으로 Redis의 동작을 정지시키고 그 snapshot을 디스크에 저장
2. BGSAVE (Non-blocking 방식)
	- 백그라운드 SAVE
	- 별도의 자식 프로세스를 통해, 명령어 수행 당시의 snapshot을 disk에 저장

#### 구체적 동작 순서
1. SAVE
	- Main process가 데이터를 새 RDB temp 파일에 작성
	- 쓰기 종료시 기존 파일을 지우고, 새 파일로 교체
2. BGSAVE
	- Child process를 `fork()`
	- Child process는 데이터를 새 RDB temp 파일에 작성
	- 쓰기 종료시 기존 파일을 지우고, 이름을 변경
	- **Cf) 메모리를 두배 사용하므로 주의가 필요함**

## 2.2. AOF (Append Only File) 방식
1. 입력/수정/삭제 명령이 실행될 때마다 기록 (조회 X)
	- appendonly.aof 파일에 기록
2. 서버 재시작시, log에 기록된 write/update 연산을 재 실행하는 형태로 복원

### 2.2.1. 명령 수행 및 저장 순서
1. 클라이언트가 Redis에 업데이트 관련 명령  요청
2. Reids는 해당 명령을 AOF에 저장
3. 파일쓰기 완료시, 실제로 해당 명령을 수행하여 Redis 메모리 내용 변경

### 2.2.2. AOF 의 특징
- non-blocking 방식
- 어느 시점에 서버가 다운되더라도 데이터 유지 
- AOF 로그 파일은 text파일 이므로 편집가능
	- RDB는 바이너리 파일이므로 수정 불가
- log 데이터 양이 굉장히 큼, 재시작 속도가 느림
	- 모든 write/update 연산을 log파일에 남기기 때문
	- 모든 write/updat 연산을 재실행하기 때문
### Cf) Redis 데이터 복구 시나리오
> 만일 flushall 명령으로 메모리내 데이터를 모두 삭제했을때, 레디스 서버를 shutdown하고 appendonly.aof 파일에서 flushall 명령 제거후 레디스 재시작시 데이터 손실없이 복구 가능

### 2.2.3. AOF(Append Only File) 주요 설정 옵션  
  
| 옵션                            |                   예시 값 | 설명                         |
| ----------------------------- | ---------------------: | -------------------------- |
| appendonly                    |               yes / no | AOF 기능 활성화 여부 (`yes`면 사용)  |
| appendfilename                |       "appendonly.aof" | AOF 파일명 지정                 |
| appenddirname                 |        "appendonlydir" | AOF 파일 저장 디렉터리 지정          |
| appendfsync                   | always / everysec / no | 디스크 동기화(fsnyc) 정책          |
| no-appendfsync-on-rewrite     |               yes / no | AOF Rewrite 중 fsync 지연 여부  |
| auto-aof-rewrite-percentage   |                    100 | AOF 파일 크기 증가 비율 기준         |
| auto-aof-rewrite-min-size     |                   64mb | Rewrite를 수행할 최소 파일 크기      |
| aof-load-truncated            |               yes / no | 일부 손상된 AOF 로딩 허용 여부        |
| aof-use-rdb-preamble          |               yes / no | Rewrite 시 앞부분을 RDB 형식으로 저장 |
| aof-timestamp-enabled         |               yes / no | AOF에 타임스탬프 추가 여부           |
| aof-rewrite-incremental-fsync |               yes / no | Rewrite 중 점진적 fsync 수행 여부  |
  