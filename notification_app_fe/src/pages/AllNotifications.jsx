import React from 'react';
import { Box, Card, CardContent, Typography, Chip, Grid } from '@mui/material';

export default function AllNotifications({ notifications }) {
  return (
    <Box sx={{ mt: 3, mb: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#333' }}>
        Campus Updates
      </Typography>
      
      {notifications.length === 0 ? (
        <Typography>Loading notifications...</Typography>
      ) : (
        <Grid container spacing={2}>
          {notifications.map((notif) => (
            <Grid item xs={12} key={notif.ID}>
              <Card 
                sx={{ 
                  borderLeft: notif.isRead ? '5px solid #ccc' : '5px solid #2e7d32', 
                  backgroundColor: notif.isRead ? '#fafafa' : '#ffffff',
                  boxShadow: notif.isRead ? 1 : 3
                }}
              >
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Chip
                      label={notif.Type}
                      color={
                        notif.Type === 'Placement' ? 'primary' : 
                        notif.Type === 'Result' ? 'error' : 
                        'default'
                      }
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {notif.Timestamp}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="body1" 
                    sx={{ fontWeight: notif.isRead ? 'normal' : '500', mt: 1 }}
                  >
                    {notif.Message}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}