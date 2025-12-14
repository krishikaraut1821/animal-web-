

// import express from 'express';

// var clothes =  express.Router();

// import * as Prop from '../Controller/Logicprop.js'; 

//    clothes.post("/Upload",Prop.save);
//    clothes.get("/fetch", Prop.fetch);  // Route: GET /clothes/fetch

  




// export default clothes;
import express from 'express';
import * as Prop from '../Controller/Logicprop.js';


const clothes = express.Router();

clothes.post("/Upload", Prop.save);
clothes.get("/Fetch", Prop.fetchData); 

export default clothes;
