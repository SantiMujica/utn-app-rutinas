from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
from app.api.deps import get_session
from app.schemas.esquemas import RutinaCreate, RutinaRead, RutinaUpdate
from app.repositories.rutina_repo import RutinaRepo
from sqlalchemy.exc import IntegrityError

router = APIRouter()
repo = RutinaRepo()

@router.get("/")
def listar_rutinas(
    skip: int = 0, 
    limit: int = 10, 
    session: Session = Depends(get_session)
):
    """
    Obtiene rutinas paginadas.
    Retorna un diccionario con 'data' (lista) y 'total' (cantidad).
    """
    rutinas = repo.get_all(session, skip=skip, limit=limit)
    total = repo.count(session)
    
    # Devolvemos estructura nueva para paginación
    return {
        "data": rutinas,
        "total": total
    }

@router.get("/buscar", response_model=List[RutinaRead])
def buscar_rutinas(nombre: str, session: Session = Depends(get_session)):
    return repo.search_by_name(session, nombre)

@router.get("/{id}", response_model=RutinaRead)
def obtener_rutina(id: int, session: Session = Depends(get_session)):
    rutina = repo.get_by_id(session, id)
    if not rutina:
        raise HTTPException(status_code=404, detail="Rutina no encontrada")
    return rutina

@router.post("/", response_model=RutinaRead, status_code=status.HTTP_201_CREATED)
def crear_rutina(rutina: RutinaCreate, session: Session = Depends(get_session)):
    try:
        return repo.create(session, rutina)
    except IntegrityError:
        session.rollback()
        raise HTTPException(status_code=400, detail="Ya existe una rutina con ese nombre")

@router.put("/{id}", response_model=RutinaRead)
def modificar_rutina(id: int, rutina_in: RutinaUpdate, session: Session = Depends(get_session)):
    try:
        updated = repo.update(session, id, rutina_in)
    except IntegrityError:
        session.rollback()
        raise HTTPException(status_code=400, detail="Error de integridad (posible nombre duplicado)")
    
    if not updated:
        raise HTTPException(status_code=404, detail="Rutina no encontrada")
    return updated

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_rutina(id: int, session: Session = Depends(get_session)):
    success = repo.delete(session, id)
    if not success:
        raise HTTPException(status_code=404, detail="Rutina no encontrada")
    return None