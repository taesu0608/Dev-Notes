- https://inpa.tistory.com/entry/JAVA-%E2%98%95-%EC%97%B4%EA%B1%B0%ED%98%95Enum-%ED%83%80%EC%9E%85-%EB%AC%B8%EB%B2%95-%ED%99%9C%EC%9A%A9-%EC%A0%95%EB%A6%AC
# 1. Enum
## 1.1. Enum
- **Enumeration**의 약어 (열거, 목록)
	- 열거형으로 지칭함
- 한정적인 상수 묶음을 표현하기 위해 사용됨

## 1.2. 상수 표현
- Enum 아전 상수 표현 방식
### 1.2.1. [[final]] static
- `fianl static` 을 사용한 상수 표현
```java
class EnumExample {
	private final static int MONDAY = 1;
	private final static int TUESDAY = 2;
	private final static int WEDNESDAY = 3;
	private final static int THURSDAY = 4;
	private final static int FRUDAY = 5;
	private final static int SATURDAY = 6;
	private final static int SUNDAY = 7;
	
	public static void main(String[] args) {
		int day = EnumExample.MONDAY;
		
		switch (day) {
            case EnumExample.MONDAY:
                System.out.println("월요일 입니다.");
                break;
            case EnumExample.TUESDAY:
                System.out.println("화요일 입니다.");
                break;
            case EnumExample.WEDNESDAY:
                System.out.println("수요일 입니다.");
                break;
        }
	}
}
```
### 1.2.2. 인터페이스 상수
- 인터페이스 내에서 상수 선언 가능
	- `public static final` 를 생략 가능한 인터페이스 멤버의 특징을 이용하여 좀 더 간결한 상수 선언
```java
interface DAY {
	int MONDAY = 1;
	int TUESDAY = 2;
	int WEDNESDAY = 3;
	int THURSDAY = 4;
	int FRIDAY = 5;
	int SATURDAY = 6;
	int SUNDAY = 7;
}

interface MONTH {
	int JANUARY = 1;
    int FEBRUARY = 2;
    int MARCH = 3;
    int APRIL = 4;
    int MAY = 5;
    int JUNE = 6;
    int JULY = 7;
    int AUGUST = 8;
    int SEPTEMBER = 9;
    int OCTOBER = 10;
    int NOVEMBER = 11;
    int DECEMBER = 12;
}
```

#### 인터페이스 상수의 문제점
- 서로 다른 범주의 상수라도 같은 자료형으로 선언하면 컴파일러가 이를 구분하지 못하므로, 잘못된 대입이나 비교가 허용될 수 있다
```java
public static void main(string[] args) {
	int day = DAY.MONDAY;
    // 상수를 비교하는 논리적으로 잘못된 행위를 함으로써 day 변수에 다른 상수값이 들어가버림
    if (DAY.MONDAY == MONTH.JANUARY) {
        // ...
        day = MONTH.JANUARY;
    }
    // day 변수에 있는 상수는 MONTH 상수이기 때문에 조건문에서 걸러져야 되지만,
    // 결국 정수값이기 때문에 에러가 안나고 그대로 수행됨 -> 프로그램 버그 발생 가능성
    switch (day) {
        case DAY.MONDAY:
            System.out.println("월요일 입니다.");
            break;
        case DAY.TUESDAY:
            System.out.println("화요일 입니다.");
            break;
        case DAY.WEDNESDAY:
            System.out.println("수요일 입니다.");
            break;
    }
}
```

### 1.2.3. 자체클래스 상수
- 인터페이스 상수의 문제점을 피하기 위해 사용된 기법
- 자기 자신 객체를 인스턴스화 하고 `final static` 화 함으로써 고유의 객체를 얻게되어 이를 상수처럼 활용
- switch 문 활용 불가
```java
class Day {
	public final static Day MONDAY = new Day();
	public final static Day TUESDAY = new Day();
	public final static Day WEDNESDAY = new Day();
}

class Month {
	public final static Month JANUARY = new Month();
	public final static Month FEBRUARY = new Month();
	public final static Month MARCH = new Month();
}
```

## 1.3. enum 상수
- JAVA의 enum은 인터페이스와 같이 **독립된 특수한 클래스**로 구분
	- C언어의 enum: 정수
	- C++의 enum은 타입
 - 힙(heap) 메모리에 저장
	 - 각 enum 상수들은 별개의 메모리 주소값을 가짐

```java
enum Day{
	MONDAY,TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY;
}

enum Month{
	JANUARY, FEBRUARY, MARCH, APRIL, MAY, JUNE, JULY, 
	AUGUST, SEPTEMBER, OCTOBER, NOVEMBER, DECEMBER;
}
```

### 1.3.1. 장점
- 코드 가독성 향상
- 허용 가능값을 제안하여 유형 안전(type safe) 제공
- 키워드를 통해 구현 의도 전달 명확
- Thread safe한 [[싱글톤 (Strington)]] 객체이므로 싱글톤 클래스를 생성하는데 사용

# 2. Enum 형식
## 2.1. Enum 선언
### 2.1.1. 선언시 규칙
1. enum 명은 클래스와 같이 첫 문자를 대문자로 시작 나머지를 소문자로 구성
2. 관례적으로, 열거 상수는 모두 대문자로 작성
3. 띄어쓰기 밑줄(`_`)로 연결
```java
enum Week {
	MONDAY,
	TUESDAY,
	WEDNESDAY,
	THURSDAY,
	FRIDAY,
    SATURDAY,
    SUNDAY
}

enum LoginResult {
	LOGIN_SUCCESS,
	LOGIN_FAILED
}
```