'use server';

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const subject = String(formData.get('subject') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();

  const errors: ContactState['errors'] = {};
  if (name.length < 2) errors.name = 'Ingresa al menos 2 caracteres.';
  if (!emailRegex.test(email)) errors.email = 'Correo no válido.';
  if (subject.length < 3) errors.subject = 'El asunto es muy corto.';
  if (message.length < 10) errors.message = 'Cuéntame un poco más (mín. 10 caracteres).';

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: 'Revisa los campos marcados.', errors };
  }

  // Para producción: integrar Resend / Nodemailer aquí leyendo de process.env.
  // Por ahora dejamos el envío simulado para que el formulario sea demostrable.
  await new Promise((r) => setTimeout(r, 600));

  return {
    ok: true,
    message: '¡Gracias! Tu mensaje fue recibido. Te responderé pronto.',
  };
}
