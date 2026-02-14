import 'dotenv/config';   

//instalization
import express from "express"
import mongoose from "mongoose"

import cors from "cors"



const app = express()


app.use(express.json())

app.get("/api/use", async (req, res)=>{
    try{
        res.status(200).json({
            data: "succes"
        })

    }catch(error){
        throw new Error(error)
    }
})




mongoose.connect(process.env.DB_URL)
  .then(() => console.log('MongoDB ulandi'))
  .catch(err => console.log('MongoDB xatosi:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ishlamoqda: http://localhost:${PORT}`);
});

