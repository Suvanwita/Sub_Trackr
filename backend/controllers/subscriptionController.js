const Subscription = require("../models/Subscription");

const getAll=async(req,res)=>{
  const subs=await Subscription.find({userId: req.user.id});
  res.json(subs);
};

const create=async(req,res)=>{
  const sub=await Subscription.create({...req.body, userId:req.user.id});
  res.json(sub);
};

const update=async(req,res)=>{
  const sub=await Subscription.findByIdAndUpdate(req.params.id, req.body, {new: true});
  res.json(sub);
};

const remove=async(req,res)=>{
  await Subscription.findByIdAndDelete(req.params.id);
  res.json({message: "Subscription deleted"});
};

module.exports={getAll,create,update,remove};

