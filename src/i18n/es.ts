import { VERSAO, CAPTURAS_VERSAO, CAPTURAS_ATUALIZADAS, ARQUIVOS, LINKS } from '@/dados/ninho';
import type { Textos } from './tipos';

const ext = (href: string, texto: string) => `<a href="${href}" rel="noopener">${texto}</a>`;

export const es: Textos = {
  idioma: 'es',
  htmlLang: 'es',
  hreflang: 'es',
  ogLocale: 'es_ES',
  meta: {
    titulo: 'Ninho, servidor local gratuito y portátil para Windows',
    descricao:
      'Inicia Apache, MySQL, PHP, Node.js, Mailpit y Redis desde un solo panel. Ninho descarga la última versión estable de cada uno. Es gratis, portátil y de código abierto.',
    ogAlt: 'Ninho, servidor local gratuito y portátil para Windows',
    palavras:
      'servidor local windows, servidor web portátil, php mysql windows, apache php mysql, entorno de desarrollo local, alternativa a xampp, alternativa a wampserver, mailpit, código abierto',
  },
  pular: 'Ir al contenido',
  logoRotulo: 'Ninho, inicio',
  selo: `Versión ${VERSAO} · gratis y de código abierto`,
  nav: {
    rotulo: 'Principal',
    rotuloMenu: 'Menú',
    itens: [
      { id: 'o-que-faz', texto: 'Funciones' },
      { id: 'por-dentro', texto: 'Capturas' },
      { id: 'comecar', texto: 'Primeros pasos' },
      { id: 'perguntas', texto: 'Preguntas' },
    ],
    github: 'GitHub',
  },
  idiomaTroca: 'Idioma',
  tema: { escuro: 'Cambiar al tema oscuro', claro: 'Cambiar al tema claro' },

  hero: {
    h1: 'Tu servidor local para Windows en un solo archivo',
    texto:
      'Con Ninho puedes iniciar Apache, MySQL, PHP, Node.js, Mailpit y Redis desde el mismo panel. Descarga la última versión estable de cada uno desde su sitio oficial. Solo tienes que abrir Ninho.exe, sin instalar nada.',
    paraQuem: 'Para quienes desarrollan en Windows con PHP, WordPress, Laravel o Node.js.',
    baixar: 'Descargar para Windows (64 bits)',
    codigo: 'Ver el código en GitHub',
    nota: 'Windows 10 y 11, 64 y 32 bits · MIT o GPL-3.0 · Versión preliminar para Linux y macOS',
  },

  painel: {
    rotuloIlustracao: 'Ilustración',
    titulo: 'Módulos',
    legenda: 'Ilustración del panel de Ninho con el puerto y el estado de cada módulo.',
    colunas: { modulo: 'Módulo', porta: 'Puerto', estado: 'Estado' },
    rodando: 'En ejecución',
    parado: 'Detenido',
    linhas: [
      { nome: 'Apache', porta: '80' },
      { nome: 'MySQL', porta: '3306' },
      { nome: 'PHP Server', porta: '8000' },
      { nome: 'Mailpit', porta: '1025, 8025' },
      { nome: 'Redis', porta: '6379' },
    ],
  },

  faz: {
    id: 'o-que-faz',
    titulo: 'Qué puedes hacer con Ninho',
    texto:
      'Prepara tu PC para trabajar con PHP, WordPress, Laravel o Node.js sin instaladores ni ajustes manuales de configuración.',
    grupos: [
      {
        titulo: 'Servidores y versiones',
        texto: 'Inicia, detén y actualiza los servicios de tu equipo desde un solo panel.',
        itens: [
          {
            titulo: 'Un archivo sin instalador',
            texto:
              'Abre Ninho.exe desde cualquier carpeta o memoria USB. La configuración se guarda en ninho.json, junto al ejecutable. Si prefieres abrirlo desde el menú Inicio, puedes instalarlo con un clic sin permisos de administrador.',
          },
          {
            titulo: 'Siempre la última versión estable',
            texto:
              'La opción Descargar y actualizar consulta los sitios oficiales (windows.php.net, dev.mysql.com, nodejs.org y GitHub) e instala Apache, Nginx, Caddy, PHP, MySQL, MariaDB, PostgreSQL, MongoDB, Node.js, Mailpit, Redis y Memcached junto a las versiones que ya tienes. Tus datos y ajustes se conservan.',
          },
          {
            titulo: 'Varias instancias a la vez',
            texto: 'Ejecuta dos instancias de MySQL, cada una con su propia carpeta de datos, o varios servidores PHP o Redis en puertos distintos.',
          },
          {
            titulo: 'Panel clásico',
            texto:
              'La tabla de módulos muestra el PID, el puerto y los controles Iniciar, Detener, Admin, Config y Registros, como en XAMPP. Los menús al estilo de WampServer permiten cambiar de versión y activar extensiones de PHP.',
          },
        ],
      },
      {
        titulo: 'Sitios web',
        texto: 'Cada carpeta se convierte en un sitio con su propia dirección.',
        itens: [
          {
            titulo: 'Una dirección para cada sitio',
            texto:
              'Cada carpeta de www se abre en http://nombre.test, y http://localhost muestra una página de inicio con tus sitios, versiones activas y accesos rápidos. Ninho configura el archivo hosts, Apache y Nginx; activa HTTPS con un interruptor para usar certificados emitidos por la autoridad local de Ninho (en los que solo confía tu cuenta).',
          },
          {
            titulo: 'Pestaña Sitios y PHP por proyecto',
            texto:
              'Cada sitio muestra su tipo (Laravel, WordPress, Symfony, Node.js…), su dirección y los botones Abrir, Terminal y VS Code. Puedes ejecutar un sitio con su propia versión de PHP de forma independiente, junto a Apache.',
          },
          {
            titulo: 'Configuración y creación de proyectos',
            texto:
              'El archivo ninho.project.json guarda las versiones de PHP y Node.js, los servidores, el puerto y la base de datos en la carpeta del sitio. Puedes incluirlo en el repositorio. Si empiezas desde cero, crea un proyecto vacío, de WordPress, Laravel o Symfony con su base de datos.',
          },
          {
            titulo: 'Comparte un sitio',
            texto:
              'Crea un enlace público https://….trycloudflare.com con un clic mediante un túnel rápido de Cloudflare. No necesitas una cuenta y puedes abrir el sitio en tu celular con un código QR.',
          },
        ],
      },
      {
        titulo: 'Puertos, bases de datos y correo',
        texto: 'Detecta y resuelve problemas frecuentes del entorno local.',
        itens: [
          {
            titulo: 'Consulta todos los puertos',
            texto:
              'En la pestaña Puertos puedes ver qué programa usa cada puerto de tu PC, como el 80 o el 3306, y detenerlo. Si Windows reserva un puerto, como el 1025 de Mailpit, Ninho te explica qué pasa y te permite elegir uno libre con un clic. Si usas Docker, también verás los contenedores activos.',
          },
          {
            titulo: 'Bases de datos',
            texto:
              'Crea copias de seguridad, restaura datos e importa archivos .sql en MySQL y MariaDB. El botón Admin abre HeidiSQL si lo tienes instalado o Adminer en caso contrario. Cambia la contraseña de root de MySQL y MariaDB desde el menú Config y, si quieres, guárdala cifrada con Windows.',
          },
          {
            titulo: 'Correos capturados',
            texto: 'Mailpit captura todos los correos que envía tu aplicación. Abre la bandeja de entrada con el botón Admin.',
          },
          {
            titulo: 'Herramientas a mano',
            texto:
              'Al abrir la Terminal tienes PHP, el cliente de MySQL, Node.js, npm, Composer y Git en el PATH. Activa Xdebug con un clic, administra las extensiones de PHP desde Config y filtra registros en tiempo real.',
          },
        ],
      },
      {
        titulo: 'En el día a día',
        texto: 'Funciones que te ahorran tiempo más allá de la configuración inicial.',
        itens: [
          {
            titulo: '¿Vienes de XAMPP, WampServer o Laragon?',
            texto:
              'Ninho detecta la instalación, copia los sitios a www e importa las bases de datos a su propio MySQL. La instalación anterior se consulta en modo de solo lectura.',
          },
          {
            titulo: 'Actualizaciones automáticas',
            texto:
              'Al abrirse, Ninho busca versiones nuevas en GitHub, descarga el .exe adecuado, verifica el SHA-256 y se reinicia. Puedes desactivar esta opción en Preferencias. La primera vez, la ventana de bienvenida te pide el idioma, la carpeta y los componentes que quieres descargar.',
          },
          {
            titulo: 'Línea de comandos y agentes de IA',
            texto:
              'Ninho.exe status --json, start y stop funcionan sin abrir la ventana. Con Ninho.exe mcp, agentes como Claude Code y Cursor pueden consultar y controlar tus servidores mediante MCP.',
          },
          {
            titulo: 'Bandeja, temas, accesibilidad y 18 idiomas',
            texto:
              'El ícono junto al reloj muestra el estado con un punto verde, naranja o gris; Ninho sigue activo al cerrar la ventana. Elige el tema claro, oscuro o el de Windows, usa lectores de pantalla y teclado gracias a AccessKit y aprovecha sus 18 idiomas (usa el idioma de Windows al iniciarse por primera vez).',
          },
        ],
      },
    ],
    modulosTitulo: 'Módulos que administra Ninho',
    modulos: ['Apache', 'Nginx', 'Caddy', 'PHP', 'MySQL 8.4 LTS', 'MariaDB LTS', 'PostgreSQL', 'MongoDB', 'Node.js LTS', 'Redis', 'Memcached', 'Mailpit', 'Xdebug', 'Composer'],
    modulosNota:
      'Ninho omite MySQL 9 porque convierte la carpeta de datos de forma irreversible. Si ya tienes Composer y Git, Ninho los añade al PATH.',
  },

  dentro: {
    id: 'por-dentro',
    titulo: 'Ninho por dentro',
    texto:
      CAPTURAS_ATUALIZADAS
        ? `Capturas reales de Ninho ${VERSAO}. Están en inglés; el programa está disponible en 18 idiomas, incluido el español.`
        : `Estas capturas reales muestran la versión ${CAPTURAS_VERSAO} en inglés. Desde entonces hicimos pequeños cambios, como reunir los controles del tema en un solo botón. Ninho está disponible en 18 idiomas, incluido el español.`,
    principal: {
      escuro: 'Panel de Ninho en modo oscuro con Apache y MySQL en ejecución y PHP Server y Mailpit listos para iniciar.',
      claro: 'Panel de Ninho en modo claro con Apache y MySQL en ejecución y PHP Server y Mailpit listos para iniciar.',
    },
    demo: {
      legenda: 'Recorrido breve por Ninho: panel de módulos, pestañas Sitios y Puertos y página de inicio en http://localhost.',
      alt: 'Demostración animada de Ninho recorriendo el panel de módulos, las pestañas Sitios y Puertos y la página de inicio en localhost.',
    },
    inicio: {
      legenda: 'Página de inicio en http://localhost: tus sitios en www, versiones activas y accesos rápidos.',
      alt: 'Página de inicio de Ninho en http://localhost con la lista de sitios locales, versiones activas de los módulos y accesos rápidos.',
    },
    figuras: [
      {
        chave: 'sites',
        legenda: 'En Sitios, cada proyecto tiene una dirección .test, una versión de PHP y un enlace para compartir.',
        alt: 'La pestaña Sitios muestra api-node (Node.js), my-blog (PHP) y shop (Laravel) con sus direcciones .test, versiones de PHP y botones para abrir, compartir y ver más opciones.',
      },
      {
        chave: 'portas',
        legenda: 'La pestaña Puertos muestra el programa, el PID y el alcance de cada puerto en uso, con un botón para detenerlo.',
        alt: 'Lista de puertos en uso con nombre del programa, PID, origen (Apache de Ninho o Windows), alcance (red o solo este equipo) y botones Abrir y Detener.',
      },
      {
        chave: 'baixar',
        legenda: 'Descarga las últimas versiones estables directamente desde los sitios oficiales.',
        alt: 'La ventana Descargar y actualizar muestra Apache, PostgreSQL, MariaDB, PHP, MySQL, Node.js, Mailpit y Redis. Incluye la versión instalada, la última estable y un botón para descargar o un aviso de que ya está actualizado.',
      },
      {
        chave: 'verificar',
        legenda: 'La verificación del entorno revisa Visual C++, los puertos, el archivo hosts, HTTPS y el disco.',
        alt: 'La verificación del entorno muestra 0 problemas, 0 advertencias y 15 comprobaciones correctas, como la instalación de Visual C++ y los puertos de Apache y MySQL.',
      },
      {
        chave: 'boasVindas',
        legenda: 'Al abrir Ninho por primera vez, elige el idioma, la carpeta y los componentes que vas a descargar.',
        alt: 'Ventana de bienvenida con el idioma, la carpeta C:\\Ninho y las casillas de Apache, PHP y MySQL marcadas para descargar.',
      },
    ],
  },

  comecar: {
    id: 'comecar',
    titulo: 'Primeros pasos',
    texto: 'De la descarga a tu primera página en pocos minutos.',
    passos: [
      {
        titulo: 'Descarga el archivo',
        texto: `Descarga <strong>Ninho-x64.exe</strong> (Windows 10 u 11 de 64 bits) o <strong>Ninho-x86.exe</strong> (Windows de 32 bits) desde la ${ext(LINKS.releases, 'última versión')}.`,
      },
      {
        titulo: 'Elige una carpeta',
        texto:
          'Guarda el archivo en una carpeta vacía, como <code>C:\\ninho</code>. Si ya usas Laragon, guárdalo en <code>C:\\laragon</code>. Ninho aprovecha las carpetas <code>bin</code>, <code>data</code> y <code>www</code> que encuentre junto al archivo.',
      },
      {
        titulo: 'Abre Ninho y descarga lo que necesites',
        texto:
          'La primera vez, la ventana de bienvenida te permite elegir el idioma, la carpeta y los componentes que quieres descargar. Apache, PHP y MySQL ya están seleccionados. Después, usa <strong>Descargar y actualizar</strong> para obtener PHP, MySQL y los demás componentes.',
      },
      {
        titulo: 'Inicia los servicios',
        texto:
          'Haz clic en <strong>Iniciar todo</strong>. Abre <code>http://localhost</code> para ver la página de inicio con tus proyectos, o accede directamente a cada carpeta de <code>www</code>: <code>www\\blog</code> estará disponible en <code>http://blog.test</code>.',
      },
    ],
    downloadsTitulo: 'Archivos de la versión',
    downloadsNota: 'Los enlaces descargan los archivos de la última versión publicada en GitHub.',
    downloads: [
      { sistema: 'Windows 10 y 11, 64 bits', arquivo: 'Ninho-x64.exe', href: ARQUIVOS.win64, previa: false },
      { sistema: 'Windows, 32 bits', arquivo: 'Ninho-x86.exe', href: ARQUIVOS.win32, previa: false },
      { sistema: 'Linux, x64', arquivo: 'Ninho-linux-x64', href: ARQUIVOS.linux, previa: true },
      { sistema: 'macOS, Apple silicon', arquivo: 'Ninho-macos-arm64', href: ARQUIVOS.macArm, previa: true },
      { sistema: 'macOS, Intel', arquivo: 'Ninho-macos-x64', href: ARQUIVOS.macIntel, previa: true },
      { sistema: 'Sumas SHA-256 de todos los archivos', arquivo: 'SHA256SUMS.txt', href: ARQUIVOS.sums, previa: false },
    ],
    previaRotulo: 'Preliminar',
    todas: 'Ver todas las versiones en GitHub',
    pacotes: {
      titulo: '¿Prefieres un gestor de paquetes?',
      scoop: 'Scoop ya tiene la versión más reciente.',
      scoopCmd: 'scoop bucket add ninho https://github.com/phmrmkv/scoop-ninho\nscoop install ninho',
      winget: `En WinGet el paquete fue enviado (${ext(LINKS.wingetPr, 'PR #479913')}) y está en revisión por Microsoft: todavía no se puede instalar desde allí. Próximamente.`,
      copiar: 'Copiar',
      copiado: 'Copiado',
      copiarRotulo: 'Copiar los comandos',
    },
    terminal: {
      titulo: 'Desde la terminal',
      texto: 'Puedes usar estos comandos sin abrir la ventana de Ninho.',
      cmd: 'Ninho.exe status --json\nNinho.exe start mysql\nNinho.exe --install php mysql nodejs',
    },
  },

  previa: {
    id: 'linux-macos',
    titulo: 'Versión preliminar para Linux y macOS',
    texto:
      'Ninho también funciona en Linux (x64) y macOS (Apple silicon e Intel). En esta versión preliminar, la ventana, las pestañas Puertos y Sitios, los registros, la línea de comandos y el servidor MCP son iguales a los de Windows. La gestión de servidores aprovecha los paquetes de cada sistema.',
    pontos: [
      'Descarga el archivo para tu plataforma, ejecuta <code>chmod +x</code> y ábrelo. En macOS, la primera vez haz clic derecho y elige Abrir, ya que el programa no está notarizado.',
      'Los servidores provienen de tu gestor de paquetes (apt, dnf o Homebrew). La opción Instalar aprovecha los programas instalados y se ejecuta con tu usuario. La configuración, los datos y los registros de Ninho se guardan en <code>~/Ninho</code>. Mailpit y Node.js se descargan de sus sitios oficiales.',
      'Apache usa el puerto 8080 porque los puertos inferiores al 1024 requieren permisos de administrador. Ninho nunca te pide tu contraseña. Si hace falta modificar <code>/etc/hosts</code>, el registro de actividad te muestra el comando <code>sudo</code>.',
    ],
    exemploTitulo: 'Ejemplos de instalación de servidores',
    exemplo:
      'sudo apt install apache2 libapache2-mod-php php-cli php-mysql mariadb-server redis-server   # Debian, Ubuntu\nsudo dnf install httpd php php-cli php-mysqlnd mariadb-server valkey                        # Fedora\nbrew install httpd php mariadb redis                                                        # macOS',
    faltaTitulo: 'Funciones aún pendientes en Linux y macOS',
    falta: [
      'Nginx',
      'HTTPS para sitios .test con una autoridad certificadora local',
      'Descarga de Xdebug (usa el paquete php-xdebug del sistema)',
      'Activación y desactivación de extensiones de PHP desde Ninho (el PHP del sistema mantiene su propio php.ini)',
      'Importación desde XAMPP, WampServer y Laragon',
      'MySQL en Ubuntu cuando el perfil de AppArmor solo permite /var/lib/mysql (usa MariaDB)',
    ],
  },

  mcp: {
    id: 'agentes',
    titulo: 'Usa Ninho con agentes de IA',
    texto:
      'Ninho incluye un servidor MCP (Model Context Protocol) para que agentes de programación como Claude Code y Cursor puedan consultar y controlar tus servidores locales. Funciona por stdio. El agente inicia <code>Ninho.exe mcp</code> sin abrir la ventana de Ninho.',
    claude: 'Para Claude Code',
    claudeCmd: 'claude mcp add ninho -- "C:\\laragon\\Ninho.exe" mcp',
    cursor: 'Para Cursor y otros clientes (mcp.json)',
    cursorCmd: '{ "mcpServers": { "ninho": { "command": "C:\\\\laragon\\\\Ninho.exe", "args": ["mcp"] } } }',
    ferramentas:
      'Tienes las herramientas status, start, stop, restart, list_sites y read_log. Prueba con «¿Qué servidores están en ejecución?» o «Reinicia Apache y muéstrame las últimas 50 líneas de su registro».',
  },

  confianca: {
    id: 'requisitos',
    titulo: 'Requisitos y privacidad',
    requisitos: {
      titulo: 'Qué necesitas',
      itens: [
        'Windows 10 u 11 de 64 bits, o Windows de 32 bits con Ninho-x86.exe. Hay versiones preliminares para Linux y macOS.',
        'Puedes usar Ninho sin permisos de administrador. Windows solo solicita autorización para escribir las direcciones .test en el archivo hosts.',
        'Es gratuito y de código abierto. Elige entre la licencia MIT y la GPL-3.0. No hace falta crear una cuenta ni registrarse.',
      ],
    },
    privacidade: {
      titulo: 'Cuándo se conecta Ninho a internet',
      itens: [
        'Al iniciarse, Ninho consulta la última versión disponible en GitHub. Puedes desactivar esta opción en Preferencias.',
        'La opción Descargar y actualizar consulta los sitios oficiales de cada programa para mostrar y descargar versiones.',
        'Ninho utiliza un túnel rápido de Cloudflare solo mientras compartes un sitio.',
      ],
      nota: 'Ninho no envía datos de uso, informes de errores ni identificadores. Los fallos se registran únicamente en <code>tmp\\ninho-crash.log</code>, en tu equipo.',
    },
  },

  faq: {
    id: 'perguntas',
    titulo: 'Preguntas frecuentes',
    itens: [
      {
        p: '¿Ninho es realmente gratis?',
        r: 'Sí. Es de código abierto y puedes elegir entre la licencia MIT y la GPL-3.0. No hay versión de pago ni necesitas una cuenta.',
      },
      {
        p: 'Windows dice que protegió mi PC. ¿Es seguro usar Ninho?',
        r: `Windows muestra ese aviso con programas nuevos que aún no reconoce. Cada versión incluye la suma SHA-256 de cada archivo (${ext(ARQUIVOS.sums, 'SHA256SUMS.txt')}). Puedes consultar y compilar el código en GitHub. Revisa también la ${ext(LINKS.assinatura, 'política de firma de código')}.`,
      },
      {
        p: '¿Reemplaza a XAMPP, WampServer y Laragon?',
        r: 'Sí, para desarrollar con PHP, MySQL y Node.js en Windows. También puedes usarlos junto a Ninho. La pestaña Puertos muestra qué programa usa cada puerto.',
      },
      {
        p: '¿Puedo conservar XAMPP, WampServer o Laragon?',
        r: 'Sí. Ninho solo lee la instalación anterior al importar y busca puertos libres si los habituales están ocupados. Nunca sobrescribe una carpeta de sitio que ya exista en <code>www</code>.',
      },
      {
        p: '¿Necesito permisos de administrador?',
        r: 'No. Windows solo solicita autorización cuando Ninho escribe las direcciones .test en el archivo hosts.',
      },
      {
        p: '¿Qué versión de MySQL usa?',
        r: 'La última versión de la rama 8.4 LTS. Ninho omite MySQL 9 porque convierte la carpeta de datos de forma irreversible.',
      },
      {
        p: '¿Funciona en Windows de 32 bits?',
        r: 'Sí, con Ninho-x86.exe. PHP, Apache, Mailpit, Node.js (hasta la versión 22) y cloudflared tienen versiones de 32 bits. Ninho te avisa cuando un programa no está disponible, como MySQL 8.4, MariaDB, PostgreSQL, MongoDB, Caddy y Redis.',
      },
      {
        p: '¿Funciona en Linux y macOS?',
        r: 'Sí, en versión preliminar. Ninho ejecuta los servidores instalados por tu gestor de paquetes con su propia configuración, datos y puertos. Consulta la <a href="#linux-macos">versión preliminar para Linux y macOS</a>.',
      },
      {
        p: '¿Ninho se actualiza automáticamente?',
        r: 'Sí. Al iniciarse, busca una versión nueva en GitHub. Si hay una disponible, te consulta, descarga el .exe adecuado para tu versión de Windows, verifica el SHA-256 y se reinicia. Puedes desactivar la búsqueda en Preferencias. Se conservan tus ajustes, datos y sitios.',
      },
      {
        p: '¿Qué pasa si Ninho deja de funcionar?',
        r: 'El motivo se guarda en <code>tmp\\ninho-crash.log</code>, junto a Ninho. Un mensaje te indica dónde encontrarlo. Adjunta el archivo cuando informes del problema.',
      },
      {
        p: '¿Dónde se guarda mi configuración?',
        r: 'En el archivo <code>ninho.json</code>, junto a <code>Ninho.exe</code>.',
      },
      {
        p: '¿Puedo traducir Ninho?',
        r: `Sí. Copia <code>locales/en.json</code> a <code>locales/tu-idioma.json</code>, traduce los valores y abre un pull request. ${ext(LINKS.contribuir, 'Cómo contribuir')}.`,
      },
    ],
  },

  final: {
    titulo: 'Prueba Ninho',
    texto: `Versión ${VERSAO}, gratuita y de código abierto. Un solo archivo sin instalador.`,
    baixar: 'Descargar para Windows (64 bits)',
    todas: 'Otros archivos y versiones',
  },

  rodape: {
    rotuloLinks: 'Enlaces del proyecto',
    sobre: 'Ninho es un programa gratuito y de código abierto.',
    links: [
      { texto: 'GitHub', href: LINKS.repo },
      { texto: 'Versiones', href: LINKS.releases },
      { texto: 'Historial de cambios', href: LINKS.changelog },
      { texto: 'Hoja de ruta', href: LINKS.roadmap },
      { texto: 'Contribuir', href: LINKS.contribuir },
      { texto: 'Seguridad', href: LINKS.seguranca },
      { texto: 'Licencia MIT', href: LINKS.licencaMit },
      { texto: 'Licencia GPL-3.0', href: LINKS.licencaGpl },
      { texto: 'Firma de código', href: LINKS.assinatura },
      { texto: 'Privacidad', href: LINKS.privacidade },
    ],
    aviso:
      'Ninho no está afiliado a Apache, Oracle (MySQL), PHP Group, OpenJS Foundation (Node.js), Mailpit, Redis, XAMPP, WampServer ni Laragon. Sus nombres se utilizan únicamente para indicar qué programas ejecuta o puede reemplazar Ninho.',
  },

  erro404: {
    titulo: 'Página no encontrada | Ninho',
    descricao: 'Esta página no existe en el sitio de Ninho.',
    h1: 'Este nido está vacío',
    texto: 'La página que buscas ya no existe o cambió de dirección. Vuelve al inicio para descubrir qué puedes hacer con Ninho.',
    voltar: 'Volver al inicio',
  },
};
