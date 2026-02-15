import axios from 'axios'

const API_URL = 'http://localhost:8080/api/tasks'

// get task 
const getTasks = async (token) => {
    const options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }
    const response = await axios.get(API_URL, options)
    
    return response.data
}
// create task
const createTask = async (token, formData) => {  
    const options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }

    const response = await axios.post(API_URL, formData, options)
    
    return response.data
}

// update task 
const updateTask = async (token, taskId, formData) => {
    const options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }
    const response = await axios.put(`${API_URL}/${taskId}`, formData, options)
    
    return response.data
}

// DELETE task
const deleteTask = async (token, taskId) => {
    const options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }
    const response = await axios.delete(`${API_URL}/${taskId}`, options)
   
    return response.data
}

// TOGGLE task status
const toggleTaskStatus = async (token, taskId) => {
    const options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }
    const response = await axios.patch(`${API_URL}/${taskId}/status`, {}, options)
    
    return response.data
}

const taskService = {getTasks, createTask , updateTask , deleteTask , toggleTaskStatus}
export default taskService

