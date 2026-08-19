import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  FileCheck2,
  ScanSearch,
  Search,
} from "lucide-react";

import {
  fetchMetadata,
  type MetadataItem,
} from "../services/api";

import "./SearchPage.css";

function SearchPage() {
  const navigate = useNavigate();

  const [metadata, setMetadata] =
    useState<MetadataItem[]>([]);

  const [companyName, setCompanyName] =
    useState("");

  const [industry, setIndustry] =
    useState("");

  const [businessYear, setBusinessYear] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function loadMetadata() {
      try {
        setLoading(true);

        const data = await fetchMetadata();

        setMetadata(
          data.available_industry_years
        );
      } catch (error) {
        console.error(
          "metadata 불러오기 실패:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadMetadata();
  }, []);

  const industries = useMemo(() => {
    const apiIndustries = metadata.map(
      (item) => item.industry
    );

    return Array.from(
      new Set([
        "철강",
        ...apiIndustries,
      ])
    );
  }, [metadata]);

  const years = useMemo(() => {
    const filteredMetadata = industry
      ? metadata.filter(
          (item) =>
            item.industry === industry
        )
      : metadata;

    const apiYears = filteredMetadata.map(
      (item) => item.business_year
    );

    return Array.from(
      new Set([
        2024,
        ...apiYears,
      ])
    ).sort(
      (a, b) => b - a
    );
  }, [metadata, industry]);

  const handleSearch = () => {
    const finalIndustry =
      industry ||
      metadata[0]?.industry ||
      "철강";

    const finalYear =
      businessYear ||
      String(
        metadata.find(
          (item) =>
            item.industry === finalIndustry
        )?.business_year ??
          metadata[0]?.business_year ??
          2024
      );

    const params =
      new URLSearchParams();

    params.set(
      "industry",
      finalIndustry
    );

    params.set(
      "business_year",
      finalYear
    );

    if (companyName.trim()) {
      params.set(
        "company_name",
        companyName.trim()
      );
    }

    navigate(
      `/ranking?${params.toString()}`
    );
  };

  return (
    <main className="search-page">
      <section className="search-content">
        <div className="hero-section">

          {/* 왼쪽 */}
          <div className="hero-copy">
            <span className="search-eyebrow">
              ESG × FINANCIAL DATA
            </span>

            <h1>
              ESG 보고서의 말,
              <br />

              <span>
                숫자로 검증하세요.
              </span>
            </h1>

            <p className="hero-description">
              기업의 ESG 주장과 실제 재무 데이터를
              <br />
              대조해 정합성 점수와 근거를
              한 화면에서 확인합니다.
            </p>
          </div>

          {/* 오른쪽 검색 카드 */}
          <section className="search-panel">
            <div className="search-panel-heading">
              <div>
                <span className="search-panel-kicker">
                  COMPANY ANALYSIS
                </span>

                <h2>
                  기업 ESG 정합성 분석
                </h2>
              </div>

              <span className="live-badge">
                <span className="live-dot" />
                LIVE DATA
              </span>
            </div>

            <div className="search-form">

              {/* 기업명 */}
              <div className="search-field">
                <label htmlFor="company-name">
                  기업명
                </label>

                <div className="company-input-wrapper">
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    placeholder="예: 세아제강, 현대제철"
                    disabled={loading}
                    onChange={(event) =>
                      setCompanyName(
                        event.target.value
                      )
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key ===
                        "Enter"
                      ) {
                        handleSearch();
                      }
                    }}
                  />

                  <Search
                    className="company-search-icon"
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>
              </div>

              {/* 업종 + 연도 */}
              <div className="search-filter-row">

                {/* 업종 */}
                <div className="search-field">
                  <label htmlFor="industry">
                    업종
                  </label>

                  <div className="filter-select-wrapper">
                    <Building2
                      className="filter-select-icon"
                      size={21}
                      strokeWidth={1.8}
                    />

                    <select
                      id="industry"
                      value={industry}
                      onChange={(event) => {
                        setIndustry(
                          event.target.value
                        );
                        setBusinessYear("");
                      }}
                    >
                      <option value="">
                        업종 선택
                      </option>

                      {industries.map(
                        (item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        )
                      )}

                      <option disabled>
                        화학 (준비 중)
                      </option>

                      <option disabled>
                        금융 (준비 중)
                      </option>

                      <option disabled>
                        통신 (준비 중)
                      </option>

                      <option disabled>
                        전기전자 (준비 중)
                      </option>
                    </select>
                  </div>
                </div>

                {/* 사업연도 */}
                <div className="search-field">
                  <label htmlFor="business-year">
                    사업연도
                  </label>

                  <div className="filter-select-wrapper">
                    <CalendarDays
                      className="filter-select-icon"
                      size={21}
                      strokeWidth={1.8}
                    />

                    <select
                      id="business-year"
                      value={businessYear}
                      onChange={(event) =>
                        setBusinessYear(
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        연도 선택
                      </option>

                      {years.map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* 버튼 */}
              <button
                type="button"
                className="search-button"
                onClick={handleSearch}
                disabled={loading}
              >
                분석 결과 보기

                <ArrowRight
                  size={23}
                  strokeWidth={1.8}
                />
              </button>

            </div>
          </section>
        </div>

        {/* 하단 기능 카드 */}
        <section className="feature-section">

          <article className="feature-card">
            <div className="feature-icon">
              <ScanSearch
                size={31}
                strokeWidth={1.7}
              />
            </div>

            <div>
              <h3>
                주장과 계정 대조
              </h3>

              <p>
                ESG 보고서 주장과
                <br />
                재무제표 계정을 매칭합니다.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon">
              <ChartNoAxesColumnIncreasing
                size={31}
                strokeWidth={1.7}
              />
            </div>

            <div>
              <h3>
                정합성 점수 · 랭킹
              </h3>

              <p>
                0~100점 정수화 및
                <br />
                업종 내 순위를 제공합니다.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon">
              <FileCheck2
                size={31}
                strokeWidth={1.7}
              />
            </div>

            <div>
              <h3>
                근거 스코어카드
              </h3>

              <p>
                대응 계정과 산출 근거를
                <br />
                투명하게 공개합니다.
              </p>
            </div>
          </article>

        </section>
      </section>
    </main>
  );
}

export default SearchPage;
