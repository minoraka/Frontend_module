import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function Product() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/products/${id}`)
      .then((res) => setItem(res.data))
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main>
      <Link to="/" className="back">Назад</Link>
      {loading ? (
        <p>Загрузка...</p>
      ) : !item ? (
        <p>Не удалось загрузить товар.</p>
      ) : (
        <div className="product">
          <img src={item.image} alt={item.title} />
          <div>
            <h1>{item.title}</h1>
            <h2>${item.price}</h2>
            <p style={{ color: item.rating > 4.5 ? "green" : "orange" }}>★ {item.rating}</p>
            <p style={{ color: item.inStock ? "green" : "red" }}>
              {item.inStock ? "В наличии" : "Нет в наличии"}
            </p>
            <p>{item.description}</p>
          </div>
        </div>
      )}
    </main>
  );
}
