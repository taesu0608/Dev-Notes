[[DI]]
[[의존성 그래프 (Dependency Graph)]]

# 1. DIP (Dependency Inversion Principle, 의존성 역전 원칙)
**정의**: 상위 수준 모듈과 하위 수준 모듈이 구체 구현이 아닌 추상화에 의존하도록 설계하는 원칙
- SOLID의 다섯 번째 원칙
	- S: SRP (단일 책임 원칙)
	- O: OCP (개방-폐쇄 원칙)
	- L: LSP (리스코프 치환 원칙)
	- I: ISP (인터페이스 분리 원칙)
	- **D: DIP (의존성 역전 원칙)**

> 의존성 역전 원칙은 코드 자체를 모듈화하고 싶은 과거 개발자들의 관점이 가장 돋보이는 개념이다.
### DIP의 두 가지 규칙
1. 상위 수준 모듈은 하위 수준 모듈에 의존해서는 안 된다. 둘 다 추상화에 의존해야 한다.
2. 추상화는 세부 사항에 의존해서는 안 된다. 세부 사항이 추상화에 의존해야 한다.

#### 용어
- **상위 수준 모듈**: 애플리케이션의 정책과 핵심 비즈니스 규칙을 담당
	- Ex) 주문, 결제, 회원가입 서비스
- **하위 수준 모듈**: 정책을 수행하기 위한 구체적인 기술과 세부 구현을 담당
	- Ex) MySQL 저장소, 외부 결제 API, 이메일 발송기
- **추상화**: 상위 수준 모듈이 필요로 하는 기능을 표현한 인터페이스 또는 추상 타입
- **세부 사항**: 시스템의 구현 목적 및 행위를 어떤 기술과 방식으로 수행할 지를 결정한 구체적인 구현
	- Ex) 정책목적 - 세부사항: 주문 저장 - MySQL

## 1.1. 의존성의 역전
일반적인 직접 의존에서는 상위 수준 모듈이 하위 수준 구현체를 직접 생성하고 참조한다.

```text
상위 수준 모듈 → 하위 수준 구현체
MessageService → MemoryRepository
```

DIP를 적용하면 상위 수준 모듈과 구현체가 모두 추상화에 의존

```text
MessageService → Repository ← MemoryRepository
     상위 수준       추상화          하위 수준
```

- `MessageService`는 자신에게 필요한 저장 기능을 `Repository`로 정의하고 사용
- `MemoryRepository`는 `Repository`가 정한 규약을 구현
- 기존에는 상위 수준 모듈이 세부 구현의 방향을 바라봤지만, 적용 후에는 세부 구현이 상위 수준의 요구를 표현한 추상화를 바라봄
- 이처럼 소스 코드의 의존 방향이 제어 흐름과 반대 방향을 포함하게 되는 것을 **의존성 역전**이라 함

> 핵심은 단순히 인터페이스를 만드는 것이 아니라, 추상화가 상위 수준 정책의 요구를 기준으로 설계되고 세부 구현이 그 추상화에 맞춰지는 것이다.

#### 의존성 역전
``` java
// 상위 수준 모듈이 필요로 하는 기능을 추상화
interface MessageRepository {
    String findMessage();
}

// 세부 구현 1
final class MemoryMessageRepository implements MessageRepository {

    @Override
    public String findMessage() {
        return "Hello from memory";
    }
}
// 상위 수준 모듈
final class MessageService {

    private final MessageRepository repository;

    MessageService(MessageRepository repository) {
        this.repository = repository;
    }

    String getMessage() {
        return repository.findMessage();
    }
}

// 객체 생성과 연결을 담당하는 외부 조립 영역
public class Main {

    public static void main(String[] args) {
        MessageRepository repository =
                new MemoryMessageRepository();

        MessageService service =
                new MessageService(repository);

        System.out.println(service.getMessage());
    }
}
```

[[Cf) 스프링 의존성 주입 4가지 방법]]
# 1.2. 의존성 역전을 이루는 과정

#### 1. 상위 수준 모듈의 요구를 추상화
상위 수준 모듈이 필요로 하는 기능을 인터페이스로 정의한다.

```java
interface Repository {
    String findMessage();
}
```
- 인터페이스에는 구현 기술이 아니라 상위 수준 모듈에 필요한 기능을 표현
- `findFromMemory()`나 `findFromMySql()`처럼 특정 구현이 드러나는 이름을 피함

#### 2. 하위 수준 모듈이 추상화를 구현

```java
final class MemoryRepository implements Repository {
    @Override
    public String findMessage() {
        return "Hello from MemoryRepository";
    }
}

final class JdbcRepository implements Repository {
    @Override
    public String findMessage() {
        return "Hello from JdbcRepository";
    }
}
```
- 구체적인 저장 기술은 `Repository`의 규약을 따름
- 새로운 구현체를 추가해도 상위 수준 모듈의 코드를 변경하지 않음

#### 3. 상위 수준 모듈은 추상화만 참조

```java
final class MessageService {
    private final Repository repository;

    MessageService(Repository repository) {
        this.repository = repository;
    }

    String getMessage() {
        return repository.findMessage();
    }
}
```
- 필드와 생성자 파라미터의 타입이 구체 클래스가 아닌 `Repository`


#### 4. 객체 생성과 연결을 외부로 분리
- 구현체를 결정하고 객체들을 주입하는 책임을 실행 진입점이나 DI 컨테이너로 이동한다.
```java
public class DependencyExample {
    public static void main(String[] args) {
        Repository repository = new MemoryRepository();
        MessageService service = new MessageService(repository);

        System.out.println(service.getMessage());
    }
}
```

```java
Repository repository = new JdbcRepository();
MessageService service = new MessageService(repository);
```
- 구현체를 교체할 때는 주입지점에서 변경
### 전체 의존 관계
```text
소스 코드 의존성
MessageService → Repository ← MemoryRepository

객체 생성 순서
MemoryRepository → MessageService

실행 시 호출 흐름
MessageService → MemoryRepository
```

---
# 2 DIP의 특징

## 2.1. DIP와 DI의 관계
- **DIP(Dependency Inversion Principle)**: 어떤 방향으로 의존하도록 설계할 것인지에 대한 객체지향 설계 원칙
- **DI(Dependency Injection)**: 객체가 필요한 의존 객체를 직접 생성하지 않고 외부에서 전달받는 구현 방법
- 생성자 주입은 DIP를 구현하는 대표적인 수단이지만, DI를 사용했다고 자동으로 DIP를 만족하는 것은 아님

```java
// MemoryRepository은 인터페이스가 아닌 구체 클래스
// 외부 주입을 하는 구조지만 DIP는 만족하지 않음
MessageService(MemoryRepository repository) {
    this.repository = repository;
}
```
# 2.2. 적용 효과
- 하위 수준 구현체를 교체하거나 추가하기 쉬움
- 상위 수준의 비즈니스 정책이 DB, 외부 API 등의 기술 변경으로부터 보호됨
- Test Double을 주입할 수 있어 단위 테스트가 쉬워짐
- 구현체 확장 시 기존 상위 수준 코드를 수정하지 않아 [[OCP (Open-Closed Principle, 개방 폐쇄 원칙)]]를 함께 지원

### 주의점
- 변경 가능성이나 교체 필요가 없는 단순 코드까지 무조건 인터페이스로 분리하면 구조만 복잡해질 수 있음
- 추상화는 하위 구현의 편의가 아니라 이를 사용하는 상위 수준 정책의 요구를 중심으로 설계
