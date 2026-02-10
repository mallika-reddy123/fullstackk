const express = require("express");
const app = express();  
app.use(express.json())
const connectDB=require("../src/config/database")
const router =require("../src/routes/authroutes") 
app.use("/",router)
connectDB()
  .then(() => {
    console.log("DB Connected");
  })
  .catch(() => {
    console.log("DB Connection failed");
  });

app.listen(3000, () => {
  console.log(`App listening on 3000`);
}); 
