import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography} from "@mui/material";

import  ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function AccordionDemo() {
  return (
    <>
    {/* This section creates a single FAQ block using the Accordion component.  
    It lets the user click to open and see the answer for that specific question*/}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
        {/* this sectopn is where you can create a FAQ */}
          <Typography>Question 1: What is the main story of Freiren Beyond Journey's End?</Typography>
        </AccordionSummary>

        {/* This is the answer that appears when the FAQ is opened */}
        <AccordionDetails>
          <Typography>
            The story of Frieren: Beyond Journey's End follows an ancient, immortal elf mage named Frieren, who, after defeating the Demon King with a hero party, must come to terms with the fleeting nature of human life and forge new connections. Decades after their adventure, Frieren is deeply affected when her former comrade, Himmel, dies and she realizes she barely knew him. She embarks on a new journey with an apprentice, Fern, and a warrior, Stark, to visit the places her original party had been, fulfilling last wishes and slowly understanding what it means to connect with others and appreciate life's moments. 
          </Typography>
        </AccordionDetails>
      </Accordion>


      {/* This is just the FAQ */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography>Question 2: Who is Freiren?</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Typography>
             Frieren is the main character of the manga and anime series Frieren: Beyond Journey's End, a long-lived elven mage who was part of a party that defeated the Demon King. The series begins after this victory, as Frieren realizes her extended lifespan means she perceives time differently from her human companions, and she sets off on a new journey with a young apprentice to understand humanity and the bonds she failed to appreciate. 
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
  );
}