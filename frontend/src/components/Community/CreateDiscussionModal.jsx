import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Stack,
  CircularProgress,
} from '@mui/material';
import toast from 'react-hot-toast';
import { discussionService } from '../../services/discussions';

const CATEGORIES = [
  { value: 'debate', label: 'Debate' },
  { value: 'teoria', label: 'Teoría Musical' },
  { value: 'recomendaciones', label: 'Recomendaciones' },
  { value: 'produccion', label: 'Producción' },
  { value: 'historia', label: 'Historia' },
  { value: 'general', label: 'General' },
];

export default function CreateDiscussionModal({ open, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'general',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error('Título y contenido son obligatorios');
      return;
    }

    setLoading(true);

    try {
      await discussionService.create(formData);
      toast.success('¡Discusión creada exitosamente!');
      
      
      setFormData({
        title: '',
        content: '',
        category: 'general',
      });
      
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Error al crear la discusión');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Nueva Discusión</DialogTitle>
        
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Título"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              autoFocus
            />

            <TextField
              fullWidth
              select
              label="Categoría"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="Contenido"
              name="content"
              value={formData.content}
              onChange={handleChange}
              multiline
              rows={6}
              required
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} disabled={loading}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Crear Discusión'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}