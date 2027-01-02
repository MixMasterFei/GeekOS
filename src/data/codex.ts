/**
 * Forever Codex data — compiled from Blizzard's public announcements,
 * from the Sept 12–13, 2026 BlizzCon reveal through post-launch articles
 * and the official Forever page.
 * Text is original prose summarising public facts; nothing is copied verbatim.
 */
export interface CodexEntry { id: string; name: string; sub?: string; text: string; tags?: string[]; level?: string; icon?: string; faction?: 'horde' | 'alliance' | 'neutral'; image?: string; }
export interface CodexSection { id: string; title: string; icon: string; blurb: string; entries: CodexEntry[]; }

export const CODEX: CodexSection[] = [
  {
    id: 'overview', title: 'The Promise', icon: 'legacy', blurb: 'What World of Warcraft: Forever is, and what it is not.',
    entries: [
      { id: 'what', image: '/art/key-art-wide.jpg', name: 'What is Forever?', sub: 'A new permanent home', text: 'World of Warcraft: Forever is Blizzard\'s third permanent way to play WoW, alongside modern and Classic. It anchors the game in its first age: the original continents, a level cap of 60, and a world built to be the main character. It is included with any active subscription or Game Time. It launches worldwide on November 4, 2026 at 3:00 PM PST.', tags: ['launch'] },
      { id: 'pillars', image: '/art/riverglades-road.jpg', name: 'Four Pillars', sub: 'Design principles from the What\'s Next panel', text: 'Approachable and familiar. The world as the main character. The journey over the destination. Protect social gameplay. In practice: no flying mounts, no level scaling, deliberate challenge, and convenience features chosen only when they bring players together.' },
      { id: 'when', image: '/art/tirisfal-fog.jpg', name: 'Where in the Timeline', sub: 'After Forsaken Kingdom, before Molten Core', text: 'Forever is set after the events of Warcraft III Reforged: Forsaken Kingdom and before the opening of Molten Core. Old threats are still fresh; new ones stalk the edges of familiar zones.' },
      { id: 'quote', image: '/art/cinematic.jpg', name: '"Not a mode, not a season"', sub: 'The team\'s own words', text: 'Blizzard framed Forever as a promise rather than a product line: not a mode, a season, or another version of Classic, but a commitment to keep building this version of the world with the community, through regular content updates for years.' },
      { id: 'team', image: '/art/news-carve-1.jpg', name: 'The People', sub: 'Named at the reveal', text: 'Senior Game Director Ion Hazzikostas, Lead Classic Designer Tim Jones, Lead Software Engineer Nora Mills, and Associate Production Director Clay Stone presented the reveal and the What\'s Next panel at BlizzCon 2026.' },
    ],
  },
  {
    id: 'zones', title: 'New Zones', icon: 'atlas', blurb: 'Three new regions, one hidden hollow, and more than a thousand new quests.',
    entries: [
      { id: 'zephras', image: '/art/zephras-isle.jpg', name: 'Zephras Isle', sub: 'Levels 1–12 · Skyborne starting zone', level: '1–12', faction: 'neutral', text: 'A once-secluded island oasis in the sky, with Skywall-inspired aesthetics and an elemental, skybound feel. It is the starting experience for the Skyborne, and the place their future is decided. Access to the Zephras Isle questline requires the Skyborne Heroic Pack or higher.', tags: ['starting zone', 'skyborne'] },
      { id: 'riverglades', image: '/art/riverglades.jpg', name: 'The Riverglades', sub: 'Levels 30s–40s · Eastern Kingdoms', level: '30–40', text: 'A sprawling landscape of frontier rivers, grasslands, and old trade routes, shifting from lush hillsides to the ruined keeps of old. More than 150 new quests explore community and conflict along the water.' },
      { id: 'hyjal', image: '/art/hyjal-summit.jpg', name: 'Mount Hyjal', sub: 'Levels 40s–50s · Kalimdor', level: '40–50', text: 'The mountain after Archimonde. Threats both old and new stalk its slopes, eager to claim its power. Expect the aftermath of the Third War, the restoration of scorched land, and Darkwhisper Gorge. Hyjal Summit, a 20-player raid, sits at the top.' },
      { id: 'shendralas', image: '/art/shendralas.jpg', name: "Shen'dralas", sub: 'Mid-level · Hidden between Mulgore and Desolace', level: '20–35', text: "A hidden mystery zone connecting to the Shen'dralar, Eldre'Thalas, Dire Maul, and the centaur tribes. Lower on the marketing, higher on the secrets." },
      { id: 'expanded', image: '/art/ashenvale-sunbeams.jpg', name: 'Expanded Classic Zones', sub: 'New stories in familiar places', text: 'Existing vanilla zones receive new quests, stories, and secrets across the whole 1–60 bracket. Lighting and environment upgrades add flowing rivers in Elwynn, mist over Darkshore, and moonlight in Ashenvale, while keeping the Classic silhouette intact.' },
    ],
  },
  {
    id: 'dungeons', title: 'Nine New Dungeons', icon: 'dungeon', blurb: 'Nine five-player dungeons for levels 13 through 60, across the Eastern Kingdoms and Kalimdor.',
    entries: [
      { id: 'thanes', image: '/art/hall-of-thanes.jpg', name: 'Hall of Thanes', sub: 'Levels 13–18 · Beneath Ironforge, Dun Morogh', level: '13–18', text: "Dark Iron intruders have broken into the dwarven monarchs' resting place beneath Ironforge. Alliance groups reach the entrance easily from their capital; Horde groups must brave Alliance territory to get there." },
      { id: 'lordaeron', image: '/art/tirisfal-fog.jpg', name: 'Ruins of Lordaeron', sub: 'Levels 15–20 · Tirisfal Glades', level: '15–20', text: 'The Forsaken work to reclaim the ruined city above the Undercity from the Scourge, where a necromancer is gathering power. Horde groups reach it easily from the Undercity; Alliance groups must venture into Horde territory.' },
      { id: 'whelgar', image: '/art/whelgar-dusk.jpg', name: 'Excavation Site', sub: "Levels 24–29 · Above Whelgar's Excavation, Wetlands", level: '24–29', text: 'A strange mist drifts down over the dig site near Thelgen Rock and Dun Algaz, where errant titan constructs and awakened wildlife guard a place that feels frozen in time.' },
      { id: 'dalaran', image: '/art/moonlit-grove.jpg', name: 'City of Dalaran', sub: 'Levels 28–33 · Alterac Mountains', level: '28–33', text: "Dalaran's concealing barrier has fallen, and arcane chaos runs loose through its streets. After earning the Kirin Tor's trust, groups enter through the sewers and choose among multiple paths to the source of the disruption." },
      { id: 'blackmaw', image: '/art/blackmaw-hold.jpg', name: 'Blackmaw Hold', sub: 'Levels 55–60 · Azshara', level: '55–60', text: 'A furbolg city beyond a long-sealed gate in Azshara, where the Blackmaw clan struggles against a spreading corruption. A substantial max-level dungeon with multiple routes and bosses — and a path that may lead even farther below Azeroth.' },
      { id: 'drowned', image: '/art/drowned-city.jpg', name: 'The Drowned City', sub: 'Levels 35–40 · Off the coast of Stranglethorn Vale', level: '35–40', text: "Ancient troll ruins have risen from the sea west of Grom'gol, now roamed by trolls and naga beside the wreck of an unlucky pirate ship. Dive below the water to find the entrance, then watch mist and rain build into a full storm before the final fight." },
      { id: 'kroldok', image: '/art/kroldok.jpg', name: "Krol'dok Stronghold", sub: 'Levels 40–45 · The Riverglades', level: '40–45', text: "Ogre outrunners have been kidnapping travellers and ransacking communities across the Riverglades. Follow their trail to Krol'dok Stronghold — and investigate the strange chanting heard from within after nightfall." },
      { id: 'alcaz', image: '/art/alcaz-jungle.jpg', name: 'Alcaz Prison', sub: 'Levels 48–53 · Alcaz Island, Dustwallow Marsh', level: '48–53', text: 'The long-rumoured prison of high-ranking captives, including King Varian Wrynn, finally opens its doors — to find the Defias Brotherhood and naga already locked in conflict inside.' },
      { id: 'shaper', image: '/art/whelgar-cave.jpg', name: "Shaper's Terrace", sub: "Levels 58–60 · Northern Un'Goro Crater", level: '58–60', text: "An ancient titan facility above Un'Goro Crater, among dinosaurs, tar pits, and titan structures. Gather power crystals in the outdoor crater and use them at consoles inside to carry your discoveries into the terrace's challenges." },
    ],
  },
  {
    id: 'raids', title: 'Raids & Battlegrounds', icon: 'guild', blurb: 'Three raids unlocked together on December 9, plus one new battleground.',
    entries: [
      { id: 'summit', image: '/art/hyjal-summit.jpg', name: 'Hyjal Summit', sub: '20-player raid · 13 bosses · Live now', text: "At the peak of Mount Hyjal near the World Tree Nordrassil. 13 bosses, opening with a battle against an ancient guardian, with multiple paths across the mountain to the final encounters. Unlocked December 9 alongside Barrow Deeps and Onyxia's Lair." },
      { id: 'barrow', image: '/art/alcaz-hall.jpg', name: 'Barrow Deeps', sub: '10-player raid · 8 bosses · Live now', text: 'Hidden beneath Mount Hyjal, with entrances connecting through Mount Hyjal, Winterspring, and Blackmaw Hold. 10-player groups face eight bosses descending into this ancient prison. Unlocked December 9.' },
      { id: 'darkspear', image: '/art/darkspear-zeppelin.jpg', name: 'Darkspear Islands', sub: '15 vs 15 battleground', text: 'Off the coast of Dustwallow Marsh, the Darkspear Raiders and Theramore Expeditionary Force clash over strategic footholds and a central flag, Arathi Basin-style.' },
      { id: 'iconic', image: '/art/darkspear-pirates.jpg', name: "Onyxia's Lair", sub: '40-player raid · Drakefire Amulet required · Live now', text: "Deep in Dustwallow Marsh, Onyxia guards her brood through a three-phase fight that punishes an unprepared raid with fire. Entry requires every raider to carry the Drakefire Amulet, earned through a lengthy faction attunement questline. Unlocked December 9 alongside Hyjal Summit and Barrow Deeps." },
      { id: 'resets', name: 'Raid Reset Schedule', sub: 'Weekly, by region', text: 'All raids in a region share one weekly reset: Tuesdays 7:00 AM PST for North America/LatAm, Wednesdays 5:00 AM CET for Europe, Thursdays 8:00 AM KST for Korea, and Thursdays 7:00 AM CST for Taiwan.' },
    ],
  },
  {
    id: 'races', title: 'Races & Classes', icon: 'skyborne', blurb: 'One new race, two new combinations, and revamps to every class.',
    entries: [
      { id: 'skyborne', image: '/art/skyborne.jpg', name: 'The Skyborne', sub: 'New neutral elven race', faction: 'neutral', text: 'Windswept elves, High Elf exiles, whose secluded home faces an existential threat. Horde-aligned Skyborne follow the Windshaper path with Shaman and elemental traditions; Alliance-aligned Skyborne follow the High Order with Mage and arcane legacy. Both may be Warrior, Hunter, Rogue, or Druid, with exclusive Skyborne druid forms, racials, customisations, voices, and dances. Requires the Skyborne Heroic Pack or higher.' },
      { id: 'forsakenpal', image: '/art/forsaken-paladin.jpg', name: 'Forsaken Paladin', sub: 'New combination', faction: 'horde', text: 'The Light, undying. The reveal trailer showed a Forsaken Paladin. GeekOS lets you roll one at the character screen.' },
      { id: 'dwarfsham', image: '/art/dwarf-shaman.jpg', name: 'Dwarf Shaman', sub: 'New combination', faction: 'alliance', text: 'Stone and storm. Wildhammer traditions finally reach the Alliance roster in the Forever era.' },
      { id: 'classes', image: '/art/feat-power.jpg', name: 'Class Revamps', sub: 'Every class and specialisation', text: 'Preserve identity, add meaningful abilities, and update talents to fill gaps without erasing what makes each class unique. Rediscover a favourite or play someone entirely different.' },
      { id: 'priestclass', name: 'Priest Deep Dive', sub: 'Class revamp · Light and Shadow', text: 'Fear Ward and Devouring Plague become baseline at level 20, Divine Spirit at level 30, and Shadow Word: Death joins every Priest as a baseline ability at level 32 — widening the toolkit without moving the class off healing, protection, and Shadow damage.' },
      { id: 'warriorclass', name: 'Warrior Deep Dive', sub: 'Class revamp · Rage overhaul', text: 'Rage generation is rebuilt from the ground up: Rage gained from taking damage now ignores Armor entirely, so wearing more Armor no longer costs you Rage.' },
      { id: 'hunterclass', name: 'Hunter Deep Dive', sub: 'Class revamp · Pets and precision', text: 'Aimed Shot becomes a baseline ability at level 20, and Foxes join the roster as a new pet family — part of a wider pass giving every pet family its own unique ability.' },
      { id: 'druidclass', name: 'Druid Deep Dive', sub: 'Class revamp · Shapeshifting', text: 'Revive, a new out-of-combat resurrection spell, arrives at level 12, and Lacerate joins the Feral toolkit as a baseline bleed at level 42 — part of a pass that lets Druids use more consumables and abilities without dropping their shapeshifted form.' },
      { id: 'mageclass', name: 'Mage Deep Dive', sub: 'Class revamp · Cross-school builds', text: 'Frostfire Bolt, a brand-new spell learned at level 40, counts as both Fire and Frost damage — opening hybrid talent builds that draw on both schools at once.' },
      { id: 'shamanclass', name: 'Shaman Deep Dive', sub: 'Class revamp · Totems and imbues', text: 'Weapon imbues like Flametongue and Windfury now last 60 minutes instead of 5, and a new Totemic Projection ability lets Shaman teleport all their totems to a new spot — reducing setup so more of a fight is spent playing.' },
    ],
  },
  {
    id: 'systems', title: 'Systems', icon: 'talents', blurb: 'Legacy, Camping, Rulesets, professions, honor, and quality of life.',
    entries: [
      { id: 'legacy', image: '/art/ui-legacy.jpg', name: 'Legacy', sub: 'Account-wide progression', text: 'Every time a character makes progress, the account earns benefits. Alt-friendly by design. GeekOS mirrors this with its own XP bar: using the OS levels you up.' },
      { id: 'camping', image: '/art/camping.jpg', name: 'Camping', sub: 'Crafted campfires outdoors', text: "Cooking's Basic Campfire becomes a shared campsite. Up to three nearby players can each contribute one profession-crafted Camp Feature, and sitting or crafting there for at least a minute grants their buffs, which don't stack with the matching class buffs. The Camp app in GeekOS is a focus timer built on the same idea." },
      { id: 'rulesets', image: '/art/roadmap.jpg', name: 'Rulesets', sub: 'No realm list', text: 'Forever replaces realm selection with a choice of Ruleset — Normal, PvP, Roleplay, or Roleplay PvP — each a broad shared player ecosystem rather than a single server.', tags: ['character creation'] },
      { id: 'names', image: '/art/roadmap.jpg', name: 'Two-Part Names', sub: 'Realmless identity', text: 'With no single realm to make a name unique, every character gets two names. Together they form a full name unique within your region, giving more room for something that fits your character or your story.', tags: ['character creation'] },
      { id: 'preset', image: '/art/dwarf-hd.jpg', name: 'Experience Preset', sub: 'Classic or Enhanced, at first login', text: 'Before picking a Ruleset, new players choose Classic (SD models, fewer interface conveniences, classic UI layout) or Enhanced (HD models, quest objective blobs, one-bag, transmog on) as a starting point — every individual setting can still be changed later.' },
      { id: 'transmog', image: '/art/feat-paths.jpg', name: 'Opt-in Transmog', sub: 'Quality of life', text: 'Transmogrification is available and optional. Modern and Classic visual presets let each player choose how the world looks.' },
      { id: 'models', image: '/art/dwarf-hd.jpg', name: 'HD and SD Models', sub: 'Toggle any time', text: 'Switch between original (SD) and updated (HD) character models, including NPCs, with restored Classic animations on the HD set.' },
      { id: 'gamepad', image: '/art/feat-stories.jpg', name: 'Gamepad Support', sub: 'Official', text: 'Official controller support arrives with Forever.' },
      { id: 'hardcore', image: '/art/felwood.jpg', name: 'Hardcore', sub: 'Ruleset · Launches February 4, 2027', text: "Death on the Hardcore Ruleset is permanent — no corpse runs, no resurrection spells. Players can choose Self-Found mode at character creation for an even harder solo challenge, and reaching level 60 earns the title 'the Undying' (or 'the Lone Survivor' in Self-Found). Hardcore goes live at 3:00 PM PST on February 4, 2027." },
      { id: 'graphics', image: '/art/feat-expanses.jpg', name: 'Rendering Upgrades', sub: 'New lighting, water, shadows', text: 'New lighting and global illumination, volumetric particles, a new water renderer, and real-time shadows, all tuned to preserve the Classic aesthetic.' },
    ],
  },
  {
    id: 'editions', title: 'Editions & Dates', icon: 'calendar', blurb: 'What is included, and when things happen.',
    entries: [
      { id: 'heroic', image: '/art/heroic-comp.jpg', name: 'Skyborne Heroic Pack', sub: 'Optional upgrade', text: 'Skyborne race access, the Zephras Isle starting experience, the Cerulean Prideclaw mount, early name reservation, cosmetics, housing decor, and one Invite-A-Friend code.' },
      { id: 'epic', image: '/art/epic-comp.jpg', name: 'Skyborne Epic Pack', sub: 'Optional upgrade', text: 'Everything in Heroic, plus beta access from September 17, 30 days of Game Time, extra cosmetics, pets, tabards, and three Invite-A-Friend codes.' },
      { id: 'collection', image: '/art/collection.jpg', name: 'Warcraft Forever Collection', sub: 'Limited time · through January 11, 2027', text: 'Everything in Epic, plus Warcraft III: Reforged, the Forsaken Kingdom campaign, and Forsaken and Human figurine housing decor. Made in celebration of BlizzCon 2026.' },
      { id: 'ce', image: '/art/ce-7.jpg', name: "Collector's Edition", sub: 'Blizzard Gear Store', text: 'A 13-inch Dwarf and Bear statue, a Zephras Isle mousepad, art prints, collectible pins, a companion journal, and the Warcraft Forever Collection code. While supplies last.' },
      { id: 'dates', image: '/art/roadmap.jpg', name: 'Key Dates', sub: 'All times Pacific', text: "September 12: reveal. September 17: beta begins (through October 21). October 20: Invite-A-Friend codes begin arriving. October 27 – November 3: early name reservation. November 4, 3:00 PM PST: global launch. November 4–11: Invite-A-Friend access window. December 9: Hyjal Summit, Barrow Deeps, and Onyxia's Lair unlock. January 11, 2027: Warcraft Forever Collection ends. February 4, 2027, 3:00 PM PST: Hardcore Ruleset launches." },
    ],
  },
];

export const CODEX_COUNT = CODEX.reduce((n, s) => n + s.entries.length, 0);
