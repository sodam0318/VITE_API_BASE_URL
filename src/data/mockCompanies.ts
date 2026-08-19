export interface Source {
  document_name: string;
  url: string;
}

export interface EsgSource extends Source {
  page: number;
}

export interface FinancialSource extends Source {
  account_name: string;
  note_number: string;
}

export interface Category {
  category_id: string;
  category_name: string;

  score: number;
  category_bottom_percent: number;

  is_reflected: boolean;

  claim: string;

  matched_account: string;
  account_amount: number;
  account_unit: string;

  fact_check_comment: string;

  esg_source: EsgSource;
  financial_source: FinancialSource;
}

export interface Company {
  company_id: number;
  company_name: string;

  industry: string;
  business_year: number;

  total_score: number;

  status: "주의" | "보통" | "양호";

  industry_percentile: number;

  unreflected_count: number;

  categories: Category[];
}

const mockCompanies: Company[] = [
  {
    company_id: 1,
    company_name: "A 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 32,
    status: "주의",

    industry_percentile: 100,

    unreflected_count: 2,

    categories: [
      {
        category_id: "carbon_neutrality",
        category_name: "탄소중립",

        score: 28,
        category_bottom_percent: 18,

        is_reflected: false,

        claim:
          "2030년까지 온실가스 배출량 감축을 추진하고 탄소중립 달성을 위한 친환경 설비 투자를 확대하고 있습니다.",

        matched_account: "환경 관련 충당부채",

        account_amount: 1200000000,
        account_unit: "KRW",

        fact_check_comment:
          "탄소중립 관련 목표와 활동이 ESG 보고서에 제시되어 있으나 실제 재무적 반영 수준을 함께 확인할 필요가 있습니다.",

        esg_source: {
          document_name: "2024 지속가능경영보고서",
          page: 21,
          url: "https://example.com/esg-report",
        },

        financial_source: {
          document_name: "2024 사업보고서",
          account_name: "환경 관련 충당부채",
          note_number: "재무제표 주석 22",
          url: "https://example.com/financial-report",
        },
      },

      {
        category_id: "pollutants",
        category_name: "오염물질",

        score: 20,
        category_bottom_percent: 10,

        is_reflected: false,

        claim:
          "대기 및 수질 오염물질 저감을 위한 설비 개선과 배출량 관리를 지속적으로 추진하고 있습니다.",

        matched_account: "환경정화비용",

        account_amount: 0,
        account_unit: "KRW",

        fact_check_comment:
          "오염물질 저감 활동은 ESG 보고서에서 확인되지만 대응되는 재무 항목은 추가 확인이 필요합니다.",

        esg_source: {
          document_name: "2024 지속가능경영보고서",
          page: 35,
          url: "https://example.com/esg-report",
        },

        financial_source: {
          document_name: "2024 사업보고서",
          account_name: "환경정화비용",
          note_number: "재무제표 주석 24",
          url: "https://example.com/financial-report",
        },
      },

      {
        category_id: "social_contribution",
        category_name: "사회공헌",

        score: 38,
        category_bottom_percent: 35,

        is_reflected: true,

        claim:
          "지역사회와의 상생을 위해 다양한 사회공헌 활동을 추진하고 있습니다.",

        matched_account: "기부금",

        account_amount: 500000000,
        account_unit: "KRW",

        fact_check_comment:
          "사회공헌 관련 지출 계정이 확인되며 ESG 보고서의 주장과 실제 재무적 반영 수준을 함께 참고할 수 있습니다.",

        esg_source: {
          document_name: "2024 지속가능경영보고서",
          page: 82,
          url: "https://example.com/esg-report",
        },

        financial_source: {
          document_name: "2024 사업보고서",
          account_name: "기부금",
          note_number: "재무제표 주석 28",
          url: "https://example.com/financial-report",
        },
      },

      {
        category_id: "industrial_safety",
        category_name: "산업안전",

        score: 35,
        category_bottom_percent: 27,

        is_reflected: true,

        claim:
          "안전한 사업장 조성을 위해 안전관리 투자를 지속적으로 확대하고 있습니다.",

        matched_account: "안전관리비",

        account_amount: 720000000,
        account_unit: "KRW",

        fact_check_comment:
          "산업안전 관련 재무계정이 확인되지만 ESG 보고서에서 제시한 활동과 실제 재무 반영 수준에 대한 추가 확인이 필요합니다.",

        esg_source: {
          document_name: "2024 지속가능경영보고서",
          page: 94,
          url: "https://example.com/esg-report",
        },

        financial_source: {
          document_name: "2024 사업보고서",
          account_name: "안전관리비",
          note_number: "재무제표 주석 31",
          url: "https://example.com/financial-report",
        },
      },
    ],
  },

  {
    company_id: 2,
    company_name: "B 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 41,
    status: "주의",

    industry_percentile: 85,

    unreflected_count: 2,

    categories: [],
  },

  {
    company_id: 3,
    company_name: "C 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 49,
    status: "보통",

    industry_percentile: 70,

    unreflected_count: 1,

    categories: [],
  },

  {
    company_id: 4,
    company_name: "D 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 56,
    status: "보통",

    industry_percentile: 55,

    unreflected_count: 1,

    categories: [],
  },

  {
    company_id: 5,
    company_name: "E 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 63,
    status: "보통",

    industry_percentile: 45,

    unreflected_count: 0,

    categories: [],
  },

  {
    company_id: 6,
    company_name: "F 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 71,
    status: "양호",

    industry_percentile: 30,

    unreflected_count: 0,

    categories: [],
  },

  {
    company_id: 7,
    company_name: "G 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 78,
    status: "양호",

    industry_percentile: 15,

    unreflected_count: 0,

    categories: [],
  },

  {
    company_id: 8,
    company_name: "H 철강",
    industry: "철강",
    business_year: 2024,

    total_score: 84,
    status: "양호",

    industry_percentile: 1,

    unreflected_count: 0,

    categories: [],
  },
];

export default mockCompanies;