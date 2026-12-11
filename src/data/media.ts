type Interview = {
  program: string;
  outlet: string;
  url: string;
  linkLabel: string;
  startTime?: string;
  programDate?: string;
};

export const interviews: Interview[] = [
  {
    program: "Pulso Financiero",
    outlet: "El Cronista",
    url: "https://www.youtube.com/watch?v=TUIt2sk6SOU&t=530s",
    linkLabel: "Watch interview",
    startTime: "8:50"
  },
  {
    program: "Ramos Generales",
    outlet: "Radio Nacional",
    url: "https://www.radionacional.com.ar/estafas-piramidales-como-prevenirlas-y-evitar-caer-en-la-trampa/",
    linkLabel: "Listen to interview"
  },
  {
    program: "Espejo Público",
    outlet: "Antena 3",
    url: "https://www.atresplayer.com/antena3/programas/espejo-publico/noviembre-2023/?utm_source=chatgpt.com",
    linkLabel: "Watch interview",
    programDate: "21 November 2023"
  }
];
