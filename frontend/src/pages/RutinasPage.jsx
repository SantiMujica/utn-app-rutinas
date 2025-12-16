import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  TextField, 
  InputAdornment, 
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Tooltip,
  CircularProgress
} from '@mui/material';
import { 
  Search as SearchIcon, 
  Add as AddIcon, 
  Delete as DeleteIcon, 
  Visibility as VisibilityIcon,
  Edit as EditIcon 
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import api from '../api/axiosClient';

const RutinasPage = () => {
  const [rutinas, setRutinas] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // Estados para Paginación
  const [page, setPage] = useState(0); // Página actual (empieza en 0)
  const [rowsPerPage, setRowsPerPage] = useState(5); // Rutinas por página

  // Estado para Búsqueda
  const [searchTerm, setSearchTerm] = useState('');

  // Cargar Rutinas
  const fetchRutinas = async () => {
    setLoading(true);
    try {
      if (searchTerm) {
        // Si hay búsqueda, usamos el endpoint de buscar (sin paginación compleja por ahora)
        const { data } = await api.get(`/rutinas/buscar?nombre=${searchTerm}`);
        setRutinas(data);
        setTotal(data.length); 
      } else {
        // Si NO hay búsqueda, usamos la paginación del servidor
        // skip = pagina * cantidad_por_pagina
        const skip = page * rowsPerPage;
        const { data } = await api.get(`/rutinas/?skip=${skip}&limit=${rowsPerPage}`);
        
        // El backend ahora devuelve { data: [...], total: 100 }
        setRutinas(data.data);
        setTotal(data.total);
      }
    } catch (error) {
      console.error("Error al cargar rutinas:", error);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
        fetchRutinas();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [page, rowsPerPage, searchTerm]);

  // Manejo de cambios en paginación
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); 
  };

  // Manejo de eliminación
  const handleDelete = async (id, nombre) => {
    if (window.confirm(`¿Eliminar "${nombre}"?`)) {
      try {
        await api.delete(`/rutinas/${id}`);
        fetchRutinas(); // Recargar la tabla
      } catch (error) {
        alert("Error al eliminar.");
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* CABECERA */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Rutinas
        </Typography>
        
      </Box>

      {/* BARRA DE BÚSQUEDA */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(0); // Resetear a página 0 al buscar
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"><SearchIcon /></InputAdornment>
            ),
          }}
        />
      </Paper>

      {/* TABLA DE DATOS */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Fecha Creación</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                 <TableRow>
                   <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                     <CircularProgress />
                   </TableCell>
                 </TableRow>
              ) : rutinas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography color="textSecondary">No se encontraron resultados</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                rutinas.map((rutina) => (
                  <TableRow hover key={rutina.id}>
                    <TableCell component="th" scope="row" sx={{ fontWeight: 'bold' }}>
                      {rutina.nombre}
                    </TableCell>
                    <TableCell>{rutina.descripcion || '-'}</TableCell>
                    <TableCell>
                      {new Date(rutina.fecha_creacion).toLocaleDateString()}
                    </TableCell>
                
                    <TableCell align="right">
                      <Tooltip title="Ver Detalle">
                        <IconButton color="info" component={Link} to={`/rutina/${rutina.id}`}>
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Editar">
                        <IconButton color="primary" component={Link} to={`/editar-rutina/${rutina.id}`}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Eliminar">
                        <IconButton color="error" onClick={() => handleDelete(rutina.id, rutina.nombre)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        
        {/* PAGINACIÓN */}
        {!searchTerm && (
            <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={total} // Total real que viene del backend
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Filas por página"
            />
        )}
      </Paper>
    </Container>
  );
};

export default RutinasPage;