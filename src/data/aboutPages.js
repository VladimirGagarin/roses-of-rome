import { TheSonnet, TheVision, OurMotive, ThePrayer } from "./studio.js";

export const SITE_URL = "https://vladimirgagarin.github.io/roses-of-rome";

const ORG = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Roses Of Rome Pictures",
  alternateName: ["RORP", "Roses of Rome"],
  description:
    "Independent creative studio and publishing identity associated with film, music, animation, and visual storytelling. Founded 31 July 2025 in Kenya. Motto: Aeternum Floreamus.",
  foundingDate: "2025-07-31",
  slogan: "Connoisseurs of Film, Music & Animation",
  motto: "AETERNUM FLOREAMUS — Let us bloom forever.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/rorps.png`,
  image: `${SITE_URL}/rorps.png`,
  email: "rosesofromepictures@gmail.com",
  location: {
    "@type": "Place",
    address: { "@type": "PostalAddress", addressCountry: "KE" },
  },
  sameAs: ["https://youtube.com/@rosesofrome", "https://tiktok.com/@roses_of_rome"],
};

function breadcrumbList(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function webPageLd({ path, title, description, crumbs, mainEntity }) {
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${path}#webpage`,
      url: `${SITE_URL}/${path}`,
      name: title,
      description,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Roses Of Rome Pictures",
        url: `${SITE_URL}/`,
      },
      about: ORG,
    },
    breadcrumbList(crumbs),
  ];

  if (Array.isArray(mainEntity)) {
    graph.push(...mainEntity);
  } else if (mainEntity) {
    graph.push(mainEntity);
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const lyricsOf = (poem) =>
  poem.verses.flatMap((block) => block.verse.map((line) => line.en)).join("\n");

const anthem = TheSonnet();
const motive = OurMotive();
const vision = TheVision();
const prayer = ThePrayer();

export const ABOUT_POEMS = {
  "our-anthem": {
    data: anthem,
    video: {
      url: "https://www.youtube.com/embed/7_Vfg95Ejpk?list=PLqHrzzLZzTgvh-UetjP_26ekPVhgXOnzH",
      ytTitle: "Roses Of Rome Pictures Anthem | The Blooming Sonnet | With Official Flag",
    },
    intro: {
      en: "The official anthem of Roses Of Rome Pictures — the RORP anthem — is “The Blooming Sonnet,” a song of beauty, memory, and the eternal bloom of the studio. Its chorus carries the studio's promise: “Roses of Rome, let us bloom forever.”",
      it: "L'inno ufficiale delle Rose di Roma — l'inno RORP — è “Il Sonetto in Fiore,” un canto di bellezza, memoria e fioritura eterna dello studio. Il suo ritornello porta la promessa dello studio: “Rose di Roma, fioriamo per sempre.”",
    },
  },
  "our-motive": {
    data: motive,
    intro: {
      en: "“Our Motive” is the poetic statement of purpose of Roses Of Rome Pictures — blooming in film, in music, and in song while carrying beauty forward through every frame and every tone.",
      it: "“Il nostro motivo” è la dichiarazione poetica di intenti delle Rose di Roma — fiorire nel cinema, nella musica e nel canto, portando la bellezza avanti attraverso ogni immagine e ogni suono.",
    },
  },
  "our-vision": {
    data: vision,
    video: {
      url: "https://www.youtube.com/embed/mm_YE8V6HZM?list=PLqHrzzLZzTgvh-UetjP_26ekPVhgXOnzH",
      ytTitle: "Roses of Rome Vision | Rosa Di Roma Visione",
    },
    intro: {
      en: "“Our Vision” sets out the studio's creed: beauty is heirloom and fire, love conquers all, and kindness crowns us all. It is a vision of art that outlives the moment in which it is created.",
      it: "“La Nostra Visione” espone il credo dello studio: la bellezza è eredità e fiamma, l'amore vince su tutto e la gentilezza incorona tutti. È una visione dell'arte che sopravvive al momento in cui viene creata.",
    },
  },
  "our-prayer": {
    data: prayer,
    intro: {
      en: "“Our Prayer” is the Roses Of Rome Pictures poem of hope, love, kindness, and beauty — a prayer that what is beautiful inside us will never die, and that we will still remain the Roses of Rome.",
      it: "“La Nostra Preghiera” è la poesia delle Rose di Roma dedicata alla speranza, all'amore, alla gentilezza e alla bellezza — una preghiera che ciò che è bello dentro di noi non muoia mai e che resteremo sempre le Rose di Roma.",
    },
  },
};

export const ABOUT_SYMBOLS = {
  "our-flag": {
    heading: {
      en: "Roses Of Rome Pictures Flag",
      it: "La Bandiera di Roses Of Rome Pictures",
    },
    intro: {
      en: "The Roses Of Rome Pictures flag is the studio's official flag: a golden rose, a laurel wreath, and the words AETERNUM FLOREAMUS joined into one emblem of beauty, kindness, and lasting creativity.",
      it: "La bandiera di Roses Of Rome Pictures è la bandiera ufficiale dello studio: una rosa d'oro, una corona d'alloro e le parole AETERNUM FLOREAMUS riunite in un unico emblema di bellezza, gentilezza e creatività duratura.",
    },
    paragraphs: {
      en: [
        "The official flag is used across Roses Of Rome Pictures films, music videos, animation, and digital publications. It represents the studio's creative home and its motto, AETERNUM FLOREAMUS — “Let us bloom forever.”",
        "Its imagery draws on Roman and classical symbolism: the rose for beauty, the laurel for love and kindness, and gold for enduring value and aspiration. The flag is designed to remain recognisable in cinematic, print, and small-screen formats.",
        "The flag is part of the same visual system as the official logo and official motto, forming a consistent identity for Roses Of Rome Pictures and Aeternum Floreamus Production.",
      ],
      it: [
        "La bandiera ufficiale accompagna film, video musicali, animazioni e pubblicazioni digitali delle Rose di Roma. Rappresenta la casa creativa dello studio e il suo motto, AETERNUM FLOREAMUS — “Fioriamo per sempre.”",
        "La sua immagine attinge al simbolismo romano e classico: la rosa per la bellezza, l'alloro per l'amore e la gentilezza, l'oro per il valore duraturo e l'aspirazione. La bandiera è pensata per restare riconoscibile nel cinema, nella stampa e sugli schermi piccoli.",
        "La bandiera fa parte dello stesso sistema visivo del logo ufficiale e del motto ufficiale, formando un'identità coerente per Roses Of Rome Pictures e Aeternum Floreamus Production.",
      ],
    },
    imageKey: "flag",
    imageAlt: {
      en: "Roses Of Rome Pictures flag — official golden rose and laurel wreath flag",
      it: "Bandiera di Roses Of Rome Pictures — bandiera ufficiale con rosa d'oro e corona d'alloro",
    },
  },
  "our-logo": {
    heading: {
      en: "Roses Of Rome Pictures Logo",
      it: "Il Logo di Roses Of Rome Pictures",
    },
    intro: {
      en: "The Roses Of Rome Pictures logo is the official emblem of the studio: a golden rose enclosed within a laurel wreath. This mark identifies Roses Of Rome Pictures across film, music, animation, and publishing.",
      it: "Il logo di Roses Of Rome Pictures è l'emblema ufficiale dello studio: una rosa d'oro racchiusa in una corona d'alloro. Questo segno identifica Roses Of Rome Pictures nel cinema, nella musica, nell'animazione e nell'editoria.",
    },
    paragraphs: {
      en: [
        "The logo's symbolism is deliberate. The rose represents beauty; the laurel represents love and kindness; gold represents enduring value and aspiration. Together they express the studio's central idea of Aeternum Floreamus — “Let us bloom forever.”",
        "The Roses Of Rome Pictures logo is used on official materials, title cards, publications, and studio communications. It is designed to work alongside the official flag and the official motto as part of one coherent visual language.",
        "Roses Of Rome Pictures frequently pairs the emblem with Roman and classical imagery, including laurel, roses, architectural motifs, and cinematic environments.",
      ],
      it: [
        "Il simbolismo del logo è preciso. La rosa rappresenta la bellezza; l'alloro rappresenta l'amore e la gentilezza; l'oro rappresenta il valore duraturo e l'aspirazione. Insieme esprimono l'idea centrale dello studio: Aeternum Floreamus — “Fioriamo per sempre.”",
        "Il logo di Roses Of Rome Pictures è usato su materiali ufficiali, titoli, pubblicazioni e comunicazioni dello studio. È pensato per convivere con la bandiera ufficiale e il motto ufficiale come parte di un unico linguaggio visivo coerente.",
        "Le Rose di Roma accompagnano spesso l'emblema con immagini romane e classiche, tra cui alloro, rose, motivi architettonici e ambienti cinematografici.",
      ],
    },
    imageKey: "logo",
    imageAlt: {
      en: "Roses Of Rome Pictures logo — official golden rose and laurel wreath emblem",
      it: "Logo di Roses Of Rome Pictures — emblema ufficiale con rosa d'oro e corona d'alloro",
    },
  },
  "our-motto": {
    heading: {
      en: "Roses Of Rome Pictures Motto — AETERNUM FLOREAMUS",
      it: "Il Motto di Roses Of Rome Pictures — AETERNUM FLOREAMUS",
    },
    intro: {
      en: "The Roses Of Rome Pictures motto is AETERNUM FLOREAMUS, Latin for “Let us bloom forever.” It is the heart of the studio's identity and the idea that connects its films, music, animation, poetry, and publishing.",
      it: "Il motto di Roses Of Rome Pictures è AETERNUM FLOREAMUS, latino per “Fioriamo per sempre.” È il cuore dell'identità dello studio e l'idea che unisce i suoi film, la sua musica, l'animazione, la poesia e l'editoria.",
    },
    paragraphs: {
      en: [
        "Aeternum Floreamus is more than a slogan. It describes the studio's belief that beauty, art, kindness, creativity, and human expression should continue to flourish beyond the moment in which they are created.",
        "The motto appears on the official logo, the official flag, and the studio's creative works. Its associated expression, “May You Bloom Forever,” is also part of the Roses Of Rome creative language.",
        "The concept of blooming recurs as a metaphor for creativity, human potential, beauty, kindness, artistic development, and the continuation of ideas through time.",
      ],
      it: [
        "Aeternum Floreamus è più di uno slogan. Descrive la convinzione dello studio che bellezza, arte, gentilezza, creatività ed espressione umana debbano continuare a fiorire oltre il momento in cui vengono create.",
        "Il motto appare sul logo ufficiale, sulla bandiera ufficiale e nelle opere creative dello studio. L'espressione associata, “Che tu possa fiorire per sempre,” fa parte del linguaggio creativo delle Rose di Roma.",
        "Il concetto di fioritura ricorre come metafora della creatività, del potenziale umano, della bellezza, della gentilezza, dello sviluppo artistico e della continuità delle idee nel tempo.",
      ],
    },
    imageKey: "motto",
    imageAlt: {
      en: "Official motto of Roses Of Rome Pictures — Aeternum Floreamus",
      it: "Motto ufficiale delle Rose di Roma — Aeternum Floreamus",
    },
  },
};

const CRUMBS = {
  home: { name: "Home", path: "/" },
  about: { name: "About", path: "/about/" },
};

function section({
  slug,
  label,
  summary,
  kind,
  heading,
  title,
  description,
  keywords,
  mainEntity,
}) {
  const path = `about/${slug}/`;
  return {
    slug,
    path,
    kind,
    label,
    summary,
    heading,
    title,
    description,
    keywords,
    jsonLd: webPageLd({
      path,
      title,
      description,
      crumbs: [
        CRUMBS.home,
        CRUMBS.about,
        { name: label.en, path: `/${path}` },
      ],
      mainEntity,
    }),
  };
}

const poemWork = (slug, name, description, poem, isAnthem = false) => {
  const lyrics = lyricsOf(poem);
  const common = {
    "@type": isAnthem ? "MusicComposition" : "CreativeWork",
    "@id": `${SITE_URL}/about/${slug}/#work`,
    name,
    description,
    url: `${SITE_URL}/about/${slug}/`,
    inLanguage: ["en", "it"],
    creator: ORG,
    publisher: ORG,
  };

  if (isAnthem) {
    return {
      ...common,
      alternateName: [
        "RORP Anthem",
        "Our Anthem",
        "Blooming Sonnet",
        "The Blooming Sonnet",
        "Roses Of Rome Pictures Anthem",
        "Roses of Rome anthem",
      ],
      genre: "Anthem",
      lyrics: {
        "@type": "CreativeWork",
        text: lyrics,
        inLanguage: ["en", "it"],
      },
    };
  }

  return {
    ...common,
    genre: "Poetry",
    text: lyrics,
  };
};

const symbolWork = (slug, name, description) => {
  const imageBySlug = {
    "our-logo": `${SITE_URL}/about-assets/transparent_logo.png`,
    "our-flag": `${SITE_URL}/about-assets/official_flag.png`,
    "our-motto": `${SITE_URL}/about-assets/official_motto.png`,
  };
  const alternateBySlug = {
    "our-logo": ["Roses Of Rome Pictures logo", "Roses of Rome logo", "RORP logo"],
    "our-flag": ["Roses Of Rome Pictures flag", "Roses of Rome flag", "RORP flag"],
    "our-motto": ["Roses Of Rome Pictures motto", "RORP motto", "Aeternum Floreamus"],
  };
  const image = imageBySlug[slug] || `${SITE_URL}/rorps.png`;
  const alternateName = alternateBySlug[slug];

  if (slug === "our-logo") {
    return {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/about/${slug}/#logo`,
      name,
      alternateName,
      description,
      contentUrl: image,
      url: `${SITE_URL}/about/${slug}/`,
      representativeOfPage: true,
      caption: "Official logo of Roses Of Rome Pictures — golden rose and laurel wreath",
      creator: ORG,
      inLanguage: ["en", "it"],
    };
  }

  return {
    "@type": "VisualArtwork",
    "@id": `${SITE_URL}/about/${slug}/#artwork`,
    name,
    alternateName,
    description,
    url: `${SITE_URL}/about/${slug}/`,
    image,
    artform: "Emblem",
    caption: `${name} — official emblem of Roses Of Rome Pictures`,
    creator: ORG,
    inLanguage: ["en", "it"],
  };
};

const WHO_TITLE = "Roses Of Rome Pictures (RORP) — Who We Are | About Roses of Rome";
const WHO_DESCRIPTION =
  "Roses Of Rome Pictures (RORP), also called Roses of Rome, is an independent Kenyan creative studio and publishing identity founded on 31 July 2025. Learn who we are, our history, motto Aeternum Floreamus, film, music, animation and visual identity.";
const WHO_KEYWORDS =
  "Roses Of Rome Pictures, Roses of Rome Pictures, Roses of Rome, RORP, who are Roses Of Rome Pictures, what is RORP, Roses Of Rome Pictures history, Roses of Rome creative studio, Aeternum Floreamus, Kenyan creative studio, RORP film music animation";

const WHO_FAQ_LD = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/about/who-we-are/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Roses Of Rome Pictures?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Roses Of Rome Pictures (RORP), also known as Roses of Rome, is an independent Kenyan creative studio and publishing identity founded on 31 July 2025. It produces film, original music, animation, visual storytelling, poetry and publishing.",
      },
    },
    {
      "@type": "Question",
      name: "What does RORP stand for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RORP stands for Roses Of Rome Pictures.",
      },
    },
    {
      "@type": "Question",
      name: "When was Roses Of Rome Pictures founded?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Roses Of Rome Pictures was founded on 31 July 2025 and is based in Kenya.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Roses Of Rome Pictures motto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The motto of Roses Of Rome Pictures is AETERNUM FLOREAMUS, Latin for \"Let us bloom forever.\"",
      },
    },
  ],
};

export const ABOUT_HUB = {
  slug: "about",
  path: "about/",
  title: "About Roses Of Rome Pictures | RORP — Anthem, Flag, Logo, Motto & Vision",
  description:
    "Discover Roses Of Rome Pictures (RORP), an independent Kenyan creative studio founded 31 July 2025. Explore who we are, our anthem, official flag, the Roses Of Rome Pictures logo, motto, motive, vision, and prayer.",
  keywords:
    "Roses Of Rome Pictures, RORP, about Roses of Rome Pictures, Roses Of Rome Pictures logo, Roses of Rome anthem, Roses of Rome flag, Roses of Rome logo, Roses of Rome motto, Aeternum Floreamus, Kenyan creative studio",
  jsonLd: webPageLd({
    path: "about/",
    title: "About Roses Of Rome Pictures | RORP — Anthem, Flag, Logo, Motto & Vision",
    description:
      "Discover Roses Of Rome Pictures (RORP), an independent Kenyan creative studio founded 31 July 2025. Explore who we are, our anthem, official flag, the Roses Of Rome Pictures logo, motto, motive, vision, and prayer.",
    crumbs: [CRUMBS.home, CRUMBS.about],
    mainEntity: ORG,
  }),
};

export const ABOUT_SECTIONS = [
  section({
    slug: "who-we-are",
    kind: "article",
    label: { en: "Who We Are", it: "Chi Siamo" },
    summary: {
      en: "The studio's history, name and motto, creative work, visual identity, publishing, philosophy, and brand structure.",
      it: "La storia dello studio, il nome e il motto, il lavoro creativo, l'identità visiva, l'editoria, la filosofia e la struttura del marchio.",
    },
    title: WHO_TITLE,
    description: WHO_DESCRIPTION,
    keywords: WHO_KEYWORDS,
    mainEntity: [ORG, WHO_FAQ_LD],
  }),
  section({
    slug: "our-anthem",
    kind: "poem",
    label: { en: "Our Anthem", it: "Il Nostro Inno" },
    heading: { en: "RORP Anthem — Blooming Sonnet", it: "Inno RORP — Il Sonetto in Fiore" },
    summary: {
      en: "The official Roses Of Rome anthem, “Blooming Sonnet,” with full lyrics in English and Italian plus the official video.",
      it: "L'inno ufficiale delle Rose di Roma, “Il Sonetto in Fiore,” con testo completo in inglese e italiano e il video ufficiale.",
    },
    title:
      "RORP Anthem — Blooming Sonnet | Roses Of Rome Pictures Anthem Lyrics & Video",
    description:
      "Listen to and read the official Roses Of Rome Pictures anthem (RORP anthem), “Blooming Sonnet” — “Roses of Rome, let us bloom forever.” Full lyrics in English and Italian, with the official video.",
    keywords:
      "RORP anthem, Roses of Rome Pictures anthem, Roses of Rome anthem, Blooming Sonnet, The Blooming Sonnet lyrics, Roses of Rome let us bloom forever, Aeternum Floreamus song, Roses of Rome music",
    mainEntity: poemWork(
      "our-anthem",
      "RORP Anthem — Blooming Sonnet",
      "The official anthem of Roses Of Rome Pictures, also known as The Blooming Sonnet. The song carries the studio's promise: “Roses of Rome, let us bloom forever.”",
      anthem,
      true
    ),
  }),
  section({
    slug: "our-flag",
    kind: "symbol",
    label: { en: "Our Flag", it: "La Nostra Bandiera" },
    summary: {
      en: "The official flag of Roses Of Rome Pictures, its Roman symbolism, colors, and place in the studio's visual identity.",
      it: "La bandiera ufficiale delle Rose di Roma, il suo simbolismo romano, i colori e il suo ruolo nell'identità visiva dello studio.",
    },
    title: "Roses Of Rome Pictures Flag — Official Flag & Symbolism | RORP",
    description:
      "See the Roses Of Rome Pictures flag, the official flag of the studio: a golden rose, a laurel wreath, and the motto AETERNUM FLOREAMUS, with its full symbolism and meaning.",
    keywords:
      "Roses Of Rome Pictures flag, Roses of Rome Pictures flag, Roses of Rome flag, RORP flag, official Roses Of Rome Pictures flag, golden rose laurel wreath flag, Roses of Rome emblem, Aeternum Floreamus flag",
    mainEntity: symbolWork(
      "our-flag",
      "Roses Of Rome Pictures Flag",
      "The official Roses Of Rome Pictures flag, combining the golden rose, laurel wreath, and Aeternum Floreamus motto."
    ),
  }),
  section({
    slug: "our-logo",
    kind: "symbol",
    label: { en: "Our Logo", it: "Il Nostro Logo" },
    summary: {
      en: "The Roses Of Rome Pictures logo — a golden rose and laurel wreath emblem — and what each element symbolizes.",
      it: "Il logo di Roses Of Rome Pictures — un emblema con rosa d'oro e corona d'alloro — e il significato di ogni elemento.",
    },
    title:
      "Roses Of Rome Pictures Logo — Official Golden Rose & Laurel Emblem | RORP",
    description:
      "The official Roses Of Rome Pictures logo is a golden rose enclosed in a laurel wreath. Discover the meaning, symbolism, and identity behind the RORP logo and Aeternum Floreamus.",
    keywords:
      "Roses Of Rome Pictures logo, Roses of Rome Pictures logo, Roses of Rome logo, RORP logo, official Roses Of Rome Pictures logo, golden rose laurel wreath emblem, Roses of Rome emblem",
    mainEntity: symbolWork(
      "our-logo",
      "Roses Of Rome Pictures Logo",
      "The official Roses Of Rome Pictures logo: a golden rose enclosed in a laurel wreath, symbolizing beauty, love, kindness, and Aeternum Floreamus."
    ),
  }),
  section({
    slug: "our-motto",
    kind: "symbol",
    label: { en: "Our Motto", it: "Il Nostro Motto" },
    summary: {
      en: "AETERNUM FLOREAMUS — “Let us bloom forever” — the Latin motto at the heart of the studio.",
      it: "AETERNUM FLOREAMUS — “Fioriamo per sempre” — il motto latino al cuore dello studio.",
    },
    title:
      "RORP Motto — AETERNUM FLOREAMUS | Let Us Bloom Forever — Roses Of Rome Pictures",
    description:
      "AETERNUM FLOREAMUS means “Let us bloom forever.” Discover the Roses Of Rome Pictures motto (RORP motto) and the meaning behind the studio's creative philosophy.",
    keywords:
      "Roses Of Rome Pictures motto, Roses of Rome motto, RORP motto, Aeternum Floreamus, Let us bloom forever, Aeternum Floreamus meaning",
    mainEntity: symbolWork(
      "our-motto",
      "Roses Of Rome Pictures Motto — AETERNUM FLOREAMUS",
      "AETERNUM FLOREAMUS, Latin for “Let us bloom forever,” is the official Roses Of Rome Pictures motto."
    ),
  }),
  section({
    slug: "our-motive",
    kind: "poem",
    label: { en: "Our Motive", it: "Il Nostro Motivo" },
    heading: { en: "RORP Motive — Our Motive", it: "Motivo RORP — Il Nostro Motivo" },
    summary: {
      en: "The poetic statement of purpose behind Roses Of Rome Pictures: blooming in film, music, and song.",
      it: "La dichiarazione poetica di intenti delle Rose di Roma: fiorire nel cinema, nella musica e nel canto.",
    },
    title: "RORP Motive — The Creative Purpose of Roses Of Rome Pictures",
    description:
      "Read “Our Motive,” the poetic statement of purpose of Roses Of Rome Pictures (RORP motive): blooming in film, music, and song while carrying beauty forward.",
    keywords:
      "RORP motive, Roses Of Rome Pictures motive, Roses of Rome motive, Our Motive Roses of Rome, Roses of Rome Pictures purpose, Roses of Rome poem, RORP creative mission",
    mainEntity: poemWork(
      "our-motive",
      "Our Motive",
      "The poetic statement of purpose of Roses Of Rome Pictures: blooming in film, in music, and in song.",
      motive
    ),
  }),
  section({
    slug: "our-vision",
    kind: "poem",
    label: { en: "Our Vision", it: "La Nostra Visione" },
    heading: { en: "RORP Vision — Our Vision", it: "Visione RORP — La Nostra Visione" },
    summary: {
      en: "Beauty as heirloom and fire, love conquering all, and kindness crowning us all — the studio's poetic vision.",
      it: "La bellezza come eredità e fiamma, l'amore che vince su tutto e la gentilezza che incorona tutti — la visione poetica dello studio.",
    },
    title: "RORP Vision — Beauty, Love & Kindness | Roses Of Rome Pictures",
    description:
      "Read “Our Vision” by Roses Of Rome Pictures (RORP vision) — a poetic vision of beauty as heirloom and fire, love conquering all, and kindness crowning us all.",
    keywords:
      "RORP vision, Roses Of Rome Pictures vision, Roses of Rome vision, Our Vision Roses of Rome, Roses of Rome poem, Aeternum Floreamus vision",
    mainEntity: poemWork(
      "our-vision",
      "Our Vision",
      "The poetic vision of Roses Of Rome Pictures: beauty is heirloom and fire, love conquers all, and kindness crowns us all.",
      vision
    ),
  }),
  section({
    slug: "our-prayer",
    kind: "poem",
    label: { en: "Our Prayer", it: "La Nostra Preghiera" },
    heading: { en: "RORP Prayer — Our Prayer", it: "Preghiera RORP — La Nostra Preghiera" },
    summary: {
      en: "A poem of hope, love, kindness, and beauty — and the promise that we still remain the Roses of Rome.",
      it: "Una poesia di speranza, amore, gentilezza e bellezza — e la promessa che resteremo sempre le Rose di Roma.",
    },
    title: "RORP Prayer — The Roses Of Rome Pictures Prayer & Poem",
    description:
      "Read “Our Prayer,” the Roses Of Rome Pictures prayer (RORP prayer) and poem of hope, love, kindness, and beauty, ending with the promise: we still remain the Roses of Rome.",
    keywords:
      "RORP prayer, Roses Of Rome Pictures prayer, Roses of Rome prayer, Our Prayer Roses of Rome, Roses of Rome poem",
    mainEntity: poemWork(
      "our-prayer",
      "Our Prayer",
      "The Roses Of Rome Pictures poem of hope, love, kindness, and beauty, ending with the promise that we still remain the Roses of Rome.",
      prayer
    ),
  }),
];

export const ABOUT_SUMMARIES = {
  "who-we-are": {
    en: [
      "Roses Of Rome Pictures (RORP) is an independent creative studio and publishing identity founded on 31 July 2025 in Kenya.",
      "It works across film, original music, animation, visual storytelling, poetry, and publishing.",
      "Its motto is AETERNUM FLOREAMUS — “Let us bloom forever.”",
      "Its emblem is a golden rose in a laurel wreath: the rose means beauty, the laurel love and kindness, and gold enduring value.",
      "The studio also develops the Aeternum Floreamus Production identity and a broader Roses Of Rome family: Pictures, Academy, and Foundation.",
    ],
    it: [
      "Roses Of Rome Pictures (RORP) è uno studio creativo indipendente e un'identità editoriale fondata il 31 luglio 2025 in Kenya.",
      "Opera nel cinema, nella musica originale, nell'animazione, nella narrazione visiva, nella poesia e nell'editoria.",
      "Il suo motto è AETERNUM FLOREAMUS — “Fioriamo per sempre.”",
      "Il suo emblema è una rosa d'oro in una corona d'alloro: la rosa è la bellezza, l'alloro l'amore e la gentilezza, l'oro il valore duraturo.",
      "Lo studio sviluppa anche l'identità Aeternum Floreamus Production e la famiglia Roses Of Rome: Pictures, Academy e Foundation.",
    ],
  },
  "our-anthem": {
    en: [
      "“The Blooming Sonnet” is the official anthem of Roses Of Rome Pictures.",
      "Its chorus carries the studio's promise: “Roses of Rome, let us bloom forever.”",
      "It is a song of beauty, memory, and eternal bloom.",
      "Full lyrics are available in English and Italian, alongside the official video.",
    ],
    it: [
      "“Il Sonetto in Fiore” è l'inno ufficiale delle Rose di Roma.",
      "Il suo ritornello porta la promessa dello studio: “Rose di Roma, fioriamo per sempre.”",
      "È un canto di bellezza, memoria e fioritura eterna.",
      "Il testo completo è disponibile in inglese e italiano, insieme al video ufficiale.",
    ],
  },
  "our-flag": {
    en: [
      "The flag is the official emblem of Roses Of Rome Pictures.",
      "It joins the golden rose, the laurel wreath, and the words AETERNUM FLOREAMUS.",
      "The rose means beauty, the laurel love and kindness, and gold enduring value.",
      "It is used across the studio's films, music videos, animation, and publications.",
    ],
    it: [
      "La bandiera è l'emblema ufficiale delle Rose di Roma.",
      "Unisce la rosa d'oro, la corona d'alloro e le parole AETERNUM FLOREAMUS.",
      "La rosa è la bellezza, l'alloro l'amore e la gentilezza, l'oro il valore duraturo.",
      "È usata nei film, nei video musicali, nelle animazioni e nelle pubblicazioni dello studio.",
    ],
  },
  "our-logo": {
    en: [
      "The Roses Of Rome Pictures logo is a golden rose enclosed in a laurel wreath.",
      "It is the studio's primary emblem and the mark that identifies its work.",
      "The rose means beauty, the laurel love and kindness, and gold enduring value.",
      "It expresses the studio's motto AETERNUM FLOREAMUS — “Let us bloom forever.”",
    ],
    it: [
      "Il logo di Roses Of Rome Pictures è una rosa d'oro racchiusa in una corona d'alloro.",
      "È l'emblema principale dello studio e il segno che identifica il suo lavoro.",
      "La rosa è la bellezza, l'alloro l'amore e la gentilezza, l'oro il valore duraturo.",
      "Esprime il motto dello studio AETERNUM FLOREAMUS — “Fioriamo per sempre.”",
    ],
  },
  "our-motto": {
    en: [
      "The official motto is AETERNUM FLOREAMUS, Latin for “Let us bloom forever.”",
      "It expresses the belief that beauty, art, kindness, and creativity should flourish beyond their moment.",
      "It appears on the official logo and the official flag.",
      "A related phrase, “May You Bloom Forever,” is also part of the studio's language.",
    ],
    it: [
      "Il motto ufficiale è AETERNUM FLOREAMUS, latino per “Fioriamo per sempre.”",
      "Esprime la convinzione che bellezza, arte, gentilezza e creatività debbano fiorire oltre il loro momento.",
      "Appare sul logo ufficiale e sulla bandiera ufficiale.",
      "Un'espressione correlata, “Che tu possa fiorire per sempre,” fa parte del linguaggio dello studio.",
    ],
  },
  "our-motive": {
    en: [
      "“Our Motive” is the poetic statement of purpose of Roses Of Rome Pictures.",
      "It describes blooming in film, in music, and in song.",
      "It expresses the studio's wish to carry beauty forward through every frame and every tone.",
    ],
    it: [
      "“Il nostro motivo” è la dichiarazione poetica di intenti delle Rose di Roma.",
      "Descrive il fiorire nel cinema, nella musica e nel canto.",
      "Esprime il desiderio dello studio di portare la bellezza avanti in ogni immagine e in ogni suono.",
    ],
  },
  "our-vision": {
    en: [
      "“Our Vision” sets out the studio's creed.",
      "Beauty is both heirloom and fire.",
      "Love conquers all, and kindness crowns us all.",
      "It envisions art that outlives the moment in which it is created.",
    ],
    it: [
      "“La Nostra Visione” espone il credo dello studio.",
      "La bellezza è sia eredità sia fiamma.",
      "L'amore vince su tutto e la gentilezza incorona tutti.",
      "Immagina un'arte che sopravvive al momento in cui viene creata.",
    ],
  },
  "our-prayer": {
    en: [
      "“Our Prayer” is the Roses Of Rome Pictures poem of hope, love, kindness, and beauty.",
      "It prays that what is beautiful inside us will never die.",
      "It closes with the promise that we will still remain the Roses of Rome.",
    ],
    it: [
      "“La Nostra Preghiera” è la poesia delle Rose di Roma dedicata alla speranza, all'amore, alla gentilezza e alla bellezza.",
      "Prega che ciò che è bello dentro di noi non muoia mai.",
      "Si chiude con la promessa che resteremo sempre le Rose di Roma.",
    ],
  },
};

export const ABOUT_PAGES = Object.fromEntries(
  ABOUT_SECTIONS.map((page) => [page.slug, page])
);
