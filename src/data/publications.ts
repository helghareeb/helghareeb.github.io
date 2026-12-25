// Source: CV (helghareeb-hub/CV/cv_2026/cv_en.tex), June 2026; DOIs verified on Crossref 2026-10-11.
// Author lists corrected 2026-11-02 from Crossref/OpenAlex/Zenodo (professor-promotion-dossier/dossier/cv/cv.json);
// Remaining author lists completed from the Google Scholar profile, 2026-11-02.
export type Publication = {
  type: 'journal' | 'conference' | 'chapter' | 'book';
  title: string;
  authors: string;
  venue: string;
  year: string;
  doi?: string;
  note?: string;
  highlight?: boolean;
};

export const scholarMetrics = { citations: '1,314', hIndex: 14, i10Index: 23, asOf: 'November 2026' };

export const publications: Publication[] = [
  {
    "type": "journal",
    "title": "Do counterfactual explanations of network intrusion detectors respect flow-feature consistency? A constraint-based audit",
    "authors": "H. M. Hammood, S. M. Elkholy, H. A. El-Ghareeb",
    "venue": "International Journal of Intelligent Engineering and Systems, vol. 20, no. 1, pp. 1799–1827",
    "year": "2027",
    "doi": "10.22266/ijies2027.0131.79",
    "highlight": true
  },
  {
    "type": "journal",
    "title": "Pretraining pipelines and explanations of event-stream churn models",
    "authors": "A. M. Allawy, I. M. El-Hasnony, H. A. El-Ghareeb",
    "venue": "IEEE Access, early access",
    "year": "2026",
    "doi": "10.1109/ACCESS.2026.3766970",
    "highlight": true
  },
  {
    "type": "journal",
    "title": "No representation consistently beats the simple baseline: a pre-registered audit of uncertainty representations and threshold tuning for edge data-quality governance",
    "authors": "H. A. El-Ghareeb, M. Abouhawwash",
    "venue": "IEEE Access, vol. 14, pp. 156818–156845",
    "year": "2026",
    "highlight": true,
    "doi": "10.1109/ACCESS.2026.3742903"
  },
  {
    "type": "journal",
    "title": "BlueEdge: edge computing-based framework for efficient text matching and duplicate detection",
    "authors": "N. Elmobark, H. A. El-Ghareeb, S. Elhishi",
    "venue": "Array",
    "year": "2026",
    "doi": "10.1016/j.array.2026.101224",
    "highlight": true
  },
  {
    "type": "journal",
    "title": "BlueEdge: application design for big data cleaning processing using mobile edge computing environments",
    "authors": "N. Elmobark, H. A. El-Ghareeb, S. Elhishi",
    "venue": "Journal of Big Data",
    "year": "2025",
    "doi": "10.1186/s40537-025-01262-y",
    "highlight": true
  },
  {
    "type": "journal",
    "title": "BlueEdge neural network approach and its application to automated data type classification in mobile edge computing",
    "authors": "N. Elmobark, H. A. El-Ghareeb, S. Elhishi",
    "venue": "Scientific Reports",
    "year": "2025",
    "doi": "10.1038/s41598-025-30445-z",
    "highlight": true
  },
  {
    "type": "journal",
    "title": "A Roadmap for Migration System-Architecture Decision by Neutrosophic-ANP and Benchmark for Enterprise Resource Planning Systems",
    "authors": "A. A. Slamaa, H. A. El-Ghareeb, A. A. Saleh",
    "venue": "IEEE Access",
    "year": "2021",
    "doi": "10.1109/access.2021.3068837"
  },
  {
    "type": "journal",
    "title": "A Hybrid Neutrosophic GIS-MCDM Method Using a Weighted Combination Approach for Selecting Wind Energy Power Plant Locations: A Case Study of Sinai Peninsula, Egypt",
    "authors": "A. M. Elhosiny, H. A. El-Ghareeb, B. T. Shabana, A. AbouElfetouh",
    "venue": "International Journal of Fuzzy Logic and Intelligent Systems",
    "year": "2021",
    "doi": "10.5391/ijfis.2021.21.1.12"
  },
  {
    "type": "journal",
    "title": "Comparative mathematical model for predicting financial-loan defaults using Altman Z-score and neutrosophic-AHP methods",
    "authors": "N. A. Ibrahem, H. A. El-Ghareeb, F. F. Farahat, A. AboElfotouh",
    "venue": "",
    "year": "2021"
  },
  {
    "type": "journal",
    "title": "Comparative analysis of AHP, FAHP and neutrosophic-AHP based on multi-criteria for adopting ERP systems",
    "authors": "A. A. Slamaa, H. A. El-Ghareeb, A. Aboelfetouh",
    "venue": "Neutrosophic Sets & Systems",
    "year": "2021"
  },
  {
    "type": "journal",
    "title": "A Proposed Fuzzy Model for Reducing the Risk of Insolvent Loans in the Credit Sector as Applied in Egypt",
    "authors": "N. I. Hasan, H. A. El-Ghareeb, F. F. Farahat, A. AboElfotouh",
    "venue": "International Journal of Fuzzy Logic and Intelligent Systems",
    "year": "2021",
    "doi": "10.5391/ijfis.2021.21.1.66"
  },
  {
    "type": "journal",
    "title": "Sustainable-energy production's spatial-determination framework",
    "authors": "A. M. El-hosiny, H. A. El-Ghareeb, B. T. Shabana, A. AbouElfetouh",
    "venue": "Neutrosophic Sets & Systems",
    "year": "2021"
  },
  {
    "type": "journal",
    "title": "An integrated neutrosophic-TOPSIS approach and its application to personnel selection",
    "authors": "N. A. Nabeeh, F. Smarandache, M. Abdel-Basset, H. A. El-Ghareeb, A. Aboelfetouh",
    "venue": "IEEE Access",
    "year": "2019",
    "doi": "10.1109/access.2019.2899841"
  },
  {
    "type": "journal",
    "title": "Neutrosophic Multi-Criteria Decision Making Approach for IoT-Based Enterprises",
    "authors": "N. A. Nabeeh, M. Abdel-Basset, H. A. El-Ghareeb, A. Aboelfetouh",
    "venue": "IEEE Access",
    "year": "2019",
    "doi": "10.1109/access.2019.2908919"
  },
  {
    "type": "journal",
    "title": "Utilising neutrosophic theory to solve transition difficulties of IoT-based enterprises",
    "authors": "M. Abdel-Basset, N. A. Nabeeh, H. A. El-Ghareeb, A. Aboelfetouh",
    "venue": "Enterprise Information Systems",
    "year": "2019",
    "doi": "10.1080/17517575.2019.1633690"
  },
  {
    "type": "journal",
    "title": "Novel open-source Python neutrosophic package",
    "authors": "H. A. El-Ghareeb",
    "venue": "Neutrosophic Sets and Systems",
    "year": "2019"
  },
  {
    "type": "journal",
    "title": "Hybrid e-government framework based on cloud computing and service-oriented architecture",
    "authors": "A. N. H. Zaied, A. H. Ali, H. A. El-Ghareeb",
    "venue": "Journal of Theoretical and Applied Information Technology",
    "year": "2018"
  },
  {
    "type": "journal",
    "title": "E-government adoption in Egypt: analysis, challenges and prospects",
    "authors": "A. N. H. Zaied, A. H. Ali, H. A. El-Ghareeb",
    "venue": "International Journal of Engineering Trends and Technology, vol. 52, no. 2, pp. 70–79",
    "year": "2017"
  },
  {
    "type": "journal",
    "title": "Context-aware mobile cloud computing: applications, limitations and a novel new solution",
    "authors": "R. El Stohy, H. A. El-Ghareeb, N. E. Khamessy",
    "venue": "International Journal on Information Technologies and Security",
    "year": "2017"
  },
  {
    "type": "journal",
    "title": "A middle layer solution to support ACID properties for NoSQL databases",
    "authors": "A. E. Lotfy, A. I. Saleh, H. A. El-Ghareeb, H. A. Ali",
    "venue": "Journal of King Saud University – Computer and Information Sciences",
    "year": "2016",
    "doi": "10.1016/j.jksuci.2015.05.003"
  },
  {
    "type": "journal",
    "title": "A proposed system for push messaging on Android",
    "authors": "R. Elstohy, N. E. Khamessy, H. A. El-Ghareeb",
    "venue": "International Journal of Interactive Mobile Technologies",
    "year": "2016",
    "doi": "10.3991/ijim.v10i3.5567"
  },
  {
    "type": "journal",
    "title": "Push-notification service for enhancing the relation between parents and educational institutions: a case study on Egyptian schools",
    "authors": "R. A. S. A. El Stohy, H. A. El-Ghareeb, N. E. Khamessy",
    "venue": "IJIMT / IRJECE",
    "year": "2016"
  },
  {
    "type": "journal",
    "title": "Integrating software agents and web services in an SOA-based cloud-services discovery framework",
    "authors": "N. A. Nabeeh, H. A. El-Ghareeb, A. M. Riad",
    "venue": "Journal of Convergence Information Technology",
    "year": "2015"
  },
  {
    "type": "journal",
    "title": "Review of cloud-services discovery",
    "authors": "N. A. Nabeeh, H. A. El-Ghareeb, A. M. Riad",
    "venue": "Advances in Information Sciences and Service Sciences",
    "year": "2015"
  },
  {
    "type": "journal",
    "title": "Introduction to develop some software programs for dealing with neutrosophic sets",
    "authors": "A. A. Salama, H. A. El-Ghareeb, A. M. Manie, F. Smarandache",
    "venue": "Infinite Study",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Utilizing neutrosophic set in social-network analysis e-learning systems",
    "authors": "A. A. Salama, H. A. El-Ghareeb, A. M. Manie, M. Lotfy",
    "venue": "International Journal of Information Science and Intelligent System",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Design and implementation of neutrosophic data operations using object-oriented programming",
    "authors": "A. A. Salama, M. A. Elfattah, H. A. El-Ghareeb, A. M. Manie",
    "venue": "International Journal of Computer Application",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Hybrid Heuristic Algorithm for solving Capacitated Vehicle Routing problem",
    "authors": "M. M. AbdElAziz, H. A. El-Ghareeb, M. S. Ksasy",
    "venue": "International Journal of Computers and Technology",
    "year": "2014",
    "doi": "10.24297/ijct.v12i9.2824"
  },
  {
    "type": "journal",
    "title": "Subject recommendation using ontology for computer-science ACM curricula",
    "authors": "M. Lotfy, A. A. Salama, H. A. El-Ghareeb, M. A. El-dosuky",
    "venue": "International Journal of Information Science and Intelligent System",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Implementation of cloud-based virtual labs for educational purposes",
    "authors": "H. A. Ali, H. A. El-Ghareeb",
    "venue": "IJCSNS / Advances in Information Sciences and Service Sciences",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Online social-learning suggestion system based on student behavior",
    "authors": "M. Yaqub, A. M. Riad, H. M. El-Bakry, H. A. El-Ghareeb",
    "venue": "International Journal of Advance Foundation and Research in Computer",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Review in finding-path problem classification and algorithms in vehicle routing",
    "authors": "M. M. A. El Aziz, H. A. El-Ghareeb, M. S. M. Ksasy",
    "venue": "International Journal of Information Science and Intelligent Systems",
    "year": "2014"
  },
  {
    "type": "journal",
    "title": "Adaptive e-learning system based on learning interactivity",
    "authors": "M. Yaqub, A. M. Riad, H. A. El-Ghareeb",
    "venue": "International Journal of Advanced Foundation and Research in Computer",
    "year": "2014",
    "doi": "10.47277/IJCNCS/2(3)2"
  },
  {
    "type": "journal",
    "title": "Particle swarm optimization to improve a hybrid heuristic algorithm for solving capacitated vehicle routing problem",
    "authors": "M. M. AbdElAziz, H. A. El-Ghareeb, M. S. Ksasy",
    "venue": "International Journal of Intelligent Computing and Information Sciences",
    "year": "2014",
    "doi": "10.21608/ijicis.2014.15775"
  },
  {
    "type": "journal",
    "title": "Empowering adaptive lectures through activation of intelligent and Web 2.0 technologies",
    "authors": "H. A. El-Ghareeb, A. M. Riad",
    "venue": "International Journal on E-Learning",
    "year": "2011"
  },
  {
    "type": "journal",
    "title": "Supporting Online Lectures with Adaptive and Intelligent Features",
    "authors": "A. M. Riad, H. K. Elminir, H. M. El-Bakry, H. A. El-Ghareeb",
    "venue": "Advances in Information Sciences and Service Sciences",
    "year": "2011",
    "doi": "10.4156/aiss.vol3.issue1.6"
  },
  {
    "type": "journal",
    "title": "Review of e-learning systems convergence from traditional systems to services-based adaptive and intelligent systems",
    "authors": "A. M. Riad, H. K. Elminir, H. A. El-Ghareeb",
    "venue": "Journal of Convergence Information Technology",
    "year": "2009"
  },
  {
    "type": "journal",
    "title": "E-learning and management information systems: universities need both",
    "authors": "H. A. El-Ghareeb",
    "venue": "eLearn Magazine",
    "year": "2009",
    "doi": "10.1145/1599450.1621693"
  },
  {
    "type": "journal",
    "title": "Evaluation of utilizing SOA as a suitable solution to align University MIS and Learning Management Systems",
    "authors": "A. M. Riad, H. K. El-Minir, H. A. El-Ghareeb",
    "venue": "Turkish Online Journal of Distance Education",
    "year": "2009"
  },
  {
    "type": "journal",
    "title": "Mapping different software-architecture paradigms to different integration techniques",
    "authors": "A. M. Riad, H. M. El-Bakry, H. A. El-Ghareeb",
    "venue": "Journal of Convergence Information Technology",
    "year": "2009",
    "doi": "10.4156/jcit.vol4.issue2.riad"
  },
  {
    "type": "journal",
    "title": "A service-oriented architecture to integrate mobile assessment in Learning Management Systems",
    "authors": "A. M. Riad, H. A. El-Ghareeb",
    "venue": "Turkish Online Journal of Distance Education",
    "year": "2008",
    "doi": "10.17718/tojde.14156"
  },
  {
    "type": "journal",
    "title": "An adapted SOA-based Learning-Management-System for mobile assessment",
    "authors": "A. M. Riad, H. A. El-Ghareeb",
    "venue": "Egyptian Informatics Journal",
    "year": "2008"
  },
  {
    "type": "journal",
    "title": "A service-oriented architecture to integrate web services and agents in course-management systems",
    "authors": "A. M. Riad, H. A. El-Ghareeb",
    "venue": "Egyptian Informatics Journal",
    "year": "2007"
  },
  {
    "type": "journal",
    "title": "New architecture for mobile news-agent system",
    "authors": "A. M. Riad, H. A. El-Ghareeb",
    "venue": "Egyptian Informatics Journal",
    "year": "2007"
  },
  {
    "type": "conference",
    "title": "Measuring and Evaluating Frameworks for IT Service Quality in the IT Industry: A Comparative Study",
    "authors": "N. Elmobark, H. A. El-Ghareeb, S. Elhishi",
    "venue": "2023 International Conference on Artificial Intelligence Science and Applications in Industry and Society (CAISAIS)",
    "year": "2023",
    "doi": "10.1109/caisais59399.2023.10270071"
  },
  {
    "type": "conference",
    "title": "Framework for providing context-aware mobile cloud services",
    "authors": "R. Elstohy, H. A. El-Ghareeb, N. E. Khamessy",
    "venue": "2018 International Conference on Innovative Trends in Computer Engineering (ITCE)",
    "year": "2018",
    "doi": "10.1109/itce.2018.8316606"
  },
  {
    "type": "chapter",
    "title": "Intelligent and adaptive microservices and neutrosophic-based learning management systems",
    "authors": "H. A. El-Ghareeb",
    "venue": "Optimization Theory Based on Neutrosophic and Plithogenic Sets",
    "year": "2020",
    "doi": "10.1016/b978-0-12-819670-0.00004-4"
  },
  {
    "type": "chapter",
    "title": "Neutrosophic-based domain-specific languages and rules engine to ensure data sovereignty and consensus achievement in microservices architecture",
    "authors": "H. A. El-Ghareeb",
    "venue": "Optimization Theory Based on Neutrosophic and Plithogenic Sets",
    "year": "2020",
    "doi": "10.1016/b978-0-12-819670-0.00002-0"
  },
  {
    "type": "chapter",
    "title": "Neutrosophic-based recommender for eLearning systems",
    "authors": "H. A. El-Ghareeb",
    "venue": "Optimization Theory Based on Neutrosophic and Plithogenic Sets",
    "year": "2020",
    "doi": "10.1016/b978-0-12-819670-0.00009-3"
  },
  {
    "type": "book",
    "title": "Optimizing Service-Oriented Architecture to Support E-Learning: Pedagogically and Technically Optimized Adaptive and Intelligent E-Learning",
    "authors": "H. A. El-Ghareeb",
    "venue": "LAP Lambert Academic Publishing",
    "year": "2012",
    "note": "ISBN 3847311875 · Published Ph.D. dissertation"
  },
  {
    "type": "book",
    "title": "Evaluation of Service-Oriented Architecture in e-Learning: Integrating Both LMS and UMIS",
    "authors": "H. A. El-Ghareeb",
    "venue": "",
    "year": "",
    "note": "ISBN 3838355385 · Published M.Sc. thesis"
  },
  {
    "type": "book",
    "title": "Enterprise Integration – Opportunities and Challenges",
    "authors": "H. A. El-Ghareeb",
    "venue": "",
    "year": "",
    "note": "ISBN 3659371793"
  }
];
