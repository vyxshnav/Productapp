import { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';

const Add = () => {
    const [form, setForm] = useState({
        productTitle: "",
        productDescription: "",
        status: "",
        imageUrl: ""
    })
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    let navigate = useNavigate()
    let location = useLocation()
    
    const handleSubmit = () => {
        if (location.state != null) {
            axiosInstance.put('http://localhost:3500/product/update/' + location.state.product._id, form)
                .then((res) => {
                    console.log("updated successfully")
                    navigate('/home')

                })
                .catch((err) => {
                    console.error("Update failed:", err);
                });
        }
        else {
            axiosInstance.post('http://localhost:3500/product/add', form)
                .then((res) => {
                    // setForm({
                    //     productTitle: "",
                    //     productDescription: "",
                    //     status: "",
                    //     imageUrl: ""
                    // })
                    navigate('/home')
                })
                .catch((err) => {
                    console.error(err)
                })
        }
    }
    useEffect(() => {
        if (location.state != null) {
            setForm({
                ...form,
                productTitle: location.state.product.productTitle,
                productDescription: location.state.product.productDescription,
                status: location.state.product.status,
                imageUrl: location.state.product.imageUrl
            })
        }
    }, [])
    return (
        <div>
            <Box sx={{ pl: 80, pt: 10, backgroundColor: "" }}>
                <h2>Add Product</h2>
                <form >
                    <TextField id="outlined-basic" label="Product Title" variant="outlined" name="productTitle" value={form.productTitle} onChange={handleChange} /><br /><br />
                    <TextField id="outlined-basic" label="Product Description" variant="outlined" name="productDescription" value={form.productDescription} onChange={handleChange} /><br /><br />
                    <TextField id="outlined-basic" label="Status" variant="outlined" name="status" value={form.status} onChange={handleChange} /><br /><br />
                    <TextField id="outlined-basic" label="Image Url" variant="outlined" name="imageUrl" value={form.imageUrl} onChange={handleChange} /><br /><br />
                    <Button variant="contained" onClick={handleSubmit}>Submit</Button>
                </form>
            </Box>
        </div>
    )
}

export default Add
