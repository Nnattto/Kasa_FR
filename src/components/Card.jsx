import { Link } from "react-router";

function Card ({ id, title, cover }) {
    return (
        <Link to={`/logement/${id}`} className="card">
            <img src={cover} alt="" />
            <h2>{title}</h2>
        </Link>
    );
}
export default Card