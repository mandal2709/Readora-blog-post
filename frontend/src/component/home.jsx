import * as React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Navbar2 from "./navbar2";
import axios from "axios";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [allBlogs, setAllBlogs] = React.useState([]);
  const [likes, setLikes] = React.useState({});

  React.useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3001/blog/getallblogs"
        );
        setAllBlogs(response.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, []);

  const handleLike = (blogId) => {
    setLikes((prev) => ({
      ...prev,
      [blogId]: !prev[blogId],
    }));
    };
    
    const navigate = useNavigate();
    const handleUpdate = (blogId) => {
      navigate(`/updateblog/${blogId}`);
    };

    const handleDelete = async (blogId) => { 
        try {
            await axios.delete(`http://localhost:3001/blog/delete/${blogId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            setAllBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== blogId));
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    }
  return (
    <div>
      <Navbar2 />
      <div className="container">
        {allBlogs.map((blog) => (
          <Card
            key={blog._id}
            style={{
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
              marginTop: "20px",
            }}
          >
            <CardHeader
              style={{
                backgroundColor: "#2196f3",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
              }}
              avatar={
                <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                  {blog.author.username.charAt(0).toUpperCase()}
                </Avatar>
              }
              title={blog.author.username}
              subheader={blog.createdAt.toString().slice(0, 10)}
            />
            <CardContent>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                <h3 className="fs-1">{blog.title}</h3>
                <hr />
                <p className="fs-4">{blog.content}</p>
              </Typography>
            </CardContent>
            <CardActions disableSpacing>
              <IconButton
                aria-label="add to favorites"
                onClick={() => handleLike(blog._id)}
              >
                {likes ? (
                  <FavoriteIcon
                    sx={{ color: likes[blog._id] ? "red" : "gray" }}
                  />
                ) : (
                  <FavoriteIcon />
                )}
              </IconButton>
              <Button variant="text" onClick={() => handleUpdate(blog._id)}>
                UPDATE
              </Button>
              <Button variant="text" onClick={() => handleDelete(blog._id)}>
                DELETE
              </Button>
            </CardActions>
          </Card>
        ))}
      </div>
    </div>
  );
}
