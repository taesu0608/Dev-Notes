- https://ssable.tistory.com/29?utm_source=chatgpt.com
# 1. new
**정의**: Java에서 클래스 인스턴스나 배열을 생성하는 표현식에 사용하는 예약어

## 1.1. 클래스 인스턴스 생성 표현식
- **클래스 인스턴스 생성 표현식(Class Instance Creation Expression)**: `new` 키워드를 사용해 클래스의 새 인스턴스를 생성하고, 생성된 객체의 참조를 값으로 내는 표현식

### 1.1.1. 단항 연산자 new

```java
Dog obj = new Dog();
```
- 클래스 인스턴스 생성 표현식: `new Dog()`
### 1.1.2. new의 작동 과정
1. `new Dog()`: 힙 메모리에 Dog 객체생성
2. 해당 객체가 저장된 **주소값(Ex) 0x1234)** 이 만들어짐
3. `obj`에 해당 주소값이 저장됨
4. `obj`: 해당 객체의 주소값을 저장하는 **참조 변수(Rreference Variable)**

### 1.1.3. `new` 단항 연산자의 반환 형태
- `new Dog()` 와 같은 클래스 인스턴스 생성 표현식을 평가하면 새로 생성된 객체를 가리키는 참조값을 얻음
### 1.1.4. `new` 반환 형태
- `new`는새로 생성된 객체를 가리키는 참조값을 반환
#### Ex) 참조값 저장과 즉시 사용
```java
Dog obj = new Dog();
obj.bark();

new Dog().bark();
```
- `new Classs().start()`는 `(new Classs()).start()` 와 같은 의미

