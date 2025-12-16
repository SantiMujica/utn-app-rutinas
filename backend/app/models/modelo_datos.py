from sqlmodel import SQLModel, Field, Relationship
from typing import List, Optional
from datetime import datetime
from enum import Enum

class DiaSemana(str, Enum):
    LUNES = "Lunes"
    MARTES = "Martes"
    MIERCOLES = "Miércoles"
    JUEVES = "Jueves"
    VIERNES = "Viernes"
    SABADO = "Sábado"
    DOMINGO = "Domingo"

# Modelo que representa la tabla 'ejercicios' 
class Ejercicio(SQLModel, table=True):
    __tablename__ = "ejercicios"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True) 
    dia_semana: DiaSemana
    series: int
    repeticiones: int
    peso: Optional[float] = None
    notas: Optional[str] = None
    orden: int = Field(default=1)

    # Clave foránea y Relación
    rutina_id: Optional[int] = Field(default=None, foreign_key="rutinas.id", ondelete="CASCADE")
    rutina: "Rutina" = Relationship(back_populates="ejercicios")

# Modelo que representa la tabla 'rutinas'
class Rutina(SQLModel, table=True):
    __tablename__ = "rutinas"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(unique=True, index=True)
    descripcion: Optional[str] = None
    fecha_creacion: datetime = Field(default_factory=datetime.now)

    # Relación uno a muchos (Una rutina tiene muchos ejercicios)
    ejercicios: List[Ejercicio] = Relationship(back_populates="rutina", sa_relationship_kwargs={"cascade": "all, delete-orphan"})