/* =====================================================================
   ALL YOUR PORTFOLIO CONTENT LIVES IN THIS FILE.
   To update the site you only edit this file — the page builds itself.

   - New project?    Copy a project block inside the right track and edit it.
                     Put the newest/best project FIRST — it becomes the top card.
   - New track?      Copy a whole track block (it gets its own stack).
   - New job?        Add an entry to the top of `experience`.
   - New cert?       Add a line to `certifications`.

   Anything marked  // TODO  is waiting for your details.
   ===================================================================== */

window.PORTFOLIO = {

  profile: {
    lastName: "Mgbeahurike",
    firstName: "Daniel",
    initials: "MD",
    role: "Data Analyst, Data Scientist & Machine Learning Engineer",
    tagline: "I solve business problems with data, from analysis that drives decisions to machine learning models that run in production.",
    available: true,                         // shows the "Open to opportunities" badge
    location: "Lagos, Nigeria",              // leave "" to hide
    photo: "assets/daniel-glasses.jpg",       // big photo in the About section ("" shows initials)
    avatar: "assets/daniel-headshot.jpg",    // small circle photo at the top ("" hides it)
    cv: "assets/Mgbeahurike-Daniel-CV.pdf",  // replace the file in assets/ when you update your CV
    bio: [
      "I'm a data analyst, data scientist and machine learning engineer who turns complex data into clear, measurable decisions. I'm a problem solver at heart and work comfortably with numbers at every level, from SQL and statistical analysis to production-ready machine learning models.",
      "I start with the business question, not the tool. I find the signal in the data, build solutions that are accurate and explainable, and communicate results clearly to technical and non-technical stakeholders alike."
    ],
    yearsExperience: 0                       // set a number to show it in the About stats (0 hides it)
  },

  contact: {
    email: "danielmgbeahurike@gmail.com",
    phone: "+234 807 404 2007",
    links: [                                 // add or remove freely; empty urls are hidden
      { label: "GitHub",   url: "https://github.com/MIZZYAYO" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/daniel-mgbeahurike-93978b282" },
      { label: "Kaggle",   url: "" },
      { label: "Medium",   url: "" }
    ]
  },

  /* Each track becomes one interactive card stack.
     color: any CSS colour.  chart: "bar" | "line" | "area" | "scatter" (decorative mini chart, used when there's no image)
     image: screenshot path in assets/, shown on the card and in the pop-up.
     context: optional label such as "Decode-Labs internship project" or "Collaboration with …".
     links: github / live / article — empty ones are hidden. */
  tracks: [
    {
      id: "da",
      title: "Data Analysis",
      subtitle: "SQL, dashboards and business insight",
      color: "#8fd3ff",
      projects: [
        {
          title: "Olist e-commerce performance dashboard",
          year: 2026,
          summary: "A 4-page Power BI report on about 100,000 orders from Olist, a Brazilian online marketplace: growth, products, delivery, retention and payments.",
          problem: "An online marketplace needs to know where its revenue comes from, how well it delivers, and whether customers come back. Using Olist's public data (2016 to 2018), I set out to answer those questions for the business in one report.",
          approach: "Cleaned 9 CSV files in Power Query and built a star schema with 3 fact tables and 6 dimensions, keeping payments and reviews separate so orders are not double counted. Wrote DAX measures for year-on-year growth, on-time rate and repeat customers, then designed an app-style report with page navigation, synced slicers and a custom theme.",
          result: "R$ 15.84M in sales across 98,666 orders. 93% of orders arrived on time, but late orders average 2.3 stars against 4.3 for on-time ones, and only 3% of customers ordered twice. Recommendations: fix delivery in the northern states, start a repeat-purchase programme, and rethink freight on low-price items.",
          tools: ["Power BI", "DAX", "Power Query", "Data modelling"],
          chart: "line",
          image: "assets/olist.png",
          links: {
            github: "https://github.com/MIZZYAYO/Olist-PowerBI-Dashboard",
            live: "",
            article: ""
          }
        },
        {
          title: "Yelp restaurant complaint analysis",
          year: 2026,
          summary: "Which complaints cost restaurants the most stars? An end-to-end analysis of 300,000 Yelp reviews.",
          problem: "Restaurant owners need to know which customer complaints to fix first. Using the public Yelp Open Dataset, I asked what customers complain about, which complaints cost the most stars, and how that has changed over time.",
          approach: "Loaded about 307,000 reviews from 52,000 restaurants into PostgreSQL and profiled every table with 26 health checks, documenting each cleaning decision. Explored ratings, cities, cuisines and trends in Python, tagged complaint topics in the review text, and built an interactive web dashboard on top of the results.",
          result: "Rude service is the most damaging complaint, linked to about 1.3 fewer stars. Food quality and long waits are the most common, each appearing in 35% of negative reviews. Recommendation: fix staff attitude first, then food quality and wait times.",
          tools: ["PostgreSQL", "Python", "Pandas", "JavaScript", "AI text analysis"],
          chart: "bar",
          image: "assets/yelp.png",
          links: {
            github: "https://github.com/MIZZYAYO/yelp-restaurant-complaint-analysis",
            live: "https://yelp-restaurant-complaint-analysis.vercel.app",
            article: ""
          }
        },
        {
          title: "Nigeria 2023 presidential election dashboard",
          context: "Collaboration with Lekan Adeniyi",
          year: 2026,
          summary: "Interactive dashboard of results across all 36 states and the FCT: winners, strongholds, close races and the 25% rule.",
          problem: "Election results are usually published as long tables that are hard to read. This project answers five questions clearly: who won each state, where each candidate was strongest, how close the races were, whether regions voted as blocs, and whether the winner met the 25% rule.",
          approach: "Built in collaboration with Lekan Adeniyi, who cleaned the data and did the original Power BI analysis. I processed the results and state map with Python, then built a step-by-step web dashboard with a clickable results map, hand-drawn SVG charts, tooltips and a data table behind every chart.",
          result: "Clear answers in one place, such as Benue being decided by just 0.3 points and the South East giving Peter Obi 88% of its vote. Data quirks are documented, including totals recalculated from state figures.",
          tools: ["JavaScript", "SVG", "Python", "Power BI"],
          chart: "bar",
          image: "assets/election.png",
          links: {
            github: "https://github.com/MIZZYAYO/NIGERIA-2023-ELECTION-DASHBOARD-",
            live: "https://nigeria-2023-election-dashboard-app.vercel.app",
            article: ""
          }
        },
        {
          title: "Global layoffs: SQL cleaning and EDA",
          year: 2025,
          summary: "Cleaned a real-world layoffs dataset in SQL, then explored which companies and industries cut the most jobs.",
          problem: "The raw layoffs data had duplicates, inconsistent spellings, blank values and text-formatted dates, so it couldn't be trusted for analysis.",
          approach: "Staged the raw table, removed duplicates with window functions, standardised company, industry and country names, fixed date types and handled nulls. Then wrote exploratory queries to rank companies, industries and countries by layoffs and track totals over time.",
          result: "A clean, analysis-ready table and a set of queries showing where and when layoffs were concentrated.",
          tools: ["MySQL", "SQL"],
          chart: "area",
          image: "",
          links: { github: "https://github.com/MIZZYAYO/MIZZY-PROJECTS", live: "", article: "" }
        },
        {
          title: "Bike buyers sales dashboard",
          year: 2025,
          summary: "Excel dashboard showing who buys bikes by income, age and commute distance.",
          problem: "A bike retailer wanted to understand which customers are most likely to buy.",
          approach: "Cleaned the customer data in a working sheet, grouped ages into brackets, then built pivot tables, seven charts and slicers for region, education and marital status on a single dashboard.",
          result: "An interactive dashboard that compares buyers and non-buyers by income, age bracket and commute distance.",
          tools: ["Excel", "Pivot tables"],
          chart: "bar",
          image: "",
          links: { github: "https://github.com/MIZZYAYO/MIZZY-PROJECTS", live: "", article: "" }
        }
      ]
    },
    {
      id: "ml",
      title: "Data Science & ML",
      subtitle: "Feature engineering, models and evaluation",
      color: "#ff5c8a",
      projects: [
        {
          title: "BTC Counter: Bitcoin volatility predictor",
          year: 2026,
          summary: "Forecasts how far Bitcoin is likely to move in the next 5 to 15 minutes, as live price ranges and a risk signal.",
          problem: "Nobody can reliably predict which way Bitcoin moves in the next 15 minutes, but how much it moves is far more predictable because volatility clusters. The goal was an honest tool that answers: how far could price move, and how risky do the next few minutes look?",
          approach: "Built a pipeline that pulls 1-minute BTC/USD candles from Coinbase into PostgreSQL. A GARCH(1,1) model fits recent log returns, then 5,000 simulated price paths for the next 15 minutes give a median price, 68% and 95% ranges, and a low/moderate/high volatility signal. A scheduler makes a new forecast every 5 minutes and later scores each one against the real price. Results are served through a FastAPI backend to a React and TypeScript web app.",
          result: "A working end-to-end system: live price, 5- and 15-minute forecast ranges and a volatility light, with every forecast saved and automatically checked for calibration against what actually happened.",
          tools: ["GARCH", "FastAPI", "PostgreSQL", "React", "TypeScript"],
          chart: "line",
          image: "assets/btc.png",
          links: {
            github: "",                      // add https://github.com/MIZZYAYO/BTC-COUNTER-PROEJCT- once the repo is public
            live: "https://btc-counter-proejct.vercel.app/",
            article: ""
          }
        },
        {
          title: "Amazon review sentiment analysis (NLP)",
          context: "Decode-Labs internship project",
          year: 2026,
          summary: "Text classifier that reads Amazon beauty reviews and tells positive from negative, trained on a 60,000-review sample of 701,528 real reviews.",
          problem: "Businesses get far more reviews than anyone can read. The goal was a model that flags negative reviews reliably, so unhappy customers are not missed in the flood of positive ones.",
          approach: "Labelled 4 to 5 stars as positive and 1 to 2 as negative, then cleaned the text with NLTK: tokenization, stop-word removal that keeps negations like \"not\", and lemmatization. Turned the text into TF-IDF features (single words and word pairs) stored as a sparse matrix, then compared Naive Bayes and Linear SVM models tuned with GridSearchCV on Macro F1.",
          result: "Linear SVM reached 92.1% accuracy and caught 89% of negative reviews (Macro F1 0.895, ROC-AUC 0.971). Keeping \"not\" mattered: it is the strongest negative signal the model learned, alongside pairs like \"not worth\" and \"not recommend\".",
          tools: ["Python", "NLTK", "scikit-learn", "TF-IDF", "Linear SVM"],
          chart: "bar",
          image: "assets/sentiment.png",
          links: {
            github: "https://github.com/MIZZYAYO/DECODE-LABS-INTERNSHIP-DS-/tree/main/Task%204",
            live: "",
            article: ""
          }
        },
        {
          title: "Credit card fraud detection",
          context: "Decode-Labs internship project",
          year: 2026,
          summary: "Supervised model that catches rare fraud in 284,807 transactions, where only 0.17% are fraudulent.",
          problem: "Fraud is so rare that a model guessing \"normal\" every time scores 99.83% accuracy while catching nothing. The goal was to catch real fraud without flooding analysts with false alarms.",
          approach: "Built an imbalanced-learn pipeline with SMOTE applied to training data only, trained Logistic Regression (tuned with GridSearchCV) and Random Forest, and judged them on precision, recall, ROC-AUC and PR-AUC instead of accuracy.",
          result: "Random Forest with SMOTE caught 72 of 95 test frauds with only 6 false alarms out of 56,651 normal transactions: precision 0.92 and ROC-AUC 0.968.",
          tools: ["scikit-learn", "imbalanced-learn", "Random Forest", "Pandas"],
          chart: "scatter",
          image: "assets/fraud.png",
          links: {
            github: "https://github.com/MIZZYAYO/DECODE-LABS-INTERNSHIP-DS-/tree/main/Task%202",
            live: "",
            article: ""
          }
        },
        {
          title: "US flight delays: EDA and feature engineering",
          context: "Decode-Labs internship project",
          year: 2026,
          summary: "Advanced EDA and feature engineering on 611,575 US domestic flights.",
          problem: "Prepare a large, messy flight dataset for delay modelling and find what actually drives late flights.",
          approach: "Filled missing values based on why they were missing, comparing mean, median, group-median and KNN imputation. Compared IQR and Z-score outlier methods and capped extreme delays. Engineered features such as departure hour, time of day, weekend flag, airport size, route and the aircraft's flight number of the day.",
          result: "Delays build up through the day: a plane's first flight is late 15% of the time, but its fifth or later flight is late more than 42% of the time.",
          tools: ["Python", "Pandas", "scikit-learn", "Seaborn"],
          chart: "line",
          image: "assets/flights.png",
          links: {
            github: "https://github.com/MIZZYAYO/DECODE-LABS-INTERNSHIP-DS-/tree/main/Task%201",
            live: "",
            article: ""
          }
        }
      ]
    }
  ],

  /* Skills: a tool with a logo is written as ["Name", "logo-file"] (the file lives in assets/logos/).
     A plain "text" item (a method or technique) shows as a small tag under the logos. */
  skills: [
    { group: "Languages & databases", items: [["Python", "python.svg"], ["SQL", "sql.svg"], ["PostgreSQL", "postgresql.svg"], ["MySQL", "mysql.svg"], ["MongoDB", "mongodb.svg"], ["JavaScript", "javascript.svg"], ["TypeScript", "typescript.svg"]] },
    { group: "Analysis & BI",         items: [["Power BI", "powerbi.svg"], ["Tableau", "tableau.svg"], ["Excel", "excel.svg"], ["Google Sheets", "googlesheets.svg"], "DAX", "Power Query", "Data modelling", "Pivot tables", "XLOOKUP", "Dashboard design"] },
    { group: "Data science & ML",     items: [["Pandas", "pandas.svg"], ["NumPy", "numpy.svg"], ["scikit-learn", "scikitlearn.svg"], ["Matplotlib", "matplotlib.svg"], ["Seaborn", "seaborn.svg"], ["Jupyter", "jupyter.svg"], "imbalanced-learn", "NLTK", "NLP", "Classification", "Regression", "Time series (GARCH)", "Model evaluation"] },
    { group: "Engineering & tools",   items: [["FastAPI", "fastapi.svg"], ["React", "react.svg"], ["Git", "git.svg"], ["GitHub", "github.svg"]] },
    { group: "Methods",               items: ["Data cleaning", "EDA", "Feature engineering", "ETL", "Hypothesis testing", "A/B testing"] }
  ],

  experience: [                              // newest first
    {
      role: "Data Science Intern",
      org: "Decode-Labs",
      place: "Remote",
      start: "Nov 2026",
      end: "Dec 2026",
      points: [
        "Built an NLP sentiment model on Amazon reviews (60,000-review sample of 701,528) that reached 92.1% accuracy and caught 89% of negative reviews.",
        "Built a credit card fraud detection model that caught 72 of 95 test frauds with a precision of 0.92 and ROC-AUC of 0.968.",
        "Ran advanced EDA and feature engineering on 611,575 US flights, showing that delays rise from 15% on a plane's first flight of the day to over 42% by its fifth."
      ]
    },
    {
      role: "Data Analyst Intern",
      org: "HNG Internship",
      place: "Remote",
      start: "Feb 2026",
      end: "Apr 2026",
      points: [
        "Advanced through a competitive, multi-stage internship to stage 5, clearing a required pass mark on each real-world project to progress.",
        "Collaborated with analysts across multiple time zones on group projects, coordinating deliverables under deadline pressure.",
        "Delivered data cleaning, EDA and reporting across a series of increasingly complex, evaluated tasks."
      ]
    },
    {
      role: "Data Analyst",
      org: "DOKTA Health Technologies Ltd",
      place: "Hybrid",
      start: "Aug 2024",
      end: "Feb 2025",
      points: [
        "Researched, entered and validated pharmacy and healthcare facility data across multiple African markets, powering a patient-facing facility-locator app.",
        "Used SQL (PostgreSQL) to extract, validate and organise pharmacy operations data, reducing inconsistencies across multiple sources.",
        "Built interactive Tableau dashboards mapping facility distribution across regions, informing market-expansion decisions.",
        "Partnered with product, engineering and strategy teams to turn business requirements into insights for executive decisions."
      ]
    }
  ],

  education: [
    { title: "B.Sc. Industrial Mathematics (Computer Science option)", org: "University of Lagos", year: "2026" }
  ],

  certifications: [
    { title: "Data Science Virtual Internship: Certificate of Completion", org: "DecodeLabs", year: "Dec 2026", url: "assets/decodelabs-certificate.jpg" },
    { title: "HNG Internship 14: Data Analysis (Stage 5)", org: "HNG", year: "2026", url: "assets/hng-certificate.jpg" }
  ]
};
