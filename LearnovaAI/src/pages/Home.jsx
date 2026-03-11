import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  AppBar, 
  Toolbar, 
  Button, 
  IconButton,
  Grid,
  Card,
  CardContent,
  CardActions,
  Avatar
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            LearnovaAI
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body1" sx={{ mr: 2 }}>
              Welcome, {user.name || user.email}
            </Typography>
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Dashboard
        </Typography>
        <Typography variant="h6" component="p" align="center" color="textSecondary" paragraph>
          Your intelligent learning companion. Explore our features and start your journey today!
        </Typography>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          {[1, 2, 3].map((card) => (
            <Grid item key={card} xs={12} sm={6} md={4}>
              <Card>
                <CardContent>
                  <Typography gutterBottom variant="h5" component="h2">
                    Learning Track {card}
                  </Typography>
                  <Typography>
                    Explore personalized content and AI-driven recommendations for your learning path.
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button size="small">Continue</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
