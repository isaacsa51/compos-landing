import { useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { Faq } from '../Faq/Faq';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const [badFields, setBadFields] = useState<Set<string>>(new Set());
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const clearFieldError = (name: string) => {
    if (badFields.has(name)) {
      const next = new Set(badFields);
      next.delete(name);
      setBadFields(next);
    }
    if (error) setError('');
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const form = formRef.current;
    if (!form) return;

    const requiredEls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')
    );
    const invalid = requiredEls.filter((el) => !el.checkValidity() || !el.value.trim());

    if (invalid.length) {
      setBadFields(new Set(invalid.map((el) => el.name)));
      invalid[0].focus();
      setError('Llena los campos marcados.');
      return;
    }

    setBadFields(new Set());
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      data[k] = String(v).trim();
    });

    setSending(true);
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error();
      setSentEmail(data.correo);
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setError('No pudimos enviar tu mensaje. Escríbenos a info@puntocompos.com.');
    } finally {
      setSending(false);
    }
  };

  const fieldClass = (name: string) =>
    `rounded-xl border bg-paper px-3.5 py-3 font-inherit text-ink ${
      badFields.has(name) ? 'border-[#C2412D]' : 'border-rule'
    }`;

  return (
    <section id="contacto" className="bg-paper py-[clamp(64px,8vw,112px)]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-8 px-6 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-[clamp(32px,3vw+8px,44px)]">
            ¿Quieres <span className="text-action">Compos</span> en tu negocio?
          </h2>
          <p className="mt-4 text-muted">
            Cuéntanos de tu negocio y te ayudamos a seleccionar el plan correcto, amoldado a tus necesidades.
          </p>
          <a
            href="mailto:info@puntocompos.com?subject=Quiero%20Compos%20en%20mi%20negocio"
            className="mt-6 block rounded-2xl bg-white px-[22px] py-[18px] text-ink no-underline shadow-card"
          >
            <small className="block text-xs text-muted">
              Ventas y soporte · WhatsApp 7 días, 9 a 21 h
            </small>
            <b className="font-semibold">info@puntocompos.com</b>
          </a>
        </div>

        <div>
          {sentEmail === null ? (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white p-8 shadow-card"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>Nombre</span>
                  <input
                    name="nombre"
                    autoComplete="name"
                    required
                    maxLength={80}
                    onInput={() => clearFieldError('nombre')}
                    className={fieldClass('nombre')}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>Negocio</span>
                  <input
                    name="negocio"
                    autoComplete="organization"
                    required
                    maxLength={100}
                    onInput={() => clearFieldError('negocio')}
                    className={fieldClass('negocio')}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>Correo</span>
                  <input
                    name="correo"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    maxLength={120}
                    onInput={() => clearFieldError('correo')}
                    className={fieldClass('correo')}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>
                    Teléfono o WhatsApp <em className="not-italic text-muted">(opcional)</em>
                  </span>
                  <input
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={30}
                    className={fieldClass('telefono')}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>Tipo de negocio</span>
                  <select name="tipo" className={fieldClass('tipo')}>
                    <option>Cafetería</option>
                    <option>Restaurante</option>
                    <option>Dark kitchen</option>
                    <option>Panadería</option>
                    <option>Food truck</option>
                    <option>Otro</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  <span>Sucursales</span>
                  <select name="sucursales" className={fieldClass('sucursales')}>
                    <option>1</option>
                    <option>2 a 3</option>
                    <option>4 o más</option>
                  </select>
                </label>

                <label className="col-span-full flex flex-col gap-1.5 text-sm text-muted">
                  <span>¿Qué necesitas?</span>
                  <textarea
                    name="mensaje"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Ej. Tenemos una cafetería con pedidos en Rappi y Uber Eats y queremos dejar de usar dos tablets."
                    onInput={() => clearFieldError('mensaje')}
                    className={`${fieldClass('mensaje')} resize-y`}
                  />
                </label>

                <label className="absolute -left-[9999px]" aria-hidden="true">
                  No llenar
                  <input name="sitio" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {error ? (
                <p role="alert" className="mt-4 text-sm text-[#C2412D]">
                  {error}
                </p>
              ) : null}

              <div className="mt-4">
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending || undefined}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full border-0 bg-action px-[22px] text-[15px] font-semibold leading-none text-white transition-colors hover:bg-action-hover disabled:opacity-70"
                >
                  {sending ? 'Enviando…' : 'Enviar mensaje'}
                </button>
              </div>
            </form>
          ) : (
            <div
              ref={doneRef}
              tabIndex={-1}
              className="rounded-2xl bg-white p-8 shadow-[inset_0_0_0_1.5px_var(--color-green)]"
            >
              <h3 className="text-[22px]">¡Gracias! Recibimos tu mensaje</h3>
              <p className="mt-2 text-muted">
                Te respondemos a <b className="text-ink">{sentEmail}</b> desde info@puntocompos.com, normalmente el mismo día.
              </p>
            </div>
          )}
        </div>
      </div>

      <Faq />
    </section>
  );
}
