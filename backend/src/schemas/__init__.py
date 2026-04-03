"""
Schemas module for Pydantic models.

This module contains:
- common: Common response schemas (APIResponse, ErrorDetail, etc.)
- tasks: Task-specific schemas (TaskCreate, TaskUpdate, TaskResponse)
"""

from .common import (
    APIResponse,
    APIErrorResponse,
    ErrorDetail,
    PaginatedResponse,
)
from .tasks import (
    TaskCreate,
    TaskUpdate,
    TaskResponse,
)

__all__ = [
    "APIResponse",
    "APIErrorResponse",
    "ErrorDetail",
    "PaginatedResponse",
    "TaskCreate",
    "TaskUpdate",
    "TaskResponse",
]
