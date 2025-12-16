from sqlalchemy import func
from sqlmodel import Session, select, col
from app.models.modelo_datos import Rutina, Ejercicio
from app.schemas.esquemas import RutinaCreate, RutinaUpdate

class RutinaRepo:
    def create(self, session: Session, obj_in: RutinaCreate) -> Rutina:
        # 1. Crear Rutina
        db_rutina = Rutina(
            nombre=obj_in.nombre,
            descripcion=obj_in.descripcion
        )
        session.add(db_rutina)
        session.commit()
        session.refresh(db_rutina)

        # 2. Crear Ejercicios asociados
        for ex in obj_in.ejercicios:
            db_ejercicio = Ejercicio.model_validate(ex)
            db_ejercicio.rutina_id = db_rutina.id
            session.add(db_ejercicio)
        
        session.commit()
        session.refresh(db_rutina)
        return db_rutina

    def get_all(self, session: Session, skip: int = 0, limit: int = 10) -> list[Rutina]:
        return session.exec(select(Rutina).offset(skip).limit(limit)).all()

    # Para saber cuántas páginas generar
    def count(self, session: Session) -> int:
        return session.exec(select(func.count(col(Rutina.id)))).one()
    
    def get_by_id(self, session: Session, id: int) -> Rutina | None:
        return session.get(Rutina, id)

    def search_by_name(self, session: Session, nombre_parcial: str) -> list[Rutina]:
        statement = select(Rutina).where(col(Rutina.nombre).ilike(f"%{nombre_parcial}%"))
        return session.exec(statement).all()

    def update(self, session: Session, id: int, obj_in: RutinaUpdate) -> Rutina | None:
        db_rutina = session.get(Rutina, id)
        if not db_rutina:
            return None

        # 1. Actualizar campos simples de la rutina
        if obj_in.nombre is not None:
            db_rutina.nombre = obj_in.nombre
        if obj_in.descripcion is not None:
            db_rutina.descripcion = obj_in.descripcion
        
        session.add(db_rutina)

        # 2. Actualizar ejercicios 
        if obj_in.ejercicios is not None:
            # a. Eliminar ejercicios viejos
            for ex_viejo in db_rutina.ejercicios:
                session.delete(ex_viejo)
            
            # b. Crear ejercicios nuevos
            for ex_nuevo in obj_in.ejercicios:
                db_ex = Ejercicio.model_validate(ex_nuevo)
                db_ex.rutina_id = db_rutina.id
                session.add(db_ex)

        session.commit()
        session.refresh(db_rutina)
        return db_rutina

    def delete(self, session: Session, id: int) -> bool:
        rutina = session.get(Rutina, id)
        if not rutina:
            return False
        session.delete(rutina)
        session.commit()
        return True