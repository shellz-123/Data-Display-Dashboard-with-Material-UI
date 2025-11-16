// Import React and hooks for managing state and side effects
import React, { useState, useEffect } from 'react';

// Import Material-UI components for creating a data table
import {
  Table,              
  TableBody,          
  TableCell,         
  TableContainer,    
  TableHead,          
  TableRow,           
  Paper,              
  TableSortLabel,     
  TablePagination,    
  Typography,         
} from '@mui/material';

// Comparator function to sort items in descending order
// Compares two objects (a, b) based on a specific property (orderBy)
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) return -1;  // b comes before a
  if (b[orderBy] > a[orderBy]) return 1;   // a comes before b
  return 0;                                 // they are equal
}

// Returns the appropriate comparator function based on sort order
// If order is 'desc', use descending; if 'asc', reverse the descending
function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)      // Descending order
    : (a, b) => -descendingComparator(a, b, orderBy);    // Ascending order (negative reverses)
}

// SortablePaginatedTable component - Displays team roles in a sortable, paginated table
const SortablePaginatedTable = () => {
  // State to store all rows fetched from the API
  const [rows, setRows] = useState([]);
  
  // State to track sort order ('asc' or 'desc')
  const [order, setOrder] = useState('asc');
  
  // State to track which column is being sorted
  const [orderBy, setOrderBy] = useState('name');
  
  // State to track current page number (0-indexed)
  const [page, setPage] = useState(0);
  
  // State to track how many rows to display per page
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // useEffect hook - Fetch data from API when component mounts
  useEffect(() => {
    fetch('http://localhost:4000/api/roles')  // Fetch roles data from backend
      .then((res) => res.json())               // Parse JSON response
      .then(setRows)                           // Update rows state with fetched data
      .catch(console.error);                   // Log any errors
  }, []); // Empty dependency array = runs once on mount

  // Handler for sorting - toggles between ascending and descending order
  const handleRequestSort = (_, property) => {
    // If clicking the same column, toggle order; otherwise start with 'asc'
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');  // Toggle order
    setOrderBy(property);               // Set which column to sort by
  };

  // Handler for changing page - updates current page
  const handleChangePage = (_, newPage) => setPage(newPage);

  // Handler for changing rows per page - updates rowsPerPage and resets to first page
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));  // Parse new value
    setPage(0);                                         // Reset to first page
  };

  // Sort the rows based on current order and orderBy column
  const sortedRows = rows.slice().sort(getComparator(order, orderBy));
  
  // Get only the rows for the current page (pagination)
  const displayedRows = sortedRows.slice(
    page * rowsPerPage,              // Start index
    page * rowsPerPage + rowsPerPage // End index
  );

  return (
    <Paper> {/* Container with elevation effect */}
      
      {/* Table title */}
      <Typography variant="h6" sx={{ p: 2 }}> {/* Heading with padding */}
        Team Roles
      </Typography>
      
      {/* Scrollable container for the table */}
      <TableContainer>
        <Table>
          
          {/* Table header with sortable column labels */}
          <TableHead>
            <TableRow>
              
              {/* Name column with sort functionality */}
              <TableCell sortDirection={orderBy === 'name' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'name'}                    // Highlight if this column is sorted
                  direction={orderBy === 'name' ? order : 'asc'} // Show current sort direction
                  onClick={(e) => handleRequestSort(e, 'name')}  // Handle click to sort
                >
                  Name
                </TableSortLabel>
              </TableCell>
              
              {/* Role column with sort functionality */}
              <TableCell sortDirection={orderBy === 'role' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'role'}                    // Highlight if this column is sorted
                  direction={orderBy === 'role' ? order : 'asc'} // Show current sort direction
                  onClick={(e) => handleRequestSort(e, 'role')}  // Handle click to sort
                >
                  Role
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          
          {/* Table body with data rows */}
          <TableBody>
            {/* Map through displayedRows and create a row for each item */}
            {displayedRows.map((row) => (
              <TableRow key={row.id} hover> {/* Unique key and hover effect */}
                <TableCell>{row.name}</TableCell> {/* Display name */}
                <TableCell>{row.role}</TableCell> {/* Display role */}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination controls at the bottom */}
      <TablePagination
        component="div"                              // Render as div instead of td
        count={rows.length}                          // Total number of rows
        page={page}                                  // Current page
        onPageChange={handleChangePage}              // Handler for page change
        rowsPerPage={rowsPerPage}                    // Current rows per page
        onRowsPerPageChange={handleChangeRowsPerPage} // Handler for rows per page change
        rowsPerPageOptions={[5, 10, 25]}             // Options for rows per page dropdown
        sx={{ pr: 2 }}                               // Right padding
      />
    </Paper>
  );
};

// Export the component for use in other parts of the application
export default SortablePaginatedTable;

