 import {Routes,Route} from 'react-router-dom';
 import Registration from './subcomponent/registration.js';
 import Login from './subcomponent/login.js';
 import Mainheader from './Mainheader.js';
 import Blog from './subcomponent/Blog.js';
import Logout from './subcomponent/logout.js';

import Upload from './subcomponent/upload.js';
import Clothes from'./subcomponent/SubSubcomponent/clothes.js';
import Food from'./subcomponent/SubSubcomponent/food.js';
import Service from './subcomponent/service.js'
import UserDetails from './subcomponent/userdetails.js';
import Edit from './subcomponent/Edit.js';
import Updatepassword from './subcomponent/updatepassword.js'




function Main() {
  return (
   <>
   
    <Routes>
       <Route path='/upload' element={<Upload/>}> </Route>


      <Route path='/register' element={<Registration/>}> </Route>

      <Route path='/login' element= {<Login/>}> </Route>

      <Route path='/Mainheader' element= {<Mainheader/>}> </Route>

     

      <Route path='/blog' element= {<Blog/>}> </Route>
       <Route path='/logout' element= {<Logout/>}> </Route>
      <Route path='/service' element= {<Service/>}> </Route>
      <Route path='/userdetails' element= {<UserDetails/>}> </Route>
      <Route path='/updatepassword' element= {<Updatepassword/>}></Route>
      
      

       <Route path="/edit" element={<Edit/>}></Route>
      
      <Route path='/clothes' element= {<Clothes/>}> </Route>
       <Route path='/food' element= {<Food/>}> </Route>
      
    </Routes>
   </>
  );
}

export default Main;
