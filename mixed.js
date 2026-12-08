// Original school-style practice; no scanned student papers are published.
const MIXED_VISUALS={"oc": "<div class=\"data-wrap\"><table class=\"question-table\"><caption>Production combinations</caption><thead><tr><th>Combination</th><th>Machines</th><th>Food (tonnes)</th></tr></thead><tbody><tr><th>A</th><td>10</td><td>60</td></tr><tr><th>B</th><td>14</td><td>40</td></tr></tbody></table></div>", "schedule": "<div class=\"data-wrap\"><table class=\"question-table\"><caption>Market schedule (units per week)</caption><thead><tr><th>Price ($)</th><th>Quantity demanded</th><th>Quantity supplied</th></tr></thead><tbody><tr><td>2</td><td>100</td><td>20</td></tr><tr><td>4</td><td>80</td><td>40</td></tr><tr><td>6</td><td>60</td><td>60</td></tr><tr><td>8</td><td>40</td><td>80</td></tr></tbody></table></div>", "ppc": "<svg class=\"graph\" viewBox=\"0 0 480 270\" role=\"img\" aria-label=\"PPC with A and B on the frontier, U inside and X outside. Consumer goods on horizontal axis and capital goods on vertical axis.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"sans-serif\" font-size=\"15\" fill=\"#172f39\"><path d=\"M60 25V225H430\" fill=\"none\" stroke=\"#60717b\" stroke-width=\"2\"/><text x=\"43\" y=\"245\">0</text><text x=\"12\" y=\"18\">Capital goods</text><text x=\"315\" y=\"256\">Consumer goods</text><path d=\"M60 50 C220 50 370 95 390 225\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"3\"/><circle cx=\"160\" cy=\"57\" r=\"4\"/><text x=\"165\" y=\"47\">A</text><circle cx=\"330\" cy=\"128\" r=\"4\"/><text x=\"337\" y=\"125\">B</text><circle cx=\"170\" cy=\"170\" r=\"4\"/><text x=\"180\" y=\"175\">U</text><circle cx=\"360\" cy=\"65\" r=\"4\"/><text x=\"370\" y=\"70\">X</text><text x=\"400\" y=\"206\">PPC</text></g></svg>", "supplymove": "<svg class=\"graph\" viewBox=\"0 0 480 270\" role=\"img\" aria-label=\"Upward-sloping supply. A at P1 Q1; B at higher P2 Q2. Both points are on the same S.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"sans-serif\" font-size=\"15\" fill=\"#172f39\"><path d=\"M60 25V225H430\" fill=\"none\" stroke=\"#60717b\" stroke-width=\"2\"/><text x=\"43\" y=\"245\">0</text><text x=\"22\" y=\"20\">Price</text><text x=\"385\" y=\"254\">Quantity</text><path d=\"M90 210L390 45\" stroke=\"#126e66\" stroke-width=\"3\"/><text x=\"397\" y=\"45\">S</text><path d=\"M60 160.5H180V225M60 94.5H300V225\" fill=\"none\" stroke=\"#60717b\" stroke-dasharray=\"4 4\"/><text x=\"29\" y=\"165\">P1</text><text x=\"29\" y=\"99\">P2</text><text x=\"169\" y=\"246\">Q1</text><text x=\"289\" y=\"246\">Q2</text><text x=\"180\" y=\"151\">A</text><text x=\"300\" y=\"85\">B</text></g></svg>", "supplyshift": "<svg class=\"graph\" viewBox=\"0 0 480 270\" role=\"img\" aria-label=\"Demand D is unchanged. Supply shifts right from S1 to S2.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"sans-serif\" font-size=\"15\" fill=\"#172f39\"><path d=\"M60 25V225H430\" fill=\"none\" stroke=\"#60717b\" stroke-width=\"2\"/><text x=\"43\" y=\"245\">0</text><text x=\"22\" y=\"20\">Price</text><text x=\"385\" y=\"254\">Quantity</text><path d=\"M85 50L410 205\" stroke=\"#5d4c9e\" stroke-width=\"3\"/><path d=\"M90 210L300 40\" stroke=\"#688a8b\" stroke-width=\"3\"/><path d=\"M175 210L385 40\" stroke=\"#126e66\" stroke-width=\"3\"/><text x=\"303\" y=\"34\">S1</text><text x=\"388\" y=\"34\">S2</text><text x=\"414\" y=\"210\">D</text><path d=\"M235 125H299l-9 -5m9 5-9 5\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"2\"/></g></svg>", "pedchoices": "<svg class=\"graph\" viewBox=\"0 0 480 270\" role=\"img\" aria-label=\"Four labelled diagrams: A slopes downward, B is vertical, C is horizontal, D slopes upward.\" xmlns=\"http://www.w3.org/2000/svg\"><g font-family=\"sans-serif\" font-size=\"15\" fill=\"#172f39\"><text x=\"50\" y=\"48\">Diagram A</text><path d=\"M35 75V205H125\" fill=\"none\" stroke=\"#60717b\"/><text x=\"23\" y=\"72\">P</text><text x=\"120\" y=\"225\">Q</text><path d=\"M50 100L115 185\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"3\"/><text x=\"168\" y=\"48\">Diagram B</text><path d=\"M153 75V205H243\" fill=\"none\" stroke=\"#60717b\"/><text x=\"141\" y=\"72\">P</text><text x=\"238\" y=\"225\">Q</text><path d=\"M201 90V195\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"3\"/><text x=\"286\" y=\"48\">Diagram C</text><path d=\"M271 75V205H361\" fill=\"none\" stroke=\"#60717b\"/><text x=\"259\" y=\"72\">P</text><text x=\"356\" y=\"225\">Q</text><path d=\"M280 145H356\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"3\"/><text x=\"404\" y=\"48\">Diagram D</text><path d=\"M389 75V205H479\" fill=\"none\" stroke=\"#60717b\"/><text x=\"377\" y=\"72\">P</text><text x=\"474\" y=\"225\">Q</text><path d=\"M404 185L469 100\" fill=\"none\" stroke=\"#126e66\" stroke-width=\"3\"/></g></svg>"};
BANK.push(...[
  {
    "id": "mixed-1-1",
    "ch": 1,
    "q": [
      "Which statement best explains why all economies face scarcity?",
      "Which statement best explains why all economies face scarcity?"
    ],
    "opts": [
      [
        "Resources are limited but human wants are unlimited.",
        "Resources are limited but human wants are unlimited."
      ],
      [
        "Only poor countries have limited resources.",
        "Only poor countries have limited resources."
      ],
      [
        "Every good has a money price.",
        "Every good has a money price."
      ],
      [
        "Governments can satisfy all wants by printing money.",
        "Governments can satisfy all wants by printing money."
      ]
    ],
    "a": 0,
    "e": [
      "Scarcity is the basic economic problem: available resources cannot satisfy all wants.",
      "Scarcity is the basic economic problem: available resources cannot satisfy all wants."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-1-2",
    "ch": 1,
    "q": [
      "A school provides lunch without charging students. Why is the lunch still an economic good?",
      "A school provides lunch without charging students. Why is the lunch still an economic good?"
    ],
    "opts": [
      [
        "Students pay no money for it.",
        "Students pay no money for it."
      ],
      [
        "Scarce resources are used to produce it.",
        "Scarce resources are used to produce it."
      ],
      [
        "It is provided by the public sector.",
        "It is provided by the public sector."
      ],
      [
        "Food is always unlimited.",
        "Food is always unlimited."
      ]
    ],
    "a": 1,
    "e": [
      "A zero price to the consumer does not remove the opportunity cost of ingredients, labour and equipment.",
      "A zero price to the consumer does not remove the opportunity cost of ingredients, labour and equipment."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-1-3",
    "ch": 1,
    "q": [
      "Which item is most clearly a need rather than a want?",
      "Which item is most clearly a need rather than a want?"
    ],
    "opts": [
      [
        "A designer watch",
        "A designer watch"
      ],
      [
        "A holiday abroad",
        "A holiday abroad"
      ],
      [
        "Safe drinking water",
        "Safe drinking water"
      ],
      [
        "The latest games console",
        "The latest games console"
      ]
    ],
    "a": 2,
    "e": [
      "A need is essential for survival; safe drinking water meets this definition.",
      "A need is essential for survival; safe drinking water meets this definition."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-1-4",
    "ch": 1,
    "q": [
      "Which organisation belongs to the public sector?",
      "Which organisation belongs to the public sector?"
    ],
    "opts": [
      [
        "A family-owned bakery",
        "A family-owned bakery"
      ],
      [
        "A company owned by private shareholders",
        "A company owned by private shareholders"
      ],
      [
        "A privately owned shop open to everyone",
        "A privately owned shop open to everyone"
      ],
      [
        "A hospital owned and operated by the government",
        "A hospital owned and operated by the government"
      ]
    ],
    "a": 3,
    "e": [
      "Public-sector organisations are owned or controlled by government. Being open to the public does not make a shop public sector.",
      "Public-sector organisations are owned or controlled by government. Being open to the public does not make a shop public sector."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-1-5",
    "ch": 1,
    "q": [
      "Which is a service rather than a good?",
      "Which is a service rather than a good?"
    ],
    "opts": [
      [
        "A haircut",
        "A haircut"
      ],
      [
        "A bicycle",
        "A bicycle"
      ],
      [
        "A textbook",
        "A textbook"
      ],
      [
        "A bag of rice",
        "A bag of rice"
      ]
    ],
    "a": 0,
    "e": [
      "A service is an activity provided for someone; the other options are physical goods.",
      "A service is an activity provided for someone; the other options are physical goods."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-2-1",
    "ch": 2,
    "q": [
      "Which resource is classified as capital in economics?",
      "Which resource is classified as capital in economics?"
    ],
    "opts": [
      [
        "Money in a customer’s wallet",
        "Money in a customer’s wallet"
      ],
      [
        "An oven used by a bakery",
        "An oven used by a bakery"
      ],
      [
        "The baker’s physical effort",
        "The baker’s physical effort"
      ],
      [
        "Water used in making bread",
        "Water used in making bread"
      ]
    ],
    "a": 1,
    "e": [
      "Capital consists of human-made resources used in production, such as ovens and machinery.",
      "Capital consists of human-made resources used in production, such as ovens and machinery."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-2-2",
    "ch": 2,
    "q": [
      "Which pair correctly matches a factor of production with its reward?",
      "Which pair correctly matches a factor of production with its reward?"
    ],
    "opts": [
      [
        "Labour — profit",
        "Labour — profit"
      ],
      [
        "Enterprise — wages",
        "Enterprise — wages"
      ],
      [
        "Land — rent",
        "Land — rent"
      ],
      [
        "Capital — rent",
        "Capital — rent"
      ]
    ],
    "a": 2,
    "e": [
      "The standard factor rewards are land: rent; labour: wages; capital: interest; enterprise: profit.",
      "The standard factor rewards are land: rent; labour: wages; capital: interest; enterprise: profit."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-2-3",
    "ch": 2,
    "q": [
      "A worker is willing to move city but lacks the qualifications for a new job. Which description is correct?",
      "A worker is willing to move city but lacks the qualifications for a new job. Which description is correct?"
    ],
    "opts": [
      [
        "Occupationally mobile but geographically immobile",
        "Occupationally mobile but geographically immobile"
      ],
      [
        "Both occupationally and geographically immobile",
        "Both occupationally and geographically immobile"
      ],
      [
        "Qualifications affect only geographical mobility",
        "Qualifications affect only geographical mobility"
      ],
      [
        "Geographically mobile but occupationally immobile",
        "Geographically mobile but occupationally immobile"
      ]
    ],
    "a": 3,
    "e": [
      "Geographical mobility concerns changing location; occupational mobility concerns changing jobs or uses.",
      "Geographical mobility concerns changing location; occupational mobility concerns changing jobs or uses."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-2-4",
    "ch": 2,
    "q": [
      "Six workers produce 180 chairs per week. What is labour productivity?",
      "Six workers produce 180 chairs per week. What is labour productivity?"
    ],
    "opts": [
      [
        "30 chairs per worker per week",
        "30 chairs per worker per week"
      ],
      [
        "6 chairs per worker per week",
        "6 chairs per worker per week"
      ],
      [
        "180 chairs per worker per week",
        "180 chairs per worker per week"
      ],
      [
        "1,080 chairs per worker per week",
        "1,080 chairs per worker per week"
      ]
    ],
    "a": 0,
    "e": [
      "Output per worker = 180 / 6 = 30 chairs per worker per week.",
      "Output per worker = 180 / 6 = 30 chairs per worker per week."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-2-5",
    "ch": 2,
    "q": [
      "Which change most directly improves the quality of labour?",
      "Which change most directly improves the quality of labour?"
    ],
    "opts": [
      [
        "Increasing the number of untrained workers",
        "Increasing the number of untrained workers"
      ],
      [
        "Training workers to use machinery more effectively",
        "Training workers to use machinery more effectively"
      ],
      [
        "Extending opening hours without training",
        "Extending opening hours without training"
      ],
      [
        "Building more identical factory buildings",
        "Building more identical factory buildings"
      ]
    ],
    "a": 1,
    "e": [
      "Training improves workers’ skills and can raise productivity. More workers increases quantity, not necessarily quality.",
      "Training improves workers’ skills and can raise productivity. More workers increases quantity, not necessarily quality."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-3-1",
    "ch": 3,
    "q": [
      "What is opportunity cost?",
      "What is opportunity cost?"
    ],
    "opts": [
      [
        "All alternatives added together",
        "All alternatives added together"
      ],
      [
        "Only the money paid for a product",
        "Only the money paid for a product"
      ],
      [
        "The next-best alternative forgone",
        "The next-best alternative forgone"
      ],
      [
        "The difference between revenue and cost",
        "The difference between revenue and cost"
      ]
    ],
    "a": 2,
    "e": [
      "Opportunity cost is the single best alternative sacrificed when making a choice.",
      "Opportunity cost is the single best alternative sacrificed when making a choice."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-3-2",
    "ch": 3,
    "q": [
      "A student chooses a lesson instead of an available job paying $18 per hour. The next-best use of that hour is the job. What earnings are forgone?",
      "A student chooses a lesson instead of an available job paying $18 per hour. The next-best use of that hour is the job. What earnings are forgone?"
    ],
    "opts": [
      [
        "$0",
        "$0"
      ],
      [
        "$9",
        "$9"
      ],
      [
        "$36",
        "$36"
      ],
      [
        "$18",
        "$18"
      ]
    ],
    "a": 3,
    "e": [
      "The opportunity cost in forgone earnings is the $18 that could have been earned in that hour.",
      "The opportunity cost in forgone earnings is the $18 that could have been earned in that hour."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-3-3",
    "ch": 3,
    "q": [
      "A bicycle originally cost $400 and can now be sold for $160. What is the current opportunity cost of giving it away?",
      "A bicycle originally cost $400 and can now be sold for $160. What is the current opportunity cost of giving it away?"
    ],
    "opts": [
      [
        "$160",
        "$160"
      ],
      [
        "$400",
        "$400"
      ],
      [
        "$240",
        "$240"
      ],
      [
        "$560",
        "$560"
      ]
    ],
    "a": 0,
    "e": [
      "Giving it away sacrifices the current $160 resale opportunity. The original purchase payment is a sunk cost.",
      "Giving it away sacrifices the current $160 resale opportunity. The original purchase payment is a sunk cost."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-3-4",
    "ch": 3,
    "q": [
      "The economy moves from combination A to B in the table. What is the opportunity cost of each extra machine?",
      "The economy moves from combination A to B in the table. What is the opportunity cost of each extra machine?"
    ],
    "opts": [
      [
        "2 tonnes of food",
        "2 tonnes of food"
      ],
      [
        "5 tonnes of food",
        "5 tonnes of food"
      ],
      [
        "10 tonnes of food",
        "10 tonnes of food"
      ],
      [
        "20 tonnes of food",
        "20 tonnes of food"
      ]
    ],
    "a": 1,
    "e": [
      "Food sacrificed = 60 - 40 = 20 tonnes. Extra machines = 14 - 10 = 4. Cost per extra machine = 20 / 4 = 5 tonnes.",
      "Food sacrificed = 60 - 40 = 20 tonnes. Extra machines = 14 - 10 = 4. Cost per extra machine = 20 / 4 = 5 tonnes."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "oc"
  },
  {
    "id": "mixed-3-5",
    "ch": 3,
    "q": [
      "A council builds a sports centre. Its next-best use of the same funds was a library. What is the opportunity cost?",
      "A council builds a sports centre. Its next-best use of the same funds was a library. What is the opportunity cost?"
    ],
    "opts": [
      [
        "All possible council projects",
        "All possible council projects"
      ],
      [
        "The sports centre’s future revenue",
        "The sports centre’s future revenue"
      ],
      [
        "The library services forgone",
        "The library services forgone"
      ],
      [
        "The wages of every council employee",
        "The wages of every council employee"
      ]
    ],
    "a": 2,
    "e": [
      "The opportunity cost is the next-best alternative sacrificed: the library and its services.",
      "The opportunity cost is the next-best alternative sacrificed: the library and its services."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-4-1",
    "ch": 4,
    "q": [
      "Which point in the PPC diagram shows spare productive capacity?",
      "Which point in the PPC diagram shows spare productive capacity?"
    ],
    "opts": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "X",
        "X"
      ],
      [
        "U",
        "U"
      ]
    ],
    "a": 3,
    "e": [
      "U is inside the PPC, indicating idle or inefficiently used resources. A and B are efficient; X is currently unattainable.",
      "U is inside the PPC, indicating idle or inefficiently used resources. A and B are efficient; X is currently unattainable."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "ppc"
  },
  {
    "id": "mixed-4-2",
    "ch": 4,
    "q": [
      "Which change is most likely to shift an economy’s PPC outwards?",
      "Which change is most likely to shift an economy’s PPC outwards?"
    ],
    "opts": [
      [
        "An increase in productive machinery",
        "An increase in productive machinery"
      ],
      [
        "More existing workers become unemployed",
        "More existing workers become unemployed"
      ],
      [
        "Resources move from food to clothing",
        "Resources move from food to clothing"
      ],
      [
        "Consumers buy fewer products",
        "Consumers buy fewer products"
      ]
    ],
    "a": 0,
    "e": [
      "More productive capital increases maximum productive capacity and shifts the PPC outwards.",
      "More productive capital increases maximum productive capacity and shifts the PPC outwards."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-4-3",
    "ch": 4,
    "q": [
      "Unemployed workers return to existing factories. Which PPC change best represents this?",
      "Unemployed workers return to existing factories. Which PPC change best represents this?"
    ],
    "opts": [
      [
        "An inward shift of the PPC",
        "An inward shift of the PPC"
      ],
      [
        "A movement from inside towards the existing PPC",
        "A movement from inside towards the existing PPC"
      ],
      [
        "A movement from the curve to an unattainable point",
        "A movement from the curve to an unattainable point"
      ],
      [
        "An automatic outward shift of the PPC",
        "An automatic outward shift of the PPC"
      ]
    ],
    "a": 1,
    "e": [
      "Using idle resources raises actual output without necessarily changing productive capacity.",
      "Using idle resources raises actual output without necessarily changing productive capacity."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-4-4",
    "ch": 4,
    "q": [
      "The economy moves from A to B on the PPC. What happens?",
      "The economy moves from A to B on the PPC. What happens?"
    ],
    "opts": [
      [
        "Both outputs necessarily increase.",
        "Both outputs necessarily increase."
      ],
      [
        "Productive capacity increases.",
        "Productive capacity increases."
      ],
      [
        "More consumer goods are produced and some capital goods are sacrificed.",
        "More consumer goods are produced and some capital goods are sacrificed."
      ],
      [
        "The economy moves to an unattainable position.",
        "The economy moves to an unattainable position."
      ]
    ],
    "a": 2,
    "e": [
      "Movement along the PPC reallocates existing resources. Extra consumer goods require sacrificing capital goods.",
      "Movement along the PPC reallocates existing resources. Extra consumer goods require sacrificing capital goods."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "ppc"
  },
  {
    "id": "mixed-4-5",
    "ch": 4,
    "q": [
      "What does a straight-line PPC show?",
      "What does a straight-line PPC show?"
    ],
    "opts": [
      [
        "Zero opportunity cost",
        "Zero opportunity cost"
      ],
      [
        "Increasing unemployment at every point",
        "Increasing unemployment at every point"
      ],
      [
        "Unlimited productive resources",
        "Unlimited productive resources"
      ],
      [
        "Constant opportunity cost",
        "Constant opportunity cost"
      ]
    ],
    "a": 3,
    "e": [
      "A straight PPC has a constant trade-off: the same amount of one good is sacrificed for each extra unit of the other.",
      "A straight PPC has a constant trade-off: the same amount of one good is sacrificed for each extra unit of the other."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-5-1",
    "ch": 5,
    "q": [
      "Which is NOT one of the three basic resource-allocation questions?",
      "Which is NOT one of the three basic resource-allocation questions?"
    ],
    "opts": [
      [
        "How can all wants be eliminated?",
        "How can all wants be eliminated?"
      ],
      [
        "What should be produced?",
        "What should be produced?"
      ],
      [
        "How should output be produced?",
        "How should output be produced?"
      ],
      [
        "For whom should output be produced?",
        "For whom should output be produced?"
      ]
    ],
    "a": 0,
    "e": [
      "The three allocation questions concern what, how and for whom to produce.",
      "The three allocation questions concern what, how and for whom to produce."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-5-2",
    "ch": 5,
    "q": [
      "A higher price encourages firms to expand output. Which function of price is illustrated?",
      "A higher price encourages firms to expand output. Which function of price is illustrated?"
    ],
    "opts": [
      [
        "Elimination of scarcity",
        "Elimination of scarcity"
      ],
      [
        "Incentive",
        "Incentive"
      ],
      [
        "Public ownership",
        "Public ownership"
      ],
      [
        "Equal distribution of income",
        "Equal distribution of income"
      ]
    ],
    "a": 1,
    "e": [
      "A higher price can increase the potential return from supplying extra output, providing an incentive.",
      "A higher price can increase the potential return from supplying extra output, providing an incentive."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-5-3",
    "ch": 5,
    "q": [
      "Which topic is microeconomic?",
      "Which topic is microeconomic?"
    ],
    "opts": [
      [
        "The national unemployment rate",
        "The national unemployment rate"
      ],
      [
        "Inflation across the whole economy",
        "Inflation across the whole economy"
      ],
      [
        "The effect of a bread tax on the bread market",
        "The effect of a bread tax on the bread market"
      ],
      [
        "Growth in total national output",
        "Growth in total national output"
      ]
    ],
    "a": 2,
    "e": [
      "Microeconomics studies individual markets, consumers and firms. The other options concern the whole economy.",
      "Microeconomics studies individual markets, consumers and firms. The other options concern the whole economy."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-5-4",
    "ch": 5,
    "q": [
      "In a market system, who directly creates demand for goods and services?",
      "In a market system, who directly creates demand for goods and services?"
    ],
    "opts": [
      [
        "Only the firms producing them",
        "Only the firms producing them"
      ],
      [
        "Only the central bank",
        "Only the central bank"
      ],
      [
        "Only government ministries",
        "Only government ministries"
      ],
      [
        "Consumers who are willing and able to buy",
        "Consumers who are willing and able to buy"
      ]
    ],
    "a": 3,
    "e": [
      "Effective demand comes from buyers with both willingness and purchasing ability.",
      "Effective demand comes from buyers with both willingness and purchasing ability."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-5-5",
    "ch": 5,
    "q": [
      "A rising market price tells firms that a product has become more scarce relative to demand. Which function is illustrated?",
      "A rising market price tells firms that a product has become more scarce relative to demand. Which function is illustrated?"
    ],
    "opts": [
      [
        "Signalling",
        "Signalling"
      ],
      [
        "Depreciation",
        "Depreciation"
      ],
      [
        "Geographical mobility",
        "Geographical mobility"
      ],
      [
        "Production planning by government",
        "Production planning by government"
      ]
    ],
    "a": 0,
    "e": [
      "Prices transmit information about relative scarcity; this is the signalling function.",
      "Prices transmit information about relative scarcity; this is the signalling function."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-6-1",
    "ch": 6,
    "q": [
      "Which change causes an extension of demand for cinema tickets, other things equal?",
      "Which change causes an extension of demand for cinema tickets, other things equal?"
    ],
    "opts": [
      [
        "An increase in consumer income",
        "An increase in consumer income"
      ],
      [
        "A fall in the price of cinema tickets",
        "A fall in the price of cinema tickets"
      ],
      [
        "More popular films",
        "More popular films"
      ],
      [
        "A rise in the price of a substitute leisure activity",
        "A rise in the price of a substitute leisure activity"
      ]
    ],
    "a": 1,
    "e": [
      "An extension is movement along D caused by a fall in the product’s own price. Other demand determinants shift D.",
      "An extension is movement along D caused by a fall in the product’s own price. Other demand determinants shift D."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-6-2",
    "ch": 6,
    "q": [
      "Tea and coffee are substitutes. The price of coffee rises. What is the likely effect on the demand for tea?",
      "Tea and coffee are substitutes. The price of coffee rises. What is the likely effect on the demand for tea?"
    ],
    "opts": [
      [
        "Tea demand shifts left.",
        "Tea demand shifts left."
      ],
      [
        "There is only a movement up the tea demand curve.",
        "There is only a movement up the tea demand curve."
      ],
      [
        "Tea demand shifts right.",
        "Tea demand shifts right."
      ],
      [
        "Tea supply must shift left.",
        "Tea supply must shift left."
      ]
    ],
    "a": 2,
    "e": [
      "Some buyers switch from coffee to tea, increasing tea demand at each tea price.",
      "Some buyers switch from coffee to tea, increasing tea demand at each tea price."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-6-3",
    "ch": 6,
    "q": [
      "Printers and ink are complements. Printer prices rise and fewer printers are bought. What is the likely effect on ink?",
      "Printers and ink are complements. Printer prices rise and fewer printers are bought. What is the likely effect on ink?"
    ],
    "opts": [
      [
        "Demand for ink increases.",
        "Demand for ink increases."
      ],
      [
        "Ink supply must increase.",
        "Ink supply must increase."
      ],
      [
        "Quantity demanded of ink must rise at every price.",
        "Quantity demanded of ink must rise at every price."
      ],
      [
        "Demand for ink decreases.",
        "Demand for ink decreases."
      ]
    ],
    "a": 3,
    "e": [
      "Fewer printer purchases can reduce demand for the ink used with printers.",
      "Fewer printer purchases can reduce demand for the ink used with printers."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-6-4",
    "ch": 6,
    "q": [
      "Which change would shift demand for a normal good to the right?",
      "Which change would shift demand for a normal good to the right?"
    ],
    "opts": [
      [
        "A rise in consumers’ incomes",
        "A rise in consumers’ incomes"
      ],
      [
        "A fall in the product’s own price",
        "A fall in the product’s own price"
      ],
      [
        "A rise in production costs",
        "A rise in production costs"
      ],
      [
        "A fall in the number of buyers",
        "A fall in the number of buyers"
      ]
    ],
    "a": 0,
    "e": [
      "For a normal good, higher income raises demand at each price. An own-price fall causes a movement along D.",
      "For a normal good, higher income raises demand at each price. An own-price fall causes a movement along D."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-6-5",
    "ch": 6,
    "q": [
      "At a price of $5, consumer A demands 3 units, B demands 4 and C demands 2. What is market quantity demanded at $5?",
      "At a price of $5, consumer A demands 3 units, B demands 4 and C demands 2. What is market quantity demanded at $5?"
    ],
    "opts": [
      [
        "3 units",
        "3 units"
      ],
      [
        "9 units",
        "9 units"
      ],
      [
        "5 units",
        "5 units"
      ],
      [
        "$45",
        "$45"
      ]
    ],
    "a": 1,
    "e": [
      "Market demand adds consumers’ quantities at the same price: 3 + 4 + 2 = 9 units.",
      "Market demand adds consumers’ quantities at the same price: 3 + 4 + 2 = 9 units."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-7-1",
    "ch": 7,
    "q": [
      "Which change causes a contraction of supply of tomato sauce?",
      "Which change causes a contraction of supply of tomato sauce?"
    ],
    "opts": [
      [
        "A rise in a tax on suppliers",
        "A rise in a tax on suppliers"
      ],
      [
        "A poor tomato harvest",
        "A poor tomato harvest"
      ],
      [
        "A fall in the selling price of tomato sauce",
        "A fall in the selling price of tomato sauce"
      ],
      [
        "An increase in energy costs",
        "An increase in energy costs"
      ]
    ],
    "a": 2,
    "e": [
      "Contraction means movement down the same supply curve following a fall in the product’s own price. The other events shift supply left.",
      "Contraction means movement down the same supply curve following a fall in the product’s own price. The other events shift supply left."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-7-2",
    "ch": 7,
    "q": [
      "The diagram shows movement from A to B on S. What causes this movement, other things equal?",
      "The diagram shows movement from A to B on S. What causes this movement, other things equal?"
    ],
    "opts": [
      [
        "A fall in production costs",
        "A fall in production costs"
      ],
      [
        "A new producer subsidy",
        "A new producer subsidy"
      ],
      [
        "An improvement in technology",
        "An improvement in technology"
      ],
      [
        "An increase in the product’s selling price",
        "An increase in the product’s selling price"
      ]
    ],
    "a": 3,
    "e": [
      "A rise in the product’s own price produces an extension of quantity supplied along the same S curve.",
      "A rise in the product’s own price produces an extension of quantity supplied along the same S curve."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "supplymove"
  },
  {
    "id": "mixed-7-3",
    "ch": 7,
    "q": [
      "Which change is most likely to shift supply of bread to the left?",
      "Which change is most likely to shift supply of bread to the left?"
    ],
    "opts": [
      [
        "A rise in the price of flour",
        "A rise in the price of flour"
      ],
      [
        "An improvement in baking technology",
        "An improvement in baking technology"
      ],
      [
        "A subsidy to bakeries",
        "A subsidy to bakeries"
      ],
      [
        "More bakeries entering the market",
        "More bakeries entering the market"
      ]
    ],
    "a": 0,
    "e": [
      "Flour is an input. Higher input costs reduce the amount firms are willing to supply at each price.",
      "Flour is an input. Higher input costs reduce the amount firms are willing to supply at each price."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-7-4",
    "ch": 7,
    "q": [
      "A producer subsidy is introduced. What is the most likely direct effect?",
      "A producer subsidy is introduced. What is the most likely direct effect?"
    ],
    "opts": [
      [
        "Demand shifts left automatically.",
        "Demand shifts left automatically."
      ],
      [
        "Supply shifts right.",
        "Supply shifts right."
      ],
      [
        "There is only movement up the old supply curve.",
        "There is only movement up the old supply curve."
      ],
      [
        "The product becomes a free good.",
        "The product becomes a free good."
      ]
    ],
    "a": 1,
    "e": [
      "A producer subsidy lowers effective costs and increases supply at each selling price.",
      "A producer subsidy lowers effective costs and increases supply at each selling price."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-7-5",
    "ch": 7,
    "q": [
      "Which change raises the quantity supplied without shifting the supply curve?",
      "Which change raises the quantity supplied without shifting the supply curve?"
    ],
    "opts": [
      [
        "A reduction in labour cost per unit",
        "A reduction in labour cost per unit"
      ],
      [
        "An increase in the number of firms",
        "An increase in the number of firms"
      ],
      [
        "A rise in the product’s own price",
        "A rise in the product’s own price"
      ],
      [
        "A technological improvement",
        "A technological improvement"
      ]
    ],
    "a": 2,
    "e": [
      "Own-price changes cause movement along S; changes in costs, technology or supplier numbers shift S.",
      "Own-price changes cause movement along S; changes in costs, technology or supplier numbers shift S."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-8-1",
    "ch": 8,
    "q": [
      "Using the market schedule, what is the equilibrium price?",
      "Using the market schedule, what is the equilibrium price?"
    ],
    "opts": [
      [
        "$2",
        "$2"
      ],
      [
        "$4",
        "$4"
      ],
      [
        "$8",
        "$8"
      ],
      [
        "$6",
        "$6"
      ]
    ],
    "a": 3,
    "e": [
      "At $6, Qd = Qs = 60 units. Equilibrium occurs where the two quantities are equal.",
      "At $6, Qd = Qs = 60 units. Equilibrium occurs where the two quantities are equal."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "schedule"
  },
  {
    "id": "mixed-8-2",
    "ch": 8,
    "q": [
      "Using the market schedule, what occurs at a price of $4?",
      "Using the market schedule, what occurs at a price of $4?"
    ],
    "opts": [
      [
        "A shortage of 40 units",
        "A shortage of 40 units"
      ],
      [
        "A surplus of 40 units",
        "A surplus of 40 units"
      ],
      [
        "A shortage of 80 units",
        "A shortage of 80 units"
      ],
      [
        "Equilibrium at 80 units",
        "Equilibrium at 80 units"
      ]
    ],
    "a": 0,
    "e": [
      "At $4, Qd = 80 and Qs = 40. Shortage = 80 - 40 = 40 units.",
      "At $4, Qd = 80 and Qs = 40. Shortage = 80 - 40 = 40 units."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "schedule"
  },
  {
    "id": "mixed-8-3",
    "ch": 8,
    "q": [
      "Using the market schedule, what occurs at a price of $8?",
      "Using the market schedule, what occurs at a price of $8?"
    ],
    "opts": [
      [
        "A shortage of 40 units",
        "A shortage of 40 units"
      ],
      [
        "A surplus of 40 units",
        "A surplus of 40 units"
      ],
      [
        "A surplus of 80 units",
        "A surplus of 80 units"
      ],
      [
        "Equilibrium at 40 units",
        "Equilibrium at 40 units"
      ]
    ],
    "a": 1,
    "e": [
      "At $8, Qs = 80 and Qd = 40. Surplus = 80 - 40 = 40 units.",
      "At $8, Qs = 80 and Qd = 40. Surplus = 80 - 40 = 40 units."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "schedule"
  },
  {
    "id": "mixed-8-4",
    "ch": 8,
    "q": [
      "Price is above equilibrium in a freely adjusting market. Which response moves the market towards equilibrium?",
      "Price is above equilibrium in a freely adjusting market. Which response moves the market towards equilibrium?"
    ],
    "opts": [
      [
        "Price rises and both quantities rise.",
        "Price rises and both quantities rise."
      ],
      [
        "Demand must shift right and supply must shift left.",
        "Demand must shift right and supply must shift left."
      ],
      [
        "Price falls, quantity demanded rises and quantity supplied falls.",
        "Price falls, quantity demanded rises and quantity supplied falls."
      ],
      [
        "Price falls and quantity demanded falls.",
        "Price falls and quantity demanded falls."
      ]
    ],
    "a": 2,
    "e": [
      "A surplus creates downward price pressure. Adjustment takes place along the existing curves if other determinants are unchanged.",
      "A surplus creates downward price pressure. Adjustment takes place along the existing curves if other determinants are unchanged."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-8-5",
    "ch": 8,
    "q": [
      "Which condition defines market equilibrium?",
      "Which condition defines market equilibrium?"
    ],
    "opts": [
      [
        "Price is zero.",
        "Price is zero."
      ],
      [
        "Every consumer can buy an unlimited amount.",
        "Every consumer can buy an unlimited amount."
      ],
      [
        "Supply is greater than demand at every price.",
        "Supply is greater than demand at every price."
      ],
      [
        "Quantity demanded equals quantity supplied.",
        "Quantity demanded equals quantity supplied."
      ]
    ],
    "a": 3,
    "e": [
      "At equilibrium there is no shortage or surplus because Qd equals Qs.",
      "At equilibrium there is no shortage or surplus because Qd equals Qs."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-9-1",
    "ch": 9,
    "q": [
      "Supply shifts from S1 to S2 as shown, with demand unchanged. What happens to equilibrium price and quantity?",
      "Supply shifts from S1 to S2 as shown, with demand unchanged. What happens to equilibrium price and quantity?"
    ],
    "opts": [
      [
        "Price falls and quantity rises.",
        "Price falls and quantity rises."
      ],
      [
        "Price rises and quantity falls.",
        "Price rises and quantity falls."
      ],
      [
        "Both price and quantity rise.",
        "Both price and quantity rise."
      ],
      [
        "Both price and quantity fall.",
        "Both price and quantity fall."
      ]
    ],
    "a": 0,
    "e": [
      "A rightward supply shift intersects the unchanged demand curve at a lower price and a higher quantity.",
      "A rightward supply shift intersects the unchanged demand curve at a lower price and a higher quantity."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "supplyshift"
  },
  {
    "id": "mixed-9-2",
    "ch": 9,
    "q": [
      "Bread producers face higher flour costs. With demand unchanged, what is the likely equilibrium outcome?",
      "Bread producers face higher flour costs. With demand unchanged, what is the likely equilibrium outcome?"
    ],
    "opts": [
      [
        "Lower price and higher quantity",
        "Lower price and higher quantity"
      ],
      [
        "Higher price and lower quantity",
        "Higher price and lower quantity"
      ],
      [
        "Higher price and higher quantity",
        "Higher price and higher quantity"
      ],
      [
        "Lower price and lower quantity",
        "Lower price and lower quantity"
      ]
    ],
    "a": 1,
    "e": [
      "Higher costs shift supply left, raising equilibrium price and reducing quantity traded.",
      "Higher costs shift supply left, raising equilibrium price and reducing quantity traded."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-9-3",
    "ch": 9,
    "q": [
      "Restaurant meals are a normal good. Incomes rise while supply is unchanged. What happens?",
      "Restaurant meals are a normal good. Incomes rise while supply is unchanged. What happens?"
    ],
    "opts": [
      [
        "Supply shifts right; price falls.",
        "Supply shifts right; price falls."
      ],
      [
        "Demand shifts left; price falls.",
        "Demand shifts left; price falls."
      ],
      [
        "Demand shifts right; price and quantity rise.",
        "Demand shifts right; price and quantity rise."
      ],
      [
        "Both curves stay unchanged; quantity falls.",
        "Both curves stay unchanged; quantity falls."
      ]
    ],
    "a": 2,
    "e": [
      "Higher income increases demand for a normal good. A rightward D shift raises both equilibrium price and quantity.",
      "Higher income increases demand for a normal good. A rightward D shift raises both equilibrium price and quantity."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-9-4",
    "ch": 9,
    "q": [
      "Demand and supply both increase. Which outcome is certain for ordinary downward-sloping demand and upward-sloping supply?",
      "Demand and supply both increase. Which outcome is certain for ordinary downward-sloping demand and upward-sloping supply?"
    ],
    "opts": [
      [
        "Equilibrium price rises.",
        "Equilibrium price rises."
      ],
      [
        "Equilibrium price falls.",
        "Equilibrium price falls."
      ],
      [
        "Equilibrium quantity falls.",
        "Equilibrium quantity falls."
      ],
      [
        "Equilibrium quantity rises.",
        "Equilibrium quantity rises."
      ]
    ],
    "a": 3,
    "e": [
      "Both shifts raise quantity, while their effects on price oppose each other. The price result depends on the relative changes.",
      "Both shifts raise quantity, while their effects on price oppose each other. The price result depends on the relative changes."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-9-5",
    "ch": 9,
    "q": [
      "Better technology reduces the unit cost of making shoes. What is the correct chain of effects?",
      "Better technology reduces the unit cost of making shoes. What is the correct chain of effects?"
    ],
    "opts": [
      [
        "Supply increases → price falls → quantity demanded extends along D.",
        "Supply increases → price falls → quantity demanded extends along D."
      ],
      [
        "Demand increases → supply decreases → price rises.",
        "Demand increases → supply decreases → price rises."
      ],
      [
        "Price falls → demand shifts right automatically.",
        "Price falls → demand shifts right automatically."
      ],
      [
        "Supply decreases → quantity rises → price falls.",
        "Supply decreases → quantity rises → price falls."
      ]
    ],
    "a": 0,
    "e": [
      "Lower costs shift S right. The resulting price fall causes movement along the unchanged D, not a demand shift.",
      "Lower costs shift S right. The resulting price fall causes movement along the unchanged D, not a demand shift."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-10-1",
    "ch": 10,
    "q": [
      "Price rises by 10% and quantity demanded falls by 5%. What is PED?",
      "Price rises by 10% and quantity demanded falls by 5%. What is PED?"
    ],
    "opts": [
      [
        "−2",
        "−2"
      ],
      [
        "−0.5",
        "−0.5"
      ],
      [
        "+0.5",
        "+0.5"
      ],
      [
        "+2",
        "+2"
      ]
    ],
    "a": 1,
    "e": [
      "PED = -5% / 10% = -0.5. Its absolute value is below 1, so demand is inelastic.",
      "PED = -5% / 10% = -0.5. Its absolute value is below 1, so demand is inelastic."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-10-2",
    "ch": 10,
    "q": [
      "A ticket price falls from $10 to $8, and sales rise from 100 to 150. What happens to total revenue?",
      "A ticket price falls from $10 to $8, and sales rise from 100 to 150. What happens to total revenue?"
    ],
    "opts": [
      [
        "It falls by $200.",
        "It falls by $200."
      ],
      [
        "It rises by $500.",
        "It rises by $500."
      ],
      [
        "It rises by $200.",
        "It rises by $200."
      ],
      [
        "It is unchanged.",
        "It is unchanged."
      ]
    ],
    "a": 2,
    "e": [
      "Original TR = 10 × 100 = $1,000. New TR = 8 × 150 = $1,200. The increase is $200.",
      "Original TR = 10 × 100 = $1,000. New TR = 8 × 150 = $1,200. The increase is $200."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-10-3",
    "ch": 10,
    "q": [
      "Which condition is most likely to make demand for a brand of trainers more price elastic?",
      "Which condition is most likely to make demand for a brand of trainers more price elastic?"
    ],
    "opts": [
      [
        "There are no acceptable substitutes.",
        "There are no acceptable substitutes."
      ],
      [
        "Consumers have very strong brand loyalty.",
        "Consumers have very strong brand loyalty."
      ],
      [
        "Consumers have no time to change their purchases.",
        "Consumers have no time to change their purchases."
      ],
      [
        "Many close substitutes are available.",
        "Many close substitutes are available."
      ]
    ],
    "a": 3,
    "e": [
      "Close substitutes make it easier for consumers to switch when the brand’s price rises, increasing responsiveness.",
      "Close substitutes make it easier for consumers to switch when the brand’s price rises, increasing responsiveness."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  },
  {
    "id": "mixed-10-4",
    "ch": 10,
    "q": [
      "Which diagram represents perfectly inelastic demand?",
      "Which diagram represents perfectly inelastic demand?"
    ],
    "opts": [
      [
        "Diagram B",
        "Diagram B"
      ],
      [
        "Diagram A",
        "Diagram A"
      ],
      [
        "Diagram C",
        "Diagram C"
      ],
      [
        "Diagram D",
        "Diagram D"
      ]
    ],
    "a": 0,
    "e": [
      "Perfectly inelastic demand is vertical: quantity does not respond to a change in price, so PED = 0.",
      "Perfectly inelastic demand is vertical: quantity does not respond to a change in price, so PED = 0."
    ],
    "type": "mc",
    "mixed": true,
    "visual": "pedchoices"
  },
  {
    "id": "mixed-10-5",
    "ch": 10,
    "q": [
      "A firm cuts price and total revenue rises. Why might profit still fall?",
      "A firm cuts price and total revenue rises. Why might profit still fall?"
    ],
    "opts": [
      [
        "Revenue and profit are always equal.",
        "Revenue and profit are always equal."
      ],
      [
        "Total costs may rise by more than total revenue.",
        "Total costs may rise by more than total revenue."
      ],
      [
        "Higher revenue always means higher profit.",
        "Higher revenue always means higher profit."
      ],
      [
        "Profit does not depend on costs.",
        "Profit does not depend on costs."
      ]
    ],
    "a": 1,
    "e": [
      "Profit = total revenue - total cost. Extra costs can more than offset the revenue increase.",
      "Profit = total revenue - total cost. Extra costs can more than offset the revenue increase."
    ],
    "type": "mc",
    "mixed": true,
    "visual": null
  }
]);
