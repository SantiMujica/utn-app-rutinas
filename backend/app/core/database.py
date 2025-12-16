from sqlmodel import SQLModel, create_engine, Session
from app.core.configuracion import settings

# Crear el motor de base de datos
# echo=True imprime las consultas SQL en la consola (útil para depurar)
engine = create_engine(settings.DATABASE_URL, echo=True)

def init_db():
    """
    Crea las tablas en la base de datos si no existen.
    """
    # IMPORTANTE: Importamos los modelos aquí para que SQLModel los registre
    # antes de llamar a create_all. Si no haces esto, no se crean las tablas.
    from app.models import modelo_datos  # noqa: F401
    
    SQLModel.metadata.create_all(engine)

def get_session():
    """
    Generador de dependencias para obtener una sesión de base de datos.
    Se usa en los endpoints: def endpoint(session: Session = Depends(get_session))
    """
    with Session(engine) as session:
        yield session