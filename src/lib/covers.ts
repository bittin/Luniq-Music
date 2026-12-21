/**
 * Koe's cover set for the login rail: sixty songs most people know on sight. Neighbours never
 * share a kind, so the glass bend always shows two scenes side by side. The album art is bundled
 * in /public/covers from YouTube Music's CDN (adapted from ByTune, ref/ByTune, MIT) so the rail
 * has no third-party request on load and cannot be rate-limited out of its art.
 */

/** The four scenes the covers are drawn from; spread along the rail so the row keeps its colour. */
export type CoverKind = "english" | "spanish" | "phonk" | "indian";

export interface Cover {
  title: string;
  artist: string;
  kind: CoverKind;
  /** The song's album art, bundled at 544px square under public/covers. */
  art: string;
}

/** Every cover on the rail, in the order it sits on it. Index 0 faces the room on load. */
export const COVERS: ReadonlyArray<Cover> = [
  { title: "Shape of You", artist: "Ed Sheeran", kind: "english", art: "/covers/01-shape-of-you.jpg" },
  { title: "Mi Gente", artist: "J Balvin & Willy William", kind: "spanish", art: "/covers/02-mi-gente.jpg" },
  { title: "HUMBLE.", artist: "Kendrick Lamar", kind: "english", art: "/covers/03-humble.jpg" },
  { title: "Tití Me Preguntó", artist: "Bad Bunny", kind: "spanish", art: "/covers/04-titi-me-pregunto.jpg" },
  { title: "Anti-Hero", artist: "Taylor Swift", kind: "english", art: "/covers/05-anti-hero.jpg" },
  { title: "La Bachata", artist: "Manuel Turizo", kind: "spanish", art: "/covers/06-la-bachata.jpg" },
  { title: "Heat Waves", artist: "Glass Animals", kind: "english", art: "/covers/07-heat-waves.jpg" },
  { title: "Murder In My Mind", artist: "Kordhell", kind: "phonk", art: "/covers/08-murder-in-my-mind.jpg" },
  { title: "Starboy", artist: "The Weeknd", kind: "english", art: "/covers/09-starboy.jpg" },
  { title: "Con Calma", artist: "Daddy Yankee & Snow", kind: "spanish", art: "/covers/10-con-calma.jpg" },
  { title: "SICKO MODE", artist: "Travis Scott", kind: "english", art: "/covers/11-sicko-mode.jpg" },
  { title: "Despacito", artist: "Luis Fonsi & Daddy Yankee", kind: "spanish", art: "/covers/12-despacito.jpg" },
  { title: "Blinding Lights", artist: "The Weeknd", kind: "english", art: "/covers/13-blinding-lights.jpg" },
  { title: "METAMORPHOSIS", artist: "INTERWORLD", kind: "phonk", art: "/covers/14-metamorphosis.jpg" },
  { title: "Billie Jean", artist: "Michael Jackson", kind: "english", art: "/covers/15-billie-jean.jpg" },
  { title: "Tusa", artist: "KAROL G & Nicki Minaj", kind: "spanish", art: "/covers/16-tusa.jpg" },
  { title: "drivers license", artist: "Olivia Rodrigo", kind: "english", art: "/covers/17-drivers-license.jpg" },
  { title: "NEON BLADE", artist: "MoonDeity", kind: "phonk", art: "/covers/18-neon-blade.jpg" },
  { title: "Believer", artist: "Imagine Dragons", kind: "english", art: "/covers/19-believer.jpg" },
  { title: "Gasolina", artist: "Daddy Yankee", kind: "spanish", art: "/covers/20-gasolina.jpg" },
  { title: "In the End", artist: "Linkin Park", kind: "english", art: "/covers/21-in-the-end.jpg" },
  { title: "Override", artist: "KSLV Noh", kind: "phonk", art: "/covers/22-override.jpg" },
  { title: "Levitating", artist: "Dua Lipa", kind: "english", art: "/covers/23-levitating.jpg" },
  { title: "Kesariya", artist: "Arijit Singh", kind: "indian", art: "/covers/24-kesariya.jpg" },
  { title: "Smells Like Teen Spirit", artist: "Nirvana", kind: "english", art: "/covers/25-smells-like-teen-spirit.jpg" },
  { title: "Close Eyes", artist: "DVRST", kind: "phonk", art: "/covers/26-close-eyes.jpg" },
  { title: "Uptown Funk", artist: "Mark Ronson & Bruno Mars", kind: "english", art: "/covers/27-uptown-funk.jpg" },
  { title: "Hawái", artist: "Maluma", kind: "spanish", art: "/covers/28-hawai.jpg" },
  { title: "Kill Bill", artist: "SZA", kind: "english", art: "/covers/29-kill-bill.jpg" },
  { title: "Naatu Naatu", artist: "Rahul Sipligunj & Kaala Bhairava", kind: "indian", art: "/covers/30-naatu-naatu.jpg" },
  { title: "Sunflower", artist: "Post Malone & Swae Lee", kind: "english", art: "/covers/31-sunflower.jpg" },
  { title: "Memory Reboot", artist: "VØJ & Narvent", kind: "phonk", art: "/covers/32-memory-reboot.jpg" },
  { title: "Flowers", artist: "Miley Cyrus", kind: "english", art: "/covers/33-flowers.jpg" },
  { title: "Pepas", artist: "Farruko", kind: "spanish", art: "/covers/34-pepas.jpg" },
  { title: "bad guy", artist: "Billie Eilish", kind: "english", art: "/covers/35-bad-guy.jpg" },
  { title: "RAVE", artist: "Dxrk", kind: "phonk", art: "/covers/36-rave.jpg" },
  { title: "Espresso", artist: "Sabrina Carpenter", kind: "english", art: "/covers/37-espresso.jpg" },
  { title: "Srivalli", artist: "Javed Ali", kind: "indian", art: "/covers/38-srivalli.jpg" },
  { title: "Viva La Vida", artist: "Coldplay", kind: "english", art: "/covers/39-viva-la-vida.jpg" },
  { title: "Taki Taki", artist: "DJ Snake, Selena Gomez, Ozuna & Cardi B", kind: "spanish", art: "/covers/40-taki-taki.jpg" },
  { title: "As It Was", artist: "Harry Styles", kind: "english", art: "/covers/41-as-it-was.jpg" },
  { title: "PASSO BEM SOLTO", artist: "ATLXS", kind: "phonk", art: "/covers/42-passo-bem-solto.jpg" },
  { title: "Without Me", artist: "Eminem", kind: "english", art: "/covers/43-without-me.jpg" },
  { title: "DÁKITI", artist: "Bad Bunny & Jhayco", kind: "spanish", art: "/covers/44-dakiti.jpg" },
  { title: "Mr. Brightside", artist: "The Killers", kind: "english", art: "/covers/45-mr-brightside.jpg" },
  { title: "Jai Ho", artist: "A. R. Rahman", kind: "indian", art: "/covers/46-jai-ho.jpg" },
  { title: "SLAY!", artist: "Eternxlkz", kind: "phonk", art: "/covers/47-slay.jpg" },
  { title: "God's Plan", artist: "Drake", kind: "english", art: "/covers/48-god-s-plan.jpg" },
  { title: "Tum Hi Ho", artist: "Arijit Singh", kind: "indian", art: "/covers/49-tum-hi-ho.jpg" },
  { title: "APT.", artist: "ROSÉ & Bruno Mars", kind: "english", art: "/covers/50-apt.jpg" },
  { title: "Ella Baila Sola", artist: "Eslabon Armado & Peso Pluma", kind: "spanish", art: "/covers/51-ella-baila-sola.jpg" },
  { title: "STAY", artist: "The Kid LAROI & Justin Bieber", kind: "english", art: "/covers/52-stay.jpg" },
  { title: "Bzrp Music Sessions, Vol. 53", artist: "Bizarrap & Shakira", kind: "spanish", art: "/covers/53-bzrp-music-sessions-vol-53.jpg" },
  { title: "Sahara", artist: "Hensonn", kind: "phonk", art: "/covers/54-sahara.jpg" },
  { title: "Tauba Tauba", artist: "Karan Aujla", kind: "indian", art: "/covers/55-tauba-tauba.jpg" },
  { title: "Rolling in the Deep", artist: "Adele", kind: "english", art: "/covers/56-rolling-in-the-deep.jpg" },
  { title: "Waka Waka", artist: "Shakira", kind: "spanish", art: "/covers/57-waka-waka.jpg" },
  { title: "AURA", artist: "Ogryzek", kind: "phonk", art: "/covers/58-aura.jpg" },
  { title: "Counting Stars", artist: "OneRepublic", kind: "english", art: "/covers/59-counting-stars.jpg" },
  { title: "Brown Munde", artist: "AP Dhillon", kind: "indian", art: "/covers/60-brown-munde.jpg" },
];
