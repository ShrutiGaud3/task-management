const Task = require("../models/taskModel")
// get all tasks 
const getTasks = async(req , res)=>{
    
   console.log("REQ USER:", req.user)
    const tasks = await Task.find({userId : req.user._id})

    res.status(200)
    res.json(tasks)



}



// create task 
const createTask = async(req, res)=>{
    const {title , description} = req.body

    if(!title || !description){
        res.status(400)
        res.json({
            msg : "please fill all details"
        })
    }

    const newTask = await Task.create({title , description , userId : req.user._id})

    if(!newTask){
        res.status(400)
        res.json({
            msg : "Task not created"
        })
    }

    res.status(201)
    res.json(newTask)
}


// get single task 

const getTask = async(req, res)=>{
  const task = await Task.findById({
    _id : req.params.id,
    userId : req.user._id
  })

  if(!task){
    res.status(404)
    res.json({
        msg : "task not found"
    })
  }

  res.status(200).json(task)



}

// update task 
const updateTask = async(req , res)=>{
    const updatedTask = await Task.findByIdAndUpdate({_id : req.params.id ,userId : req.user._id} , req.body , {new : true})

    if(!updatedTask){
        res.status(400)
        res.json({
            msg : "task not updated"
        })
    }
    res.status(200).json(updatedTask)
}

// delete task 
const deleteTask = async(req, res)=>{
    await Task.findByIdAndDelete({_id : req.params.id , userId : req.user._id})

    res.status(200).json({
        msg : "task deleted"
    })
}


// update status task
const updateTaskStatus = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    userId: req.user._id
  })

  if (!task) {
    return res.status(404).json({ msg: "Task not found" })
  }

  task.status = task.status === "pending"
    ? "completed"
    : "pending"

  await task.save()

  res.status(200).json(task)
}


module.exports = {getTasks , createTask , getTask , updateTask , deleteTask , updateTaskStatus}