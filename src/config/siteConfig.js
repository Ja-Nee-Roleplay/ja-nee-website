/**
 * JA-NEE RP SITE SETTINGS
 * Each heading below names the part of the website it controls.
 * Assets in src/assets are found recursively, including nested folders.
 */
const FESTIVE_POSES = 'assets/mascot/themes/festive/poses'

function festivePose(name, widthRatio, { flipX = false, targetPoint } = {}) {
  return {
    src: `${FESTIVE_POSES}/${name}.png`,
    widthRatio,
    flipX,
    ...(targetPoint ? { targetPoint } : {}),
  }
}

const siteConfig = {
  // PAGE TITLE, DESCRIPTION, FAVICON, AND SOCIAL PREVIEW
  general: {
    name: "Ja-Nee RP",
    title: "Ja-Nee RP | A city for your next story",
    description: "Discover Ja-Nee RP, explore the community, and find the details you need before joining.",
    locale: "en-ZA",
    themeColor: "#080C09",
    favicon: "assets/images/favicon.svg",
    openGraph: {
      title: "Ja-Nee RP | A city for your next story",
      description: "Discover Ja-Nee RP, explore the community, and find the details you need before joining.",
      image: "assets/images/hero-city.svg",
      type: "website"
    }
  },
  // LOGOS: paths can point to files anywhere inside src/assets
  branding: {
    logo: "assets/optimized/ja-nee-logo-2x.png",
    alternativeLogo: "",
    logoAlt: "Ja-Nee RP",
    logoHeight: 56,
    logoMaxWidth: 224,
    logoPosition: "center"
  },
  // COLOURS AND FONT FAMILIES
  theme: {
    ink: "#F6F5EE",
    inkSoft: "#D2D4D0",
    forest: "#165209",
    forestDeep: "#080D09",
    panel: "#121914",
    panelHover: "#1A231B",
    navSurface: "#080C09",
    footerSurface: "#060907",
    paper: "#080C09",
    paperWarm: "#0D130E",
    white: "#F6F5EE",
    muted: "#B8BCB9",
    mutedLight: "#D2D4D0",
    line: "#273129",
    lineDark: "#364239",
    gold: "#D8B66A",
    coral: "#C89D59",
    amber: "#E8CD7D",
    neutral: "#A6B0A4",
    bodyFont: "Montserrat, Arial, sans-serif",
    displayFont: "\"STIX Two Text\", Georgia, serif",
    monoFont: "SFMono-Regular, Consolas, Liberation Mono, monospace"
  },
  // LAYOUT, CORNERS, SPACING, GLASS, AND CSS OVERRIDES
  design: {
    layout: {
      pageMaxWidth: "1200px",
      pageGutter: "48px",
      pageMaxWidthTablet: "720px",
      pageGutterTablet: "28px",
      pageMaxWidthMobile: "560px",
      pageGutterMobile: "20px",
      pageGutterNarrow: "16px",
      navMaxWidth: "1320px",
      navGutter: "48px",
      navMaxWidthTablet: "720px",
      navGutterTablet: "40px",
      navGutterMobile: "28px",
      navGutterNarrow: "20px",
      navHeight: "68px",
      navHeightTablet: "64px",
      navHeightMobile: "60px",
      navOffsetTop: "14px",
      sectionMinHeight: "88svh",
      sectionMinHeightTablet: "0",
      sectionPadding: "clamp(92px, 10vw, 140px)",
      sectionPaddingTablet: "100px",
      sectionPaddingMobile: "82px",
      heroMinHeight: "max(760px, 100svh)",
      heroMinHeightTablet: "max(820px, 100svh)",
      heroMinHeightMobile: "max(900px, 100svh)",
      heroPaddingTop: "132px",
      heroPaddingBottom: "94px",
      heroPaddingTopTablet: "126px",
      heroPaddingTopMobile: "116px",
      heroPaddingBottomMobile: "100px",
      heroStatusOverlap: "52px",
      heroSceneCaptionBottom: "clamp(145px, 14vw, 170px)",
      scrollOffset: "92px",
      scrollOffsetMobile: "78px",
      sectionScrollMargin: "82px"
    },
    shape: {
      panelRadius: "28px",
      cardRadius: "20px",
      controlRadius: "14px",
      pillRadius: "999px"
    },
    surfaces: {
      glass: "rgba(13, 21, 15, .92)",
      darkGlass: "rgba(6, 10, 7, .9)",
      raisedGlass: "rgba(18, 28, 20, .9)",
      glassBlur: "12px",
      shadowSoft: "0 24px 76px rgba(0, 0, 0, .3), 0 12px 36px rgba(43, 138, 62, .22)",
      shadowCard: "0 20px 52px rgba(0, 0, 0, .36), 0 12px 38px rgba(43, 138, 62, .28)"
    },
    typography: {
      bodySize: "12px",
      bodyLargeSize: "14px",
      smallSize: "10px",
      navSize: "11px",
      buttonSize: "11px",
      heroSize: "clamp(68px, 7.4vw, 112px)",
      heroSizeTablet: "clamp(56px, 7.2vw, 72px)",
      heroSizeWideTablet: "clamp(62px, 7.8vw, 82px)",
      heroSizeMobile: "clamp(58px, 13.7vw, 83px)",
      sectionHeadingSize: "clamp(45px, 5.8vw, 76px)",
      sectionHeadingTablet: "clamp(48px, 7.3vw, 68px)",
      sectionHeadingMobile: "clamp(42px, 10.7vw, 62px)",
      cardTitleSize: "clamp(27px, 3.2vw, 38px)",
      lineHeight: "1.7",
      headingLetterSpacing: "-.045em"
    },
    effects: {
      hoverLift: "2px",
      fastTransition: "180ms",
      baseTransition: "220ms",
      heroGridOpacity: ".1"
    },
    cssOverrides: ""
  },
  // TOP NAVIGATION LABELS AND SECTION LINKS
  navigation: [
    {
      id: "home",
      label: "Home"
    },
    {
      id: "status",
      label: "Status"
    },
    {
      id: "about",
      label: "About"
    },
    {
      id: "features",
      label: "Features"
    },
    {
      id: "rules",
      label: "Rules"
    },
    {
      id: "faqs",
      label: "FAQs"
    },
    {
      id: "socials",
      label: "Socials"
    }
  ],
  // TOGGLE WHOLE PAGE SECTIONS ON OR OFF
  sections: {
    status: true,
    about: true,
    features: true,
    rules: true,
    faqs: true,
    socials: true,
    footer: true
  },
  // SMALL SHARED BUTTON, NAV, AND ACCESSIBILITY LABELS
  copy: {
    brand: {
      homeLabel: "Ja-Nee RP home",
      initials: "JN",
      name: "JA-NEE",
      descriptor: "ROLEPLAY"
    },
    navigation: {
      mainLabel: "Main navigation",
      sectionLabel: "Page sections",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      goToSection: "Go to {label} section",
      skipToContent: "Skip to content",
      joinLabel: "Join the community",
      detailsLabel: "Community details",
      inviteUnavailable: "Add an official HTTPS invite URL in siteConfig.js to enable direct access."
    },
    hero: {
      inviteUnavailable: "The community invite is unavailable right now.",
      sceneBrand: "JA-NEE RP",
      sceneTagline: "YOUR NEXT CHAPTER",
      sceneKicker: "A CITY OF STORIES",
      sceneTitle: [
        "There’s room",
        "for your story."
      ],
      scrollCue: "SCROLL TO EXPLORE",
      scrollCueAria: "Scroll to explore Ja-Nee RP"
    },
    launch: {
      eyebrow: "JA-NEE RP / OPENING SOON",
      countdownAria: "Time remaining until the server launch",
      timerOnlyAria: "Countdown until the server opens",
      discordLabel: "Join the Discord community",
      discordAria: "Open the Ja-Nee RP Discord invite in a new tab",
      units: {
        days: "DAYS",
        hours: "HOURS",
        minutes: "MINUTES",
        seconds: "SECONDS"
      }
    },
    mascot: {
      roast: [
        "One marshmallow, coming right up.",
        "Getting that just right.",
        "A tiny campfire break.",
        "Campfire chef on duty!",
        "Careful. This one's almost perfect.",
        "A snack for the road."
      ],
      point: [
        "This looks like a good next stop.",
        "Found something for you.",
        "That one caught my eye.",
        "Psst! Have a look over there.",
        "I think you will like this one.",
        "Your next stop is right here!"
      ],
      wave: [
        "Oh, hi there.",
        "Just passing through.",
        "Taking a little look around.",
        "Good to see you, friend!",
        "Welcome to the neighborhood.",
        "I was hoping you would stop by."
      ],
      inspect: [
        "Hmm. Looking good so far.",
        "Just checking the details.",
        "I like this little corner.",
        "Quality check: looking sharp.",
        "Everything is in its right place.",
        "A fine little detail, that."
      ],
      dance: [
        "A little celebration never hurts.",
        "I call this the city shuffle!",
        "One step closer to opening day.",
        "The soundtrack is in my head.",
        "Dance break. You are welcome.",
        "I have been practicing that move."
      ],
      salute: [
        "Reporting for roleplay duty!",
        "At your service, boss.",
        "The city is in good hands.",
        "A salute to your next story.",
        "Standing by and looking sharp.",
        "Ready when you are."
      ],
      stretch: [
        "Long patrol. Quick stretch.",
        "Gotta stay limber out here.",
        "That feels much better.",
        "Warming up for the big day.",
        "Stretch break complete!",
        "These pixel legs need a moment."
      ],
      nap: [
        "Just resting my eyes for a sec.",
        "Wake me when the city opens.",
        "Tiny break. Big dreams.",
        "I can nap with one eye open.",
        "Saving my energy for launch day.",
        "Five more minutes... maybe."
      ],
      think: [
        "What story should we tell first?",
        "I have a plan. Almost.",
        "Hmm... the plot thickens.",
        "Thinking cap: activated.",
        "There is an idea in here somewhere.",
        "This calls for a dramatic pause."
      ],
      cheer: [
        "You made it! That deserves a cheer.",
        "The city is better with you here!",
        "Big things are on the way!",
        "Here is to your next chapter!",
        "You are going to fit right in.",
        "Let us make this a story to tell."
      ],
      read: [
        "Checking the latest city notes.",
        "Every good story starts somewhere.",
        "Just brushing up on the details.",
        "One more page, then I patrol.",
        "The lore is getting interesting.",
        "I should really get a bookmark."
      ],
      thumbsUp: [
        "You have got this!",
        "Looking good from here!",
        "That deserves a thumbs up.",
        "You are doing great, friend.",
        "Solid choice. I approve.",
        "A little encouragement for you!"
      ],
      thumbsDown: [
        "Wait, I think we missed something.",
        "Not quite, but no stress.",
        "Let us take another look.",
        "Something feels a little off.",
        "Back to the drawing board?",
        "I would tweak that one thing."
      ],
      sit: [
        "I am taking five.",
        "Mind if I sit a while?",
        "Good view from this seat.",
        "Rest stop reached.",
        "This spot will do nicely.",
        "A tiny break before the next story."
      ],
      lean: [
        "Just leaning on the job.",
        "A quiet corner suits me.",
        "Keeping watch over the city.",
        "All clear from this side.",
        "Taking in the view.",
        "I will be right here if you need me."
      ],
      crossArms: [
        "All right, what is the plan?",
        "Waiting for the next chapter.",
        "I can stand here all day.",
        "I will keep an eye on things.",
        "Your move, city.",
        "Looking serious. Feeling friendly."
      ],
      shrug: [
        "Could go either way.",
        "Your story, your call.",
        "No pressure, friend.",
        "I did my best.",
        "That is a mystery for another day.",
        "I am just the mascot around here."
      ],
      laugh: [
        "Okay, that got me.",
        "I have heard worse jokes.",
        "Still laughing over here.",
        "That was a good one!",
        "Somebody tell me another.",
        "Ha! I needed that."
      ],
      flex: [
        "Been hitting the pixel gym.",
        "Strong enough for one more story.",
        "Not bad for a tiny guy.",
        "Built for the city.",
        "Nailed the workout.",
        "These pixels are pure muscle."
      ],
      talk: [
        "Quick question for you.",
        "Got a second?",
        "I have a thought.",
        "Let me tell you about the city.",
        "Could this be the start?",
        "Every great story starts with hello."
      ],
      facepalm: [
        "I walked into that one.",
        "Well, that could have gone better.",
        "Oh no. What did I miss?",
        "I may have made a tiny mistake.",
        "We can pretend that did not happen.",
        "That was not my finest moment."
      ],
      sleep: [
        "Wake me when the city opens.",
        "Saving my energy for launch day.",
        "Five more minutes... maybe.",
        "Tiny nap. Big dreams.",
        "I can nap with one eye open.",
        "Even mascots need a quick recharge."
      ],
      sitByFire: [
        "Keeping the little fire company.",
        "Evening stories by the fire.",
        "This is a nice place to pause.",
        "The city is almost ready.",
        "Warm up before you head in.",
        "I brought snacks. Well, one marshmallow."
      ]
    },
    status: {
      heading: "FIVEM SERVER STATUS",
      buttonLabel: "CITY STATUS",
      serverName: "JA-NEE RP",
      noUpdate: "No status update yet",
      updatedPrefix: "Updated",
      waiting: "Checking the city status.",
      connectionInstruction: "In FiveM, press F8, then enter:",
      connectionCopyLabel: "Copy F8 command",
      connectionCopiedLabel: "Command copied",
      connectionCopyUnavailable: "Select the command above and copy it manually.",
      connectionLinkLabel: "Join Ja-Nee RP",
      stateMessages: {
        online: "The city is online and ready for you.",
        offline: "The city is currently experiencing loadshedding. Check the Discord server for status updates.",
        restarting: "The city is restarting. Check the Discord server for updates.",
        maintenance: "The city is being worked on. Check the Discord server for updates.",
        unknown: "We can't confirm the city status right now. Check the Discord server for updates."
      },
      notConnected: "City status updates are not available right now.",
      checking: "Checking the city status...",
      timedOut: "We can't check the city status right now. Check the Discord server for updates.",
      unreachable: "We can't check the city status right now. Check the Discord server for updates.",
      unsupportedResponse: "City status is temporarily unavailable. Check the Discord server for updates.",
      playersSuffix: "PLAYERS ONLINE",
      playerCapacitySuffix: "TOTAL SLOTS",
      online: "ONLINE",
      offline: "OFFLINE",
      restarting: "RESTARTING",
      maintenance: "MAINTENANCE",
      unknown: "UNKNOWN",
      checkLink: "Check FiveM server status"
    },
    about: {
      artStamp: "STORY / PLACE / PEOPLE",
      artCoordinate: "JA-NEE RP · 01",
      storyNote: "Every story starts somewhere.",
      communityHeading: "The community",
      philosophyHeading: "Our philosophy",
      expectationsHeading: "What to expect"
    },
    features: {
      sideLabel: [
        "YOUR STORY",
        "SETS THE PACE"
      ],
      exampleLabel: "EXAMPLE COPY",
      footnote: "Every good story is better when it’s made together."
    },
    rules: {
      asideKicker: "THE COMMUNITY GUIDE",
      asideDescription: "Choose a chapter to explore.",
      tabsLabel: "Rule categories",
      fullRulesLabel: "Read the complete rules",
      fullRulesAria: "Open the complete Ja-Nee RP rulebook in a new tab",
      footerNote: [
        "RULES CAN CHANGE",
        "CHECK OFFICIAL UPDATES"
      ],
      panelEyebrow: "JA-NEE RP / COMMUNITY GUIDE",
      defaultCategory: "Rules",
      itemCountSuffix: "ITEMS",
      emptyState: "No rules are listed in this chapter yet.",
      emptyStateHint: "Add official entries in siteConfig.js."
    },
    faqs: {
      allCategory: "All questions",
      filterLabel: "Filter questions by topic",
      statusNote: "SOME DETAILS ARE STILL BEING PREPARED",
      emptyState: "No questions in this topic yet.",
      emptyStateHint: "Add one in the FAQ list in siteConfig.js."
    },
    common: {
      warningPrefix: "WARNING:"
    },
    footer: {
      exploreLabel: "EXPLORE",
      connectLabel: "CONNECT",
      staffLabel: "STAFF TEAM",
      discordLink: "Discord community",
      socialsLink: "Explore social channels",
      editionName: "JA-NEE RP",
      editionLabel: "COMMUNITY / ROLEPLAY",
      copyrightSuffix: "All rights reserved."
    },
    update: {
      available: "A newer Ja-Nee RP website is available.",
      refresh: "Refresh page",
      dismiss: "Dismiss update notice"
    }
  },
  // HERO HEADLINE, INTRODUCTION, AND BUTTONS
  hero: {
    eyebrow: "JA-NEE ROLEPLAY  /  YOUR NEXT CHAPTER",
    titleLines: [
      "Find your place",
      "in the story."
    ],
    tagline: "Make yourself at home.",
    description: "Meet the Ja-Nee RP community, take a look around, and discover where your next chapter could lead.",
    primaryLabel: "Meet the community",
    secondaryLabel: "Take a look around",
    imageAlt: "Illustrated city skyline at dusk",
    showScrollCue: true
  },
  // LIVE SERVER STATUS CHAPTER, SHOWN DIRECTLY AFTER THE HOMEPAGE
  statusSection: {
    index: "02",
    eyebrow: "LIVE FROM THE CITY",
    title: "The city, at a glance.",
    description: "Check the live FiveM connection before you head into the next chapter.",
    linkLabel: "View live server details",
    glow: {
      online: "rgba(91, 184, 112, .24)",
      offline: "rgba(237, 77, 68, .32)",
      restarting: "rgba(222, 164, 75, .23)",
      maintenance: "rgba(183, 149, 91, .2)",
      unknown: "rgba(216, 182, 106, .2)"
    }
  },
  // ABOUT SECTION COPY AND IMAGE
  about: {
    index: "03",
    eyebrow: "ABOUT JA-NEE",
    title: "A place for the stories you bring.",
    introduction: "Ja-Nee RP is a roleplay community with room for new characters, unexpected turns, and stories made together.",
    community: "Every person arrives with a point of view. The best scenes leave space for others to shape what happens next.",
    philosophy: "Bring intention to your character, curiosity to each scene, and respect for the people sharing the world.",
    expectations: "A thoughtful start begins by reading the community guidance and arriving ready to share the scene.",
    experience: "Your next chapter could start with one introduction, one conversation, or a decision you did not plan to make.",
    starterCopy: true,
    image: "assets/images/story-map.svg",
    imageAlt: "Abstract illustrated map of a city with connected story paths"
  },
  // FEATURES SECTION HEADING AND INTRODUCTION
  featureSection: {
    index: "04",
    eyebrow: "THE JA-NEE EXPERIENCE",
    title: "What could your story hold?",
    description: "A few small things that make a shared story feel worth coming back to."
  },
  // FEATURE CARDS AND THEIR IMAGE PATHS
  features: [
    {
      number: "01",
      title: "Start with a hello.",
      description: "A story can begin with an introduction, a first scene, or a simple idea.",
      category: "MEET THE COMMUNITY",
      accent: "gold",
      icon: "spark",
      image: "",
      accentColor: "",
      isExample: false
    },
    {
      number: "02",
      title: "Make the city yours.",
      description: "Bring a point of view, find your rhythm, and see where your character might go next.",
      category: "YOUR STORY",
      accent: "gold",
      icon: "pin",
      image: "",
      accentColor: "",
      isExample: false
    },
    {
      number: "03",
      title: "Leave room for others.",
      description: "The most memorable moments take shape when everyone has space to contribute.",
      category: "PLAY TOGETHER",
      accent: "gold",
      icon: "arrow",
      image: "",
      accentColor: "",
      isExample: false
    },
    {
      number: "04",
      title: "Let the story grow.",
      description: "Good roleplay unfolds one thoughtful scene at a time, with room for the unexpected.",
      category: "ONE SCENE AT A TIME",
      accent: "gold",
      icon: "spark",
      image: "",
      accentColor: "",
      isExample: false
    }
  ],
  // RULES INTRODUCTION, CATEGORIES, AND RULE TEXT
  rules: {
    index: "05",
    eyebrow: "BEFORE YOU PLAY",
    title: "A good scene starts with shared ground.",
    description: "A little shared understanding makes it easier for everyone to settle in and enjoy the story.",
    starterNotice: "",
    // Add a PDF or document path here, e.g. assets/rules/Ja-Nee-RP-Rulebook.pdf.
    // Files in src/assets work from nested folders; public/assets paths work too.
    documentUrl: "assets/rules/JA•NEE RP OFFICAL SERVER RULES.pdf",
    categories: [
      {
        id: "general",
        label: "GENERAL",
        rules: [
          {
            title: "RESPECT EVERYONE",
            description: "Treat everyone with respect, both in and outside the city",
            note: "Discrimination, racism, sexism, harassment, hate speech and targeted bullying will not be tolerated",
            warning: ""
          },
          {
            title: "COMMON SENSE",
            description: "Not every possible situation will have its own rule",
            note: "If something is clearly unfair, disruptive or intended to ruin another person's experience, don't do it.",
            warning: ""
          },
          {
            title: "CHEATING & THIRD-PARTY SOFTWARE",
            description: "Any use of cheats, hacks, mod menus, scripts or third-party software that provides an unfair advantage is strictly prohibited.",
            note: "If you are found using these software, you will get permanently banned",
            warning: ""
          }
        ]
      },
      {
        id: "roleplay",
        label: "ROLEPLAY",
        rules: [
          {
            title: "STAY IN CHARACTER (IC)",
            description: "Once you fly into city, you are expected to remain in character",
            note: "Avoid discussing Discord conversations, staff matters or other out-of-character information during roleplay"
          },
          {
            title: "METAGAMING",
            description: "Using info your character has not obtained through roleplay is considered metagaming.",
            note: "Examples: Watching someone's stream to find their location, using Discord to locate other players, etc."
          },
          {
            title: "POWERGAMING",
            description: "Forcing actions or situations onto another player without giving them a reasonable opportunity to respond is NOT allowed.",
            note: "Examples: Performing unrealistic actions that would not be possible in real life, abusing game mechanics to gain an unfair advantage."
          }
        ]
      },
      {
        id: "crime",
        label: "CRIME & ILLEGAL ACTIVITIES",
        rules: [
          {
            title: "VALID INITIATION",
            description: "Criminal activities must have a reasonable roleplay initiation.",
            note: "You cannot simply shoot someone because you feel like it."
          },
          {
            title: "ROBBERIES",
            description: "Robberies must involve proper roleplay.",
            note: "Give the other party an opportunity to respond and don't use robberies as an excuse to randomly kill players."
          },
          {
            title: "REVENGE KILLING",
            description: "You may not return to kill someone simply because they killed you previously.",
            note: "Your character must have a valid reason and must follow the New Life Rule"
          }
          
        ]
      }
    ]
  },
  // FREQUENTLY ASKED QUESTIONS AND ANSWERS
  faqs: [
    {
      category: "Getting started",
      question: "How do I join Ja-Nee RP?",
      answer: "Join our Discord Server through this website, fill in an application and get started"
    },
    {
      category: "Getting started",
      question: "What do I need to play?",
      answer: "**A legitimate copy of GTA V, a quad-core CPU, 4–8 GB RAM (16 GB recommended), a 1–2 GB GPU, and 110–133 GB of storage for GTA V and FiveM.**"
    },
    {
      category: "The community",
      question: "Where can I read the rules?",
      answer: "You can read the rules both in the Discord server and on this website, by clicking on the link in the previous section"
    },
    {
      category: "The community",
      question: "How can I contact staff?",
      answer: "Open a support ticket in the Discord server"
    },
    {
      category: "The community",
      question: "What if the server is restarting or under maintenance?",
      answer: "Unfortunately the server may restart or be under maintenance from time to time, but you can always check the status here, on discord, and on the announcements channel on Discord"
    }
  ],
  // FAQ SECTION HEADING AND INTRODUCTION
  faqSection: {
    index: "06",
    eyebrow: "QUICK ANSWERS",
    title: "Before you step inside.",
    description: "A few quick answers to make the first steps feel simple."
  },
  // SOCIALS SECTION HEADING AND EMPTY-STATE MESSAGES
  socialsSection: {
    index: "07",
    eyebrow: "FOLLOW THE STORY",
    title: "Find Ja-Nee out there.",
    description: "Choose a channel below to follow Ja-Nee RP around the web.",
    emptyTitle: "Your community, around the web.",
    emptyDescription: "No social links have been added yet.",
    emptyIndex: "SOCIALS / 00"
  },
  // OFFICIAL DISCORD INVITE URL
  discord: {
    inviteUrl: "https://discord.gg/jKx5JRHE86"
  },
  // SOCIAL PROFILE LINKS AND CARD DETAILS
  socials: [
    {
      name: "TikTok",
      icon: "tiktok",
      url: "https://www.tiktok.com/@janeerp",
      image: "",
      description: "Short clips and moments from the city.",
      color: "#D4AF37"
    },
    {
      name: "YouTube",
      icon: "youtube",
      url: "",
      image: "",
      description: "Videos, highlights, and community stories.",
      color: "#ff8668"
    },
    {
      name: "Instagram",
      icon: "instagram",
      url: "",
      image: "",
      description: "Scenes and updates from Ja-Nee RP.",
      color: "#e4a78e"
    },
    {
      name: "Facebook",
      icon: "facebook",
      url: "",
      image: "",
      description: "News and community updates.",
      color: "#9ebcde"
    }
  ],
  // FOOTER STAFF PROFILES AND AVATAR PATHS
  staffTeam: {
    enabled: true,
    members: [
      {
        name: "Sakkie de Kok • Owner",
        avatar: "assets/optimized/sakkie-avatar-400.jpg"
      },
      {
        name: "Meyer Hunter • Co-Owner",
        avatar: "assets/optimized/meyer-avatar-400.jpg"
      },
      {
        name: "Rico Moretti • Co-Owner",
        avatar: "assets/staff/rico.png"
      },
      {
        name: "Eddie Rose • Admin",
        avatar: "assets/staff/eddie.png"
      }
    ]
  },
  // FULL-SCREEN LAUNCH ANNOUNCEMENT AND COUNTDOWN
  launch: {
    // Replace this file to change only the launch-screen logo. Leave blank to follow branding.logo.
    logo: "src/assets/logos/Ja-Nee Festive Logo.png",
    logoAlt: "",
    logoHeight: 72,
    logoMaxWidth: 280,
    // Leave false while editing. Set true when the launch screen is ready to publish.
    enabled: true,
    // Choose "timer" (timer only), "message" (message only), or "both" (message + timer).
    mode: "message",
    // Use any future ISO date/time; +02:00 is South African local time. A few minutes ahead is fine for testing.
    // TEMPORARY TEST VALUE: 2026-11-26T03:10:00+02:00. Replace before the real launch.
    launchAt: "",
    // Candle begins shrinking during this many final minutes before launch.
    candleBurnMinutes: 15,
    title: "A new chapter is on the horizon.",
    message: "We’re getting the city ready. We’ll open the doors soon.",
    // Leave blank to use discord.inviteUrl. The link is hidden when that URL is not valid.
    discordUrl: "https://discord.gg/jKx5JRHE86",
    showDiscordLink: true,
    // Add { label: "Rules", url: "https://..." } entries for optional links beside Discord.
    // Leave empty to show only the Discord link.
    links: [{ label: "TikTok", url: "https://www.tiktok.com/@janeerp"}]
  },
  // PIXEL MASCOT: OCCASIONAL SITE VISITS AND SMALL INTERACTIONS
  mascot: {
    enabled: true,
    // "original" uses the image set below. Add seasonal keys to appearanceModes and select one here.
    appearance: "festive",
    appearanceModes: {
      festive: {
        label: "Festive",
        frontSprite: festivePose('cross-arms', 0.6214),
        // Use a prop-free pose while moving; reserve the marshmallow stick for roasting.
        walkingLeftSprite: festivePose('cross-arms', 0.6214),
        walkingRightSprite: festivePose('cross-arms', 0.6214),
        actionSprites: {
          wave: festivePose('wave', 0.7554),
          roast: festivePose('staff', 0.9169, { targetPoint: { x: 0.92, y: 0.28 } }),
          pointLeft: festivePose('point-left', 0.7835, { targetPoint: { x: 0.025, y: 0.45 } }),
          pointRight: festivePose('point-right', 0.7287, { targetPoint: { x: 0.98, y: 0.43 } }),
          thumbsUp: festivePose('thumbs-up', 0.6453),
          thumbsDown: festivePose('shrug', 0.7303),
          sit: festivePose('sit', 0.6484),
          lean: festivePose('lean', 0.7129),
          crossArms: festivePose('cross-arms', 0.6214),
          dance: festivePose('dance', 0.7353),
          cheer: festivePose('cheer', 0.7282),
          shrug: festivePose('shrug', 0.7303),
          laugh: festivePose('laugh', 0.7702),
          flex: festivePose('flex', 0.6981),
          talk: festivePose('talk', 0.7233),
          facepalm: festivePose('facepalm', 0.6483),
          sleep: festivePose('sleep', 0.7815),
          sitByFire: festivePose('sit-by-fire', 0.9014),
          inspect: festivePose('inspect', 0.7170),
          salute: festivePose('wave', 0.7554),
          stretch: festivePose('cheer', 0.7282),
          nap: festivePose('sleep', 0.7815),
        },
      },
      // Example: add halloween or easter here with frontSprite, walking images, and actionSprites.
    },
    // Original images remain the fallback when an appearance does not define a pose.
    frontSprite: "assets/mascot/ja-nee-front.png",
    walkingLeftSprite: "assets/mascot/ja-nee-left.png",
    walkingRightSprite: "assets/mascot/ja-nee-right.png",
    // Transparent pose cutouts from the supplied emote sheet. Width ratios preserve each pose.
    actionSprites: {
      wave: { src: "assets/mascot/emotes/wave.png", widthRatio: 0.776 },
      roast: { src: "assets/mascot/emotes/marshmallow.png", widthRatio: 0.911, targetPoint: { x: 0.14, y: 0.30 } },
      pointLeft: { src: "assets/mascot/emotes/point-left.png", widthRatio: 0.776, targetPoint: { x: 0.025, y: 0.45 } },
      pointRight: { src: "assets/mascot/emotes/point-right.png", widthRatio: 0.769, targetPoint: { x: 0.98, y: 0.43 } },
      thumbsUp: { src: "assets/mascot/emotes/thumbs-up.png", widthRatio: 0.588 },
      thumbsDown: { src: "assets/mascot/emotes/thumbs-down.png", widthRatio: 0.668 },
      sit: { src: "assets/mascot/emotes/sit.png", widthRatio: 0.622 },
      lean: { src: "assets/mascot/emotes/lean.png", widthRatio: 0.700 },
      crossArms: { src: "assets/mascot/emotes/cross-arms.png", widthRatio: 0.578 },
      dance: { src: "assets/mascot/emotes/dance.png", widthRatio: 0.887 },
      cheer: { src: "assets/mascot/emotes/cheer.png", widthRatio: 0.778 },
      shrug: { src: "assets/mascot/emotes/shrug.png", widthRatio: 0.790 },
      laugh: { src: "assets/mascot/emotes/laugh.png", widthRatio: 0.785 },
      flex: { src: "assets/mascot/emotes/flex.png", widthRatio: 0.849 },
      talk: { src: "assets/mascot/emotes/talk.png", widthRatio: 0.821 },
      facepalm: { src: "assets/mascot/emotes/facepalm.png", widthRatio: 0.825 },
      sleep: { src: "assets/mascot/emotes/sleep.png", widthRatio: 0.749 },
      sitByFire: { src: "assets/mascot/emotes/sit-by-fire.png", widthRatio: 0.912 }
    },
    desktopHeight: 142,
    mobileHeight: 106,
    firstVisitDelayMinMs: 12000,
    firstVisitDelayMaxMs: 20000,
    returnDelayMinMs: 70000,
    returnDelayMaxMs: 110000,
    walkDurationMs: 2700,
    stayDurationMinMs: 4200,
    stayDurationMaxMs: 6800,
    roastMarshmallowEnabled: true,
    roastMarshmallowWeight: 30,
    pointAtLinksEnabled: true,
    pointAtLinksWeight: 42,
    waveEnabled: true,
    waveWeight: 16,
    inspectEnabled: true,
    inspectWeight: 12,
    danceEnabled: true,
    danceWeight: 12,
    saluteEnabled: true,
    saluteWeight: 8,
    stretchEnabled: true,
    stretchWeight: 8,
    napEnabled: true,
    napWeight: 5,
    thinkEnabled: true,
    thinkWeight: 9,
    cheerEnabled: true,
    cheerWeight: 9,
    readEnabled: true,
    readWeight: 7,
    thumbsUpEnabled: true,
    thumbsUpWeight: 9,
    thumbsDownEnabled: true,
    thumbsDownWeight: 3,
    sitEnabled: true,
    sitWeight: 7,
    leanEnabled: true,
    leanWeight: 6,
    crossArmsEnabled: true,
    crossArmsWeight: 6,
    shrugEnabled: true,
    shrugWeight: 6,
    laughEnabled: true,
    laughWeight: 6,
    flexEnabled: true,
    flexWeight: 5,
    talkEnabled: true,
    talkWeight: 5,
    facepalmEnabled: true,
    facepalmWeight: 3,
    sleepEnabled: true,
    sleepWeight: 3,
    sitByFireEnabled: true,
    sitByFireWeight: 6,
    respectReducedMotion: false
  },
  // SITE-WIDE SEASONAL EFFECTS
  seasonal: {
    snow: {
      // Snow remains visible and falling regardless of the visitor's reduced-motion preference.
      enabled: true
    }
  },
  // LIVE UPDATE CHECKS (cPanel still needs a successful GitHub deploy first)
  updates: {
    enabled: true,
    // Visitors are prompted to refresh within this interval after a new build is published.
    checkIntervalMs: 15000
  },
  // SITE-WIDE CLICK SOUNDS. Volumes range from 0 (silent) to 1 (full volume).
  audio: {
    enabled: true,
    interfaceClicksEnabled: true,
    interfaceClickVolume: 0.04,
    countdownClicksEnabled: true,
    countdownClickVolume: 0.07,
    mascotCuesEnabled: true,
    mascotCueVolume: 0.025
  },
  // FIVEM STATUS CONNECTION SETTINGS
  fivem: {
    serverIp: '102.209.116.70',
    serverPort: 21357,
    // Public CFX join code; the relay checks the listing over HTTPS before trying the direct endpoint.
    cfxJoinCode: '4gbdm99',
    cfxApiBaseUrl: 'https://frontend.cfx-services.net/api/servers/single/',
    // Relative path keeps status working at both the domain root and backup subfolder.
    statusApiEndpoint: 'api/fivem-status.php',
    directEndpointPath: '/dynamic.json',
    refreshIntervalMs: 15000,
    timeoutMs: 7000,
    showPlayerCount: true,
  },
  // SECTION BACKGROUNDS, CROPPING, AND OVERLAYS
  images: {
    hero: {
      src: "assets/images/background_img.png",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      // Replace this path with any image in src/assets (including nested folders) for a custom home backdrop.
      // The page applies this blur and the green edge glow automatically.
      overlayColor: "#080B09",
      overlayOpacity: 0.34,
      imageOpacity: 0.78,
      gradient: "radial-gradient(ellipse at 50% 48%, rgba(13, 42, 18, .14) 0%, rgba(8, 12, 9, .5) 57%, rgba(5, 8, 6, .88) 100%)",
      blur: 5
    },
    about: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.08,
      gradient: "",
      blur: 0
    },
    features: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.22,
      gradient: "",
      blur: 0
    },
    rules: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.08,
      gradient: "",
      blur: 0
    },
    faqs: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.08,
      gradient: "",
      blur: 0
    },
    socials: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.08,
      gradient: "",
      blur: 0
    },
    footer: {
      src: "",
      position: "center",
      size: "cover",
      repeat: "no-repeat",
      overlayColor: "#080C09",
      overlayOpacity: 0.1,
      gradient: "",
      blur: 0
    }
  },
  // CUSTOM CURSOR FILES, SIZE, AND HOTSPOTS
  cursor: {
    enabled: true,
    defaultImage: "assets/cursors/ja-nee-default.png",
    pointerImage: "assets/cursors/ja-nee-hover.png",
    textImage: "assets/cursors/ja-nee-text.png",
    interactionImage: "assets/cursors/ja-nee-link.png",
    // Size is in CSS pixels. The 160×160 cursor artwork supplies 4× source detail at this size.
    width: 40,
    height: 40,
    hotspotX: 6,
    hotspotY: 5,
    hotspots: {
      default: {
        x: 6,
        y: 5
      },
      pointer: {
        x: 6,
        y: 5
      },
      text: {
        x: 16,
        y: 20
      },
      interaction: {
        x: 15,
        y: 4
      }
    },
    animate: false
  },
  // MOTION AND REVEAL EFFECTS
  animations: {
    enabled: true,
    speed: 1,
    scrollReveal: true,
    revealDistance: 18,
    parallax: false,
    hoverEffects: true
  },
  // FOOTER DESCRIPTION, COPYRIGHT, AND LINKS
  footer: {
    description: "A place for the stories you bring.",
    copyrightName: "Ja-Nee RP",
    copyrightSymbol: "©",
    copyrightYear: "2026",
    backToTopLabel: "Back to top",
    statusLinkEnabled: true
  }
}

export default siteConfig
