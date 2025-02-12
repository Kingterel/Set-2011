import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch members
export const fetchMembers = createAsyncThunk("members/fetchMembers", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch("http://localhost:5000/members");
    if (!response.ok) {
      throw new Error(`Error ${response.status}: Failed to fetch members`);
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const memberSlice = createSlice({
  name: "members",
  initialState: { list: [], status: "idle", error: null }, // Default status to "idle"
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch members";
      });
  },
});

// Export the reducer as default
export default memberSlice.reducer;
