"""initial migration

Revision ID: f49b65f44c9a
Revises: 9d92ab542ad0
Create Date: 2024-09-27 17:40:38.947904

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'f49b65f44c9a'
down_revision: Union[str, None] = '9d92ab542ad0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
