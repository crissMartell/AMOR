// Todos los textos y recuerdos editables viven aquí.
// Para personalizar la página, reemplaza estos valores sin cambiar el HTML.
const anniversaryData = {
  person: "Vania Olvera",
  nicknames: ["Mi princesita", "Mi amorcin", "Mi papita", "El amor de mi vida"],
  startDate: "2026-04-20",

  beginning: {
    dateLabel: "20 de abril de 2026",
    text: "Tal vez no fue el primer día en que cruzaron nuestros caminos, pero sí el día que comenzó la historia que quiero seguir escribiendo contigo.",
    quote: "“Contigo, incluso lo cotidiano encontró un lugar especial.”",
    anecdote: "Aquí puedes guardar ese momento divertido que siempre hace que las dos sonrían."
  },

  // Copia una tarjeta para agregar una fotografía.
  // src: "assets/images/recuerdo-01.jpg"
  // Si el archivo no existe, aparecerá un placeholder elegante.
  photos: [
    {
      src: "assets/images/recuerdo-01.jpg",
      description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-02.jpeg",
     description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-03.jpeg",
     description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-04.jpeg",
     description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-05.jpeg",
      description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-06.jpeg",
      description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-07.jpeg",
      description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-08.jpeg",
      description: "Mi papita y yo"
    },
    {
      src: "assets/images/recuerdo-09.jpeg",
      description: "Mi papita y yo"
    }
  ],

  reasons: [
    { title: "Tu sonrisa", image: "assets/images/tu-sonrisa.jpeg", message: "Tu sonrisa es de mis cosas favoritas en este mundo. Tiene esa magia tan bonita de alegrarme el corazón incluso en mis días más difíciles." },
    { title: "Tu manera de ser", image: "assets/images/tu-manera-de-ser.jpeg", message: "Tu manera de ser es una de las cosas que más me enamoran de ti. Amo cada pequeño detalle que te hace única." },
    { title: "Mis días favoritos", image: "assets/images/mis-dias-favoritos.jpeg", message: "Mis días favoritos no son aquellos en los que todo sale perfecto, sino aquellos en los que puedo compartir un pedacito de mi vida contigo." },
    { title: "Mi persona favorita", image: "assets/images/mi-persona-favorita.jpeg", message: "Eres mi persona favorita, esa con la que podría hablar durante horas y nunca cansarme." },
    { title: "La culpable de mis sonrisas", image: "assets/images/culpable-de-mis-sonrisas.jpg", message: "Eres la culpable de muchísimas de mis sonrisas, incluso de aquellas que aparecen de repente cuando recuerdo algún momento contigo." }
  ],

  letter: `Mi amofcita:

Mi esposita preciosa, mi papita, mi panquesito, mi amofcita, mi rabudita, mi vida entera...

No sabes lo afortunado que me siento de tenerte en mi vida. Una de las cosas que más agradezco es tu compañía, porque desde que llegaste hasta los días más sencillos se volvieron especiales. Tu sonrisa es de mis cosas favoritas en este mundo; tienes esa magia de alegrarme el corazón incluso sin darte cuenta. Muchas de mis sonrisas tienen tu nombre y nacen simplemente de recordarte. nuestras locuras, nuestras aventuras y todo lo que todavía nos falta vivir.

Me enamora tu manera de ser, cada pequeño detalle que te hace única y todo aquello que te convierte en la personita tan maravillosa que eres. Eres mi persona favorita, con quien quiero compartir mis alegrías, mis tristezas y cada instante de mi vida. Desde que estás conmigo, tengo más motivos para esforzarme, crecer y ser un mejor hombre. Quiero darte lo mejor de mí, hacerte sentir amada y demostrarte cada día lo importante que eres para mí.

Mis días favoritos son aquellos en los que estás tú. No necesito grandes momentos ni días perfectos, porque cualquier instante a tu lado se convierte en un recuerdo que quiero guardar para siempre. Quiero seguir creando historias contigo, reírnos, cumplir sueños y superar juntos todo lo que la vida nos presente.

Y si hay algo que deseo con todo mi corazón, es que algún día podamos cumplir todos esos sueños: casarnos, formar nuestro hogar, despertar uno al lado del otro y compartir una vida entera. Quiero seguir eligiéndote incluso cuando los años pasen, cuidarte, apoyarte y enamorarme de ti una y otra vez.

Gracias por tu compañía, por tu sonrisa y por ser tú. No sé qué nos espera en el futuro, pero estoy seguro de que quiero absolutamente todo contigo.

Te amo muchisimo, Vania.`,

  finalQuestion: "Mi princesita, si pudiéramos volver al principio y vivir todo otra vez, ¿me volverías a elegir?",
  finalYes: "",
  finalReplyLabel: "Quiero decirte algo...",
  finalPromise: "",
  finalClosing: "Mi amor. Te volvería a elegir una y mil veces.❤️"
};

window.anniversaryData = anniversaryData;
