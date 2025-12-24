import React from "react";
import Button from "@mui/material/Button";

import "../App.css";
import Navbar3 from "./navbar3";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");

  const handlePublish = async () => {
    await axios.post(
      "http://localhost:3001/blog/create",
      {
        title: title,
        content: content,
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
            Start typing your next Readora post below.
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
              onClick={handlePublish}
            >
              Publish
            </Button>
          </div>
          <div className="col-2"></div>
        </div>
      </div>
    </div>
  );
}
