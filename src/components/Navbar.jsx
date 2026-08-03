import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav style={{ marginBottom: "20px" }}>
            <Link to="/">
                <button>Home</button>
            </Link>

            <Link to="/create">
                <button>reviews</button>
            </Link>

            <Link to="/gallery">
                <button>Gallery</button>
            </Link>
        </nav>
    );
}