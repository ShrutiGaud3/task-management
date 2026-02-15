import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import taskService from "./taskService";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: [],
    task: {},
    edit: { task: {}, isEdit: false },
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
  },
  reducers: {
    editTask: (state, action) => {
      return {
        ...state,
        edit: { task: action.payload, isEdit: true },
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = action.payload;
        state.isError = false;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Add Task
      .addCase(addTask.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = [action.payload, ...state.tasks];
        state.isError = false;
      })
      .addCase(addTask.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateTask.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = state.tasks.map((task) =>
          task._id === action.payload._id ? action.payload : task,
        );
        state.edit = { task: {}, isEdit: false }; 
        state.isError = false;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteTask.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = state.tasks.filter(
          (task) => task._id !== action.payload.id,
        );
        state.isError = false;
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      })

      .addCase(toggleTaskStatus.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(toggleTaskStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = state.tasks.map((task) =>
          task._id === action.payload._id ? action.payload : task,
        );
        state.isError = false;
      })
      .addCase(toggleTaskStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});
export const { editTask } = taskSlice.actions;
export default taskSlice.reducer;

// GET tasks
export const fetchTasks = createAsyncThunk(
  "TASKS/FETCH",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await taskService.getTasks(token);
    } catch (error) {
      const message = error.response?.data?.msg || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// CREATE task
export const addTask = createAsyncThunk(
  "TASKS/ADD",
  async (formData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await taskService.createTask(token, formData);
    } catch (error) {
      const message = error.response?.data?.msg || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// UPDATE task
export const updateTask = createAsyncThunk(
  "TASKS/UPDATE",
  async ({ taskId, formData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await taskService.updateTask(token, taskId, formData);
    } catch (error) {
      const message = error.response?.data?.msg || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// DELETE task
export const deleteTask = createAsyncThunk(
  "TASKS/DELETE",
  async (taskId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      await taskService.deleteTask(token, taskId);
      return { id: taskId };
    } catch (error) {
      const message = error.response?.data?.msg || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// TOGGLE task status
export const toggleTaskStatus = createAsyncThunk(
  "TASKS/TOGGLE_STATUS",
  async (taskId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await taskService.toggleTaskStatus(token, taskId);
    } catch (error) {
      const message = error.response?.data?.msg || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  },
);
