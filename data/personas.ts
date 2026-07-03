import type { MbtiType, Persona } from "@/types/mbti";

export const PERSONAS: Record<MbtiType, Persona> = {
  INTJ: {
    type: "INTJ",
    title: "독고다이 아키텍트 마스터",
    tagline: "계획 없는 배포는 재앙이다. 시스템 설계의 신",
    emoji: "🏗️",
    traits: [
      "큰 그림부터 설계하고 디테일한 아키텍처 문서를 완벽히 만든다",
      "비효율적인 회의보다 혼자 몰입하는 시간을 선호한다",
      "근거 없는 의견보다 논리와 데이터로 무장한 주장에 귀 기울인다",
    ],
    bestMatch: {
      type: "ENFP",
      title: "아이디어 폭발 스파크 기획자",
      reason: "비전에 실행력을 더해주는 환상의 조합이에요.",
    },
    worstMatch: {
      type: "ESFP",
      title: "퍼포먼스 만렙 스타 마케터",
      reason: "즉흥적인 텐션에 계획이 자꾸 흔들려 피로감을 느껴요.",
    },
  },
  INTP: {
    type: "INTP",
    title: "밤샘 분석 AI 연구원",
    tagline: "왜 대답을 못 하니... 알고리즘과 디버깅의 신",
    emoji: "🧠",
    traits: [
      "궁금한 알고리즘이 생기면 밤새 파고드는 탐구형 인간이다",
      "완벽한 논리적 답을 찾을 때까지 결론을 유보한다",
      "형식적인 보고서보다 본질적인 원리 탐구를 즐긴다",
    ],
    bestMatch: {
      type: "ENTJ",
      title: "거침없는 빌드업 CPO",
      reason: "탐구한 아이디어를 실제로 실현시켜주는 추진력이 있어요.",
    },
    worstMatch: {
      type: "ESFJ",
      title: "네트워킹 만렙 분위기 메이커",
      reason: "쉴 새 없는 사교적 에너지에 쉽게 지쳐버려요.",
    },
  },
  ENTJ: {
    type: "ENTJ",
    title: "거침없는 빌드업 CPO",
    tagline: "방향성은 내가 정한다. 무결점 비즈니스 리더",
    emoji: "🚀",
    traits: [
      "목표를 정하면 팀 전체를 강력하게 이끌고 몰아붙인다",
      "비효율적인 프로세스는 발견 즉시 갈아엎는 결단력이 있다",
      "감정보다 성과와 결과로 신뢰를 증명한다",
    ],
    bestMatch: {
      type: "INFP",
      title: "유저 빙의 감성 UI 디자이너",
      reason: "차가운 논리에 따뜻한 감성을 더해주는 균형점이에요.",
    },
    worstMatch: {
      type: "ISFP",
      title: "자유로운 영혼의 프론트엔드 아티스트",
      reason: "속도감 차이 때문에 서로 답답함을 느끼기 쉬워요.",
    },
  },
  ENTP: {
    type: "ENTP",
    title: "아이디어 뱅크 그로스 해커",
    tagline: "이거 바꾸면 대박 날 듯? 프로 불편러 혁신가",
    emoji: "💡",
    traits: [
      "하루에도 열 개씩 새로운 아이디어를 쏟아낸다",
      "기존 방식에 끊임없이 '왜?'라는 질문을 던진다",
      "토론과 논쟁을 통해 아이디어를 발전시키는 걸 즐긴다",
    ],
    bestMatch: {
      type: "INFJ",
      title: "비전 제시형 프로덕트 전략가",
      reason: "번뜩이는 아이디어에 깊이를 더해주는 최고의 파트너예요.",
    },
    worstMatch: {
      type: "ISTJ",
      title: "팩트 체크 중심 QA 마스터",
      reason: "원칙주의와 즉흥성이 자주 부딪혀요.",
    },
  },
  INFJ: {
    type: "INFJ",
    title: "비전 제시형 프로덕트 전략가",
    tagline: "프로덕트의 철학을 만듭니다. 숨은 멘토",
    emoji: "🔮",
    traits: [
      "서비스가 나아갈 방향과 철학을 진지하게 고민한다",
      "팀원 한 명 한 명의 성장까지 세심하게 챙긴다",
      "겉으로 드러나지 않아도 묵묵히 완성도를 높인다",
    ],
    bestMatch: {
      type: "ENTP",
      title: "아이디어 뱅크 그로스 해커",
      reason: "깊은 비전에 활력과 확장성을 더해줘요.",
    },
    worstMatch: {
      type: "ESTP",
      title: "위기 탈출 넘버원 소방수 개발자",
      reason: "즉흥적인 임기응변에 쉽게 피로감을 느껴요.",
    },
  },
  INFP: {
    type: "INFP",
    title: "유저 빙의 감성 UI 디자이너",
    tagline: "한 픽셀의 UI에도 유저의 마음을 담습니다",
    emoji: "🎨",
    traits: [
      "사용자의 감정선까지 고려해 화면을 설계한다",
      "자신의 가치관과 맞지 않는 작업엔 쉽게 몰입하지 못한다",
      "조용하지만 확고한 취향과 미감을 가지고 있다",
    ],
    bestMatch: {
      type: "ENTJ",
      title: "거침없는 빌드업 CPO",
      reason: "섬세한 감성에 추진력을 더해주는 조합이에요.",
    },
    worstMatch: {
      type: "ESTJ",
      title: "폭풍 추진력의 PM 리더",
      reason: "밀어붙이는 속도에 부담을 느끼기 쉬워요.",
    },
  },
  ENFJ: {
    type: "ENFJ",
    title: "팀의 성장을 이끄는 스크럼 마스터",
    tagline: "모두 할 수 있어요! 팀의 사기를 책임지는 치어리더",
    emoji: "📣",
    traits: [
      "팀원들의 컨디션과 사기를 세심하게 살핀다",
      "갈등 상황에서 먼저 중재자 역할을 자처한다",
      "팀 전체의 성장을 자신의 성과보다 우선시한다",
    ],
    bestMatch: {
      type: "INTP",
      title: "밤샘 분석 AI 연구원",
      reason: "조용한 전문성을 잘 이끌어내는 케미를 보여줘요.",
    },
    worstMatch: {
      type: "ISTP",
      title: "조용한 백엔드 버그 킬러",
      reason: "감정 교류가 적어 서운함을 느끼기 쉬워요.",
    },
  },
  ENFP: {
    type: "ENFP",
    title: "아이디어 폭발 스파크 기획자",
    tagline: "재미없는 서비스는 안 만들어요! 트렌드 세터",
    emoji: "✨",
    traits: [
      "최신 트렌드와 밈을 누구보다 빨리 캐치한다",
      "사람들과의 브레인스토밍에서 폭발적인 에너지를 낸다",
      "반복적인 루틴 업무보다 새로운 시도를 즐긴다",
    ],
    bestMatch: {
      type: "INTJ",
      title: "독고다이 아키텍트 마스터",
      reason: "아이디어를 탄탄한 현실로 만들어주는 파트너예요.",
    },
    worstMatch: {
      type: "ISTJ",
      title: "팩트 체크 중심 QA 마스터",
      reason: "즉흥성과 원칙주의가 충돌하기 쉬워요.",
    },
  },
  ISTJ: {
    type: "ISTJ",
    title: "팩트 체크 중심 QA 마스터",
    tagline: "제 눈에 버그가 걸렸습니다. 철두철미한 수문장",
    emoji: "🔍",
    traits: [
      "정해진 체크리스트와 테스트 케이스를 꼼꼼히 지킨다",
      "사소한 오차도 그냥 넘어가지 않는 꼼꼼함이 있다",
      "원칙과 프로세스를 지키는 것이 신뢰의 기본이라 믿는다",
    ],
    bestMatch: {
      type: "ESFP",
      title: "퍼포먼스 만렙 스타 마케터",
      reason: "원칙에 유쾌한 분위기를 더해주는 조합이에요.",
    },
    worstMatch: {
      type: "ENFP",
      title: "아이디어 폭발 스파크 기획자",
      reason: "즉흥적인 변경 요청에 스트레스를 받기 쉬워요.",
    },
  },
  ISFJ: {
    type: "ISFJ",
    title: "든든한 백업 요정 서비스 운영자",
    tagline: "이슈 발생? 제가 다 처리해 둘게요. 보이지 않는 영웅",
    emoji: "🛡️",
    traits: [
      "문제가 터지기 전에 미리 준비해두는 습관이 있다",
      "동료가 놓친 부분을 조용히 채워주는 세심함이 있다",
      "생색내지 않고 묵묵히 팀을 지원한다",
    ],
    bestMatch: {
      type: "ESTP",
      title: "위기 탈출 넘버원 소방수 개발자",
      reason: "든든한 지원과 순발력이 시너지를 내는 조합이에요.",
    },
    worstMatch: {
      type: "ENTP",
      title: "아이디어 뱅크 그로스 해커",
      reason: "잦은 변경 요청에 쉽게 지치기 쉬워요.",
    },
  },
  ESTJ: {
    type: "ESTJ",
    title: "폭풍 추진력의 PM 리더",
    tagline: "스프린트 지연은 없다. 철저한 일정과 실행력",
    emoji: "📊",
    traits: [
      "일정과 마일스톤을 칼같이 관리한다",
      "정해진 규칙과 프로세스로 팀을 체계적으로 운영한다",
      "결과로 증명하는 것을 가장 중요하게 생각한다",
    ],
    bestMatch: {
      type: "ISFP",
      title: "자유로운 영혼의 프론트엔드 아티스트",
      reason: "빡빡한 규율에 감성적인 여유를 더해주는 조합이에요.",
    },
    worstMatch: {
      type: "INFP",
      title: "유저 빙의 감성 UI 디자이너",
      reason: "강하게 밀어붙이는 방식에 부담을 느끼기 쉬워요.",
    },
  },
  ESFJ: {
    type: "ESFJ",
    title: "네트워킹 만렙 분위기 메이커",
    tagline: "팀원 간 불화 제로! 모두를 챙기는 마당발 올라운더",
    emoji: "🤝",
    traits: [
      "팀 회식과 행사를 앞장서서 기획한다",
      "동료의 경조사와 컨디션까지 챙기는 살가움이 있다",
      "갈등이 생기면 먼저 나서서 화해를 시도한다",
    ],
    bestMatch: {
      type: "ISTP",
      title: "조용한 백엔드 버그 킬러",
      reason: "사교성과 전문성이 균형을 이루는 조합이에요.",
    },
    worstMatch: {
      type: "INTP",
      title: "밤샘 분석 AI 연구원",
      reason: "사적인 교류가 부족해 서운함을 느끼기 쉬워요.",
    },
  },
  ISTP: {
    type: "ISTP",
    title: "조용한 백엔드 버그 킬러",
    tagline: "말은 필요 없다. 코드로 증명하는 실력파 엔지니어",
    emoji: "⚙️",
    traits: [
      "말보다 코드와 결과물로 실력을 증명한다",
      "문제가 생기면 침착하게 원인부터 파고든다",
      "불필요한 사내 정치나 잡담에는 관심이 없다",
    ],
    bestMatch: {
      type: "ESFJ",
      title: "네트워킹 만렙 분위기 메이커",
      reason: "무뚝뚝함을 살갑게 채워주는 친화력이 있어요.",
    },
    worstMatch: {
      type: "ENFJ",
      title: "팀의 성장을 이끄는 스크럼 마스터",
      reason: "잦은 감정 케어 요청이 부담스럽게 느껴져요.",
    },
  },
  ISFP: {
    type: "ISFP",
    title: "자유로운 영혼의 프론트엔드 아티스트",
    tagline: "화면 인터랙션은 예술이죠. 감각적인 개발자",
    emoji: "🎧",
    traits: [
      "픽셀 하나, 모션 하나에도 감각을 담아 작업한다",
      "자유로운 분위기에서 최고의 몰입을 발휘한다",
      "자신만의 작업 스타일과 속도를 존중받고 싶어한다",
    ],
    bestMatch: {
      type: "ESTJ",
      title: "폭풍 추진력의 PM 리더",
      reason: "자유로움에 방향을 잡아주는 든든한 조합이에요.",
    },
    worstMatch: {
      type: "ENTJ",
      title: "거침없는 빌드업 CPO",
      reason: "강한 압박에 위축되기 쉬워요.",
    },
  },
  ESTP: {
    type: "ESTP",
    title: "위기 탈출 넘버원 소방수 개발자",
    tagline: "라이브 서버 터졌다고요? 지금 당장 고칩니다",
    emoji: "🔥",
    traits: [
      "긴급 장애 상황에서 오히려 아드레날린이 솟는다",
      "이론보다 몸으로 부딪히며 배우는 실전파다",
      "빠른 판단과 행동으로 위기를 순식간에 해결한다",
    ],
    bestMatch: {
      type: "ISFJ",
      title: "든든한 백업 요정 서비스 운영자",
      reason: "순발력과 꼼꼼한 지원이 만나 시너지를 내요.",
    },
    worstMatch: {
      type: "INFJ",
      title: "비전 제시형 프로덕트 전략가",
      reason: "신중한 속도 차이에 답답함을 느끼기 쉬워요.",
    },
  },
  ESFP: {
    type: "ESFP",
    title: "퍼포먼스 만렙 스타 마케터",
    tagline: "우리 서비스 모르는 사람 없게 해 주세요. 바이럴 장인",
    emoji: "🎤",
    traits: [
      "트렌디한 콘텐츠와 밈으로 서비스를 알리는 데 진심이다",
      "사람들 앞에 서는 발표와 라이브 방송을 즐긴다",
      "분위기를 살리는 텐션으로 팀에 활력을 불어넣는다",
    ],
    bestMatch: {
      type: "ISTJ",
      title: "팩트 체크 중심 QA 마스터",
      reason: "텐션과 꼼꼼함이 완벽한 밸런스를 이루는 조합이에요.",
    },
    worstMatch: {
      type: "INTJ",
      title: "독고다이 아키텍트 마스터",
      reason: "계획적인 스타일에 답답함을 느끼기 쉬워요.",
    },
  },
};

export function getPersona(type: string): Persona | undefined {
  return PERSONAS[type as MbtiType];
}
