import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  let token = localStorage.getItem('token')
  const navigate=useNavigate()
  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/home')
  }
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Product-APP
            </Typography>
            {!token && (
              <><Link to='/login'><Button color="inherit" style={{ color: 'white' }}>Login</Button></Link></>
            )}
            {token && (
              <>
                <Link to='/home'><Button color="inherit" style={{ color: 'white' }}>Home</Button></Link>
                <Link to='/addpro'><Button color="inherit" style={{ color: 'white' }}>Add Product</Button></Link>
                <Button color='inherit' onClick={handleLogout}>Logout</Button>
              </>
            )}
          </Toolbar>
        </AppBar>
      </Box>
    </div>
  )
}

export default Navbar
