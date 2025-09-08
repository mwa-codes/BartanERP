"""make customer email unique only when not null

Revision ID: 604c34081e61
Revises: 01eb790c919c
Create Date: 2025-05-30 23:55:25.504126

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '604c34081e61'
down_revision: Union[str, None] = '01eb790c919c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Drop the old unique index if it exists
    op.execute('DROP INDEX IF EXISTS ix_customers_email;')
    # Create a new partial unique index (unique where email is not null)
    op.create_index('ix_customers_email', 'customers', [
                    'email'], unique=True, postgresql_where=sa.text('email IS NOT NULL'))


def downgrade() -> None:
    op.execute('DROP INDEX IF EXISTS ix_customers_email;')
    op.create_index('ix_customers_email', 'customers', ['email'], unique=True)
