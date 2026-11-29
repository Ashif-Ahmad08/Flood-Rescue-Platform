// Fictional sample records keep the training dashboard useful without live services.
export const areas = [
  { id: "aishbagh", name: { en: "Aishbagh", hi: "ऐशबाग़" }, position: "marker-one" },
  { id: "alambagh", name: { en: "Alambagh", hi: "आलमबाग़" }, position: "marker-two" },
  { id: "chowk", name: { en: "Chowk", hi: "चौक" }, position: "marker-three" },
  { id: "gomti-nagar", name: { en: "Gomti Nagar", hi: "गोमती नगर" }, position: "marker-four" },
  { id: "indira-nagar", name: { en: "Indira Nagar", hi: "इंदिरा नगर" }, position: "marker-five" },
];

export const initialRequests = [
  { id: "UP-1023", name: "Fatima Iqbal", areaId: "indira-nagar", detailEn: "Rescue assistance requested", detailHi: "बचाव सहायता का अनुरोध", people: 1, priority: "medium", ageMinutes: 2 },
  { id: "UP-1048", name: "Aarav Sharma", areaId: "aishbagh", detailEn: "Water entering ground floor", detailHi: "भूतल में पानी भर रहा है", people: 2, priority: "critical", ageMinutes: 4 },
  { id: "UP-1046", name: "Meera Singh", areaId: "aishbagh", detailEn: "Needs medical assistance", detailHi: "चिकित्सा सहायता चाहिए", people: 1, priority: "critical", ageMinutes: 11 },
  { id: "UP-1043", name: "Imran Khan", areaId: "alambagh", detailEn: "Stranded on upper floor", detailHi: "ऊपरी मंज़िल पर फँसे हैं", people: 4, priority: "high", ageMinutes: 18 },
  { id: "UP-1041", name: "Kavita Patel", areaId: "chowk", detailEn: "Evacuation support needed", detailHi: "निकासी सहायता चाहिए", people: 3, priority: "critical", ageMinutes: 26 },
  { id: "UP-1039", name: "Rohan Verma", areaId: "aishbagh", detailEn: "Power outage, mobility support", detailHi: "बिजली बंद, चलने-फिरने में सहायता चाहिए", people: 2, priority: "high", ageMinutes: 32 },
  { id: "UP-1037", name: "Sana Ali", areaId: "gomti-nagar", detailEn: "Road access blocked", detailHi: "सड़क का रास्ता बंद है", people: 1, priority: "medium", ageMinutes: 41 },
  { id: "UP-1035", name: "Vikram Yadav", areaId: "aishbagh", detailEn: "Trapped in a vehicle", detailHi: "वाहन में फँसे हैं", people: 2, priority: "critical", ageMinutes: 47 },
  { id: "UP-1033", name: "Ananya Gupta", areaId: "aishbagh", detailEn: "Needs evacuation", detailHi: "निकासी सहायता चाहिए", people: 3, priority: "high", ageMinutes: 54 },
  { id: "UP-1031", name: "Farah Begum", areaId: "alambagh", detailEn: "Flooded access road", detailHi: "आने-जाने का रास्ता जलमग्न है", people: 2, priority: "medium", ageMinutes: 60 },
  { id: "UP-1029", name: "Aditya Mishra", areaId: "chowk", detailEn: "Requesting safe transport", detailHi: "सुरक्षित वाहन सहायता चाहिए", people: 1, priority: "medium", ageMinutes: 60 },
  { id: "UP-1027", name: "Pooja Maurya", areaId: "gomti-nagar", detailEn: "Shelter and supplies needed", detailHi: "आश्रय और सामग्री चाहिए", people: 2, priority: "medium", ageMinutes: 60 },
  { id: "UP-1025", name: "Rahul Srivastava", areaId: "alambagh", detailEn: "Water rising near home", detailHi: "घर के पास पानी बढ़ रहा है", people: 3, priority: "high", ageMinutes: 60 },
].map((request) => {
  const area = areas.find((entry) => entry.id === request.areaId);
  return {
    ...request,
    stateId: "uttar-pradesh",
    stateName: "Uttar Pradesh",
    districtId: "lucknow-district",
    districtName: "Lucknow",
    settlementType: "city",
    settlementName: area.name.en,
    reviewed: false,
  };
});

// These fictional teams model nearby planning suggestions, not real deployments.
export const responseTeams = [
  { id: "alpha", name: "District Team Alpha", areaId: "aishbagh", base: "Aishbagh staging point", etaMinutes: 8, status: "available" },
  { id: "bravo", name: "District Team Bravo", areaId: "alambagh", base: "Alambagh staging point", etaMinutes: 6, status: "deployed" },
  { id: "charlie", name: "District Team Charlie", areaId: "chowk", base: "Chowk staging point", etaMinutes: 9, status: "available" },
  { id: "delta", name: "District Team Delta", areaId: "gomti-nagar", base: "Gomti Nagar staging point", etaMinutes: 7, status: "available" },
];
