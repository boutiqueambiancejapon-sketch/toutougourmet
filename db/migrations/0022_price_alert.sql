CREATE TABLE "app"."price_alert" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"food_analysis_id" uuid,
	"cible" text DEFAULT 'fiche' NOT NULL,
	"seuil_kg" numeric(8, 2),
	"token" text NOT NULL,
	"user_id" text,
	"source" text,
	"cree_le" timestamp with time zone DEFAULT now() NOT NULL,
	"confirme_le" timestamp with time zone,
	"dernier_envoi" timestamp with time zone,
	"arrete_le" timestamp with time zone,
	CONSTRAINT "price_alert_token_unique" UNIQUE("token")
);
--> statement-breakpoint
ALTER TABLE "app"."price_alert" ADD CONSTRAINT "price_alert_food_analysis_id_food_analysis_id_fk" FOREIGN KEY ("food_analysis_id") REFERENCES "app"."food_analysis"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."price_alert" ADD CONSTRAINT "price_alert_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "app"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "price_alert_email_idx" ON "app"."price_alert" USING btree ("email");--> statement-breakpoint
CREATE INDEX "price_alert_food_idx" ON "app"."price_alert" USING btree ("food_analysis_id");