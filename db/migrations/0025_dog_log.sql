CREATE TABLE "app"."dog_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dog_id" uuid NOT NULL,
	"user_id" text,
	"author_name" text NOT NULL,
	"day" date NOT NULL,
	"kind" text NOT NULL,
	"slot" text,
	"grams" integer,
	"minutes" integer,
	"label" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "dog_log_kind_values" CHECK ("app"."dog_log"."kind" IN ('repas', 'friandise', 'promenade', 'soin')),
	CONSTRAINT "dog_log_grams_range" CHECK ("app"."dog_log"."grams" IS NULL OR ("app"."dog_log"."grams" > 0 AND "app"."dog_log"."grams" <= 3000)),
	CONSTRAINT "dog_log_minutes_range" CHECK ("app"."dog_log"."minutes" IS NULL OR ("app"."dog_log"."minutes" > 0 AND "app"."dog_log"."minutes" <= 600)),
	CONSTRAINT "dog_log_label_length" CHECK ("app"."dog_log"."label" IS NULL OR char_length("app"."dog_log"."label") <= 60)
);
--> statement-breakpoint
ALTER TABLE "app"."dog_log" ADD CONSTRAINT "dog_log_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_log" ADD CONSTRAINT "dog_log_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "app"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dog_log_dog_day_idx" ON "app"."dog_log" USING btree ("dog_id","day");