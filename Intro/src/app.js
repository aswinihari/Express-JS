import express from "express";
const app = express()

const parse = (req, res, next) => {

  console.log(`parsed..at ${new Date().toLocaleString()}`);

  next()

}


const auth = (req, res, next) => {

  console.log(`authorized..at ${new Date().toLocaleString()}`);

  next()

}

app.get("/home", parse, auth, (req, res, next) => {

  console.log("home page");

  res.send("home page")

})


app.get("/about", parse, auth, (req, res, next) => {

  res.send("about page of aswini");

})


export default app;