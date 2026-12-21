import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => setItems(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["all", ...new Set(items.map((item) => item.category))];
  const visible =
    category === "all" ? items : items.filter((item) => item.category === category);

  return (
    <main>
      <h1>Каталог световых приборов</h1>
      {loading ? (
        <p>Загрузка...</p>
      ) : error ? (
        <p>Не удалось получить данные. Запустите json-server на порту 3001.</p>
      ) : (
        <>
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={c === category ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c === "all" ? "Все" : c}
              </button>
            ))}
          </div>
          <div className="grid">
            {visible.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
