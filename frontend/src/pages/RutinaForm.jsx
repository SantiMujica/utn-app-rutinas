import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Grid, 
  Paper, 
  IconButton, 
  MenuItem, 
  Divider,
  Box,
  Alert,
  Card,
  CardContent
} from '@mui/material';
import { 
  AddCircle as AddIcon, 
  Delete as DeleteIcon, 
  Save as SaveIcon, 
  ArrowBack as ArrowBackIcon 
} from '@mui/icons-material';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api/axiosClient';

const DIAS_SEMANA = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

const RutinaForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Si hay ID, estamos editando
  const isEditMode = Boolean(id);

  // --- ESTADOS ---
  const [rutina, setRutina] = useState({
    nombre: '',
    descripcion: ''
  });

  const [ejercicios, setEjercicios] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- CARGA DE DATOS (SOLO EN EDICIÓN) ---
  useEffect(() => {
    if (isEditMode) {
      const fetchRutina = async () => {
        try {
          const { data } = await api.get(`/rutinas/${id}`);
          setRutina({ nombre: data.nombre, descripcion: data.descripcion || '' });
          setEjercicios(data.ejercicios || []); // Precargamos los ejercicios existentes
        } catch (err) {
          console.error(err);
          setError("No se pudo cargar la rutina para editar.");
        }
      };
      fetchRutina();
    } else {
      // Si es crear nueva, iniciamos con un ejercicio vacío para facilitar
      agregarEjercicio(); 
    }
  }, [id, isEditMode]);

  // --- GESTIÓN DE EJERCICIOS EN MEMORIA ---
  
  const agregarEjercicio = () => {
    setEjercicios([
      ...ejercicios, 
      { 
        nombre: '', 
        dia_semana: 'Lunes', 
        series: 4, 
        repeticiones: 10, 
        peso: 0, 
        notas: '',
        orden: ejercicios.length + 1 
      }
    ]);
  };

  const quitarEjercicio = (index) => {
    const nuevosEjercicios = [...ejercicios];
    nuevosEjercicios.splice(index, 1);
    setEjercicios(nuevosEjercicios);
  };

  const handleEjercicioChange = (index, field, value) => {
    const nuevosEjercicios = [...ejercicios];
    // Convertir a número si es necesario
    if (['series', 'repeticiones', 'peso'].includes(field)) {
      value = value === '' ? 0 : parseFloat(value);
    }
    nuevosEjercicios[index][field] = value;
    setEjercicios(nuevosEjercicios);
  };

  // --- GUARDADO (SUBMIT) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validaciones básicas
    if (!rutina.nombre.trim()) {
      setError("El nombre de la rutina es obligatorio.");
      setLoading(false);
      return;
    }
    if (ejercicios.length === 0) {
      setError("Debes agregar al menos un ejercicio.");
      setLoading(false);
      return;
    }
    // Validar que los ejercicios tengan nombre
    for (let ex of ejercicios) {
      if (!ex.nombre.trim()) {
        setError("Todos los ejercicios deben tener un nombre.");
        setLoading(false);
        return;
      }
    }

    const payload = {
      ...rutina,
      ejercicios: ejercicios // Enviamos la lista completa
    };

    try {
      if (isEditMode) {
        await api.put(`/rutinas/${id}`, payload);
      } else {
        await api.post('/rutinas', payload);
      }
      navigate('/'); // Volver al inicio
    } catch (err) {
      console.error(err);
      // Intentar mostrar el mensaje de error del backend (ej: nombre duplicado)
      const msg = err.response?.data?.detail || "Error al guardar la rutina.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Button startIcon={<ArrowBackIcon />} component={Link} to="/" sx={{ mb: 2 }}>
        Volver
      </Button>

      <Typography variant="h4" gutterBottom>
        {isEditMode ? "Editar Rutina" : "Nueva Rutina"}
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <form onSubmit={handleSubmit}>
        {/* --- DATOS DE LA CABECERA (RUTINA) --- */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Nombre de la Rutina"
                value={rutina.nombre}
                onChange={(e) => setRutina({...rutina, nombre: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Descripción (Opcional)"
                value={rutina.descripcion}
                onChange={(e) => setRutina({...rutina, descripcion: e.target.value})}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* --- LISTA DE EJERCICIOS --- */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5">Ejercicios</Typography>
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />} 
            onClick={agregarEjercicio}
          >
            Agregar Ejercicio
          </Button>
        </Box>

        {ejercicios.map((ejercicio, index) => (
          <Card key={index} sx={{ mb: 2, position: 'relative' }} variant="outlined">
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                {/* Botón Eliminar (esquina superior derecha en móvil, o columna final en desktop) */}
                <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                   <IconButton color="error" onClick={() => quitarEjercicio(index)} size="small">
                      <DeleteIcon />
                   </IconButton>
                </Grid>

                {/* Campos del Ejercicio */}
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Nombre Ejercicio"
                    value={ejercicio.nombre}
                    onChange={(e) => handleEjercicioChange(index, 'nombre', e.target.value)}
                    required
                    size="small"
                  />
                </Grid>
                
                <Grid item xs={6} md={2}>
                  <TextField
                    select
                    fullWidth
                    label="Día"
                    value={ejercicio.dia_semana}
                    onChange={(e) => handleEjercicioChange(index, 'dia_semana', e.target.value)}
                    size="small"
                  >
                    {DIAS_SEMANA.map((dia) => (
                      <MenuItem key={dia} value={dia}>{dia}</MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={3} md={1}>
                  <TextField
                    type="number"
                    fullWidth
                    label="Series"
                    value={ejercicio.series}
                    onChange={(e) => handleEjercicioChange(index, 'series', e.target.value)}
                    size="small"
                    InputProps={{ inputProps: { min: 1 } }}
                  />
                </Grid>

                <Grid item xs={3} md={1}>
                  <TextField
                    type="number"
                    fullWidth
                    label="Reps"
                    value={ejercicio.repeticiones}
                    onChange={(e) => handleEjercicioChange(index, 'repeticiones', e.target.value)}
                    size="small"
                    InputProps={{ inputProps: { min: 1 } }}
                  />
                </Grid>

                <Grid item xs={6} md={2}>
                  <TextField
                    type="number"
                    fullWidth
                    label="Peso (kg)"
                    value={ejercicio.peso || ''}
                    onChange={(e) => handleEjercicioChange(index, 'peso', e.target.value)}
                    size="small"
                    InputProps={{ inputProps: { min: 0 } }}
                  />
                </Grid>

                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Notas (Opcional)"
                    value={ejercicio.notas || ''}
                    onChange={(e) => handleEjercicioChange(index, 'notas', e.target.value)}
                    size="small"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
        
        {ejercicios.length === 0 && (
          <Typography color="text.secondary" align="center" sx={{ mb: 3 }}>
            No hay ejercicios. Presiona "Agregar Ejercicio".
          </Typography>
        )}

        <Button 
          type="submit" 
          variant="contained" 
          size="large" 
          startIcon={<SaveIcon />}
          fullWidth
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? 'Guardando...' : 'Guardar Rutina Completa'}
        </Button>
      </form>
    </Container>
  );
};

export default RutinaForm;