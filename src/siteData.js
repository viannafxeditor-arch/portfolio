export const homeProject = {
  id: "home-mugm-simplified",
  videoSrc: "/media/backgrounds/mugm-home-simplified-v1.mp4",
  poster: "/media/mugm-home-simplified-poster.jpg",
  sourceFilename: "YT VIDEO - Simplified.mp4",
};

const featuredYouTubeProject = {
  id: "youtube-mugm-assassin",
  creator: "Mugm", creatorHandle: "MugmV2", youtubeVerified: true, ytJobsStatus: "verified",
  youtubeId: "rH3nU3F1oF8",
  backgroundSrc: homeProject.videoSrc,
  backgroundPoster: homeProject.poster,
  startSeconds: 0,
  title: "I Became An Invisible Assassin",
  thumb: "https://i.ytimg.com/vi/rH3nU3F1oF8/maxresdefault.jpg",
  poster: "https://i.ytimg.com/vi/rH3nU3F1oF8/maxresdefault.jpg",
  format: "long-form",
};

export function projectDisplayTitle(project, fallback) {
  return project.displayTitle || (project.sourceFilename ? project.sourceFilename.replace(/\.[^.]+$/, "") : fallback);
}

export const workSections = [
  {
    id: "youtube",
    format: "long-form",
    subtitle: "LONG-FORM",
    projects: [
      featuredYouTubeProject,
      {
        id: "youtube-tae-secret-base", youtubeId: "GpLefsKpu-g", startSeconds: 0,
        backgroundSrc: "/portfolio-media/tae-intro-v1.mp4",
        backgroundPoster: "/portfolio-media/tae-intro-v1.jpg",
        title: "My Team Can Find ANY Secret Base...", creator: "Tae", creatorHandle: "Taejon", youtubeVerified: true,
        ytJobsStatus: "verified",
        thumb: "https://i.ytimg.com/vi/GpLefsKpu-g/maxresdefault.jpg",
        poster: "https://i.ytimg.com/vi/GpLefsKpu-g/maxresdefault.jpg",
        format: "long-form",
      },
      {
        id: "youtube-mino-orbital-railgun",
        youtubeId: "Uo6FAdHtab4",
        startSeconds: 23,
        backgroundSrc: "/portfolio-media/mino-intro-v1.mp4",
        backgroundPoster: "/portfolio-media/mino-intro-v1.jpg",
        title: "I Created the Orbital Railgun",
        creator: "Mino",
        creatorHandle: "Minotaurmc",
        ytJobsStatus: "verified",
        thumb: "https://i.ytimg.com/vi/Uo6FAdHtab4/maxresdefault.jpg",
        poster: "https://i.ytimg.com/vi/Uo6FAdHtab4/maxresdefault.jpg",
        format: "long-form",
      },
      {
        id: "youtube-lomedyside-minecraft-ripoff",
        youtubeId: "3BjPUsefQrU",
        startSeconds: 3,
        backgroundSrc: "/portfolio-media/lomedyside-intro-v1.mp4",
        backgroundPoster: "/portfolio-media/lomedyside-intro-v1.jpg",
        title: "The Minecraft Ripoff with a Dark Secret...",
        creator: "LomedySide",
        creatorHandle: "LomedySide",
        ytJobsStatus: "verified",
        thumb: "https://i.ytimg.com/vi/3BjPUsefQrU/maxresdefault.jpg",
        poster: "https://i.ytimg.com/vi/3BjPUsefQrU/maxresdefault.jpg",
        format: "long-form",
      },
    ].map(project => ({ ...project, format: "long-form" })),
  },
 ].map(section => {
  const counts = {};
  return { ...section, projects: section.projects.map(project => {
    const group = project.format || section.id;
    const sequence = counts[group] = (counts[group] || 0) + 1;
    const label = group === "shorts" ? "Short" : "Long-Form";
    return { ...project, sequence, displayTitle: `${label} · ${String(sequence).padStart(2, "0")}` };
  }) };
});

export const siteCopy = {
  ENG: {
    lang: "en",
    nav: { work: "Work", about: "About", contact: "Contact" },
    accessibility: {
      home: "Vianna home",
      openNavigation: "Open navigation",
      closeNavigation: "Close navigation",
      primaryNavigation: "Primary navigation",
      language: "Language",
      introduction: "Introduction",
      scrollToWork: "Explore videos",
      soundOn: "Turn sound on",
      soundOff: "Mute sound",
      play: "Play",
      projects: "projects",
      showMore: "Show more",
      returnFirst: "Return to the first",
      aboutContact: "About and contact",
      portraitAlt: "Portrait of Vianna",
    },
    hero: { title: "Portfolio", scroll: "Scroll to explore" },
    player: { close: "Close player", play: "Play", pause: "Pause", back: "Back 5 seconds", forward: "Forward 5 seconds", mute: "Mute", unmute: "Unmute", volume: "Volume", seek: "Playback position", quality: "Quality", original: "Original", fullscreen: "Full screen", exitFullscreen: "Exit full screen", unavailable: "This video is not available yet.", error: "Unable to load this video.", embedUnavailable: "YouTube does not allow this video to play on this website.", retry: "Try again", loading: "Loading video…" },
    library: { empty: "Videos coming soon", format: "Video format" },
    work: {
      youtube: {
        title: "YouTube",
        tagline: "Storytelling engineered for attention.",
      },
    },
    about: {
      eyebrow: "About me",
      title: "Stories shape how we see.",
      paragraphs: [
        "I’m a video editor focused on storytelling, rhythm, and audience connection.",
        "My approach combines creative editing with principles from Media Psychology, including attention, perception, emotion, pacing, narrative structure, and retention.",
        "Every cut has a purpose: to build tension, create impact, give a moment space, or guide attention. I edit to make stories felt, understood, and remembered.",
      ],
    },
    contact: {
      eyebrow: "Let’s work together",
      title: "Have a project in mind?",
      cta: "Get in touch",
      email: "hello@viannavisuals.com",
      instagram: "@viannavisuals",
      location: "São Paulo, Brazil",
    },
    footer: { copyright: "Vianna Visuals", rights: "All rights reserved" },
  },
  PTBR: {
    lang: "pt-BR",
    nav: { work: "Trabalhos", about: "Sobre", contact: "Contato" },
    accessibility: {
      home: "Início Vianna",
      openNavigation: "Abrir navegação",
      closeNavigation: "Fechar navegação",
      primaryNavigation: "Navegação principal",
      language: "Idioma",
      introduction: "Introdução",
      scrollToWork: "Explorar vídeos",
      soundOn: "Ativar som",
      soundOff: "Silenciar",
      play: "Reproduzir",
      projects: "projetos",
      showMore: "Mostrar mais",
      returnFirst: "Voltar aos primeiros",
      aboutContact: "Sobre e contato",
      portraitAlt: "Retrato de Vianna",
    },
    hero: { title: "Portfólio", scroll: "Role para explorar" },
    player: { close: "Fechar player", play: "Reproduzir", pause: "Pausar", back: "Voltar 5 segundos", forward: "Avançar 5 segundos", mute: "Silenciar", unmute: "Ativar som", volume: "Volume", seek: "Posição da reprodução", quality: "Qualidade", original: "Original", fullscreen: "Tela cheia", exitFullscreen: "Sair da tela cheia", unavailable: "Este vídeo ainda não está disponível.", error: "Não foi possível carregar este vídeo.", embedUnavailable: "O YouTube não permite reproduzir este vídeo neste site.", retry: "Tentar novamente", loading: "Carregando vídeo…" },
    library: { empty: "Vídeos em breve", format: "Formato de vídeo" },
    work: {
      youtube: {
        title: "YouTube",
        tagline: "Narrativas pensadas para prender a atenção.",
      },
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Histórias moldam a forma como vemos.",
      paragraphs: [
        "Sou editor de vídeo focado em narrativa, ritmo e conexão com o público.",
        "Minha abordagem combina edição criativa com princípios da Psicologia da Mídia, como atenção, percepção, emoção, ritmo, estrutura narrativa e retenção.",
        "Cada corte tem um propósito: criar tensão, gerar impacto, dar espaço a um momento ou guiar a atenção. Edito para que histórias sejam sentidas, compreendidas e lembradas.",
      ],
    },
    contact: {
      eyebrow: "Vamos trabalhar juntos",
      title: "Tem um projeto em mente?",
      cta: "Entrar em contato",
      email: "hello@viannavisuals.com",
      instagram: "@viannavisuals",
      location: "São Paulo, Brasil",
    },
    footer: { copyright: "Vianna Visuals", rights: "Todos os direitos reservados" },
  },
  ES: {
    lang: "es",
    nav: { work: "Proyectos", about: "Sobre mí", contact: "Contacto" },
    accessibility: {
      home: "Inicio de Vianna",
      openNavigation: "Abrir navegación",
      closeNavigation: "Cerrar navegación",
      primaryNavigation: "Navegación principal",
      language: "Idioma",
      introduction: "Introducción",
      scrollToWork: "Explorar videos",
      soundOn: "Activar sonido",
      soundOff: "Silenciar",
      play: "Reproducir",
      projects: "proyectos",
      showMore: "Mostrar más",
      returnFirst: "Volver a los primeros",
      aboutContact: "Sobre mí y contacto",
      portraitAlt: "Retrato de Vianna",
    },
    hero: { title: "Portafolio", scroll: "Desplázate para explorar" },
    player: { close: "Cerrar reproductor", play: "Reproducir", pause: "Pausar", back: "Retroceder 5 segundos", forward: "Avanzar 5 segundos", mute: "Silenciar", unmute: "Activar sonido", volume: "Volumen", seek: "Posición de reproducción", quality: "Calidad", original: "Original", fullscreen: "Pantalla completa", exitFullscreen: "Salir de pantalla completa", unavailable: "Este video aún no está disponible.", error: "No se pudo cargar este video.", embedUnavailable: "YouTube no permite reproducir este video en este sitio.", retry: "Intentar de nuevo", loading: "Cargando video…" },
    library: { empty: "Videos próximamente", format: "Formato de video" },
    work: {
      youtube: {
        title: "YouTube",
        tagline: "Narrativas diseñadas para captar la atención.",
      },
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Las historias moldean nuestra mirada.",
      paragraphs: [
        "Soy editor de video especializado en narrativa, ritmo y conexión con la audiencia.",
        "Mi enfoque combina la edición creativa con principios de Psicología de los Medios, como atención, percepción, emoción, ritmo, estructura narrativa y retención.",
        "Cada corte tiene un propósito: crear tensión, generar impacto, dar espacio a un momento o guiar la atención. Edito para que las historias se sientan, se comprendan y se recuerden.",
      ],
    },
    contact: {
      eyebrow: "Trabajemos juntos",
      title: "¿Tienes un proyecto en mente?",
      cta: "Hablemos",
      email: "hello@viannavisuals.com",
      instagram: "@viannavisuals",
      location: "São Paulo, Brasil",
    },
    footer: { copyright: "Vianna Visuals", rights: "Todos los derechos reservados" },
  },
};




