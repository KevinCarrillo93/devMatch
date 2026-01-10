import { useState, useEffect } from "react";
import { Pagination } from "../components/Pagination.jsx";
import { SearchFormSection } from "../components/SearchFormSection.jsx";
import { JobListings } from "../components/JobListings.jsx";
import Spinner from "../components/Spinner.jsx";
import { useSearchParams } from "react-router";

const RESULTS_PER_PAGE = 4;

const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => {
    return {
      technology: searchParams.get("technology") || "",
      location: searchParams.get("location") || "",
      experienceLevel: searchParams.get("experienceLevel") || "",
    };
  });

  const [textToFilter, setTextToFilter] = useState(
    () => searchParams.get("text") || ""
  );

  const [currentPage, setCurrentPage] = useState(
    () => Number(searchParams.get("page")) || 1
  );

  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const showClearFiltersButton = Object.values(filters).some((value) => value);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);

        if (textToFilter) setSearchParams("text", textToFilter);
        if (filters.technology)
          setSearchParams("technology", filters.technology);
        if (filters.location) setSearchParams("type", filters.location);
        if (filters.experienceLevel)
          setSearchParams("level", filters.experienceLevel);

        const offset = (currentPage - 1) * RESULTS_PER_PAGE;
        setSearchParams("offset", offset);
        setSearchParams("limit", RESULTS_PER_PAGE);

        const response = await fetch(
          `https://jscamp-api.vercel.app/api/jobs?${searchParams}`
        );
        const json = await response.json();
        setJobs(json.data);
        setTotal(json.total);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [filters, textToFilter, currentPage]);

  useEffect(() => {
    setSearchParams((params) => {
      if (textToFilter) params.set("text", textToFilter);
      if (filters.technology) params.set("technology", filters.technology);
      if (filters.location) params.set("type", filters.location);
      if (filters.experienceLevel) params.set("level", filters.experienceLevel);

      if (currentPage > 1) params.set("page", currentPage);
      return params;
    });
  }, [filters, textToFilter, currentPage, setSearchParams]);

  const totalPages = Math.ceil(total / RESULTS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearch = (filters) => {
    setFilters(filters);
    setCurrentPage(1);
  };

  const handleTextFilter = (newTextToFilter) => {
    setTextToFilter(newTextToFilter);
    setCurrentPage(1);
  };

  return {
    loading,
    filters,
    jobs,
    total,
    totalPages,
    textToFilter,
    currentPage,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    showClearFiltersButton,
  };
};

export default function SearchPage() {
  const {
    jobs,
    total,
    filters,
    loading,
    totalPages,
    textToFilter,
    currentPage,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    showClearFiltersButton,
  } = useFilters();

  return (
    <>
      <main>
        <SearchFormSection
          initialText={textToFilter}
          onSearch={handleSearch}
          onTextFilter={handleTextFilter}
          clearFiltersButton={showClearFiltersButton}
          filters={filters}
        />

        <section
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h2 style={{ textAlign: "center" }}>
            Resultados de busqueda: {total}
          </h2>
          {loading ? <Spinner /> : <JobListings jobs={jobs} />}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>
      </main>
    </>
  );
}
