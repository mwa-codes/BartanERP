"""make employee email unique only when not null

Revision ID: 8b9a50740458
Revises: 604c34081e61
Create Date: 2025-05-31 00:28:51.404393

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8b9a50740458'
down_revision: Union[str, None] = '604c34081e61'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Drop the old unique index if it exists
    op.execute('DROP INDEX IF EXISTS ix_employees_email;')
    # Create a new partial unique index (unique where email is not null)
    op.create_index('ix_employees_email', 'employees', [
                    'email'], unique=True, postgresql_where=sa.text('email IS NOT NULL'))


def downgrade() -> None:
    op.execute('DROP INDEX IF EXISTS ix_employees_email;')
    op.create_index('ix_employees_email', 'employees', ['email'], unique=True)
