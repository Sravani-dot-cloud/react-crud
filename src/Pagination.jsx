import data from "./data.js";
import { useState } from "react";

const Pagination = () => {
  const recordsPerPage = 10;
  const totalPages = Math.ceil(data.length / recordsPerPage);
  const [page, setPage] = useState(1);

  function getRecords() {
    const firstIndex = (page - 1) * recordsPerPage;
    const lastIndex = firstIndex + recordsPerPage;
    return data.slice(firstIndex, lastIndex);
  }

  const prev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const next = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <>
      <h2>Page {page} of {totalPages}</h2>
      {getRecords().map((res) => (
        <p key={res.id}>
          {res.id}. {res.name} — {res.city}
        </p>
      ))}
      <div>
        <button onClick={prev} disabled={page === 1}>
          Prev
        </button>
        <button onClick={next} disabled={page === totalPages} >
          Next
        </button>
      </div>
    </>
  );
};

export default Pagination;
