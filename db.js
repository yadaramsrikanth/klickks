const {open}=require("sqlite")
const sqlite3=require('sqlite3')
const path=require("path")
const dbPath=path.join(__dirname,"db.db")
let db=null
const initializeDBandServer=async()=>{
    try{
        db=await open({
            filename:dbPath,
            driver:sqlite3.Database
        })
        console.log("connected to Database")
    return db
    }catch(e){
        console.log(`DB Error: ${e.message}`)
        process.exit(1)
    }
}


module.exports=initializeDBandServer