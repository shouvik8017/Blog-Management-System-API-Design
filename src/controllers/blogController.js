import Blog from '../models/Blog.js';

export const createBlog = async (req, res) => {
  const { title, content, authorName, tags, blogImage } = req.body;
  const blog = new Blog({
    title, content, authorName, tags, blogImage,
    authorId: req.user._id // Taken from protected middleware
  });
  const createdBlog = await blog.save();
  res.status(201).json(createdBlog);
};

export const getAllBlogs = async (req, res) => {
  const blogs = await Blog.find({});
  res.json(blogs);
};

export const getBlogById = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog) res.json(blog);
  else res.status(404).json({ message: 'Blog not found' });
};

export const updateBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  // Ownership Check
  if (blog.authorId.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized to edit this blog' });
  }

  Object.assign(blog, req.body);
  const updatedBlog = await blog.save();
  res.json(updatedBlog);
};

export const deleteBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  if (blog.authorId.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized to delete' });
  }

  await blog.deleteOne();
  res.json({ message: 'Blog removed' });
};