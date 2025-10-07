import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [form, setForm] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const navigate = useNavigate()
    function capValue(e) {
        e.preventDefault()
        axios.post('http://localhost:3500/user/login', form)
            .then((res) => {
                alert(res.data.message)
                if (res.data.usertoken) {
                    localStorage.setItem("token",res.data.usertoken)
                    navigate('/home')
                }
            })
            .catch((err) => {
                console.error(err)
                alert("Invalid credentials or server error")
                navigate('/')
            })
    }
    return (
        <div>
            <Box sx={{ pl: 80, pt: 10, backgroundColor: "" }}>
                <h2>Login</h2><br />
                <TextField id="outlined-basic" label="Email" variant="outlined" name='email' value={form.email} onChange={handleChange}/><br /><br />
                <TextField id="outlined-basic" type='password' label="Password" variant="outlined" name='password' value={form.password} onChange={handleChange}/><br /><br />
                <Button variant="contained" onClick={capValue}>Login</Button>
            </Box>
        </div>
    )
}

export default Login
