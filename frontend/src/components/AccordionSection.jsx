
import React from 'react';

// Import Material-UI components for accordion functionality and styling
import {
  Accordion,          
  AccordionSummary,   
  AccordionDetails,   
  Typography,         
  Box,                
} from '@mui/material';

// Import expand/collapse icon from Material-UI icons
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Shows collapsible sections
const AccordionSection = () => (
  <Box> {/* Wrapper container for all accordion items */}
    
    {/* First accordion */}
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}> {/* Clickable header with expand icon */}
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}> {}
          Name
        </Typography>
      </AccordionSummary>

      <AccordionDetails> {/* Hidden content that shows when expanded */}
        <Typography>
          Rochell D.G Concepcion 
        </Typography>
      </AccordionDetails>
    </Accordion>

    {/* Second accordion */}
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Course, Year, and Section
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Typography>
          BSIT 3 - B
        </Typography>
      </AccordionDetails>
    </Accordion>

    {/* Third accordion */}
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Short Reflection
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography>
          In this activity, I explored how to present data using different Material-UI components inside a React + Vite project. The Accordion component was the easiest to work with because its structure is straightforward and it only needs a summary and details, and the built-in expand behavior works automatically without much configuration. The Card component, however, was the most challenging since it requires careful arrangement of images, text, buttons, and layout spacing to make it look clean and balanced. Despite the difficulty, working with cards helped me better understand how to combine multiple UI elements into a single reusable component. Using lists, tables, avatars, and badges also improved my understanding of how to display information in a way that is organized and user-friendly. Overall, this activity strengthened my skills in building modern interface components and gave me a clearer idea of how a dashboard can effectively present data using Material-UI.
        </Typography>
      </AccordionDetails>
    </Accordion>

  </Box>
);

// Export the component so it can be used in other parts of the application
export default AccordionSection;

