import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from "@/components/ui/button"
import Login from './auth/Login'
import {Routes,Route, useLocation, createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import Homepage from './components/Homepage'
import UserProfile from './Hook/UserProfile'
import getAlluser from './Hook/outherUser'
import { useDispatch, useSelector } from 'react-redux'
import outherUser from './Hook/outherUser'
import GetAllpost from './Hook/GetAllpost'
import { io } from "socket.io-client";
import { setSocket } from './redux/socketSlice'
import { setOnlineUsers } from './redux/userSlice'
import Confirm from './components/Confirm'

function App() {
  
  UserProfile()
  const dispatch=useDispatch()
 const user=useSelector((state)=>state.profle.user)
useEffect(() => {
    if (user) {
      const socketio = io('http://localhost:8000', {
        query: {
          userId: user?._id
        },
        transports: ['websocket']
      });
      dispatch(setSocket(socketio));

      // listen all the events
      socketio.on('getOnlineUsers', (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });

      socketio.on('notification', (notification) => {
        dispatch(setLikeNotification(notification));
      });

      return () => {
        socketio.close();
        dispatch(setSocket(null));
      }
    } else if (socket) {
      socket.close();
      dispatch(setSocket(null));
    }
  }, [user, dispatch]);

  return (
    <>
  <Routes>
    <Route  path="/login" element={<Login/>} /> 
      <Route  path="/" element={<Homepage/>} /> 

  </Routes>  

    </>
  )
}

export default App
