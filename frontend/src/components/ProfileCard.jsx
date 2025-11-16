// Import React library
import React from 'react';

// Import Material-UI Card components for creating a profile card UI
import {
  Card,            
  CardActionArea, 
  CardContent,     
  CardMedia,       
  Typography,      
  CardActions,     
  Button,          
} from '@mui/material';

// Import the profile image from local assets folder
import profileImage from '../assets/profile.jpg';

// Displays a user profile card with image, info, and action buttons
const ProfileCard = () => (
  <Card> {/* Main card container */}
    
    {/* Clickable area that triggers an alert when clicked */}
    <CardActionArea onClick={() => alert('Profile Card Clicked')}>
      
      {/* Profile image section */}
      <CardMedia
        component="img"        // Render as an img element
        height="200"           // Set image height to 200px
        image={profileImage}   // Source image from imported file
        alt="Profile"          // Alt text for accessibility
        sx={{
          objectFit: 'contain',      // Show entire image without cropping
          backgroundColor: '#f5f5f5' // Light gray background behind image
        }}
      />
      
      {/* Text content section with name and description */}
      <CardContent>
        {/* User's name displayed as a heading */}
        <Typography variant="h5" gutterBottom> {/* h5 variant with bottom spacing */}
          Rochell Concepcion
        </Typography>
        
        {/* User's description/bio in smaller, secondary colored text */}
        <Typography variant="body2" color="text.secondary">
          Creative and analytical IT professional passionate about solving problems through technology.
        </Typography>
      </CardContent>
    </CardActionArea>
    
    {/* Action buttons section at the bottom of the card */}
    <CardActions>
      {/* Primary button for editing profile */}
      <Button variant="contained" color="primary" size="small">
        Edit
      </Button>
      
      {/* Secondary button for sharing profile */}
      <Button variant="outlined" color="secondary" size="small">
        Share
      </Button>
    </CardActions>
  </Card>
);

// Export the component so it can be used in other parts of the application
export default ProfileCard;

