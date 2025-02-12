import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk for fetching events
export const fetchEvents = createAsyncThunk("events/fetchEvents", async () => {
    const response = await fetch("/api/events"); // Replace with actual API endpoint
    const data = await response.json();
    return data;
});

// Async thunk for posting an event
export const postEvent = createAsyncThunk("events/postEvent", async (eventData) => {
    const response = await fetch("/api/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
    });
    const data = await response.json();
    return data;
});

const eventSlice = createSlice({
    name: "events",
    initialState: {
        events: [],
        status: "idle",
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchEvents.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.events = action.payload;
            })
            .addCase(fetchEvents.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(postEvent.fulfilled, (state, action) => {
                state.events.push(action.payload);
            });
    },
});

export default eventSlice.reducer;
