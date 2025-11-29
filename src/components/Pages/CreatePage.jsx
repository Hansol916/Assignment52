import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://69185d8021a96359486fd01b.mockapi.io/movies";

function CreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    director: "",
    year: "",
    rating: "",
  });

  const titleRef = useRef(null);
  const directorRef = useRef(null);
  const yearRef = useRef(null);
  const ratingRef = useRef(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    if (!form.title.trim()) {
      alert("제목을 입력하세요.");
      titleRef.current?.focus();
      return false;
    }
    if (!form.director.trim()) {
      alert("감독을 입력하세요.");
      directorRef.current?.focus();
      return false;
    }
    if (!form.year.trim()) {
      alert("개봉년도를 입력하세요.");
      yearRef.current?.focus();
      return false;
    }
    if (!form.rating.trim()) {
      alert("평점을 입력하세요.");
      ratingRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await fetch(BASE_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...form,
        year: Number(form.year),
        rating: Number(form.rating),
        createdAt: new Date().toISOString(),
      }),
    });

    alert("추가 완료");
    navigate("/list");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Create</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            ref={titleRef}
            placeholder="title"
            value={form.title}
            onChange={handleChange("title")}
          />
        </div>
        <div>
          <input
            ref={directorRef}
            placeholder="director"
            value={form.director}
            onChange={handleChange("director")}
          />
        </div>
        <div>
          <input
            ref={yearRef}
            type="number"
            placeholder="year"
            value={form.year}
            onChange={handleChange("year")}
          />
        </div>
        <div>
          <input
            ref={ratingRef}
            type="number"
            step="0.1"
            placeholder="rating"
            value={form.rating}
            onChange={handleChange("rating")}
          />
        </div>

        <button type="submit">저장</button>
        <Link to="/list">
          <button type="button">목록으로</button>
        </Link>
      </form>
    </div>
  );
}

export default CreatePage;
