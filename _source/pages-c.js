const G = require("./gen");
const { sec, p, h3, h4, tbl, grid, callout, steps, check, figure, kv, subnav, cta } = G;

/* ============================ 회원 안내 ============================ */
const membership = {
  file: "membership.html",
  title: "회원 안내",
  desc: "한국공간비즈니스협회의 회원 등급과 연회비(안), 가입 심사 절차, 창립회원 구성 원칙을 안내합니다.",
  body: `
<div class="pagehead">
  <div class="wrap">
    <div class="in">
      <p class="eyebrow short">Membership</p>
      <h1>회원 수보다<br>회원의 구성이 중요합니다.</h1>
      <p>실제 공간을 운영하거나 산업에 기여하는 회원의 비율을 높이는 것이 초기 협회의 성패를 가릅니다. 가입 단계에서 운영공간과 실적을 확인해 유령회원과 교육 판매 목적의 가입을 걸러냅니다.</p>
    </div>
    ${subnav([["membership.html", "회원 안내"], ["join.html", "창립회원 신청"], ["about.html", "협회 소개"]], "membership.html")}
  </div>
</div>` +
    sec({
      eyebrow: "Grades",
      title: "회원 등급과 연회비(안)",
      body: tbl(["등급", "대상", "가입기준", "연회비(안)", "핵심 혜택"], [
        ["정회원 A", "공간운영사업자", "실제 유료 공간 1개 이상 운영", "390,000원", "총회 의결권, 표준자료, 공동구매·보험, 기본 상담"],
        ["정회원 B", "공실개발·기획·운영사", "최근 2년 프로젝트 1건 이상", "600,000원", "프로젝트 등록, 전문위원회, 실적 프로필"],
        ["기업회원", "플랫폼·시설·인테리어·솔루션 기업", "법인·사업체 및 관련 실적", "1,200,000원", "기업 홍보, 세미나, 제휴·사업 매칭"],
        ["파트너회원", "보험·금융·대기업·기관", "협회 제휴계약 또는 심사", "3,000,000원 이상", "공동상품·연구·행사·회원혜택 설계"],
        ["전문가회원", "변호사·세무사·건축·소방·운영 전문가", "자격·경력 확인", "180,000원", "전문가 풀, 강의·자문·평가위원 후보"],
        ["예비·학생회원", "창업 준비자·관련 전공자", "교육·윤리서약", "60,000원", "기초교육·행사 할인, 의결권 없음"],
      ], { num: [3], note: "연회비는 창립총회에서 확정할 안입니다. 창립회원에게는 첫해 회비와 시범인증 조건을 별도로 안내합니다." }),
    }) +
    sec({
      tint: true,
      eyebrow: "Founding rules",
      title: "창립회원 구성 원칙",
      lead: "협회가 특정 계열의 영업 도구로 보이지 않으려면 창립 구성부터 균형을 잡아야 합니다. 다음 원칙을 정관과 회원규정에 반영합니다.",
      body: check([
        "창립 정회원은 최소 30개 사업체, 목표 50개 사업체로 구성합니다.",
        "특정 프랜차이즈·플랫폼·교육업체 계열 회원이 의결권의 20%를 넘지 않도록 합니다. 설립 추진자 관련 사업체도 같은 상한을 적용합니다.",
        "파티룸에 편중되지 않도록 촬영·연습·업무·팝업·무인·공실개발 분야를 고르게 포함합니다.",
        "창립 이사에 외부 전문가와 독립 인사를 포함하고, 인증심의위원은 협회 영업 기능과 분리합니다.",
        "회원 탈퇴·징계·제명, 회비 미납, 허위 실적, 고객 피해 반복에 대한 기준을 정관과 회원규정에 명시합니다.",
      ]),
    }) +
    sec({
      eyebrow: "Process",
      title: "가입 심사 절차",
      body:
        tbl(["단계", "내용", "확인 자료"], [
          ["① 신청", "온라인 신청서, 등급 선택, 윤리서약·이해상충 신고", "사업자등록증, 대표자 신분 확인"],
          ["② 확인", "운영공간·프로젝트 실재 여부 확인, 플랫폼 등록 정보 대조", "공간 주소, 플랫폼 페이지, 임대차 또는 운영권 자료"],
          ["③ 심사", "회원위원회 서면 심사, 필요 시 인터뷰(창립 초기 전건)", "최근 운영자료, 분쟁·행정처분 이력 자진 신고"],
          ["④ 승인·공개", "승인 후 회원 디렉토리 등록, 회원 마크 사용 안내", "회원증, 표기 규정 안내문"],
        ]) +
        h3("회원이 실제로 받는 것") +
        grid([
          { idx: "자료", t: "표준 문서 묶음", d: "이용약관, 건물주-운영사 표준계약, 안전 점검표, 운영 SOP를 회원 전용으로 배포합니다." },
          { idx: "비용", t: "공동구매·단체보험", d: "소모품과 시설, 화재·배상책임 보험 조건을 협회가 협상해 회원가로 제공합니다." },
          { idx: "기회", t: "공실·위탁 프로젝트", d: "건물주가 등록한 공실과 공공·기업 위탁 건에 제안할 기회를 우선 안내합니다." },
          { idx: "증명", t: "인증과 실적 프로필", d: "검증된 실적과 인증 이력을 공통 양식으로 정리해 거래 상대에게 보여줄 수 있습니다." },
          { idx: "학습", t: "교육과 세미나", d: "운영 실무, 공실개발, 다점포 경영 과정과 회원 세미나를 회원가로 제공합니다." },
          { idx: "대표", t: "정책 창구", d: "제도 변화가 논의될 때 현장 의견을 모아 협회 이름으로 전달합니다." },
        ], 3),
    }) +
    sec({
      tint: true,
      eyebrow: "FAQ",
      title: "자주 묻는 질문",
      body:
        h4("아직 법인이 아닌데 회비를 내도 되나요?") +
        p("창립 준비 단계에서는 회비를 미리 받지 않습니다. 창립총회에서 회비와 사업계획이 확정된 뒤 정식으로 청구합니다. 그 전까지는 수요조사와 표준 작업반 참여만 받습니다.") +
        h4("공간이 한 곳뿐인 소규모 운영자도 가입할 수 있나요?") +
        p("가입할 수 있습니다. 정회원 A의 기준은 실제 유료로 운영 중인 공간 1개 이상입니다. 협회가 만드는 기준은 대형 운영사보다 소규모 운영자에게 더 필요합니다.") +
        h4("플랫폼 회사나 인테리어 회사도 회원이 될 수 있나요?") +
        p("기업회원으로 가입할 수 있습니다. 다만 특정 계열의 의결권 상한을 두고, 파트너 선정과 인증 심의에서는 이해관계를 신고하고 회피하도록 합니다.") +
        h4("인증을 받으려면 회원이어야 하나요?") +
        p("인증은 비회원도 신청할 수 있게 설계합니다. 회원에게는 수수료 차등과 사전 컨설팅을 제공하되, 평가기준과 합격선은 동일하게 적용합니다."),
    }) +
    cta("먼저 신청하고 조건을 함께 정하세요", "창립회원 신청자는 회비와 인증 수수료, 사업 우선순위를 정하는 수요조사에 참여합니다."),
};

/* ============================ 알림 ============================ */
const POSTS = [
  { d: "2026.08.28", tag: "자료", t: "종합 사업기획서 최종본을 정리했습니다", b: "설립 취지와 회원체계, 표준·인증·교육·거래 사업, 법인 구조와 3개년 로드맵, 재무 시뮬레이션 구조를 담았습니다. 창립회원 신청자에게 요약본을 보내드리며, 전문은 준비위원회 검토를 거쳐 공개 범위를 정합니다." },
  { d: "2026.08.20", tag: "공지", t: "창립회원 수요조사를 시작합니다", b: "연회비 수준, 인증 수수료, 우선순위 사업, 표준 제정 순서에 대한 의견을 받습니다. 조사 결과는 가공하지 않고 창립총회 안건 자료에 반영합니다." },
  { d: "2026.09.02", tag: "일정", t: "표준 작업반 1차 회의 (예정)", b: "이용약관·환불기준(SBS-02), 시설·안전 운영기준(SBS-03), 건물주-운영사 표준계약(SBS-06) 초안을 먼저 다룹니다. 운영자, 건축·소방, 법률, 소비자 관점을 함께 구성합니다." },
  { d: "2026.09", tag: "일정", t: "명칭·목적 검증 진행", b: "유사단체와 상표, 법인등기, 도메인을 확인하고 주무관청 1차 상담을 진행합니다. 확인 결과에 따라 명칭 표기와 목적사업 문구를 조정할 수 있습니다." },
  { d: "2026.10", tag: "모집", t: "시범인증 참여 공간 모집 (예정)", b: "표준 초안을 60~90일 적용하고 비용과 효과를 측정합니다. 여덟 개 분야에서 고르게 선정하며, 참여 공간은 정식 인증에서 우대합니다." },
];

const notice = {
  file: "notice.html",
  title: "공지·자료실",
  desc: "한국공간비즈니스협회 설립 준비 과정의 공지, 일정, 자료를 안내합니다.",
  body: `
<div class="pagehead">
  <div class="wrap">
    <div class="in">
      <p class="eyebrow short">Notice · Archive</p>
      <h1>설립 준비 과정을<br>기록으로 남깁니다.</h1>
      <p>회의 결과와 일정, 자료를 순서대로 공개합니다. 창립총회 이후에는 회계와 인증 통계, 정관과 규정도 같은 자리에서 공개할 예정입니다.</p>
    </div>
    ${subnav([["notice.html", "공지·자료실"], ["join.html", "창립회원 신청"], ["about.html", "협회 소개"]], "notice.html")}
  </div>
</div>` +
    sec({
      eyebrow: "Updates",
      title: "공지와 일정",
      body: `<div class="posts rv">${POSTS.map((x) => `
      <article class="post"><div class="meta">${x.d}<span class="tag">${x.tag}</span></div><div><h3>${x.t}</h3><p>${x.b}</p></div></article>`).join("")}
    </div>`,
    }) +
    sec({
      tint: true,
      eyebrow: "Disclosure",
      title: "공개할 항목",
      lead: "협회가 신뢰를 잃는 가장 흔한 경로는 회계와 인증 정보의 불투명함입니다. 공개 범위를 설립 단계에서 미리 정합니다.",
      body:
        tbl(["구분", "공개 내용", "공개 시점"], [
          ["정관·규정", "정관, 회원규정, 인증업무규정, 자격관리규정, 윤리규정", "창립총회 직후"],
          ["회계", "연간 수입·지출, 사업별 수지, 감사 결과", "매 회계연도 종료 후"],
          ["인증", "인증 공간·운영사 목록, 유효기간, 인증 범위, 정지·취소 이력", "상시"],
          ["표준", "표준 원문, 버전, 시행일, 개정 이력, 의견수렴 결과", "제정·개정 시"],
          ["이해상충", "임원·위원의 관련 사업 신고 내역, 협회와 관련 법인의 거래", "연 1회"],
          ["산업데이터", "회원 실사 기반 공간 수, 가동률, 공실 전환 실적과 산출 근거", "연 1~2회"],
        ]) +
        callout("자료 요청", "창립회원 신청자에게는 종합 사업기획서 요약본과 표준 초안 목차를 메일로 보내드립니다. 언론·기관의 자료 요청도 같은 창구로 받습니다."),
    }) +
    cta("소식을 먼저 받아보세요", "표준 작업반, 시범인증, 창립 세미나 일정은 신청자에게 우선 안내합니다."),
};

/* ============================ 신청·문의 ============================ */
const join = {
  file: "join.html",
  title: "창립회원 신청",
  desc: "한국공간비즈니스협회 창립회원 신청과 문의. 표준 작업반, 시범인증, 공실 검토 요청을 함께 받습니다.",
  body: `
<div class="pagehead">
  <div class="wrap">
    <div class="in">
      <p class="eyebrow short">Join · Contact</p>
      <h1>신청은 회비 납부가<br>아닙니다.</h1>
      <p>지금 받는 것은 참여 의사와 의견입니다. 회비는 창립총회에서 사업계획과 함께 확정된 뒤에 안내하며, 그 전에는 청구하지 않습니다.</p>
    </div>
    ${subnav([["join.html", "창립회원 신청"], ["membership.html", "회원 안내"], ["notice.html", "공지·자료실"]], "join.html")}
  </div>
</div>` +
    sec({
      eyebrow: "Apply",
      title: "신청서",
      lead: "아래 내용을 작성하고 신청 버튼을 누르면 메일 앱이 열립니다. 메일 앱을 쓰지 않는다면 '내용 복사'를 눌러 spaceblank0100@gmail.com 으로 보내주세요.",
      body: `
    <div class="form rv">
      <div class="field">
        <label for="f-name">담당자 이름 <span class="hint">필수</span></label>
        <input id="f-name" name="name" type="text" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="f-company">회사·브랜드명 <span class="hint">개인 사업자는 상호</span></label>
        <input id="f-company" name="company" type="text" autocomplete="organization">
      </div>
      <div class="field">
        <label for="f-contact">연락처 <span class="hint">휴대전화 또는 이메일</span></label>
        <input id="f-contact" name="contact" type="text" autocomplete="email" required>
      </div>
      <div class="field">
        <label for="f-grade">희망 등급</label>
        <select id="f-grade" name="grade">
          <option>정회원 A — 공간운영사업자</option>
          <option>정회원 B — 공실개발·기획·운영사</option>
          <option>기업회원 — 플랫폼·시설·인테리어·솔루션</option>
          <option>파트너회원 — 보험·금융·기관</option>
          <option>전문가회원 — 법률·세무·건축·소방 등</option>
          <option>예비·학생회원</option>
          <option>아직 결정하지 않음</option>
        </select>
      </div>
      <div class="field">
        <label for="f-field">운영 분야</label>
        <select id="f-field" name="field">
          <option>모임·여가 (파티룸, 모임공간)</option>
          <option>촬영·창작 (스튜디오, 공방)</option>
          <option>연습·교육 (연습실, 클래스룸)</option>
          <option>업무·비즈니스 (회의실, 공유오피스)</option>
          <option>푸드·뷰티·웰니스</option>
          <option>리테일·프로모션 (팝업, 쇼룸)</option>
          <option>로컬·문화·공공</option>
          <option>무인·스마트공간</option>
          <option>공실개발·운영대행</option>
          <option>기타</option>
        </select>
      </div>
      <div class="field">
        <label for="f-count">운영 중인 공간 수 <span class="hint">숫자만</span></label>
        <input id="f-count" name="count" type="text" inputmode="numeric">
      </div>
      <div class="field">
        <label>관심 있는 활동 <span class="hint">복수 선택</span></label>
        <div class="checkrow"><input type="checkbox" id="c1" value="표준 작업반 참여"><label for="c1">표준 작업반 참여 (약관·안전·표준계약)</label></div>
        <div class="checkrow"><input type="checkbox" id="c2" value="시범인증 참여"><label for="c2">시범인증 참여 (60~90일 적용)</label></div>
        <div class="checkrow"><input type="checkbox" id="c3" value="교육·평가원 과정"><label for="c3">교육·품질평가원 과정</label></div>
        <div class="checkrow"><input type="checkbox" id="c4" value="공실·프로젝트 매칭"><label for="c4">공실·프로젝트 매칭</label></div>
        <div class="checkrow"><input type="checkbox" id="c5" value="공동구매·단체보험"><label for="c5">공동구매·단체보험</label></div>
        <div class="checkrow"><input type="checkbox" id="c6" value="사업기획서 요약본 요청"><label for="c6">종합 사업기획서 요약본 요청</label></div>
      </div>
      <div class="field">
        <label for="f-msg">하고 싶은 이야기 <span class="hint">협회에 바라는 점, 현장에서 겪는 문제</span></label>
        <textarea id="f-msg" name="message" placeholder="예: 환불 분쟁 기준이 업체마다 달라 곤란합니다. 표준약관이 나오면 바로 쓰겠습니다."></textarea>
      </div>
      <div class="checkrow"><input type="checkbox" id="agree"><label for="agree">신청 내용을 창립 준비 목적으로 확인·연락하는 데 동의합니다. 목적이 끝나면 파기합니다.</label></div>
      <div class="hero-cta">
        <button class="btn" type="button" id="submit-btn">신청 메일 보내기 <span class="ar">→</span></button>
        <button class="btn ghost" type="button" id="copy-btn">내용 복사</button>
      </div>
      <p class="formnote" id="form-status" role="status"></p>
    </div>`,
    }) +
    sec({
      tint: true,
      eyebrow: "Contact",
      title: "직접 연락",
      body:
        kv([
          ["담당", "한국공간비즈니스협회 설립준비위원회"],
          ["이메일", "[spaceblank0100@gmail.com](mailto:spaceblank0100@gmail.com)"],
          ["전화", "[010-2384-9580](tel:01023849580)"],
          ["회신 기준", "영업일 기준 3일 이내 회신합니다."],
        ]) +
        h3("이런 문의도 환영합니다") +
        check([
          "보유한 공실의 활용 방향과 운영사 매칭 가능성 검토 (건물주·자산관리자)",
          "지자체·공공기관의 유휴공간 활용 협업 제안",
          "플랫폼·솔루션·보험사의 회원 대상 제휴 제안",
          "언론·연구기관의 산업 자료 요청과 취재",
          "협회 설립 방향에 대한 비판과 이견",
        ]),
    }) +
    sec({
      eyebrow: "Privacy",
      title: "개인정보 처리 안내",
      body:
        kv([
          ["수집 항목", "이름, 회사·브랜드명, 연락처, 운영 분야와 공간 수, 작성한 문의 내용"],
          ["수집 목적", "창립회원 수요조사, 설립 준비 안내, 표준·시범인증 참여 연락"],
          ["보유 기간", "창립총회 종료 후 6개월 이내 파기. 회원으로 가입한 경우 회원규정에 따라 관리"],
          ["제3자 제공", "제공하지 않습니다. 법령에 따른 요구가 있는 경우에만 예외로 합니다."],
          ["문의", "[spaceblank0100@gmail.com](mailto:spaceblank0100@gmail.com)"],
        ]) +
        p("이 사이트는 별도의 서버에 정보를 저장하지 않습니다. 신청 내용은 사용하시는 메일 앱을 통해 준비위원회 메일로 전달됩니다."),
    }),
};

/* ============================ 404 ============================ */
const notfound = {
  file: "404.html",
  title: "페이지를 찾을 수 없습니다",
  desc: "요청하신 페이지를 찾을 수 없습니다.",
  body: `
<div class="pagehead">
  <div class="wrap">
    <div class="in">
      <p class="eyebrow short">404</p>
      <h1>요청한 페이지가 없습니다.</h1>
      <p>주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 원하시는 항목을 찾아보세요.</p>
    </div>
  </div>
</div>` +
    sec({
      title: "바로 가기",
      body: grid([
        { t: "협회 소개", d: "설립 배경, 비전과 미션, 거버넌스, 로드맵", list: ["[협회 소개 보기](about.html)"] },
        { t: "산업표준·품질인증", d: "SBS 표준 열 가지와 SPACE TRUST 인증", list: ["[산업표준](standards.html)", "[품질인증](certification.html)"] },
        { t: "회원 안내", d: "등급과 연회비(안), 가입 절차", list: ["[회원 안내](membership.html)", "[창립회원 신청](join.html)"] },
      ], 3),
    }),
};

module.exports = { pages: [membership, notice, join, notfound] };
