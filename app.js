import * as db  from "/data/db.js"
import express from "express"


PORT=3311
app.use(express.json())
app.use(db)
//app=express.json()


db.get("/api/products",(req,res)=>{
    products=AllProduct()
})
db.get("/api/products/:id",(req,res)=>{
    id=req.body.id
    if(!id){
        res.json(404)="This product not exists"
    }
    product=IDProduct(id)
    return product

})
db.post("/api/products",(req,res)=>{
    product={name,price,amount}
    product=req.body.params
    if(!name|| !price||!amount){
        res.json(404)="Missing data"
    }
    productid=+req.params
    ADDProduct(id,name,price,amount),lastinsertROW
    return res.json(201)=product
    
})
db.put("/api/products/:id",(req,res)=>{
    id=req.body.id
    if(!id){
        res.json(404)="This product not exists"
    }
    product={name,price,amount}
    product=req.body.params
    if(!name|| !price||!amount){
        res.json(404)="Missing data"
    }
    
    PutProduct(id,name,price,amount)
    return res.json(201)=product
})

app.listen(PORT, (req,res)=>{
    print(`Server runs on port ${PORT}`)
})