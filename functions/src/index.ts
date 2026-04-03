import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { getSupabaseAdminClient } from "./lib/supabaseAdmin";
import {
  getNewsletterSubscribedEmailHtml,
  getNewsletterSubscribedEmailText,
  getNewsletterInternalNotifyEmailHtml,
  getNewsletterInternalNotifyEmailText,
} from "./lib/newsletterTemplates";

const SUPABASE_URL = defineSecret("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = defineSecret("SUPABASE_SERVICE_ROLE_KEY");
const RESEND_API_KEY = defineSecret("RESEND_API_KEY");
const NEWSLETTER_FROM_EMAIL = defineSecret("NEWSLETTER_FROM_EMAIL");
const SITE_URL = defineSecret("SITE_URL");
const NEWSLETTER_REPLY_TO = defineSecret("NEWSLETTER_REPLY_TO");
const NEWSLETTER_INTERNAL_NOTIFY_TO = defineSecret("NEWSLETTER_INTERNAL_NOTIFY_TO");

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export const newsletterSubscribe = onRequest(
  {
    region: "southamerica-east1",
    cors: true,
    secrets: [
      SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY,
      RESEND_API_KEY,
      NEWSLETTER_FROM_EMAIL,
      SITE_URL,
      NEWSLETTER_REPLY_TO,
      NEWSLETTER_INTERNAL_NOTIFY_TO,
    ],
  },
  async (req, res) => {
    try {
      if (req.method !== "POST") {
        res.status(405).json({ error: "Method not allowed" });
        return;
      }

      const body = req.body;
      const emailRaw = body?.email;

      if (!emailRaw || typeof emailRaw !== "string") {
        res.status(400).json({ error: "Email is required" });
        return;
      }

      const email = normalizeEmail(emailRaw);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        res.status(400).json({ error: "Invalid email" });
        return;
      }

      const supabase = getSupabaseAdminClient();
      const now = new Date().toISOString();

      const { error: upsertError } = await supabase
        .from("newsletter_subscribers")
        .upsert(
          {
            email,
            status: "subscribed",
            consent_at: now,
            updated_at: now,
            source: body?.source ?? "footer",
          },
          { onConflict: "email" }
        );

      if (upsertError) {
        console.error("newsletter subscribe: supabase upsert error", upsertError);
        res.status(500).json({ error: "Database error: newsletter_subscribers" });
        return;
      }

      const from = NEWSLETTER_FROM_EMAIL.value();
      const replyTo = NEWSLETTER_REPLY_TO.value() || undefined;
      const { Resend } = await import("resend");
      const resend = new Resend(RESEND_API_KEY.value());

      const siteUrl = SITE_URL.value().replace(/\/$/, "");
      const privacyUrl = `${siteUrl}/privacidade`;
      const termsUrl = `${siteUrl}/termos`;

      const subject = "Inscrição confirmada — Metaclass Newsletter";

      const html = getNewsletterSubscribedEmailHtml({
        email,
        siteUrl,
        privacyUrl,
        termsUrl,
      });
      const text = getNewsletterSubscribedEmailText({
        email,
        siteUrl,
        privacyUrl,
        termsUrl,
      });

      const { data: userEmailData, error: userEmailError } = await resend.emails.send({
        from,
        to: email,
        subject,
        html,
        text,
        replyTo,
      });

      if (userEmailError) {
        console.error("newsletter subscribe: resend send error (user confirmation)", {
          message: userEmailError.message,
          name: (userEmailError as any).name,
          email,
          source: body?.source ?? "footer",
        });
        res.status(500).json({ error: "Email delivery failed" });
        return;
      }

      const internalTo = NEWSLETTER_INTERNAL_NOTIFY_TO.value() || undefined;
      if (internalTo) {
        const internalSubject = "Novo inscrito — Metaclass Newsletter";
        const internalSource = body?.source ?? "footer";
        const internalHtml = getNewsletterInternalNotifyEmailHtml({
          email,
          source: internalSource,
          subscribedAtIso: now,
          messageId: userEmailData?.id,
        });
        const internalText = getNewsletterInternalNotifyEmailText({
          email,
          source: internalSource,
          subscribedAtIso: now,
          messageId: userEmailData?.id,
        });

        const { error: internalEmailError } = await resend.emails.send({
          from,
          to: internalTo,
          subject: internalSubject,
          html: internalHtml,
          text: internalText,
          replyTo,
        });

        if (internalEmailError) {
          console.error("newsletter subscribe: resend send error (internal notify)", {
            message: internalEmailError.message,
            name: (internalEmailError as any).name,
            internalTo,
            email,
          });
        }
      }

      res.status(200).json({ ok: true });
    } catch (err) {
      console.error("newsletter subscribe: unhandled error", err);
      res.status(500).json({ error: "Internal error" });
    }
  }
);
