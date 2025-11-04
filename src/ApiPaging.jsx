import { useState, useEffect } from "react";

const ApiPaging = () => {
  const [data, setData] = useState([]);     // to store all posts
  const [page, setPage] = useState(1);      // current page number
  const recordsPerPage = 10;                // records per page

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  const totalPages = Math.ceil(data.length / recordsPerPage);

  // ✅ Correct slicing logic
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
      <h3>Page {page} of {totalPages}</h3>

      {getRecords().map((res) => (
        <p key={res.id}>{res.title}</p>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button onClick={prev} disabled={page === 1}>
          Prev
        </button>
        <button
          onClick={next}
          disabled={page === totalPages}
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default ApiPaging;
