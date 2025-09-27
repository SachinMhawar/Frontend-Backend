import express from "express";


const app =  express();

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log("Server is Running on PORT:", PORT );
})

app.get("/api/jocks", (req, res) => {

    const jocks = [
  { id: 1, name: "Sachin" },
  { id: 2, name: "Amit" },
  { id: 3, name: "Rohit" },
  { id: 4, name: "Priya" },
  { id: 5, name: "Neha" },
  { id: 6, name: "Vikram" },
  { id: 7, name: "Arjun" },
  { id: 8, name: "Meena" },
  { id: 9, name: "Suresh" },
  { id: 10, name: "Kiran" }
];

res.json(jocks);

})