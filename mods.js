// Mods with built-in content in the Legacy Challenge Studio.
// Each mod can add: chars, lives, ambitions (groups of names), careers, and goal types
// the mod can track in game ("goals": type id -> icon, colour, parameters, sentence).
// Names of ZoiWorks content come from their CurseForge pages (December 2026).
(function () {
  const lv = (n, ranks) => Array.from({ length: n }, (_, i) => ranks && ranks[i] || ('Level ' + (i + 1)));
  const zwCareer = (en, n, first, last) => ({ en, ranks: lv(n || 5).map((x, i) => i === 0 && first ? first : i === (n || 5) - 1 && last ? last : x) });
  window.LEGACY_MODS = [
    {
      id: 'hsl', name: 'High School Life', by: 'AshCodes', url: 'https://www.curseforge.com/inzoi/script-mod/highschoollife-8f44ffd1',
      desc: { en: 'Cliques, reputation, school drama and missions', fr: 'Bandes, réputation, drames au lycée et missions' },
      goals: {
        hsl_identity: { i: 'crown', f: '#ffc6e0', p: { identity: 'Popular' }, opts: { identity: [['Popular', 'Populaire'], ['Rebel', 'Rebelle'], ['Bully', 'Tyran'], ['Nerd', 'Intello']] },
          t: { en: 'Be known as {identity} at school', fr: 'Être connu·e comme {identity} au lycée' }, n: { en: 'School identity', fr: 'Identité au lycée' } },
        hsl_rep: { i: 'star', f: '#ffe58f', p: { n: 80 }, max: { n: 100 }, t: { en: 'Reach a school reputation of {n}', fr: 'Atteindre une réputation de {n} au lycée' }, n: { en: 'School reputation', fr: 'Réputation au lycée' } },
        hsl_clique: { i: 'people', f: '#cdb8ff', p: {}, t: { en: 'Lead your own clique', fr: 'Diriger sa propre bande' }, n: { en: 'Clique leader', fr: 'Chef de bande' } },
        hsl_missions: { i: 'note', f: '#b9c4ff', p: { n: 5 }, t: { en: 'Complete {n} clique missions', fr: 'Réussir {n} missions de bande' }, n: { en: 'Clique missions', fr: 'Missions de bande' } }
      }
    },
    {
      id: 'fl', name: 'Family Life', by: 'AshCodes', url: 'https://www.curseforge.com/inzoi/script-mod/familylife-c4b92b8d',
      desc: { en: 'House rules, chores, allowance and parents’ expectations', fr: 'Règles, corvées, argent de poche et attentes des parents' },
      goals: {
        fl_expect: { i: 'trophy', f: '#ffcf9e', p: { domain: 'school' }, opts: { domain: [['school', 'School', 'École'], ['career', 'Career', 'Carrière'], ['dating', 'Dating', 'Amours'], ['marriage', 'Marriage', 'Mariage'], ['grandkids', 'Grandkids', 'Petits-enfants'], ['talent', 'Talent', 'Talent'], ['reputation', 'Reputation', 'Réputation'], ['conduct', 'Conduct', 'Conduite'], ['money', 'Money', 'Argent'], ['home', 'Home', 'Logement']] },
          t: { en: 'Meet your parents’ {domain} expectation', fr: 'Répondre aux attentes des parents : {domain}' }, n: { en: 'Parents’ expectation', fr: 'Attente des parents' } },
        fl_report: { i: 'book', f: '#b5d8ff', p: { grade: 'A' }, opts: { grade: [['C', 'C'], ['B', 'B'], ['A', 'A'], ['A+', 'A+']] },
          t: { en: 'Get a report card of {grade} or better', fr: 'Avoir un bulletin de {grade} ou mieux' }, n: { en: 'Report card', fr: 'Bulletin' } },
        fl_grounded: { i: 'house', f: '#b8e6c1', p: {}, t: { en: 'Never get grounded as a kid', fr: 'Ne jamais être puni·e enfant' }, n: { en: 'Never grounded', fr: 'Jamais puni·e' } },
        fl_chores: { i: 'sparkle', f: '#a8e6dc', p: { n: 20 }, t: { en: 'Do {n} chores at home', fr: 'Faire {n} corvées à la maison' }, n: { en: 'Chores', fr: 'Corvées' } }
      }
    },
    {
      id: 'ro', name: 'Relationships Overhaul', by: 'AshCodes', url: 'https://www.curseforge.com/inzoi/script-mod/relationshipsoverhaul',
      desc: { en: 'Love languages, relationship stages, jealousy and wishes', fr: 'Langages de l’amour, paliers de relation, jalousie et envies' },
      goals: {
        ro_tier: { i: 'heart', f: '#ffb3c7', p: { tier: 'Soulmates' }, opts: { tier: [['Getting Comfortable', 'À l’aise'], ['Steady', 'Solide'], ['Secure Together', 'Complices'], ['Soulmates', 'Âmes sœurs']] },
          t: { en: 'Reach the {tier} stage with a partner', fr: 'Atteindre le palier {tier} avec sa moitié' }, n: { en: 'Relationship stage', fr: 'Palier de relation' } },
        ro_lovelang: { i: 'note', f: '#ffc6e0', p: {}, t: { en: 'Learn your partner’s love language', fr: 'Découvrir la langue d’amour de sa moitié' }, n: { en: 'Love language', fr: 'Langue d’amour' } },
        ro_healthy: { i: 'flower', f: '#b8e6c1', p: {}, t: { en: 'Never be in a toxic relationship', fr: 'Ne jamais vivre de relation toxique' }, n: { en: 'No toxic relationship', fr: 'Aucune relation toxique' } },
        ro_friend: { i: 'people', f: '#a8dcf0', p: {}, t: { en: 'Have a Chosen Family friend', fr: 'Avoir un·e ami·e Famille choisie' }, n: { en: 'Chosen Family', fr: 'Famille choisie' } }
      }
    },
    {
      id: 'zw_chars', name: 'ZoiWorks Characteristics Pack', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/mod/zoiworks-characteristics-pack',
      desc: { en: '108 new characteristics', fr: '108 nouvelles caractéristiques' },
      chars: ['Night Owl', 'Early Bird', 'Green Thumb', 'Sweet Tooth', 'Stargazer', 'Wholesome', 'Softie', 'Yogi', 'Poet', 'Passionate Baker', 'Rain Lover', 'Born Swimmer', 'Crafty', 'Family-First', 'Kleptomaniac', 'Pyromaniac', 'Gold Digger', 'Internet Troll', 'Homewrecker', 'Bully', 'Compulsive Liar', 'Freeloader', 'Gambler', 'Bratty', 'Prankster', 'Brutally Honest', 'Show-Off', 'Socially Awkward', 'Sweet Talker', 'Pessimist', 'Know-It-All', 'Sore Loser', 'Prude', 'Gullible', 'Weirdo', 'Hyper', 'Polyamorous', 'Airhead', 'Hypochondriac', 'Scaredy-Cat', 'Drama Queen', 'Conspiracy Theorist', 'Lightweight', 'Sleepyhead', 'Technophobe', 'Night Creature', 'Gym Rat']
    },
    {
      id: 'zw_slots', name: 'ZoiWorks More Characteristic Slots', by: 'ZoiWorks', url: 'https://www.curseforge.com/projects/1719037',
      desc: { en: 'A third characteristic slot', fr: 'Un troisième emplacement de caractéristique' }, charSlots: 3
    },
    {
      id: 'zw_amb', name: 'ZoiWorks Ambitions Pack', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/mod/zoiworks-ambitions-pack',
      desc: { en: '38 new ambitions', fr: '38 nouvelles ambitions' },
      ambitions: {
        'Ambitions Pack (adult)': ['Influencer', 'Film Director', 'Stand-up Comedian', 'Nightlife Legend', 'Chess Grandmaster', 'Scientist', 'eSports Champion', 'Sports Star', 'Culinary Mastery', 'Self-Care Specialist', 'Couch Potato Legend', 'Outdoor Enthusiast', 'Fortune Teller', 'Ghost Whisperer', 'Deep Sea Explorer', 'Beach Life', 'Big Happy Family', 'Family Legacy', 'Hopeless Romantic', 'Power Couple', 'Heartbreaker', 'Passionate Lover', 'Secret Affair', 'Master Thief', 'Millionaire', 'Gossip Queen', 'Prankster Supreme', 'Thrill Seeker'],
        'Ambitions Pack (teen)': ['Varsity Star', 'Garage Band', 'Gaming Prodigy', 'Social Media Star', 'Prom Royalty'],
        'Ambitions Pack (child)': ['Little Athlete', 'Ruler of the Playground', 'Little Musician', 'Little Rascal', 'Best Friends Forever']
      }
    },
    {
      id: 'zw_life', name: 'ZoiWorks Desired Life Pack', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/mod/zoiworks-desired-life-pack',
      desc: { en: '21 new desired lives', fr: '21 nouvelles vies désirées' },
      lives: ['Life on the Streets', 'Life After Dark', 'Life of the Trickster', 'Life of Temptation', 'Life of the Champion', 'Life of the Occult', 'Life of Melancholy', 'Life of Chaos', 'Life of Leisure', 'Life of Perfection', 'Life of Indulgence', 'Life of the Dynasty', 'Life Off the Grid', 'Life of the Hustle', 'Life of the Socialite', 'Life of the Rock Star', 'Life of Old Money', 'Life of the Mad Genius', 'Life of the Survivalist', 'Life of Solitude', 'Life Online']
    },
    {
      id: 'zw_career', name: 'ZoiWorks Career Pack', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/mod/zoiworks-career-pack',
      desc: { en: '64 new careers', fr: '64 nouvelles carrières' },
      careers: [
        zwCareer('Doctor', 5, 'Junior Doctor', 'Hospital Director'), zwCareer('Nurse'), zwCareer('Paramedic'), zwCareer('Veterinarian'), zwCareer('Dentist'), zwCareer('Pharmacist'), zwCareer('Psychologist'),
        zwCareer('Chef'), zwCareer('Baker'), zwCareer('Bartender'), zwCareer('Club DJ'), zwCareer('Food Critic'),
        zwCareer('Actor', 5, 'Extra', 'Screen Legend'), zwCareer('Musician'), zwCareer('Comedian'), zwCareer('Fashion Designer'), zwCareer('Photographer'), zwCareer('Novelist'), zwCareer('Journalist'), zwCareer('Art Critic'), zwCareer('Tattoo Artist'),
        zwCareer('Mechanic'), zwCareer('Construction Worker'), zwCareer('Electrician'), zwCareer('Fisherman'), zwCareer('Delivery Driver'), zwCareer('Janitor'), zwCareer('Maid'), zwCareer('Gardener'),
        zwCareer('Banker'), zwCareer('Accountant'), zwCareer('Real Estate Agent'), zwCareer('Scientist'), zwCareer('Engineer'), zwCareer('Architect'), zwCareer('Civil Designer'), zwCareer('Interior Decorator'),
        zwCareer('Teacher'), zwCareer('Librarian'), zwCareer('Social Worker'), zwCareer('Hair Stylist'), zwCareer('Personal Trainer'), zwCareer('Firefighter'), zwCareer('Funeral Director'), zwCareer('Marine Biologist'),
        zwCareer('Judge', 5, 'Law Clerk', 'Chief Justice'), zwCareer('Private Investigator'),
        zwCareer('Pilot'), zwCareer('Flight Attendant'), zwCareer('Astronaut', 5, '', 'Space Program Director'), zwCareer('Secret Agent', 5, 'Rookie Operative', 'Director of Shadows'), zwCareer('Basketball Player'),
        zwCareer('Paparazzi'), zwCareer('Used Car Salesperson'), zwCareer('Repo Agent'), zwCareer('Debt Collector'), zwCareer('Mattress Tester', 1, 'Professional Sleeper'),
        ...['Barista', 'Babysitter', 'Lifeguard', 'Retail Clerk', 'Manual Laborer', 'Dive Instructor', 'Sports Mascot'].map(x => Object.assign(zwCareer(x, 1), { kind: 'part' }))
      ]
    },
    {
      id: 'zw_crime', name: 'ZoiWorks Organized Crime', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/script-mod/zoiworks-organized-crime',
      desc: { en: 'Crime organizations, crews, heists and turf wars', fr: 'Organisations criminelles, équipes, braquages et guerres de territoire' },
      chars: ['Stone Cold'], lives: ['Life of Crime', 'Life of the Outlaw'],
      goals: {
        oc_level: { i: 'crown', f: '#c9d3df', p: { n: 10 }, max: { n: 10 }, t: { en: 'Reach organization level {n}', fr: 'Atteindre le niveau {n} d’organisation' }, n: { en: 'Organization level', fr: 'Niveau d’organisation' } },
        oc_heist: { i: 'coin', f: '#ffe58f', p: { heist: 'bank' }, opts: { heist: [['corner store', 'Corner store', 'Supérette'], ['boutique', 'Boutique', 'Boutique'], ['bank', 'Bank', 'Banque']] },
          t: { en: 'Pull off the {heist} heist', fr: 'Réussir le braquage : {heist}' }, n: { en: 'Heist', fr: 'Braquage' } },
        oc_turf: { i: 'pin', f: '#ff9aa2', p: {}, t: { en: 'Win a turf war', fr: 'Gagner une guerre de territoire' }, n: { en: 'Turf war', fr: 'Guerre de territoire' } }
      }
    },
    {
      id: 'zw_love', name: 'ZoiWorks Love Stories', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/script-mod/zoiworks-love-stories',
      desc: { en: 'ZoiMatch dating app, dates and romance talks', fr: 'Appli de rencontre ZoiMatch, rendez-vous et conversations romantiques' },
      goals: {
        ls_match: { i: 'heart', f: '#ffb3c7', p: {}, t: { en: 'Get a match on ZoiMatch', fr: 'Obtenir un match sur ZoiMatch' }, n: { en: 'ZoiMatch match', fr: 'Match ZoiMatch' } },
        ls_dates: { i: 'flower', f: '#f7b6e8', p: { n: 3 }, t: { en: 'Go on {n} dates', fr: 'Aller à {n} rendez-vous' }, n: { en: 'Dates', fr: 'Rendez-vous' } },
        ls_official: { i: 'ring', f: '#d5b8ff', p: {}, t: { en: 'Make it official', fr: 'Officialiser la relation' }, n: { en: 'Make it official', fr: 'Officialiser' } }
      }
    },
    {
      id: 'aom', name: 'inZOI Age of Magic', by: 'Quinn’s Ideas', url: 'https://www.curseforge.com/inzoi/mods/inzoi-age-of-magic-witchcraft',
      desc: { en: 'Witches, spells, potions, covens and bloodlines', fr: 'Sorcières, sorts, potions, cercles et lignées' },
      skills: [{ id: 'QIWC_Spellcasting', en: 'Spellcasting' }, { id: 'QIWC_Alchemy', en: 'Alchemy' }, { id: 'QIWC_SupernaturalHistory', en: 'Supernatural History' }],
      ambitions: { 'Age of Magic': ['Arcane Mastery', 'Master Alchemist', 'Rise of the Supreme'] },
      ambIds: { 'Arcane Mastery': 'AOM_ArcaneMastery', 'Master Alchemist': 'AOM_MasterAlchemist', 'Rise of the Supreme': 'AOM_RiseOfTheSupreme' },
      goals: {
        aom_witch: { i: 'sparkle', f: '#d5b8ff', p: {}, t: { en: 'Become a witch', fr: 'Devenir sorcier·ère' }, n: { en: 'Witch', fr: 'Sorcellerie' } },
        aom_bloodline: { i: 'crown', f: '#cdb8ff', p: { line: 'Ancient Bloodline' }, opts: { line: [['Natural Witch', 'Sorcellerie naturelle'], ['Old Bloodline', 'Lignée ancienne'], ['Ancient Bloodline', 'Lignée millénaire']] },
          t: { en: 'Carry the magic of the family: {line}', fr: 'Porter la magie de la famille : {line}' }, n: { en: 'Magic bloodline', fr: 'Lignée magique' } },
        aom_coven: { i: 'people', f: '#b9c4ff', p: {}, t: { en: 'Found a coven', fr: 'Fonder un cercle de sorcellerie' }, n: { en: 'Coven founder', fr: 'Fondation d’un cercle' } }
      }
    },
    {
      id: 'zw_pets', name: 'ZoiWorks Pets', by: 'ZoiWorks', url: 'https://www.curseforge.com/inzoi/script-mod/zoiworks-pets',
      desc: { en: 'Dogs and cats you create, play, walk and feed', fr: 'Chiens et chats à créer, jouer, promener et nourrir' },
      goals: {
        zp_pets: { i: 'heart', f: '#ffcf9e', p: { n: 1 }, max: { n: 6 }, t: { en: 'Have {n} pets in the household', fr: 'Avoir {n} animaux dans le foyer' }, n: { en: 'Pets', fr: 'Animaux de compagnie' } },
        zp_train: { i: 'star', f: '#ffe58f', p: { skill: 'Tricks', n: 5 }, max: { n: 5 }, opts: { skill: [['Obedience', 'Obéissance'], ['House Training', 'Propreté'], ['Tricks', 'Tours']] },
          t: { en: 'Train a pet to {skill} level {n}', fr: 'Entraîner un animal : {skill} niveau {n}' }, n: { en: 'Pet training', fr: 'Dressage' } }
      }
    },
    {
      id: 'qfl', name: 'Quinn’s Farm Life', by: 'Quinn’s Ideas', url: 'https://www.curseforge.com/inzoi/mod/quinns-farm-life',
      desc: { en: 'Farm animals, pens, coops and stables', fr: 'Animaux de ferme, enclos, poulaillers et écuries' },
      goals: {
        qfl_animals: { i: 'house', f: '#b8e6c1', p: { n: 3 }, max: { n: 30 }, t: { en: 'Raise {n} farm animals at home', fr: 'Élever {n} animaux de ferme à la maison' }, n: { en: 'Farm animals', fr: 'Animaux de ferme' } },
        qfl_kind: { i: 'flower', f: '#d9f2c4', p: { animal: 'Cow' }, opts: { animal: [['Cow', 'Vache'], ['Chicken', 'Poule'], ['Pig', 'Cochon'], ['Horse', 'Cheval'], ['Sheep', 'Mouton'], ['Rabbit', 'Lapin']] },
          t: { en: 'Raise a farm animal: {animal}', fr: 'Élever un animal de ferme : {animal}' }, n: { en: 'Farm animal', fr: 'Animal de ferme' } }
      }
    },
    {
      id: 'carechart', name: 'CareChart', by: 'AlyKat', adult: true, url: 'https://www.nexusmods.com/inzoi/mods/1899',
      desc: { en: 'A patient portal on the phone: visits, care, therapy and recovery', fr: 'Un portail santé sur le téléphone : visites, soins, thérapie et rétablissement' },
      goals: {
        cc_clean: { i: 'heart', f: '#b8e6c1', p: {}, t: { en: 'Get a clean bill of health', fr: 'Obtenir un bilan de santé parfait' }, n: { en: 'Clean bill of health', fr: 'Bilan de santé' } },
        cc_give: { i: 'people', f: '#ffc6e0', p: {}, t: { en: 'Make a difference by giving back', fr: 'Faire la différence en donnant de son temps' }, n: { en: 'Giving back', fr: 'Engagement solidaire' } },
        cc_therapy: { i: 'note', f: '#a8dcf0', p: {}, t: { en: 'Feel better thanks to therapy', fr: 'Aller mieux grâce à la thérapie' }, n: { en: 'Therapy', fr: 'Thérapie' } },
        cc_recovery: { i: 'star', f: '#ffe58f', p: {}, t: { en: 'Reach a recovery milestone', fr: 'Franchir une étape de rétablissement' }, n: { en: 'Recovery', fr: 'Rétablissement' } }
      }
    },
    {
      id: 'velvet', name: 'VelvetZoi', by: 'VelvetZoi', adult: true, url: 'https://www.nexusmods.com/inzoi/mods/1804',
      desc: { en: 'Intimacy, escort and dancer careers (adult mod)', fr: 'Intimité, carrières d’escorte et de danse (mod pour adultes)' },
      chars: ['Seductive', 'Lustful', 'Prude'],
      charIds: { Seductive: 'VZ_Char_Seductive', Lustful: 'VZ_Char_Lustful', Prude: 'VZ_Char_Reserved' },
      skills: [{ id: 'VZ_Sex', en: 'Sex' }],
      ambitions: { 'Velvet': ['Velvet Muse', 'Pole Queen'] },
      ambIds: { 'Velvet Muse': 'VZ_Amb_VelvetMuse', 'Pole Queen': 'VZ_Amb_PoleQueen' },
      goals: {
        vz_trait: { i: 'sparkle', f: '#f7b6e8', p: { trait: 'Silver Tongue' }, opts: { trait: [['Escort', 'Escorte'], ['Silver Tongue', 'Langue d’argent'], ['Velvet Touch', 'Toucher de velours'], ['Seasoned Escort', 'Escorte expérimentée'], ['Insatiable', 'Insatiable'], ['Stripper', 'Strip-teaseuse'], ['Sex Legend', 'Légende du sexe']] },
          t: { en: 'Earn the {trait} trait', fr: 'Gagner le trait {trait}' }, n: { en: 'Velvet trait', fr: 'Trait de Velvet' } },
        vz_served: { i: 'people', f: '#ffc6e0', p: { n: 10 }, t: { en: 'Serve {n} clients', fr: 'Recevoir {n} clients' }, n: { en: 'Clients served', fr: 'Clients reçus' } },
        vz_earned: { i: 'coin', f: '#ffe58f', p: { amount: 5000 }, t: { en: 'Earn {amount} Meow with Velvet work', fr: 'Gagner {amount} Meow avec le travail de Velvet' }, n: { en: 'Velvet earnings', fr: 'Gains de Velvet' } }
      }
    }
  ];
})();
