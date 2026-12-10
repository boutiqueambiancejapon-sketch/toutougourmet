CREATE TABLE "app"."partner_fiche" (
	"food_analysis_id" uuid PRIMARY KEY NOT NULL,
	"partner" text NOT NULL,
	"chemin" text NOT NULL,
	"rattachement" text NOT NULL,
	"maj_le" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "app"."partner_offer" (
	"partner" text NOT NULL,
	"offer_id" text NOT NULL,
	"titre" text NOT NULL,
	"type_produit" text,
	"taille" text,
	"gtin" text,
	"chemin" text NOT NULL,
	"lien" text NOT NULL,
	"image" text,
	"prix" numeric(8, 2),
	"prix_promo" numeric(8, 2),
	"dispo" boolean DEFAULT true NOT NULL,
	"vu_le" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "partner_offer_partner_offer_id_pk" PRIMARY KEY("partner","offer_id")
);
--> statement-breakpoint
ALTER TABLE "app"."partner_fiche" ADD CONSTRAINT "partner_fiche_food_analysis_id_food_analysis_id_fk" FOREIGN KEY ("food_analysis_id") REFERENCES "app"."food_analysis"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "partner_offer_chemin_idx" ON "app"."partner_offer" USING btree ("partner","chemin");