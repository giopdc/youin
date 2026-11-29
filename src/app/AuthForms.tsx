"use client";
import { MUSIC_STYLES } from "@/lib/profile";
import Link from "next/link";
import { useActionState } from "react";
import { requestReset, signIn, signUp, updatePassword, type FormState } from "./auth-actions";
import { SubmitButton } from "@/components/SubmitButton";

function Notice({ state }: { state: FormState }) {
  if (state.error) return <div className="notice err" role="alert">{state.error}</div>;
  if (state.ok) return <div className="notice ok" role="status">{state.ok}</div>;
  return null;
}

export function SignUpForm({ next }: { next: string }) {
  const [state, action] = useActionState(signUp, {});
  if (state.ok) return <Notice state={state} />;
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <label><span className="lbl">Nombre completo</span>
        <input type="text" name="name" required autoComplete="name" maxLength={120} defaultValue={state.values?.name} />
      </label>
      <label><span className="lbl">Usuario</span>
        <input type="text" name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false}
          minLength={3} maxLength={31} pattern="@?[A-Za-z0-9._]{3,30}" defaultValue={state.values?.username} aria-describedby="username-hint" />
        <span id="username-hint" className="hint">Entre 3 y 30 caracteres: letras sin tilde, números, punto o guion bajo.</span>
      </label>
      <label><span className="lbl">Correo</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <label><span className="lbl">Teléfono</span>
        <input type="tel" name="phone" required autoComplete="tel" inputMode="tel" maxLength={24} defaultValue={state.values?.phone} aria-describedby="phone-hint" />
        <span id="phone-hint" className="hint">Si no es un número español, ponle el prefijo (por ejemplo, +39).</span>
      </label>
      <fieldset className="styles-pick">
        <legend>Estilos favoritos <span className="opt">(opcional)</span></legend>
        <div className="styles-grid">
          {MUSIC_STYLES.map((s) => (
            <label key={s} className="style-chip">
              <input type="checkbox" name="styles" value={s} defaultChecked={state.styles?.includes(s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label><span className="lbl">Contraseña (mínimo 8 caracteres)</span>
        <input type="password" name="password" required minLength={8} autoComplete="new-password" />
      </label>
      <p className="small muted">Usamos estos datos para gestionar tu cuenta y avisarte de fiestas y ofertas de You In.</p>
      <SubmitButton className="btn primary block" pendingText="Creando cuenta…">Crear cuenta</SubmitButton>
      <p className="small muted">¿Ya tienes cuenta? <Link href={`/acceso?next=${encodeURIComponent(next)}`}>Entra</Link></p>
    </form>
  );
}

export function SignInForm({ next }: { next: string }) {
  const [state, action] = useActionState(signIn, {});
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <label><span className="lbl">Correo</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <label><span className="lbl">Contraseña</span>
        <input type="password" name="password" required autoComplete="current-password" />
      </label>
      <SubmitButton className="btn primary block" pendingText="Entrando…">Entrar</SubmitButton>
      <p className="small"><Link href="/recuperar">He olvidado mi contraseña</Link></p>
      <p className="small muted">¿No tienes cuenta? <Link href={`/registro?next=${encodeURIComponent(next)}`}>Regístrate</Link></p>
    </form>
  );
}

export function ResetForm() {
  const [state, action] = useActionState(requestReset, {});
  if (state.ok) return <Notice state={state} />;
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <label><span className="lbl">Correo de tu cuenta</span>
        <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={state.values?.email} />
      </label>
      <SubmitButton className="btn primary block" pendingText="Enviando…">Enviar enlace</SubmitButton>
    </form>
  );
}

export function NewPasswordForm() {
  const [state, action] = useActionState(updatePassword, {});
  return (
    <form action={action} className="stack">
      <Notice state={state} />
      <label><span className="lbl">Contraseña nueva (mínimo 8 caracteres)</span>
        <input type="password" name="password" required minLength={8} autoComplete="new-password" />
      </label>
      <SubmitButton className="btn primary block">Guardar contraseña</SubmitButton>
    </form>
  );
}
