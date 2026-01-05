import Database from "better-sqlite3"

const db=new Database("Create DATABASE product IF NOT ALREADY EXIST(id integer AUTOINCREMENT, name string,price integer, amount integer).run()")




AllProduct()= db.preapare("SELECT * from product").all()
IDProduct(id)=db.preapare("SELECT WHERE id=?").get()
ADDProduct(name,price,amount)=db.preapare("INSERT if name=?,price=?,amount=? ").add(name,price,amount)
PutProduct(name,price,amount,id)=db.preapare("Where id=?").replace(id,name,price,amount)

export default db