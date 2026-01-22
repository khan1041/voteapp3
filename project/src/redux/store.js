


import { combineReducers, configureStore } from "@reduxjs/toolkit";
//import { postslice } from "./PostsSlice";
import userdata from './userSlice'
import profiledata from './profileSlice'
import soketSlice from './socketSlice'
import postslice from './postSlice'
//import mypost from './conterslice'
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
  } from 'redux-persist';
  import storage from 'redux-persist/lib/storage'
 const persistConfig = {
    key: 'root',
    version: 1,
    storage,
  }

 const rootReducer = combineReducers({
   user:userdata,
   profle:profiledata,     
   soketio:soketSlice,
   postdata:postslice
 })
const persistedReducer = persistReducer(persistConfig, rootReducer)


const store = configureStore({
    reducer:persistedReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
    
export default store;
