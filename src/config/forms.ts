export const endpoints = {
  crm: 'https://app.automatacrm.net/api/webhooks/social/form?source_token=Jt79jZHvbEYVN8HUlfFNzpmXA5WnQp0PEJwJZF68PK8',
  leads: 'marketingcientificaconsultores@gmail.com',
  claims: 'informes@cientificaconsultores.com',
} as const;

/**
 * Web3Forms: envía el aviso por correo en ~1 segundo (FormSubmit tarda 1 a 2 minutos).
 * Las claves se crean gratis en https://web3forms.com con el correo que recibirá los avisos;
 * son públicas por diseño, así que pueden ir en el código.
 * Mientras una clave esté vacía, ese formulario sigue usando FormSubmit como antes.
 */
export const web3forms = {
  endpoint: 'https://api.web3forms.com/submit',
  leadsKey: '', // marketingcientificaconsultores@gmail.com
  claimsKey: '', // informes@cientificaconsultores.com
} as const;

export const formsubmit = (email: string, ajax = false) =>
  `https://formsubmit.co/${ajax ? 'ajax/' : ''}${email}`;

export type Country = { name: string; code: string };

export const countries: Country[] = [
  { name: 'Perú', code: '+51' },
  { name: 'Colombia', code: '+57' },
  { name: 'México', code: '+52' },
  { name: 'Bolivia', code: '+591' },
  { name: 'Ecuador', code: '+593' },
  { name: 'Venezuela', code: '+58' },
  { name: 'Chile', code: '+56' },
  { name: 'España', code: '+34' },
  { name: 'Otro país', code: '+' },
];
