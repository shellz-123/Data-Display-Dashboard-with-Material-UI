import React, { useState } from 'react';
import {
  CssBaseline,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Badge,
  Avatar,
  InputBase,
  Tooltip,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CardMedia,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import TableRowsIcon from '@mui/icons-material/TableRows';
import InfoIcon from '@mui/icons-material/Info';
import { ThemeProvider, alpha, styled } from '@mui/material/styles';

import theme from './theme';

import ProfileCard from './components/ProfileCard';
import AccordionSection from './components/AccordionSection';

import SmartSync from './assets/1.png';
import WorkWise from './assets/2.png';
import GreenTrack from './assets/3.png';
import IntelliLearn from './assets/4.png';



const drawerWidth = 260;

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': { backgroundColor: alpha(theme.palette.common.white, 0.25) },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  maxWidth: 360,
  [theme.breakpoints.up('sm')]: { marginLeft: theme.spacing(3) },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
  },
}));

const projectCards = [
  {
    id: 1,
    title: 'SmartSync: Intelligent Cloud Data Management System',
    description: 'A cloud-based platform that automatically organizes, backs up, and synchronizes files across multiple devices using AI-driven categorization and blockchain-based security for tamper-proof data integrity.',
    image: SmartSync,
  },
  {
    id: 2,
    title: 'WorkWise',
    description: 'A smart productivity app that tracks tasks and boosts team efficiency.',
    image: WorkWise,
  },
  {
    id: 3,
    title: 'GreenTrack',
    description: 'An IoT system that monitors air quality and environmental conditions in real time.',
    image: GreenTrack,
  },
  {
    id: 4,
    title: 'IntelliLearn',
    description: 'An intelligent learning system that adapts to each student’s pace using AI analytics.',
    image: IntelliLearn,
  },
];

// team members list with roles
const teamMembers = [
  { id: 1, name: 'Ariel Santos', role: 'Frontend Developer', initials: 'AS', avatarBg: 'primary.main', availability: 'online' },
  { id: 2, name: 'Miguel Reyes', role: 'Backend Developer', initials: 'MR', avatarBg: 'secondary.main', availability: 'online' },
  { id: 3, name: 'Luna Perez', role: 'DevOps Engineer', initials: 'LP', avatarBg: 'success.main', availability: 'away' },
  { id: 4, name: 'Diego Cruz', role: 'Database Administrator', initials: 'DC', avatarBg: 'warning.main', availability: 'online' },
  { id: 5, name: 'Sofia Gutierrez', role: 'QA Engineer', initials: 'SG', avatarBg: 'info.main', availability: 'offline' },
];

// tasks data 
const tasksData = [
  { id: 1, task: 'API Security Enhancement', assignee: 'Miguel Reyes', priority: 'High', dueDate: '2026-01-15' },
  { id: 2, task: 'Frontend Dashboard Redesign', assignee: 'Ariel Santos', priority: 'Medium', dueDate: '2026-01-20' },
  { id: 3, task: 'Database Query Optimization', assignee: 'Diego Cruz', priority: 'High', dueDate: '2026-01-10' },
  { id: 4, task: 'Deploy to Production', assignee: 'Luna Perez', priority: 'Critical', dueDate: '2026-01-08' },
  { id: 5, task: 'Unit Test Coverage Expansion', assignee: 'Sofia Gutierrez', priority: 'Medium', dueDate: '2026-01-18' },
  { id: 6, task: 'REST API Endpoint Development', assignee: 'Miguel Reyes', priority: 'Low', dueDate: '2026-01-25' },
  { id: 7, task: 'End-to-End Testing Suite', assignee: 'Sofia Gutierrez', priority: 'High', dueDate: '2026-01-12' },
  { id: 8, task: 'Kubernetes Infrastructure Setup', assignee: 'Luna Perez', priority: 'Medium', dueDate: '2026-01-22' },
  { id: 9, task: 'React Component Library Build', assignee: 'Ariel Santos', priority: 'Medium', dueDate: '2026-01-17' },
  { id: 10, task: 'Database Backup & Recovery Plan', assignee: 'Diego Cruz', priority: 'Critical', dueDate: '2026-01-09' },
];

// metrics data
const dashboardMetrics = [
  { label: 'Active Tasks', value: 10, color: 'primary', icon: '📋' },
  { label: 'Team Members', value: 5, color: 'secondary', icon: '👥' },
];


function TasksTable({ filteredTasks = tasksData }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [sortBy, setSortBy] = React.useState('task');
  const [sortOrder, setSortOrder] = React.useState('asc');

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const getSortedData = () => {
    const sorted = [...(filteredTasks || [])].sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'task':
          aValue = a.task.toLowerCase();
          bValue = b.task.toLowerCase();
          break;
        case 'assignee':
          aValue = a.assignee.toLowerCase();
          bValue = b.assignee.toLowerCase();
          break;
        case 'priority':
          const priorityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
          aValue = priorityOrder[a.priority];
          bValue = priorityOrder[b.priority];
          break;
        case 'dueDate':
          aValue = new Date(a.dueDate);
          bValue = new Date(b.dueDate);
          break;
        default:
          aValue = '';
          bValue = '';
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  };

  const paginated = getSortedData().slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'error';
      case 'High':
        return 'warning';
      case 'Medium':
        return 'info';
      case 'Low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getSortIndicator = (column) => {
    if (sortBy !== column) return ' ⇅';
    return sortOrder === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <Box>
      <TableContainer
        component={Paper}
        sx={{
          p: 0,
          maxHeight: 320,
          overflow: 'auto',
        }}
      >
        <Table size="small" aria-label="tasks table" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{ fontWeight: 'bold', cursor: 'pointer', userSelect: 'none', '&:hover': { bgcolor: 'action.hover' } }}
                onClick={() => handleSort('task')}
              >
                Task{getSortIndicator('task')}
              </TableCell>
              <TableCell
                sx={{ fontWeight: 'bold', cursor: 'pointer', userSelect: 'none', '&:hover': { bgcolor: 'action.hover' } }}
                onClick={() => handleSort('assignee')}
              >
                Assignee{getSortIndicator('assignee')}
              </TableCell>
              <TableCell
                sx={{ fontWeight: 'bold', cursor: 'pointer', userSelect: 'none', '&:hover': { bgcolor: 'action.hover' } }}
                onClick={() => handleSort('priority')}
              >
                Priority{getSortIndicator('priority')}
              </TableCell>
              <TableCell
                sx={{ fontWeight: 'bold', cursor: 'pointer', userSelect: 'none', '&:hover': { bgcolor: 'action.hover' } }}
                onClick={() => handleSort('dueDate')}
                align="right"
              >
                Due Date{getSortIndicator('dueDate')}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.map((t) => (
              <TableRow key={t.id} hover>
                <TableCell>{t.task}</TableCell>
                <TableCell>{t.assignee}</TableCell>
                <TableCell>
                  <Chip
                    label={t.priority}
                    color={getPriorityColor(t.priority)}
                    variant="outlined"
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">{t.dueDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredTasks.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10]}
      />
    </Box>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(new Set());

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  // Handle Message button click
  const handleMessage = (memberName) => {
    setSelectedMember(memberName);
    alert(`Message dialog opened for ${memberName}. You can now type and send messages.`);
  };

  // Handle View button click for projects
  const handleViewProject = (projectId) => {
    setSelectedProject(projectId);
    alert(`Viewing project ${projectId}`);
  };

  // Toggle favorite
  const toggleFavorite = (itemId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(itemId)) {
      newFavorites.delete(itemId);
    } else {
      newFavorites.add(itemId);
    }
    setFavorites(newFavorites);
  };

  // Filter tasks based on search query
  const filteredTasks = tasksData.filter((task) =>
    task.task.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.assignee.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter projects based on search query
  const filteredProjects = projectCards.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get availability badge color
  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'online':
        return 'success';
      case 'away':
        return 'warning';
      case 'offline':
        return 'error';
      default:
        return 'default';
    }
  };

  const drawerContent = (
    <Box
      role="presentation"
      aria-label="main navigation"
      sx={{
        height: '100%',
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        borderRight: 1,
        borderColor: 'divider',
      }}
    >
      {/* spacer equal to AppBar height so profile/logo is not hidden by the fixed header */}
      <Toolbar />

      {/* User Profile Section */}
      <Box
        sx={{
          px: 3,
          py: 4,
          mt: 0,
           display: 'flex',
           alignItems: 'center',
           gap: 2,
           borderBottom: 1,
           borderColor: 'divider',
           bgcolor: 'background.default',
           marginBottom: 2,
           position: 'relative',
           zIndex: 1,
         }}
       >
         <Avatar
           sx={{
             width: 56,
             height: 56,
             bgcolor: 'primary.main',
             fontWeight: 'bold',
             fontSize: '1.5rem',
             textTransform: 'uppercase',
           }}
         >
           R
         </Avatar>
         <Typography
           variant="h6"
           noWrap
           sx={{ fontWeight: 600, letterSpacing: '0.05em', userSelect: 'none' }}
         >
           Rochell Concepcion
         </Typography>
       </Box>

      {/* Navigation List */}
      <List sx={{ flexGrow: 1, mt: 1 }}>
        {[
          { text: 'Dashboard', icon: <HomeIcon /> },
          { text: 'Team', icon: <GroupIcon /> },
          { text: 'Roles', icon: <TableRowsIcon /> },
          { text: 'FAQs', icon: <InfoIcon /> },
        ].map(({ text, icon }) => (
          <ListItem
            key={text}
            sx={{
              mx: 2,
              mb: 1,
              borderRadius: 1.5,
              color: 'text.primary',
              transition: 'background-color 0.3s, color 0.3s',
              '&:hover': {
                bgcolor: 'primary.light',
                color: 'primary.contrastText',
                '& svg': { color: 'primary.contrastText' },
              },
            }}
          >
            <ListItemAvatar
              sx={{
                color: 'text.secondary',
                minWidth: 36,
                '& svg': { fontSize: 26 },
                transition: 'color 0.3s',
              }}
            >
              {icon}
            </ListItemAvatar>
            <ListItemText primary={text} primaryTypographyProps={{ fontWeight: 'medium' }} />
          </ListItem>
        ))}
      </List>

      {/* Footer */}
      <Box sx={{ px: 3, py: 2, borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary" noWrap>
          © 2025 My Company
        </Typography>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />

        {/* App Bar */}
        <AppBar
          position="fixed"
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: 'primary.main' }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' } }}
              aria-label="open navigation drawer"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
              Dashboard
            </Typography>

            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search tasks, projects…"
                inputProps={{ 'aria-label': 'search' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Search>

            <Tooltip title="Notifications">
              <IconButton sx={{ ml: 1 }} color="inherit" aria-label="show notifications">
                <Badge badgeContent={4} color="secondary">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Profile avatar at top right */}
            <Box sx={{ ml: 2 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: 'secondary.main', fontWeight: 'bold' }}>
                R
              </Avatar>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Navigation Drawer */}
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="sidebar navigation">
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
            id="mobile-navigation"
            aria-modal="true"
          >
            {drawerContent}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', sm: 'block' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
            open
            aria-hidden="false"
          >
            {drawerContent}
          </Drawer>
        </Box>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 4,
            bgcolor: 'background.default',
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            minHeight: '100vh',
          }}
        >
          <Toolbar />

          {/* Profile Overview */}
          <Container maxWidth="xl">
            <Grid container spacing={4}>
              {}
              <Grid item xs={12} md={4}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Profile Overview
                </Typography>

                {}
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Box sx={{ flex: '0 0 auto', minWidth: 220 }}>
                    <ProfileCard />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 260 }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      Team Members
                    </Typography>

                    <Paper variant="outlined" sx={{ p: 0 }}>
                      <List dense>
                        {teamMembers.map((m) => (
                          <ListItem key={m.id} secondaryAction={<Button size="small" variant="outlined" color="primary" sx={{ textTransform: 'none', fontSize: '0.7rem', py: 0.3, px: 0.6, minWidth: 'fit-content', whiteSpace: 'nowrap' }} onClick={() => handleMessage(m.name)}>Message</Button>}>
                            <ListItemAvatar>
                              <Badge
                                overlap="circular"
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                color={getAvailabilityColor(m.availability)}
                                variant="dot"
                                sx={{
                                  '& .MuiBadge-badge': {
                                    height: 12,
                                    minWidth: 12,
                                    borderRadius: '50%',
                                    boxShadow: '0 0 0 2px white',
                                  },
                                }}
                              >
                                <Avatar sx={{ bgcolor: m.avatarBg, width: 44, height: 44 }}>{m.initials}</Avatar>
                              </Badge>
                            </ListItemAvatar>
                            <ListItemText
                              primary={<Typography sx={{ fontWeight: 600 }}>{m.name}</Typography>}
                              secondary={<Typography variant="caption" noWrap>{m.role} · {m.availability}</Typography>}
                              sx={{ mr: 0.5 }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Paper>
                  </Box>
                </Box>

                {}
                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h5" fontWeight="bold">
                      Projects
                    </Typography>
                    {favorites.size > 0 && (
                      <Chip label={`${favorites.size} Starred`} size="small" icon={<StarIcon sx={{ fontSize: 14 }} />} />
                    )}
                  </Box>

                  <Box
                    sx={{
                      display: 'grid',
                      gridAutoFlow: 'column',
                      gridTemplateRows: 'repeat(2, auto)',
                      gap: 2,
                      overflowX: 'auto',
                      scrollBehavior: 'smooth',
                      pb: 2,
                      '&::-webkit-scrollbar': { height: 8 },
                      '&::-webkit-scrollbar-track': { backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 3 },
                      '&::-webkit-scrollbar-thumb': {
                        backgroundColor: 'primary.main',
                        borderRadius: 3,
                        '&:hover': { backgroundColor: 'primary.dark' },
                      },
                      scrollSnapType: 'x mandatory',
                    }}
                  >
                    {filteredProjects.map(({ id, title, description, image }) => (
                      <Card
                        key={id}
                        sx={{
                          width: 260,
                          scrollSnapAlign: 'start',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-start',
                          position: 'relative',
                          '&:hover': { boxShadow: 6 },
                        }}
                        variant="outlined"
                      >
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            zIndex: 10,
                            bgcolor: 'rgba(255,255,255,0.9)',
                            '&:hover': { bgcolor: 'rgba(255,255,255,1)' },
                          }}
                          onClick={() => toggleFavorite(id)}
                        >
                          {favorites.has(id) ? (
                            <StarIcon sx={{ fontSize: 20, color: 'warning.main' }} />
                          ) : (
                            <StarBorderIcon sx={{ fontSize: 20 }} />
                          )}
                        </IconButton>

                        <Box sx={{ px: 2, pt: 2 }}>
                          <Typography variant="h6" fontWeight="bold" noWrap>
                            {title}
                          </Typography>
                        </Box>
                        <Box sx={{ height: 220, overflow: 'hidden' }}>
                          <CardMedia component="img" image={image} alt={`${title} overview`} sx={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#f0f0f0', display: 'block' }} />
                        </Box>
                        <CardContent sx={{ pt: 1, pb: 2, px: 2 }}>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {description}
                          </Typography>
                        </CardContent>
                        <CardActions sx={{ justifyContent: 'flex-end', pt: 0, pb: 1, px: 2 }}>
                          <Button size="small" variant="outlined" color="primary" onClick={() => handleViewProject(id)}>View</Button>
                        </CardActions>
                      </Card>
                    ))}
                  </Box>
                </Box>

                {}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Team Workload
                  </Typography>
                  <TasksTable filteredTasks={filteredTasks} />
                </Box>
              </Grid>

              {}
              <Grid item xs={12} md={8}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  System Overview
                </Typography>

                {/* Metrics Cards */}
                <Grid container spacing={2}>
                  {dashboardMetrics.map((metric, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Paper
                        sx={{
                          p: 2.5,
                          bgcolor: 'background.paper',
                          borderRadius: 2,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                              {metric.label}
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: `${metric.color}.main` }}>
                              {metric.value}{metric.label.includes('Rate') ? '%' : ''}
                            </Typography>
                          </Box>
                          <Typography variant="h5">{metric.icon}</Typography>
                        </Box>
                        {metric.label.includes('Rate') && (
                          <Box sx={{ mt: 2 }}>
                            <LinearProgress variant="determinate" value={metric.value} sx={{ height: 6, borderRadius: 3 }} />
                          </Box>
                        )}
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              {}
               <Grid item xs={12}>
                 <Typography variant="h5" fontWeight="bold" gutterBottom>
                   View
                 </Typography>
                
                 <AccordionSection />
               </Grid>
             </Grid>
           </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
