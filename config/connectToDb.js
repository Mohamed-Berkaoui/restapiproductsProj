const  mongoose  = require("mongoose");

function connectToDb() {
  mongoose
    .connect(
      "mongodb+srv://mohamed:IKh9AxK2qIIwWI5s@cluster0.ghbjfij.mongodb.net/",
      {dbName:"newDb"}
    )
    .then(() => console.log("connected to db"))
    .catch((e) => console.log(e.message));
}


module.exports=connectToDb