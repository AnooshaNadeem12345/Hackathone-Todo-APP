"""
Database connection setup using SQLModel and SQLAlchemy.

Provides async engine and session factory for database operations.
Configured for Neon Serverless PostgreSQL with tasks schema.
"""

from collections.abc import AsyncGenerator
from typing import Annotated

from fastapi import Depends
from sqlmodel import SQLModel, create_engine, Session
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

from .config import get_settings


# Create async engine for Neon PostgreSQL
engine = create_async_engine(
    url=get_settings().database_url,
    echo=get_settings().debug,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20,
    connect_args={"ssl": "require"},  # Neon requires SSL
)

# Async session factory
async_session_factory = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False,
)


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Dependency that provides a database session.

    Yields an async session and ensures proper cleanup after request.
    Use this as a dependency in FastAPI routes.

    Yields:
        AsyncSession: Database session for the request.

    Example:
        @router.get("/tasks")
        async def get_tasks(db: AsyncSession = Depends(get_db_session)):
            # Use db session here
    """
    async with async_session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


# Type alias for dependency injection
DbSession = Annotated[AsyncSession, Depends(get_db_session)]


async def init_db() -> None:
    """
    Initialize database tables.

    Creates all SQLModel tables in the database.
    Should be called once at application startup.

    Note: In production, use Alembic migrations instead.
    """
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)


async def close_db() -> None:
    """
    Close database connections.

    Should be called once at application shutdown.
    """
    await engine.dispose()
