# 1. SQL
- 관계형 데이터베이스([[RDBMS]])에서 데이터를 조회하고 관리하기 위한 언어
- SQL은 Structured Query Language의 약자
- 원하는 결과를 작성하는 선언적 언어
- 이 문서의 예제는 MySQL을 기준으로 작성

# 2. SQL의 구분
- 학습 순서: DQL → DML → TCL → DDL → DCL
- SELECT를 DML에 포함하고 DQL을 별도로 구분하지 않는 분류도 있음
- 예제 테이블: member(id, name, age, department, salary)

#### 주요 조회 절 사용 순서
```sql
WITH 임시테이블 AS (
    SELECT ...
)
SELECT DISTINCT 컬럼명
FROM 테이블명
JOIN 다른테이블
    ON 연결조건
WHERE 행조건
GROUP BY 그룹기준
HAVING 그룹조건
ORDER BY 정렬기준
LIMIT 개수 OFFSET 시작위치;
```
## 2.1. 데이터 질의어 (Data Query Language, DQL)
- 데이터베이스에서 데이터를 조회할 때 사용
### 2.1.1. SELECT
- 조회할 컬럼이나 계산식을 지정
- 여러 컬럼은 쉼표로 구분
- *는 모든 컬럼을 의미
```SQL
SELECT 컬럼명
FROM 테이블명
WHERE 조건식;
```
```SQL
SELECT *
FROM member;

SELECT id, name
FROM member;
```

### 2.1.2. AS
- 조회 결과의 컬럼이나 테이블에 별칭을 지정
- 원래 테이블이나 컬럼의 이름은 변경하지 않음
```SQL
SELECT name AS 이름,
       salary * 12 AS 연봉
FROM member;
```

### 2.1.3. DISTINCT
- 조회 결과에서 중복된 행을 제거
- 여러 컬럼을 지정하면 컬럼 값의 조합을 기준으로 중복을 제거
```SQL
SELECT DISTINCT department
FROM member;
```

### 2.1.4. WHERE
- 조건을 만족하는 행만 조회
- SELECT뿐 아니라 UPDATE, DELETE에서도 사용 가능
- NULL은 = NULL이 아니라 IS NULL 또는 IS NOT NULL로 검사
```SQL
SELECT name, age
FROM member
WHERE age >= 20 AND department = '개발';
```

| 조건                  | 의미           | 예시                                     |
| ------------------- | ------------ | -------------------------------------- |
| =, <>, >, <, >=, <= | 값 비교         | age >= 20                              |
| AND                 | 모든 조건 만족     | age >= 20 AND age <= 30                |
| OR                  | 하나 이상의 조건 만족 | department = '개발' OR department = '기획' |
| NOT                 | 조건 부정        | NOT (department = '개발')                |
| IN                  | 목록 중 하나와 일치  | age IN (20, 25, 30)                    |
| BETWEEN             | 양 끝을 포함한 범위  | age BETWEEN 20 AND 30                  |
| LIKE                | 문자열 패턴 일치    | name LIKE '김%'                         |
| IS NULL             | 값이 NULL인지 검사 | department IS NULL                     |
- LIKE에서 %는 0개 이상의 문자, _는 정확히 한 문자를 의미
- AND와 OR를 함께 사용할 때는 괄호로 조건을 명확하게 표현

### 2.1.5. ORDER BY
- 조회 결과를 정렬
- ASC는 오름차순이며 기본값, DESC는 내림차순
```SQL
SELECT name, age
FROM member
ORDER BY age DESC, id ASC;
```

### 2.1.6. LIMIT
- 출력할 행의 개수를 제한하는 MySQL 문법
- 상위 N개를 구하려면 ORDER BY와 함께 사용
```SQL
SELECT name, salary
FROM member
ORDER BY salary DESC, id ASC
LIMIT 5;
```

### 2.1.7. 집계 함수
- 여러 행의 값을 집계하여 하나의 값으로 반환
- COUNT(*)는 행 개수, COUNT(컬럼명)은 해당 컬럼이 NULL이 아닌 행 개수
- SUM, AVG, MAX, MIN은 NULL을 제외하고 계산
```SQL
SELECT COUNT(*) AS 회원수,
       SUM(salary) AS 급여합계,
       AVG(salary) AS 평균급여,
       MAX(salary) AS 최고급여,
       MIN(salary) AS 최저급여
FROM member;
```

### 2.1.8. GROUP BY / HAVING
- GROUP BY는 같은 값을 가진 행을 그룹으로 묶음
- WHERE는 그룹화 전의 행을, HAVING은 그룹화 후의 그룹을 필터링
- 일반적으로 SELECT에는 그룹 기준 컬럼과 집계식을 작성
```SQL
SELECT department, COUNT(*) AS 회원수
FROM member
WHERE age >= 20
GROUP BY department
HAVING COUNT(*) >= 2
ORDER BY 회원수 DESC;
```

### 2.1.9. JOIN
- 관련 컬럼을 기준으로 테이블을 연결
- INNER JOIN은 연결 조건이 일치하는 행만 조회
- LEFT JOIN은 왼쪽 테이블의 모든 행을 유지하고, 오른쪽에 일치하는 행이 없으면 NULL로 표시
- 아래 예제는 member.department_id와 department.id가 있다고 가정
```SQL
SELECT M.name, D.name AS 부서명
FROM member AS M
INNER JOIN department AS D
    ON M.department_id = D.id;
```
```SQL
SELECT M.name, D.name AS 부서명
FROM member AS M
LEFT JOIN department AS D
    ON M.department_id = D.id;
```
- 같은 테이블에 서로 다른 별칭을 붙여 연결하는 방법을 셀프 조인이라고 함
```SQL
SELECT C.ID,
       C.GENOTYPE,
       P.GENOTYPE AS PARENT_GENOTYPE
FROM ECOLI_DATA AS C
INNER JOIN ECOLI_DATA AS P
    ON C.PARENT_ID = P.ID
WHERE (C.GENOTYPE & P.GENOTYPE) = P.GENOTYPE
ORDER BY C.ID;
```
- &는 비트 AND 연산으로, 두 값에서 공통으로 1인 비트만 남김
- (자식 형질 & 부모 형질) = 부모 형질이면 자식이 부모의 형질을 모두 보유

### 2.1.10. CASE
- 조건에 따라 다른 값을 반환하는 표현식
```SQL
SELECT name,
       CASE
           WHEN age >= 20 THEN '성인'
           ELSE '미성년자'
       END AS 연령구분
FROM member;
```

### 2.1.11. 서브쿼리
- SQL 문 안에 포함된 다른 조회문
```SQL
SELECT name, salary
FROM member
WHERE salary > (
    SELECT AVG(salary)
    FROM member
);
```

### 2.1.12. WITH (CTE)
- 조회 결과에 이름을 붙여 해당 SQL 문 안에서 사용
- 복잡한 조회를 여러 단계로 표현할 때 사용
```SQL
WITH adult_member AS (
    SELECT id, name, department
    FROM member
    WHERE age >= 20
)
SELECT *
FROM adult_member;
```

### 2.1.13. UNION / UNION ALL
- 두 조회 결과를 위아래로 합침
- 컬럼 수가 같고 각 위치의 데이터 타입이 호환되어야 함
- UNION은 중복을 제거하고 UNION ALL은 중복을 유지
```SQL
SELECT name FROM member
UNION
SELECT name FROM admin;
```

### 2.1.14. 윈도 함수
- 개별 행을 유지하면서 순위나 그룹별 집계 값을 계산
- ROW_NUMBER는 각 행에 순번을 부여
- RANK는 동점에 같은 순위를 부여하고 다음 순위를 건너뜀
```SQL
SELECT name,
       department,
       salary,
       RANK() OVER (
           PARTITION BY department
           ORDER BY salary DESC
       ) AS 부서내순위
FROM member;
```

### 2.1.15. SELECT의 논리적 처리 순서
- 기본적인 이해 순서: FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
- 실제 데이터베이스의 물리적 실행 순서와는 다를 수 있음
- WHERE에서는 같은 SELECT에서 만든 컬럼 별칭을 사용할 수 없음
- ORDER BY에서는 SELECT에서 만든 컬럼 별칭을 사용할 수 있음

## 2.2. 데이터 조작어 (Data Manipulation Language, DML)
- 테이블의 데이터를 추가, 수정, 삭제할 때 사용

### 2.2.1. INSERT
- 테이블에 새로운 행을 추가
```SQL
INSERT INTO member (id, name, age, department, salary)
VALUES (1, '김철수', 25, '개발', 3000);
```

### 2.2.2. UPDATE
- 기존 행의 값을 수정
- WHERE를 생략하면 모든 행이 수정 대상이 됨
```SQL
UPDATE member
SET age = 26, salary = 3200
WHERE id = 1;
```

### 2.2.3. DELETE
- 조건에 맞는 행을 삭제
- WHERE를 생략하면 모든 행이 삭제 대상이 됨
- 테이블 구조는 유지
```SQL
DELETE FROM member
WHERE id = 1;
```

## 2.3. 트랜잭션 제어어 (Transaction Control Language, TCL)
- 트랜잭션은 하나의 작업 단위로 처리할 데이터베이스 작업의 묶음
- 아래 예제는 트랜잭션을 지원하는 MySQL InnoDB 테이블을 전제로 함

### 2.3.1. START TRANSACTION
- 트랜잭션을 명시적으로 시작
```SQL
START TRANSACTION;
```

### 2.3.2. COMMIT
- 트랜잭션의 변경 내용을 확정
```SQL
START TRANSACTION;

UPDATE member
SET salary = 3500
WHERE id = 1;

COMMIT;
```

### 2.3.3. ROLLBACK
- 아직 확정하지 않은 트랜잭션의 변경 내용을 취소
- COMMIT으로 확정한 변경은 ROLLBACK으로 취소할 수 없음
```SQL
START TRANSACTION;

DELETE FROM member
WHERE id = 1;

ROLLBACK;
```

### 2.3.4. SAVEPOINT
- 트랜잭션 중간에 되돌아갈 지점을 지정
- ROLLBACK TO SAVEPOINT는 해당 지점 이후의 변경을 취소
```SQL
START TRANSACTION;

UPDATE member SET age = 26 WHERE id = 1;
SAVEPOINT age_updated;

UPDATE member SET salary = 5000 WHERE id = 1;
ROLLBACK TO SAVEPOINT age_updated;

COMMIT;
```
- 위 예제에서는 나이 변경은 확정되고 급여 변경은 취소됨

## 2.4. 데이터 정의어 (Data Definition Language, DDL)
- 데이터베이스, 테이블, 인덱스 등의 구조를 정의하고 변경
- MySQL의 일반적인 DDL은 암시적 COMMIT을 일으키므로 DML처럼 ROLLBACK할 수 있다고 가정하면 안 됨

### 2.4.1. CREATE DATABASE
- 데이터베이스를 생성
```SQL
CREATE DATABASE study_db;
```
- MySQL에서 사용할 데이터베이스를 선택할 때는 USE 사용
```SQL
USE study_db;
```

### 2.4.2. CREATE TABLE
- 테이블을 생성하고 컬럼의 타입과 제약조건을 지정
```SQL
CREATE TABLE member (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INT,
    department VARCHAR(50),
    salary DECIMAL(10, 2)
);
```
| 제약조건 | 의미 |
| --- | --- |
| PRIMARY KEY | 각 행을 구분하는 기본키. 중복과 NULL 불가 |
| NOT NULL | NULL 불가 |
| UNIQUE | 중복 값 제한 |
| DEFAULT | 값을 생략했을 때 사용할 기본값 |
| FOREIGN KEY | 다른 테이블의 키를 참조하여 관계 유지 |
| CHECK | 저장할 값이 조건을 만족하는지 검사 |

### 2.4.3. ALTER TABLE
- 기존 테이블의 구조를 변경
```SQL
ALTER TABLE member
ADD COLUMN email VARCHAR(100);
```
```SQL
ALTER TABLE member
MODIFY COLUMN name VARCHAR(100) NOT NULL;
```
```SQL
ALTER TABLE member
DROP COLUMN email;
```

### 2.4.4. DROP TABLE
- 테이블 구조와 데이터를 함께 삭제
```SQL
DROP TABLE member;
```

### 2.4.5. TRUNCATE TABLE
- 테이블의 모든 행을 제거하고 구조는 유지
- WHERE로 일부 행만 지정할 수 없음
- MySQL에서는 암시적 COMMIT이 발생하며 ROLLBACK으로 되돌릴 수 없음
```SQL
TRUNCATE TABLE member;
```

### 2.4.6. CREATE INDEX / DROP INDEX
- 인덱스는 특정 조회의 탐색 속도를 높이기 위한 구조
- 추가 저장 공간이 필요하고 데이터 변경 시 유지 비용이 발생
```SQL
CREATE INDEX idx_member_name
ON member (name);
```
```SQL
DROP INDEX idx_member_name
ON member;
```

## 2.5. 데이터 제어어 (Data Control Language, DCL)
- 사용자의 데이터베이스 접근 권한을 관리
- 아래 예제는 이미 생성된 MySQL 사용자 'study_user'@'localhost'를 대상으로 함

### 2.5.1. GRANT
- 사용자에게 권한을 부여
```SQL
GRANT SELECT, INSERT
ON study_db.member
TO 'study_user'@'localhost';
```

### 2.5.2. REVOKE
- 사용자에게 부여한 권한을 회수
```SQL
REVOKE INSERT
ON study_db.member
FROM 'study_user'@'localhost';
```

# 3. 분류 요약
| 구분 | 목적 | 대표 명령어 |
| --- | --- | --- |
| DQL | 데이터 조회 | SELECT |
| DML | 데이터 추가·수정·삭제 | INSERT, UPDATE, DELETE |
| TCL | 트랜잭션 관리 | START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT |
| DDL | 구조 정의·변경·삭제 | CREATE, ALTER, DROP, TRUNCATE |
| DCL | 권한 관리 | GRANT, REVOKE |

- WHERE, JOIN, GROUP BY, HAVING, ORDER BY는 독립된 DQL 명령어가 아니라 조회문을 구성하는 절
- AS, CASE, 함수 등은 조회문 안에서 별칭 지정이나 값 계산에 사용
