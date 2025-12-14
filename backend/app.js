// import express from 'express';
// import bp from 'body-parser';
// import cors from 'cors';
// import router from './Router/route.js';
// import Blog from './Router/prop.js';
// import expressfileUpload from 'express-fileupload';

// const app=express();

// app.use(cors());



// app.use(bp.json());
// app.use(bp.urlencoded({extended:true}));

// app.use(expressfileUpload());

// app.use('/cat',Blog);
// app.use('/user',router);

// const port=8088;
// app.listen(port,()=>{
//     console.log(`Server is  running at port no ${port}`);

// });
import express from 'express';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import bp from 'body-parser';
import expressfileUpload from 'express-fileupload';

import router from './Router/route.js';  // User routes
import Blog from './Router/prop.js';     // Clothes / product routes

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(bp.json());
app.use(bp.urlencoded({ extended: true }));
app.use(expressfileUpload());

// ✅ Serve images from frontend upload folder
// app.use('/assets/upload', express.static(path.join(__dirname, '../../public/assets/upload')));
app.use('/assets/upload', express.static("C:/Users/ftt/Desktop/React/public/assets/upload"));

// ✅ Mount routers
app.use('/user', router);
app.use('/cat', Blog); // Or use /clothes, whatever route matches your frontend

// Start server
const port = 8088;
app.listen(port, () => {
  console.log(`✅ Server is running at http://localhost:${port}`);
});
