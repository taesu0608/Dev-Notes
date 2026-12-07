# 1. Browser Rendering Process
## 1.1. Brodwer 구조도
![[Pasted image 20260527213808.png]]
- User Interface: 요청한 페이지를 보여주는 창을 제외한 나머지 모든 UI 부분(주소 표시줄, 이전/다음 버튼, 북마크 메뉴 등)
- Browser Engine: UI(User Interface) 이벤트 처리 및 브라우저 내부 기능 연결
	- 렌더링 엔진 제어, 네트워크 요청 관리, JavaScript 실행 요청
- Rendering Engine: 요청한 콘텐츠를 표시([[HTML]], CSSS)
- Networking: HTTP 요청과 같은 네트워크 호출에 사용
- Display Backend: 렌더링 엔진이 계산한 레이아웃, 텍스트, 이미지 등의 화면 정보를 **OS의 그래픽 시스템 및 GPU와 연동**하여 실제 화면의 픽셀로 출력하는 역할을 담당
- Data Persistence: 쿠키, 로컬 스토리지, 캐시, 데이터베이스 등을 이용하여 사용자 데이터와 브라우저 상태를 지속적으로 저장하고 유지

## 1.2. Browser Rendering Engine
- 브라우저마다 렌더링 엔진 혹은 자바스크립트 엔진이 달라 크로스 브라우징(Cross Browsing) 이슈가 발생
	- **크로스 브라우징(Cross Browsing)**: 웹 페이지나 웹 애플리케이션이 크롬, 사파리, 엣지 등 사용하는 모든 웹 브라우저에서 깨짐없이 일관되게 동작하도록 제작하는 기술과 방법론

###  Cf) 브라우저별 렌더링 엔진

| 브라우저             | 렌더링 엔진 |
| ---------------- | ------ |
| Google Chrome    | Blink  |
| Safari           | WebKit |
| Microsoft Edge   | Blink  |
| Mozilla Firefox  | Gecko  |
| Samsung Internet | Blink  |

## 1.3. Browser Rendering Pipeline
### 1.3.1. 브라우저 랜더링 과정
1. 브라우저는 HTML, CSS, JavaScript, 이미지, 폰트 등의 리소스를 서버에 요청하고 응답받음
2. 렌더링 엔진은 HTML과 CSS를 파싱하여 [[DOM (Document Object Model)]]과 CSSDOM 생성
3. 브라우저는 DOM과 CSSDOM을 결합하여 RenderTree 생성
4. JavaScript 엔진은 JavaScript를 파싱,실행하며, 필요시 DOM과 CSSDOM을 변경
5. 브라우저는 Render Tree를 기반으로 Layout 계산 및 Paint 과정 수행