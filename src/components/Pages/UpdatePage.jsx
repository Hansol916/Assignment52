// src/components/Pages/UpdatePage.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const BASE_URL = "https://69185d8021a96359486fd01b.mockapi.io/movies";

function UpdatePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    director: "",
    year: "",
    rating: "",
  });

  const [loaded, setLoaded] = useState(false);
  const [changeCount, setChangeCount] = useState(0);

  const titleRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`${BASE_URL}/${id}`);
      const data = await res.json();

      if (!data || !data.title) {
        alert("해당 영화가 존재하지 않습니다.");
        navigate("/list");
        return;
      }

      setForm({
        title: data.title || "",
        director: data.director || "",
        year: data.year || "",
        rating: data.rating || "",
      });
      setLoaded(true);

      titleRef.current?.focus();
    };

    fetchData();
  }, [id]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setChangeCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (!loaded) return;

    if (!form.title.trim()) {
      titleRef.current?.focus();
      return;
    }

    const updateItem = async () => {
      await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          year: Number(form.year),
          rating: Number(form.rating),
        }),
      });
    };

    updateItem();
  }, [form, loaded, id]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Update</h1>

      <p>현재 id: {id}</p>
      <p>페이지 로딩 이후 총 수정 횟수: {changeCount} 회</p>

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
          placeholder="director"
          value={form.director}
          onChange={handleChange("director")}
        />
      </div>
      <div>
        <input
          type="number"
          placeholder="year"
          value={form.year}
          onChange={handleChange("year")}
        />
      </div>
      <div>
        <input
          type="number"
          step="0.1"
          placeholder="rating"
          value={form.rating}
          onChange={handleChange("rating")}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <Link to="/list">
          <button>목록으로</button>
        </Link>
        <Link to={`/detail/${id}`}>
          <button>상세 보기</button>
        </Link>
      </div>
    </div>
  );
}

export default UpdatePage;
