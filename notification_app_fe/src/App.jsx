import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, CssBaseline } from '@mui/material';


import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';

function App() {
  const [notifications, setNotifications] = useState([]);

  
  const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZGl0eWFwcmFrYXNoZ3VwdGE3NkBtcGdpLmVkdS5pbiIsImV4cCI6MTc4MTE3MDY2MSwiaWF0IjoxNzgxMTY5NzYxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYzc4MzNjMTItM2JjMy00ZWE4LWEwYzgtNGQ4NWRhNWY2ZGFjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWRpdHlhIHByYWthc2ggZ3VwdGEiLCJzdWIiOiI5NzdlZTg2OS0xYzRjLTRiMTctYWVhNC1kMzczYjQ4ZDk0YzQifSwiZW1haWwiOiJhZGl0eWFwcmFrYXNoZ3VwdGE3NkBtcGdpLmVkdS5pbiIsIm5hbWUiOiJhZGl0eWEgcHJha2FzaCBndXB0YSIsInJvbGxObyI6IjIzMDA0NjAxMjAwMDciLCJhY2Nlc3NDb2RlIjoiQkFWRFNoIiwiY2xpZW50SUQiOiI5NzdlZTg2OS0xYzRjLTRiMTctYWVhNC1kMzczYjQ4ZDk0YzQiLCJjbGllbnRTZWNyZXQiOiJyZVpjR1JraHJDZ01yeUh4In0.AjEjjPlYLGRSk1mxOMCCCYjUZV2uh8REgmLeajIsriM"; 

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/evaluation-service/notifications', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${TOKEN}`
        }
      });
      const data = await response.json();
      
    // Har notification mein 'isRead: false' add kar rahe hain taaki hum read/unread track kar sakein
      const notificationsWithStatus = data.notifications.map(notif => ({
        ...notif,
        isRead: false 
      }));
      
      setNotifications(notificationsWithStatus);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  return (
    <Router>
      <CssBaseline />
      <AppBar position="static" sx={{ backgroundColor: '#2e7d32' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Affordmed Campus
          </Typography>
          <Button color="inherit" component={Link} to="/">All Notifications</Button>
          <Button color="inherit" component={Link} to="/priority">Priority Inbox</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<AllNotifications notifications={notifications} />} />
          <Route path="/priority" element={<PriorityInbox notifications={notifications} />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
