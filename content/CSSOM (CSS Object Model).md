# 1. CSSOM
**정의**: 브라우저가 CSS문서를 객체 형태의 트리 구조로 변환한 모델

### 1.1.1. 브라우저 렌더링 과정  
1. HTML 파일 다운로드  
2. HTML 파싱
	- 브라우저가 HTML 문서를 읽고 토큰(Token)으로 분리
		- 토큰 대상: 태그, 속성, 텍스트
3. 노드 생성 
	- 각 태그, 속성, 텍스트를 기반으로 노드(Node) 생성  
4. DOM 생성
	- 생성된 노드들을 [[트리 (Tree)]] 구조로 연결  
	- 생성된 트리 구조를 DOM Tree 라고 함
5. **CSSOM생성** 
	- 선택자(Selector), 스타일 속성(Property), 스타일 값(Value)을 기반으로 노드(Node) 생성  
6. Render Tree 생성
	- DOM Tree와 CSSOM Tree을 결합하여 Render Tree 생성
	- 화면에 표시되지 않는 요소(`display: none`)는 제외 
7. 렌더링  
	- Render Tree를 기반으로 Layout, Paint 과정을 거쳐 화면에 출력