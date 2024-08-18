ALTER TABLE "product" DROP CONSTRAINT "product_productId_unique";--> statement-breakpoint
ALTER TABLE "product" ADD COLUMN "variantId" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "product" ADD COLUMN "name" text NOT NULL;--> statement-breakpoint
ALTER TABLE "product" ADD COLUMN "sort" integer;--> statement-breakpoint
ALTER TABLE "product" ADD CONSTRAINT "product_variantId_unique" UNIQUE("variantId");