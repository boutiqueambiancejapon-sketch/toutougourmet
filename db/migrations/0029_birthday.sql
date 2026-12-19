CREATE TABLE "app"."birthday_message" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dog_id" uuid NOT NULL,
	"from_dog" text NOT NULL,
	"from_owner" text,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "birthday_message_names" CHECK (char_length("app"."birthday_message"."from_dog") BETWEEN 1 AND 30 AND ("app"."birthday_message"."from_owner" IS NULL OR char_length("app"."birthday_message"."from_owner") BETWEEN 1 AND 30)),
	CONSTRAINT "birthday_message_body" CHECK (char_length("app"."birthday_message"."body") BETWEEN 1 AND 280)
);
--> statement-breakpoint
CREATE TABLE "app"."dog_birthday" (
	"dog_id" uuid PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"party" text,
	"wishes" text[] DEFAULT '{}'::text[] NOT NULL,
	"email" boolean DEFAULT true NOT NULL,
	"notified_year" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "dog_birthday_party_length" CHECK ("app"."dog_birthday"."party" IS NULL OR char_length("app"."dog_birthday"."party") BETWEEN 1 AND 80),
	CONSTRAINT "dog_birthday_wishes" CHECK (cardinality("app"."dog_birthday"."wishes") <= 5)
);
--> statement-breakpoint
ALTER TABLE "app"."birthday_message" ADD CONSTRAINT "birthday_message_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_birthday" ADD CONSTRAINT "dog_birthday_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "birthday_message_dog_idx" ON "app"."birthday_message" USING btree ("dog_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "dog_birthday_slug_idx" ON "app"."dog_birthday" USING btree ("slug");