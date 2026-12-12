CREATE TABLE "app"."accessoire" (
	"asin" text PRIMARY KEY NOT NULL,
	"rayon" text NOT NULL,
	"titre" text NOT NULL,
	"marque" text,
	"image" text,
	"caracteristiques" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"prix" numeric(8, 2),
	"dispo" boolean DEFAULT true NOT NULL,
	"actif" boolean DEFAULT true NOT NULL,
	"ajoute_le" timestamp with time zone DEFAULT now() NOT NULL,
	"maj_le" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "accessoire_rayon_idx" ON "app"."accessoire" USING btree ("rayon");