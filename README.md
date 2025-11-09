# Node.js JWT Example

Node.js + Express + MongoDB + JWT를 사용한 인증 시스템 예제

Original tutorial by: https://velopert.com/2448

## 주요 기능

- JWT 기반 사용자 인증
- bcrypt를 사용한 비밀번호 해싱
- 회원가입 및 로그인
- JWT 토큰 검증 미들웨어
- 첫 사용자에게 관리자 권한 자동 부여

## 보안 개선 사항

이 프로젝트는 다음과 같은 보안 개선 사항이 적용되었습니다:

- **비밀번호 해싱**: bcrypt를 사용하여 비밀번호를 안전하게 저장
- **적절한 HTTP 상태 코드**: 인증/인가 오류에 대한 정확한 상태 코드 사용
- **설정 파일 분리**: 민감한 정보는 config.js에 분리 (gitignore에 추가됨)

## 설치 방법

1. 리포지토리 클론
```bash
git clone https://github.com/SangHakLee/nodejs-jwt-example-ryan.git
cd nodejs-jwt-example-ryan
```

2. 의존성 패키지 설치
```bash
npm install
```

3. MongoDB 실행
```bash
# MongoDB가 설치되어 있어야 합니다
mongod
```

4. config.js 파일 생성
```bash
cp config.example.js config.js
```

config.js 파일을 열어 설정을 수정합니다:
```javascript
module.exports = {
    secret: 'your-secret-key-here',  // JWT 시크릿 키 (반드시 변경하세요!)
    mongodbUri: 'mongodb://localhost/jwt-tutorial'  // MongoDB 연결 URI
};
```

5. 서버 실행
```bash
node app.js
```

## API 엔드포인트

### 회원가입
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "test",
  "password": "1234"
}
```

### 로그인
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "test",
  "password": "1234"
}
```

### 토큰 확인
```
GET /api/auth/check
x-access-token: <your-jwt-token>
```

또는

```
GET /api/auth/check?token=<your-jwt-token>
```

## 프로젝트 구조

```
.
├── app.js                  # 메인 애플리케이션 파일
├── config.js               # 설정 파일 (gitignore)
├── config.example.js       # 설정 파일 템플릿
├── models/
│   └── users.js           # 사용자 모델
├── middlewares/
│   └── auth.js            # JWT 인증 미들웨어
├── routes/
│   ├── api/
│   │   ├── index.js
│   │   └── auth/
│   │       ├── index.js
│   │       └── auth.controller.js
│   └── web/
│       └── index.js
└── views/                 # EJS 템플릿
```

## 기술 스택

- Node.js
- Express
- MongoDB / Mongoose
- JSON Web Token (JWT)
- bcrypt
- EJS (템플릿 엔진)

## 라이선스

MIT
