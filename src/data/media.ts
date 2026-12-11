type Interview = {
  program: string;
  outlet: string;
  url: string;
  linkLabel: string;
  startTime?: string;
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
  }
];
