import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import {
  fetchScorecard,
  type ScorecardResponse,
} from "../services/api";

import "./CompanyDetailPage.css";

function CompanyDetailPage() {
  const { company_id } = useParams();

  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const businessYear = Number(
    searchParams.get("business_year") || "2024"
  );

  const displayRank = Number(
    searchParams.get("display_rank") || "0"
  );

  const displaySampleSize = Number(
    searchParams.get("sample_size") || "0"
  );

  const [company, setCompany] =
    useState<ScorecardResponse | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  /*
    처음 페이지에 들어왔을 때
    모든 카테고리를 접힌 상태로 시작
  */
  const [
    openCategoryId,
    setOpenCategoryId,
  ] = useState<string | null>(
    null
  );

  useEffect(() => {
    async function loadScorecard() {
      if (!company_id) {
        setErrorMessage(
          "기업 정보가 올바르지 않습니다."
        );

        setLoading(false);

        return;
      }

      try {
        setLoading(true);
        setErrorMessage("");

        const data =
          await fetchScorecard(
            company_id,
            businessYear
          );

        setCompany(data);

        /*
          중요:
          기존에는 여기에서 첫 번째 카테고리를
          자동으로 열었지만 제거함.

          따라서 처음 진입할 때
          모든 카테고리가 접혀 있음.
        */
        setOpenCategoryId(null);
      } catch (error) {
        console.error(error);

        let message =
          "기업 분석 데이터를 불러오지 못했습니다.";

        if (
          typeof error === "object" &&
          error !== null &&
          "detail" in error
        ) {
          const detail = (
            error as {
              detail?: {
                message?: string;
              };
            }
          ).detail;

          if (detail?.message) {
            message =
              detail.message;
          }
        }

        setErrorMessage(
          message
        );
      } finally {
        setLoading(false);
      }
    }

    loadScorecard();
  }, [
    company_id,
    businessYear,
  ]);

  /*
    카테고리 열기 / 닫기
  */
  const toggleCategory = (
    categoryId: string
  ) => {
    setOpenCategoryId(
      (current) =>
        current === categoryId
          ? null
          : categoryId
    );
  };

  /*
    카테고리별 아이콘
  */
  const getCategoryIcon = (
    categoryId: string
  ) => {
    if (
      categoryId ===
      "carbon_neutrality"
    ) {
      return "♻️";
    }

    if (
      categoryId ===
      "pollution"
    ) {
      return "🏭";
    }

    if (
      categoryId ===
      "social_contribution"
    ) {
      return "👥";
    }

    if (
      categoryId ===
      "industrial_safety"
    ) {
      return "🦺";
    }

    return "•";
  };

  /*
    로딩
  */
  if (loading) {
    return (
      <main className="detail-page">
        <section className="detail-empty-card">
          <strong>
            기업 분석 데이터를
            불러오는 중입니다.
          </strong>

          <p>
            잠시만 기다려주세요.
          </p>
        </section>
      </main>
    );
  }

  /*
    오류
  */
  if (
    errorMessage ||
    !company
  ) {
    return (
      <main className="detail-page">
        <button
          type="button"
          className="detail-back-button"
          onClick={() =>
            navigate(-1)
          }
        >
          ← 랭킹으로 돌아가기
        </button>

        <section className="detail-empty-card">
          <strong>
            데이터를 불러오지
            못했습니다.
          </strong>

          <p>
            {errorMessage}
          </p>
        </section>
      </main>
    );
  }

  /*
    랭킹 페이지에서 넘어온 순위가 있으면
    프론트에서 계산된 순위를 사용.

    URL을 직접 입력한 경우에는
    백엔드 ranking 값을 사용.
  */
  const finalRank =
    displayRank > 0
      ? displayRank
      : company.ranking.rank;

  const finalSampleSize =
    displaySampleSize > 0
      ? displaySampleSize
      : company.ranking.sample_size;

  return (
    <main className="detail-page">

      {/* 뒤로가기 */}
      <button
        type="button"
        className="detail-back-button"
        onClick={() =>
          navigate(-1)
        }
      >
        ← 랭킹으로 돌아가기
      </button>


      {/* =====================
          기업 요약
      ===================== */}

      <section className="company-summary-card">

        <div className="company-summary-name">
          <h1>
            {company.company_name}
          </h1>

          <p>
            {company.industry} ·{" "}
            {company.business_year}
          </p>
        </div>


        <div className="company-summary-metrics">

          {/* 종합 점수 */}
          <div className="summary-metric">
            <span>
              종합 정합성 점수
            </span>

            <strong>
              {Number(
                company.total_score
              ).toFixed(0)}

              <small>
                /100
              </small>
            </strong>
          </div>


          <div className="summary-divider" />


          {/* 업종 내 순위 */}
          <div className="summary-metric">
            <span>
              업종 내 순위
            </span>

            <strong className="summary-rank">
              {finalRank}위

              <small>
                {" "}
                / {finalSampleSize}개사
              </small>
            </strong>
          </div>


          <div className="summary-divider" />


          {/* 구간 */}
          <div className="summary-metric">
            <span>
              구간
            </span>

            <strong
              className={`summary-status summary-status-${company.ranking.status}`}
            >
              {company.ranking.status}
            </strong>
          </div>

        </div>

      </section>


      {/* =====================
          스코어카드 제목
      ===================== */}

      <div className="scorecard-heading">
        <h2>
          스코어카드
        </h2>

        <p>
          관심 있는 항목을
          열어 근거를 확인하세요.
        </p>
      </div>


      {/* =====================
          카테고리
      ===================== */}

      {company.categories.length === 0 ? (
        <section className="detail-empty-card">
          <strong>
            분석 데이터가 없습니다.
          </strong>

          <p>
            해당 기업의 카테고리별
            분석 결과가 없습니다.
          </p>
        </section>
      ) : (
        <section className="scorecard-list">

          {company.categories.map(
            (category) => {
              const isOpen =
                openCategoryId ===
                category.category_id;

              const score =
                Number(
                  category.score
                );

              return (
                <article
                  key={
                    category.category_id
                  }
                  className={`scorecard-item ${
                    isOpen
                      ? "scorecard-item-open"
                      : ""
                  }`}
                >

                  {/* =====================
                      접힌 카드
                  ===================== */}

                  <button
                    type="button"
                    className="scorecard-summary"
                    onClick={() =>
                      toggleCategory(
                        category.category_id
                      )
                    }
                  >

                    <div className="scorecard-title">

                      <span className="scorecard-icon">
                        {getCategoryIcon(
                          category.category_id
                        )}
                      </span>


                      <div>
                        <strong>
                          {
                            category.category_name
                          }
                        </strong>

                        {!category.matched_account && (
                          <span className="not-reflected-badge">
                            재무계정 미확인
                          </span>
                        )}
                      </div>

                    </div>


                    <div className="scorecard-right">

                      <strong className="scorecard-score">
                        {score.toFixed(0)}

                        <small>
                          /100
                        </small>
                      </strong>


                      <span className="scorecard-arrow">
                        {isOpen
                          ? "⌃"
                          : "⌄"}
                      </span>

                    </div>

                  </button>


                  {/* =====================
                      펼친 내용
                  ===================== */}

                  {isOpen && (
                    <div className="scorecard-detail">

                      {/* 점수 바 */}
                      <div className="category-progress">
                        <div
                          className="category-progress-fill"
                          style={{
                            width: `${score}%`,
                          }}
                        />
                      </div>


                      {/* ESG / 재무 근거 */}
                      <div className="evidence-columns">

                        {/* ESG 주장 */}
                        <section className="evidence-section">

                          <p className="evidence-title">
                            ESG 보고서 주장
                          </p>

                          <p className="evidence-main-text">
                            {
                              category.claim
                            }
                          </p>

                          <p className="evidence-source-text">

                            {category.esg_source
                              .document ??
                              "문서 정보 없음"}

                            {category.esg_source
                              .page !== null &&
                              ` · p.${category.esg_source.page}`}

                          </p>

                        </section>


                        {/* 재무제표 근거 */}
                        <section className="evidence-section">

                          <p className="evidence-title">
                            재무제표 근거
                          </p>


                          {category.matched_account ? (
                            <>

                              <div className="financial-account-row">

                                <p className="evidence-main-text">
                                  {
                                    category.matched_account
                                  }
                                </p>


                                {category
                                  .financial_source
                                  .page !==
                                  null && (
                                  <span className="financial-note">
                                    재무제표 p.
                                    {
                                      category
                                        .financial_source
                                        .page
                                    }
                                  </span>
                                )}

                              </div>


                              {category.account_amount !==
                                null && (
                                <p className="financial-amount">

                                  {Number(
                                    category.account_amount
                                  ).toLocaleString(
                                    "ko-KR"
                                  )}{" "}

                                  {category.account_unit ??
                                    ""}

                                </p>
                              )}

                            </>
                          ) : (
                            <p className="evidence-main-text">
                              연결된 재무계정을
                              확인할 수 없습니다.
                            </p>
                          )}


                          <p className="evidence-source-text">

                            {category
                              .financial_source
                              .document ??
                              "문서 정보 없음"}

                          </p>

                        </section>

                      </div>


                      {/* =====================
                          AI 팩트체크
                      ===================== */}

                      <section className="factcheck-section">

                        <p className="factcheck-label">
                          AI 팩트체크
                        </p>

                        <p>
                          {category.fact_check_comment ??
                            "팩트체크 내용이 없습니다."}
                        </p>

                      </section>


                      {/* =====================
                          원문 출처
                      ===================== */}

                      <div className="scorecard-links">

                        {category
                          .esg_source
                          .url && (
                          <a
                            href={
                              category
                                .esg_source
                                .url
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            ESG 보고서

                            {category
                              .esg_source
                              .page !==
                              null &&
                              ` p.${category.esg_source.page}`}

                            {" ↗"}
                          </a>
                        )}


                        {category
                          .financial_source
                          .url && (
                          <a
                            href={
                              category
                                .financial_source
                                .url
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            사업보고서

                            {category
                              .financial_source
                              .page !==
                              null &&
                              ` p.${category.financial_source.page}`}

                            {" ↗"}
                          </a>
                        )}

                      </div>

                    </div>
                  )}

                </article>
              );
            }
          )}

        </section>
      )}

    </main>
  );
}

export default CompanyDetailPage;