import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

from app.models.lesson import LessonStatus


class GrammarRuleRead(BaseModel):
    id: uuid.UUID
    title: str
    explanation: str
    position: int

    model_config = ConfigDict(from_attributes=True)


class VocabularyItemRead(BaseModel):
    id: uuid.UUID
    german: str
    arabic: str
    english: str
    position: int

    model_config = ConfigDict(from_attributes=True)


class TeacherNoteRead(BaseModel):
    id: uuid.UUID
    content: str
    position: int

    model_config = ConfigDict(from_attributes=True)


class LessonResultRead(BaseModel):
    id: uuid.UUID
    lesson_id: uuid.UUID
    title: str
    summary: str
    grammar: list[GrammarRuleRead] = Field(validation_alias="grammar_rules")
    vocabulary: list[VocabularyItemRead] = Field(validation_alias="vocabulary_items")
    teacher_notes: list[TeacherNoteRead]
    created_at: datetime

    model_config = ConfigDict(from_attributes=True, populate_by_name=True)


class LessonRead(BaseModel):
    id: uuid.UUID
    user_id: uuid.UUID
    status: LessonStatus
    original_filename: str
    audio_path: str | None
    audio_duration_seconds: int | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
