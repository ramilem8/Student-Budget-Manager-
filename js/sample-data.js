
// It is used only when localStorage has no saved data yet.

// Each line is one repeating transaction.
// "amounts" has 12 numbers for each year, from January to December. 0 = no transaction.
const SAMPLE_ROWS = [
    { type: "income", category: "Scholarship", day: 1, description: "Monthly scholarship",
      amounts: { 2025: [350, 350, 350, 350, 350, 350, 350, 350, 380, 380, 380, 380],
                 2026: [380, 380, 380, 380, 380, 380, 380, 380, 420, 420, 420, 420] } },
    { type: "income", category: "Family Support", day: 3, description: "Allowance from family",
      amounts: { 2025: [400, 400, 400, 400, 400, 350, 300, 300, 450, 420, 420, 420],
                 2026: [430, 430, 430, 430, 430, 380, 320, 320, 480, 450, 450, 450] } },
    { type: "income", category: "Part-time Job", day: 15, description: "Campus cafe wages",
      amounts: { 2025: [120, 140, 150, 130, 140, 360, 420, 400, 160, 150, 140, 180],
                 2026: [130, 150, 160, 150, 170, 400, 460, 430, 170, 160, 170, 190] } },
    { type: "income", category: "Other income", day: 18, description: "Sold used textbooks",
      amounts: { 2025: [45, 0, 0, 0, 0, 60, 0, 0, 0, 0, 0, 0],
                 2026: [55, 0, 0, 0, 0, 70, 0, 0, 35, 0, 0, 0] } },
  
    { type: "expense", category: "Housing", day: 2, description: "Dormitory rent",
      amounts: { 2025: [330, 330, 330, 330, 330, 330, 330, 330, 360, 360, 360, 360],
                 2026: [360, 360, 360, 360, 360, 360, 360, 360, 390, 390, 390, 390] } },
    { type: "expense", category: "Food", day: 6, description: "Groceries",
      amounts: { 2025: [118.5, 109.9, 121.4, 115.2, 124.8, 131.6, 138.2, 129.5, 142.7, 126.3, 122.9, 139.4],
                 2026: [127.3, 119.6, 130.8, 124.1, 133.5, 141.2, 149.9, 138.4, 152.6, 135.7, 131.8, 144.2] } },
    { type: "expense", category: "Food", day: 14, description: "Eating out with friends",
      amounts: { 2025: [42, 48.5, 39, 51, 55.5, 63, 78, 71.5, 60, 47, 44.5, 69],
                 2026: [46, 53, 44.5, 52, 61, 68.5, 84, 73, 66, 51.5, 49, 72.5] } },
    { type: "expense", category: "Transportation", day: 4, description: "Student transit pass",
      amounts: { 2025: [35, 35, 35, 35, 35, 25, 25, 25, 38, 38, 38, 38],
                 2026: [38, 38, 38, 38, 38, 28, 28, 28, 42, 42, 42, 42] } },
    { type: "expense", category: "Transportation", day: 12, description: "Bus ticket home",
      amounts: { 2025: [48, 0, 0, 52, 0, 55, 0, 60, 55, 0, 0, 58],
                 2026: [52, 0, 58, 0, 0, 62, 0, 66, 60, 0, 0, 64] } },
    { type: "expense", category: "Education", day: 9, description: "Books and course materials",
      amounts: { 2025: [25, 140, 30, 22, 18, 0, 0, 0, 185, 40, 28, 20],
                 2026: [30, 155, 28, 25, 20, 0, 0, 0, 210, 45, 32, 24] } },
    { type: "expense", category: "Entertainment", day: 17, description: "Cinema, concerts and streaming",
      amounts: { 2025: [32, 38, 29, 45, 60, 85, 120, 95, 42, 38, 35, 72],
                 2026: [35, 40, 34, 48, 66, 90, 135, 98, 45, 41, 39, 76] } },
    { type: "expense", category: "Health", day: 11, description: "Pharmacy and gym",
      amounts: { 2025: [30, 45, 28, 28, 34, 28, 40, 28, 36, 52, 41, 33],
                 2026: [34, 49, 31, 31, 38, 31, 44, 31, 40, 58, 44, 36] } },
    { type: "expense", category: "Other expense", day: 19, description: "Gifts and small needs",
      amounts: { 2025: [15, 28, 20, 18, 35, 24, 42, 30, 26, 19, 22, 88],
                 2026: [18, 32, 22, 20, 38, 27, 46, 33, 29, 21, 25, 95] } }
  ];
  
  // Monthly spending limits, from January to December. Some months go over the limit.
  const SAMPLE_BUDGETS = {
    2025: [700, 750, 700, 700, 720, 750, 780, 780, 900, 750, 750, 850],
    2026: [750, 850, 750, 750, 780, 800, 820, 820, 980, 820, 800, 900]
  };
  
  // Turns the short lists above into the format that the application stores.
  function createSampleData() {
    const data = { transactions: [], budgets: {} };
  
    for (const year of Object.keys(SAMPLE_BUDGETS)) {
      for (let i = 0; i < 12; i++) {
        const month = year + "-" + String(i + 1).padStart(2, "0"); // for example "2026-03"
        data.budgets[month] = SAMPLE_BUDGETS[year][i];
  
        SAMPLE_ROWS.forEach(function (row, rowIndex) {
          const amount = row.amounts[year][i];
          if (amount === 0) return;
  
          data.transactions.push({
            id: "sample-" + month + "-" + rowIndex,
            type: row.type,
            amount: amount,
            category: row.category,
            date: month + "-" + String(row.day).padStart(2, "0"),
            description: row.description
          });
        });
      }
    }
    return data;
  }