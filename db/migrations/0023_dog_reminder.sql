CREATE TABLE "app"."dog_reminder" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dog_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"label" text NOT NULL,
	"note" text,
	"due_on" date NOT NULL,
	"every_months" integer,
	"email" boolean DEFAULT true NOT NULL,
	"notified_for" date,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "app"."dog_reminder" ADD CONSTRAINT "dog_reminder_dog_id_dog_id_fk" FOREIGN KEY ("dog_id") REFERENCES "app"."dog"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "app"."dog_reminder" ADD CONSTRAINT "dog_reminder_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "app"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dog_reminder_dog_idx" ON "app"."dog_reminder" USING btree ("dog_id");--> statement-breakpoint
CREATE INDEX "dog_reminder_due_idx" ON "app"."dog_reminder" USING btree ("due_on");