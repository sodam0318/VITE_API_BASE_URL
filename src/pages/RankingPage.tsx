import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  fetchRankings,
  type RankingCompany,
} from "../services/api";

import "./RankingPage.css";

type TrendType = "up" | "same" | "down";

function RankingPage() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const companyName =
    searchParams.get("company_name") || "";

  const selectedIndustry =
    searchParams.get("industry") || "철강";

  const selectedYear = Number(
    searchParams.get("business_year") || "2024"
  );

  const [
    companies,
    setCompanies,
  ] = useState<RankingCompany[]>([]);

  const [
    sampleSize,
    setSampleSize,
  ] = useState(0);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  /*
    =========================
    실제 랭킹 API 호출
    =========================
  */
  useEffect(() => {
    async function loadRankings() {
      try {
        setLoading(true);
        setErrorMessage("");

        const data =
          await fetchRankings(
            selectedIndustry,
            selectedYear
          );

        setCompanies(
          data.rankings
        );

        setSampleSize(
          data.sample_size
        );
      } catch (error) {
        console.error(error);

        setErrorMessage(
          "랭킹 데이터를 불러오지 못했습니다."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRankings();
  }, [
    selectedIndustry,
    selectedYear,
  ]);

  /*
    =========================
    API 랭킹 순 정렬
    =========================
  */
  const rankingCompanies =
    useMemo(() => {
      return [...companies].sort(
        (a, b) =>
          Number(a.rank) -
          Number(b.rank)
      );
    }, [companies]);

  /*
    =========================
    임시 전년 대비 추세
    실제 데이터 아님
    =========================
  */
  const getTrend = (
    index: number
  ): TrendType => {
    const trends: TrendType[] = [
      "up",
      "same",
      "up",
      "down",
      "same",
      "up",
      "down",
      "same",
    ];

    return trends[index] ?? "same";
  };

  /*
    =========================
    추세 아이콘
    =========================
  */
  const renderTrend = (
    trend: TrendType
  ) => {
    if (trend === "up") {
      return (
        <span
          className="company-trend trend-up"
          title="전년 대비 상승"
        >
          ▲
        </span>
      );
    }

    if (trend === "down") {
      return (
        <span
          className="company-trend trend-down"
          title="전년 대비 하락"
        >
          ▼
        </span>
      );
    }

    return (
      <span
        className="company-trend trend-same"
        title="전년 대비 동일"
      >
        -
      </span>
    );
  };

  /*
    =========================
    검색 기업 찾기
    =========================
  */
  const searchedCompany =
    companyName
      ? rankingCompanies.find(
          (company) =>
            company.company_name
              .toLowerCase()
              .includes(
                companyName
                  .trim()
                  .toLowerCase()
              )
        )
      : undefined;

  const searchedCompanyIndex =
    searchedCompany
      ? rankingCompanies.findIndex(
          (company) =>
            company.company_id ===
            searchedCompany.company_id
        )
      : -1;

  const searchedCompanyRank =
    searchedCompany
      ? searchedCompany.rank
      : null;

  /*
    =========================
    상태 스타일
    =========================
  */
  const getStatusClass = (
    status:
      | "주의"
      | "보통"
      | "양호"
  ) => {
    if (status === "주의") {
      return "status-warning";
    }

    if (status === "보통") {
      return "status-normal";
    }

    return "status-good";
  };

  /*
    =========================
    상세 페이지 이동

    화면에서 계산한 랭킹 순위를
    상세 페이지에도 전달
    =========================
  */
  const goToCompany = (
    companyId: string,
    displayRank: number
  ) => {
    const params =
      new URLSearchParams({
        business_year:
          String(selectedYear),

        display_rank:
          String(displayRank),

        sample_size:
          String(
            sampleSize ||
              rankingCompanies.length
          ),
      });

    navigate(
      `/company/${encodeURIComponent(
        companyId
      )}?${params.toString()}`
    );
  };

  /*
    =========================
    Loading
    =========================
  */
  if (loading) {
    return (
      <main className="ranking-page">
        <section className="ranking-loading">
          랭킹 데이터를 불러오는 중입니다...
        </section>
      </main>
    );
  }

  /*
    =========================
    Error
    =========================
  */
  if (errorMessage) {
    return (
      <main className="ranking-page">
        <section className="ranking-no-result">
          <strong>
            데이터를 불러오지 못했습니다.
          </strong>

          <p>
            {errorMessage}
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="ranking-page">

      {/* =====================
          페이지 제목
      ===================== */}

      <section className="ranking-title-section">

        <span className="ranking-eyebrow">
          ESG COMPANY RANKING
        </span>

        <h1 className="ranking-main-title">
          기업 정합성 랭킹
        </h1>

        <p>
          ESG 주장과 재무제표의 대조 결과를
          점수가 높은 기업부터 보여줍니다.
        </p>

      </section>


      {/* =====================
          랭킹 요약
      ===================== */}

      <section className="ranking-summary">

        <span>
          {selectedIndustry}
          {" · "}
          {selectedYear}
          {" · "}
          총 {sampleSize}개사
        </span>

        <span className="ranking-summary-info">
          ⓘ 높은 점수부터 표시됩니다.
        </span>

      </section>


      {/* =====================
          검색한 기업
      ===================== */}

      {searchedCompany &&
        searchedCompanyRank && (

          <section className="searched-company-section">

            <p className="selected-company-label">
              선택 기업
            </p>

            <article
              className="rank-card rank-card-selected"
              onClick={() =>
                goToCompany(
                  searchedCompany.company_id,
                  searchedCompanyRank
                )
              }
            >

              <div className="rank-number selected-rank-number">
                {searchedCompanyRank}
              </div>


              <div className="rank-company-content">

                <div className="rank-company-title-row">

                  <h2>
                    {searchedCompany.company_name}
                  </h2>

                  {renderTrend(
                    getTrend(
                      searchedCompanyIndex
                    )
                  )}

                  <span className="selected-company-badge">
                    선택한 기업
                  </span>

                </div>


                <p className="rank-company-meta">
                  {selectedYear}
                  {" · "}
                  업종 내 {searchedCompanyRank}위
                </p>

              </div>


              <div className="rank-score-area">

                <strong>
                  {Number(
                    searchedCompany.total_score
                  ).toFixed(0)}
                  점
                </strong>

                <div className="rank-score-bar">

                  <div
                    className="rank-score-fill"
                    style={{
                      width: `${Number(
                        searchedCompany.total_score
                      )}%`,
                    }}
                  />

                </div>

              </div>


              <span
                className={`rank-status ${getStatusClass(
                  searchedCompany.status
                )}`}
              >
                {searchedCompany.status}
              </span>

            </article>

          </section>
        )}


      {/* =====================
          검색 결과 없음
      ===================== */}

      {companyName &&
        !searchedCompany && (

          <section className="ranking-no-result">

            <strong>
              "{companyName}"
            </strong>

            은(는) 현재 분석 대상 기업에
            포함되어 있지 않습니다.

          </section>
        )}


      {/* =====================
          구분선
      ===================== */}

      {searchedCompany && (

        <div className="ranking-divider">
          <span>
            전체 랭킹
          </span>
        </div>

      )}


      {/* =====================
          전체 랭킹
      ===================== */}

      <section className="rank-list">

        {rankingCompanies.map(
          (company, index) => {

            const displayRank =
              company.rank;

            const isSearchedCompany =
              searchedCompany?.company_id ===
              company.company_id;

            const trend =
              getTrend(index);

            return (
              <article
                key={
                  company.company_id
                }
                className={`rank-card ${
                  isSearchedCompany
                    ? "rank-card-highlight"
                    : ""
                }`}
                onClick={() =>
                  goToCompany(
                    company.company_id,
                    displayRank
                  )
                }
              >

                <div className="rank-number">
                  {displayRank}
                </div>


                <div className="rank-company-content">

                  <div className="rank-company-title-row">

                    <h2>
                      {company.company_name}
                    </h2>

                    {renderTrend(
                      trend
                    )}

                    {isSearchedCompany && (
                      <span className="selected-company-badge">
                        선택한 기업
                      </span>
                    )}

                  </div>


                  <p className="rank-company-meta">
                    {selectedYear}
                    {" · "}
                    업종 내 {displayRank}위
                  </p>

                </div>


                <div className="rank-score-area">

                  <strong>
                    {Number(
                      company.total_score
                    ).toFixed(0)}
                    점
                  </strong>


                  <div className="rank-score-bar">

                    <div
                      className="rank-score-fill"
                      style={{
                        width: `${Number(
                          company.total_score
                        )}%`,
                      }}
                    />

                  </div>

                </div>


                <span
                  className={`rank-status ${getStatusClass(
                    company.status
                  )}`}
                >
                  {company.status}
                </span>

              </article>
            );
          }
        )}

      </section>

    </main>
  );
}

export default RankingPage;
