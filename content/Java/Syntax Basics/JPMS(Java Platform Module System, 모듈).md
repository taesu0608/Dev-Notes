- https://velog.io/@zezeg2/%EC%9E%90%EB%B0%94-%EB%AA%A8%EB%93%88
# 1. JPMS
**정의**: JPMS(Java Platform Module System)는 패키지들을 하나의 모듈로 묶고, 모듈 사이의 의존성과 공개 범위를 명시하는 시스템
- Java 9 부터 도입
## 1.1. 모듈(Module)
- 자바 모듈 시스템의 기본 구성 요소
- 여러 패키지와 리소스를 포함
- `module-info.java` 파일에 정의

###  1.1.1. 모듈 구성 요소
- `module-info.java`
- 패키지와 클래스
- 리소스 파일(resource file): 모듈에서 사용하는 이미지 등의 파일
	- Ex) `.png`, `.jpg`, .`svg`

### 1.1.2. 모듈 시스템 도입 배경
1. JDK 모듈화: JDK 자체를 모듈화하여 불필요한 부분을 제외하고, 경량화된 런타임 환경을 제공하기 위함
2. 캡슐화: 모듈을 통해 패키지와 클래스의 캡슐화를 강화하고, 접근 제어를 명확하게하여 보안을 강화
3. 의존성 관리: 모듈 간의 의존성을 명시적으로 관리하여 복잡한 의존성 문제를 해결

## 1.2. `module-info.java`

```java
module com.example.myapp {
	requires com.example.utils;
	exports com.example.myapp.api;
}
```

- `com.example.myapp`: 현재 모듈의 이름
	- 모듈명과 패키지명은 동일하게 지정할 수 있지만, 서로 다른 대상을 의미
- `requires`: 어떤 모듈을 사용할 것인가
- `exports`: 내 모듈의 어떤 패키지를 외부에 공개할 것인가

### 1.2.1. 캡슐화 with exports and requires
```java
module com.example.utils {
	exports com.example.utils.api;
}
```

```java
module com.example.myapp {
	requires com.example.utils;
}
```
- `myapp` 모듈은 `utils` 에 의존
- `utils` 모듈 중 `utils.api` 패키지만 사용가능

# 2. 키워드
## 2.1. 모듈 의존성 관리

### 2.1.1. requires
- 모듈의 종속성을 표시
```java
module com.exmodule {
	requires com.ex2;
}
```
- `com.ex2`에서 외부로 공개(exports)하기로 한 모든 public type 들에 대한 접근 가능

### 2.1.2. requires static
- 선택적 종속성(optional dependency)을 위해 사용
	- 컴파일 타임에 대한 종속성만 보장(compile-time-only dependency)
``` java
module com.exmodule {
	requires static lombok;
}
```
- 컴파일 이후 의존성이 필요없는 경우 주로 사용
> Lombok은 컴파일 단계에서 어노테이션 프로세싱을 통해 반복적인 자바 코드 생성을 도와주는 라이브러리이다. 생성된 코드는 클래스 파일에 반영되므로 일반적으로 런타임에는 Lombok이 필요하지 않다.

### 2.1.3. requires transitive
- 해당 모듈을 사용하는 다른 모듈이 전이된 의존 모듈에도 접근 가능
``` java
module A {
    requires transitive B;
}

module C {
    requires A;
}
```
- `A` 모듈은 `B` 모듈에 의존
- `C` 모듈은 `A` 모듈에 의존
- `C` 모듈은 `B` 를 직접 `requires` 하지 않아도 B 가 공개한 패키지에 접근 가능

## 2.2. 패키지 공개
### 2.2.1. exports
- default) 모듈은 자신의 API를 다른 모듈에 노출 불가
```java
module com.exmodule {
	exports com.my.package.name;
}
```
### 2.2.2. exports to
- 모듈의 API를 특정 모듈에만 공개하도록 설정 가능
```java
module com.exmodule {
	export com.my.package.name to com.specific.exmodule;
}
```

## 2.3. 서비스 로딩
### 2.3.1. uses
```java
module com.exmodule {
	uses com.example.api.PaymentService;
}
```
- `uses` + 탐색 대상(인터페이스, 추상클래스, 일반클래스)
- `ServiceLoader` 클래스가  탐색
	- 실행 환경에서 `provides ... with` 로 등록된 해당 서비스 타입의 구현체를 탐색

### 2.3.2. provides with
```java
module com.exmodule2 {
	provides com.example.api.PaymentService
        with com.example.card.CardPaymentService;
        }
```
- `provides` + 서비스타입(인터페이스, 추상클래스, 일반클래스) + `with` + 구현체

### 2.3.3. ServiceLoader
- [[#2.3.1. uses]]과 [[#2.3.2. provides with]] 두 방식을 모두 적용하였다면 `ServiceLoader` 사용시 `provides with`를 통해 제공된 구현체를 `com.exmodule` 내 패키지들에서 사용 가능
```java
ServiceLoader<PaymentService> loader = ServiceLoader.load(PaymentService.class);

PaymentService service = loader.findFirst().orElseThrow();

service.pay();
```


