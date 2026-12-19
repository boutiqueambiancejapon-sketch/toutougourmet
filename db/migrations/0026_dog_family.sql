CREATE TABLE "app"."dog_member" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dog_id" uuid NOT NULL,
	"name" text NOT NULL,
	"role" text NOT NULL,
	"token" text,
	"user_id" text,
	"starts_on" date,
	"ends_on" date,
	"place" text,
	"place_note" text,
	"created_by" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "dog_member_role_values" CHECK ("app"."dog_member"."role" IN ('proprietaire', 'coproprietaire', 'famille', 'dogsitter')),
	CONSTRAINT "dog_member_name_length" CHECK (char_length("app"."dog_member"."name") BETWEEN 1 AND 40),
	CONSTRAINT "dog_member_token_length" CHECK ("app"."dog_member"."token" IS NULL OR length("app"."dog_member"."token") >= 22),
	CONSTRAINT "dog_member_dates" CHECK ("app"."dog_member"."ends_on" IS NULL OR "app"."dog_member"."starts_on" IS NULL OR "app"."dog_member"."ends_on" >= "app"."dog_member"."starts_on"),
	CONSTRAINT "dog_member_place_length" CHECK (("app"."dog_member"."place" IS NULL OR char_length("app"."dog_member"."place") <= 60) AND ("app"."dog_member"."place_note" IS NULL OR char_length("app"."dog_member"."place_note") <= 120))
);
--> statement-breakpoint
CREATE TABLE "app"."dog_stay" (
	"dog_id" uuid NOT NULL,
	"day" date NOT NULL,
	"member_id" uuid NOT NULL,
	CONSTRAINT "dog_stay_dog_id_day_pk" PRIMARY KEY("dog_id","day")
);
--> statement-breakpoint
ALTER TABLE "app"."dog_member" ADD CONSTRAINT "dog_member_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_member" ADD CONSTRAINT "dog_member_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "app"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_member" ADD CONSTRAINT "dog_member_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "app"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_stay" ADD CONSTRAINT "dog_stay_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_stay" ADD CONSTRAINT "dog_stay_member_id_dog_member_id_fk" FOREIGN KEY ("member_id") REFERENCES "app"."dog_member"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dog_member_dog_idx" ON "app"."dog_member" USING btree ("dog_id");--> statement-breakpoint
CREATE INDEX "dog_member_user_idx" ON "app"."dog_member" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "dog_member_token_idx" ON "app"."dog_member" USING btree ("token");