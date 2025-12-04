const express=require("express");
const app=express();
app.listen(3000);

app.set("view engine","ejs");



app.get("/",(req,res)=>{
  res.render("index",{title:"movie site"})
});

app.get("/search",async (req,res)=>{
  const movie=req.query.q;
  if(!movie || movie.trim()==""){
    return res.render("search",{
      title:"movie search",
      movies:null,
      query:"",
      error:"please enter a movie name"

    })
  }

  const url=`http://www.omdbapi.com/?s=${encodeURIComponent(movie)}&apikey=99111f50`;
  try{
    const fet= await fetch(url);
    const data=await fet.json();
    if(data.Response=="False"){
      return res.render("search",{
        title:"movie search",
        movies:null,
        query:movie,
        error:data.Error

      })
    }
    res.render("search",{
      title:"movie name",
      movies:data.Search,
      query:movie,
      error:null,
    })

  }

  catch(err){
    res.render("search",{
      title:"movie search",
      movies:null,
      query:movie,
      error:err.message
    })

  }
  
});

app.use((req,res)=>{
  res.render("404",{title:"oopss not found" })
})