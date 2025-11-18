import React from "react";
import {ThemeProvider, Container, Typography, Divider, Card} from "@mui/material";
import theme from "./theme"


// We imported our all component that we created earlier to use below
import CardDemo from "./components/CardDemo"
import ListDemo from "./components/ListDemo";
import AvatarBadge from "./components/AvatarBadgeDemo";
import TableDemo from "./components/TableDemo";
import Accordion from "./components/AccordionDemo";


export default function App(){
  return(
    <ThemeProvider theme={theme}>
      {/* Each section demostrate how to use a components */}
      <Container sx={{py: 4}}>
        <Typography variant="h3" gutterBottom>
          Nash Aljon S. Awatin
        </Typography>

        <Divider sx={{my: 4 }}/>
        {/* This is where our CardDemo located */}
          <Container sx={{display: "flex"}}>
              <CardDemo />
                <Container>
                  {/* And this is for our ListDemo component located */}
                    <ListDemo/>
                  <Divider sx={{my: 4}}/>
                  {/* And this is for the Avatar badge component */}
                    <AvatarBadge />
                </Container>
          </Container>

          <Divider sx={{my: 4}}/>  
          {/* and this is for our TableDemo Component located */}
          <TableDemo />
          <Divider sx={{my: 4}}/>  
          {/* and last for our accordion or FAQ component */}
          <Accordion/>
      </Container> 




          
        

        
        
      
    </ThemeProvider>
  );
}