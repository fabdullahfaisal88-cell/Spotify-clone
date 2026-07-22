// const express=require('express');
// const coookieParser=require('cookie-parser');
// const authRoutes=require('./routes/auth.routes');
// const musicRoutes=require('./routes/music.routes');


// const app=express();
// app.use(express.json());
// app.use(coookieParser());

// app.use('/api/auth',authRoutes);
// app.use('/api/music',musicRoutes);




// module.exports=app;


const express = require('express');
const cookieParser = require('cookie-parser'); // ✅ Fixed spelling
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require('./routes/music.routes');

const app = express();
app.use(express.json());
app.use(cookieParser()); // ✅ Fixed spelling

app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

module.exports = app;