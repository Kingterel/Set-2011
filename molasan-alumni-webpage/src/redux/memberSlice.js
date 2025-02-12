import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch members
export const fetchMembers = createAsyncThunk("members/fetchMembers", async () => {
    const response = await fetch("http://localhost:5000/members");
    if (!response.ok) throw new Error("Failed to fetch members");
    return response.json();
});

// Async thunk to delete a member
export const deleteMember = createAsyncThunk("members/deleteMember", async (id) => {
    const response = await fetch(`http://localhost:5000/members/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete member");
    return id;
});

const memberSlice = createSlice({
    name: "members",
    initialState: { list: [], status: null, error: null },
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
                state.error = action.error.message;
            })
            .addCase(deleteMember.fulfilled, (state, action) => {
                state.list = state.list.filter(member => member.id !== action.payload);
            })
            .addDefaultCase((state) => state); // ✅ Default case to return state unchanged
    },
});

// ✅ Exporting the reducer correctly
export default memberSlice.reducer;
