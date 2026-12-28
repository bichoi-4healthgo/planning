/* 화면계획서 메뉴 · 버전 이력 (planning/index.html 메뉴와 버전 목록의 데이터)
   새 버전 등록 방법
   1) planning/menu/{slug}/ 안의 마지막 버전 파일을 복사해 새 파일(예: v0.2.html)로 만들고 화면을 고침
      (새 파일 맨 위 <div class="pl" data-version="V0.2"> 값도 같이 바꿈)
   2) 아래 해당 메뉴의 versions 배열 끝에 한 줄 추가 → 목록 · 현재 버전 자동 반영
   메뉴 순서는 서비스 왼쪽 메뉴(헤더)와 같게 유지 */
window.PLANNING_MENUS = [
  {
    // 공통 정책 : 여러 메뉴에 같이 적용되는 규칙 (common: true → 와이어프레임 왼쪽 메뉴에는 안 나옴)
    group: '공통', name: '공통 정책', slug: 'common', common: true, screens: ['HMS-CM-01', 'HMS-CM-08', 'HMS-CM-02', 'HMS-CM-03', 'HMS-CM-04', 'HMS-CM-05', 'HMS-CM-06', 'HMS-CM-07'],
    versions: [
      { version: 'V0.1', date: '2026-10-29', desc: '최초 작성 (엑셀 다운로드, 알림/팝업, 빈 상태/오류, 개인정보 표시, 검색)', author: '박나연', reviewer: '', file: 'menu/common/v0.1.html' },
      { version: 'V0.2', date: '2026-12-10', desc: '리포트 정책 추가 (HMS-CM-06 리포트 제공 기준, 이전 연도 미리보기 얼럿, HMS-CM-07 리포트 미리보기 팝업)', author: '박나연', reviewer: '', file: 'menu/common/v0.2.html' },
      { version: 'V0.3', date: '2026-12-16', desc: '엑셀 파일 암호 추가 (HMS-CM-08 다운로드 후 암호 표시, 복사)', author: '박나연', reviewer: '', file: 'menu/common/v0.3.html' },
    ],
  },
  {
    group: '메인', name: '대시보드', slug: 'dashboard', screens: ['HMS-MA-01', 'HMS-MA-02', 'HMS-MA-03', 'HMS-MA-04', 'HMS-MA-05', 'HMS-MA-06', 'HMS-MA-07'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-MA-01)', author: '박나연', reviewer: '', file: 'menu/dashboard/v0.1.html' },
      { version: 'V0.2', date: '2026-12-04', desc: '대시보드 리포트 추가 (HMS-MA-02 ~ HMS-MA-07, 표지 포함)', author: '박나연', reviewer: '', file: 'menu/dashboard/v0.2.html' },
    ],
  },
  {
    group: '기업관리', name: '대상 관리', slug: 'target-manage', screens: ['HMS-CO-07'],
    versions: [
      { version: 'V0.1', date: '2026-10-29', desc: '최초 작성 (HMS-CO-07)', author: '박나연', reviewer: '', file: 'menu/target-manage/v0.1.html' },
    ],
  },
  {
    group: '기업관리', name: '검진 현황 조회', slug: 'checkup-targets', screens: ['HMS-CO-01'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-CO-01)', author: '박나연', reviewer: '', file: 'menu/checkup-targets/v0.1.html' },
    ],
  },
  {
    group: '기업관리', name: '검진 병원 관리', slug: 'hospital', screens: ['HMS-CO-02'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-CO-02)', author: '박나연', reviewer: '', file: 'menu/hospital/v0.1.html' },
    ],
  },
  {
    group: '기업관리', name: '사후 관리 자료', slug: 'aftercare-files', screens: ['HMS-CO-03'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-CO-03)', author: '박나연', reviewer: '', file: 'menu/aftercare-files/v0.1.html' },
    ],
  },
  {
    group: '기업관리', name: '직전년도 사후관리', slug: 'aftercare-prev', screens: ['HMS-CO-04', 'HMS-CO-05', 'HMS-CO-08', 'HMS-CO-09', 'HMS-CO-10', 'HMS-CO-11'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-CO-04, HMS-CO-05)', author: '박나연', reviewer: '', file: 'menu/aftercare-prev/v0.1.html' },
      { version: 'V0.2', date: '2026-12-10', desc: '사후관리 리포트 추가 (HMS-CO-08 ~ HMS-CO-11)', author: '박나연', reviewer: '', file: 'menu/aftercare-prev/v0.2.html' },
    ],
  },
  {
    group: '기업관리', name: '수검 현황', slug: 'exam-status', screens: ['HMS-CO-06'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-CO-06)', author: '박나연', reviewer: '', file: 'menu/exam-status/v0.1.html' },
    ],
  },
  {
    group: '통합관리', name: '검진관리', slug: 'checkup-manage', screens: ['HMS-IN-01'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-IN-01)', author: '박나연', reviewer: '', file: 'menu/checkup-manage/v0.1.html' },
    ],
  },
  {
    group: '보건관리', name: '보건상담 대상자', slug: 'consultation', screens: ['HMS-HE-01', 'HMS-HE-02', 'HMS-HE-03'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-HE-01)', author: '박나연', reviewer: '', file: 'menu/consultation/v0.1.html' },
      { version: 'V0.2', date: '2026-12-04', desc: '엑셀 다운로드 양식 추가 (HMS-HE-02 운영현황 보고서)', author: '박나연', reviewer: '', file: 'menu/consultation/v0.2.html' },
      { version: 'V0.3', date: '2026-12-10', desc: '보건상담 리포트 추가 (HMS-HE-03 상담 실시 중 / 마감 후 양식)', author: '박나연', reviewer: '', file: 'menu/consultation/v0.3.html' },
    ],
  },
  {
    group: '보건관리', name: '직무스트레스 관리', slug: 'job-stress', screens: ['HMS-RP-01', 'HMS-RP-02'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-RP-01, HMS-RP-02)', author: '박나연', reviewer: '', file: 'menu/job-stress/v0.1.html' },
      { version: 'V0.2', date: '2026-12-10', desc: 'AI 인사이트 프롬프트 보기 버튼, 팝업 추가 (HMS-RP-02)', author: '박나연', reviewer: '', file: 'menu/job-stress/v0.2.html' },
    ],
  },
  {
    group: '쏙케어', name: '공지사항', slug: 'notice', screens: [],
    versions: [],
  },
  {
    group: '포헬스', name: '기업보고서', slug: 'company-report', screens: ['HMS-FH-01', 'HMS-FH-02', 'HMS-FH-03'],
    versions: [
      { version: 'V0.1', date: '2026-10-26', desc: '최초 작성 (HMS-FH-01, HMS-FH-02, HMS-FH-03)', author: '박나연', reviewer: '', file: 'menu/company-report/v0.1.html' },
    ],
  },
  {
    group: '포헬스', name: '계약서 조회', slug: 'contract', screens: ['HMS-FH-04', 'HMS-FH-05', 'HMS-FH-06'],
    versions: [
      { version: 'V0.1', date: '2026-12-16', desc: '최초 작성 (HMS-FH-04, HMS-FH-05, HMS-FH-06)', author: '박나연', reviewer: '', file: 'menu/contract/v0.1.html' },
      { version: 'V0.2', date: '2026-12-28', desc: '유형 체크박스, 유형별 기업 수 추가, 문서 종류 3개로 통합 (HMS-FH-04)', author: '박나연', reviewer: '', file: 'menu/contract/v0.2.html' },
    ],
  },
];
