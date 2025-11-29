import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://69185d8021a96359486fd01b.mockapi.io/movies";

function ListPage() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const fetchList = async () => {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    setMovies(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제할까요?")) return;
    await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    alert("삭제 완료");
    fetchList();
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie CRUD (List)</h1>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={fetchList}>새로고침</button>
        <button onClick={() => navigate("/create")}>+ 영화 추가</button>
      </div>

      <hr />

      {movies.map((m) => (
        <div className="div_list" key={m.id}>
          <strong>
            {m.id}. {m.title}
          </strong>{" "}
          / {m.director} ({m.year}) [{m.rating}]
          <div style={{ marginTop: "5px" }}>
            <Link to={`/detail/${m.id}`}>
              <button>상세 보기</button>
            </Link>
            <Link to={`/update/${m.id}`}>
              <button>수정 페이지</button>
            </Link>
            <button onClick={() => handleDelete(m.id)}>삭제</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ListPage;
