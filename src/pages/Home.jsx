import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div
            style={{
                textAlign: "center",
                padding: "60px",
            }}
        >
            <h1>📚 Our Book Club</h1>

            <p>
                Share your favorite books, discover new reads,
                and discuss reviews with other readers.
            </p>

            <br />

            <Link to="/create">
                <button>
                    Write a Review
                </button>
            </Link>

            <br /><br />

            <Link to="/gallery">
                <button>
                    Browse Reviews
                </button>
            </Link>
        </div>
    );
}