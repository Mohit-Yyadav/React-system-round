import { createSlice , createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
    const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
    );
    const data = await response.json();
    return data;
});

const postsSlice = createSlice({
    name: 'posts',
    initialState:{
        allPosts: [],
        visiblePosts: [],
        loading: true,
    },
    reducers:{
        removePost:(state,action)=>{
            state.visiblePosts = state.visiblePosts.filter(post => post.id !== action.payload);

            const nextPost = state.allPosts.find(post => post.id === post.id);

        if(nextPost){
            state.visiblePosts.push(nextPost); 
        }
        },
    },

    extraReducers:(builder)=>{
        builder.addCase(fetchPosts.fulfilled,(state ,action)=>{
            state.allPosts = action.payload;
            state.visiblePosts = action.payload;
            state.loading = false;
        });
    },
});

export const {removePost} = postsSlice.actions;

export default postsSlice.reducer;