- https://o5e2o5.tistory.com/108#google_vignette
# NOS (Network Operating System)
# 1. LINUX
#### 리눅스 프로그램
BASH: 셸 프로그램
- 사용자가 입력한 명령을 해석 실행
GRUB(Grand Unified Bootloader): 부트 로더 프로그램
- 멀티 부팅 지원, 운영체제 부팅
### 1. 디렉터리 및 파일
``` bash
/home: 사용자마다 기본적으로 제공되는 개인화된 디렉터리
/usr: 시스템을 사용하거나 응용프로그램을 사용하기 위한 파일들이 저장되어 있는 디렉터리
/tmp: 시스템 공용 디렉터리, 임시로 파일을 생성 저장하는 디렉터리

/etc
- 환경설정 및 사용자 암호 저장
- Editable Text Configuration

/etc/hosts
- 호스트 이름과 IP 주소를 직접 연결해 놓는 파일

/etc/passwd
- user1:x:500:500::/home/user1/:bin/bash
- 사용자 계정의 ID는 `uesr1`
- 패스워드는 암호화되어 x
- 사용자의 UID와 GID는 500번
- 사용자의 기본 Shell은 `/bin/bash`

/etc/fstab
- Linux 시스템 부팅과 함께 자동으로 마운트되어야 할 항목과 옵션이 정의되어있는 파일
- filesystemtable의 약자
  
/etc/named.conf
- 환경설정 파일
- BIND(Berkeley Internet Name Domain)의 "/etc/named.comf" 환경설정 옵션
  
- 1.listen-on
- 네임 서버가 클라이언트의 요청을 수신할 IP주소와 포트를 지정
- 서버 자체가 듣고 있을 IP주소와 포트를 설정하는 것
- listen-on port 53 { 127.0.0.1; 192.168.1.10; };
- `listen-on port 53 { any; };`
	- any 모든 허용
	- ::1 은 자기자신을 의미

- 2. diretory
- 네임 서버의 주요 데이터 파일들이 위치하는 디렉토리의 경로를 지정
- DNS 관련 데이터 파일들의 저장 위치를 지정하는 것
- directory "/var/named";

- 3. dump-file
- DNS 서버의 캐시된 zone 데이터와 같은 정보를 덤프(저장)할 파일을 지정
- 서버의 캐시된 정보를 저장하는데 사용하는 것
- dump-file "/var/named/data/cache_dump.db";

- 4. allow-query
- 네임 서버에 대한 쿼리(도메인 이름 요청)를 어떤 클라이언트로부터 허용할 것인지 지정
  
/bin
- allow-query { localhost; 192.168.1.0/24; };
- Linux 시스템의 기본 명령어들이 포함되어 있는 디렉터리

/var
- variable 변하는 데이터들 저장
- 시스템을 운영하면서 생기는 각종 임시 파일 저장, 크기 계속 변하는 파일들 저장
	/var/log/cron: 예약 작업인 cron의 실행 내역
	/var/log/lastlog: 가장 최근 로그인 기록
	/var/log/dmesg:(Diagnostic Messages) 커널, 하드웨어 메시지 저장
	/var/log/btmp:(Bad Login Attempts) 로그인 실패 기록 저장
	
/proc
- 가상 파일 시스템으로 동작 중인 프로세스의 상태정보, 하드웨어 정보, 시스템 정보 등 확인
- process
  
```

**네임서버(Name Server)**: 도메인 이름에 대한 DNS 정보를 제공하는 서버
**존(Zone)**: DNS서버가 관리하는 영역, 존 데이터는 그 영역의  DNS 정보, 존 파일은 그 정보를 저장한 파일
- 도메인의 DNS 레코드들이 저장됨
- DNS 레코드(Record): 호스트 이름에 대응하는 도메인 여러 정보

| DNS 레코드                 | 역할                       |
| ----------------------- | ------------------------ |
| A                       | 도메인 이름 → IPv4 주소         |
| AAAA                    | 도메인 이름 → IPv6 주소         |
| PTR(Pointer)            | IP 주소 → 도메인 이름, 역방향 조회   |
| SOA(Start of Authority) | 존의 관리 정보 — 일련번호, 갱신 주기 등 |
| MX(Mail Exchange)       | 해당 도메인의 메일서버             |
- 정방향 = A.AAAA / 역방향 = PTR
- SOA 세부 필드
	- MNAME: 주 DNS 서버
	- RNAME: 관리자 이메일
		- @ 미사용, . 으로 사용
#### 디렉터리 표시 기호호

| 기호       | 의미                 | 예시                     |
| -------- | ------------------ | ---------------------- |
| **`..`** | 현재 위치의 **상위 디렉터리** | `cd ..` → 한 단계 위로 이동   |
| **`~`**  | 현재 사용자의 **홈 디렉터리** | `cd ~` → 홈으로 이동        |
| **`.`**  | **현재 디렉터리**        | `ls .` → 현재 디렉터리 목록 표시 |
| `/`      | 최상위 디렉터리           |                        |
- $ 환경변수: 환경변수는 앞에 $를 붙임
#### UID와 GID
super user(root)의 UID: 0
super user(root)의 GID: 0

### 리눅스 파일 종류 및 접근 권한
`ls -al` 명령은 숨김 파일을 포함한 파일·디렉터리의 상세 정보를 표시
```
-rwxr-xr-- 1 user1 group1 1024 Oct 29 10:00 example.sh
```

맨 앞의 **10자리**는 파일 종류와 접근 권한을 나타낸다.

```
- | rwx | r-x | r--
│    │     │     └─ 기타 사용자 권한
│    │     └─────── 소유 그룹 권한
│    └───────────── 소유자 권한
└───────────────── 파일 종류
```

|위치|의미|예시|
|---|---|---|
|첫 번째 문자|파일 종류|`-`: 일반 파일, `d`: 디렉터리, `l`: 심볼릭 링크|
|다음 3자리|소유자(User) 권한|`rwx`: 읽기·쓰기·실행|
|다음 3자리|소유 그룹(Group) 권한|`r-x`: 읽기·실행|
|마지막 3자리|기타 사용자(Others) 권한|`r--`: 읽기만 가능|

| 권한              | 숫자 값 | 일반 파일에서의 의미 | 디렉터리에서의 의미                       |
| --------------- | ---- | ----------- | -------------------------------- |
| **r — Read**    | 4    | 파일 내용 읽기    | 내부 파일 이름 목록 조회                   |
| **w — Write**   | 2    | 파일 내용 수정    | 내부 항목 생성·삭제·이름 변경. 일반적으로 `x`도 필요 |
| **x — Execute** | 1    | 파일 실행       | 디렉터리 진입 및 내부 항목 접근               |
| **-**           | 0    | 해당 권한 없음    | 해당 권한 없음                         |

따라서 `chmod 754 example.sh`는 **소유자에게 모든 권한, 그룹에 읽기·실행, 기타 사용자에게 읽기 권한**을 설정

### 명령어 (chown, chmod, init, shutdown)
``` bash
chown
- 디렉터리에 대한 소유자와 소유그룹 변경 (change owner)
- root만 사용가능한 명령어
- chown user1 file.txt          # 소유자를 user1로 변경
- chown user1:group1 file.txt   # 소유자와 그룹을 함께 변경
- chown -R user1 directory/    # 내부 파일·디렉터리까지 재귀적으로 소유자 변경

chmod
- chmod go=w file
- g그룹과 o사용자 권한을 w만 가능하도록 변경
- chmod 644 manager
- chmod a-w sample

shutdown -h now
power off
halt
- 리눅스 서버 종료 명령어 3개
- -h 시스템 즉시 종료, -r 시스템 재부팅
init
init 0: 시스템 종료
init 1: 흔히 싱글모드(관리모드)라고 하며 원격로그인 불가해지며, root계정만 사용할 수 있음
init 2: NFS(Network File System)를 지원하지 않는 멀티유저 실행모드
init 3: NFS(Network File Syttem)를 지원하는 멀티유저 실행모드 (가장 많이 사용)
init 4: 사용하지 않는 실행레벨, 사용자가 직접 지정하여 사용할 수 있도록 만든 커스텀 레벨이라 생각하면 될듯함
init 5: X윈도우 환경으로 실행된 멀티유저 실행모드
**init 6: 재부팅**
```
- NFS(Network FIle System): Linux 컴퓨터끼리 저장 공간을 공유할 수 있도록 해주는 시스템

### 명령어 (useradd, usermod, userdel)
``` Shell
useradd
- 사용자 추가
  - -g 그룹명: 지정 그룹에 편입시키면서 사용자 추가
usermod
- 사용자 수정
userdel
- 사용자 삭제
```
### 명령어 (top, ps, free, mount, df netstat)
```bash
top
- Linux 시스템 프로세스들의 전반적인 상태를 실시간으로 관리하거나 시스템 사용량 모니터링 가능

ps
- Linux 시스템에서 특정 서비스를 제공하는 Daemon이 살아있는지 확인 가능
- `-e` 모든 프로세스 표시
- `-f` 상세형식


free
- free memory
- Linux 시스템에서 사용되고 있는 메모리양과 사용 가능한 메모리양, 공유 메모리와 가상메모리에 대한 정보 볼 수 있음

마운트 되었는지 확인
- mount
- df
- cat /etc/mtab

mount             # 현재 마운트된 파일 시스템 확인
df -h             # 용량과 마운트 경로를 읽기 쉬운 단위로 확인
cat /etc/mtab     # 현재 마운트 목록 확인
/etc/fstab
- Linux 시스템 부팅과 함께 자동으로 마운트되어야 할 항목과 옵션이 정의되어 있는 파일
- Disk Free
- Concatenate
  
netstat
- 열려있는 포트 정보 확인 가능
- netstat -antp: 불필요한 서비스 포트 열려있는지 확인 가능\
	- -n 주소,포트를 숫자로 표시
	- -b 모든 연결과 수신 대기 포트 표시  
	- -r 라우팅 테이블 표사
	- -p 소켓을 사용하는 PID 프로그램 이름 표시
	- -t TCP 소켓 표시
	- -a 연결 중인 소켓과 수신 대시 소켓 모두 표시
nice
- 프로세스시, CPU 스케줄링 가중치인 nice 값을 지정하는 명령어
  
lsblk
- 디스크 파티션 등 블록 장치 목록과 계층 구조 확인
- List Block Devices
```
A mounted on B
- B 위에 A의 파일 시스템을 올림: B에 접근하면 A의 내용이 보이고 사용 가능
- B에 원래 있던 내용은 가려지며, 마운트 해제 시 다시 보임

### Swap
```shell
swap
- Linux 운영체제에서 하드웨어 메모리가 가득차게 되면
- 논리적인 메모리 저장공간 역할을 수행하게 되는 파티션의 이름
- RAM의 부족한 용량을 보충하기 위해 하드디스크의 일정부분을 지정하여 RAM처럼 사용
- 일반적으로 실제 메모리의 두 배 정도 할당
```

### 명령어 (lsattr, lastb)
```shell
lsattr ./passwd
- 파일 속성을 출력
- 해당 파일에 i(immutable) 속성 확인
lsattr file         # i 속성 확인
sudo chattr -i file  # 변경 불가 속성 해제
sudo chattr +i file  # 변경 불가 속성 설정
- 관리자도 속성을 해제해야 파일을 수정할 수 있음
- list attributes
  
lastb
- Linux 시스템 운영 중 비인가자의 로그인시도 이력을 확인하기 위한 명령어
- last bad
```

### 명령어 (pwd, find, cat, cp, rmdir, man)
```shell
pwd
- 현재 작업중인 디렉터리의 절대 경로
  
find
- find-name: 파일이나 디렉토리의 이름으로 검색함(사용자 이름이 아니라)
- find-type: 파일의 유형에 따라 검색
	- type f: 파일만 검색
	- type d: 디렉토리만 검색
- find -perm: 파일의 권한을 기반으로 검색함.
		- ex) find. -perm -600
	- permission
- find -exec: 찾은 파일에 대한 삭제 등의 추가적인 명령 실행 가능
	- ex) find ./scripts -type f -name "*.sh" -exec chmod u+x {} \;`

cat
- concatenate 방식 = 스크롤로 보여줌
- cat exam.txt i more: 한 페이지씩 차례대로 보기 가능
  
more
- 텍스트 내용을 한 화면씩 보여줌

cp
복사

rmdir
디렉터리 삭제

man
- ls man: ls 명령어 사용법
```
`|`(pipe): 왼쪽 명령의 출력 결과를 오른쪽 명령의 입력으로 전달
`grep`: 특정 문자열, 패턴이 포함된 줄을 찾는 명령어

### 명령어 (nohup, chage)
```shell
nohup
- 압축 중 작업중인 터미널을 닫아도 실행 중인 프로세스를 백그라운드 프로세스로 작업될 수 있도록 함
- No Hang Up
  
chage
- 10일 전 암호 변경 경고
- change age
  
sudo chage -m 2 -M 100 - W 10 -l 10 -E 2021-12-25 John
```

| 옵션       | 기능                                        | 사용 예시                            |
| -------- | ----------------------------------------- | -------------------------------- |
| **`-l`** | 비밀번호 만료·변경 주기 정보 조회                       | `chage -l user1`                 |
| **`-m`** | 비밀번호 변경 후 다시 변경하기까지의 **최소 일수**            | `sudo chage -m 1 user1`          |
| **`-M`** | 비밀번호를 사용 가능한 **최대 일수**                    | `sudo chage -M 90 user1`         |
| **`-W`** | 비밀번호 만료 **며칠 전부터 경고**할지 설정                | `sudo chage -W 7 user1`          |
| **`-I`** | 비밀번호 만료 후 **계정이 잠기기까지의 유예 일수**            | `sudo chage -I 5 user1`          |
| **`-E`** | **계정 만료일** 설정                             | `sudo chage -E 2027-12-31 user1` |
| **`-d`** | 마지막 비밀번호 변경일 설정. **`0`이면 다음 로그인 시 변경 요구** | `sudo chage -d 0 user1`          |
### 명령어 (crontab)
```shell
- 사용자별로 설정된 작업 스케줄을 관리하는 명령어
- Cron(리눅스 스케줄러러) Table
- 주기적인 서버에 대한 상태 확인하기 위한 crontab 파일 설정
  
- crontab -u: 특정 사용자의 crontab을 관리하기 위한 옵션으로, 사용자를 지정해야 함 (user)
- crontab -e: crontab을 편집하기 위한 옵션 (edit)
- crontab -l: 현재 사용자의 crontab 내용을 나열하는 옵션 (ls)
- crontab -r: 현재 사용자의 crontab을 삭제하는 명령어 -remove (삭제)
```
형식: 분  시  일  월  요일  실행할 명령
- 요일: 1(월), 2(화) ~ 7,0(일)

### 명령어 (grub)
```shell
- Linux 로더
- GRUB (GRand Unified Bootloader)
- 다른 운영체제와 Linux가 공존하는 하나의 시스템에서 멀티 부팅을 지원할 때 사용
```


#### Shift 연산자
| 기호       | 기능                                             | 예시                      |
| -------- | ---------------------------------------------- | ----------------------- |
| **`>`**  | 출력을 파일에 저장 — 기존 내용 덮어쓰기                        | `echo hello > a.txt`    |
| **`>>`** | 출력을 파일 끝에 추가                                   | `echo hello >> a.txt`   |
| **`<`**  | 파일 내용을 명령의 입력으로 사용                             | `sort < a.txt`          |
| **`<<`** | 지정한 종료 문자열까지 여러 줄을 입력으로 전달 — **Here Document** | 아래 예시                   |
| **`2>`** | 오류 메시지를 파일에 저장                                 | `ls /없는경로 2> error.txt` |

### 분산 파일 시스템
```shell
- 여러 대의 컴퓨터에 분산된 공유 폴더를하나로 묶어서 마치 하나의 폴더인 것처럼 사용 가능
- 분산 파일 시스템을 사용하면 사용자들은 네트워크 상의 여러 대의 공유 폴더를 사용할 필요 없이 한 곳으로 집중 사용 가능
  
NFS(리눅스)
- Network File System
- 네트워크에 파일을 저장하는 메커니즘
- 사용자가 원격 컴퓨터에 있는 파일 및 디렉토리에 액세스 가능
- 사용자가 해당 파일 및 디렉토리가 로컬에 있는 것처럼 처리하도록 허용 가능 (분산 파일 시스템)
```

### Apache 서버
```shell
httpd.conf 파일
- 포트 변경 옵션
	  - Listen 사용할 포트 주소
- 디렉터리 리스팅 방지
- 심볼릭 링크 사용 방지
- SSI(Server-Side Includes) 사용 제한
	  - 웹 서버가 HTML 안의 지시문을 처리해 정보를 처리하는 기능
- CGI 실행 디렉터리 제한 등의 보안 설정 가능
  
httpd.conf 파일의 설정 옵션값
- KeepAliveTimeout 80: Linux Apache 웹 서버에 사용자가 접속 후, 80초간 사용자가 요청이 없을 경우 세션을 종료시킴
- LimitRequestBody: POST Request 메시지를 전송 시 일정 크기 이상 전송하지 못하도록 제한
  
Linux Apache 웹 서버 운영 시 service port numver를 well-knowm port가 아닌 다른 port number로 변경하여 사용하려 할때, 'httpd.conf' 설정파일에서 변경해야 할 옵션: Listen
- well-known port는 관리자 권한 필요
- well-known port는 1 ~ 2023
```

### VI편집기
```
종료
:wq
:wq!
:q!
- !: 강제실행
```

### Windows Server 2016: 명령어 (netstat, pathping, ipconfig)
``` shell
netstat
- 열려있는 포트 정보 확인 가능
- 인터페이스의 구성 정보
- 라우팅 테이블
- 네트워크 인터페이스의 상태 정보
- IP 패킷이 목적지에 도착하기 위해 방문하는 게이트웨이의 순서 정보(tracert)
  
- netstat -antp: 불필요한 서비스 포트 열려있는지 확인 가능
- netstat -r: 라우팅 테이블 표시 (=route print)
- netstat -p: PID와 사용중인 프로그램명 출력
- netstat -y: 모든 연결에 대한 TCP 연결 템플릿 표시
- netstat -a: 모든 연결과 수신 대기 포트
- netstat -n: 주소와 포트 번호를 숫자 형태로 표시
- netstat -s: 프로토콜별 통계 표시 (Statistics)
  
pathping
- 네트워크 연결을 구축하거나 문제를 해결할 때 패킷이 출발지에서 목적지까지 가는 경로를 살펴볼 수 있도록 함
- tracert에서 수행하는 동일한 정보를 보여주면서 홉과 다른 세부 정보 사이의 시간에 관한 정보를 출력이 끝날 때까지 저장함
  
ipconfig
- ipconfig/all: 클라이언트의 Host Name, IP 주소, 서브넷 마스크 DNS Server, 기본 게이트웨이 등의 설정 사항을 볼 수 있음
- ipcofig/flushdns: DNS cache 초기화
- /release: DHCP로 할당받은 IPv4 주소를 반환하고 해제
- /setclassid: 어댑터의 DHCP 사용자 클래스 ID 설정
- ipconfig/renew: DHCP로 부터 새로운 IP 주소를 부여받기 위해 사용
```

### Windows Server 2016: 명령어 (perfmon, certmgr.msc, dsadd, dsmod, dsrm)
``` shell
perform
- Performance Monitor, CPU,메모리,디스크,네트워크 등의 성능과 사용량을 실시간으로 확인하고 기록하는 도구
certmgr.msc: 인증서 관리자를 호출할 수 있는 명령어

dsadd, dsmod, dsrm
```

### Windows Server 2016: IIS (Internet Information Services)
``` shell
Windows Server 2016의 IIS(인터넷 정보 서비스) 관리자
- 웹 서버를 설정하고 관리하는 데 필요한 다양한 기능을 제공
  
- 웹 사이트의 기본 웹 문서 폴더를 변경 가능
- 기분 웹 문서를 추가하거나 기본 웹 문서들의 우선순위를 조정 가능
- 경로의 이름과 일치하지 않아도 되며, 사용자가 편리하게 지정가능
- 디렉터리 검색 기능을 활성화하면 기본 문서가 없을때 파일들의 목록이 나타남
- inetmgr
	- IIS 관리자를 실행하는 명령어
	- internet Services Manager
```

### Windows Server 2016: PowerShell
```shell
DOS 명령을 사용할 수 있도록 지원하며, 다양한 기능과 함께 강력한 명령어를 제공
수많은 기능의 자동화
스크립트는 콘솔에서 대화형으로 사용 가능
스크립트는 텍스트로 구성
대소문자를 구분하지 않음
```

### Windows Server 2016: EFS(암호화 파일 시스템)
```shell
EFS는 인증서 파일의 확장자로 CER, P7B, PFX. SST 형식을 지원
```

### Windows Server 2016: NTFS, ReFs
- 디스크에 파일을 저장 관리하는 시스템
```shell
NTFS (New Technology File System)
- 퍼미션을 사용할 수 있어서 접근 권한을 사용자 별로 설정 가능
- 파일 시스템의 암호화를 지원
- FAT32의 장점과 호환성을 유지하지 않음
- New Technology File System
  
ReFS (Resilient File System)
- 데이터 오류를 자동으로 확인하고 수정하는 기능 있음
- ReFS는 NTFS 기반
- Resilient File System
```
- FAT32(File Allocation Table32): 저장장치에서 파일의 위치와 공간을 관리하는 파일 시스템
	- USB, SD 카드등에 사용
### Windows Server 2016: (Active Directory, AD) 로컬, 그룹

로컬 그룹 (Local Group)
- 'Remote Management Users'는 `WMI` 자원과 관련된 권한을 가지는 그룹
  
도메인 로컬 그룹 (Domain Local Group)
- 특정 도메인으로 데이터를 관리
- 다른 도메인의 사용자 계정이 될 수 있으나
- 도메인 로컬 그룹이 접근할 수 있는 자원은 자신이 소속된 도메인에 제한됨

유니버설 그룹(Universal Group)
- 포리스트 내 여러 도메인의 사용자를 묶어 권한을 관리하는 그룹 범위
  
Access Control Assistance Operators
- 그룹 계정 중 컴퓨터 자원에 대한 인증 속성을 관리하는 권한을 가진 그룹

Active Directory의 `icqa.or.kr` 도메인의 그룹정책 설정
- 보안 강화를 위해 사용자의 암호 및 계정 잠금 등을 강제로 적용 가능
- 사용자 계정의 암호 길이, 복잡성 조건 등을 지정 가능
- 사용자가 'icqa.or.kr' 도메인 내 어느 PC에서 로그인을 하더라도 기존 자신의 PC와 동일한 환경을 제공

- **WMI(Windows Management Instrumentation)**: Windows의 시스템 정보를 조회하고 관리, 자동화할 수 있게 하는 관리 기반 기술

포리스트(Forest): 도메인 묶는 구조
트퍼스트(Trust): 인증 및 권한 부여

| 그룹 계정                | 간단한 설명                                  |
| -------------------- | --------------------------------------- |
| **Administrators**   | 시스템 전체 관리 권한을 가진 관리자 그룹                 |
| **Backup Operators** | 백업·복원 목적으로 파일 접근 권한 제한을 우회할 수 있는 그룹     |
| **Guests**           | 임시·제한적 사용을 위한 그룹. Guest 계정은 기본적으로 비활성화됨 |
| **Users**            | 일반 사용자의 기본 그룹. 시스템 전체에 영향을 주는 변경은 제한됨   |
| **DefaultAccount**   | 시스템 구성 요소와 앱을 위해 관리하는 기본 제공 계정          |

### Windows Server 2016: 클라우드 폴더
- Windows Server 2016를 구축하여 더 많은 위치와 더 다양한 유형의 장치에서 데이터를 액세스할 수 있도록 설계
```shell
Windows Server 2016를 구축하여 더 많은 위치와 더 다양한 유형의 장치에서 데이터를 액세스할 수  있도록 설계
```

### Windows Server 2016: 저장소 복제
- 데이터 손실없이 여러 사이트 간에 동기 복제를 제공
- 장애가 발생하기 전에 백업 데이터로 연결을 넘길 수 있음

### Windows Server 2016: Hyper - V
- Windows 컨테이너
	- 작은 운영체제를 포함하는 가상화 기술
	- Hyper-V 가상컴퓨터는 완전한 OS를 포함하는 독립된 컴퓨터로 간주됨
	- Hyper-V 가상머신은 상당히 무거움 vs Windows 컨테이너는 가상 컴퓨터와 거의 비슷한 기능을 하지만 훨씬 가볍게 생성 운영 가능

- Hyper - V
	- 하드웨어 사용률 높여줌
	- 유지 비용 줄임
	- 개발 및 테스트의 효율성을 향상시킴
	- 하드웨어 데이터 실행 방지(DEP)가 필요
	- 서버 관리자의 역할 추가를 통하여 Hyper - V 서비스를 제공 가능
	- 스냅숏을 통하여 특정 시점을 기록 가능
	- 하나의 서버에 여러 개의 가상 컴퓨터를 사용 가능
	- **검사점(Checkpoint)** 를 활용한 데이터 백업

### Windows Server 2016: sconfig
``` shell
- Windows Server 2016에서 Windows의 서버 코어 버전과 Hyper-V 서버 2016에서 제공하는 기능  
- 이 기능은 Windows에서 가장 일반적인 작업을 수행하는 시간을 줄여주는 간단한 인터페이스를 갖는 커맨드라인  
- 직관적인 숫자 메뉴를 통해 Windows 구성을 수월하게 수행 가능
```

### Windows Server 2016 : Multihoming

인터넷에 다중 접속하는 기술  
이를 통해 차세대 인터넷의 다양한 요구를 충족시킬 수 있음  
단일 인터넷 연결만으로는 제공하기 어려운 요구 사항인 오류예방, 로드분산 등을 효율적으로 제공 가능

### Windows Server 2016: 이벤트 뷰어
윈도우 이벤트 로그
- application event log(응용)
- **system event log(시스템)**
- **security event log(보안): 사용 가능한 이벤트 수준 (경고, 오류, 경보)**
- **setup event log(설치된 응용프로그램)**
- forwarded event log(해결책)
- custom event log(일반)

### Windows Server 2022: DHCP (Dynamic Host Configuration Protocol)
- DHCP의 새 범위 구성: 클라이언트에게 나눠줄 IP 주소의 범위와 관련 설정을 정하는 것
- 장치에 IP주소와 네트워크 설정을 자동으로 할당하는 프로토콜
	- 임대기간: 일, 시간, 분 단위로 설정
	- WINS 서버
		- 개인 PC는 DHCP가 할당한 WINS 서버가 있음
		- 개인 PC는 NetBIOS를 조회할때 할당된(ip를 알고있는) WINS 서버에 조회
	- 예약 지원 유형: DHCP, BOOTP
- 주소 분배 지연 시간: 클라이언트 요청에 응답하기 전 기다리는 시간, 밀리초(ms) 단위로 지정
- DHCP 클라이언트는 부팅 시 IP 할당을 위해 DHCP 서 버를 찾는 브로드캐스트를 전송

| 구분           | 조회하는 이름    | 예시                           |
| ------------ | ---------- | ---------------------------- |
| **WINS**     | NetBIOS 이름 | `OFFICE-SRV` → IPv4 주소       |
| **DNS 네임서버** | 도메인 이름     | `server.example.com` → IP 주소 |
- NetBIOS: 이름으로 컴퓨터를 식별하고 통신하게 해주는 기능
	- 직원 PC: 실제 컴퓨터
	- NetBIOS 이름: `OFFICE - PC`
	- WINS 서버: `OFFICE - PC`의 IP 주소를 찾아주는 서버
### BitLocker

``` shell
BitLocker
- Windows 운영 체제에서 제공하는 전체 디스크 암호화 기술
- 이를 사용하면 디스크의 모든 데이터를 암호화하여 보호 가능
- BitLocker는 데이터를 안전하게 저장하고 도난 시에도 데이터의 안전성을 유지할 수 있도록 도와줌
  
NTLM(NT Lan Manager)
- 인증을 위한 프로토콜
- 주로 인증에 사용
  
vTPM(Virtual Trusted Platform Module)
- 가상 트러스트 플랫폼 모듈
- 보안 관련 직업에 사용
```