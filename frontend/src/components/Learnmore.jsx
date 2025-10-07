import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'

const Learnmore = ({item,goback}) => {
   console.log(item)
    return (
        <>
           <Card sx={{ height:500, width:500 }}>
                    <CardMedia
                        component="img"
                        height="350"
                        image={item.imageUrl}
                        title={item.productTitle}
                    />

                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                           {item.productTitle}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                           {item.productDescription}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.primary' }}>
                           {item.status}
                        </Typography>
                    </CardContent>
                   <CardActions>

                    <Button onClick={goback}>go back</Button>
                   </CardActions>
                </Card>
        </>
    )
}

export default Learnmore
