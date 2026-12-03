-- Store category: the filter chips on the landing page's store showcase and
-- the label on each store card there and on /stores.
--
-- Additive only. `stores` already has RLS on and its Data API grants revoked
-- (20260827080543_revoke_data_api_access); the new column inherits both.

-- AlterTable
ALTER TABLE "stores" ADD COLUMN     "category" TEXT;

-- A chip label, not a description: short and never blank.
ALTER TABLE "stores"
ADD CONSTRAINT "stores_category_check" CHECK ("category" IS NULL OR char_length(btrim("category")) BETWEEN 1 AND 40);

-- The demo stores the seed creates get the categories `prisma/seed-catalog*.ts`
-- give them, so an existing database matches a fresh seed without reseeding.
-- Their owners are the seed's `@example.com` accounts; on a database without
-- them this changes nothing.
UPDATE "stores"
SET "category" = CASE "slug"
  WHEN 'nordhavn-supply' THEN 'Outdoor'
  WHEN 'rosewater-ceramics' THEN 'Ceramics'
  WHEN 'wildmoor-apothecary' THEN 'Apothecary'
  WHEN 'halden-coffee' THEN 'Coffee'
  WHEN 'marlowe-paper' THEN 'Stationery'
  WHEN 'bakar-atelier' THEN 'Coffee'
  WHEN 'kehre-velo' THEN 'Outdoor'
  WHEN 'kowhai-honey' THEN 'Pantry'
  WHEN 'lindgren-knits' THEN 'Apparel'
  WHEN 'hygge-linen' THEN 'Home'
  WHEN 'bohemia-glassworks' THEN 'Home'
  WHEN 'anatolia-hammam' THEN 'Apothecary'
  WHEN 'barro-negro' THEN 'Ceramics'
  WHEN 'rede-hammocks' THEN 'Home'
  WHEN 'lion-city-tea' THEN 'Tea'
  WHEN 'karoo-leatherworks' THEN 'Leather'
  WHEN 'siam-silk-house' THEN 'Textiles'
  WHEN 'groove-records' THEN 'Music'
  WHEN 'desert-oud' THEN 'Fragrance'
  WHEN 'carpathian-woodcraft' THEN 'Home'
END
WHERE "owner_id" IN (SELECT "id" FROM "users" WHERE "email" LIKE '%@example.com');
