-- The business's public reply to a Google review. Filled in by the sync when a
-- reply was written on Google, and by the CRM when it is posted from there.
-- replied_by is only set for replies posted from the CRM.
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS reply_text TEXT NULL;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS replied_at TIMESTAMPTZ NULL;
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS replied_by INTEGER NULL REFERENCES employees(id);
