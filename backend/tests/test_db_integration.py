import uuid
import pytest
from sqlalchemy import select, text
from sqlalchemy.orm import selectinload
from sqlalchemy.exc import IntegrityError
from app.db.session import engine, AsyncSessionLocal
from app.models.lesson import Lesson, LessonStatus
from app.models.lesson_result import LessonResult, GrammarRule, VocabularyItem, TeacherNote
from app.schemas.lesson import LessonResultRead

@pytest.fixture(scope="session")
def anyio_backend():
    return "asyncio"

# Integration tests only run when MARKED.
pytestmark = pytest.mark.integration

@pytest.mark.asyncio
async def test_database_schema_and_integrity():
    # Because Postgres migrations are applied externally via alembic upgrade head
    # we don't recreate them here.
    
    # 1. ORM Verification
    async with AsyncSessionLocal() as session:
        # Create Lesson
        lesson_id = uuid.uuid4()
        user_id = uuid.uuid4()
        lesson = Lesson(id=lesson_id, user_id=user_id, status=LessonStatus.processing, original_filename="test.mp3")
        session.add(lesson)
        await session.flush() # flush to get lesson in DB

        # Create LessonResult
        result_id = uuid.uuid4()
        result = LessonResult(id=result_id, lesson_id=lesson_id, title="Test Result", summary="It works")
        
        # Add Rules, Vocabs, Notes
        rule1 = GrammarRule(lesson_result_id=result_id, title="Rule 1", explanation="Explain 1", position=0)
        vocab1 = VocabularyItem(lesson_result_id=result_id, german="Apfel", arabic="تفاحة", english="Apple", position=0)
        note1 = TeacherNote(lesson_result_id=result_id, content="Note 1", position=0)
        
        result.grammar_rules.append(rule1)
        result.vocabulary_items.append(vocab1)
        result.teacher_notes.append(note1)
        
        session.add(result)
        await session.commit()
    
    # Reload the result and verify relationships
    async with AsyncSessionLocal() as session:
        stmt = select(LessonResult).where(LessonResult.lesson_id == lesson_id).options(
            selectinload(LessonResult.grammar_rules),
            selectinload(LessonResult.vocabulary_items),
            selectinload(LessonResult.teacher_notes)
        )
        res = await session.execute(stmt)
        reloaded_result = res.scalar_one_or_none()
        
        assert reloaded_result is not None
        assert len(reloaded_result.grammar_rules) == 1
        assert len(reloaded_result.vocabulary_items) == 1
        assert len(reloaded_result.teacher_notes) == 1
        
        # Serialize
        serialized = LessonResultRead.model_validate(reloaded_result)
        serialized_data = serialized.model_dump()
        assert serialized_data["grammar"][0]["title"] == "Rule 1"

    # 4. One-to-One Constraint Verification
    async with AsyncSessionLocal() as session:
        # attempt to create a second lesson result
        duplicate_result = LessonResult(lesson_id=lesson_id, title="Dup", summary="Dup")
        session.add(duplicate_result)
        with pytest.raises(IntegrityError):
            await session.commit()
        await session.rollback()

    # 5. Cascade Verification
    async with AsyncSessionLocal() as session:
        stmt = select(Lesson).where(Lesson.id == lesson_id)
        res = await session.execute(stmt)
        lesson_to_delete = res.scalar_one()
        await session.delete(lesson_to_delete)
        await session.commit()
    
    # Verify everything deleted in DB natively (not just ORM)
    async with engine.connect() as conn:
        res = await conn.execute(text(f"SELECT COUNT(*) FROM lesson_results WHERE id = '{result_id}'"))
        count = res.scalar()
        assert count == 0
        
        res = await conn.execute(text(f"SELECT COUNT(*) FROM vocabulary_items WHERE lesson_result_id = '{result_id}'"))
        count = res.scalar()
        assert count == 0
