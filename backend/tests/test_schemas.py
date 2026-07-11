import uuid
from datetime import datetime, timezone
import pytest
from pydantic import ValidationError
from app.schemas.lesson import (
    LessonRead,
    LessonResultRead,
    GrammarRuleRead,
    VocabularyItemRead,
    TeacherNoteRead,
)
from app.models.lesson import LessonStatus


def test_lesson_status_enum():
    assert LessonStatus.uploading == "uploading"
    assert LessonStatus.queued == "queued"
    assert LessonStatus.processing == "processing"
    assert LessonStatus.completed == "completed"
    assert LessonStatus.failed == "failed"


def test_pydantic_schema_validation():
    lesson_id = uuid.uuid4()
    user_id = uuid.uuid4()
    now = datetime.now(timezone.utc)

    # Test valid lesson
    lesson = LessonRead(
        id=lesson_id,
        user_id=user_id,
        status=LessonStatus.completed,
        original_filename="class_recording.mp3",
        audio_path="/audio/1.mp3",
        audio_duration_seconds=3600,
        created_at=now,
        updated_at=now,
    )
    assert lesson.status == "completed"

    # Test nested LessonResultRead
    grammar = GrammarRuleRead(
        id=uuid.uuid4(), title="Test", explanation="Exp", position=0
    )
    vocab = VocabularyItemRead(
        id=uuid.uuid4(), german="Hallo", arabic="أهلا", english="Hello", position=0
    )
    note = TeacherNoteRead(id=uuid.uuid4(), content="Note", position=0)

    result_read = LessonResultRead(
        id=uuid.uuid4(),
        lesson_id=lesson_id,
        title="Lesson 1",
        summary="A summary",
        grammar_rules=[grammar],
        vocabulary_items=[vocab],
        teacher_notes=[note],
        created_at=now,
    )

    # Based on the populate_by_name and aliases, .grammar maps to 'grammar_rules' during validation
    data_dict = result_read.model_dump()
    assert data_dict["grammar"][0]["title"] == "Test"
    assert data_dict["vocabulary"][0]["german"] == "Hallo"


def test_pydantic_invalid_enum():
    with pytest.raises(ValidationError):
        LessonRead(
            id=uuid.uuid4(),
            user_id=uuid.uuid4(),
            status="invalid_status",
            original_filename="test.mp3",
            audio_path=None,
            audio_duration_seconds=None,
            created_at=datetime.now(timezone.utc),
            updated_at=datetime.now(timezone.utc),
        )
