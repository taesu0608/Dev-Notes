- https://kenel.tistory.com/382
# 1. 의존성 그래프(Dependency Graph)

![[Pasted image 20260820235250.png]]

## 1.1. 종속성
- 간선의 방향과 더불어 선행 후행 제약 관계가 있음을 의미
### 1.1.1. 종속석 표현 방법
- 의존 관계: A가 B에 의존
![[Pasted image 20260821002819.png|313]]
#### 생성자 주입을 이용한 객체 간 의존성
![[Pasted image 20260821012404.png]]
```java
interface Repository {
    String findMessage();
}

final class MemoryRepository implements Repository {
    @Override
    public String findMessage() {
        return "Hello from Repository";
    }
}

final class MessageService {
    private final Repository repository;

    MessageService(Repository repository) {
        this.repository = repository;
    }

    String getMessage() {
        return repository.findMessage();
    }
}

public class DependencyExample {
    private final MessageService service;

    DependencyExample(MessageService service) {
        this.service = service;
    }

    void run() {
        System.out.println(service.getMessage());
    }

    public static void main(String[] args) {
        Repository repository = new MemoryRepository();
        MessageService service = new MessageService(repository);
        DependencyExample application = new DependencyExample(service);

        application.run();
    }
}
```

### Cf) [[의존성 역전 원칙 (DIP)]]