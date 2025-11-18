import React from "react";
import {Card, CardContent, CardMedia, Typography, Button, CardActions} from "@mui/material";

export default function CardDemo(){
    return(
        <Card  sx={{maxWidth: 500 }}>
            {/* This is the image section of our Card. 
                It visually represents the item or topic shown in the card. 
                Including an image helps catch the user’s attention and gives context quickly */}
            <CardMedia
                component="img"
                height="250"
                image="https://m.media-amazon.com/images/M/MV5BZTI4ZGMxN2UtODlkYS00MTBjLWE1YzctYzc3NDViMGI0ZmJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
                alt="Sample Product"
            />
            <CardContent>
                {/* This is where you can put your Title and Description. 
                    It’s the main text area where important information is displayed to the user. 
                    This section helps explain what the card is about in a readable format. */}
                <Typography gutterBottom variant="h5">
                    Frieren Beyond Journey's End
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Frieren: Beyond Journey's End is a contemplative fantasy series that follows an immortal elven mage, Frieren, who embarks on a new, centuries-long journey to understand the human nature and fleeting lives of her former adventuring companions after the hero's death.
                </Typography>
            </CardContent>
            <CardActions sx={{justifyContent: "center"}}>
                {/*  This is the action buttons section. 
                    It gives users clear options for interacting with the card. 
                    Buttons here usually lead to more details or allow sharing the content. */}
                <Button variant= "contained" size="small" >Share</Button>
                <Button variant="contained" size="small">Learn more</Button>
            </CardActions>
        </Card>
    );
}