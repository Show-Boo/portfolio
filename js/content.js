/* =====================================================================
   사이트 내용은 전부 이 파일에서만 고치면 됩니다.
   - 유튜브는 주소를 통째로 붙여 넣으면 됩니다.
   - 이미지·PDF는 assets 폴더에 넣고 "assets/파일이름.jpg" 처럼 적습니다.
   - 비워 두면("") 사이트가 알아서 대체 그림이나 "준비 중"을 보여 줍니다.
   - 따옴표와 쉼표를 지우지 않도록 주의하세요.
   ===================================================================== */

(function () {
  // 예전 아임웹에서 내려받아 저장해 둔 그림들
  const IMG = "assets/imweb/";
  const img = (path, cap) => ({ src: IMG + path, cap: cap || "" });
  const set = (day, names) => names.split(" ").map(n => img(day + "/" + n));
  const drive = id => "https://drive.google.com/file/d/" + id + "/view?usp=sharing";
  const yt = id => "https://youtu.be/" + id;
  // 유튜브 영상의 1280x720 대표 장면
  const hd = id => "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg";

  window.SITE = {
    profile: {
      name: "김부성",
      nameEn: "KIM BOOSUNG",
      role: "레벨 디자이너",
      roleEn: "LEVEL DESIGNER",
      headline: "플레이어의 발걸음이 닿는 곳에서\n이야기가 살아 숨 쉽니다.",
      photo: "assets/photos/profile.jpg",
      email: "boosung6666@naver.com",
      phone: "",
      links: [
        { label: "YouTube", url: "https://www.youtube.com/@%EA%B9%80%EB%B6%80%EC%84%B1-s1y/videos" },
        { label: "Blog", url: "https://blog.naver.com/boosung6666" },
        { label: "GitHub", url: "https://github.com/Show-Boo" }
      ],
      quote: "공간을 마주하는 모든 순간이\n이야기의 한복판에서 직접\n살아 숨 쉬는 경험이 되도록.",
      intro: [
        "[언챠티드], [라스트 오브 어스], [위쳐 3], [원신], [명조]… 이야기의 한가운데서 온전히 살아 숨 쉬는 경험은 잊지 못할 울림이자 개발의 원동력이 되었습니다.",
        "화면 속 세계가 진짜 현실로 와닿는 순간은 플레이어의 발걸음이 닿는 공간에서 피어납니다. 플레이어가 걷는 길, 마주하는 도전, 그리고 머무는 공간의 결을 엮어 이야기와 캐릭터의 호흡이 하나로 맞물리는 플레이의 리듬을 만듭니다.",
        "그것이 제가 지향하는 레벨 디자인입니다."
      ],
      strengths: [
        { title: "완급조절", text: "잠입의 긴장, 정적인 탐색, 전면 교전의 속도감이 이어지도록 플레이 흐름을 조율합니다." },
        { title: "비언어적 동선 유도", text: "랜드마크와 빛, 지형지물로 미니맵 없이도 다음 목표를 알아보게 만듭니다." },
        { title: "직접 구현과 협업", text: "블록아웃과 컷씬을 엔진에 직접 올리고, 도면과 문서로 팀의 방향을 맞춥니다." }
      ],
      tools: ["Unreal Engine", "Unity", "Premiere Pro", "After Effects", "C++", "Python"],
      history: [
        { period: "2024", title: "게임 아이디어 공모전 최우수상", text: "슈퍼빌런랩스 X 서울경제진흥원" },
        { period: "2022 — 2024", title: "해피머니 ‘해피크리에이터’", text: "게임 부문 전담 크리에이터" },
        { period: "2022", title: "게임메카 객원 리뷰 기고", text: "게임 전문 웹진 칼럼" },
        { period: "2021 — 2024", title: "게임 분석·리뷰 블로그 운영", text: "누적 조회수 약 10만 회" }
      ]
    },

    // 메인 첫 화면 영상. mp4 파일이 있으면 file 에 적는 것이 가장 깔끔합니다.
    hero: {
      file: "assets/video/hero.mp4",
      poster: "assets/video/hero.jpg",
      youtube: []   // file 을 비우면 유튜브 주소를 대신 재생합니다
    },

    categories: [
      { id: "ai",       name: "AI 프로젝트",   en: "AI",       text: "생성형 AI로 만든 게임" },
      { id: "personal", name: "개인 프로젝트", en: "PERSONAL", text: "혼자서 기획부터 구현까지" },
      { id: "team",     name: "팀 프로젝트",   en: "TEAM",     text: "함께 만들고 끝까지 완성한 게임" },
      // minor: true 는 메인에 나오지 않고 포트폴리오 맨 아래에만 보입니다.
      { id: "other",    name: "기타 프로젝트", en: "ETC",      text: "그 밖의 작업", minor: true }
    ],

    projects: [
      {
        id: "cat-g-me", category: "team", title: "캣쥐 미 이프 유 캔",
        summary: "주방에 들어가 요리사 친구에게 MSG를 전달하라! 3인칭 캐주얼 잠입 게임",
        year: "", genre: "3D 잠입 · 캐주얼", team: "5명 (기획 1, 아트 1, 프로그래머 3)",
        role: "프로젝트 기획 · 레벨 디자인 · 컷씬", engine: "Unreal Engine 5", core: "안전한 테이블 위와 순찰이 도는 바닥을 나눈 마이크로 스케일 잠입 동선",
        preview: "assets/video/catg.mp4",
        cover: "assets/video/catg.jpg",
        videos: [{ title: "트레일러", url: yt("t1ErJSDy-yU") }],
        overview: "아이디어 발제, 퍼포스 기반 협업 파이프라인 주도, 시각적 잠입 동선을 설계한 3인칭 캐주얼 프로젝트입니다.",
        sections: [
          { title: "같은 목적과 방향성을 공유할 때 발휘되는 팀의 힘", text: "팀 단위로 게임을 만들 때 가장 중요한 것은 팀원 모두가 ‘하나의 명확한 방향성과 공통된 목적’을 공유하는 것이라 생각합니다. 프로그래머 3명, 아티스트 1명 팀의 유일한 기획자로서 탑뷰 도면, 플로우차트, 컷씬 연출 보드를 체계적으로 시각화했습니다. 직군 간 개발 싱크를 일치시키고 커뮤니케이션 혼선을 최소화하여 하나의 완성된 목표로 팀을 이끌었습니다." },
          { title: "주방 사물을 기믹으로 치환한 마이크로 스케일 레벨 디자인", text: "쥐의 시선에 맞춰 수세미, 국자, 불기둥 등 일상 사물을 도약 발판과 잠입 기믹으로 치환해 마이크로 스케일 공간을 구축했습니다. 안전한 ‘테이블 위’와 순찰이 도는 ‘바닥’의 층위를 분리하고 낙하 구제 동선을 배치해 리스크와 리턴의 균형을 설계했습니다." },
          { title: "퍼포스(Perforce) 기반 협업과 직접적인 엔진 구현", text: "버전 관리 도구 퍼포스를 활용해 프로그래머, 아티스트와 협업했습니다. 고난도 AI 시스템은 프로그래머에게 명확한 규칙을 정리해 위임하고, 레벨 블록아웃과 컷씬 연출, 간단한 상호작용 기믹(상자 밀기, 밸브, 점프대)은 직접 엔진에 구현했습니다." }
        ],
        docs: [{ title: "GitHub 저장소", url: "https://github.com/CuriHuS/Cat-G-Me-If-You-Can" }],
        gallery: [1, 2, 3, 4, 5, 6].map(n => ({ src: "assets/stills/catg-" + n + ".jpg", cap: "" }))
      },
      {
        id: "sekhmet-43", category: "team", title: "세크메트-43",
        summary: "괴물이 득실거리는 우주선에서 탈출하라. 팀장으로서 완성까지 이끈 3D 공포 게임",
        year: "", genre: "3D 공포", team: "3명 (기획 1, 프로그래머 2)",
        role: "프로젝트 총괄 · 내러티브 · 레벨 디자인 · 기술 구현", engine: "Unity", core: "직선 시야를 끊은 꺾인 구조와 심장 박동 피드백으로 만든 공포",
        preview: "assets/video/sekhmet.mp4",
        cover: "assets/video/sekhmet.jpg",
        videos: [{ title: "풀 플레이 영상", url: yt("BD4wU6VDPYs") }],
        overview: "유니티를 활용해 팀장으로서 프로젝트를 총괄하고, 시야 통제와 폐쇄적 공간을 설계한 3D 호러 게임입니다.",
        sections: [
          { title: "같은 눈높이에서 방향성을 맞추어간 팀 리더십", text: "개발이 처음인 팀원 2명과 함께 3인 팀의 팀장이자 총괄 기획으로서 1년간 프로젝트를 이끌었습니다. 레퍼런스 아카이빙과 정기 회의로 목표를 동기화하고, 기획에 머무르지 않고 유니티 학습부터 스크립트 구현·최적화까지 전 과정을 함께 부딪치며 최종 빌드를 완성했습니다.", images: [img("20261002/05bd862751cd6.png", "디스코드를 통한 개발 진행 사항 공유 및 주간 회의")] },
          { title: "시야의 단절을 유도하는 레벨 디자인", text: "암전된 우주선에서 적 AI를 피해 발전기를 가동하고 비상 대피선으로 탈출하는 서사 중심의 공포 레벨을 설계했습니다. 직선 시야를 차단한 꺾인 모퉁이 구조로 미지의 공간에 대한 긴장감을 극대화하고, 불합리한 즉사를 막기 위해 적의 거리에 반응하는 심장 박동 사운드 피드백을 기획했습니다." },
          { title: "대회 탈락과 기획자의 ‘내실’에 대한 깨달음", text: "1년의 노력 끝에 게임을 완성해 대회 시연까지 마쳤으나 입상에는 실패했습니다. 팀원들을 올바른 방향으로 이끌려면 기획자 스스로가 먼저 기술과 설계 전반에서 탄탄한 기본기를 갖추어야 한다는 점을 배웠습니다. 이 실패는 개인 프로젝트에 몰입해 레벨 디자인의 기본기와 엔진 역량을 다지게 된 전환점이 되었습니다." }
        ],
        docs: [{ title: "GitHub 저장소", url: "https://github.com/Show-Boo/Sekhmet-43" }],
        gallery: [1, 2, 3, 4, 5, 6].map(n => ({ src: "assets/stills/sekhmet-" + n + ".jpg", cap: "" }))
      },
      {
        id: "new-york", category: "other", title: "뉴욕 도시 프로젝트",
        summary: "『80일간의 세계일주』 뉴욕 여정을 시각화한 서사형 영어 교육 레벨",
        year: "", genre: "서사형 교육", team: "2인", role: "레벨 구성 · 서사 및 컷씬 연출", engine: "Unity", core: "",
        cover: IMG + "20261002/25bc229394a7d.png",
        videos: [{ title: "트레일러", url: yt("qFTP5rcMDqg") }],
        overview: "고전 소설 『80일간의 세계일주』 속 뉴욕 여정을 유니티 엔진으로 시각화했습니다. 포그와 파스파르투의 시선을 따라 랜드마크를 탐방하며 역사적 배경과 영어를 자연스럽게 습득할 수 있도록 인게임 컷씬 중심의 레벨 동선을 연출했습니다.",
        sections: [],
        docs: [{ title: "GitHub 저장소", url: "https://github.com/Show-Boo/NewYorkCity-Project" }],
        gallery: set("20261002", "fb5a7397cb5e6.png 6ccbb03a54a07.png a64d8dccf5a5c.png 0144855a7d4fe.png 03dbda2eb6f2c.png")
      },
      {
        id: "007-locard", category: "personal", title: "007: 로카드 작전",
        summary: "로카드에 얽힌 음모를 파헤치는 서사 중심의 30분 단일 캠페인",
        year: "", genre: "첩보 액션 캠페인", team: "1인", role: "기획 · 레벨 디자인 · 연출", engine: "Unreal Engine 5",
        core: "제임스 본드가 되어 첩보 액션을 수행",
        preview: "assets/video/007.mp4",
        cover: "assets/video/007.jpg",
        videos: [{ title: "플레이 영상", url: yt("TmJVb6CFmrU") }],
        overview: "초기작들의 제작 경험과 던전 분석 노하우를 기반으로, 잠입과 교전의 완급조절을 중심에 두고 제작한 30분 단일 캠페인입니다.",
        sections: [
          { title: "30분 분량 캠페인 레벨에 도전", text: "그동안 노트에 기록해 온 레벨 디자인 이론들을 집약해, 단편적인 테스트를 넘어선 온전한 하나의 플레이 흐름을 구현하고자 했습니다. 서사와 공간, 완급조절이 유기적으로 맞물리는 30분 분량의 단일 캠페인 레벨을 설계했습니다." },
          { title: "서사 전달을 위한 시네마틱, 인게임 컷씬, QTE", text: "스토리 드리븐 게임의 몰입감을 높이기 위해 시네마틱, 인게임 컷씬, QTE 액션을 적재적소에 배치했습니다. 공간 이동과 서사 전달이 끊김 없이 이어지도록 설계해 첩보 작전의 현장감을 온전히 체감하도록 유도했습니다.", images: [{ src: "assets/docs/007/p10.jpg", cap: "컷씬과 플레이 시퀀스 전개" }, { src: "assets/docs/007/p11.jpg", cap: "내러티브 전달 수단" }] },
          { title: "긴 플레이 흐름을 유지하는 완급조절", text: "가장 많이 고민한 부분은 ‘30분이라는 단일 챕터 동안 어떻게 플레이어의 몰입을 유지할 것인가’였습니다. 잠입의 긴장감, 주변을 살피는 정적인 탐색, 전면 교전의 속도감까지 지루하거나 피로해지지 않도록 흐름을 다듬는 데 가장 많은 시간과 노력을 쏟았습니다.", images: [{ src: "assets/docs/007/p14.jpg", cap: "레벨 긴장 흐름도" }, { src: "assets/docs/007/p13.jpg", cap: "평면도와 구역 설명" }] }
        ],
        deck: { title: "007: 로카드 작전 기획서", folder: "assets/docs/007", pages: 50 },
        docs: [],
        gallery: [1, 2, 3, 4, 5, 6].map(n => ({ src: "assets/stills/007-" + n + ".jpg", cap: "" }))
      },
      {
        id: "magisters-terrace", category: "personal", title: "[역기획] 마법학자의 정원",
        summary: "월드 오브 워크래프트의 파티 던전 ‘마법학자의 정원’ 역기획",
        year: "", genre: "역기획", team: "1인", role: "분석 · 문서", engine: "Unreal Engine 5",
        core: "두 가지 테마를 경험 · 전략적 풀링 · 불쾌감을 최소화하는 몬스터 배치",
        cover: "assets/video/magisters.jpg",
        videos: [],
        overview: "파티 플레이의 전략적 풀링 기믹과 던전의 공간 구조를 분석했습니다.",
        sections: [
          { title: "MMORPG에서 기획의 깊이를 배우기 위한 도전", text: "MMORPG는 탱·딜·힐의 역할 분담부터 어그로 규칙, 전투 시스템까지 수많은 기획 요소가 레벨 디자인과 유기적으로 연결된 장르입니다. 완성도 높은 파티 던전을 깊이 있게 분석하면 레벨 디자이너로서 얻을 배움이 가장 많을 것이라 판단해 시작했습니다." },
          { title: "전략적 풀링과 전투 위치를 유도하는 공간 설계", text: "기둥과 모퉁이를 활용한 시야 차폐(LoS)로 까다로운 원거리 적의 풀링 위치를 유도하는 구조를 분석했습니다. 플레이어의 전술적 진형 형성이 우연이 아닌, 철저히 계산된 공간 설계에서 비롯됨을 체득했습니다.", images: [{ src: "assets/docs/magisters/p05.jpg", cap: "전략적 풀링 유도와 기믹 학습" }, { src: "assets/docs/magisters/p26.jpg", cap: "몬스터 배치도" }] },
          { title: "맵을 넓히기보다 효율적으로 활용하는 방법", text: "동일한 공간이라도 상황과 목표를 전환해 색다른 플레이 경험과 밀도를 만드는 공간 재활용 방식을 분석했습니다. 별도의 설명 없이도 보스 기믹을 단계적으로 학습시키는 동선 배치를 통해 플레이어 경험을 유도하는 레벨 디자인을 체득했습니다.", images: [{ src: "assets/docs/magisters/p04.jpg", cap: "같은 공간, 두 가지 테마" }, { src: "assets/docs/magisters/p25.jpg", cap: "레벨 긴장 흐름도" }] }
        ],
        deck: { title: "마법학자의 정원 역기획서", folder: "assets/docs/magisters", pages: 52 },
        docs: [],
        gallery: []
      },
      {
        id: "skyscraper", category: "personal", title: "마천루",
        summary: "고층 빌딩을 넘나드는 파쿠르와 드론 추격전을 설계한 3단계 레벨",
        year: "", genre: "파쿠르 · 추격", team: "1인", role: "기획 · 레벨 디자인", engine: "Unreal Engine 5",
        core: "고공의 마천루를 횡단·등반하는 경험",
        preview: "assets/video/skyscraper.mp4",
        cover: "assets/video/skyscraper.jpg",
        videos: [{ title: "레벨 설명 + 플레이 영상", url: yt("ZkM47dW6Qec") }],
        overview: "마천루의 높이와 추격전을 통해 횡단의 긴장감을 설계한 3단계 파쿠르 레벨입니다.",
        sections: [
          { title: "테마를 살리는 공간 설계", text: "좁은 파이프 외나무다리, 외벽 타기, 강하게 흩날리는 빌딩풍 연출을 더해 고공의 공포와 현장감을 직접 체감하도록 설계했습니다." },
          { title: "단조로움을 덜어내는 3단계 구조", text: "수평 횡단 → 수직 등반 → 피날레 추격전으로 이어지는 3단계 흐름을 설계했습니다. 추격전에서는 앞서 학습한 횡단과 등반을 모두 활용하도록 응용했습니다. ‘수배 전광판’과 ‘레드 타워’ 같은 고대비 랜드마크를 나침반 삼아, 미니맵 없이도 다음 목표를 직관적으로 인지하도록 유도했습니다.", images: [{ src: "assets/diagrams/skyscraper-structure.jpg", cap: "레벨 탑뷰" }, { src: "assets/diagrams/skyscraper-flow.jpg", cap: "레벨 흐름" }] },
          { title: "시점 전환을 통한 플레이 리듬 환기", text: "지속적인 수직 등반으로 플레이가 단조로워지지 않도록 사이드 뷰 시점 전환을 도입했습니다. 변화된 시점 안에서 적의 감시망을 피해 엄폐물을 넘나드는 잠입 시퀀스를 결합해 입체적인 긴장감을 부여했습니다.", images: [img("20261005/e4569115c8bc5.png"), img("20261005/cf67bc4224334.png")] },
          { title: "문제 해결: 높은 곳인데 평지처럼 느껴지던 답답함", text: "첫 동선 테스트에서는 건물 옥상 위에 오브젝트를 빽빽하게 올려 바닥이 시야를 가리고 고도감이 죽었습니다.\n첫째, 건물 모서리를 타고 도는 동선으로 바꿔, 모서리를 도는 순간 바닥 없는 허공이 한 번에 들어오게 했습니다.\n둘째, ‘높은 곳에서 무엇을 하면 가장 무서울까’를 리스트업해 파이프 외나무다리, 휘청이는 크레인 기둥 등반, 빌딩풍에 흩날리는 천과 종이를 구간마다 배치했습니다." }
        ],
        docs: [],
        gallery: [1, 2, 3, 4, 5, 6].map(n => ({ src: "assets/stills/skyscraper-" + n + ".jpg", cap: "" }))
      },
      {
        id: "monastery", category: "personal", title: "습격당한 수도원",
        summary: "탐색, 전투, 탈출까지. 언리얼 기능을 학습하며 제작한 첫 창작 레벨",
        year: "", genre: "3인칭 액션", team: "1인", role: "기획 · 레벨 디자인 · 블루프린트", engine: "Unreal Engine 5",
        core: "랜드마크 기반 동선 유도, 전술적 교전부터 탈출 시퀀스까지의 완급조절",
        preview: "assets/video/monastery.mp4",
        cover: "assets/video/monastery.jpg",
        videos: [{ title: "레벨 설명 + 게임 플레이", url: yt("Af5646WZLvI") }],
        overview: "레벨 디자인에 입문하며 언리얼 엔진의 공간감과 3인칭 전투 구역 배치를 체득한 초기 습작입니다.",
        sections: [
          { title: "언리얼 5의 기능을 다방면으로 학습", text: "인게임 컷씬, 지형 붕괴, 트럭 돌파, 구역 진입 트리거 등 핵심 기믹과 연출을 블루프린트로 직접 구현하며, 기획 의도를 엔진에서 실제로 표현하는 방법을 공부했습니다." },
          { title: "3단계 플레이 흐름", text: "전체 7개 구역을 탐색 → 전투 → 탈출의 3단계 흐름으로 구조화해 긴장감이 점진적으로 고조되도록 설계했습니다. 초반 랜드마크 유도와 중반 광장 교전을 거쳐, 후반 지형 붕괴와 돌파 연출로 폭발적인 질주 액션을 완성했습니다.", images: [{ src: "assets/diagrams/monastery-plan.jpg", cap: "레벨 탑뷰" }, { src: "assets/diagrams/monastery-table.jpg", cap: "레벨 흐름" }] },
          { title: "배운 점", text: "텍스트 안내 없이 빛과 지형지물만으로 플레이어의 시선과 발걸음을 이끄는 비언어적 유도의 기본기를 체득했습니다. 탐색, 교전, 탈출로 이어지는 행동 패턴의 전환이 몰입을 유지하는 핵심임을 깨달았습니다." }
        ],
        docs: [],
        gallery: [1, 2, 3, 4, 5, 6].map(n => ({ src: "assets/stills/monastery-" + n + ".jpg", cap: "" }))
      },
      {
        id: "finding-core", category: "other", title: "파인딩 코어",
        summary: "공장 속 코어를 찾아 파괴된 자연을 되찾는 여우의 2D 횡스크롤 플랫포머",
        year: "", genre: "2D 플랫포머", team: "1인", role: "기획 · 구현", engine: "Unreal Engine 5", core: "",
        cover: IMG + "20261003/cf34e25838ab7.png",
        videos: [],
        overview: "클래식 닌텐도·슈퍼마리오의 레벨 디자인 문법(안전한 학습 → 도전 → 위험을 낀 선택적 보상)을 접목해, 발판의 높낮이와 장애물 배치로 자연스러운 난이도 곡선과 리스크-리턴의 선택지를 설계했습니다.",
        sections: [],
        docs: [{ title: "GitHub 저장소", url: "https://github.com/Show-Boo/FindingCore_SogaronProject" }],
        gallery: set("20261003", "3929b2ed2ea2f.png 9900936775c36.png")
      },
      {
        id: "dodonyang", category: "ai", title: "연금술사 도도냥",
        summary: "직접 알아낸 포션으로 전장을 바꾸고, 동료의 공격으로 터뜨리는 연금술 액션 RPG",
        year: "2026", genre: "연금술 액션 RPG", team: "1인 + AI", role: "디렉팅 · 기획 · 레벨 디자인", engine: "Three.js",
        core: "내가 발견한 연금술로 전장을 설계하는 경험",
        preview: "assets/dodonyang/preview.mp4",
        cover: "assets/dodonyang/title.jpg",
        videos: [
          { title: "시네마틱 1 · 연금술의 시대", file: "assets/dodonyang/cinematic01.mp4", poster: "assets/dodonyang/cinematic01.jpg" },
          { title: "시네마틱 2 · 멈춰버린 시간", file: "assets/dodonyang/cinematic02.mp4", poster: "assets/dodonyang/cinematic02.jpg" }
        ],
        overview: "재료를 분석해 포션을 알아내고, 그 포션으로 땅에 풀·물·불·연기를 깔아 싸우는 연금술 액션 RPG입니다. 할아버지를 잃은 고양이 도도냥이 연금술사가 되어 할아버지의 연구소를 찾아가는 이야기를 담았습니다.",
        sections: [
          { title: "발견과 활용이 서로를 부르는 순환", text: "연구 게임의 ‘발견’과 RPG 연금술사의 ‘활용’을 하나로 묶었습니다. 연구 결과는 전투의 수단이 되고, 전투에서 얻은 재료는 다음 연구의 질문이 됩니다. 채집 → 분석 → 조합 → 실전 → 보상이 다시 연구로 이어지게 설계했습니다.", images: [{ src: "assets/dodonyang/codex.jpg", cap: "반응 도감" }] },
          { title: "피해가 아니라 환경을 만드는 포션", text: "포션은 땅에 환경을 깔고, 동료의 공격 성질(화염·전격·냉기·바람)이 그 환경을 터뜨립니다. 빗물 웅덩이 하나가 전격을 만나면 적을 굳히고, 냉기를 만나면 얼리고, 바람을 만나면 밀어냅니다. 어디에 깔고 언제 터뜨릴지가 플레이어의 판단이 됩니다.", images: [{ src: "assets/dodonyang/grass.jpg", cap: "식생 포션으로 만든 풀밭" }, { src: "assets/dodonyang/water.jpg", cap: "개울과 관측소 앞마당" }] },
          { title: "설명하지 않고 해 보게 하는 튜토리얼", text: "이동과 채집 같은 조작을 이야기 속 심부름으로 먼저 익히고, 이후 연구와 첫 반응을 플레이어 손으로 만들게 했습니다. 한 장면에 새 개념은 하나만 두고, 정답 대신 쪽지와 관찰 기록으로 스스로 알아내게 했습니다.", images: [{ src: "assets/dodonyang/inn.jpg", cap: "마을 여관" }, { src: "assets/dodonyang/village.jpg", cap: "시작 마을" }] },
          { title: "지역마다 핵심 성질 하나", text: "초원(연결·보충) → 사막(환경 창조) → 얼음 지대(변화·제어)로 같은 규칙을 새 땅에서 다르게 쓰도록 구성했습니다. 마지막 연구소는 전투 없이 조사와 서사에 집중하도록 비워 두었습니다.", images: [{ src: "assets/dodonyang/map.jpg", cap: "원정 지도" }, { src: "assets/dodonyang/lab.jpg", cap: "할아버지의 연구소" }] },
          { title: "AI와의 역할 분담", text: "방향 결정, 직접 플레이, 재미의 최종 판단은 제가 맡았습니다. ChatGPT와 기획을 정리하고, Claude Code로 구현·시뮬레이션·QA를 진행했습니다." }
        ],
        docs: [],
        gallery: ["title", "battle", "village", "water", "inn", "lab", "map", "codex"].map(n => ({ src: "assets/dodonyang/" + n + ".jpg", cap: "" }))
      },
      {
        id: "rebloom", category: "ai", title: "리블룸 튜토리얼",
        summary: "움직이는 집과 함께 오염된 버섯 숲을 정화하는 3D 크래프팅 게임의 튜토리얼",
        year: "2026", genre: "3D 탐험 · 크래프팅", team: "1인 + AI", role: "디렉팅 · 기획 · 레벨 디자인", engine: "Three.js · TypeScript", core: "",
        cover: "assets/rebloom/shot1.png",
        videos: [],
        overview: "공개된 게임 티저와 콘셉트를 참고해 직접 설계한 오리지널 튜토리얼 프로토타입입니다. 플레이어는 지형과 생태의 단서로 목적지를 추론하고, 집을 옮겨 정박시키며 재료를 모아 정화 결정체를 만들어 땅을 되살립니다.",
        sections: [
          { title: "세 가지 핵심 경험", text: "폐쇄된 시작 공간에서 넓은 바깥세상으로 나가는 전환, 집을 옮기는 이유를 몸으로 이해하는 과정, 크래프팅이 곧 정화로 이어지는 연결을 하나의 플레이로 묶었습니다." },
          { title: "AI와의 역할 분담", text: "핵심 경험, 방향, 레벨 디자인, 채택 승인과 플레이 평가는 직접 결정했습니다. ChatGPT와 기획을 검토하고, Claude Code로 구현했습니다." }
        ],
        docs: [],
        gallery: [2, 3, 4, 5, 6, 7, 8].map(n => ({ src: "assets/rebloom/shot" + n + ".png", cap: "" }))
      },
      {
        id: "sector-7", category: "other", title: "섹터 7 (Sector 7)",
        summary: "‘섹터 7’을 재건·번영시키는 GPT 기반 인터랙티브 텍스트 게임",
        year: "", genre: "텍스트 시뮬레이션", team: "2인", role: "게임 시스템 · 프롬프트 기획", engine: "Custom GPTs (OpenAI)", core: "",
        cover: IMG + "20261003/94a650bf42e31.jpg",
        videos: [{ title: "트레일러", url: yt("kT-ZktMtv8M") }, { title: "시연 영상", url: yt("C-BwMjZTM2I") }],
        overview: "핵전쟁 이후 황폐해진 세계에서 플레이어가 ‘섹터 7’의 지도자가 되어 구역을 번영시키는 AI 기반 텍스트 시뮬레이션 게임입니다.",
        sections: [
          { title: "딜레마 중심의 프롬프트 분기", text: "외부 공습, 내부 반란, 산업 및 세금 정책 등 선택의 순간마다 결과에 대한 책임을 체감하도록 분기 시스템을 설계했습니다. AI가 실시간으로 생성하는 선택지를 통해 플레이어는 매번 새로운 순간을 맞이합니다." }
        ],
        docs: [], gallery: []
      }
    ],

    records: [
      {
        id: "idea-award", type: "award", date: "2024", title: "게임 아이디어 공모전 최우수상",
        org: "슈퍼빌런랩스 X 서울경제진흥원", result: "최우수상", project: "",
        image: "assets/photos/award-team.jpg",
        text: "출품작 〈빌런에게도 사연은 있다〉 (모바일 방치형 RPG) · 3인 팀",
        sections: [
          { title: "기획 배경", text: "정형화된 영웅 서사 중심의 RPG에서 벗어나, 슈퍼빌런랩스의 개성 강한 ‘빌런 IP’를 극대화할 콘셉트를 고민했습니다. “각자의 사연과 신념으로 뭉친 빌런 집단 안에서 언제든 동맹과 적이 뒤바뀔 수 있다”는 내러티브적 긴장감을 게임의 핵심 룰로 치환하고자 했습니다.", images: [{ src: "assets/photos/contest-cover.jpg", cap: "" }, img("20261003/053649407b2f6.png")] },
          { title: "세계관과 4대 세력 설계", text: "겉모습은 ‘순수 악’의 위압감을 유지하되 세력별 서사로 선악의 모호성을 드러내 빌런에게 입체적인 매력을 느끼게 했습니다. 레지스탕스(반정부 군벌), 바녹스(순수 무력), 파툼(금단 마법), 크로노스(광기 어린 과학)의 4개 세력으로 나누고, 세력별 고유 포지션과 장비 귀속 구조를 정립했습니다." },
          { title: "신뢰도와 배신 메커니즘", text: "세력 간의 위태로운 연합 관계를 ‘신뢰도’ 수치로 정의했습니다. 특정 세력만 계속 출전시키면 다른 세력과의 관계가 악화되어 페널티(자동사냥 보상 차단, 반란)를 겪도록 설계해, 네 세력의 다양한 조합을 연구하고 교체하는 덱 순환 구조를 만들었습니다." },
          { title: "결과", text: "IP의 테마를 구체적인 세력 관계와 ‘신뢰·배신’ 시스템으로 논리화한 점을 높게 평가받아 게임 아이디어 부문 최우수상을 수상했습니다.", images: [img("20261003/a6108a9b5a612.jpg")] }
        ],
        docs: [{ title: "수상작 보기", url: drive("1RHGGPxlqt6HReQTH8lCeh6cGPf9b5YGy") }]
      },
      {
        id: "happymoney", type: "activity", date: "2022 — 2024", title: "해피머니 ‘해피크리에이터’",
        org: "해피머니", result: "감사패", project: "",
        image: IMG + "20261003/d1b18247daa57.jpg",
        text: "해피머니 상품권 공식 대학생 서포터즈, 게임 부문 전담 크리에이터. 통상 1년 활동을 넘어 3년 연속 활동하고 본사 초청 감사패를 받았습니다.",
        sections: [
          { title: "게이머 니즈에 맞춘 게임 큐레이션 콘텐츠 기획", text: "대중 게이머의 눈높이에 맞춘 게임 추천·프로모션 콘텐츠를 기획하고 발행했습니다. 최신 게임 트렌드와 장르별 특성을 파악해 유저의 공감과 관심을 이끌어냈습니다.", images: [img("20261003/cd66dd0c7e609.jpg")] },
          { title: "3년간의 파트너십", text: "콘텐츠의 완성도와 책임감을 인정받아 담당 부서의 요청으로 3년간 활동을 연장했고, 본사에 초청되어 감사패를 받았습니다. 이후 기업의 경영 악화와 영업 종료로 활동을 마무리했습니다.", images: [img("20261003/e24cae49b6df4.jpg")] },
          { title: "기획자로서의 자산", text: "대중 게이머가 어떤 게임에 매력을 느끼고 지갑을 여는지 최전선에서 관찰한 경험은, 유저 중심의 플레이 환경을 설계하는 밑거름이 되었습니다." }
        ],
        docs: []
      },
      {
        id: "gamemeca", type: "activity", date: "2022", title: "게임메카 게임 리뷰 연재",
        org: "게임메카", result: "객원 기고", project: "",
        image: IMG + "20261003/d36be748a1e51.png",
        text: "게임 전문 웹진의 외주 리뷰어로 칼럼을 기고했습니다.",
        sections: [
          { title: "전달력을 인정받은 외부 제안", text: "블로그에 연재하던 장르 분석과 리뷰의 설득력을 인정받아 게임메카로부터 리뷰 투고를 제안받았습니다.", images: [{ src: "assets/photos/gamemeca-article.jpg", cap: "" }, img("20261003/0be32cda76bd9.png", "리뷰 기사 스크랩")] },
          { title: "객관적 시선과 분석 훈련", text: "주관적인 호불호를 넘어 객관적인 기준에서 플레이 경험을 해체하고 글로 설명하는 훈련을 했습니다. “왜 이 시스템이 재미있는가”, “이 동선과 규칙이 어떤 감정을 유도하는가”를 명확한 언어로 풀어내는 능력을 길렀습니다." },
          { title: "레벨 디자이너로서의 자산", text: "막연한 ‘재미’나 ‘답답함’을 구체적인 언어로 정의했던 경험은 팀원에게 기획 의도를 전달하고 플레이어의 체감 난이도와 호흡을 조율하는 밑거름이 되었습니다." }
        ],
        docs: [
          { title: "기사 1", url: drive("1g0xXp3m-aYvx1iZQtA4jkgpYl2Ggnezq") },
          { title: "기사 2", url: drive("1QHqNE4BfyY2In2-Z9w98mjI3EoQCs8kK") },
          { title: "기사 3", url: drive("1rAGQdzdUpvZysvgvj9LNoDV5psTawBLO") }
        ]
      },
      {
        id: "blog", type: "activity", date: "2021 — 2024", title: "게임 분석·리뷰 블로그 운영",
        org: "네이버 블로그", result: "약 10만 조회", project: "",
        image: IMG + "20261003/480b50f110cb4.png",
        text: "3년간 게임 분석·리뷰 블로그를 운영해 누적 조회수 약 10만 회(99,000+)를 기록하고, 게임메카 연재와 대외활동으로 이어졌습니다.",
        sections: [
          { title: "게이머로서 진행한 탐구와 기록", text: "“이 게임은 왜 재미있었는가”, “어떤 지점이 아쉬웠는가”를 고민하며 리뷰를 3년간 꾸준히 발행했습니다.", images: [{ src: "assets/photos/blog-banner.jpg", cap: "" }, img("20261003/3b894e433859c.png", "게임 리뷰 중 일부"), img("20261003/586ff6e24b4e4.png", "게임 장르 정리 중 일부")] },
          { title: "코어 게이머와의 교류에서 배운 유저의 시선", text: "포스팅 하나에 30개가 넘는 토론 댓글이 달리기도 했습니다. 하나의 게임도 플레이어마다 전혀 다르게 체감될 수 있다는 것을 배웠습니다.", images: [img("20261003/30ecb0de7ab28.png"), img("20261003/3952c4e2876d8.png"), img("20261003/d519b280af75f.png")] },
          { title: "리뷰어에서 직접 만드는 개발자로", text: "게임을 평가하는 사람이 아니라 직접 만드는 사람이 되고 싶다는 확신으로, 블로그를 정리하고 언리얼 엔진 5를 밑바닥부터 독학했습니다." }
        ],
        docs: [{ title: "블로그 바로가기", url: "https://blog.naver.com/boosung6666" }]
      }
    ]
  };
})();
