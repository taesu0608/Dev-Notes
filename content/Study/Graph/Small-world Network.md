# 1. Small-world Network
- 높은 [[클러스터링 계수 (Clustering Coefficient)]]와 낮은 [[Distance]]가 특징인 그래프
	- **클러스터링 계수 (Clustering Coefficient)**: 특정 노드의 이웃 노드들이 서로 연결되어 있는 정보를 나타내는 지표
	- **Distance**: 정점을 잇는 최단 경로의 간선의 수

## 1.1. Small-world Networ 특징
### 1.1.1. distance L
- 평균 경로 길이, Average Path Length
- **정의**: 네트워크에서 임의의 두 노드 사이의 최단 거리를 평균 낸값

### 1.1.2. 노드의 수와 distance L의 관계
- 노드의 수가 커짐에 따라 distance L은 로그적으로 증가한다
![[Pasted image 20260612211914.png|329]]
> 노드의 수가 많아진다고해서 비례적으로 홉(hop)수가 커지지 않는다.
> 6다리 법칙(Six Degrees of Separation)으로 많이 알려져 있음