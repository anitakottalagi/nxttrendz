const {Pool}=require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});


pool.connect()
 .then(()=>console.log("Postgrl Connected"))
 .catch(err=>console.log("postgrel error:",err.message))

module.exports=pool;
