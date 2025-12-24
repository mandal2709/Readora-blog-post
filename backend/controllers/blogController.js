import Blog from "../models/blogSchema.js";

export const createBlog = async (req, res) => { 
    let { title, content } = req.body;
    try {
        const newBlog = new Blog({
          title: title,
          content: content,
          author: req.user._id,
        });
        await newBlog.save();
        res.status(201).json({ message: "Blog created successfully", blog: newBlog });
    } catch (error) {
        res.status(500).json({ message: "Error creating blog", error });
    }
};

export const getAllBlogs = async (req, res) => { 
    try {
        const blogs = await Blog.find().populate("author", "username email");
        //console.log(blogs);
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blogs", error });
    }
};

export const updateBlog = async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    //console.log({id, title, content});
    try {
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        if (blog.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to update this blog" });
        }

        blog.title = title;
        blog.content = content;
        await blog.save();

        res.status(200).json({ message: "Blog updated successfully", blog });
    } catch (error) {
        res.status(500).json({ message: "Error updating blog", error });
    }
};

export const deleteBlog = async (req, res) => { 
    const { id } = req.params;
    try {
        const deletedBlog = await Blog.findById(id);
        if (!deletedBlog) {
            console.log("Blog not found for deletion:");
            return res.status(404).json({ message: "Blog not found" });
        }
        if (deletedBlog.author.toString() !== req.user._id.toString()) {
            console.log("You are not authorized to delete this blog:");
            return res.status(403).json({ message: "You are not authorized to delete this blog" });
        }
        await Blog.findByIdAndDelete(id);
        console.log("Deleting blog with id:", id);
        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting blog", error });
    }
};