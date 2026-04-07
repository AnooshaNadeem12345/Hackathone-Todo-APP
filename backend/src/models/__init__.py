"""
SQLModel base and model registry.

This module initializes the SQLModel base class and provides
a central location for model imports.
"""

from sqlmodel import SQLModel

# Import all models here to register them with SQLModel metadata
# This ensures all models are available for Alembic autogeneration
from .task import Task  # noqa: F401
from .conversation import Conversation  # noqa: F401
from .message import Message  # noqa: F401

__all__ = ["SQLModel", "Task", "Conversation", "Message"]
