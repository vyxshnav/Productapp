import { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../axiosinterceptor';
import Learnmore from "./Learnmore"

const Home = () => {
    const [products, setProducts] = useState([])
    const [selectedItem, setSelectedItem] = useState(null)

    useEffect(() => {
        axios.get("http://localhost:3500/product/")
            .then((res) => {
                setProducts(res.data)
            })
            .catch((err) => {
                console.error("Error fetching products:", err)
            })
    }, [])

    const deleteProduct = (id) => {
        axiosInstance.delete(`http://localhost:3500/product/delete/${id}`)
            .then(() => {
                alert("Deleted successfully")
                setProducts(products.filter(p => p._id !== id)) // ✅ update state instead of reloading page
            })
            .catch((err) => {
                console.error("Error deleting:", err)
            })
    }

    const navigate = useNavigate()

    const updateProduct = (product) => {
        navigate('/addpro', { state: { product } })
    }

    const token = localStorage.getItem('token')

   
    if (selectedItem) {
        return (
            <Learnmore 
                item={selectedItem} 
                goback={() => setSelectedItem(null)} 
            />
        )
    }

    
    return (
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {products.map((product) => (
                <Card key={product._id} sx={{ maxWidth: 300 }}>
                    <CardMedia
                        component="img"
                        height="200"
                        image={product.imageUrl}
                        title={product.productTitle}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {product.productTitle}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {product.productDescription}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.primary' }}>
                            {product.status}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small" onClick={() => setSelectedItem(product)}>Learn More</Button>
                        {token && (
                            <>
                                <Button size="small" onClick={() => updateProduct(product)}>Edit</Button>
                                <Button size="small" onClick={() => deleteProduct(product._id)}>Delete</Button>
                            </>
                        )}
                    </CardActions>
                </Card>
            ))}
        </div>
    )
}

export default Home
