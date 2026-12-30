/* =========================================================
   LAS 30 PREGUNTAS — Economía General, examen final
   Formato: { m: número en su serie, q: pregunta, o: opciones, c: índice de la correcta,
              e: explicación, x: true si parte del texto salía cortado y se completó }
   ========================================================= */
const SECCIONES = ["Conceptos", "Verdadero o falso", "Selección múltiple"];
const S1 = [
  { q: "¿Qué rama de la economía estudia el comportamiento de agentes individuales, como hogares, empresas y mercados específicos?", o: ["Macroeconomía", "Microeconomía", "Econometría", "Economía internacional"], c: 1, x: 1, e: "Micro es lo individual: hogares, empresas y mercados. La macroeconomía estudia la economía en su conjunto." },
  { q: "Es la ley económica que establece que, manteniendo todo lo demás constante, la cantidad ofrecida de un bien aumenta a medida que sube su precio.", o: ["Ley de la demanda", "Ley de la utilidad marginal decreciente", "Equilibrio de mercado", "Ley de la oferta"], c: 3, x: 1, e: "La pista es «cantidad ofrecida»: el precio y la cantidad se mueven en la misma dirección." },
  { q: "Es la situación de mercado donde la cantidad que los compradores quieren comprar es exactamente igual a la cantidad que los vendedores quieren vender.", o: ["Equilibrio de mercado", "Excedente", "Escasez", "Competencia perfecta"], c: 0, x: 1, e: "La cantidad demandada es igual a la ofrecida: no sobra ni falta producto." },
  { q: "¿Cómo se denomina a la situación de mercado en la que hay un solo comprador y muchos vendedores?", o: ["Monopolio", "Oligopolio", "Monopsonio", "Competencia monopolística"], c: 2, x: 1, e: "Un solo comprador es monopsonio. Un solo vendedor es monopolio." },
  { q: "¿Cómo se le llama al rendimiento que dejas de ganar en el banco por invertir tu dinero en tu propio negocio?", o: ["Costo fijo", "Costo de oportunidad", "Costo variable", "Costo contable"], c: 1, x: 1, e: "Es el valor de la mejor alternativa a la que renuncias. También se le llama costo implícito, porque no sale dinero de la caja." }
];
/* [enunciado, verdadero, explicación, completado] */
const S2 = [
  ["En el equilibrio de mercado, la cantidad demandada siempre supera a la cantidad ofrecida.", 0, "En equilibrio, las dos cantidades son iguales.", 1],
  ["Si el precio de mercado se fija por encima del precio de equilibrio, se genera escasez de productos.", 0, "Se genera un excedente: se ofrece más de lo que se demanda. La escasez aparece con un precio por debajo del equilibrio."],
  ["Un bien inferior es aquel cuya demanda aumenta cuando el ingreso del consumidor disminuye.", 1, "Su demanda se mueve en sentido contrario al ingreso.", 1],
  ["Una mejora tecnológica desplaza la curva de oferta del mercado hacia la izquierda.", 0, "La desplaza hacia la derecha, porque producir cuesta menos y se ofrece más."],
  ["Si la elasticidad precio de la demanda es menor a 1 (en valor absoluto), se dice que la demanda es inelástica.", 1, "La cantidad demandada varía en menor proporción que el precio.", 1],
  ["El monopsonio es una estructura de mercado caracterizada por la existencia de un solo vendedor y muchos compradores.", 0, "Eso es un monopolio. El monopsonio tiene un solo comprador."],
  ["El PIB real se calcula utilizando los precios corrientes del año en curso, sin ajustar por inflación.", 0, "Ese es el PIB nominal. El PIB real usa precios constantes de un año base.", 1],
  ["El pago de pensiones de jubilación por parte del gobierno se contabiliza directamente en el PIB por el método del gasto.", 0, "Es una transferencia: el gobierno no recibe a cambio un bien o servicio, así que no entra en el PIB.", 1],
  ["Una política monetaria expansiva por parte del Banco Central busca reducir las tasas de interés para estimular el consumo.", 1, "Con tasas más bajas el crédito es más barato, y eso estimula el consumo y la inversión.", 1],
  ["La tasa de desempleo mide el porcentaje de la población total de un país que no tiene un trabajo formal.", 0, "Se calcula sobre la población económicamente activa y cuenta a quienes buscan empleo y no lo tienen.", 1],
  ["La Curva de Phillips tradicional a corto plazo postula una relación inversa entre la inflación y el desempleo.", 1, "A corto plazo, cuando una baja, el otro tiende a subir.", 1],
  ["Un déficit en la balanza comercial significa que el valor de las exportaciones de un país es mayor que sus importaciones.", 0, "Eso es un superávit. Hay déficit cuando las importaciones superan a las exportaciones.", 1],
  ["En el modelo de Solow, la economía alcanza el Estado Estacionario cuando la inversión efectiva iguala a la inversión de mantenimiento.", 1, "En ese punto, el capital por trabajador efectivo deja de cambiar.", 1],
  ["Según el modelo de Solow, un aumento permanente en la tasa de ahorro genera un crecimiento económico infinito per cápita.", 0, "Eleva el nivel de ingreso, pero el crecimiento adicional es temporal. A largo plazo depende del progreso tecnológico.", 1],
  ["El concepto de \"ventaja comparativa\" demuestra que un país debe especializarse en donde su costo de oportunidad sea menor.", 1, "Es la idea de David Ricardo: así todos los países pueden ganar con el comercio.", 1],
  ["Una externalidad negativa ocurre cuando las acciones de una empresa benefician a la sociedad sin que esta pague por ello.", 0, "Eso es una externalidad positiva. La negativa impone un costo a terceros, como la contaminación.", 1],
  ["Los bienes públicos puros se caracterizan por ser no rivales en el consumo y no excluyentes.", 1, "El uso de una persona no reduce el de otra, y no se puede impedir el acceso. Ejemplo: el alumbrado público.", 1],
  ["La estanflación describe un escenario económico donde hay alta inflación junto con estancamiento económico y desempleo.", 1, "La palabra une estancamiento e inflación.", 1],
  ["El efecto \"Crowding-Out\" ocurre cuando el gasto público desplaza o reduce la inversión del sector privado.", 1, "La deuda del gobierno eleva las tasas de interés y eso frena la inversión privada.", 1],
  ["Una depreciación de la moneda nacional tiende a encarecer las exportaciones para los compradores extranjeros.", 0, "Las abarata para los compradores extranjeros. Lo que se encarece son las importaciones.", 1]
].map(([q, v, e, x]) => ({ q, o: ["Verdadero", "Falso"], c: v ? 0 : 1, e, x, vf: 1 }));
const S3 = [
  { m: 6, q: "La Curva de Phillips tradicional a corto plazo ilustra una relación empírica e inversa entre dos variables macroeconómicas:", o: ["El crecimiento del PIB real y la tasa de interés nominal.", "El déficit fiscal y el déficit de la balanza comercial.", "La tasa de inflación y la tasa de desempleo.", "La oferta monetaria y el tipo de cambio real."], c: 2, x: 1, e: "Menos desempleo suele venir con más inflación, y al revés." },
  { m: 7, q: "Cuando un país registra un saldo negativo persistente en su Balanza Comercial, significa matemáticamente que:", o: ["Sus exportaciones de bienes y servicios son mayores que sus importaciones.", "El gobierno está gastando más dinero del que recauda a través de impuestos.", "El valor de sus importaciones de bienes y servicios supera al valor de sus exportaciones.", "La inversión privada extranjera ha abandonado por completo el territorio nacional."], c: 2, x: 1, e: "Balanza comercial = exportaciones − importaciones. Es negativa cuando se importa más de lo que se exporta. Gastar más de lo recaudado es déficit fiscal." },
  { m: 8, q: "De acuerdo con el Modelo de Crecimiento de Solow, a largo plazo, el crecimiento sostenido del PIB per cápita de una economía depende exclusivamente de:", o: ["La tasa de acumulación de capital físico (maquinaria e infraestructura).", "El aumento continuo de la tasa de ahorro de las familias.", "El progreso tecnológico (productividad total de los factores).", "El crecimiento demográfico de la fuerza laboral."], c: 2, x: 1, e: "El capital tiene rendimientos decrecientes, por eso el ahorro solo sube el nivel de ingreso. El crecimiento sostenido viene de la tecnología." },
  { m: 9, q: "¿Qué se entiende en macroeconomía por el efecto \"Crowding-Out\" (o efecto desplazamiento)?", o: ["Cuando el aumento del gasto público financiado con deuda eleva las tasas de interés y desplaza o reduce la inversión privada.", "Cuando las empresas extranjeras quiebran a los productores locales debido a la competencia.", "El fenómeno en el cual la inflación excesiva expulsa la moneda local y se usan monedas extranjeras.", "La salida masiva de capitales financieros de un país debido a la inestabilidad."], c: 0, x: 1, e: "El gobierno pide prestado, suben las tasas de interés y las empresas invierten menos." },
  { m: 10, q: "Si el tipo de cambio nominal de la moneda de un país sufre una depreciación (en flotación libre), ¿cuál suele ser el efecto esperado a corto plazo en su sector externo?", o: ["Las exportaciones se encarecen y las importaciones se abaratan.", "Las exportaciones se abaratan para el extranjero y las importaciones se encarecen.", "Las exportaciones y las importaciones se abaratan por igual.", "No hay ningún efecto sobre el comercio exterior."], c: 1, x: 2, e: "Con una moneda más barata, los productos del país son más competitivos afuera y lo importado cuesta más. Eso tiende a mejorar la balanza comercial." }
];
const DOC = [S1, S2, S3].flatMap((S, i) => S.map((d, j) => ({ ...d, s: i + 1, m: d.m || j + 1 }))).map((d, i) => ({ ...d, n: i + 1 }));

const TEMAS = {
  s1: { nombre: "Conceptos", color: "#1976d2" },
  s2: { nombre: "Verdadero o falso", color: "#0d9488" },
  s3: { nombre: "Selección múltiple", color: "#db2777" }
};
const NOTA_X = ["", " · texto cortado, completado", " · las opciones no se veían y se redactaron para practicar"];
const BANCO = DOC.map(d => ({ id: d.n, n: d.n, tema: "s" + d.s, tipo: d.vf ? "vf" : "mc", pregunta: d.q, opciones: d.o, correcta: d.c, explicacion: d.e, fuente: `${SECCIONES[d.s - 1]}, pregunta ${d.m}${NOTA_X[d.x || 0]}` }));
