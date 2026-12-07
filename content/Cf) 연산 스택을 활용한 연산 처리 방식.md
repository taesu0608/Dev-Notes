# 1. 과정
1. 수식에서 토큰(숫자 또는 연산자)을 순서대로 읽는다
2. 피연산자 스택에 `push` 한다
3. 연산자(`+`, `-`, `*`, `/`)를 만나면 스택에서 저장된 값을 두 번 `pop` 한다
4. 먼저 꺼낸 값이 두 번째 피연산자(b), 그 다음이 첫 번째 피연산자(a)가 된다 (`a 연산자 b` 형태)
5. 계산 결과를 다시 스택에 `push` 한다
6. 이 과정을 수식이 끝날 때까지 반복한다
7. 마지막에 스택에 남아있는 값이 최종 결과
	- 스택에 값이 둘 이상 존재시 예외 발생

```java
import java.util.Stack;

public class PostfixCalculator {

    public static int evaluate(String expression) {
        Stack<Integer> stack = new Stack<>();

        String[] tokens = expression.split(" ");

        for (String token : tokens) {
            // 숫자인 경우
            if (isNumber(token)) {
                stack.push(Integer.parseInt(token));
            } 
            // 연산자인 경우
            else {
                int b = stack.pop(); // 나중에 들어온 값
                int a = stack.pop(); // 먼저 들어온 값

                int result = applyOperator(a, b, token);
                stack.push(result);
            }
        }
        
	if (stack.size() != 1) {
	    throw new IllegalArgumentException("잘못된 후위 표기식입니다.");
	}

        return stack.pop();
    }

    // 숫자 판별
    private static boolean isNumber(String str) {
        return str.matches("-?\\d+");
    }

    // 연산 처리
    private static int applyOperator(int a, int b, String op) {
        switch (op) {
            case "+": return a + b;
            case "-": return a - b;
            case "*": return a * b;
            case "/": return a / b;
            default: throw new IllegalArgumentException("잘못된 연산자: " + op);
        }
    }

    public static void main(String[] args) {
        String expr = "3 4 + 2 *"; // (3 + 4) * 2
        int result = evaluate(expr);

        System.out.println("결과: " + result); // 14
    }
}
```