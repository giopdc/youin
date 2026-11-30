"use client";
import { MUSIC_STYLES } from "@/lib/profile";
import Link from "next/link";
import { useActionState } from "react";
import { requestReset, signIn, signUp, updatePassword, type FormState } from "./auth-actions";
import { SubmitButton } from "@/components/SubmitButton";
import { useI18n } from "@/i18n/client";

function Notice({ state }: { state: FormState }) {
  if (state.error) return <div className="notice err" role="alert">{state.error}</div>;
  if (state.ok) return <div className="notice ok" role="status">{state.ok}</div>;
  return null;
}

export function SignUpForm({ next }: { next: string }) {
  const { t } = useI18n();
  const [state, action] = useActionState(signUp, {});
  if (state.ok) return <Notice state={state} />;
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <label><span className="lbl">{t("common.fullName")}</span>
        <input type="text" name="name" required autoComplete="name" maxLength={120} defaultValue={state.values?.name} />
      </label>
      <label><span className="lbl">{t("auth.username")}</span>
        <input type="text" name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false}
          minLength={3} maxLength={31} pattern="@?[A-Za-z0-9._]{3,30}" defaultValue={state.values?.username} aria-describedby="username-hint" />
        <span id="username-hint" className="hint">{t("auth.usernameHint")}</span>
      </label>
      <label><span className="lbl">{t("common.email")}</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <label><span className="lbl">{t("common.phone")}</span>
        <input type="tel" name="phone" required autoComplete="tel" inputMode="tel" maxLength={24} defaultValue={state.values?.phone} aria-describedby="phone-hint" />
        <span id="phone-hint" className="hint">{t("auth.phoneHint")}</span>
      </label>
      <fieldset className="styles-pick">
        <legend>{t("auth.styles")} <span className="opt">{t("common.optional")}</span></legend>
        <div className="styles-grid">
          {MUSIC_STYLES.map((s) => (
            <label key={s} className="style-chip">
              <input type="checkbox" name="styles" value={s} defaultChecked={state.styles?.includes(s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label><span className="lbl">{t("auth.passwordNew")}</span>
        <input type="password" name="password" required minLength={8} autoComplete="new-password" />
      </label>
      <p className="small muted">{t("auth.privacy")}</p>
      <SubmitButton className="btn primary block" pendingText={t("auth.signingUp")}>{t("auth.signUp")}</SubmitButton>
      <p className="small muted">{t("auth.haveAccount")} <Link href={`/acceso?next=${encodeURIComponent(next)}`}>{t("auth.signInLink")}</Link></p>
    </form>
  );
}

export function SignInForm({ next }: { next: string }) {
  const { t } = useI18n();
  const [state, action] = useActionState(signIn, {});
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <label><span className="lbl">{t("common.email")}</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <label><span className="lbl">{t("auth.password")}</span>
        <input type="password" name="password" required autoComplete="current-password" />
      </label>
      <SubmitButton className="btn primary block" pendingText={t("auth.signingIn")}>{t("auth.signIn")}</SubmitButton>
      <p className="small"><Link href="/recuperar">{t("auth.forgot")}</Link></p>
      <p className="small muted">{t("auth.noAccount")} <Link href={`/registro?next=${encodeURIComponent(next)}`}>{t("auth.signUpLink")}</Link></p>
    </form>
  );
}

export function ResetForm() {
  const { t } = useI18n();
  const [state, action] = useActionState(requestReset, {});
  if (state.ok) return <Notice state={state} />;
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <label><span className="lbl">{t("auth.accountEmail")}</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <SubmitButton className="btn primary block" pendingText={t("common.sending")}>{t("auth.sendLink")}</SubmitButton>
    </form>
  );
}

export function NewPasswordForm() {
  const { t } = useI18n();
  const [state, action] = useActionState(updatePassword, {});
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <label><span className="lbl">{t("auth.newPassword")}</span>
        <input type="password" name="password" required minLength={8} autoComplete="new-password" />
      </label>
      <SubmitButton className="btn primary block">{t("auth.savePassword")}</SubmitButton>
    </form>
  );
}
