import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";

export default function Create() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const { data, error } = await supabase
            .from("reviews")
            .insert([
                {
                    title,
                    content,
                    image_url: imageUrl,
                    upvotes: 0,
                },
            ])
            .select();

        console.log("Data:", data);
        console.log("Error:", error);

        if (error) {
            alert(error.message);
            return;
        }

        navigate("/gallery");
    }

    return (
        <div style={{ padding: "20px" }}>
            <Navbar />

            <h1>Welcome to Our Book Club</h1>

            <form onSubmit={handleSubmit}>

                <label>Review Title</label>
                <br />

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <label>Review</label>
                <br />

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <br /><br />

                <label>Image URL</label>
                <br />

                <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Create Review
                </button>

            </form>
        </div>
    );
}