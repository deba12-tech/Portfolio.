export type Project = { name:string; slug:string; description:string; longDescription:string; tech:string[]; githubUrl:string; demoUrl?:string; downloadUrl?:string; featured:boolean; category:string; image:string; imageAlt:string; sourceLabel:string; features:string[]; architecture:string; technicalNotes:{title:string;text:string}[]; milestone?:{value:string;label:string} };

export const projects: Project[] = [
  {
    "name": "UrbanPulse",
    "slug": "urbanpulse",
    "description": "Environmental intelligence and forecasting across Siliguri, Malda and Kolkata.",
    "longDescription": "A reproducible research dashboard examining air quality, weather, station coverage and road geography using real monitoring datasets. The verified study includes 278,419 cleaned station-hour records from nine WBPCB stations and independently evaluated short-horizon forecasts. Research use only: estimates are not an official AQI or health advisory.",
    "tech": [
      "Python",
      "pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost",
      "Prophet",
      "Streamlit",
      "Plotly",
      "GeoPandas"
    ],
    "githubUrl": "https://github.com/deba12-tech/urbanpulse",
    "demoUrl": "https://urbanpulse-nmjxwfgkav4dvdjtf4nyke.streamlit.app/",
    "featured": true,
    "category": "Data science / forecasting",
    "image": "/projects/urbanpulse.webp",
    "imageAlt": "Actual UrbanPulse research dashboard",
    "sourceLabel": "Repository research dashboard capture",
    "features": [
      "Air quality and city comparisons",
      "Forecast evaluation and data provenance",
      "Three West Bengal cities, nine monitoring stations"
    ],
    "architecture": "Public observation files → cleaned station-hour series → chronological model evaluation → Streamlit field atlas.",
    "technicalNotes": [
      {
        "title": "Data engineering",
        "text": "Normalized provider timestamps to IST, deduplicated by station and hour, retained missingness and recorded dataset provenance."
      },
      {
        "title": "Machine learning",
        "text": "Built lag and rolling features; fit preprocessing only on chronological training windows; evaluated short-horizon models against baselines without leakage."
      },
      {
        "title": "Geospatial visualization",
        "text": "Mapped observed stations and OSM road geometry with GeoPandas and Plotly, explicitly separating mapped infrastructure from live traffic."
      }
    ]
  },
  {
    "name": "CohortGuard",
    "slug": "cohortguard",
    "description": "Privacy-preserving clinical cohort research on synthetic clinical data.",
    "longDescription": "Created for the Dumroo Hackathon. Normalizes four clinical CSVs into a local SQLite store and answers aggregate research questions without exposing individual records. A stateful cohort partition guard detects unsafe differencing attempts, and a source-provenance seal distinguishes supplied and replacement datasets. The portfolio preview uses only a small synthetic test fixture.",
    "tech": [
      "Python",
      "SQLite",
      "SQL",
      "HTTP server",
      "HTML/CSS",
      "JavaScript",
      "unittest"
    ],
    "githubUrl": "https://github.com/deba12-tech/CohortGuard",
    "featured": true,
    "category": "Clinical data / privacy",
    "image": "/projects/cohortguard.webp",
    "imageAlt": "CohortGuard local research dashboard using synthetic test data",
    "sourceLabel": "Local synthetic-fixture demo",
    "features": [
      "Aggregate-only cohort queries",
      "Pseudonymization and privacy safeguards",
      "Stateful differencing checks and provenance"
    ],
    "architecture": "Four synthetic clinical CSVs → validated local SQLite pipeline → guarded aggregate queries → private research dashboard.",
    "technicalNotes": [
      {
        "title": "Relational data modelling",
        "text": "Normalized heterogeneous patient, condition, medication and observation records into linked tables with private deterministic pseudonyms."
      },
      {
        "title": "Privacy by design",
        "text": "Enforced minimum cohort sizes and stateful differencing checks; separate provenance and key material from any public aggregate output."
      },
      {
        "title": "Verification",
        "text": "Designed adversarial synthetic fixtures, duplicate and date-boundary tests, and a documented reproducible build/check pipeline."
      }
    ]
  },
  {
    "name": "AnumatiOne",
    "slug": "anumatione",
    "description": "A civic-tech workspace for preparing Indian government licence and registration applications.",
    "longDescription": "Reuses applicant and business information across selected trade licence, FSSAI and GST preparation workflows. Includes document tools, an encrypted local wallet, renewal tracking, a browser autofill extension and Supabase authentication. It is an independent preparation tool; applications, identity verification and approvals remain with official authorities.",
    "tech": [
      "JavaScript",
      "HTML/CSS",
      "Supabase Auth",
      "PostgreSQL",
      "Row-level security",
      "Web Crypto",
      "IndexedDB",
      "Manifest V3",
      "Vercel"
    ],
    "githubUrl": "https://github.com/deba12-tech/anumatione",
    "demoUrl": "https://anumatione-web.vercel.app/",
    "featured": true,
    "category": "Civic tech / web app",
    "image": "/projects/anumatione.webp",
    "imageAlt": "AnumatiOne public web application overview",
    "sourceLabel": "Live website screenshot",
    "features": [
      "Reusable profile and application worksheets",
      "Encrypted document wallet and file preparation",
      "Renewal tracking and user-controlled autofill"
    ],
    "architecture": "Browser-based worksheets → authenticated owner-isolated workspace → encrypted device-local document wallet → official portal handoff.",
    "technicalNotes": [
      {
        "title": "Data reuse and validation",
        "text": "Designed reusable applicant, business and premises profiles, service-specific missing-field checks and downloadable preparation worksheets."
      },
      {
        "title": "Authentication and privacy",
        "text": "Used Supabase authentication and PostgreSQL row-level ownership rules; encrypted local document storage with PBKDF2 and AES-GCM in IndexedDB."
      },
      {
        "title": "Browser integration",
        "text": "Built a Manifest V3 extension for user-controlled autofill, local document preparation and renewal tracking. Government submission and identity verification remain outside the product."
      }
    ]
  },
  {
    "name": "CommitRewind",
    "slug": "commitrewind",
    "description": "An interactive, retro arcade-inspired year-in-review for GitHub developers.",
    "longDescription": "Transforms the public activity visible on a GitHub profile into a personalized 13-chapter recap. Users explore contribution heatmaps, project languages, streaks and milestones, play arcade and guessing challenges, and export shareable recap cards. No account is required; statistics reflect visible public activity.",
    "tech": [
      "JavaScript",
      "Node.js",
      "GitHub public data",
      "Canvas",
      "Web Audio",
      "Vercel",
      "Cloudflare Workers",
      "Google Analytics 4"
    ],
    "githubUrl": "https://github.com/deba12-tech/commitrewind",
    "demoUrl": "https://commitrewind-ten.vercel.app/",
    "featured": true,
    "category": "Developer tools / creative web",
    "image": "/projects/commitrewind.webp",
    "imageAlt": "Actual CommitRewind retro web application",
    "sourceLabel": "Live website screenshot",
    "features": [
      "13 interactive recap chapters",
      "Bug Rush arcade game and achievements",
      "Shareable visual cards and retro sound design"
    ],
    "architecture": "GitHub username → server-side public activity fetch and recap aggregation → interactive story engine → locally rendered shareable recap.",
    "technicalNotes": [
      {
        "title": "Backend and data aggregation",
        "text": "Transforms public contributions into daily counts, streaks, peak months, repository and language insights without claiming access to private commits."
      },
      {
        "title": "Interactive frontend",
        "text": "Built a chapter-based state machine with guessing games, keyboard and touch navigation, an arcade loop and reusable animated story layouts."
      },
      {
        "title": "Product engineering",
        "text": "Implemented Canvas PNG exports, shareable URLs, procedural browser sound, responsive layouts and consent-gated analytics. Deployed on Vercel."
      }
    ],
    "milestone": {
      "value": "50+ users",
      "label": "Creator-reported usage milestone"
    }
  },
  {
    "name": "Exotify",
    "slug": "exotify",
    "description": "A redesigned Android music player with seven interchangeable listening experiences.",
    "longDescription": "An independent GPL-3.0 fork of Mochy Music, redesigned by Debangan Roy. Seven player themes share the inherited playback engine and queue, with theme-specific transitions, local music playback, available lyrics, and Android media-session controls. Native Android screenshots come from the tested v1.1.0 build.",
    "tech": [
      "Kotlin",
      "Jetpack Compose",
      "Media3 / ExoPlayer",
      "Room",
      "Hilt",
      "Android MediaSession",
      "Gradle"
    ],
    "githubUrl": "https://github.com/deba12-tech/Expotify",
    "downloadUrl": "https://github.com/deba12-tech/Expotify/releases/download/v1.1.0/Exotify-v1.1.0-arm64.apk",
    "featured": true,
    "category": "Android / UI redesign",
    "image": "/projects/exotify.webp",
    "imageAlt": "Actual Exotify Android player themes",
    "sourceLabel": "Native Android emulator screenshots",
    "features": [
      "Seven distinct player themes",
      "Music playback, queue and library",
      "Theme transitions and native media controls"
    ],
    "architecture": "Redesigned Compose player UI → inherited shared playback state and queue → Media3 playback → Android media-session controls.",
    "technicalNotes": [
      {
        "title": "Native Android interface",
        "text": "Redesigned seven interchangeable player themes through Jetpack Compose while retaining the upstream GPL-3.0 playback foundation."
      },
      {
        "title": "Animation and state",
        "text": "Improved theme-specific song transitions, artwork and title crossfades, seek-state handling and progress updates to reduce unnecessary player-wide recomposition."
      },
      {
        "title": "Playback integration",
        "text": "Preserved local file playback, queue and media-session compatibility; added an optional compact lyric-aware lock-screen experience where supported."
      }
    ]
  }
];
export const featuredProjects=projects.filter(p=>p.featured);
