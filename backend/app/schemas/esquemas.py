from sqlmodel import SQLModel
from typing import List, Optional
from datetime import datetime
from pydantic import field_validator
from app.models.modelo_datos import DiaSemana

# --- Schemas de Ejercicio ---
class EjercicioBase(SQLModel):
    nombre: str
    dia_semana: DiaSemana
    series: int
    repeticiones: int
    peso: Optional[float] = None
    notas: Optional[str] = None
    orden: int

    @field_validator('series', 'repeticiones')
    def validar_positivos(cls, v):
        if v <= 0:
            raise ValueError('Debe ser un número positivo')
        return v
    
    @field_validator('peso')
    def validar_peso(cls, v):
        if v is not None and v < 0:
            raise ValueError('El peso no puede ser negativo')
        return v

class EjercicioCreate(EjercicioBase):
    pass

class EjercicioRead(EjercicioBase):
    id: int
    rutina_id: int

# --- Schemas de Rutina ---
class RutinaBase(SQLModel):
    nombre: str
    descripcion: Optional[str] = None

class RutinaCreate(RutinaBase):
    ejercicios: List[EjercicioCreate]

class RutinaUpdate(SQLModel):
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    ejercicios: Optional[List[EjercicioCreate]] = None

class RutinaRead(RutinaBase):
    id: int
    fecha_creacion: datetime
    ejercicios: List[EjercicioRead] = []