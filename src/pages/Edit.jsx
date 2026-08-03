import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";

export default function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    useEffect(() => {
        getReview();
    }, []);

    async function getReview() {
        const { data, error } = await supabase
            .from("reviews")
            .select("*")
            .eq("id", id)
            .single();

        if (!error) {
            setTitle(data.title);
            setContent(data.content);
            setImageUrl(data.image_url);
        }
    }

    async function updateReview(e) {
        e.preventDefault();

        await supabase
            .from("reviews")
            .update({
                title,
                content,
                image_url: imageUrl,
            })
            .eq("id", id);

        navigate("/gallery");
    }

    async function deleteReview() {
        await supabase
            .from("reviews")
            .delete()
            .eq("id", id);

        navigate("/gallery");
    }

    return (
        <div style={{ padding: "20px" }}>


            <h1>Edit Review</h1>
            <Navbar />
            <form onSubmit={updateReview}>

                <label>Title</label>
                <br />
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <label>Review</label>
                <br />
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="6"
                />

                <br /><br />

                <label>Image URL</label>
                <br />
                <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Update Review
                </button>

            </form>

            <br />

            <button
                onClick={deleteReview}
                style={{
                    background: "red",
                    color: "white"
                }}
            >
                Delete Review
            </button>
        </div>
    );
}