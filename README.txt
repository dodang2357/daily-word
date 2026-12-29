오늘의 말씀 - 모바일 웹앱(PWA) 시작 파일

포함 기능
- 날짜에 따라 오늘의 성경 구절 참조와 자체 작성 묵상 문구 표시
- 말씀 배경화면 PNG 저장
- 공유 기능
- PWA manifest / service worker 포함(HTTPS 호스팅 후 홈 화면 추가 가능)

중요
- 이 버전은 실제 개역개정 성경 본문을 싣지 않습니다. 개역개정 본문을 공개 서비스에 표시하려면 저작권/이용허락을 먼저 확인해야 합니다.
- 현재는 네이티브 Android/iOS 홈 화면 위젯이 아닙니다. 브라우저에서 설치하는 PWA이며, 네이티브 위젯은 별도 앱 개발과 스토어 배포가 필요합니다.
- 현재 구절/묵상 데이터는 예시 13개가 순환합니다. 365일 편성 및 정식 본문 연동은 후속 작업입니다.

휴대폰에서 공개 링크 만들기(예: GitHub Pages)
1. GitHub 계정에 로그인하고 새 Public repository를 만듭니다. 예: daily-word
2. 저장소에서 Add file > Upload files를 선택해 이 ZIP을 먼저 휴대폰에서 압축 해제한 뒤, 안의 파일 6개와 README.txt를 업로드합니다. 폴더째 올리지 말고 index.html이 저장소 최상위에 오게 합니다.
3. Commit changes를 누릅니다.
4. Settings > Pages > Build and deployment에서 Deploy from a branch를 선택합니다.
5. Branch는 main, folder는 /(root)로 선택하고 Save를 누릅니다.
6. Pages에 표시되는 https://계정이름.github.io/daily-word/ 주소로 접속합니다.
7. Android Chrome: 메뉴(⋮) > 홈 화면에 추가 또는 앱 설치.
   iPhone Safari: 공유 버튼 > 홈 화면에 추가.
8. 이 홈 화면 아이콘은 PWA 실행 아이콘입니다. 네이티브 성경 위젯과는 다릅니다.

주의: GitHub 모바일 화면의 메뉴 이름/배치는 달라질 수 있습니다.
