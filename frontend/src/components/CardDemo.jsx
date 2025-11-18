import React from "react";
import {Card, CardContent, CardMedia, Typography, Button, CardActions} from "@mui/material";

export default function CardDemo(){
    return(
        <Card  sx={{maxWidth: 500 }}>
            {/* This is the image section of our Card */}
            <CardMedia
                component="img"
                height="250"
                image="https://m.media-amazon.com/images/M/MV5BZTI4ZGMxN2UtODlkYS00MTBjLWE1YzctYzc3NDViMGI0ZmJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
                alt="Sample Product"
            />
            <CardContent>
                {/* This is where you can put your Title and Description */}
                <Typography gutterBottom variant="h5">
                    Frieren Beyond Journey's End
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Frieren: Beyond Journey's End is a contemplative fantasy series that follows an immortal elven mage, Frieren, who embarks on a new, centuries-long journey to understand the human nature and fleeting lives of her former adventuring companions after the hero's death.
                </Typography>
            </CardContent>
            <CardActions sx={{justifyContent: "center"}}>
                {/* This is a action buttons */}
                <Button variant= "contained" size="small" >Share</Button>
                <Button variant="contained" size="small">Learn more</Button>
            </CardActions>
        </Card>
    );
}