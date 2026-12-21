import { Link } from "react-router-dom";
import styles from "./Card.module.css";

export default function ProductCard({ id, title, price, rating, image }) {
  return (
    <Link to={`/product/${id}`} className={styles.card}>
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p className={styles.price}>${price}</p>
      <p style={{ color: rating > 4.5 ? "green" : "orange" }}>★ {rating}</p>
    </Link>
  );
}
