<p align="center">
  <img src="assets/banner.svg" alt="MycroCosmo — Java, Spring and full-stack projects" width="100%" />
</p>

<p align="center">
  <strong>안녕하세요, 권성환입니다.</strong><br />
  반복 작업을 줄이는 개발 도구와 Java·Spring 기반 백엔드를 만듭니다.
</p>

<p align="center">
  <a href="https://github.com/MycroCosmo?tab=repositories">Repositories</a> ·
  <a href="https://github.com/MycroCosmo/loco">LOCO</a> ·
  <a href="https://github.com/MycroCosmo/blackbox">Developer Tools</a>
</p>

## About

- **Backend** — Java · Spring Boot · Spring Framework
- **Developer Tools** — MyBatis 반복 CRUD 자동화 · AI 코딩 에이전트 장애 기록
- **Architecture** — 조회 성능, 서비스 경계, 외부 저장소와 DB의 정합성

## Tech Stack

| 분야 | 프로젝트에서 사용한 기술 |
| :--- | :--- |
| Backend | Java · Spring Boot · Spring Security · Spring Data JPA · MyBatis |
| Web & Tooling | TypeScript · JavaScript · Node.js · JSP · Mustache |
| Data | PostgreSQL · Oracle Database |
| Services | Google Cloud Storage · Spring Cloud Gateway · Consul · Kafka · Spring AI |
| Build & Collaboration | Gradle · Maven · Git · GitHub |

## Blog

[0and24.tistory.com](https://0and24.tistory.com)에 개발하며 겪은 문제와 배운 것을 정리합니다.

<!-- TISTORY-CARD:START -->
<a href="https://0and24.tistory.com/89"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/latest-dark.svg?v=ab048074"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/latest-light.svg?v=395ac8b6" alt="최신 글: LLM에게 여행 코스를 맡기지 않은 이유 [로컬로그 개발기 7]" width="400" align="left"></picture></a>
<a href="https://0and24.tistory.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-header-dark.svg?v=58ca7e2f"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-header-light.svg?v=4bb33641" alt="이전 글" width="400"></picture></a><br>
<a href="https://0and24.tistory.com/87"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-1-dark.svg?v=9479a812"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-1-light.svg?v=31019e37" alt="그룹웨어 로그, DB에 저장할까 파일로 남길까?" width="400"></picture></a><br>
<a href="https://0and24.tistory.com/86"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-2-dark.svg?v=06dee801"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-2-light.svg?v=2ee22ae2" alt="[이펙티브 자바] equals가 true인데 HashSet에 두 개가 들어갈까?" width="400"></picture></a><br>
<a href="https://0and24.tistory.com/84"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-3-dark.svg?v=e31220e4"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-3-light.svg?v=2451105a" alt="[우리언제 개발기 3] 정산의 완료를 나누고, 다시 쓸 이유를 고민했다" width="400"></picture></a><br>
<a href="https://0and24.tistory.com/83"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-4-dark.svg?v=84e69581"><img src="https://raw.githubusercontent.com/MycroCosmo/MycroCosmo/main/assets/tistory/older-4-light.svg?v=8143cc5a" alt="일정 변경 후 뒤늦게 온 ‘참석’ 응답, 버전 번호로 구분하기 [우리언제 개발기 2]" width="400"></picture></a><br>
<br clear="left">
<!-- TISTORY-CARD:END -->

## Selected Projects

### 01 · [LOCO](https://github.com/MycroCosmo/loco)

지도에 장소·사진·리뷰를 남기고 공유하는 서비스입니다. Flutter 앱을 고치지 않고 서버를 NestJS에서 Spring Boot로 이관했습니다. 두 서버의 응답과 DB 상태를 비교하는 테스트 1,158건으로 동작을 확인했고, 지도를 넓게 볼 때의 조회 p95를 111ms에서 21ms로 줄였습니다(로컬 비교 측정).

`Java` `Spring Boot` `JPA` `PostgreSQL` `Testcontainers` `k6`

### 02 · [MyBatis Easy Sync Starter](https://github.com/MycroCosmo/mybatis-easy-sync-starter-public)

직접 작성한 SQL을 유지하면서 반복 CRUD 작성을 줄이는 Java 라이브러리입니다. 런타임 SQL 병합과 컴파일 시점 Mapper/XML 검증을 별도 모듈로 제공합니다.

`Java` `MyBatis` `Spring Boot` `Annotation Processing` `Gradle`

### 03 · [Photo Portfolio Backend](https://github.com/MycroCosmo/io-terraforming-back)

사진작가의 프로젝트와 이미지를 관리하는 Spring Boot API입니다. 팀 개발 이후 N+1 조회 문제, 쓰기 API 인가, GCS와 DB 사이의 보상 처리를 개인 리팩터링으로 개선했습니다.

`Java` `Spring Boot` `Spring Security` `JPA` `PostgreSQL` `Google Cloud Storage`

### 04 · [Dev Blackbox](https://github.com/MycroCosmo/blackbox)

AI 코딩 에이전트를 위한 로컬 실행 기록 도구입니다. 개발 명령과 네트워크 실패를 기록하고, 민감 정보를 가린 장애 보고서를 만들어 디버깅 근거를 남깁니다.

`TypeScript` `Node.js` `CLI` `Incident Reports`
