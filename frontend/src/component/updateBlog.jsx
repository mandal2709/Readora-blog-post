import React from "react";
import Button from "@mui/material/Button";
import "../App.css";
import Navbar3 from "./navbar3";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function UpdateBlog() {
    const navigate = useNavigate();
    const { id } = useParams();
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");

    // React.useEffect(() => {
    //   const fetchBlog = async () => {
    //     const res = await axios.get(`http://localhost:3001/blog/${id}`, {
    //       headers: {
    //         Authorization: `Bearer ${localStorage.getItem("token")}`,
    //       },
    //     });
    //     setTitle(res.data.title);
    //     setContent(res.data.content);
    //   };

    //   fetchBlog();
    // }, [id]);

    const handleUpdate = async () => {
      await axios.put(
          `http://localhost:3001/blog/update/${id}`,
        {
            title,
            content
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      navigate("/home");
    };
  return (
    <div>
      <Navbar3 />
      <div className="container mt-5">
        <div className="row text-center text-muted">
          <h1 className="fw-normal">
                Update your Readora post below.
          </h1>
        </div>
        <div className="row">
          <div className="col-2"></div>
          <div className="col createBlogContainer mt-5">
            <div class="mb-3 mt-5">
              <label htmlFor="title" class="form-label">
                Title
              </label>
              <input
                type="text"
                class="form-control"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your blog title"
              />
            </div>
            <div class="mb-5">
              <label htmlFor="content" class="form-label">
                Write your blog content here
              </label>
              <textarea
                class="form-control"
                id="content"
                rows="3"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></textarea>
            </div>
            <Button
              variant="contained"
              style={{
                marginBottom: "3rem",
                marginLeft: "22.5rem",
              }}
              onClick={handleUpdate}
            >
              UPDATE
            </Button>
          </div>
          <div className="col-2"></div>
        </div>
      </div>
    </div>
  );
}
