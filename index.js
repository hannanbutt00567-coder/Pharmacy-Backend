const express=require('express')
const db=require('./connection')
const bodyparser=require('body-parser')
const bcrypt=require('bcrypt')  
const jwt=require('jsonwebtoken')
const cors=require('cors')
const User=require('./Models/User')
const Order=require('./Models/Order')
const Medicine=require('./Models/Medicine')
const Complaint=require('./Models/Complaint')
db
const app=express();
app.use(bodyparser.json())
app.use(cors())
app.get("/",(req,res)=>{
    res.send("Dummy Api called!")
})
app.post("/add_medicine", async (req, res) => {
  try {
    const data = new Medicine(req.body);
    await data.save();
    res.send("Medicine Added Successfully!");
  } catch (err) {
    res.send(err);
  }
});
app.get("/all_medicines", async (req, res) => {
  try {
    const data = await Medicine.find();
    res.send(data);
  } catch (err) {
    res.send(err);
  }
});
// Example: /search_medicine?name=panadol
app.get("/search_medicine", async (req, res) => {
  try {
    const { name } = req.query;
    const data = await Medicine.find({
      name: { $regex: name || "", $options: "i" },
    });
    res.send(data);
  } catch (err) {
    res.send(err);
  }
});
app.post("/place_order", async (req, res) => {
  try {
    const data = new Order(req.body);
    await data.save();
    res.send("Order Placed Successfully!");
  } catch (err) {
    res.send(err);
  }
});
app.get("/all_orders", async (req, res) => {  // For Retailer
  try {
    const data = await Order.find()
      .populate("customer", "name email phone")
      .populate("items.medicine", "name price");
    res.send(data);
  } catch (err) {
    res.send(err);
  }
})

app.post("/register", async (req, res) => {  // Cutomer/Retailer
  try {
    const data = new User(req.body);
    await data.save();
    res.send(data); // is mein _id mil jayegi jo order mein use hogi
  } catch (err) {
    res.send(err);
  }
});
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });

    if (!user) {
      return res.send("Invalid username or password");
    }

    res.send(user);
  } catch (err) {
    res.send(err);
  }
});
app.get("/all_users", async (req, res) => {
  try {
    const data = await User.find();
    res.send(data);
  } catch (err) {
    res.send(err);
  }
});
// 1. Submit Complaint
app.post("/add_complaint", async (req, res) => {
  try {
    const data = new Complaint(req.body);
    await data.save();
    res.send("Complaint Submitted Successfully!");
  } catch (err) {
    res.send(err);
  }
});

// 2. View All Complaints
app.get("/all_complaints", async (req, res) => {
  try {
    const data = await Complaint.find().populate("customer", "name email");
    res.send(data);
  } catch (err) {
    res.send(err);
  }
});

// 3. Update Complaint Status
app.put("/update_complaint/:id", async (req, res) => {
  try {
    const updateData = {};

    if (req.body.status) {
      updateData.status = req.body.status;
    }

    if (req.body.reply) {
      updateData["reply.message"] = req.body.reply;
      updateData["reply.repliedAt"] = new Date();
    }

    if (req.body.repliedBy) {
      updateData["reply.repliedBy"] = req.body.repliedBy;
    }

    await Complaint.findByIdAndUpdate(req.params.id, updateData);
    res.send("Complaint Updated!");
  } catch (err) {
    res.send(err);
  }
});

app.listen(4000);