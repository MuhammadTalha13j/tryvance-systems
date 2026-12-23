from alembic import op
import sqlalchemy as sa
revision='0001_initial'; down_revision=None; branch_labels=None; depends_on=None
def upgrade():
    op.create_table('submissions', sa.Column('id',sa.Integer(),primary_key=True),sa.Column('kind',sa.String(30),nullable=False),sa.Column('name',sa.String(160),nullable=False),sa.Column('email',sa.String(320),nullable=False),sa.Column('message',sa.Text(),nullable=False),sa.Column('created_at',sa.DateTime(),nullable=False))
    op.create_index('ix_submissions_kind','submissions',['kind']); op.create_index('ix_submissions_email','submissions',['email'])
    op.create_table('content_items', sa.Column('id',sa.Integer(),primary_key=True),sa.Column('kind',sa.String(40),nullable=False),sa.Column('slug',sa.String(160),nullable=False,unique=True),sa.Column('title',sa.String(240),nullable=False),sa.Column('summary',sa.Text(),nullable=False),sa.Column('status',sa.String(20),nullable=False),sa.Column('created_at',sa.DateTime(),nullable=False))
def downgrade():
    op.drop_table('content_items'); op.drop_table('submissions')
