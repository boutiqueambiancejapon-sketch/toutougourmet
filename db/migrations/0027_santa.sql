CREATE TABLE "app"."santa_group" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" text NOT NULL,
	"name" text NOT NULL,
	"budget" integer NOT NULL,
	"exchange_on" date,
	"drawn_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "santa_group_name_length" CHECK (char_length("app"."santa_group"."name") BETWEEN 1 AND 60),
	CONSTRAINT "santa_group_budget" CHECK ("app"."santa_group"."budget" BETWEEN 5 AND 200)
);
--> statement-breakpoint
CREATE TABLE "app"."santa_member" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"group_id" uuid NOT NULL,
	"dog_name" text NOT NULL,
	"owner_name" text NOT NULL,
	"token" text NOT NULL,
	"user_id" text,
	"dog_id" uuid,
	"wishes" text[] DEFAULT '{}'::text[] NOT NULL,
	"target_id" uuid,
	"revealed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "santa_member_names" CHECK (char_length("app"."santa_member"."dog_name") BETWEEN 1 AND 30 AND char_length("app"."santa_member"."owner_name") BETWEEN 1 AND 30),
	CONSTRAINT "santa_member_token_length" CHECK (length("app"."santa_member"."token") >= 22),
	CONSTRAINT "santa_member_wishes" CHECK (cardinality("app"."santa_member"."wishes") <= 5)
);
--> statement-breakpoint
ALTER TABLE "app"."santa_group" ADD CONSTRAINT "santa_group_owner_id_user_id_fk" FOREIGN KEY ("owner_id") REFERENCES "app"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."santa_member" ADD CONSTRAINT "santa_member_group_id_santa_group_id_fk" FOREIGN KEY ("group_id") REFERENCES "app"."santa_group"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."santa_member" ADD CONSTRAINT "santa_member_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "app"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."santa_member" ADD CONSTRAINT "santa_member_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "santa_group_owner_idx" ON "app"."santa_group" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "santa_member_group_idx" ON "app"."santa_member" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "santa_member_user_idx" ON "app"."santa_member" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "santa_member_token_idx" ON "app"."santa_member" USING btree ("token");