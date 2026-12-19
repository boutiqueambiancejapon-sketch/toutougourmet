CREATE TABLE "app"."dog_friend" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dog_id" uuid NOT NULL,
	"friend_dog_id" uuid,
	"invited_name" text,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"accepted_at" timestamp with time zone,
	CONSTRAINT "dog_friend_token_length" CHECK (length("app"."dog_friend"."token") >= 22),
	CONSTRAINT "dog_friend_name_length" CHECK ("app"."dog_friend"."invited_name" IS NULL OR char_length("app"."dog_friend"."invited_name") BETWEEN 1 AND 30),
	CONSTRAINT "dog_friend_not_self" CHECK ("app"."dog_friend"."friend_dog_id" IS NULL OR "app"."dog_friend"."friend_dog_id" <> "app"."dog_friend"."dog_id")
);
--> statement-breakpoint
ALTER TABLE "app"."dog_friend" ADD CONSTRAINT "dog_friend_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_friend" ADD CONSTRAINT "dog_friend_friend_dog_id_dog_id_fk" FOREIGN KEY ("friend_dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dog_friend_dog_idx" ON "app"."dog_friend" USING btree ("dog_id");--> statement-breakpoint
CREATE INDEX "dog_friend_friend_idx" ON "app"."dog_friend" USING btree ("friend_dog_id");--> statement-breakpoint
CREATE UNIQUE INDEX "dog_friend_token_idx" ON "app"."dog_friend" USING btree ("token");--> statement-breakpoint
CREATE UNIQUE INDEX "dog_friend_pair_idx" ON "app"."dog_friend" USING btree ("dog_id","friend_dog_id");