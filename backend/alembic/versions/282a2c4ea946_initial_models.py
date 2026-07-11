"""Initial models

Revision ID: 282a2c4ea946
Revises: 
Create Date: 2026-07-11 11:51:56.633719

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = '282a2c4ea946'
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 1. ENUM for status
    lesson_status_enum = postgresql.ENUM('uploading', 'queued', 'processing', 'completed', 'failed', name='lesson_status_enum', create_type=False)
    lesson_status_enum.create(op.get_bind())

    # 2. lessons
    op.create_table(
        'lessons',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('user_id', sa.UUID(), nullable=False),
        sa.Column('status', lesson_status_enum, nullable=False),
        sa.Column('original_filename', sa.String(), nullable=False),
        sa.Column('audio_path', sa.String(), nullable=True),
        sa.Column('audio_duration_seconds', sa.Integer(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_lessons_user_id'), 'lessons', ['user_id'], unique=False)
    op.create_index(op.f('ix_lessons_status'), 'lessons', ['status'], unique=False)
    op.create_index(op.f('ix_lessons_created_at'), 'lessons', ['created_at'], unique=False)

    # 3. lesson_results
    op.create_table(
        'lesson_results',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('lesson_id', sa.UUID(), nullable=False),
        sa.Column('title', sa.String(), nullable=False),
        sa.Column('summary', sa.Text(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['lesson_id'], ['lessons.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('lesson_id')
    )
    op.create_index(op.f('ix_lesson_results_created_at'), 'lesson_results', ['created_at'], unique=False)

    # 4. grammar_rules
    op.create_table(
        'grammar_rules',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('lesson_result_id', sa.UUID(), nullable=False),
        sa.Column('title', sa.String(), nullable=False),
        sa.Column('explanation', sa.Text(), nullable=False),
        sa.Column('position', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['lesson_result_id'], ['lesson_results.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_grammar_rules_created_at'), 'grammar_rules', ['created_at'], unique=False)

    # 5. vocabulary_items
    op.create_table(
        'vocabulary_items',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('lesson_result_id', sa.UUID(), nullable=False),
        sa.Column('german', sa.String(), nullable=False),
        sa.Column('arabic', sa.String(), nullable=False),
        sa.Column('english', sa.String(), nullable=False),
        sa.Column('position', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['lesson_result_id'], ['lesson_results.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_vocabulary_items_created_at'), 'vocabulary_items', ['created_at'], unique=False)

    # 6. teacher_notes
    op.create_table(
        'teacher_notes',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('lesson_result_id', sa.UUID(), nullable=False),
        sa.Column('content', sa.Text(), nullable=False),
        sa.Column('position', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['lesson_result_id'], ['lesson_results.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_teacher_notes_created_at'), 'teacher_notes', ['created_at'], unique=False)


def downgrade() -> None:
    op.drop_index(op.f('ix_teacher_notes_created_at'), table_name='teacher_notes')
    op.drop_table('teacher_notes')
    op.drop_index(op.f('ix_vocabulary_items_created_at'), table_name='vocabulary_items')
    op.drop_table('vocabulary_items')
    op.drop_index(op.f('ix_grammar_rules_created_at'), table_name='grammar_rules')
    op.drop_table('grammar_rules')
    op.drop_index(op.f('ix_lesson_results_created_at'), table_name='lesson_results')
    op.drop_table('lesson_results')
    op.drop_index(op.f('ix_lessons_created_at'), table_name='lessons')
    op.drop_index(op.f('ix_lessons_status'), table_name='lessons')
    op.drop_index(op.f('ix_lessons_user_id'), table_name='lessons')
    op.drop_table('lessons')
    
    
    lesson_status_enum = postgresql.ENUM('uploading', 'queued', 'processing', 'completed', 'failed', name='lesson_status_enum')
    lesson_status_enum.drop(op.get_bind())
