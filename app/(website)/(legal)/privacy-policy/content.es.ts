import type { PolicyDoc } from './types';

export const es: PolicyDoc = {
  title: 'Política de privacidad',
  effective: 'Fecha de entrada en vigor: 30 de noviembre de 2026',
  intro:
    'Esta política explica qué datos personales recopila Receipters Technologies Limited, para qué, con quién los compartimos, cuánto tiempo los conservamos y los derechos que te da la Ley de Protección de Datos de Kenia de 2019 (Data Protection Act, 2019).',
  sections: [
    {
      id: 'who',
      title: '1. Quiénes somos',
      blocks: [
        {
          p: 'Receipters Technologies Limited («Receipters», «nosotros») es una empresa keniana ubicada en Kifaru Building, oficina 12, Mombasa Road, Nairobi. Creamos productos de recibos digitales, punto de venta y pagos: Receipters App, BodaPOS, LinearPOS, ChomaPOS, ChomaPOS Plus, NairoPOS, FursaPay y ShahidiBox.',
        },
        {
          p: 'Somos el responsable del tratamiento de los datos personales de nuestros propios usuarios, clientes, personal y contactos. Cuando un comercio usa nuestros productos para emitir recibos o gestionar su caja, es el comercio quien decide cómo se usan los datos de sus clientes y empleados, y nosotros los tratamos por su cuenta como encargado del tratamiento.',
        },
        { p: 'Nuestro delegado de protección de datos es Gordon Odira, en godira@receipters.com.' },
        {
          p: 'StateProof, nuestro servicio para vendedores en línea de EE. UU. en getstateproof.com, lo opera Receipters LLC en Estados Unidos y tiene su propio aviso de privacidad.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. De quién recopilamos datos, y cuáles',
      blocks: [
        { p: 'Solo recopilamos los datos que necesitamos de cada grupo de personas indicado a continuación.' },
        {
          list: [
            'Usuarios de Receipters App: nombre, correo electrónico, número de teléfono, datos de cuenta y de inicio de sesión (las contraseñas solo se guardan como hash con sal), los recibos que recibes o escaneas con sus artículos, importes, impuestos, forma de pago y datos de eTIMS, fotos y PDF de recibos, análisis de gastos, tu PIN de la KRA si lo agregas, las personas con quienes compartes recibos, tu ubicación solo si la permites, datos del dispositivo y de uso, y tus mensajes a soporte.',
            'Clientes de comercios que reciben un recibo digital: número de teléfono o correo usado para enviar el recibo, tu nombre si el comercio lo registra, tu PIN de la KRA y el nombre de tu empresa si los pides en el recibo, lo que compraste y cómo pagaste, y si el recibo se entregó.',
            'Propietarios, directores y firmantes autorizados de comercios: nombre, número y copia del documento de identidad o pasaporte, fecha de nacimiento, nacionalidad, datos de contacto, registro de la empresa, PIN de la KRA y datos de eTIMS, lista de directores, licencia comercial, sucursales, datos bancarios o de M-Pesa para liquidaciones, historial de facturación, e historial de la cuenta y de inicios de sesión.',
            'Personal de comercios que usa nuestras cajas y consolas: nombre, número de empleado o de usuario, cargo y sucursal, teléfono o correo para iniciar sesión, PIN o contraseña (con hash), y las ventas, devoluciones, turnos y cambios hechos con tu usuario.',
            'Pagadores y beneficiarios de FursaPay: nombre, número de identidad cuando lo exigen las verificaciones, datos de contacto, datos de dinero móvil o bancarios, tipo de tarjeta y últimos cuatro dígitos (el número completo queda en el procesador de tarjetas), detalles de la transacción, y registros de fraude y disputas.',
            'Visitantes de nuestro sitio y apps: dirección IP, ubicación aproximada según la IP, datos del navegador y del dispositivo, páginas visitadas y tus preferencias de cookies. Consulta nuestra Política de cookies.',
            'Personas que nos contactan, piden una demostración o se suscriben a nuestro boletín: nombre, datos de contacto, cargo, nombre de la empresa, producto de interés, tu mensaje y nuestras respuestas.',
            'Candidatos a empleo: datos de contacto, fecha de nacimiento, sexo, número de identidad, CV, títulos, experiencia laboral, referencias, expectativas salariales, notas de entrevista y, para los preseleccionados, certificado de buena conducta.',
            'Empleados: identidad, contacto, PIN de la KRA, datos de NSSF, SHA y del impuesto de vivienda (Housing Levy), contrato, evaluaciones, vacaciones y asistencia, salario y datos bancarios o de M-Pesa, certificados médicos y registros del seguro médico, estado civil, y registros de acceso a los sistemas.',
            'Familiares de contacto, dependientes y beneficiarios de los empleados: nombre, parentesco, datos de contacto y, para los dependientes cubiertos por el seguro médico o la SHA, fecha de nacimiento, sexo y número de identidad o de acta de nacimiento.',
            'Pasantes, consultores y contratistas: identidad y contacto, PIN de la KRA, CV y títulos, contrato, facturas, datos de pago y de retención fiscal, y registros de acceso a los sistemas.',
            'Contactos de proveedores y socios: nombre, cargo, empresa, correo y teléfono de trabajo y, para proveedores autónomos, PIN de la KRA, número de identidad y datos de pago.',
            'Visitantes de nuestra oficina: nombre, número de identidad, teléfono, organización, persona a quien visitas, horas de entrada y salida, e imágenes de CCTV si el edificio tiene cámaras.',
          ],
        },
      ],
    },
    {
      id: 'sensitive',
      title: '3. Datos personales sensibles',
      blocks: [
        { p: 'Solo tratamos datos sensibles cuando la ley o el empleo lo exigen, y únicamente para estos fines:' },
        {
          list: [
            'Salud: certificados de baja médica y de aptitud de los empleados, registros del seguro médico e información sobre discapacidad, y la información sobre discapacidad que los candidatos decidan compartir, para gestionar bajas y cobertura médica y hacer ajustes razonables.',
            'Datos familiares y estado civil: estado civil de los empleados y nombres de cónyuges, hijos y otros dependientes, para registrar contactos de emergencia, inscribir a dependientes en el seguro médico y la SHA, y designar beneficiarios.',
            'Sexo: solo el sexo, de empleados, candidatos y dependientes, según lo exigen los registros laborales, de NSSF, SHA, KRA y de seguros.',
            'Inicio de sesión biométrico: algunos teléfonos y terminales de punto de venta permiten iniciar sesión con la huella o el rostro. La verificación se hace en el dispositivo. Receipters nunca recibe ni guarda huellas ni plantillas faciales.',
          ],
        },
        {
          p: 'No recopilamos origen racial o étnico, creencias religiosas o filosóficas, orientación sexual, datos genéticos ni ubicación GPS como datos sensibles.',
        },
      ],
    },
    {
      id: 'use',
      title: '4. Para qué usamos tus datos, y con qué base legal',
      blocks: [
        {
          list: [
            'Para prestar nuestros servicios según nuestro contrato contigo: crear cuentas, emitir y guardar recibos, operar cajas, procesar y liquidar pagos, facturar y dar soporte.',
            'Para cumplir obligaciones legales: registros fiscales y de eTIMS de la KRA, controles contra el lavado de dinero en los pagos, registros laborales, de NSSF, SHA e impuesto de vivienda, y solicitudes de las autoridades.',
            'Por nuestros intereses legítimos, equilibrados con tus derechos: mantener seguros nuestros sistemas, prevenir el fraude, mejorar nuestros productos y responder consultas.',
            'Con tu consentimiento: correos de marketing y boletines, ubicación opcional y cookies no esenciales. Puedes retirar tu consentimiento en cualquier momento.',
          ],
        },
        { p: 'No vendemos tus datos personales ni tomamos decisiones sobre ti basadas únicamente en tratamientos automatizados que tengan efectos jurídicos o significativos similares.' },
      ],
    },
    {
      id: 'share',
      title: '5. Con quién los compartimos',
      blocks: [
        {
          list: [
            'Comercios: los recibos y detalles de la transacción van al comercio donde compraste, y la actividad del personal al comercio para el que trabajas.',
            'Proveedores que alojan u operan nuestros sistemas por nuestra cuenta con condiciones de tratamiento de datos: Amazon Web Services (alojamiento), Google Cloud y Firebase (bases de datos), Resend (envío de correos) y GitHub (código fuente).',
            'WhatsApp (Meta): si decides chatear con nosotros por WhatsApp, tu número de teléfono, tu nombre y tus mensajes los trata WhatsApp según su propia política de privacidad.',
            'Socios de pago: operadores de dinero móvil, bancos y procesadores de tarjetas, para completar y liquidar pagos.',
            'Autoridades: la Kenya Revenue Authority para eTIMS, y tribunales, reguladores o la policía cuando la ley lo exige.',
            'Un comprador de nuestro negocio, si Receipters se fusiona o se vende, con las mismas protecciones de esta política.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '6. Transferencias fuera de Kenia',
      blocks: [
        {
          p: 'Algunos de nuestros proveedores guardan o tratan datos fuera de Kenia: Amazon Web Services en Irlanda, y Google Cloud, Resend y GitHub en Estados Unidos.',
        },
        {
          p: 'Solo transferimos datos en los términos que permite la Data Protection Act, 2019. Cada proveedor está sujeto a condiciones de tratamiento de datos, tiene certificaciones de seguridad reconocidas como ISO 27001 y SOC 2, y cifra los datos en tránsito y en reposo.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Cómo los protegemos',
      blocks: [
        {
          p: 'Los datos se cifran en tránsito (HTTPS) y en reposo. Las contraseñas solo se guardan como hash con sal. Las cuentas se bloquean tras varios intentos fallidos, las sesiones caducan y el inicio de sesión usa códigos de un solo uso. El acceso a nuestros sistemas se limita a personas designadas, y cada cambio en el código se revisa antes de publicarse.',
        },
        {
          p: 'Si una brecha pone en riesgo tus datos personales, lo notificaremos a la ODPC en un plazo de 72 horas y te avisaremos sin demora indebida, como exige la ley.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Cuánto tiempo los conservamos',
      blocks: [
        {
          list: [
            'Datos de cuenta y recibos: mientras tu cuenta esté abierta. Si eliminas tu cuenta, los borramos, salvo los registros que la ley nos obliga a conservar.',
            'Registros fiscales, facturas y pagos: el tiempo que exigen la Ley de Procedimientos Tributarios (Tax Procedures Act) y la normativa de pagos, en general cinco años.',
            'Registros de empleados: el tiempo que exigen las leyes laborales y fiscales tras el fin del empleo.',
            'Candidaturas: hasta cubrir el puesto y resolver cualquier consulta sobre la decisión, salvo que te unas a nosotros o nos pidas guardar tus datos para futuras vacantes.',
            'Consultas y listas de marketing: hasta que nos pidas parar o ya no necesites nuestra ayuda.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Tus derechos',
      blocks: [
        { p: 'Según la Data Protection Act, 2019 tienes derecho a:' },
        {
          list: [
            'saber cómo se usan tus datos personales;',
            'obtener una copia de tus datos personales;',
            'corregir datos inexactos o incompletos;',
            'que se borren tus datos cuando ya no tengamos motivo para conservarlos;',
            'oponerte al tratamiento, incluido el marketing;',
            'recibir tus datos en un formato común y que se envíen a otro servicio;',
            'retirar tu consentimiento en cualquier momento.',
          ],
        },
        {
          p: 'Escribe a support@receipters.com o a nuestro delegado de protección de datos en godira@receipters.com. Procuramos responder a las solicitudes de acceso en 7 días y a las de corrección o borrado en 14 días. Puedes eliminar tu cuenta tú mismo desde la página Eliminar cuenta.',
        },
        { p: 'Si no estás conforme con cómo tratamos tus datos, puedes presentar una queja ante la Office of the Data Protection Commissioner en www.odpc.go.ke.' },
      ],
    },
    {
      id: 'children',
      title: '10. Menores',
      blocks: [
        {
          p: 'Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos a sabiendas datos de un menor sin el consentimiento de su padre, madre o tutor. Si crees que tenemos datos de un menor, escribe a info@receipters.com y los borraremos.',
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
            'Receipters Technologies Limited, Kifaru Building, oficina 12, Mombasa Road, Nairobi, Kenia',
            'Delegado de protección de datos: Gordon Odira, godira@receipters.com',
            'Consultas generales: info@receipters.com, +254 700 031512',
          ],
        },
      ],
    },
  ],
};
