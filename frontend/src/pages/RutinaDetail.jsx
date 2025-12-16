import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Chip, 
  Divider, 
  Box, 
  Button,
  Paper,
  CircularProgress,
  Alert
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon, 
  Edit as EditIcon, 
  CalendarToday as CalendarIcon 
} from '@mui/icons-material';
import api from '../api/axiosClient';

// Orden correcto de la semana para mostrar
const ORDEN_DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

const RutinaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rutina, setRutina] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRutina = async () => {
      try {
        const { data } = await api.get(`/rutinas/${id}`);
        setRutina(data);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar la rutina. Tal vez fue eliminada.");
      } finally {
        setLoading(false);
      }
    };
    fetchRutina();
  }, [id]);

  if (loading) return <Box display="flex" justifyContent="center" mt={5}><CircularProgress /></Box>;
  if (error) return <Container sx={{ mt: 5 }}><Alert severity="error">{error}</Alert></Container>;
  if (!rutina) return null;

  // --- LÓGICA DE AGRUPACIÓN ---
  const ejerciciosPorDia = rutina.ejercicios.reduce((acc, ejercicio) => {
    const dia = ejercicio.dia_semana;
    if (!acc[dia]) {
      acc[dia] = [];
    }
    acc[dia].push(ejercicio);
    return acc;
  }, {});

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      {/* BOTÓN VOLVER */}
      <Button startIcon={<ArrowBackIcon />} component={Link} to="/" sx={{ mb: 2 }}>
        Volver al listado
      </Button>

      {/* CABECERA DE LA RUTINA */}
      <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" color="primary">
              {rutina.nombre}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
              {rutina.descripcion || "Sin descripción disponible."}
            </Typography>
            <Chip 
              icon={<CalendarIcon />} 
              label={`Creada el: ${new Date(rutina.fecha_creacion).toLocaleDateString()}`} 
              variant="outlined" 
            />
          </Box>
          <Button 
            variant="contained" 
            startIcon={<EditIcon />} 
            onClick={() => navigate(`/editar-rutina/${id}`)}
          >
            Editar
          </Button>
        </Box>
      </Paper>

      {/* LISTADO DE EJERCICIOS POR DÍA */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3, borderBottom: '2px solid', borderColor: 'primary.main', display: 'inline-block' }}>
        Plan de Entrenamiento
      </Typography>

      {ORDEN_DIAS.map((dia) => {
        const ejerciciosDelDia = ejerciciosPorDia[dia];
        
        // Si no hay ejercicios para este día, no renderizamos nada
        if (!ejerciciosDelDia || ejerciciosDelDia.length === 0) return null;

        return (
          <Box key={dia} sx={{ mb: 5 }}>
            <Typography variant="h5" color="secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
              {dia}
            </Typography>
            
            <Grid container spacing={2}>
              {ejerciciosDelDia
                // Ordenamos por el campo 'orden' antes de mostrar
                .sort((a, b) => a.orden - b.orden)
                .map((ejercicio) => (
                <Grid item xs={12} key={ejercicio.id}>
                  <Card variant="outlined" sx={{ '&:hover': { boxShadow: 3, borderColor: 'primary.main' }, transition: '0.3s' }}>
                    <CardContent sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                      
                      {/* Nombre y Notas */}
                      <Box sx={{ flexGrow: 1, width: '100%' }}>
                        <Typography variant="h6" component="div">
                          {ejercicio.nombre}
                        </Typography>
                        {ejercicio.notas && (
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontStyle: 'italic' }}>
                             {ejercicio.notas}
                          </Typography>
                        )}
                      </Box>

                      {/* Detalles Técnicos (Series, Reps, Peso) */}
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <Chip label={`${ejercicio.series} Series`} color="primary" variant="outlined" />
                        <Chip label={`${ejercicio.repeticiones} Reps`} color="primary" variant="outlined" />
                        {ejercicio.peso > 0 ? (
                          <Chip label={`${ejercicio.peso} kg`} color="secondary" />
                        ) : (
                          <Chip label="Peso Corporal" variant="outlined" />
                        )}
                      </Box>

                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
      })}

      {rutina.ejercicios.length === 0 && (
        <Alert severity="info">Esta rutina no tiene ejercicios asignados aún.</Alert>
      )}
    </Container>
  );
};

export default RutinaDetail;