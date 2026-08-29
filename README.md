# 한국공간비즈니스협회(KSBA) 홈페이지

공간산업의 표준과 신뢰, 새로운 거래 생태계를 만드는 협회의 공식 홈페이지입니다.
빌드 도구 없이 동작하는 정적 사이트(HTML·CSS·JS)라서 GitHub에 올리고 Cloudflare Pages에 연결하면 그대로 배포됩니다.

---

## 1. 폴더 구조

```
ksba-website/
├─ site/            ← 실제로 배포되는 폴더
│  ├─ index.html          메인
│  ├─ about.html          협회 소개 (비전·미션, 거버넌스, 로드맵)
│  ├─ industry.html       산업 정의 (7단계 가치사슬, 8개 분야, 시장 환경)
│  ├─ standards.html      산업표준 SBS-01~10
│  ├─ certification.html  품질인증 SPACE TRUST
│  ├─ education.html      교육·자격
│  ├─ network.html        거래·협업 생태계
│  ├─ membership.html     회원 안내
│  ├─ notice.html         공지·자료실
│  ├─ join.html           창립회원 신청·문의
│  ├─ 404.html            없는 주소로 들어왔을 때
│  ├─ sitemap.xml / robots.txt / _headers
│  └─ assets/  (css, js, img)
└─ _source/         ← 페이지를 만든 원본 스크립트 (배포에는 필요 없음)
```

`_source/`는 나중에 문서를 대량으로 고칠 때 쓰는 원본입니다. 배포와는 무관하니 그대로 두면 됩니다.

---

## 2. GitHub에 올리기 (브라우저만 사용)

1. github.com 로그인 → 오른쪽 위 **+** → **New repository**
2. Repository name에 `ksba-website` 입력, **Public** 선택, 나머지는 기본값 → **Create repository**
3. 만들어진 저장소 화면에서 **uploading an existing file** 링크 클릭
4. 압축을 푼 `ksba-website` 폴더 안의 **`site` 폴더와 `_source` 폴더, `README.md`를 통째로 드래그**해서 올립니다
5. 아래 **Commit changes** 버튼 클릭

> 파일이 많아 한 번에 올라가지 않으면 `site` 폴더를 먼저 올리고, 그다음 나머지를 올려도 됩니다.

---

## 3. Cloudflare Pages로 배포하기

1. dash.cloudflare.com 로그인 → 왼쪽 메뉴 **Workers & Pages** → **Create** → **Pages** 탭 → **Connect to Git**
2. GitHub 계정을 연결하고 방금 만든 `ksba-website` 저장소를 선택 → **Begin setup**
3. 빌드 설정을 아래처럼 입력합니다.

   | 항목 | 값 |
   | --- | --- |
   | Project name | `ksba` (주소가 됩니다) |
   | Production branch | `main` |
   | Framework preset | **None** |
   | Build command | **비워 둡니다** |
   | Build output directory | **`site`** |

4. **Save and Deploy** → 1분 안에 `https://ksba.pages.dev` 같은 주소가 만들어집니다.

이후에는 GitHub에서 파일을 고치면 Cloudflare가 자동으로 다시 배포합니다.

### 도메인 연결

Pages 프로젝트 → **Custom domains** → **Set up a domain** 에서 보유한 도메인을 입력합니다.
도메인을 Cloudflare에서 관리 중이면 자동으로 연결되고, 다른 곳에서 샀다면 안내되는 CNAME 값을 그 업체의 DNS 설정에 넣으면 됩니다.

도메인이 정해지면 `site` 폴더 안 HTML 파일의 `ksba.or.kr` 부분을 실제 주소로 바꿔 주세요. (검색 노출용 canonical·og 주소입니다. 안 바꿔도 사이트는 정상 동작합니다.)

---

## 4. 자주 고칠 내용이 있는 곳

| 고치고 싶은 것 | 파일 | 찾을 단어 |
| --- | --- | --- |
| 연락처(이메일·전화) | 모든 HTML + `assets/js/main.js` | `spaceblank0100@gmail.com`, `010-2384-9580` |
| 상단 안내 문구("설립 준비 단계입니다") | 모든 HTML | `notice-bar` |
| 회비·수수료 금액 | `membership.html`, `index.html`, `certification.html` | `390,000` 등 |
| 공지사항 추가 | `notice.html`, `index.html` | `class="post"` |
| 설립 단계 표시 | `index.html` | `class="stage"` |
| 색상·글꼴 | `assets/css/style.css` | 파일 맨 위 `:root` |

GitHub에서 파일을 열고 연필 아이콘(Edit)을 누르면 브라우저에서 바로 고칠 수 있습니다. 저장(Commit)하면 몇 초 뒤 사이트에 반영됩니다.

---

## 5. 신청서가 동작하는 방식

`join.html`의 신청서는 서버 없이 동작합니다. 신청 버튼을 누르면 작성한 내용이 메일 본문으로 채워진 채 방문자의 메일 앱이 열리고, 메일 앱을 쓰지 않는 방문자를 위해 **내용 복사** 버튼을 함께 두었습니다.

나중에 신청 내역을 자동으로 모으고 싶다면 두 가지 방법이 있습니다.

- **구글 폼**: 폼을 만들고 `join.html`의 신청 버튼을 폼 주소로 연결
- **Formspree 같은 폼 서비스**: 가입 후 받은 주소를 `assets/js/main.js`에 연결

둘 다 원하시면 그때 반영해 드리겠습니다.

---

## 6. 사이트에 쓰인 표기 원칙

- 협회는 아직 설립 전이므로 모든 페이지 상단에 설립 준비 단계임을 표시했습니다.
- 회비, 인증 수수료, 일정은 모두 `(안)`으로 표기했습니다. 창립총회에서 확정된 뒤 숫자만 바꾸면 됩니다.
- 공실률 등 인용 수치는 출처(한국부동산원 2026년 2분기 조사)를 본문에 함께 적었습니다.
- 인증은 법정 검사·허가를 대신하지 않는다는 문장을 인증 페이지에 명시했습니다.

브랜드 컬러 `#2F4E6E`, 국문 Pretendard·영문 Inter, 로고 이미지는 브랜드 가이드를 따랐습니다.
