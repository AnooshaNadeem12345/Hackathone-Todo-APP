"""
Task SQLModel definition.

Represents a personal task item owned by a single user.
All task operations enforce user ownership at the service layer.
"""

import uuid
from datetime import datetime
from typing import Optional
from uuid import UUID

from sqlmodel import Field, SQLModel


class TaskBase(SQLModel):
    """
    Base Task schema with shared fields.

    Contains common fields used across all task-related schemas.
    """

    title: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Task title (required, 1-200 characters)",
    )
    description: Optional[str] = Field(
        None,
        max_length=2000,
        description="Detailed task description (optional, max 2000 characters)",
    )
    completed: bool = Field(
        default=False,
        description="Task completion status",
    )


class Task(TaskBase, table=True):
    """
    Database Task model.

    Represents a task stored in the database with full metadata.
    All queries must filter by user_id to enforce user ownership.
    """

    __tablename__ = "tasks"

    id: UUID = Field(
        default_factory=uuid.uuid4,
        primary_key=True,
        description="Unique task identifier (UUID)",
    )
    user_id: UUID = Field(
        ...,
        nullable=False,
        index=True,
        description="Owning user's identifier (enforced at service layer)",
    )
    created_at: datetime = Field(
        default_factory=datetime.utcnow,
        description="Task creation timestamp (UTC)",
    )
    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column_kwargs={"onupdate": datetime.utcnow},
        description="Last modification timestamp (UTC)",
    )


class TaskCreate(SQLModel):
    """
    Schema for task creation input.

    Used when creating a new task. Does not include id or timestamps.
    """

    title: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Task title (required, 1-200 characters)",
    )
    description: Optional[str] = Field(
        None,
        max_length=2000,
        description="Detailed task description (optional, max 2000 characters)",
    )


class TaskUpdate(SQLModel):
    """
    Schema for task update input.

    All fields are optional. Only provided fields will be updated.
    """

    title: Optional[str] = Field(
        None,
        min_length=1,
        max_length=200,
        description="Task title (optional, 1-200 characters)",
    )
    description: Optional[str] = Field(
        None,
        max_length=2000,
        description="Detailed task description (optional, max 2000 characters)",
    )
    completed: Optional[bool] = Field(
        None,
        description="Task completion status (optional)",
    )


class TaskResponse(TaskBase):
    """
    Schema for task response.

    Includes all task fields plus metadata (id, user_id, timestamps).
    Used for API responses to prevent data leakage.
    """

    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        """Pydantic configuration for ORM mode."""

        from_attributes = True
