- https://inpa.tistory.com/entry/JAVA-%E2%98%95-%EB%82%B4%EB%B6%80-%ED%81%B4%EB%9E%98%EC%8A%A4Inner-Class-%EC%9E%A5%EC%A0%90-%EC%A2%85%EB%A5%98


# 1. 내부 클래스 (Inner Class)
## 1.1. 내부 클래스 (Inner Class)
- 클래스 내부에 선언된 또 다른 클래스
![[Pasted image 20260724235516.png]]
#### 내부클래스 종류

| 종류<br>                          | 선언 위치             | 특징                    |
| ------------------------------- | ----------------- | --------------------- |
| 정적 내부 클래스 (Static Nested Class) | 클래스 내부 (`static`) | 외부 클래스의 인스턴스 없이 사용 가능 |
| 인스턴스 내부 클래스 (Inner Class)       | 클래스 내부            | 외부 클래스의 인스턴스에 소속됨     |
| 지역 클래스 (Local Class)            | 메서드 내부            | 해당 메서드 안에서만 사용 가능     |
| [[익명 클래스 (Anonymous Class)]]    | 객체 생성 시점          | 이름 없이 한 번만 사용하는 클래스   |
## 1.2. Non-static
### 1.2.1. 인스턴스 클래스
- 클래스의 멤버 변수 선언부에 위치
- `static` 키워드 X
- 외부 클래스의 멤버로 취급
	- 외부 클래스의 인스턴스화가 선행되어야 함
- 인스턴스 클래스 내부에는 instance 멤버만 선언 가능
	- **static 멤버 선언 불가**

#### 인스턴스 클래스
```java
class PocketBall {
	// 인스턴스 변수
	int size = 100;
	int price 5000;
	
	// 인스턴스 내부 클래스
	class PocketMonster{
		String name = "피카츄";
		int level = 10;
		
		// static int cost = 100;
		static final int cost = 100;
		
		public void getPocketMember() {
			// 별다른 조치없이 외부 클래스 멤버 접근 가능
			System.out.println(size);
			System.out.println(price);
			
			// 내부 클래스 멤버
			System.out.println(name);
			System.out.println(level);
			System.out.println(cost);
		}
	}
}

public class Main {
	public static void main(String[] args) {
		PocketBall ball = new PocketBall();
		PocketBall.PocketMonster pocketmon = ball.new PocketMonster();
		pocketmon.getPocketmember();
		
		// 위의 단계를 한줄로 표현
        PocketBall.PocketMonster pocketmon2 = new PocketBall().new PocketMonster();
	}
}
```

#### 정규화 this (Qualified this)
- `Outer.this` 의 형태로 외부 객체를 지칭
- Cf) `static` 내부 클래스에서는 정규화된 this 문법 사용 불가
```java
public class Main {
	public void print(String txt) {
		System.out.println(txt);
	}
	
	class Sub {
		public void print() {
			Main.this.print("외부 클래스 메소드 호출");
			System.out.println("내부 클래스 메소드 호출");
		}
	}
}
```

#### 인스턴스 클래스 컴파일 형태
- 생성되는 인스턴스 클래스 파일 형식: **외부클래스$내부클래스.class**
```java
public class OutterClass {  
    public static void main(String[] args) {  }
    class innerClass {  
    }
}
```
![[Pasted image 20260724170957.png]]

### 1.2.2. 로컬클래스
- 메서드 내부에 위치하는 클래스
- 지역 변수처럼 해당 메서드 내부에서만 한정적으로 사용됨
- 접근제한자 및 `static` 불가

```java
class PocketBall {
	int size = 100;
	int price = 5000;
	
	public void pocketMethod() {
		int exp = 5000;
		
		// 메서드 내에서 클래스를 선언
		class PocketMonster {
			String name = "이상해씨";
			int level = 10;
			
			public void getPocketLevel() {
				System.out.println(level); // 인스턴스 변수 출력
				System.out.println(exp); // 메서드 지역 상수 출력
			}
		}
		
		class pocketMonster2 {
			String name = "리자몽";
			int level = 50;
		}
		
		new PocketMonster().getPocketLevel();
		System.out.println("메서드 실행 완료");
	}
}
```

#### 로컬 클래스 지역 상수 접근
- 로컬 클래스에서 지역 변수에 접근 시 `final` 상수만 사용 가능
- 변수에 `final` 이 없어도 접근이 가능한 경우
	- JDK 1.8 이후 부터 로컬클래스가 접근하는 지역변수에 컴파일러가 자동으로 `final`을 붙여줌
	- 변경이 있는 지역변수의 경우 당연하게 `final` 불가 
		- Thus) 로컬 클래스에서 해당 지역 변수 사용 불가

```java
public class LocalClass {  
    int var = 1000;  
    public void Method() {  
        class InnerClass {  
            String name = "InnerClass";  
            int level = 10;  
  
            public void getMethod() {  
                System.out.println(level);  
                System.out.println(var);  
            }  
        }  
        // (new InnerClass()).getMethod()  
        new InnerClass().getMethod();  
    }  
    public void main(String[] args) {}  
}
```

#### 로컬 클래스 컴파일 형태
생성되는 로컬 클래스 파일 형식: **외부클래스$1내부 클래스.class**
- cause) 로컬클래스는 중복이 가능하므로 넘버링이 붙는다.
	- [[#로컬 클래스 파일 넘버링 테스트]]
![[Pasted image 20260724172601.png]]

#### 로컬 클래스 파일 넘버링 테스트
```java
public class LocalClass {  
    int var = 1000;  
    public void Method() {  
        class InnerClass {  
            String name = "InnerClass";  
            int level = 10;  
  
            public void getMethod() {  
                System.out.println(level);  
                System.out.println(var);  
            }  
        }  
        // (new InnerClass()).getMethod()  
        new InnerClass().getMethod();  
    }  
  
    public void Method2() {  
        class InnerClass { }  
        new InnerClass();  
    }  
    public void main(String[] args) {}  
}
```
![[Pasted image 20260724173001.png]]

### 1.2.3. [[익명 클래스 (Anonymous Class)]]
- **정의**: 익명 클래스(Anonymous Class)는 이름 없이 선언과 동시에 객체를 생성하는 일회성(non-reusable) 내부 클래스
- **특징**
  1. 이름 X
  2. 일회용 클래스
	- 하나의 객체만을 생성
3. 클래스의 선언과 동시에 객체 생성
4. 익명 클래스는 생성자 선언 불가
	- cause) 생성자는 클래스명을 함수명으로 가지는데 익명클래스는 클래스명이 없기에 선언 불가

#### 익명 클래스 선언 형식
```
new 부모클래스() {}
```

#### 익명 클래스 사용 예시

```java
public class Main {
	public static void main(String[] args) {
		//Object 클래스를 일회성으로 익명 클래스로 선언하여 변수 o에 저장
		Object o = new Object() {
			@Override
			public String toString() {
				return "내 마음대로 toString 바꿔"
			}
		}
	}
}
```
- `Object()` 클래스를 상속받는 익명클래스가 생성됨
- `Object o =` 는 업캐스팅을 통해 익명 클래스 객체를 부모 타입의 참조 변수에 저장
#### 익명클래스 컴파일 형태
생성되는 익명 클래스 파일 형식: **외부클래스$1.class**
``` java
public class Anonymous {  
    public static void main(String[] args) {  
        Object o = new Object() {  
            void run(){}  
        };  
        Object o2 = new Object() {  
            void run(){}  
        };  
        Object o3 = new Object() {  
            void run(){}  
        };  
    }  
}
```

![[Pasted image 20260725094241.png]]

## 1.3. Static
### 1.3.1. static 클래스
- `static` 키워드가 붙은 내부 클래스
- `static` 클래스 내부에는 `instance` 멤버와 `static` 멤버 모두 선언 가능
	- 외부 클래스의 `instance` 멤버에는 접근 불가
```java
class PocketBall {
	int size = 100;
	static int price = 5000;
	
	// static 내부 클래스
	static class PocketMonster{
		static String name = "이상해씨";
		int level = 10;
		
		public static void getPocketMember() {
			// 외부 클래스 인스턴스 멤버 접근 불가능
			// System.out.println(size);
			
			// 외부 클래스 스태틱 멤버 접근 가능
			System.out.println(price);
			
			// 내부 클래스 멤버도 스태틱 멤버만 접근 가능
			System.out.println(name);
			// System.out.println(level);
		}
	}
}
```

```java
public class Main {
	public static void main(String[] args) {
		//스태틱 내부 클래스의 인스턴스는 외부 클래스를 먼저 생성하지 않아도 된다.
		PocketBall.PocketMonster pocketmon = new PocketBall.PocketMonster();
		System.out.println(pocketmon.level);
		System.out.println(PocketBall.PocketMonster.name);
		
		// 클래스.정적내부클래스.정적메서드()
		PocketBall.PocketMonster.getPocketMember();
	}
}
```
