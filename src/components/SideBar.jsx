import { useEffect, useState } from "react";
import "../App.css";

function SideBar(){
    
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
     const fetchData = async () => {
      try {
            const res = await fetch("https://dummyjson.com/posts?limit=10");
            if (!res.ok) throw new Error(`HTTP error! ${res.status}`);
            const result = await res.json();
            setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        }, []);
        
    const handleHighlightedClick = (e) => {
        console.log(e.target);
        e.target.classList.add("highlighted")
    }
    
    return (
        <>
            <h1>Side Bar</h1>
            {loading && data===null  ? (<div>Loading</div>):  data.posts.map((post) => (
                <div key={post.id} onClick={handleHighlightedClick} >
                    <p>{post.title}</p>
                    <p> Likes: {post.reactions.likes}</p>
                    <p> Dislikes: {post.reactions.dislikes}</p>
                    {post.tags.map((tags) => (
                        <div>
                            {tags}
                        </div>
                    ))}
                    <hr></hr>
                </div>
            ))}
            
        </>
    );
}

export default SideBar;