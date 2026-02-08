// Important Crops Data - Extracted from UPSC Study Material
export const cropsData = [
  {
    id: 1,
    name: "Rice",
    category: "Cereal",
    temperature: "20-32°C",
    rainfall: "150-300 cm",
    soilType: "Deep clayey and loamy alluvium",
    topStatesIndia: ["West Bengal", "Uttar Pradesh", "Punjab"],
    majorProducers: ["China", "India", "Bangladesh", "Indonesia"],
    additionalInfo: "Staple food for over half the world's population. Requires high humidity. Distinction between Indica (long grain) and Japonica (short grain) varieties. In West Bengal & parts of Odisha and Assam, 3 rice crops: Aus, Aman, and Boro. Methane Emissions is a concern. Research indicates that integrated rice-aquatic animal systems can reduce methane emissions by 18.1-19.6% and nitrous oxide emissions by 19.7-28.2%.",
    importance: "HIGH",
    season: "Kharif"
  },
  {
    id: 2,
    name: "Wheat",
    category: "Cereal",
    temperature: "10-25°C (sowing) tolerates up to 30°C",
    rainfall: "50-100 cm",
    soilType: "Well-drained fertile loamy and clayey. Alluvium, Chernozem",
    topStatesIndia: ["Uttar Pradesh", "Madhya Pradesh", "Punjab"],
    majorProducers: ["China", "EU", "India", "Russia", "USA"],
    additionalInfo: "Second-most important food crop globally. Needs bright sunlight during ripening. Winter season crop in India.",
    importance: "HIGH",
    season: "Rabi"
  },
  {
    id: 3,
    name: "Jowar (Sorghum)",
    category: "Coarse Cereal",
    temperature: "25-32°C",
    rainfall: "40 cm (should be <50)",
    soilType: "Alluvial, or Black or Red",
    topStatesIndia: ["Maharashtra (>50%)", "Karnataka", "Rajasthan"],
    majorProducers: ["USA", "Nigeria", "Brazil", "India"],
    additionalInfo: "Used for production of biofuels across the world. In Northern India, grown only as Kharif crop; in Southern India as both Rabi and Kharif. Grown in North as fodder crop too.",
    importance: "MEDIUM",
    season: "Kharif/Rabi"
  },
  {
    id: 4,
    name: "Bajra (Pearl Millet)",
    category: "Coarse Cereal",
    temperature: "20-30°C",
    rainfall: "40-60 cm",
    soilType: "Sandy Loamy Black Soils",
    topStatesIndia: ["Rajasthan", "UP", "Haryana"],
    majorProducers: ["India", "Niger", "China", "Nigeria", "Mali"],
    additionalInfo: "Drought resistant crop. Usually grown as a part of Mixed Cropping. Can tolerate temperatures up to 42 degrees.",
    importance: "MEDIUM",
    season: "Kharif"
  },
  {
    id: 5,
    name: "Kodo Millet (Varagu)",
    category: "Coarse Cereal",
    temperature: "25-30°C",
    rainfall: "50-80 cm",
    soilType: "Wide variety. From fertile, well-drained & loamy soils, to gravelly, stony and poor soils",
    topStatesIndia: ["Madhya Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu"],
    majorProducers: ["India", "Indonesia", "Philippines"],
    additionalInfo: "The grains are nutritious with antioxidant and medicinal properties, but their consumption is limited by 'kodo poisoning,' caused by fungal contamination producing the toxic cyclopiazonic acid. In November 2024, 13 elephants died in Madhya Pradesh due to this poisoning.",
    importance: "LOW",
    season: "Kharif"
  },
  {
    id: 6,
    name: "Maize (Corn)",
    category: "Cereal",
    temperature: "15-27°C",
    rainfall: "50-80 cm",
    soilType: "Versatile. Deep-heavy clay to light sandy loam (preferred)",
    topStatesIndia: ["Karnataka", "MP", "Maharashtra"],
    majorProducers: ["United States", "China", "Brazil", "EU", "Argentina", "India"],
    additionalInfo: "Versatile crop used for food, animal feed, and industrial purposes. C4 photosynthetic pathway makes it efficient in hot climates. Yield higher in Southern states.",
    importance: "HIGH",
    season: "Kharif/Rabi"
  },
  {
    id: 7,
    name: "Cotton",
    category: "Fiber",
    temperature: "21-30°C (ripening needs 26°C)",
    rainfall: "50-100 cm",
    soilType: "Clayey Black soil",
    topStatesIndia: ["Gujarat", "Maharashtra", "Telangana", "Also in Punjab, Haryana, RJ, AP, TN, Karnataka"],
    majorProducers: ["China", "India", "Brazil", "United States", "Australia"],
    additionalInfo: "Kharif crop; Cash crop; fiber used for textiles. Requires clear sky during flowering, and moist condition during threading. Vulnerable to pests and diseases (Bt Cotton 2002). India grows both short (Indian) and long (American/narma) staple cotton.",
    importance: "HIGH",
    season: "Kharif"
  },
  {
    id: 8,
    name: "Jute",
    category: "Fiber",
    temperature: "24-35°C",
    rainfall: "120-200 cm (relative humidity of 80-90%)",
    soilType: "Well-drained fertile alluvial soil",
    topStatesIndia: ["West Bengal", "Assam", "Bihar"],
    majorProducers: ["India", "Bangladesh"],
    additionalInfo: "Cash crop; fiber used for sacking and packaging. Second-largest producer globally after Bangladesh.",
    importance: "HIGH",
    season: "Kharif"
  },
  {
    id: 9,
    name: "Sugarcane",
    category: "Cash Crop",
    temperature: "21-27°C",
    rainfall: "110-150 cm",
    soilType: "Well-drained fertile loamy soil",
    topStatesIndia: ["UP", "Maharashtra", "Karnataka", "Tamil Nadu", "Andhra P."],
    majorProducers: ["Brazil", "India", "China", "Thailand", "Pakistan"],
    additionalInfo: "Cash crop; processed into sugar. Requires a long warm season and high irrigation. Water guzzling crop. Shift to South due to: Tropical climate better for yield, Higher sucrose content, Longer crushing season (Oct-May vs Nov-Feb in North), Cooperatives more successful in South.",
    importance: "HIGH",
    season: "Year-round"
  },
  {
    id: 10,
    name: "Pulses (General)",
    category: "Pulses",
    temperature: "15-27°C",
    rainfall: "Not very high. Can grow in dry conditions. Variable depending on type",
    soilType: "Well-drained, can tolerate a wider range of soil types",
    topStatesIndia: ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh", "Drylands of Peninsular plateau; NW India"],
    majorProducers: ["India", "Canada", "Myanmar", "Brazil", "Ethiopia"],
    additionalInfo: "A diverse group of legumes (nitrogen fixation); important in intercropping (do not compete for resources); rich in protein and dietary fiber. Important for food, nutrition security and soil health. India's productivity at 766 kg/ha is far below the world average productivity of 1015 kg/ha.",
    importance: "HIGH",
    season: "Kharif/Rabi"
  },
  {
    id: 11,
    name: "Oilseeds (General)",
    category: "Oilseeds",
    temperature: "15-30°C",
    rainfall: "30-75 cm (variable for different crops)",
    soilType: "Loamy to clayey-loamy and well drained sandy loams",
    topStatesIndia: ["Rajasthan", "Madhya Pradesh", "Gujarat"],
    majorProducers: ["USA", "China", "Brazil", "India"],
    additionalInfo: "Used to extract edible oils. Major types: soybean, groundnut, rapeseed, mustard, sesame etc.",
    importance: "HIGH",
    season: "Kharif/Rabi"
  },
  {
    id: 12,
    name: "Tea",
    category: "Plantation",
    temperature: "16-32°C",
    rainfall: "150-300 cm (Humidity never <40%)",
    soilType: "Well-drained, acidic, and fertile (Laterite)",
    topStatesIndia: ["Assam", "West Bengal", "Tamil Nadu", "Kerala", "Minor: Andhra, HP, Tripura"],
    majorProducers: ["China", "India", "Kenya", "Sri Lanka", "Turkey"],
    additionalInfo: "Beverage crop; leaves processed into black tea, green tea, etc. Requires specific climatic conditions and manual harvesting.",
    importance: "HIGH",
    season: "Year-round"
  },
  {
    id: 13,
    name: "Coffee",
    category: "Plantation",
    temperature: "15-28°C",
    rainfall: "150-200 cm",
    soilType: "Well-drained, slightly acidic, and fertile",
    topStatesIndia: ["Karnataka", "Kerala", "Tamil Nadu", "Andhra"],
    majorProducers: ["Brazil", "Vietnam", "Colombia", "Indonesia", "Ethiopia"],
    additionalInfo: "Beverage crop; seeds roasted and ground to make coffee. Requires specific shade conditions and well-distributed rainfall. Native to Africa & Arabia.",
    importance: "HIGH",
    season: "Year-round"
  },
  {
    id: 14,
    name: "Cocoa",
    category: "Plantation",
    temperature: "18-32°C",
    rainfall: "100-250 cm",
    soilType: "Well-drained laterite soil",
    topStatesIndia: ["Andhra Pradesh", "Kerala", "Karnataka", "Tamil Nadu"],
    majorProducers: ["Ivory Coast", "Ghana", "Indonesia", "Nigeria", "Ecuador"],
    additionalInfo: "The plant requires shade and is commonly grown under taller trees like coconut or areca. About 70 percent of the world's cocoa beans come from four West African countries: Ivory Coast, Ghana, Nigeria and Cameroon. Sustainability concerns due to deforestation, child labor, and environmental degradation. Native to Central America.",
    importance: "MEDIUM",
    season: "Year-round"
  },
  {
    id: 15,
    name: "Rubber",
    category: "Plantation",
    temperature: "25-35°C",
    rainfall: "200-450 cm",
    soilType: "Well-drained, slightly acidic, and fertile",
    topStatesIndia: ["Kerala", "Tamil Nadu"],
    majorProducers: ["Thailand", "Indonesia", "Vietnam", "India", "China", "Malaysia"],
    additionalInfo: "Cash crop: latex extracted from the tree is processed into various rubber products. Requires high humidity and specific soil conditions. Native to South America.",
    importance: "HIGH",
    season: "Year-round"
  },
  {
    id: 16,
    name: "Cashew",
    category: "Plantation",
    temperature: "20-30°C",
    rainfall: "100-200 cm",
    soilType: "Laterite Soil",
    topStatesIndia: ["Maharashtra", "Andhra Pradesh", "Odisha", "Karnataka", "Kerala", "Tamil Nadu", "West Bengal", "Goa"],
    majorProducers: ["Ivory Coast", "India", "Vietnam", "Tanzania"],
    additionalInfo: "Native to Brazil. Spread to the rest of the world by the Portuguese.",
    importance: "MEDIUM",
    season: "Year-round"
  },
  {
    id: 17,
    name: "Bamboo",
    category: "Plantation",
    temperature: "15-38°C",
    rainfall: "100-250 cm",
    soilType: "Well-drained loamy soil. Slightly acidic Laterite soil best",
    topStatesIndia: ["Major: Assam, Tripura, Meghalaya, Mizoram", "Minor: Karnataka, Kerala, MP, Maharashtra, parts of WB"],
    majorProducers: ["China", "India", "Myanmar", "Thailand", "Indonesia"],
    additionalInfo: "In India, bamboo is often referred to as the 'green gold' due to its economic and ecological importance. It grows fast (up to 1 m/day). It is an eco-friendly resource, used in construction, paper, textiles, and handicrafts, and helps in carbon sequestration.",
    importance: "MEDIUM",
    season: "Year-round"
  },
  {
    id: 18,
    name: "Cardamom",
    category: "Spice",
    temperature: "10-35°C",
    rainfall: "150-400 cm",
    soilType: "Slightly acidic clayey soils (Laterite)",
    topStatesIndia: ["Kerala", "Karnataka", "Tamil Nadu", "Large cardamom in Arunachal, Nagaland, Manipur"],
    majorProducers: ["Guatemala (50% global production)", "India", "Sri Lanka"],
    additionalInfo: "The crop is often intercropped with coffee, areca nut, and pepper, and thrives under shaded conditions. India is a major exporter of small cardamom and is noted for producing some of the highest-quality varieties of cardamom globally.",
    importance: "MEDIUM",
    season: "Year-round"
  },
  {
    id: 19,
    name: "Grapes",
    category: "Fruit",
    temperature: "25-32°C",
    rainfall: "63.5-89 cm",
    soilType: "Red Sandy, Red Loamy, Black; Well drained",
    topStatesIndia: ["Maharashtra", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Punjab", "Mizoram"],
    majorProducers: ["China", "India", "Turkey", "Uzbekistan", "Egypt"],
    additionalInfo: "Archaeological evidence suggests that grapes have been cultivated for over 8,000 years, especially for winemaking, which dates back to ancient Mesopotamia and Egypt. Grapevines grown in poor or dry soil produce fewer but more flavorful grapes. The stress forces the plant to focus on fruit quality rather than quantity, enhancing the taste of wine.",
    importance: "MEDIUM",
    season: "Year-round"
  },
  {
    id: 20,
    name: "Makhana (Foxnuts)",
    category: "Aquatic Crop",
    temperature: "20-35°C",
    rainfall: "100-250 cm",
    soilType: "Cultivated in stagnant water bodies like ponds, lakes, and wetlands with a soft, muddy bottom. Loamy or clayey soil with high organic content",
    topStatesIndia: ["Bihar (>80%)", "Assam", "West Bengal", "Madhya Pradesh", "Uttar Pradesh", "Chhattisgarh"],
    majorProducers: ["India (majority)", "Small amounts in China, Japan, Russia"],
    additionalInfo: "Makhana is the seed of the water lily plant, also known as fox nut, lotus seed, and plant pop. It is rich in folates, fibers, and essential minerals such as magnesium, phosphorus, copper, iron, zinc, and vitamins B1, B2, B3, and selenium. Labour intensive cultivation. The crop needs a water depth of 30-120 cm, ensuring proper growth. If the water is too deep or too shallow, it affects the seed yield and quality.",
    importance: "MEDIUM",
    season: "Summer"
  },
  {
    id: 21,
    name: "Palm Oil",
    category: "Oilseed",
    temperature: "25-28°C",
    rainfall: ">200 cm",
    soilType: "Laterite",
    topStatesIndia: ["Andhra Pradesh", "Telangana", "Kerala (3 states=98%)", "Other: Karnataka, TN, Odisha, Assam, Mizoram, Arunachal, Bihar, MP"],
    majorProducers: ["Indonesia", "Malaysia", "Thailand", "Colombia", "Nigeria"],
    additionalInfo: "Native to Africa. Sustainability concerns as large swathes of Tropical Evergreen forests are being cut down for this. India focussing on the production under the National Mission on Oilseeds and Oil Palm, to reduce its import dependence. Used in foods, cosmetics, etc.",
    importance: "HIGH",
    season: "Year-round"
  },
  {
    id: 22,
    name: "Gram (Chickpea)",
    category: "Pulse",
    temperature: "15-27°C",
    rainfall: "Low water requirement",
    soilType: "Well-drained",
    topStatesIndia: ["Madhya Pradesh", "Uttar Pradesh", "Maharashtra", "Andhra Pradesh", "Telangana", "Rajasthan"],
    majorProducers: ["India", "Australia", "Pakistan", "Turkey"],
    additionalInfo: "Needs less water; Rabi crop; displaced in NW India due to Green Revolution.",
    importance: "HIGH",
    season: "Rabi"
  },
  {
    id: 23,
    name: "Tuar (Red gram/Pigeon Pea)",
    category: "Pulse",
    temperature: "20-30°C",
    rainfall: "Rain-fed mainly",
    soilType: "Well-drained",
    topStatesIndia: ["Maharashtra (1/3rd)", "UP", "Karnataka", "Gujarat", "MP"],
    majorProducers: ["India", "Myanmar", "Malawi", "Kenya"],
    additionalInfo: "Rain-fed mainly. Important pulse crop in India.",
    importance: "MEDIUM",
    season: "Kharif"
  },
  {
    id: 24,
    name: "Groundnut",
    category: "Oilseed",
    temperature: "20-30°C",
    rainfall: "Rain-fed, Kharif crop. In South India, cultivated as Rabi too",
    soilType: "Sandy loam",
    topStatesIndia: ["Gujarat", "Rajasthan", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Karnataka", "Maharashtra"],
    majorProducers: ["China", "India", "Nigeria", "USA"],
    additionalInfo: "India is the top producer.",
    importance: "HIGH",
    season: "Kharif/Rabi"
  },
  {
    id: 25,
    name: "Rapeseed and Mustard",
    category: "Oilseed",
    temperature: "10-25°C",
    rainfall: "Moderate",
    soilType: "Well-drained loamy",
    topStatesIndia: ["Rajasthan (1/3rd)", "Haryana", "M.P."],
    majorProducers: ["Canada", "China", "India", "Germany"],
    additionalInfo: "Rabi; frost sensitive; 2/3rd area under these is cultivated.",
    importance: "MEDIUM",
    season: "Rabi"
  },
  {
    id: 26,
    name: "Soyabean",
    category: "Oilseed",
    temperature: "20-30°C",
    rainfall: "Moderate to high",
    soilType: "Well-drained loamy",
    topStatesIndia: ["Madhya Pradesh", "Maharashtra (90% grown in these two states)"],
    majorProducers: ["USA", "Brazil", "Argentina", "China", "India"],
    additionalInfo: "Kharif crop. Rich in protein.",
    importance: "HIGH",
    season: "Kharif"
  },
  {
    id: 27,
    name: "Sunflower",
    category: "Oilseed",
    temperature: "20-30°C",
    rainfall: "Moderate",
    soilType: "Well-drained",
    topStatesIndia: ["Karnataka", "Andhra Pradesh", "Telangana", "parts of Maharashtra", "Major in South, minor in North"],
    majorProducers: ["Ukraine", "Russia", "EU", "Argentina"],
    additionalInfo: "Both Kharif and Rabi crop.",
    importance: "MEDIUM",
    season: "Kharif/Rabi"
  }
];

// Quiz Questions
export const quizQuestions = [
  {
    question: "Which states in India are known for the three rice crops: Aus, Aman, and Boro?",
    options: [
      "Punjab and Haryana",
      "West Bengal and parts of Odisha and Assam",
      "Tamil Nadu and Kerala",
      "Uttar Pradesh and Bihar"
    ],
    correct: 1,
    explanation: "In West Bengal & parts of Odisha and Assam, three rice crops are grown: Aus, Aman, and Boro due to favorable climatic and water conditions."
  },
  {
    question: "Which crop is known as 'green gold' in India?",
    options: [
      "Tea",
      "Jute",
      "Bamboo",
      "Sugarcane"
    ],
    correct: 2,
    explanation: "Bamboo is referred to as 'green gold' in India due to its economic and ecological importance. It grows fast (up to 1 m/day) and is used in construction, paper, textiles, and helps in carbon sequestration."
  },
  {
    question: "What is the main reason for the shift of the sugarcane industry to South India?",
    options: [
      "Cheaper labor costs",
      "Better irrigation facilities",
      "Longer crushing season and higher sucrose content",
      "Government subsidies"
    ],
    correct: 2,
    explanation: "The shift to South is due to: Tropical climate better for yield, Higher sucrose content, Longer crushing season (Oct-May vs Nov-Feb in North), and Cooperatives being more successful in South."
  },
  {
    question: "Which country produces about 50% of the world's cardamom?",
    options: [
      "India",
      "Guatemala",
      "Sri Lanka",
      "Vietnam"
    ],
    correct: 1,
    explanation: "Guatemala produces about 50% of global cardamom production. India is a major exporter of small cardamom and produces some of the highest-quality varieties."
  },
  {
    question: "What is 'kodo poisoning' associated with?",
    options: [
      "Rice contamination",
      "Wheat rust",
      "Kodo Millet fungal contamination",
      "Cotton pest attack"
    ],
    correct: 2,
    explanation: "Kodo poisoning is caused by fungal contamination of Kodo Millet producing the toxic cyclopiazonic acid. In November 2024, 13 elephants died in Madhya Pradesh due to this poisoning."
  },
  {
    question: "Which state in India produces more than 80% of Makhana (foxnuts)?",
    options: [
      "West Bengal",
      "Assam",
      "Bihar",
      "Uttar Pradesh"
    ],
    correct: 2,
    explanation: "Bihar produces more than 80% of India's Makhana. Makhana is the seed of the water lily plant and is rich in nutrients."
  },
  {
    question: "Which photosynthetic pathway makes Maize efficient in hot climates?",
    options: [
      "C3 pathway",
      "C4 pathway",
      "CAM pathway",
      "C2 pathway"
    ],
    correct: 1,
    explanation: "Maize uses the C4 photosynthetic pathway which makes it highly efficient in hot climates and gives higher yields."
  },
  {
    question: "System of Rice Intensification (SRI) originated in which country?",
    options: [
      "India",
      "China",
      "Madagascar",
      "Japan"
    ],
    correct: 2,
    explanation: "SRI originated in Madagascar in the 1980s. It increases yields while reducing resources used, employs Alternate Wetting and Drying (AWD) technique, and is known to improve yields by 30-50% while reducing methane emissions."
  },
  {
    question: "Which four West African countries produce about 70% of the world's cocoa?",
    options: [
      "Nigeria, Ghana, Cameroon, Senegal",
      "Ivory Coast, Ghana, Nigeria, Cameroon",
      "Ghana, Togo, Benin, Burkina Faso",
      "Ivory Coast, Mali, Niger, Chad"
    ],
    correct: 1,
    explanation: "About 70% of the world's cocoa beans come from four West African countries: Ivory Coast, Ghana, Nigeria and Cameroon."
  },
  {
    question: "Which type of soil is best for Cotton cultivation?",
    options: [
      "Red Sandy Soil",
      "Alluvial Soil",
      "Clayey Black Soil",
      "Laterite Soil"
    ],
    correct: 2,
    explanation: "Cotton grows best in Clayey Black Soil (Regur soil). It requires clear sky during flowering and moist conditions during threading."
  },
  {
    question: "Consider the following statements about Pulses:\nI. India's pulse productivity is above world average\nII. Pulses help in nitrogen fixation\nIII. Pulses are important for intercropping\n\nWhich statements are correct?",
    options: [
      "I and II only",
      "II and III only",
      "I and III only",
      "All of the above"
    ],
    correct: 1,
    explanation: "Statements II and III are correct. India's productivity at 766 kg/ha is far below the world average productivity of 1015 kg/ha. Pulses are legumes that help in nitrogen fixation and are important in intercropping as they do not compete for resources."
  },
  {
    question: "Which crop can tolerate temperatures up to 42 degrees Celsius?",
    options: [
      "Wheat",
      "Rice",
      "Bajra (Pearl Millet)",
      "Maize"
    ],
    correct: 2,
    explanation: "Bajra (Pearl Millet) is a drought-resistant crop that can tolerate temperatures up to 42 degrees Celsius. It is usually grown as part of mixed cropping."
  },
  {
    question: "India is the second-largest producer globally of which fiber crop after Bangladesh?",
    options: [
      "Cotton",
      "Jute",
      "Flax",
      "Hemp"
    ],
    correct: 1,
    explanation: "India is the second-largest producer of Jute globally after Bangladesh. It is a cash crop and the fiber is used for sacking and packaging."
  },
  {
    question: "Which state produces more than 50% of India's Jowar (Sorghum)?",
    options: [
      "Karnataka",
      "Rajasthan",
      "Maharashtra",
      "Madhya Pradesh"
    ],
    correct: 2,
    explanation: "Maharashtra produces more than 50% of India's Jowar production. Jowar is used for biofuel production across the world."
  },
  {
    question: "What is the main concern associated with intensive rice cultivation?",
    options: [
      "Soil erosion",
      "Methane emissions",
      "Nitrogen depletion",
      "Acidification"
    ],
    correct: 1,
    explanation: "Methane emissions is a major concern with intensive rice cultivation. Research shows that integrated rice-aquatic animal systems can reduce methane emissions by 18.1-19.6%."
  },
  {
    question: "Which three states account for 98% of India's Palm Oil production?",
    options: [
      "Kerala, Karnataka, Tamil Nadu",
      "Andhra Pradesh, Telangana, Kerala",
      "Maharashtra, Gujarat, MP",
      "Assam, West Bengal, Odisha"
    ],
    correct: 1,
    explanation: "Andhra Pradesh, Telangana, and Kerala together account for 98% of India's Palm Oil production. India is focusing on production under the National Mission on Oilseeds and Oil Palm to reduce import dependence."
  },
  {
    question: "Bt Cotton was introduced in India in which year?",
    options: [
      "1998",
      "2000",
      "2002",
      "2005"
    ],
    correct: 2,
    explanation: "Bt Cotton was introduced in India in 2002 to address vulnerability to pests and diseases. India grows both short (Indian) and long (American/narma) staple cotton."
  },
  {
    question: "Which soil type is specifically mentioned as best for Tea cultivation?",
    options: [
      "Black Soil",
      "Alluvial Soil",
      "Laterite Soil",
      "Red Sandy Soil"
    ],
    correct: 2,
    explanation: "Tea grows best in well-drained, acidic, and fertile Laterite soil. It requires humidity never below 40% and specific climatic conditions with manual harvesting."
  },
  {
    question: "Why are grapevines grown in poor or dry soil said to produce better wine?",
    options: [
      "Roots grow deeper",
      "Plant focuses on fruit quality rather than quantity",
      "Prevents disease",
      "Increases sugar content"
    ],
    correct: 1,
    explanation: "Grapevines grown in poor or dry soil produce fewer but more flavorful grapes. The stress forces the plant to focus on fruit quality rather than quantity, enhancing the taste of wine."
  },
  {
    question: "Which two states together account for 90% of India's Soybean production?",
    options: [
      "Uttar Pradesh and Bihar",
      "Punjab and Haryana",
      "Madhya Pradesh and Maharashtra",
      "Karnataka and Andhra Pradesh"
    ],
    correct: 2,
    explanation: "90% of India's Soybean is grown in Madhya Pradesh and Maharashtra. It is a Kharif crop rich in protein and used for oil extraction."
  },
  // Additional Questions (35 more for comprehensive coverage)
  {
    question: "Which state is the largest producer of Rice in India?",
    options: ["Punjab", "Uttar Pradesh", "West Bengal", "Andhra Pradesh"],
    correct: 2,
    explanation: "West Bengal is the largest rice-producing state in India, followed by Uttar Pradesh and Punjab."
  },
  {
    question: "What is the temperature range required for Wheat cultivation?",
    options: ["5-15°C", "10-25°C", "20-35°C", "25-40°C"],
    correct: 1,
    explanation: "Wheat requires 10-25°C during sowing and can tolerate up to 30°C. It is a Rabi (winter) crop."
  },
  {
    question: "Which crop is native to Brazil and was spread globally by the Portuguese?",
    options: ["Coffee", "Cocoa", "Cashew", "Rubber"],
    correct: 2,
    explanation: "Cashew is native to Brazil and was spread to the rest of the world by the Portuguese."
  },
  {
    question: "In which region is Jowar grown only as a Kharif crop?",
    options: ["Throughout India", "Southern India", "Northern India", "Western India"],
    correct: 2,
    explanation: "In Northern India, Jowar is grown only as a Kharif crop. In Southern India, it is grown as both Rabi and Kharif."
  },
  {
    question: "What is the minimum humidity requirement for Tea cultivation?",
    options: ["Never below 20%", "Never below 30%", "Never below 40%", "Never below 50%"],
    correct: 2,
    explanation: "Tea requires humidity that never falls below 40%, along with 150-300 cm rainfall."
  },
  {
    question: "Which two countries are the only major global producers of Jute?",
    options: ["India and China", "India and Bangladesh", "Bangladesh and China", "India and Pakistan"],
    correct: 1,
    explanation: "India and Bangladesh are the only two major global producers of Jute. Bangladesh is #1, India is #2."
  },
  {
    question: "Rubber is native to which continent?",
    options: ["Africa", "Asia", "South America", "Australia"],
    correct: 2,
    explanation: "Rubber is native to South America but is now mainly grown in Southeast Asia."
  },
  {
    question: "Coffee is native to which regions?",
    options: ["South America", "Africa and Arabia", "Southeast Asia", "Central America"],
    correct: 1,
    explanation: "Coffee is native to Africa and Arabia, though it's now grown extensively in other tropical regions."
  },
  {
    question: "Cocoa is native to which region?",
    options: ["Africa", "South America", "Central America", "Southeast Asia"],
    correct: 2,
    explanation: "Cocoa is native to Central America but is now predominantly grown in West Africa."
  },
  {
    question: "What is the optimal water depth range for Makhana cultivation?",
    options: ["10-30 cm", "30-120 cm", "150-200 cm", "Over 250 cm"],
    correct: 1,
    explanation: "Makhana needs a water depth of 30-120 cm. Too deep or too shallow affects seed yield and quality."
  },
  {
    question: "Which state produces 1/3rd of India's Tuar (Pigeon Pea)?",
    options: ["Madhya Pradesh", "Maharashtra", "Karnataka", "Uttar Pradesh"],
    correct: 1,
    explanation: "Maharashtra produces 1/3rd of India's Tuar production, followed by UP, Karnataka, Gujarat, and MP."
  },
  {
    question: "Which state produces 1/3rd of India's Rapeseed and Mustard?",
    options: ["Punjab", "Haryana", "Rajasthan", "Madhya Pradesh"],
    correct: 2,
    explanation: "Rajasthan produces 1/3rd of India's Rapeseed and Mustard, followed by Haryana and MP."
  },
  {
    question: "What is India's pulse productivity compared to world average?",
    options: ["766 vs 1015 kg/ha (below)", "1015 vs 766 kg/ha (above)", "850 vs 850 kg/ha (equal)", "1200 vs 900 kg/ha (above)"],
    correct: 0,
    explanation: "India's productivity at 766 kg/ha is far below the world average of 1015 kg/ha."
  },
  {
    question: "Which crop reduces methane emissions by 18-19% when integrated with aquatic animals?",
    options: ["Wheat", "Rice", "Maize", "Sugarcane"],
    correct: 1,
    explanation: "Integrated rice-aquatic animal systems can reduce methane emissions by 18.1-19.6%."
  },
  {
    question: "Which crop is described as a 'water guzzling crop'?",
    options: ["Cotton", "Rice", "Sugarcane", "Jute"],
    correct: 2,
    explanation: "Sugarcane is described as a water guzzling crop that requires a long warm season and high irrigation."
  },
  {
    question: "What is the crushing season for sugarcane in South India?",
    options: ["Nov-Feb", "Oct-May", "Jan-Apr", "Jun-Sep"],
    correct: 1,
    explanation: "South India has a longer crushing season (Oct-May) compared to North India (Nov-Feb)."
  },
  {
    question: "Which soil type is mentioned as 'Chernozem' for Wheat?",
    options: ["Black Soil", "Red Soil", "Laterite Soil", "Well-drained Alluvium"],
    correct: 3,
    explanation: "Wheat grows in well-drained fertile loamy and clayey soil, including Alluvium and Chernozem."
  },
  {
    question: "What is the maximum growth rate of Bamboo per day?",
    options: ["0.5 m/day", "1 m/day", "2 m/day", "5 m/day"],
    correct: 1,
    explanation: "Bamboo can grow up to 1 meter per day, making it one of the fastest-growing plants."
  },
  {
    question: "Which type of cotton was introduced in India in 2002?",
    options: ["Organic Cotton", "Bt Cotton", "Hybrid Cotton", "Egyptian Cotton"],
    correct: 1,
    explanation: "Bt Cotton was introduced in India in 2002 to address pest and disease vulnerability."
  },
  {
    question: "What is the relative humidity requirement for Jute cultivation?",
    options: ["50-60%", "60-70%", "70-80%", "80-90%"],
    correct: 3,
    explanation: "Jute requires 120-200 cm rainfall with relative humidity of 80-90%."
  },
  {
    question: "Which grain type distinction exists for Rice?",
    options: ["Basmati and Non-basmati", "Indica and Japonica", "Long and Medium", "White and Brown"],
    correct: 1,
    explanation: "There is a distinction between Indica (long grain) and Japonica (short grain) rice varieties."
  },
  {
    question: "How many years has grape cultivation been documented?",
    options: ["2,000 years", "4,000 years", "8,000 years", "10,000 years"],
    correct: 2,
    explanation: "Archaeological evidence suggests grapes have been cultivated for over 8,000 years."
  },
  {
    question: "Which mission focuses on Palm Oil production in India?",
    options: ["National Food Security Mission", "National Mission on Oilseeds and Oil Palm", "National Bamboo Mission", "National Horticulture Mission"],
    correct: 1,
    explanation: "India is focusing on Palm Oil production under the National Mission on Oilseeds and Oil Palm to reduce import dependence."
  },
  {
    question: "Palm Oil is native to which continent?",
    options: ["Asia", "Africa", "South America", "Australia"],
    correct: 1,
    explanation: "Palm Oil is native to Africa but is now mainly produced in Indonesia and Malaysia."
  },
  {
    question: "What weather conditions does Cotton require during flowering?",
    options: ["Heavy rain", "Clear sky", "Fog", "High winds"],
    correct: 1,
    explanation: "Cotton requires clear sky during flowering and moist conditions during threading."
  },
  {
    question: "What type of cropping is Bajra usually grown in?",
    options: ["Monoculture", "Mixed Cropping", "Intercropping", "Organic farming"],
    correct: 1,
    explanation: "Bajra (Pearl Millet) is usually grown as a part of Mixed Cropping and is drought resistant."
  },
  {
    question: "Which crop is often intercropped with coffee, areca nut, and pepper?",
    options: ["Tea", "Cocoa", "Cardamom", "Rubber"],
    correct: 2,
    explanation: "Cardamom is often intercropped with coffee, areca nut, and pepper, and thrives under shaded conditions."
  },
  {
    question: "What is Kodo Millet also known as?",
    options: ["Bajra", "Varagu", "Ragi", "Jowar"],
    correct: 1,
    explanation: "Kodo Millet is also known as Varagu and is grown in MP, Maharashtra, Karnataka, and Tamil Nadu."
  },
  {
    question: "Which crop has the highest rainfall requirement (>200 cm)?",
    options: ["Rice", "Jute", "Palm Oil", "Tea"],
    correct: 2,
    explanation: "Palm Oil requires more than 200 cm of rainfall, one of the highest requirements among crops."
  },
  {
    question: "India is the top global producer of which oilseed crop?",
    options: ["Soybean", "Groundnut", "Sunflower", "Palm Oil"],
    correct: 1,
    explanation: "According to the data, India is the top producer of Groundnut globally."
  },
  {
    question: "Which Rabi crop is frost-sensitive?",
    options: ["Wheat", "Gram", "Rapeseed and Mustard", "Bajra"],
    correct: 2,
    explanation: "Rapeseed and Mustard is a Rabi crop that is frost sensitive."
  },
  {
    question: "Which oilseed crop is described as 'rich in protein'?",
    options: ["Groundnut", "Soybean", "Sunflower", "Mustard"],
    correct: 1,
    explanation: "Soybean is a Kharif crop that is rich in protein and grown mainly in MP and Maharashtra."
  },
  {
    question: "Which cereal crop can be cultivated in both Kharif and Rabi seasons?",
    options: ["Rice", "Wheat", "Maize", "Cotton"],
    correct: 2,
    explanation: "Maize is a versatile crop that can be grown in both Kharif and Rabi seasons."
  },
  {
    question: "Gram (Chickpea) was displaced in NW India due to which agricultural event?",
    options: ["White Revolution", "Green Revolution", "Blue Revolution", "Golden Revolution"],
    correct: 1,
    explanation: "Gram was displaced in NW India due to the Green Revolution which focused on wheat and rice."
  },
  {
    question: "Which crop requires shade and is grown under taller trees like coconut?",
    options: ["Coffee", "Cocoa", "Cardamom", "Tea"],
    correct: 1,
    explanation: "Cocoa requires shade and is commonly grown under taller trees like coconut or areca."
  }
];
