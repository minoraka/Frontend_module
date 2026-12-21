import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main>
      <h1>404. Страница не найдена</h1>
      <Link to="/" className="back">На главную</Link>
    </main>
  );
}
