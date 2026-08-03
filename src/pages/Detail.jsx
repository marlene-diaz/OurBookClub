import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";

export default function Detail() {
    const { id } = useParams();

    const [review, setReview] = useState(null);

    useEffect(() => {
        getReview();
    }, []);

    async function getReview() {
        const { data, error } = await supabase
            .from("reviews")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error(error);
            return;
        }

        setReview(data);
    }

    if (!review) return <p>Loading...</p>;

    return (
        <div style={{ padding: "20px" }}>
            <Navbar />

            <h1>{review.title}</h1>

            <p>
                <strong>Posted:</strong>{" "}
                {new Date(review.created_at).toLocaleString()}
            </p>

            {review.image_url && (
                <img
                    src={review.image_url}
                    alt={review.title}
                    style={{
                        width: "250px",
                        borderRadius: "10px",
                        marginBottom: "20px",
                    }}
                />
            )}

            <h3>Review</h3>

            <p>{review.content}</p>

            <p>👍 {review.upvotes} Upvotes</p>

            <br />

            <Link to={`/edit/${review.id}`}>
                <button>Edit Review</button>
            </Link>
        </div>
    );
}