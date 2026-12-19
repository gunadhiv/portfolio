export const portfolio = {
  "profile": {
    "name": "Vivienne Gunadhi",
    "initials": "VG",
    "eyebrow": "USC Marshall · MS Business Analytics",
    "title": "Turning Data Into Clear Decisions.",
    "valueProposition": "Analyst and product thinker working across predictive modeling, market strategy, and AI-enabled prototypes.",
    "location": "Los Angeles, CA",
    "availability": "Open to analytics & strategy roles",
    "email": "gunadhi@marshall.usc.edu",
    "social": {
      "github": "https://github.com/gunadhiv",
      "linkedin": "https://www.linkedin.com/in/viviennegunadhi/"
    }
  },
  "about": {
    "heading": "Analytics With a Point of View.",
    "paragraphs": [
      "I am a second-year MS Business Analytics student at USC Marshall who enjoys the stretch between rigorous analysis and a clear business recommendation. My work spans regression, stochastic optimization, SQL, market entry, and rapid product prototyping.",
      "I care about traceable assumptions, honest limitations, and communicating results in a form that a decision-maker can act on. The projects below show both the model and the story around it."
    ],
    "skills": [
      "Python",
      "SQL",
      "Tableau",
      "Excel + @RISK",
      "LLMs",
      "Data Storytelling"
    ],
    "interests": [
      {
        "title": "Outside of Work",
        "text": "Dancing, Reading, Listening to Podcasts"
      },
      {
        "title": "Volunteering interests",
        "text": "Kitten Rescue LA"
      }
    ],
    "letterboxd": {
      "label": "What I’m watching ↗",
      "url": "https://boxd.it/dMfmb"
    }
  },
  "categories": [
    "All Work",
    "Data Analytics",
    "Case Competitions",
    "Vibe Coding"
  ]
};

export const projects = [
  {
    "id": "tixr-pulse",
    "title": "Tixr Pulse",
    "subtitle": "Tixr x USC 2nd Annual Case Competition",
    "category": "Case Competitions",
    "year": "2026",
    "featured": true,
    "status": "Finalist Team: Tix & Tricks",
    "image": "/projects/tixr.jpg",
    "summary": "Built a venue intelligence prototype and market-entry strategy to prioritize TIXR’s expansion, starting in East and Southeast Asia.",
    "impact": [
      {
        "value": "3",
        "label": "priority markets",
        "type": "model"
      },
      {
        "value": "200+",
        "label": "venues / country",
        "type": "scope"
      },
      {
        "value": "4-Stage",
        "label": "Scoring pipeline",
        "type": "scope"
      }
    ],
    "tech": [
      "Python",
      "Streamlit",
      "Claude",
      "Scoring model",
      "Market research"
    ],
    "problem": "TIXR needed a repeatable way to compare international markets and identify venue-level sales targets before committing expansion resources.",
    "methodology": "Combined country-level market sizing with a venue pipeline. The prototype geocodes and deduplicates venues, enriches them through an LLM, then applies traceable exclusivity, premium-fit, and activity scores.",
    "findings": [
      "Taiwan offered the simplest first launch and 200 high-opportunity venues.",
      "The recommended sequence was Taiwan, Thailand, followed by the Philippines after the playbook matured.",
      "Human validation remains essential because API coverage and inferred venue attributes vary by market."
    ],
    "visualCaption": "TIXR Pulse executive summary.",
    "links": [
      {
        "label": "View Case Deck",
        "url": "/documents/tixr-case-deck.pdf"
      }
    ],
    "featuredOrder": 1,
    "thumbnail": "/projects/tixr-thumbnail.svg",
    "thumbnailAlt": "Conceptual venue shortlist illustration; not a geographic map."
  },
  {
    "id": "film-risk",
    "title": "Lights, Camera, Risk!",
    "subtitle": "Stochastic allocation under box-office uncertainty",
    "category": "Data Analytics",
    "year": "2026",
    "featured": true,
    "status": "Course Team Project",
    "image": "/projects/film-risk.jpg",
    "summary": "Optimized a studio’s horror and animation slate under a $300M budget, incorporating revenue uncertainty, self-cannibalization, and downside risk.",
    "impact": [
      {
        "value": "804",
        "label": "films modeled",
        "type": "scope"
      },
      {
        "value": "2-stage",
        "label": "optimization",
        "type": "scope"
      },
      {
        "value": "12 films",
        "label": "risk-adjusted portfolio",
        "type": "model"
      }
    ],
    "tech": [
      "Excel",
      "@RISK",
      "Monte Carlo Method",
      "Stochastic Optimization"
    ],
    "problem": "A fictional studio needed to choose how many horror and animation projects to greenlight for the next year.",
    "methodology": "Fit lognormal distributions across six genre-budget segments, weighted recent films more heavily, then used two-stage stochastic optimization with a 5% saturation penalty and a CVaR risk adjustment.",
    "findings": [
      "The initial optimization allocated $299.8M across 16 films.",
      "After incorporating audience cannibalization and downside risk, the model reduced the recommendation to a more diversified 12-film portfolio.",
      "The risk-adjusted strategy capped low-budget horror at five films and redirected capacity toward higher-upside animation investments."
    ],
    "visualCaption": "Second stage model description from the film portfolio risk model.",
    "links": [
      {
        "label": "View Slide Deck",
        "url": "/documents/film-deck.pdf"
      },
      {
        "label": "View Report",
        "url": "/documents/film-report.pdf"
      }
    ],
    "featuredOrder": 3,
    "thumbnail": "/projects/film-thumbnail.svg",
    "thumbnailAlt": "Twelve-film slate illustration representing the recommended portfolio size."
  },
  {
    "id": "xr-surgery",
    "title": "XR in Surgical Care",
    "subtitle": "Clinical economics and adoption strategy",
    "category": "Data Analytics",
    "year": "2026",
    "featured": false,
    "status": "Independent Course Report",
    "image": "/projects/xr-surgery.jpg",
    "summary": "Evaluated the economics of XR-assisted surgery and mapped near-term adoption paths for hospitals, device makers, and software companies.",
    "impact": [
      {
        "value": "3",
        "label": "Adoption Scenarios",
        "type": "scope"
      }
    ],
    "tech": [
      "Market Research",
      "Scenario Planning",
      "Healthcare Strategy"
    ],
    "problem": "Healthcare leaders need to understand where XR creates measurable value relative to robotic systems and which adoption path carries the least risk for their place of work.",
    "methodology": "Compared capital costs and clinical impacts, and evaluated efficiency-, patient-, and training-led scenarios.",
    "findings": [
      "XR can provide operational benefits comparable to surgical robotics with substantially lower upfront hardware costs.",
      "Industry evidence indicates potential reductions of 10–15% in operating-room time, 10–20% in postoperative complications, and 30–40% in training costs.",
      "Training represents the most practical near-term entry point, while broader clinical adoption depends on reimbursement, clinical evidence, and EHR integration."
    ],
    "visualCaption": "Adoption scenarios presented in the XR overview deck.",
    "links": [
      {
        "label": "View Slide Deck",
        "url": "/documents/XR-deck.pdf"
      },
      {
        "label": "View Report",
        "url": "/documents/XR-report.pdf"
      }
    ]
  },
  {
    "id": "tiktok-regression",
    "title": "TikTok Engagement",
    "subtitle": "Testing the “best time to post” hypothesis",
    "category": "Data Analytics",
    "year": "2025",
    "featured": false,
    "status": "Course Team Project",
    "image": "/projects/tiktok.jpg",
    "summary": "Tested whether publish time predicts engagement using North American TikTok data through an interpretable multivariable regression.",
    "impact": [
      {
        "value": "2,912",
        "label": "videos",
        "type": "scope"
      },
      {
        "value": "668",
        "label": "creators",
        "type": "scope"
      }
    ],
    "tech": [
      "Python",
      "Linear regression",
      "EDA",
      "Hypothesis testing"
    ],
    "problem": "Creators regularly optimize posting schedules, but the team wanted to test whether timing had a measurable relationship with engagement.",
    "methodology": "Filtered a global short-form video dataset to TikTok activity in North America, then modeled engagement per 1,000 views using publish period, sound type, traffic source, and creator average views.",
    "findings": [
      "Neither the single-variable nor multivariable model found a meaningful posting-time effect.",
      "The multivariable model explained less than 0.2% of engagement variation.",
      "Future work should consider more factors and implement non-linear models."
    ],
    "visualCaption": "Conclusion from the team presentation.",
    "links": [
      {
        "label": "View Slide Deck",
        "url": "/documents/tiktok-presentation.pdf"
      },
      {
        "label": "View Report",
        "url": "/documents/tiktok-report.pdf"
      }
    ]
  },
  {
    "id": "onebasa",
    "title": "OneBASA",
    "subtitle": "6th Annual Global USC MS Business Analytics AI Case Competition",
    "category": "Case Competitions",
    "year": "2025",
    "featured": false,
    "status": "Semi-finalist Team",
    "image": "/projects/onebasa.jpg",
    "summary": "Designed a centralized professional community product for events, peer connections, and project collaboration for MSBA students at USC.",
    "impact": [
      {
        "value": "4",
        "label": "core product features",
        "type": "scope"
      }
    ],
    "tech": [
      "Product strategy",
      "User research",
      "UX flows",
      "Recommendation concepts"
    ],
    "problem": "BASA communications and networking opportunities were scattered across channels, which makes it harder for students to discover events and relevant peers.",
    "methodology": "Defined member and board personas, mapped role-based workflows, and proposed a social feed, Connection Hub, Collaborative Incubator, and event registration flow.",
    "findings": [
      "Profile and course data could support relevant coffee-chat and project recommendations.",
      "A staged beta plan included adoption, engagement, and satisfaction metrics."
    ],
    "visualCaption": "Connection Hub concept from the OneBASA prototype.",
    "links": [
      {
        "label": "View Pitch Deck",
        "url": "/documents/onebasa-deck.pdf"
      }
    ]
  },
  {
    "id": "cava",
    "title": "CAVA Growth Strategy",
    "subtitle": "Management Consulted MBA Case Competition World Cup",
    "category": "Case Competitions",
    "year": "2025",
    "featured": false,
    "status": "Semi-finalist Team",
    "image": "/projects/cava.jpg",
    "summary": "Developed a phased growth strategy for CAVA spanning West Coast expansion, drive-through formats, brand education, and acquisition.",
    "impact": [
      {
        "value": "5-year",
        "label": "growth strategy",
        "type": "scope"
      }
    ],
    "tech": [
      "Market sizing",
      "Competitor analysis",
      "Growth strategy",
      "Implementation"
    ],
    "problem": "CAVA needed a growth path that preserved its health-forward positioning while increasing access and expanding its geographic footprint.",
    "methodology": "Assessed category growth, customer needs, competitive positioning, company capabilities, and the operational fit of expansion levers.",
    "findings": [
      "The team prioritized San Francisco, Seattle, and Portland as West Coast entry markets.",
      "Drive-through pilots and digital ordering could extend convenience without diluting the brand.",
      "The proposed sequence combined expansion, supply-chain integration, and health-focused marketing."
    ],
    "visualCaption": "Executive summary from the CAVA competition deck.",
    "links": [
      {
        "label": "View Pitch Deck",
        "url": "/documents/cava-case-deck.pdf"
      }
    ]
  },
  {
    "id": "ysl-presence",
    "title": "YSL Présence",
    "subtitle": "L’Oréal Brandstorm 2026",
    "category": "Case Competitions",
    "year": "2026",
    "featured": false,
    "status": "Team Pitch",
    "image": "/projects/ysl-presence.jpg",
    "summary": "Created a refillable, app-controlled fragrance necklace that connects luxury jewelry and wearable technology.",
    "impact": [
      {
        "value": "~65%",
        "label": "potential hardware margin",
        "type": "model"
      },
      {
        "value": "~80%",
        "label": "potential pod margin",
        "type": "model"
      }
    ],
    "tech": [
      "Luxury strategy",
      "Unit economics",
      "Product concept",
      "Sustainability"
    ],
    "problem": "Traditional fragrance fades, has limited projection, can irritate skin, and depends on single-use packaging.",
    "methodology": "Designed a micro-diffusion necklace with a refillable 1 ml pod system, and assessed technical, operational, and financial feasibility.",
    "findings": [
      "Existing micro-diffusion hardware supports technical feasibility.",
      "A limited flagship launch reduces SKU and supply-chain complexity.",
      "Refill pods create recurring revenue while reducing packaging waste."
    ],
    "visualCaption": "Product proposition for YSL Présence.",
    "links": [
      {
        "label": "View Pitch Deck",
        "url": "/documents/ysl-deck.pdf"
      }
    ]
  },
  {
    "id": "beautiq",
    "title": "Beautiq",
    "subtitle": "AI makeup helper and indie marketplace",
    "category": "Vibe Coding",
    "year": "2025",
    "featured": false,
    "status": "Club Pitch",
    "image": "/projects/beautiq.jpg",
    "summary": "Proposed an AI beauty assistant that maps facial features, personalizes tutorials, enables AR try-on, and surfaces indie brands.",
    "impact": [
      {
        "value": "4",
        "label": "product modules",
        "type": "scope"
      },
      {
        "value": "2-sided",
        "label": "platform",
        "type": "scope"
      }
    ],
    "tech": [
      "AI product",
      "AR concept",
      "Go-to-market",
      "Marketplace design"
    ],
    "problem": "For USC Business Cosmetics Club’s semester case competition, our team addressed two pain points in the beauty market: individuals find it difficult to find tutorials and products for their unique facial features, while emerging beauty brands struggle to reach the right consumers.",
    "methodology": "Mapped an end-to-end flow from photo analysis to product recommendations, teach-me tutorials, AR try-on, and checkout.",
    "findings": [
      "Facial mapping and color analysis anchor the personalization layer.",
      "Campus ambassadors and creator content form the initial acquisition strategy.",
      "The marketplace connects personalized discovery to indie-brand distribution."
    ],
    "visualCaption": "Beautiq’s four-step product journey.",
    "links": [
      {
        "label": "View Pitch Deck",
        "url": "/documents/Beautiq.pdf"
      }
    ]
  },
  {
    "id": "shopami",
    "title": "ShopAmi",
    "subtitle": "AI-assisted shopping prototype",
    "category": "Vibe Coding",
    "year": "2026",
    "featured": false,
    "status": "Live Prototype",
    "image": "/projects/ami.jpg",
    "summary": "Built and shipped a consumer shopping prototype with Lovable, moving from concept to a public interactive experience.",
    "impact": [
      {
        "value": "Live",
        "label": "public prototype",
        "type": "scope"
      }
    ],
    "tech": [
      "Lovable",
      "Vibe coding",
      "Product prototyping"
    ],
    "problem": "This rapid-build project explores how an AI-assisted interface can reduce friction in product discovery and selection.",
    "methodology": "Used prompt-led product development to define the experience, assemble the interface, and deploy a working web prototype.",
    "findings": [
      "A live build communicates interaction better than static mockups."
    ],
    "visualCaption": "Live product available at shop-ami.lovable.app.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://shop-ami.lovable.app/"
      }
    ]
  },
  {
    "id": "tuneworks",
    "title": "TuneWorks EDA",
    "subtitle": "SQL analysis for an entertainment agency",
    "category": "Data Analytics",
    "year": "2025",
    "featured": false,
    "status": "Course Team Project",
    "image": "/projects/tuneworks.jpg",
    "summary": "Queried a relational entertainment-agency database to evaluate agent performance, engagement economics, customer preferences, and booking patterns.",
    "impact": [
      {
        "value": "SQL",
        "label": "end-to-end analysis",
        "type": "scope"
      }
    ],
    "tech": [
      "PostgreSQL",
      "Subqueries",
      "Window functions",
      "EDA"
    ],
    "problem": "TuneWorks, a fictional entertainment agency, needed a clearer view of how its agents, entertainers, customers, genres, and engagements contributed to business performance.",
    "methodology": "Audited the schema and data quality, then used joins, CTEs, aggregations, rankings, and window functions to answer operational questions.",
    "findings": [
      "Agent performance varied by both booking volume and contract value.",
      "Price-per-hour and utilization offered a clearer comparison than contract price alone.",
      "The analysis translated query output into recommendations for staffing, pricing, and customer targeting."
    ],
    "visualCaption": "Visualization from the TuneWorks report.",
    "links": [
      {
        "label": "View Report",
        "url": "/documents/tuneworks-report.pdf"
      }
    ]
  },
  {
    "id": "patient-segmentation",
    "title": "Synthetic EHR Analysis",
    "subtitle": "Hospital outcomes among adults aged 45–64",
    "category": "Data Analytics",
    "year": "2026",
    "featured": false,
    "status": "Independent Course Report",
    "image": "/projects/ehr.jpg",
    "summary": "Analyzed synthetic hospital records for adults aged 45–64 to explore patient profiles, readmission patterns, and hospital resource use through statistical comparisons, bootstrapping, PCA, and clustering.",
    "impact": [
      {
        "value": "985",
        "label": "patients in focused cohort",
        "type": "scope"
      },
      {
        "value": "45–64",
        "label": "patient age range",
        "type": "scope"
      },
      {
        "value": "2",
        "label": "exploratory patient segments",
        "type": "model"
      }
    ],
    "tech": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Bootstrap",
      "PCA",
      "K-Means",
      "Seaborn",
      "A/B Testing"
    ],
    "problem": "Which baseline patient profiles are associated with different hospital outcomes among adults aged 45–64, and what questions could these patterns inform for care-coordination planning?",
    "methodology": "Validated and joined synthetic patient and hospital records, defined the age cohort, and engineered descriptive features. Used observational comparisons and bootstrapping to quantify differences and uncertainty, then applied standardized PCA and K-Means. Evaluated cluster separation, size, and initialization stability, keeping hospital outcomes outside the clustering inputs.",
    "findings": [
      "The selected two-cluster solution had a silhouette score of 0.097, indicating substantial overlap and supporting exploratory profiling rather than distinct clinical risk categories.",
      "Cluster separation was driven mainly by age (52.0 versus 59.3 years) and systolic blood pressure (117 versus 137 mmHg) rather than by diagnosis pattern; Charlson index was nearly identical across clusters (1.35 versus 1.32).",
      "Cluster 1 had higher average hospital charges ($19,267 versus $16,536) and a slightly longer average stay (5.24 versus 5.07 days); these descriptive differences do not establish their causes.",
      "Observed readmission rates were similar at 12.0% and 11.3%, with overlapping 95% confidence intervals, so the analysis does not establish a meaningful difference in readmission risk. Findings from this synthetic dataset require independent validation before informing clinical or operational decisions."
    ],
    "visualCaption": "PCA analysis visualization from the report.",
    "links": [
      {
        "label": "View Report",
        "url": "/documents/ehr-report.pdf"
      }
    ]
  },
  {
    "id": "RPG",
    "title": "Squad RPG Analysis",
    "subtitle": "Early player engagement and retention segmentation",
    "category": "Data Analytics",
    "year": "2026",
    "featured": false,
    "status": "Course Team Project",
    "image": "/projects/rpg.jpg",
    "summary": "Analyzed early player behavior in an Android squad RPG to explore retention patterns and develop interpretable engagement segments.",
    "impact": [
      {
        "value": "4",
        "label": "spending–retention segments",
        "type": "model"
      },
      {
        "value": "2",
        "label": "clustering methods compared",
        "type": "scope"
      },
      {
        "value": "D0–D1",
        "label": "early behavior focus",
        "type": "scope"
      }
    ],
    "tech": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "DBSCAN",
      "Seaborn"
    ],
    "problem": "How can early gameplay behavior help distinguish player groups and identify opportunities to investigate onboarding, engagement, and retention?",
    "methodology": "Parsed daily behavior arrays, engineered engagement and progression features, and segmented players by early spending and day-one retention. Applied log transformations and standardization before comparing K-Means and DBSCAN, then profiled the resulting groups using gameplay and retention measures.",
    "findings": [
      "Early engagement patterns were associated with differences in day-one retention, supporting further investigation of onboarding and player progression.",
      "K-Means produced profiles spanning low activity, sustained engagement, and a small high-spending group; choosing the number of clusters required balancing separation with interpretability.",
      "DBSCAN highlighted atypical behavior, showing why players labeled as noise should be inspected before exclusion."
    ],
    "visualCaption": "Cluster comparison from report.",
    "links": [
      {
        "label": "View Report",
        "url": "/documents/squad-rpg.pdf"
      }
    ]
  },
  {
    "id": "player-retention",
    "title": "14-Day Player Retention",
    "subtitle": "Predicting who returns after the first week",
    "category": "Data Analytics",
    "year": "2026",
    "featured": true,
    "featuredOrder": 2,
    "status": "Course Team Project",
    "image": "/projects/retention-graphs.jpg",
    "thumbnail": "/projects/retention-graphs.jpg",
    "thumbnailAlt": "Test F1 scores: logistic regression 0.614, random forest 0.640, gradient boosting 0.628.",
    "summary": "Compared three classifiers on 40,000 players to predict day-14 retention from first-week behavior, connecting model performance to onboarding and engagement questions.",
    "impact": [
      {
        "value": "40K",
        "label": "players analyzed",
        "type": "scope"
      },
      {
        "value": "0.640",
        "label": "held-out test F1",
        "type": "model"
      },
      {
        "value": "76.7%",
        "label": "retained-player recall",
        "type": "model"
      }
    ],
    "tech": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Cross-validation",
      "Feature engineering"
    ],
    "problem": "Can behavior observed through day 7 identify players likely to remain active on day 14, and suggest where to investigate improvements to the early player experience?",
    "methodology": "Removed day-14 variables and player IDs to avoid target leakage; engineered 67 features from days 0, 1, 3, and 7, acquisition attributes, and mission win rates. Used a stratified 80/20 split, fold-specific preprocessing, and five-fold out-of-fold predictions to select the model and F1-maximizing threshold on training data. Compared logistic regression, random forest, and histogram gradient boosting on 8,000 held-out players.",
    "findings": [
      "Only 5.37% of the 40,000 players were retained at day 14, making retained-class F1 and precision–recall measures more informative than accuracy alone.",
      "Random Forest was selected by training cross-validation and achieved test F1 of 0.6395, versus 0.6139 for logistic regression and 0.6283 for gradient boosting. Its test average precision was 0.6534.",
      "At the selected threshold, Random Forest identified 329 of 429 retained players (76.7% recall); 329 of 600 positive predictions were correct (54.8% precision).",
      "Observed day-14 retention rose from about 0.6% among players inactive on days 1, 3, and 7 to about 57% among those active on all three checkpoints. This association motivates onboarding and return-visit experiments; it does not establish that a reward or reminder will improve retention.",
      "Validate on a later install cohort and evaluate intervention costs before operational use. A retention classifier does not identify which players will benefit most from an intervention."
    ],
    "visualCaption": "Held-out test F1, with thresholds selected using training cross-validation. Scores describe prediction, not measured retention uplift.",
    "links": [
      {
        "label": "Download notebook",
        "url": "/documents/player-retention.ipynb"
      }
    ]
  },
  {
    "id": "wetrip",
    "title": "WeTrip",
    "subtitle": "Getting group trips out of the chat and into the world",
    "category": "Product Laboratory",
    "year": "2026",
    "featured": true,
    "status": "Launched team product",
    "caseStudy": "full",
    "image": "/projects/wetrip-slide.jpg",
    "summary": "Built and launched a pre-trip planning product for friend groups, then used live analytics and usability tests to prioritize the next release.",
    "impact": [
      {
        "value": "345",
        "label": "unique visitors",
        "type": "observed"
      },
      {
        "value": "26",
        "label": "trips created",
        "type": "observed"
      },
      {
        "value": "33%",
        "label": "7+ day account return",
        "type": "observed"
      }
    ],
    "tech": [
      "Lovable",
      "Product analytics",
      "Usability testing",
      "Rapid prototyping"
    ],
    "problem": "Friend-group trips often stall between an enthusiastic group chat and a plan everyone has actually agreed to.",
    "methodology": "Surveyed 45 people, then developed the earlier SquadTrip concept into WeTrip: a shared planning flow with readiness tracking, date and destination voting, a DreamBoard, group picks, reminders, and itinerary generation. After launch, the team reviewed Lovable analytics and usability sessions to prioritize the next release.",
    "findings": [
      "The live product reached 345 unique visitors, 15 created accounts, and 26 created trips.",
      "Nine groups generated an itinerary and six reached a final plan; the funnel also showed a 59% bounce rate and a 40-second average visit.",
      "A third of created accounts returned after seven or more days, while 43% of traffic came from mobile—evidence to improve mobile onboarding and shorten time to first value.",
      "The team shipped 27+ updates from feedback; these are measured product activities and outcomes, not proof of causal uplift."
    ],
    "visualCaption": "WeTrip launch presentation and post-launch funnel.",
    "links": [
      {
        "label": "Download final presentation",
        "url": "/documents/wetrip-final-presentation.pptx"
      },
      {
        "label": "Visit WeTrip",
        "url": "https://wetrip.dev"
      },
      {
        "label": "View earlier SquadTrip prototype",
        "url": "https://dreamsquadtrip.lovable.app/"
      },
      {
        "label": "View Lean Canvas",
        "url": "/documents/lean-canvas.xlsx"
      }
    ]
  },
  {
    "id": "fantuan-membership",
    "title": "Fantuan Student Membership",
    "subtitle": "Conjoint research for a student delivery pass",
    "category": "Product Strategy",
    "year": "2026",
    "featured": false,
    "status": "Course team project",
    "image": "/projects/fantuan-slide.jpg",
    "summary": "Used conjoint analysis and latent-class segmentation to recommend a student membership structure while making the limits of hypothetical choice explicit.",
    "impact": [
      {
        "value": "67",
        "label": "qualified respondents",
        "type": "scope"
      },
      {
        "value": "324",
        "label": "profiles simulated",
        "type": "scope"
      },
      {
        "value": "40.3%",
        "label": "simulated preference",
        "type": "model"
      }
    ],
    "tech": [
      "Conjoint analysis",
      "Latent-class segmentation",
      "Preference simulation",
      "Product pricing"
    ],
    "problem": "What membership offer would be most compelling to Los Angeles college students without confusing modeled preference with actual market demand?",
    "methodology": "Collected 67 qualified responses across 12 choice tasks, estimated attribute effects, compared latent-class solutions, and simulated 324 plan profiles using assumed unit economics.",
    "findings": [
      "Delivery economics represented 74% of combined attribute importance; delivery fee mattered substantially more than brand.",
      "The $6.99 configuration reached 40.3% simulated preference share, while the recommendation was to begin by testing a $4.99 student offer.",
      "The sample was small, choices were hypothetical, and financial inputs were assumed, so the results are model outputs—not observed market share or profitability."
    ],
    "visualCaption": "Fantuan student membership conjoint study.",
    "links": [
      {
        "label": "Download final presentation",
        "url": "/documents/fantuan-student-membership.pptx"
      }
    ]
  },
  {
    "id": "clash-of-critters",
    "title": "Clash of Critters Teardown",
    "subtitle": "A progression and monetization critique of a live mobile game",
    "category": "Consumer Culture",
    "year": "2026",
    "featured": false,
    "status": "1st Place · MIGA Teardown Showdown",
    "recognition": "1st Place · 6 teams",
    "image": "/projects/clash-of-critters-slide.jpg",
    "summary": "Combined structured playtesting with market context to diagnose onboarding and progression friction and prioritize three product recommendations.",
    "impact": [
      {
        "value": "18h",
        "label": "combined playtest",
        "type": "scope"
      },
      {
        "value": "3",
        "label": "prioritized proposals",
        "type": "scope"
      },
      {
        "value": "175",
        "label": "top ICE score",
        "type": "model"
      }
    ],
    "tech": [
      "Game teardown",
      "Progression analysis",
      "ICE prioritization",
      "Market research"
    ],
    "problem": "Where does the early player journey create avoidable friction, and which changes should a live team investigate first?",
    "methodology": "Logged 18 combined playtest hours, mapped progression and monetization systems, and used ICE scoring to compare an autoplay release, feeding tutorial, and earlier boss challenge.",
    "findings": [
      "The teardown placed first among six teams in the MIGA Teardown Showdown.",
      "Autoplay pinball was the highest-scoring recommendation, followed by clearer feeding guidance and an earlier boss challenge.",
      "The ICE scores are prioritization outputs that still require player testing; they are not measured improvements.",
      "Third-party install and revenue estimates provide market context only and are not outcomes attributable to this teardown."
    ],
    "visualCaption": "Clash of Critters teardown cover.",
    "links": [
      {
        "label": "View teardown",
        "url": "/documents/clash-of-critters-teardown.pdf"
      }
    ]
  }
];
