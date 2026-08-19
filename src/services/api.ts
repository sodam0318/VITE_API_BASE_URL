const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "VITE_API_BASE_URL이 설정되어 있지 않습니다. 로컬 또는 배포 환경변수를 확인해주세요."
  );
}

const headers = {
  Accept: "application/json",
  "ngrok-skip-browser-warning": "true",
};

async function handleResponse<T>(
  response: Response
): Promise<T> {
  if (!response.ok) {
    let errorBody;

    try {
      errorBody = await response.json();
    } catch {
      errorBody = {
        detail: {
          code: "UNKNOWN_ERROR",
          message: "서버 요청 중 오류가 발생했습니다.",
        },
      };
    }

    throw errorBody;
  }

  return response.json();
}

/* =========================
   Health
========================= */

export async function fetchHealthLive() {
  const response = await fetch(
    `${API_BASE_URL}/health/live`,
    {
      headers,
    }
  );

  return handleResponse<{
    status: string;
  }>(response);
}

export async function fetchHealthReady() {
  const response = await fetch(
    `${API_BASE_URL}/health/ready`,
    {
      headers,
    }
  );

  return handleResponse<{
    status: string;
    database: string;
  }>(response);
}

/* =========================
   Metadata
========================= */

export interface MetadataItem {
  industry: string;
  business_year: number;
}

export interface MetadataResponse {
  available_industry_years: MetadataItem[];
}

export async function fetchMetadata() {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/metadata`,
    {
      headers,
    }
  );

  return handleResponse<MetadataResponse>(
    response
  );
}

/* =========================
   Rankings
========================= */

export interface RankingCompany {
  company_id: string;
  company_name: string;
  total_score: string;
  rank: number;
  group: number;
  status: "주의" | "보통" | "양호";
}

export interface RankingsResponse {
  industry: string;
  business_year: number;
  dataset_version: string;
  sample_size: number;
  rankings: RankingCompany[];
}

export async function fetchRankings(
  industry: string,
  businessYear: number
) {
  const params = new URLSearchParams({
    industry,
    business_year: String(businessYear),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/v1/rankings?${params}`,
    {
      headers,
    }
  );

  return handleResponse<RankingsResponse>(
    response
  );
}

/* =========================
   Scorecard
========================= */

export interface ApiSource {
  document: string | null;
  page: number | null;
  url: string | null;
}

export interface ScorecardCategory {
  category_id:
    | "carbon_neutrality"
    | "pollution"
    | "social_contribution"
    | "industrial_safety";

  category_name: string;
  claim_topic: string;

  score: string;

  claim: string;

  matched_account: string | null;
  account_amount: string | null;
  account_unit: string | null;

  fact_check_comment: string | null;

  esg_source: ApiSource;
  financial_source: ApiSource;
}

export interface ScorecardResponse {
  company_id: string;
  company_name: string;

  industry: string;
  business_year: number;

  dataset_version: string;
  schema_version: string;
  pipeline_version: string;
  scoring_version: string;

  total_score: string;

  ranking: {
    rank: number;
    sample_size: number;
    group: number;
    status: "주의" | "보통" | "양호";
  };

  categories: ScorecardCategory[];
}

export async function fetchScorecard(
  companyId: string,
  businessYear: number
) {
  const params = new URLSearchParams({
    business_year: String(businessYear),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/v1/companies/${encodeURIComponent(
      companyId
    )}/scorecard?${params}`,
    {
      headers,
    }
  );

  return handleResponse<ScorecardResponse>(
    response
  );
}
