import type { PolicyDoc } from './types';

export const usEs: PolicyDoc = {
  title: 'Política de privacidad',
  effective: 'Fecha de entrada en vigor: 3 de diciembre de 2026',
  intro:
    'Esta política explica qué información personal recopila Receipters LLC a través de la versión de EE. UU. de receipters.com y de nuestros servicios en EE. UU., para qué, con quién la compartimos, cuánto tiempo la conservamos y qué opciones y derechos tienes.',
  sections: [
    {
      id: 'who',
      title: '1. Quiénes somos',
      blocks: [
        {
          p: 'Receipters LLC («Receipters», «nosotros») es una empresa estadounidense ubicada en 355 Ridgewood Ave, Suite 1, Newark, NJ 07112. En Estados Unidos ofrecemos StateProof, un servicio de impuesto sobre las ventas y recibos para vendedores en línea, y cuentas de Receipters para guardar recibos digitales.',
        },
        {
          p: 'StateProof tiene su propio aviso de privacidad en getstateproof.com, que cubre el sitio, la lista de espera y la app de StateProof. Los visitantes fuera de Estados Unidos ven la versión para África de este sitio, que opera nuestra filial Receipters Technologies Limited en Kenia, con su propia política de privacidad.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Qué recopilamos y de quién',
      blocks: [
        {
          list: [
            'Visitantes del sitio: dirección IP, ubicación aproximada según la IP (país y región), datos del navegador y del dispositivo, páginas visitadas, la versión del sitio y el idioma que elegiste, y tus preferencias de cookies. Consulta nuestra Política de cookies.',
            'Titulares de cuentas de Receipters: nombre, correo electrónico, número de teléfono, datos de inicio de sesión (las contraseñas solo se guardan como hash con sal y el inicio de sesión usa códigos de un solo uso), los recibos que guardas con su comercio, artículos, importes, impuestos y forma de pago, fotos y PDF de recibos, y tus mensajes a soporte.',
            'Personas que nos contactan o piden una demostración: nombre, correo electrónico, teléfono, empresa, cargo, el producto que te interesa, tu mensaje y nuestras respuestas.',
            'Personas que chatean con nosotros por WhatsApp: tu número de teléfono, nombre y mensajes, que WhatsApp trata según su propia política de privacidad.',
            'Candidatos a empleo: datos de contacto, CV, experiencia laboral, referencias, expectativas salariales y notas de entrevista.',
            'Contactos en proveedores y socios: nombre, cargo, empresa, correo y teléfono de trabajo.',
          ],
        },
        {
          p: 'A través del sitio de EE. UU. no recopilamos números de Seguro Social, geolocalización precisa, datos biométricos ni información sobre salud, raza, religión u orientación sexual.',
        },
      ],
    },
    {
      id: 'use',
      title: '3. Cómo la usamos',
      blocks: [
        {
          list: [
            'Para ofrecer y dar soporte a tu cuenta y a nuestros servicios, y para responder tus preguntas y solicitudes de demostración.',
            'Para mantener seguros nuestros sistemas, prevenir el fraude y el abuso, y corregir problemas.',
            'Para mejorar nuestro sitio y nuestros servicios.',
            'Para enviarte novedades y boletines si los pides. Cada correo de marketing tiene un enlace para darte de baja.',
            'Para cumplir obligaciones legales, fiscales y contables, y responder a solicitudes legales.',
          ],
        },
      ],
    },
    {
      id: 'share',
      title: '4. Con quién la compartimos',
      blocks: [
        { p: 'No vendemos tu información personal ni la compartimos para publicidad conductual entre contextos (dirigida). Solo la compartimos con:' },
        {
          list: [
            'Proveedores que operan nuestros sistemas por contrato: Amazon Web Services (alojamiento), Google Cloud y Firebase (bases de datos), Resend (envío de correos) y GitHub (código fuente).',
            'Nuestra filial Receipters Technologies Limited en Kenia, que presta servicios de ingeniería y atención al cliente con las mismas protecciones de esta política.',
            'WhatsApp (Meta), solo si decides chatear con nosotros por ese medio.',
            'Tribunales, reguladores o autoridades policiales cuando la ley lo exige.',
            'Un comprador de nuestro negocio, si Receipters se fusiona o se vende, con las mismas protecciones de esta política.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '5. Dónde se guarda tu información',
      blocks: [
        {
          p: 'Tu información se guarda con nuestros proveedores en Estados Unidos y en Irlanda (Amazon Web Services, eu-west-1), y nuestra filial puede acceder a ella desde Kenia para soporte e ingeniería. Dondequiera que se trate, está protegida como describe esta política.',
        },
      ],
    },
    {
      id: 'cookies',
      title: '6. Cookies y tus opciones',
      blocks: [
        {
          p: 'Usamos las cookies que el sitio necesita para funcionar y, solo si lo aceptas, cookies que recuerdan tus preferencias y cargan el botón de chat de WhatsApp. No usamos cookies de publicidad ni de seguimiento. Puedes cambiar tu elección cuando quieras con «Configuración de cookies» al pie de cada página. Nuestra Política de cookies enumera cada cookie.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Cómo la protegemos',
      blocks: [
        {
          p: 'La información se cifra en tránsito (HTTPS) y en reposo. Las contraseñas solo se guardan como hash con sal. Las cuentas se bloquean tras varios intentos fallidos, las sesiones caducan y el inicio de sesión usa códigos de un solo uso. El acceso a nuestros sistemas se limita a personas designadas, y cada cambio en el código se revisa antes de publicarse.',
        },
        {
          p: 'Si una brecha de seguridad afecta tu información personal, te avisaremos a ti y a las autoridades como exija la ley de tu estado.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Cuánto tiempo la conservamos',
      blocks: [
        {
          list: [
            'Datos de cuenta y recibos: mientras tu cuenta esté abierta. Si eliminas tu cuenta, los borramos, salvo los registros que la ley nos obliga a conservar.',
            'Consultas, solicitudes de demostración y mensajes de soporte: mientras los necesitemos para ayudarte y, después, durante un plazo razonable para nuestros registros.',
            'Listas de marketing: hasta que te des de baja.',
            'Candidaturas: hasta cubrir el puesto y resolver cualquier consulta sobre la decisión, salvo que te unas a nosotros o nos pidas guardar tus datos para futuras vacantes.',
            'Registros fiscales y contables: el tiempo que exige la ley fiscal de EE. UU., en general siete años.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Tus derechos de privacidad',
      blocks: [
        { p: 'Vivas donde vivas en Estados Unidos, puedes pedirnos que:' },
        {
          list: [
            'te digamos qué información personal tenemos sobre ti y te demos una copia en un formato portable;',
            'corrijamos información incorrecta;',
            'borremos tu información personal, salvo la que la ley nos obliga a conservar;',
            'dejemos de enviarte correos de marketing.',
          ],
        },
        {
          p: 'Los residentes de estados con leyes de privacidad, como California, Nueva Jersey, Colorado, Connecticut, Virginia y Texas, también pueden tener derecho a rechazar la venta de información personal, la publicidad dirigida y la elaboración de perfiles. No hacemos ninguna de estas cosas.',
        },
        {
          p: 'Para hacer una solicitud, escribe a support@receipters.com o elimina tu cuenta tú mismo desde la página Eliminar cuenta. Confirmaremos tu identidad con el correo de tu cuenta y responderemos en un plazo de 45 días. Puedes usar un agente autorizado; le pediremos prueba de que lo autorizaste. Si rechazamos tu solicitud, puedes apelar respondiendo a nuestra respuesta, y contestaremos la apelación en un plazo de 45 días. Si no estás conforme con el resultado, puedes contactar al fiscal general de tu estado.',
        },
        { p: 'No te trataremos de forma distinta por ejercer cualquiera de estos derechos.' },
      ],
    },
    {
      id: 'children',
      title: '10. Menores',
      blocks: [
        {
          p: 'Nuestros servicios son para adultos y empresas, no para menores. No recopilamos a sabiendas información personal de menores de 13 años. Si crees que tenemos información de un menor, escribe a info@receipters.com y la borraremos.',
        },
      ],
    },
    {
      id: 'changes',
      title: '11. Cambios en esta política',
      blocks: [
        {
          p: 'Actualizaremos esta página y su fecha de entrada en vigor cuando cambien nuestras prácticas. Si el cambio es importante, también avisaremos a los titulares de cuentas por correo o en la app.',
        },
      ],
    },
    {
      id: 'contact',
      title: '12. Contacto',
      blocks: [
        {
          list: [
            'Receipters LLC, 355 Ridgewood Ave, Suite 1, Newark, NJ 07112, EE. UU.',
            'Solicitudes de privacidad: support@receipters.com',
            'Consultas generales: info@receipters.com, +1 (720) 930-2570',
          ],
        },
      ],
    },
  ],
};
