import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const BASE_URL = "https://69185d8021a96359486fd01b.mockapi.io/movies";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  const fetchDetail = async () => {
    const res = await fetch(`${BASE_URL}/${id}`);
    const data = await res.json();

    if (!data || !data.title) {
      alert("해당 영화가 존재하지 않습니다.");
      navigate("/list");
      return;
    }
    setMovie(data);
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (!movie) return <div style={{ padding: 20 }}>로딩 중...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Detail</h1>
      <div className="div_list">
        <p>id: {movie.id}</p>
        <p>제목: {movie.title}</p>
        <p>감독: {movie.director}</p>
        <p>년도: {movie.year}</p>
        <p>평점: {movie.rating}</p>
      </div>

      <div style={{ marginTop: "10px" }}>
        <Link to="/list">
          <button>목록으로</button>
        </Link>
        <Link to={`/update/${movie.id}`}>
          <button>수정 페이지</button>
        </Link>
      </div>
    </div>
  );
}

export default DetailPage;
