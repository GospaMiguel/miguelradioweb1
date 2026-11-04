// Consejos para principiantes que rotan cada día.
// El índice se calcula con el día del año, así que cada día natural se muestra
// un consejo distinto y todos los visitantes ven el mismo durante esa jornada.

export const consejosDelDia: string[] = [
  "La paciencia es clave en la radioafición. No te desanimes si al principio no consigues contactos. Practica tu técnica, mejora tu antena y verás cómo los resultados llegan.",
  "Mantén un cuaderno de guardia o log digital. Registrar tus contactos te ayudará a mejorar y a solicitar diplomas y certificados.",
  "Experimenta con diferentes tipos de antenas. Una buena antena puede marcar más diferencia que un equipo caro.",
  "Participa en concursos de radioafición. Son una excelente forma de mejorar tus habilidades operativas y conocer nuevos colegas.",
  "Aprende sobre propagación. Entender cómo viajan las ondas de radio te ayudará a elegir las mejores bandas y horarios para comunicarte.",
  "Respeta siempre las normas de operación y la etiqueta en el aire. La cortesía es fundamental en nuestra comunidad.",
  "No tengas miedo de pedir ayuda. La comunidad radioaficionada es muy acogedora con los principiantes.",
  "Empieza por escuchar: pasa una tarde en recepción en los repetidores de Cantabria. Aprenderás los indicativos más activos y cómo se hacen los llamamientos.",
  "Comprueba la ROE de tu antena antes de emitir a plena potencia. Una antena mal ajustada puede dañar el transceptor.",
  "Practica el alfabeto fonético (Alfa, Bravo, Charlie...) hasta que te salga natural. Te salvará cuando la señal sea difícil.",
  "Aprende el código Q: QTH, QRM, QRN, QSL y QRP aparecen en todas las emisiones y acortan las conversaciones.",
  "Cuida la alimentación del equipo. Un conector flojo o un cable demasiado fino provoca caídas de tensión y distorsión en la señal.",
  "Antes de comprar un equipo de segunda mano, revisa recepción, emisión y que la pantalla no tenga píxeles muertos.",
  "Anota o graba tus primeros contactos. Compararlos dentro de unos meses te mostrará tu evolución.",
  "Sube la antena todo lo que puedas y aléjala de obstáculos. Cada metro y cada obstáculo menos se nota en el alcance.",
  "Usa la potencia mínima necesaria para mantener un contacto. Hablar más fuerte no se oye mejor y molesta a los demás.",
  "Transmite siempre con tu propio distintivo de llamada y nunca sin la licencia correspondiente.",
  "Aprende a manejar un medidor de SWR, un coaxial y un dipolo: son las tres herramientas que más vas a tocar en tu estación.",
  "Ordena tu estación: cables separados, buena toma de tierra y un sitio fijo para cada accesorio.",
  "De vez en cuando saca el equipo al campo. Una antena portátil en el monte enseña más sobre propagación que muchas lecturas.",
  "Apúntate a las actividades de la asociación y a los indicativos especiales: son la mejor escuela para perder el miedo al micro.",
];

const diaDelAnio = (fecha: Date): number => {
  const anio = fecha.getFullYear();
  const inicio = Date.UTC(anio, 0, 0);
  const hoy = Date.UTC(anio, fecha.getMonth(), fecha.getDate());
  return Math.floor((hoy - inicio) / 86400000);
};

export const getConsejoDelDia = (fecha: Date = new Date()): string =>
  consejosDelDia[diaDelAnio(fecha) % consejosDelDia.length];

export const getFechaConsejo = (fecha: Date = new Date()): string =>
  fecha.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
