/**
 * Pénsum full stack: núcleo JavaScript/TypeScript, proyectos y frontend pausables, inglés en paralelo.
 *
 * IMPORTANTE: no cambies los ids de módulos existentes ni insertes ítems en medio de la lista "practicas";
 * el progreso se guarda con clave "<id>-<prefijo><posición>". Los módulos nuevos pueden ir en cualquier
 * lugar del arreglo, porque la clave usa el id, no el orden. Agrega siempre al final de cada "practicas".
 *
 * nucleo: true            -> se estudia siempre (no se puede pausar)
 * nucleo: false           -> módulo pausable u opcional
 */
export const MODULOS = [
  // ==================== NÚCLEO FIJO ====================
  {
    id: "e0", titulo: "Entorno: WSL2, Git, SSH, editor, Docker, PostgreSQL", semanas: "1 semana", nucleo: true,
    practicas: [
      "Instalar WSL2 con Ubuntu 22.04 y verificar la versión con lsb_release -a",
      "Instalar Git, configurar nombre y correo, y crear una clave SSH para GitHub",
      "Instalar VS Code o Cursor con las extensiones de TypeScript y de Git",
      "Instalar Docker Desktop con integración WSL2 y ejecutar hello-world",
      "Levantar PostgreSQL con Docker y conectarte con pgAdmin o DBeaver",
      "Leer la guía 'Get started' de Git en inglés y anotar tres términos nuevos",
      "Instalar Node.js LTS con nvm y verificar node -v y npm -v",
    ],
    explicar: [
      "Explica qué hace WSL2 y en qué se diferencia de una máquina virtual tradicional",
    ],
    criterios: [
      "Creo un repositorio, hago el primer commit y lo subo a GitHub sin ayuda",
      "Me conecto a PostgreSQL corriendo en Docker desde un cliente gráfico",
    ],
  },
  {
    id: "e2", titulo: "Programación básica: condicionales, ciclos, objetos, funciones y CSV",
    semanas: "8 semanas", nucleo: true,
    practicas: [
      "Resolver 20 problemas de condicionales y ciclos sin tutoriales",
      "Contar frecuencias con un objeto o Map y ordenar el resultado",
      "Escribir funciones con parámetros y retorno, sin variables globales",
      "Leer un CSV, saltar filas vacías y manejar errores por fila con try/catch",
      "Leer la documentación de Node.js sobre el módulo fs en inglés y explicar en español un ejemplo",
    ],
    explicar: [
      "Explica por qué un catch vacío oculta errores, con un ejemplo de tu propio CSV",
    ],
    criterios: [
      "Mi script lee un CSV, limpia filas malas y muestra un resumen: cuántas leyó, cuántas descartó y por qué",
      "Escribo la función de lectura de CSV sin mirar ejemplos",
    ],
  },
  {
    id: "e2js", titulo: "JavaScript y TypeScript base: tipos, módulos, async y promesas",
    semanas: "5 semanas", nucleo: true,
    practicas: [
      "Configurar un proyecto con TypeScript en modo estricto (strict: true)",
      "Modelar datos con interfaces y tipos unión, sin usar any",
      "Escribir funciones asíncronas con async/await y manejar errores de promesas",
      "Usar módulos ES (import/export) y separar el código en carpetas por responsabilidad",
      "Escribir un script en TypeScript que lee un CSV y valida filas sin usar any",
      "Leer en inglés la documentación de TypeScript sobre narrowing y explicar en español un ejemplo",
    ],
    explicar: [
      "Explica por qué any destruye la utilidad de TypeScript y cómo lo reemplazarías en tu validación",
    ],
    criterios: [
      "Compilo el proyecto con strict: true sin errores ni uso de any",
      "Escribo una función asíncrona con manejo de errores sin mirar ejemplos",
    ],
  },
  {
    id: "e2t", titulo: "Testing: pruebas unitarias y de integración",
    semanas: "3 semanas", nucleo: true,
    practicas: [
      "Configurar Vitest y escribir tres pruebas unitarias para funciones de validación",
      "Probar una función que depende de la fecha o de un servicio externo usando dobles (mocks)",
      "Escribir pruebas de endpoints con supertest para casos de éxito y de error",
      "Medir cobertura y explicar qué líneas no están cubiertas y por qué",
      "Leer en inglés la documentación de Vitest sobre mocks y aplicar uno de sus ejemplos",
    ],
    explicar: [
      "Explica la diferencia entre una prueba unitaria y una de integración, con un ejemplo de tu API",
    ],
    criterios: [
      "Cada endpoint tiene una prueba de éxito y una de error que pasan en mi máquina y en CI",
      "Una prueba falla de forma intencional y yo identifico el problema en menos de cinco minutos",
    ],
  },
  {
    id: "e3", titulo: "SQL y modelo relacional", semanas: "6 semanas", nucleo: true,
    practicas: [
      "Diseñar en papel un modelo de cinco tablas y justificar cada clave",
      "Crear tablas en PostgreSQL con claves primarias y foráneas",
      "Escribir consultas con JOIN de tres tablas, GROUP BY y HAVING",
      "Distinguir WHERE de HAVING con cinco ejemplos de cada uno",
      "Escribir una transacción que se revierte completa si falla un paso intermedio",
      "Leer en inglés la documentación oficial de PostgreSQL sobre transacciones y resumirla en español",
    ],
    explicar: [
      "Explica por qué una transacción debe ser atómica, con un ejemplo de pesaje y lote",
      "Explica la diferencia entre WHERE y HAVING",
    ],
    criterios: [
      "Escribo consultas de reporte con JOIN, GROUP BY y HAVING sin ayuda",
      "Identifico si una tabla está en tercera forma normal y explico por qué",
    ],
  },
  {
    id: "e3b", titulo: "Git en equipo: ramas, pull requests, conflictos y .gitignore",
    semanas: "2 semanas", nucleo: true,
    practicas: [
      "Crear ramas por funcionalidad con nombres descriptivos y fusionarlas con main",
      "Abrir un pull request con descripción, motivo y pruebas realizadas",
      "Resolver un conflicto de merge en un archivo que modificaste tú y otra persona (o tú en otra rama)",
      "Configurar un .gitignore que excluya node_modules, .env y archivos de build",
      "Revisar el pull request de otra persona y dejar al menos tres comentarios útiles",
    ],
    explicar: [
      "Explica por qué un commit debe hacer un solo cambio lógico, con un ejemplo de lo que no hacer",
    ],
    criterios: [
      "Hago un PR propio, lo reviso y lo fusiono sin ayuda",
      "Ningún archivo con secretos aparece en el historial de git",
    ],
  },
  {
    id: "e4js", titulo: "APIs con Node.js y Fastify: capas, validación con Zod y CRUD",
    semanas: "6 semanas", nucleo: true,
    practicas: [
      "Especificar la API de lotes y pesajes en OpenAPI antes de programarla",
      "Elegir el código de estado correcto para los casos 201, 400, 404, 409 y 422",
      "Construir un servidor con Fastify y separar rutas, servicios y repositorios",
      "Validar entrada y salida con Zod y mantener los tipos sincronizados con el esquema",
      "Crear un CRUD con PostgreSQL usando un query builder o ORM (Drizzle o Prisma) y una migración que agregue una columna sin perder datos",
      "Leer en inglés la documentación de Fastify sobre hooks y reproducir un ejemplo",
    ],
    explicar: [
      "Explica por qué esta lógica va en el servicio y no en la ruta",
    ],
    criterios: [
      "La API tiene un CRUD completo con migraciones versionadas",
      "La lógica de negocio no vive en las rutas, y puedo mostrarlo en el código",
    ],
  },
  {
    id: "e5", titulo: "Autenticación: hash, JWT y roles simples", semanas: "4 semanas", nucleo: true,
    practicas: [
      "Hashear contraseñas con bcrypt o argon2 y comprobar que nunca se guarda texto plano",
      "Implementar un login que devuelve un JWT de vida corta",
      "Proteger endpoints con roles simples (admin y usuario) y probar el acceso denegado",
      "Leer en inglés la documentación de Fastify sobre autenticación con JWT y anotar los pasos",
    ],
    explicar: [
      "Explica dónde guardas el token y por qué ahí",
    ],
    criterios: [
      "Un usuario sin rol de admin recibe 403 en un endpoint protegido, y una prueba lo demuestra",
      "Ninguna contraseña aparece en la base de datos ni en los logs",
    ],
  },
  {
    id: "e6", titulo: "Análisis de procesos y ROI", semanas: "3 semanas", nucleo: true,
    practicas: [
      "Mapear un proceso real de una operación (paso a paso, quién lo hace y cuánto tarda)",
      "Identificar los tres cuellos de botella del proceso y su costo en horas o dinero",
      "Calcular el costo de automatizar: desarrollo, hosting y mantenimiento",
      "Calcular el retorno de inversión y el tiempo de recuperación con al menos dos escenarios",
      "Redactar una propuesta de una página para un gerente: problema, solución, costo, beneficio y riesgos",
    ],
    explicar: [
      "Explica por qué un proceso debe mapearse antes de proponer software, con un ejemplo de algo que salió mal por no hacerlo",
    ],
    criterios: [
      "Presento a alguien con rol de decisión una propuesta con cifras, y puedo defender cada supuesto",
      "Mi cálculo de ROI incluye costos de mantenimiento, no solo de desarrollo",
    ],
  },
  {
    id: "e7", titulo: "Despliegue: Docker Compose, VPS con Nginx, HTTPS con Certbot", semanas: "3 semanas", nucleo: true,
    practicas: [
      "Escribir un Dockerfile para la API y un docker-compose.yml con API y PostgreSQL",
      "Desplegar en un VPS con Nginx como proxy inverso",
      "Obtener HTTPS con Certbot y verificar que la renovación automática está activa",
      "Separar variables de entorno por ambiente, sin secretos dentro de la imagen",
      "Leer en inglés la documentación de Certbot o Nginx y anotar los comandos que usas",
    ],
    explicar: [
      "Explica cómo recuperarías la API si el servidor se cae esta noche",
    ],
    criterios: [
      "La API responde por HTTPS desde mi dominio",
      "Restauro la aplicación en otro servidor siguiendo solo mi documentación",
    ],
  },
  {
    id: "e8a", titulo: "Práctica con clientes: historias de usuario, alcance y estimación",
    semanas: "Paralelo (durante todo el pénsum)", nucleo: true,
    practicas: [
      "Entrevistar a un usuario real o simulado y escribir tres historias de usuario con criterios de aceptación",
      "Estimar cinco tareas con rangos optimista, probable y pesimista, y comparar con el tiempo real",
      "Escribir una propuesta de alcance con lo incluido, lo excluido y el esfuerzo estimado",
      "Leer en inglés un artículo sobre historias de usuario o estimación y resumirlo en español",
    ],
    explicar: [
      "Explica la diferencia entre un requerimiento y una solución",
    ],
    criterios: [
      "Tengo una propuesta de alcance para un cliente real",
      "Comparo mis estimaciones con lo real y ajusto mi método según la diferencia",
    ],
  },
  {
    id: "e9", titulo: "Seguridad aplicada: OWASP, validación y secretos", semanas: "3 semanas", nucleo: true,
    practicas: [
      "Revisar tu API contra el OWASP Top 10 y listar los hallazgos por severidad",
      "Corregir al menos dos hallazgos: validación de entrada, control de acceso o manejo de errores",
      "Demostrar por qué las consultas parametrizadas evitan la inyección SQL, con un ejemplo vulnerable y su corrección",
      "Configurar rate limiting en el endpoint de login",
      "Leer en inglés la hoja de OWASP sobre validación de entrada y anotar tres recomendaciones",
    ],
    explicar: [
      "Explica qué información no debe aparecer nunca en una respuesta de error y por qué",
    ],
    criterios: [
      "Reviso mi API contra OWASP y corrijo dos hallazgos, con evidencia de la prueba",
      "Un intento repetido de login es bloqueado o limitado, y lo demuestro con una prueba",
    ],
  },

  // ==================== PROYECTOS (PAUSABLE) ====================
  {
    id: "pr1", titulo: "Sistema de pesajes (proyecto integrador)", semanas: "8 semanas", nucleo: false,
    practicas: [
      "Definir el alcance del MVP: quién registra pesajes, qué decisión toma el cliente y qué queda fuera",
      "Construir la API de lotes y pesajes con validación y migraciones",
      "Importar un CSV de pesajes validando fila por fila y reportando las filas rechazadas con su motivo",
      "Generar un reporte de pesos fuera de rango por lote",
      "Desplegar el MVP en el VPS con HTTPS",
      "Leer en inglés la documentación de una herramienta del stack y documentar una decisión técnica tomada con ella",
    ],
    explicar: [
      "Explica en cinco líneas qué problema del cliente resuelve el MVP y qué dejaste fuera a propósito",
    ],
    criterios: [
      "Importar un archivo con filas inválidas no detiene la carga y muestra cuántas fallaron y por qué",
      "Un usuario registra un pesaje y lo ve en el reporte sin tocar la base de datos a mano",
    ],
  },
  {
    id: "pr1a", titulo: "Pesajes · entregable 1: registro básico", semanas: "3 semanas", nucleo: false,
    practicas: [
      "Modelar lotes y pesajes en PostgreSQL con claves y restricciones",
      "Crear endpoints para registrar y listar pesajes con validación con Zod",
      "Escribir pruebas de éxito y de error para cada endpoint",
      "Documentar la API en OpenAPI",
    ],
    explicar: [
      "Explica qué datos son obligatorios en un pesaje y por qué, desde el punto de vista del cliente",
    ],
    criterios: [
      "Un usuario registra un pesaje y lo ve en la lista",
      "Un pesaje sin peso o sin lote recibe un error claro y no se guarda",
    ],
  },
  {
    id: "pr1b", titulo: "Pesajes · entregable 2: importación y reporte", semanas: "4 semanas", nucleo: false,
    practicas: [
      "Importar un CSV de pesajes validando fila por fila",
      "Reportar las filas rechazadas con su número de línea y motivo",
      "Generar un reporte de pesos fuera de rango por lote",
      "Medir el tiempo de importación de un archivo de 10.000 filas y anotar el resultado",
    ],
    explicar: [
      "Explica por qué la importación no debe detenerse por una fila inválida, desde el punto de vista del usuario",
    ],
    criterios: [
      "Un archivo con filas inválidas se carga parcialmente y muestra cuántas fallaron y por qué",
      "El reporte coincide con los datos cargados, verificado con una consulta SQL manual",
    ],
  },
  {
    id: "pr7", titulo: "Mejorar Misionales (convenciones y migraciones)", semanas: "3 semanas", nucleo: false,
    practicas: [
      "Documentar el modelo actual con las convenciones: prefijo tbl_, claves BIGINT y campos de auditoría",
      "Pasar todos los cambios de esquema a migraciones versionadas",
      "Ajustar las respuestas de la API al formato status, body, error y message",
      "Revisar que las contraseñas usan hash seguro y que no se registran en logs",
      "Leer en inglés la documentación de tu herramienta de migraciones y revisar la migración antes de aplicarla",
    ],
    explicar: [
      "Explica qué cambio de esquema hiciste primero en Misionales y por qué no lo hiciste en un solo paso",
    ],
    criterios: [
      "Todos los endpoints responden con el formato estándar, y una prueba lo verifica",
      "Ningún secreto aparece en el historial de git",
    ],
  },

  // ==================== FRONTEND (PAUSABLE) ====================
  {
    id: "f1", titulo: "React: componentes, props, estado y formularios", semanas: "4 semanas", nucleo: false,
    practicas: [
      "Crear componentes reutilizables con props y estado local, tipados con TypeScript",
      "Construir un formulario controlado con validación básica",
      "Consumir una API de prueba con fetch y mostrar estados de carga y de error",
      "Leer en inglés la documentación oficial de React sobre estado y aplicar uno de sus ejemplos",
    ],
    explicar: [
      "Explica cuándo un dato debe vivir en el estado y cuándo en props",
    ],
    criterios: [
      "Una pantalla consume una API de prueba y muestra carga, datos y error",
      "Las llamadas HTTP están en un módulo aparte, no dentro de los componentes visuales",
    ],
  },
  {
    id: "f2", titulo: "Next.js, Tailwind y shadcn/ui consumiendo tu API de pesajes", semanas: "5 semanas", nucleo: false,
    practicas: [
      "Crear un proyecto Next.js con App Router y Tailwind",
      "Instalar componentes de shadcn/ui para tabla y formulario",
      "Consumir la API de pesajes desde el frontend con manejo de errores",
      "Mostrar una gráfica de pesos por semana con Recharts",
      "Leer en inglés la documentación de Next.js sobre App Router y distinguir componentes de servidor y de cliente",
    ],
    explicar: [
      "Explica qué código corre en el servidor y cuál en el navegador dentro de tu panel",
    ],
    criterios: [
      "El panel muestra una tabla y una gráfica con datos reales de mi API",
      "El navegador no recibe secretos del servidor",
    ],
  },
  {
    id: "f3", titulo: "Autenticación en frontend y despliegue en Vercel", semanas: "2 semanas", nucleo: false,
    practicas: [
      "Implementar un login que consume el endpoint de autenticación de pr1a",
      "Proteger las rutas del panel y redirigir al login cuando no hay sesión",
      "Desplegar el frontend en Vercel con variables de entorno",
      "Configurar CORS para el dominio de Vercel y probar desde el navegador",
      "Leer en inglés la guía de Vercel sobre variables de entorno y anotar las diferencias entre ambientes",
    ],
    explicar: [
      "Explica dónde guardas el token en el frontend y qué riesgo tiene esa decisión",
    ],
    criterios: [
      "El panel está publicado con login real",
      "Una ruta protegida sin sesión redirige al login, y lo verifiqué en una ventana privada",
    ],
  },

  // ==================== OPCIONAL (PYTHON) ====================
  {
    // Conservado con su id para no perder progreso guardado. Ya no es núcleo: el stack es TypeScript.
    id: "e4", titulo: "FastAPI, Pydantic, SQLAlchemy 2.0 y Alembic básico", semanas: "6 semanas", nucleo: false,
    practicas: [
      "Especificar la API de lotes y pesajes en OpenAPI antes de programarla",
      "Elegir el código de estado correcto para los casos 201, 400, 404, 409 y 422",
      "Construir un CRUD con FastAPI, Pydantic y SQLAlchemy 2.0",
      "Crear una migración con Alembic que agregue una columna sin perder datos",
      "Leer en inglés el tutorial de FastAPI sobre request body y reproducir un ejemplo",
    ],
    explicar: [
      "Explica por qué esta lógica va en el servicio y no en la ruta",
    ],
    criterios: [
      "La API tiene un CRUD completo con migraciones versionadas",
      "Cada endpoint tiene al menos una prueba de éxito y una de error",
    ],
  },
  {
    id: "py1", titulo: "Python para automatización (opcional)", semanas: "4 semanas", nucleo: false,
    practicas: [
      "Escribir un script que lee archivos de una carpeta, los valida y genera un resumen",
      "Automatizar una tarea repetitiva de una operación real y medir cuánto tiempo ahorra",
      "Programar el script con cron o el programador de tareas y comprobar que corre solo",
    ],
    explicar: [
      "Explica cuándo conviene Python en lugar de TypeScript para una automatización",
    ],
    criterios: [
      "Mi automatización corre sin intervención y deja registro de lo que hizo",
    ],
  },

  // ==================== INGLÉS (NÚCLEO, EN PARALELO) ====================
  {
    id: "i1", titulo: "Inglés · Hito 1: B1 sólido", semanas: "Mes 3", nucleo: true,
    practicas: [
      "Escuchar un episodio técnico corto dos veces por semana y anotar la idea principal",
      "Ver un video técnico con subtítulos en inglés y resumirlo en español",
      "Hacer un vocabulario de 50 términos de programación, cada uno con un ejemplo",
    ],
    explicar: [
      "Explica en español la idea principal de un episodio técnico que escuchaste esta semana",
    ],
    criterios: [
      "Entiendo la idea principal de un episodio técnico sin subtítulos",
      "Mi resumen en español coincide con lo que dice el episodio",
    ],
  },
  {
    id: "i2", titulo: "Inglés · Hito 2: B2 lectura técnica", semanas: "Mes 8", nucleo: true,
    practicas: [
      "Leer documentación oficial completa de una herramienta del stack sin traducir cada línea",
      "Subrayar términos desconocidos y explicarlos con tus palabras",
      "Escribir un resumen de cinco líneas de un artículo técnico",
    ],
    explicar: [
      "Explica en inglés, en tres frases, cómo funciona una herramienta que usas",
    ],
    criterios: [
      "Leo documentación oficial y reconstruyo la idea sin traducir frase por frase",
      "Encuentro y aplico una solución leyendo el manual en inglés",
    ],
  },
  {
    id: "i3", titulo: "Inglés · Hito 3: B2+ escritura", semanas: "Mes 12", nucleo: true,
    practicas: [
      "Escribir un README en inglés de un proyecto propio",
      "Escribir un correo de propuesta a un cliente en inglés",
      "Revisar tus textos con una herramienta de corrección y anotar los errores que repites",
    ],
    explicar: [
      "Explica tu proyecto en inglés en un párrafo de cinco frases",
    ],
    criterios: [
      "El README en inglés lo entiende otra persona sin preguntarme nada",
      "El correo de propuesta fue revisado por alguien con nivel C1 o por un profesor",
    ],
  },
  {
    id: "i4", titulo: "Inglés · Hito 4: C1 técnico", semanas: "Meses 15–18", nucleo: true,
    practicas: [
      "Escuchar audio técnico a velocidad natural sin pausar y tomar notas",
      "Escribir un artículo o post técnico con terminología precisa",
      "Participar en una conversación técnica en inglés de 15 minutos",
    ],
    explicar: [
      "Explica un concepto técnico complejo en inglés a alguien sin conocimientos de programación",
    ],
    criterios: [
      "Entiendo audio técnico a velocidad natural",
      "Escribo un texto técnico que un revisor aprueba sin cambios de fondo",
    ],
  },
];

/** Prefijos usados para construir la clave de cada casilla: "<módulo>-<prefijo><posición>". */
export const SECCIONES = [
  { campo: "practicas", prefijo: "p", titulo: "Prácticas", clase: "" },
  { campo: "explicar", prefijo: "e", titulo: "Explícalo en voz alta o por escrito", clase: "explicar" },
  { campo: "criterios", prefijo: "c", titulo: "Criterios de aprobación", clase: "" },
];