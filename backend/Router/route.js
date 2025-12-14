 import express from 'express';
import * as Controller from '../Controller/logic.js';


var Router=express.Router();

Router.get("/fetch",Controller.fetch);
Router.post("/register",Controller.save);
Router.post("/login",Controller.login);
Router.patch("/update",Controller.upgrade);
Router.delete("/delete",Controller.remove);
Router.get("/find",Controller.find1);
Router.post("/update-password", Controller.updatePassword);


export default Router;
