import React from "react";
import {ThemeProvider, Container, Typography, Divider, Card} from "@mui/material";
import theme from "./theme"


// Import all custom components created earlier. These components will be used to build the main App interface.
import CardDemo from "./components/CardDemo"
import ListDemo from "./components/ListDemo";
import AvatarBadge from "./components/AvatarBadgeDemo";
import TableDemo from "./components/TableDemo";
import Accordion from "./components/AccordionDemo";


export default function App(){
  return(
    <ThemeProvider theme={theme}>
      {/* This container demonstrates the layout of multiple UI components. It also applies padding to separate sections visually. */}
      <Container sx={{py: 4}}>
        <Typography variant="h3" gutterBottom>
          Nash Aljon S. Awatin
        </Typography>

        <Divider sx={{my: 4 }}/>
        {/* This container demonstrates the layout of multiple UI components. It also applies padding to separate sections visually.  */}
          <Container sx={{display: "flex"}}>
              <CardDemo />
                <Container>
                  {/* This section contains the ListDemo component. It demonstrates how lists can be structured and styled consistently. */}
                    <ListDemo/>
                  <Divider sx={{my: 4}}/>
                  {/* This section is for the AvatarBadge component. It shows how to combine avatars with badges for notifications or status indicators.*/}
                    <AvatarBadge />
                </Container>
          </Container>

          <Divider sx={{my: 4}}/>  
          {/* This section displays the TableDemo component. It illustrates how tables can be rendered with dynamic content and pagination.*/}
          <TableDemo />
          <Divider sx={{my: 4}}/>  
          {/* This section displays the TableDemo component. It illustrates how tables can be rendered with dynamic content and pagination. */}
          <Accordion/>
      </Container> 




          
        

        
        
      
    </ThemeProvider>
  );
}