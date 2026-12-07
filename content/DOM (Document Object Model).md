- https://inpa.tistory.com/entry/JS-%F0%9F%93%9A-DOM-%EB%AC%B8%EB%B2%95-%F0%9F%92%AF-%EC%B4%9D%EC%A0%95%EB%A6%AC
- https://docs.tosspayments.com/resources/glossary/dom
- [# DAY11-12 :1. What is the DOM, and how does the browser create it?](https://dev.to/swetha_palani_1547914a082/day11-12-1-what-is-the-dom-and-how-does-the-browser-create-it-3873)
# 1. DOM (Document Object Model)
**정의**: [[HTML]]문서를 브라우저가 객체(Object) 형태의 트리 구조로 변환하여 표현한 모델

![[Pasted image 20260530193935.png]]
- 각 언어마다 DOM에 접근 하는 방법이 다름
	- JavaScript: `document.getElementById("id)`
	- React `useRef()`

#### Javascript로 DOM 조작
```javascript
<!DOCTYPE html>
<html>
<head>
    <title>DOM Test</title>
</head>
<body>
    <h1>Hello World</h1>

    <button id="btn">변경</button>

    <script>
        const h1 = document.querySelector("h1");
        const btn = document.querySelector("#btn");

        btn.addEventListener("click", () => {
            h1.innerText = "Hi";
        });
    </script>
</body>
</html>
```

## 1.1. DOM 생성

### 1.1.1. 브라우저 렌더링 과정  
1. HTML 파일 다운로드  
2. HTML 파싱
	- 브라우저가 HTML 문서를 읽고 토큰(Token)으로 분리
		- 토큰 대상: 태그, 속성, 텍스트
3. 노드 생성 
	- 각 태그, 속성, 텍스트를 기반으로 노드(Node) 생성  
4. **DOM 생성**
	- 생성된 노드들을 [[트리 (Tree)]] 구조로 연결  
	- 생성된 트리 구조를 DOM Tree 라고 함
5. CSSOM생성  
	- DOM 생성 방식과 유사하게 [[CSSOM (CSS Object Model)]] 생성  
6. Render Tree 생성
	- DOM Tree와 CSSOM Tree을 결합하여 Render Tree 생성
	- 화면에 표시되지 않는 요소(`display: none`)는 제외 
7. 렌더링  
	- Render Tree를 기반으로 Layout, Paint 과정을 거쳐 화면에 출력

### 1.1.2. DOM 생성과정
1. HTML Byte 코드 문자열 변환
2. 태그, 속성, 텍스트별로 토큰화
3. 토큰을 기반으로 노드 생성
4. 생성된 노드들을 계층적 Tree 형태로 구성
	- 브라우저의 렌더링 엔진은 HTML 문서를 파싱하여 DOM Tree를 생성
	- 생성된 DOM Tree는 **브라우저 메모리**(렌더링 엔진이 관리하는 메모리 영역) 상에 객체 형태로 유지
#### DOM의 계층 구조 (DOM tree 시각화)
- DOM Tree는 HTML 문서의 계층 구조를 객체 트리로 표현
- JavaScript는 `document` 객체를 통해 DOM에 접근하고 조작 가능
![[Pasted image 20260531092900.png]]
- `document` 객체는 DOM에 접근하기 위한 진입점
- `window` 객체는 브라우저 창을 나타내는 전역 객체임, `document`는 `window.document`로 접근 가능

## 1.2. DOM Tree
**정의**: HTML 문서의 각 요소를 노드(Node)로 표현하고, 부모-자식 관계로 연결한 계층형 트리 구조
- 실무적으로 DOM과 DOM Tree는 큰 구분 없이 혼용
### 1.2.1. 문서 노드 (Document Node)
- DOM Tree의 최상위 노드
- 요소, 어트리뷰트, 텍스트 노드에 접근시 문서노드를 통해야함
	- Thus) DOM tree의 시작점(entry point)
```javascript
// id 어트리뷰트 값으로 요소 노드를 한개 선택
document.getElementById(id)
```
### 1.2.2. 요소 노드 (Element Node)
- HTML의 Element에 해당하는 노드
	- 제목 요소: `<h1>`
	- 문단 요소: `<p>`
	- 링크 요소: `<a>`
	- 영역 요소: `<div>`
```javascript
// id 어트리뷰트의 값을 변경
document.querySelector('h1').id = 'heading';
```

### 1.2.3. 텍스트 노드 (Text Node)
- Dom Tree의 최하단 노드
- 요소 노드의 자식 노드
- 텍스트 노드에 텍스트가 저장됨

# 2. JavaScript

## 2.1. 브라우저 DOM 문법
### 2.1.1. DOM 요소 선택

| 코드                                              | 설명                                                                                                                        |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `document.getElementById("id명")`                | 해당 id명을 가진 요소 하나를 반환                                                                                                      |
| `document.querySelector("선택자")`                 | 해당 선택자를 만족하는 요소 하나를 반환                                                                                                    |
| `document.getElementsByClassName("class명")[순서]` | 해당 class명을 가진 모든 요소들을 배열에 담아 인덱스에 맞는 요소를 반환<br><br>Return: HTMLCollection (live) 배열<br>**HTMLCollection 는 foreach 문을 불가** |
| `document.getElementsByTagName("태그명")[순서]`      | 해당 태그명을 가진 모든 요소들을 배열에 담아 인덱스에 맞는 요소를 반환<br><br>Return: HTMLCollection (live) 배열                                          |
| `document.querySelectorAll("선택자명")[순서]`         | 해당 선택자를 만족하는 모든 요소들을 배열에 인덱스에 맞는 요소를 반환<br><br>Return: NodeList (non-live) 배열<br>NodeList 는 foreach 문을 사용할 수 있다.          |
**Live Collection**  
DOM이 변경되면 컬렉션의 내용도 자동으로 변경되는 방식
- 위의 표에서 `(live)` 로 표시됨

#### Cf) 요소 배열 순회시 주의점
- `getElementsByClassName()` 메소드의 반환값은 `HTMLCollection`임
- HTMLCollection으로 반환된 리스트는 **실시간 유사배열**
	- **유사배열**: 배열처럼 인덱스 접근과 `length` 속성을 지원하지만 Array 객체는 아니므로 배열 메서드를 사용할 수 없음
		- ex) 사용 불가한 메서드: `forEach()`, `map()`, `filter()` 등(Array 메서드, etc...)
##### 실시간 유사배열의 주의점
- 순회(Ieration) 중 컬렉션 변경시 기대된 결과가 수행되지 못할 가능성이 큼
- **해결책**: 전개 연산자(`...`) 사용
```javascript
const elems = document.getElementsByClassName('red');

console.log([...elems]); // [li#one.red, li#two.red, li#three.red]
[...elems].forEach(elem => elem.className = 'blue');
```
- 전개 연산자의 기능
	- 전개 연산자 + 배열인 경우 새 배열을 생성하면서 요소 복사

### 2.1.2. HTML 프로퍼티
- Document 객체가 제공하는 내장 속성으로, 특정 HTML 요소 집합이나 문서 정보를 조회가능

| 객체 집합                          | 설명                                         |
| ------------------------------ | ------------------------------------------ |
| `document.anchors`             | name 속성을 가지는 `<a>`요소를 모두 반환함.              |
| `document.applets`             | applet 요소를 모두 반환함. (HTML5에서 제외됨)           |
| `document.body`                | `<body>`요소를 반환함.                           |
| `document.cookie`              | HTML 문서의 쿠키(cookie)를 반환함.                  |
| `document.domain`              | HTML 문서가 위치한 서버의 도메인 네임(domain name)을 반환함. |
| `document.forms`               | `<form>`요소를 모두 반환함.                        |
| `document.images`              | `<img>`요소를 모두 반환함.                         |
| `document.links`               | href 속성을 가지는 `<area>`요소와 `<a>`요소를 모두 반환함.  |
| `document.referrer`            | 링크(linking)되어 있는 문서의 URI를 반환함.             |
| `document.title`               | `<title>`요소를 반환함.                          |
| `document.URL`                 | HTML 문서의 완전한 URL 주소를 반환함.                  |
| `document.baseURI`             | HTML 문서의 절대 URI(absolute base URI)를 반환함.   |
| `document.doctype`             | HTML 문서의 문서 타입(doctype)을 반환함.              |
| `document.documentElement`     | `<html>`요소를 반환함.                           |
| `document.documentMode`        | 웹 브라우저가 사용하고 있는 모드를 반환함.                   |
| `document.documentURI`         | HTML 문서의 URI를 반환함.                         |
| `document.domConfig`           | HTML DOM 설정을 반환함. (더는 사용하지 않음)             |
| `document.embeds`              | `<embed>`요소를 모두 반환함.                       |
| `document.head`                | `<head>`요소를 반환함.                           |
| `document.implementation`      | HTML DOM 구현(implementation)을 반환함.          |
| `document.inputEncoding`       | HTML 문서의 문자 인코딩(character set) 형식을 반환함.    |
| `document.lastModified`        | HTML 문서의 마지막 갱신 날짜 및 시간을 반환함               |
| `document.readyState`          | HTML 문서의 로딩 상태(loading status)를 반환함.       |
| `document.scripts`             | `<script>`요소를 모두 반환함.                      |
| `document.strictErrorChecking` | 오류의 강제 검사 여부를 반환함.                         |
#### Ex) HTML 프로퍼티 사용
```javascript
<html>
  <head>
  </head>
  <body>
    <ul id="languages">
      <li class="html">HTML</li>
      <li class="css">CSS</li>
      <li class="js">JS</li>
    </ul>
    <script>
      const $css = document.querySelector('.css');
      
      console.log($css.previousSibling);
      console.log($css.nextSibling);
      console.log($css.previousElementSibling);
      console.log($css.nextElementSibling);
    </script>
  </body>
</html>
```