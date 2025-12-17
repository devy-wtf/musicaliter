import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Avatar,
  Stack,
} from '@mui/material';
import { Music } from 'lucide-react';

export default function ArtistCard({ artist }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/artist/${artist.id}`);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            bgcolor: 'primary.main',
            fontSize: '1.5rem',
          }}
        >
          {artist.artist_name ? artist.artist_name.charAt(0).toUpperCase() : <Music />}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" component="h3" gutterBottom>
            {artist.artist_name || artist.username}
          </Typography>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={artist.genre || 'Indie'}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Typography variant="caption" color="text.secondary">
              Nuevo artista
            </Typography>
          </Stack>
        </Box>
      </Box>

      {artist.bio && (
        <CardContent sx={{ pt: 0 }}>
          <Typography variant="body2" color="text.secondary" noWrap>
            {artist.bio}
          </Typography>
        </CardContent>
      )}
    </Card>
  );
}