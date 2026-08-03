import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";

export default function Gallery() {
    const [reviews, setReviews] = useState([]);
    const [sortBy, setSortBy] = useState("newest");

    useEffect(() => {
        getReviews();
    }, [sortBy]);

    async function getReviews() {
        let query = supabase.from("reviews").select("*");

        if (sortBy === "newest") {
            query = query.order("created_at", { ascending: false });
        } else if (sortBy === "upvotes") {
            query = query.order("upvotes", { ascending: false });
        }

        const { data, error } = await query;

        if (error) {
            console.error(error);
            return;
        }

        setReviews(data);
    }

    return (
        <div style={{ padding: "20px" }}>


            <h1>Book Reviews</h1>
            <Navbar />
            <label>Sort By: </label>

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
            >
                <option value="newest">Newest</option>
                <option value="upvotes">Most Upvoted</option>
            </select>

            <br />
            <br />

            {reviews.length === 0 ? (
                <p>No reviews yet.</p>
            ) : (
                reviews.map((review) => (
                    <div
                        key={review.id}
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            padding: "15px",
                            marginBottom: "20px",
                        }}
                    >
                        <h2>{review.title}</h2>

                        <p>
                            {new Date(review.created_at).toLocaleString()}
                        </p>

                        {review.image_url && (
                            <img
                                src={review.image_url}
                                alt={review.title}
                                style={{
                                    width: "200px",
                                    borderRadius: "10px",
                                    marginBottom: "10px",
                                }}
                            />
                        )}

                        <p>
                            {review.content.length > 150
                                ? review.content.substring(0, 150) + "..."
                                : review.content}
                        </p>

                        <p>👍 {review.upvotes} Upvotes</p>

                        <Link to={`/gallery/${review.id}`}>
                            <button>View Review</button>
                        </Link>
                    </div>
                ))
            )}
        </div>
    );
}