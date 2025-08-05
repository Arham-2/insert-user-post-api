const express = require('express');
const multer = require('multer');
const Post = require('../models/Post');

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');   // Stores in uploads folder
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + file.originalname;
        cb(null, uniqueName);  // Unique file name
    }
});

const upload = multer({ storage: storage });

router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { title, content, author } = req.body;
        const imagePath = req.file ? req.file.path : null;
        
        const newPost = new Post({
            title,
            content,
            author,
            image: imagePath
        });
        const saved = await newPost.save();
        res.status(201).json({ message: 'Post created successfully', post: saved });
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating post', error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error: error.message });
    }
});

router.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({ message: 'Post updated successfully', post: updated });
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating post', error: error.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted successfully' , post: deleted });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting post', error: error.message });
    }
});

module.exports = router;