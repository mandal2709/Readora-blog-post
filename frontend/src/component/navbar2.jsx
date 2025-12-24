import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CreateIcon from '@mui/icons-material/Create';
import '../App.css';

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Navbar2() {
    const navigate = useNavigate();

      const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      console.log("TOKEN FROM LOCAL STORAGE:", token);

      await axios.post(
        "http://localhost:3001/user/logout",
        {}, // body is empty
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.removeItem("token");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
    }
  };


    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar style={{paddingInline: "10rem"}}>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        <b>Readora</b>
                    </Typography>
                    <div className='createBlogBtn' onClick={() => navigate('/createblog')}>
                        <CreateIcon/><span>Create</span>
                    </div>
                    <Button color="inherit" onClick={handleLogout} className='px-5'>logout</Button>
                </Toolbar>
            </AppBar>
        </Box>
    )
}
