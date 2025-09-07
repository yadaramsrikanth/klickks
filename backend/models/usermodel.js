const initializeDBandServer=require("../db")


// find by user email

const findUserByEmail=async (email)=>{
    const db=await initializeDBandServer()
    return db.get(`select * from users where email=?`,[email])
}

// create new user

const createUser=async (email,hashedpassword)=>{
    const db= await initializeDBandServer()
    const result = await db.run (`INSERT INTO users (email, password) values (?,?)`,[email,hashedpassword])
    return result.lastID
}

module.exports={findUserByEmail,createUser}