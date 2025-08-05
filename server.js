const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

dotenv.config();

const app = express(); 
app.use(express.json());
app.use(cors());

app.use('/api/users', userRoutes);
app.use('/uploads', express.static('uploads')); // Serve static files from uploads folder
app.use('/api/posts', postRoutes);
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(5000, () => console.log('Server is running on port 5000'));
})
.catch((error) => console.error('MongoDB connection error:', error));