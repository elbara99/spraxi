import uuid
from datetime import datetime, timezone
from sqlalchemy import DateTime, String, Text, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from app.db.base import Base, TimestampMixin


class LessonResult(TimestampMixin, Base):
    __tablename__ = "lesson_results"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    lesson_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("lessons.id", ondelete="CASCADE"), unique=True
    )
    title: Mapped[str] = mapped_column(String)
    summary: Mapped[str] = mapped_column(Text)

    lesson: Mapped["Lesson"] = relationship("Lesson", back_populates="result")  # noqa: F821
    grammar_rules: Mapped[list["GrammarRule"]] = relationship(
        "GrammarRule", back_populates="lesson_result", cascade="all, delete-orphan"
    )
    vocabulary_items: Mapped[list["VocabularyItem"]] = relationship(
        "VocabularyItem", back_populates="lesson_result", cascade="all, delete-orphan"
    )
    teacher_notes: Mapped[list["TeacherNote"]] = relationship(
        "TeacherNote", back_populates="lesson_result", cascade="all, delete-orphan"
    )


class GrammarRule(Base):
    __tablename__ = "grammar_rules"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    lesson_result_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("lesson_results.id", ondelete="CASCADE")
    )
    title: Mapped[str] = mapped_column(String)
    explanation: Mapped[str] = mapped_column(Text)
    position: Mapped[int] = mapped_column(default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    lesson_result: Mapped["LessonResult"] = relationship(
        "LessonResult", back_populates="grammar_rules"
    )


class VocabularyItem(Base):
    __tablename__ = "vocabulary_items"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    lesson_result_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("lesson_results.id", ondelete="CASCADE")
    )
    german: Mapped[str] = mapped_column(String)
    arabic: Mapped[str] = mapped_column(String)
    english: Mapped[str] = mapped_column(String)
    position: Mapped[int] = mapped_column(default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    lesson_result: Mapped["LessonResult"] = relationship(
        "LessonResult", back_populates="vocabulary_items"
    )


class TeacherNote(Base):
    __tablename__ = "teacher_notes"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    lesson_result_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("lesson_results.id", ondelete="CASCADE")
    )
    content: Mapped[str] = mapped_column(Text)
    position: Mapped[int] = mapped_column(default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    lesson_result: Mapped["LessonResult"] = relationship(
        "LessonResult", back_populates="teacher_notes"
    )
