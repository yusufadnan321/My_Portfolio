ALTER TABLE contact_info
ADD COLUMN IF NOT EXISTS social_links jsonb NOT NULL DEFAULT '[]'::jsonb;

UPDATE contact_info
SET social_links = COALESCE(
  (
    SELECT jsonb_agg(item)
    FROM (
      SELECT jsonb_build_object('label', 'LinkedIn', 'url', linkedin_url) AS item
      WHERE linkedin_url IS NOT NULL AND linkedin_url <> ''
      UNION ALL
      SELECT jsonb_build_object('label', 'GitHub', 'url', github_url) AS item
      WHERE github_url IS NOT NULL AND github_url <> ''
      UNION ALL
      SELECT jsonb_build_object('label', 'Twitter', 'url', twitter_url) AS item
      WHERE twitter_url IS NOT NULL AND twitter_url <> ''
    ) social_items
  ),
  '[]'::jsonb
)
WHERE social_links = '[]'::jsonb;