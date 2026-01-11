# 목적

- iOS/Android 앱 **빌드 및 배포 절차** 안내
- TestFlight / Play Store 배포 프로세스 기록

### 내용 구성

````markdown
# 빌드 / 배포 가이드

## iOS 빌드

```bash
cd ios
pod install
cd ..
npx react-native run-ios
```
````

````markdown
## 1️⃣ iOS 빌드

### 개발 환경

- macOS, Xcode 최신 버전 설치
- CocoaPods 설치

```bash
sudo gem install cocoapods
```
````

### 프로젝트 빌드

```bash
cd ios
pod install
cd ..
npx react-native run-ios
```

### TestFlight 배포

### 배포 체크리스트

- [ ]

---

## 2️⃣ Android 빌드

### 개발 환경

### 프로젝트 빌드

```bash
npx react-native run-android
```

### Google Play 배포

### 배포 체크리스트

- [ ]

---

## 3️⃣ 배포 주의사항

- 버전 번호 & 빌드 번호 변경 확인
