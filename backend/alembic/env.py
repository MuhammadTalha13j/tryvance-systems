from alembic import context
from backend.app.db.base import Base
from backend.app.db.session import engine
from backend.app.models import content  # noqa: F401
config = context.config
target_metadata = Base.metadata
with engine.connect() as connection:
    context.configure(connection=connection, target_metadata=target_metadata, compare_type=True)
    with context.begin_transaction(): context.run_migrations()
