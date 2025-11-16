// Import React and hooks for managing state and side effects
import React, { useEffect, useState } from 'react';

// Import Material-UI components for displaying a styled list with avatars
import { 
  List,           
  ListItem,       
  ListItemAvatar, 
  Avatar,         
  ListItemText,   
  Typography,     
  Paper           
} from '@mui/material';

// Displays a list of team members with their avatars
const AvatarList = () => {
  // State to store the list of users fetched from the API
  const [users, setUsers] = useState([]);
  
  // State to track whether data is currently being loaded
  const [loading, setLoading] = useState(true);

  // useEffect hook - Runs once when component mounts to fetch user data
  useEffect(() => {
    // Fetch users from the backend API
    fetch('http://localhost:4000/api/users')
      .then((res) => res.json()) // Parse the JSON response
      .then((data) => {
        console.log('Users loaded:', data); // Log the fetched data for debugging
        setUsers(data); // Update the users state with fetched data
        setLoading(false); // Set loading to false since data is loaded
      })
      .catch((err) => {
        console.error('Error fetching users:', err); // Log any errors
        setLoading(false); // Set loading to false even if there's an error
      });
  }, []); // Empty dependency array means this runs only once on mount

  // Show loading message while data is being fetched
  if (loading) {
    return (
      <Paper sx={{ p: 2 }}> {/* Paper container with padding */}
        <Typography>Loading...</Typography>
      </Paper>
    );
  }

  // Display the list of users with avatars
  return (
    <Paper sx={{ p: 2 }}> {/* Paper container with padding for elevation effect */}
      
      {/* Section title */}
      <Typography variant="h6" sx={{ mb: 2 }}> {}
        Team Members
      </Typography>
      
      {/* List container for all user items */}
      <List>
        {/* Map through users array and create a ListItem for each user */}
        {users.map(({ id, name, avatar }) => (
          <ListItem key={id} divider> {/* Each item has a unique key and divider line */}
            
            {/* Avatar section */}
            <ListItemAvatar>
              <Avatar
                alt={name} // Alt text for accessibility
                src={`http://localhost:4000${avatar}`} // Full URL to the avatar image
                imgProps={{
                  onError: (e) => {
                    // Log error if image fails to load
                    console.error(`Failed to load image: http://localhost:4000${avatar}`);
                  },
                }}
              >
                {/* Fallback initials if image doesn't load */}
                {/* Take first letter of each word in name, join them, and limit to 2 characters */}
                {name
                  .split(' ')      // Split name into words
                  .map((n) => n[0]) // Get first letter of each word
                  .join('')         // Join letters together
                  .slice(0, 2)}    
              </Avatar>
            </ListItemAvatar>
            
            {/* Text content showing user name and status */}
            <ListItemText 
              primary={name}      // Main text (user's name)
              secondary="Online"  // Secondary text (status)
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

// Export the component for use in other parts of the application
export default AvatarList;

