// ============================================================
// DEMO DATABASE (data only, no logic)
// 23 months of sample records: 2025-01 .. 2026-11 (370 transactions)
// December 2026 is intentionally left empty so the app starts at $0.
// data-operations.js loads this data into localStorage on first start.
// ============================================================
const DEMO_DATA = {
    "version":  1,
    "transactions":  [
                         {
                             "id":  1,
                             "type":  "income",
                             "amount":  440,
                             "category":  "Family Support",
                             "date":  "2025-01-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  2,
                             "type":  "income",
                             "amount":  550,
                             "category":  "Scholarship",
                             "date":  "2025-01-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  3,
                             "type":  "income",
                             "amount":  275,
                             "category":  "Part-time Job",
                             "date":  "2025-01-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  4,
                             "type":  "expense",
                             "amount":  425,
                             "category":  "Housing",
                             "date":  "2025-01-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  5,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Food",
                             "date":  "2025-01-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  6,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Food",
                             "date":  "2025-01-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  7,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2025-01-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  8,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Food",
                             "date":  "2025-01-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  9,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Transportation",
                             "date":  "2025-01-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  10,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Transportation",
                             "date":  "2025-01-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  11,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2025-01-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  12,
                             "type":  "expense",
                             "amount":  20,
                             "category":  "Education",
                             "date":  "2025-01-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  13,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Entertainment",
                             "date":  "2025-01-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  14,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Entertainment",
                             "date":  "2025-01-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  15,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Other Expense",
                             "date":  "2025-01-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  16,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Other Expense",
                             "date":  "2025-01-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  17,
                             "type":  "income",
                             "amount":  500,
                             "category":  "Family Support",
                             "date":  "2025-02-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  18,
                             "type":  "income",
                             "amount":  555,
                             "category":  "Scholarship",
                             "date":  "2025-02-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  19,
                             "type":  "income",
                             "amount":  325,
                             "category":  "Part-time Job",
                             "date":  "2025-02-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  20,
                             "type":  "expense",
                             "amount":  535,
                             "category":  "Housing",
                             "date":  "2025-02-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  21,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2025-02-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  22,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-02-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  23,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Food",
                             "date":  "2025-02-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  24,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2025-02-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  25,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Transportation",
                             "date":  "2025-02-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  26,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2025-02-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  27,
                             "type":  "expense",
                             "amount":  200,
                             "category":  "Education",
                             "date":  "2025-02-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  28,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Education",
                             "date":  "2025-02-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  29,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Entertainment",
                             "date":  "2025-02-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  30,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Entertainment",
                             "date":  "2025-02-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  31,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Health",
                             "date":  "2025-02-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  32,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2025-02-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  33,
                             "type":  "income",
                             "amount":  520,
                             "category":  "Family Support",
                             "date":  "2025-03-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  34,
                             "type":  "income",
                             "amount":  520,
                             "category":  "Scholarship",
                             "date":  "2025-03-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  35,
                             "type":  "income",
                             "amount":  340,
                             "category":  "Part-time Job",
                             "date":  "2025-03-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  36,
                             "type":  "income",
                             "amount":  60,
                             "category":  "Other Income",
                             "date":  "2025-03-17",
                             "description":  "Sold used textbooks"
                         },
                         {
                             "id":  37,
                             "type":  "expense",
                             "amount":  490,
                             "category":  "Housing",
                             "date":  "2025-03-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  38,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Food",
                             "date":  "2025-03-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  39,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-03-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  40,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Food",
                             "date":  "2025-03-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  41,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Food",
                             "date":  "2025-03-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  42,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Transportation",
                             "date":  "2025-03-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  43,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2025-03-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  44,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Education",
                             "date":  "2025-03-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  45,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Education",
                             "date":  "2025-03-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  46,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Entertainment",
                             "date":  "2025-03-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  47,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Entertainment",
                             "date":  "2025-03-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  48,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Other Expense",
                             "date":  "2025-03-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  49,
                             "type":  "income",
                             "amount":  490,
                             "category":  "Family Support",
                             "date":  "2025-04-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  50,
                             "type":  "income",
                             "amount":  610,
                             "category":  "Scholarship",
                             "date":  "2025-04-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  51,
                             "type":  "income",
                             "amount":  450,
                             "category":  "Part-time Job",
                             "date":  "2025-04-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  52,
                             "type":  "expense",
                             "amount":  530,
                             "category":  "Housing",
                             "date":  "2025-04-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  53,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-04-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  54,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Food",
                             "date":  "2025-04-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  55,
                             "type":  "expense",
                             "amount":  125,
                             "category":  "Food",
                             "date":  "2025-04-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  56,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2025-04-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  57,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Transportation",
                             "date":  "2025-04-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  58,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Transportation",
                             "date":  "2025-04-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  59,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Education",
                             "date":  "2025-04-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  60,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2025-04-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  61,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Entertainment",
                             "date":  "2025-04-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  62,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Entertainment",
                             "date":  "2025-04-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  63,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Health",
                             "date":  "2025-04-12",
                             "description":  "Gym membership"
                         },
                         {
                             "id":  64,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2025-04-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  65,
                             "type":  "expense",
                             "amount":  135,
                             "category":  "Other Expense",
                             "date":  "2025-04-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  66,
                             "type":  "income",
                             "amount":  420,
                             "category":  "Family Support",
                             "date":  "2025-05-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  67,
                             "type":  "income",
                             "amount":  465,
                             "category":  "Scholarship",
                             "date":  "2025-05-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  68,
                             "type":  "income",
                             "amount":  380,
                             "category":  "Part-time Job",
                             "date":  "2025-05-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  69,
                             "type":  "expense",
                             "amount":  405,
                             "category":  "Housing",
                             "date":  "2025-05-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  70,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Food",
                             "date":  "2025-05-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  71,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Food",
                             "date":  "2025-05-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  72,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Food",
                             "date":  "2025-05-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  73,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Food",
                             "date":  "2025-05-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  74,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Transportation",
                             "date":  "2025-05-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  75,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Transportation",
                             "date":  "2025-05-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  76,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Education",
                             "date":  "2025-05-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  77,
                             "type":  "expense",
                             "amount":  20,
                             "category":  "Education",
                             "date":  "2025-05-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  78,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Entertainment",
                             "date":  "2025-05-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  79,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Entertainment",
                             "date":  "2025-05-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  80,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Other Expense",
                             "date":  "2025-05-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  81,
                             "type":  "income",
                             "amount":  500,
                             "category":  "Family Support",
                             "date":  "2025-06-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  82,
                             "type":  "income",
                             "amount":  500,
                             "category":  "Scholarship",
                             "date":  "2025-06-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  83,
                             "type":  "income",
                             "amount":  380,
                             "category":  "Part-time Job",
                             "date":  "2025-06-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  84,
                             "type":  "expense",
                             "amount":  550,
                             "category":  "Housing",
                             "date":  "2025-06-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  85,
                             "type":  "expense",
                             "amount":  115,
                             "category":  "Food",
                             "date":  "2025-06-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  86,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-06-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  87,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2025-06-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  88,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Food",
                             "date":  "2025-06-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  89,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Transportation",
                             "date":  "2025-06-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  90,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Transportation",
                             "date":  "2025-06-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  91,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Education",
                             "date":  "2025-06-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  92,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Education",
                             "date":  "2025-06-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  93,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Entertainment",
                             "date":  "2025-06-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  94,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Entertainment",
                             "date":  "2025-06-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  95,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Health",
                             "date":  "2025-06-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  96,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Other Expense",
                             "date":  "2025-06-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  97,
                             "type":  "income",
                             "amount":  435,
                             "category":  "Family Support",
                             "date":  "2025-07-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  98,
                             "type":  "income",
                             "amount":  545,
                             "category":  "Scholarship",
                             "date":  "2025-07-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  99,
                             "type":  "income",
                             "amount":  460,
                             "category":  "Part-time Job",
                             "date":  "2025-07-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  100,
                             "type":  "expense",
                             "amount":  475,
                             "category":  "Housing",
                             "date":  "2025-07-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  101,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2025-07-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  102,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Food",
                             "date":  "2025-07-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  103,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2025-07-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  104,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Food",
                             "date":  "2025-07-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  105,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Transportation",
                             "date":  "2025-07-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  106,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Transportation",
                             "date":  "2025-07-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  107,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Education",
                             "date":  "2025-07-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  108,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Education",
                             "date":  "2025-07-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  109,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Entertainment",
                             "date":  "2025-07-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  110,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Entertainment",
                             "date":  "2025-07-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  111,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Other Expense",
                             "date":  "2025-07-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  112,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Other Expense",
                             "date":  "2025-07-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  113,
                             "type":  "income",
                             "amount":  465,
                             "category":  "Family Support",
                             "date":  "2025-08-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  114,
                             "type":  "income",
                             "amount":  520,
                             "category":  "Scholarship",
                             "date":  "2025-08-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  115,
                             "type":  "income",
                             "amount":  480,
                             "category":  "Part-time Job",
                             "date":  "2025-08-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  116,
                             "type":  "income",
                             "amount":  85,
                             "category":  "Other Income",
                             "date":  "2025-08-17",
                             "description":  "Private tutoring"
                         },
                         {
                             "id":  117,
                             "type":  "expense",
                             "amount":  580,
                             "category":  "Housing",
                             "date":  "2025-08-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  118,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Food",
                             "date":  "2025-08-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  119,
                             "type":  "expense",
                             "amount":  115,
                             "category":  "Food",
                             "date":  "2025-08-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  120,
                             "type":  "expense",
                             "amount":  130,
                             "category":  "Food",
                             "date":  "2025-08-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  121,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Food",
                             "date":  "2025-08-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  122,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Transportation",
                             "date":  "2025-08-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  123,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Transportation",
                             "date":  "2025-08-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  124,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Education",
                             "date":  "2025-08-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  125,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Education",
                             "date":  "2025-08-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  126,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Entertainment",
                             "date":  "2025-08-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  127,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Entertainment",
                             "date":  "2025-08-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  128,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Other Expense",
                             "date":  "2025-08-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  129,
                             "type":  "income",
                             "amount":  410,
                             "category":  "Family Support",
                             "date":  "2025-09-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  130,
                             "type":  "income",
                             "amount":  550,
                             "category":  "Scholarship",
                             "date":  "2025-09-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  131,
                             "type":  "income",
                             "amount":  305,
                             "category":  "Part-time Job",
                             "date":  "2025-09-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  132,
                             "type":  "expense",
                             "amount":  375,
                             "category":  "Housing",
                             "date":  "2025-09-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  133,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2025-09-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  134,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Food",
                             "date":  "2025-09-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  135,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-09-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  136,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2025-09-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  137,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Transportation",
                             "date":  "2025-09-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  138,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Transportation",
                             "date":  "2025-09-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  139,
                             "type":  "expense",
                             "amount":  120,
                             "category":  "Education",
                             "date":  "2025-09-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  140,
                             "type":  "expense",
                             "amount":  20,
                             "category":  "Education",
                             "date":  "2025-09-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  141,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Entertainment",
                             "date":  "2025-09-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  142,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Entertainment",
                             "date":  "2025-09-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  143,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Other Expense",
                             "date":  "2025-09-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  144,
                             "type":  "income",
                             "amount":  420,
                             "category":  "Family Support",
                             "date":  "2025-10-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  145,
                             "type":  "income",
                             "amount":  525,
                             "category":  "Scholarship",
                             "date":  "2025-10-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  146,
                             "type":  "income",
                             "amount":  435,
                             "category":  "Part-time Job",
                             "date":  "2025-10-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  147,
                             "type":  "expense",
                             "amount":  550,
                             "category":  "Housing",
                             "date":  "2025-10-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  148,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2025-10-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  149,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-10-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  150,
                             "type":  "expense",
                             "amount":  140,
                             "category":  "Food",
                             "date":  "2025-10-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  151,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2025-10-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  152,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Transportation",
                             "date":  "2025-10-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  153,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Transportation",
                             "date":  "2025-10-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  154,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Education",
                             "date":  "2025-10-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  155,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Education",
                             "date":  "2025-10-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  156,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Entertainment",
                             "date":  "2025-10-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  157,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Entertainment",
                             "date":  "2025-10-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  158,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Health",
                             "date":  "2025-10-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  159,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Health",
                             "date":  "2025-10-12",
                             "description":  "Gym membership"
                         },
                         {
                             "id":  160,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2025-10-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  161,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Other Expense",
                             "date":  "2025-10-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  162,
                             "type":  "income",
                             "amount":  540,
                             "category":  "Family Support",
                             "date":  "2025-11-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  163,
                             "type":  "income",
                             "amount":  600,
                             "category":  "Scholarship",
                             "date":  "2025-11-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  164,
                             "type":  "income",
                             "amount":  300,
                             "category":  "Part-time Job",
                             "date":  "2025-11-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  165,
                             "type":  "expense",
                             "amount":  490,
                             "category":  "Housing",
                             "date":  "2025-11-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  166,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2025-11-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  167,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-11-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  168,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-11-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  169,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2025-11-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  170,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Transportation",
                             "date":  "2025-11-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  171,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Transportation",
                             "date":  "2025-11-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  172,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Education",
                             "date":  "2025-11-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  173,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Education",
                             "date":  "2025-11-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  174,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Entertainment",
                             "date":  "2025-11-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  175,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Entertainment",
                             "date":  "2025-11-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  176,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Other Expense",
                             "date":  "2025-11-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  177,
                             "type":  "expense",
                             "amount":  120,
                             "category":  "Other Expense",
                             "date":  "2025-11-28",
                             "description":  "Gifts"
                         },
                         {
                             "id":  178,
                             "type":  "income",
                             "amount":  600,
                             "category":  "Family Support",
                             "date":  "2025-12-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  179,
                             "type":  "income",
                             "amount":  600,
                             "category":  "Scholarship",
                             "date":  "2025-12-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  180,
                             "type":  "income",
                             "amount":  350,
                             "category":  "Part-time Job",
                             "date":  "2025-12-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  181,
                             "type":  "expense",
                             "amount":  460,
                             "category":  "Housing",
                             "date":  "2025-12-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  182,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2025-12-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  183,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2025-12-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  184,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2025-12-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  185,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2025-12-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  186,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Transportation",
                             "date":  "2025-12-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  187,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2025-12-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  188,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Education",
                             "date":  "2025-12-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  189,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Education",
                             "date":  "2025-12-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  190,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2025-12-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  191,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Entertainment",
                             "date":  "2025-12-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  192,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Other Expense",
                             "date":  "2025-12-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  193,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Other Expense",
                             "date":  "2025-12-28",
                             "description":  "Gifts"
                         },
                         {
                             "id":  194,
                             "type":  "income",
                             "amount":  430,
                             "category":  "Family Support",
                             "date":  "2026-01-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  195,
                             "type":  "income",
                             "amount":  540,
                             "category":  "Scholarship",
                             "date":  "2026-01-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  196,
                             "type":  "income",
                             "amount":  350,
                             "category":  "Part-time Job",
                             "date":  "2026-01-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  197,
                             "type":  "expense",
                             "amount":  585,
                             "category":  "Housing",
                             "date":  "2026-01-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  198,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2026-01-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  199,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2026-01-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  200,
                             "type":  "expense",
                             "amount":  125,
                             "category":  "Food",
                             "date":  "2026-01-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  201,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2026-01-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  202,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Transportation",
                             "date":  "2026-01-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  203,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Transportation",
                             "date":  "2026-01-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  204,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Education",
                             "date":  "2026-01-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  205,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Education",
                             "date":  "2026-01-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  206,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-01-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  207,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Entertainment",
                             "date":  "2026-01-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  208,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Other Expense",
                             "date":  "2026-01-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  209,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Other Expense",
                             "date":  "2026-01-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  210,
                             "type":  "income",
                             "amount":  455,
                             "category":  "Family Support",
                             "date":  "2026-02-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  211,
                             "type":  "income",
                             "amount":  505,
                             "category":  "Scholarship",
                             "date":  "2026-02-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  212,
                             "type":  "income",
                             "amount":  375,
                             "category":  "Part-time Job",
                             "date":  "2026-02-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  213,
                             "type":  "income",
                             "amount":  105,
                             "category":  "Other Income",
                             "date":  "2026-02-17",
                             "description":  "Student project refund"
                         },
                         {
                             "id":  214,
                             "type":  "expense",
                             "amount":  445,
                             "category":  "Housing",
                             "date":  "2026-02-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  215,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2026-02-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  216,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Food",
                             "date":  "2026-02-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  217,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-02-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  218,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Food",
                             "date":  "2026-02-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  219,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Transportation",
                             "date":  "2026-02-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  220,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Transportation",
                             "date":  "2026-02-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  221,
                             "type":  "expense",
                             "amount":  155,
                             "category":  "Education",
                             "date":  "2026-02-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  222,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Education",
                             "date":  "2026-02-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  223,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-02-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  224,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Entertainment",
                             "date":  "2026-02-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  225,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Health",
                             "date":  "2026-02-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  226,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Other Expense",
                             "date":  "2026-02-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  227,
                             "type":  "income",
                             "amount":  550,
                             "category":  "Family Support",
                             "date":  "2026-03-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  228,
                             "type":  "income",
                             "amount":  550,
                             "category":  "Scholarship",
                             "date":  "2026-03-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  229,
                             "type":  "income",
                             "amount":  450,
                             "category":  "Part-time Job",
                             "date":  "2026-03-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  230,
                             "type":  "expense",
                             "amount":  580,
                             "category":  "Housing",
                             "date":  "2026-03-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  231,
                             "type":  "expense",
                             "amount":  115,
                             "category":  "Food",
                             "date":  "2026-03-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  232,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-03-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  233,
                             "type":  "expense",
                             "amount":  140,
                             "category":  "Food",
                             "date":  "2026-03-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  234,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Food",
                             "date":  "2026-03-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  235,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Transportation",
                             "date":  "2026-03-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  236,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Transportation",
                             "date":  "2026-03-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  237,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Education",
                             "date":  "2026-03-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  238,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2026-03-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  239,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-03-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  240,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Entertainment",
                             "date":  "2026-03-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  241,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Other Expense",
                             "date":  "2026-03-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  242,
                             "type":  "income",
                             "amount":  580,
                             "category":  "Family Support",
                             "date":  "2026-04-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  243,
                             "type":  "income",
                             "amount":  725,
                             "category":  "Scholarship",
                             "date":  "2026-04-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  244,
                             "type":  "income",
                             "amount":  360,
                             "category":  "Part-time Job",
                             "date":  "2026-04-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  245,
                             "type":  "expense",
                             "amount":  685,
                             "category":  "Housing",
                             "date":  "2026-04-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  246,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Food",
                             "date":  "2026-04-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  247,
                             "type":  "expense",
                             "amount":  125,
                             "category":  "Food",
                             "date":  "2026-04-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  248,
                             "type":  "expense",
                             "amount":  120,
                             "category":  "Food",
                             "date":  "2026-04-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  249,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2026-04-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  250,
                             "type":  "expense",
                             "amount":  130,
                             "category":  "Transportation",
                             "date":  "2026-04-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  251,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2026-04-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  252,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Education",
                             "date":  "2026-04-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  253,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Education",
                             "date":  "2026-04-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  254,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Entertainment",
                             "date":  "2026-04-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  255,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Entertainment",
                             "date":  "2026-04-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  256,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Health",
                             "date":  "2026-04-12",
                             "description":  "Gym membership"
                         },
                         {
                             "id":  257,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Other Expense",
                             "date":  "2026-04-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  258,
                             "type":  "expense",
                             "amount":  170,
                             "category":  "Other Expense",
                             "date":  "2026-04-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  259,
                             "type":  "income",
                             "amount":  480,
                             "category":  "Family Support",
                             "date":  "2026-05-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  260,
                             "type":  "income",
                             "amount":  530,
                             "category":  "Scholarship",
                             "date":  "2026-05-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  261,
                             "type":  "income",
                             "amount":  310,
                             "category":  "Part-time Job",
                             "date":  "2026-05-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  262,
                             "type":  "expense",
                             "amount":  465,
                             "category":  "Housing",
                             "date":  "2026-05-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  263,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Food",
                             "date":  "2026-05-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  264,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Food",
                             "date":  "2026-05-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  265,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2026-05-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  266,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Food",
                             "date":  "2026-05-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  267,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Transportation",
                             "date":  "2026-05-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  268,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Transportation",
                             "date":  "2026-05-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  269,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Education",
                             "date":  "2026-05-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  270,
                             "type":  "expense",
                             "amount":  20,
                             "category":  "Education",
                             "date":  "2026-05-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  271,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Entertainment",
                             "date":  "2026-05-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  272,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Entertainment",
                             "date":  "2026-05-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  273,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Other Expense",
                             "date":  "2026-05-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  274,
                             "type":  "income",
                             "amount":  495,
                             "category":  "Family Support",
                             "date":  "2026-06-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  275,
                             "type":  "income",
                             "amount":  495,
                             "category":  "Scholarship",
                             "date":  "2026-06-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  276,
                             "type":  "income",
                             "amount":  450,
                             "category":  "Part-time Job",
                             "date":  "2026-06-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  277,
                             "type":  "expense",
                             "amount":  510,
                             "category":  "Housing",
                             "date":  "2026-06-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  278,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-06-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  279,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2026-06-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  280,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Food",
                             "date":  "2026-06-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  281,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Food",
                             "date":  "2026-06-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  282,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Transportation",
                             "date":  "2026-06-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  283,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2026-06-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  284,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Education",
                             "date":  "2026-06-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  285,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Education",
                             "date":  "2026-06-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  286,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Entertainment",
                             "date":  "2026-06-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  287,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Entertainment",
                             "date":  "2026-06-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  288,
                             "type":  "expense",
                             "amount":  65,
                             "category":  "Health",
                             "date":  "2026-06-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  289,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2026-06-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  290,
                             "type":  "income",
                             "amount":  440,
                             "category":  "Family Support",
                             "date":  "2026-07-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  291,
                             "type":  "income",
                             "amount":  555,
                             "category":  "Scholarship",
                             "date":  "2026-07-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  292,
                             "type":  "income",
                             "amount":  555,
                             "category":  "Part-time Job",
                             "date":  "2026-07-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  293,
                             "type":  "expense",
                             "amount":  630,
                             "category":  "Housing",
                             "date":  "2026-07-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  294,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-07-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  295,
                             "type":  "expense",
                             "amount":  105,
                             "category":  "Food",
                             "date":  "2026-07-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  296,
                             "type":  "expense",
                             "amount":  145,
                             "category":  "Food",
                             "date":  "2026-07-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  297,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2026-07-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  298,
                             "type":  "expense",
                             "amount":  120,
                             "category":  "Transportation",
                             "date":  "2026-07-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  299,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2026-07-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  300,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Education",
                             "date":  "2026-07-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  301,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2026-07-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  302,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Entertainment",
                             "date":  "2026-07-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  303,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Entertainment",
                             "date":  "2026-07-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  304,
                             "type":  "expense",
                             "amount":  55,
                             "category":  "Other Expense",
                             "date":  "2026-07-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  305,
                             "type":  "expense",
                             "amount":  125,
                             "category":  "Other Expense",
                             "date":  "2026-07-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  306,
                             "type":  "income",
                             "amount":  460,
                             "category":  "Family Support",
                             "date":  "2026-08-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  307,
                             "type":  "income",
                             "amount":  515,
                             "category":  "Scholarship",
                             "date":  "2026-08-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  308,
                             "type":  "income",
                             "amount":  555,
                             "category":  "Part-time Job",
                             "date":  "2026-08-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  309,
                             "type":  "income",
                             "amount":  135,
                             "category":  "Other Income",
                             "date":  "2026-08-17",
                             "description":  "Summer workshop stipend"
                         },
                         {
                             "id":  310,
                             "type":  "expense",
                             "amount":  540,
                             "category":  "Housing",
                             "date":  "2026-08-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  311,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2026-08-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  312,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-08-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  313,
                             "type":  "expense",
                             "amount":  130,
                             "category":  "Food",
                             "date":  "2026-08-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  314,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2026-08-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  315,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Transportation",
                             "date":  "2026-08-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  316,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2026-08-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  317,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Education",
                             "date":  "2026-08-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  318,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2026-08-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  319,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Entertainment",
                             "date":  "2026-08-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  320,
                             "type":  "expense",
                             "amount":  70,
                             "category":  "Entertainment",
                             "date":  "2026-08-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  321,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2026-08-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  322,
                             "type":  "income",
                             "amount":  465,
                             "category":  "Family Support",
                             "date":  "2026-09-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  323,
                             "type":  "income",
                             "amount":  620,
                             "category":  "Scholarship",
                             "date":  "2026-09-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  324,
                             "type":  "income",
                             "amount":  235,
                             "category":  "Part-time Job",
                             "date":  "2026-09-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  325,
                             "type":  "expense",
                             "amount":  570,
                             "category":  "Housing",
                             "date":  "2026-09-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  326,
                             "type":  "expense",
                             "amount":  115,
                             "category":  "Food",
                             "date":  "2026-09-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  327,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Food",
                             "date":  "2026-09-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  328,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-09-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  329,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Food",
                             "date":  "2026-09-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  330,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Transportation",
                             "date":  "2026-09-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  331,
                             "type":  "expense",
                             "amount":  45,
                             "category":  "Transportation",
                             "date":  "2026-09-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  332,
                             "type":  "expense",
                             "amount":  175,
                             "category":  "Education",
                             "date":  "2026-09-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  333,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Education",
                             "date":  "2026-09-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  334,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-09-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  335,
                             "type":  "expense",
                             "amount":  85,
                             "category":  "Entertainment",
                             "date":  "2026-09-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  336,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2026-09-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  337,
                             "type":  "income",
                             "amount":  485,
                             "category":  "Family Support",
                             "date":  "2026-10-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  338,
                             "type":  "income",
                             "amount":  605,
                             "category":  "Scholarship",
                             "date":  "2026-10-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  339,
                             "type":  "income",
                             "amount":  350,
                             "category":  "Part-time Job",
                             "date":  "2026-10-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  340,
                             "type":  "expense",
                             "amount":  470,
                             "category":  "Housing",
                             "date":  "2026-10-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  341,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Food",
                             "date":  "2026-10-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  342,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Food",
                             "date":  "2026-10-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  343,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Food",
                             "date":  "2026-10-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  344,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Food",
                             "date":  "2026-10-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  345,
                             "type":  "expense",
                             "amount":  90,
                             "category":  "Transportation",
                             "date":  "2026-10-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  346,
                             "type":  "expense",
                             "amount":  30,
                             "category":  "Transportation",
                             "date":  "2026-10-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  347,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Education",
                             "date":  "2026-10-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  348,
                             "type":  "expense",
                             "amount":  25,
                             "category":  "Education",
                             "date":  "2026-10-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  349,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-10-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  350,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Entertainment",
                             "date":  "2026-10-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  351,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Health",
                             "date":  "2026-10-19",
                             "description":  "Pharmacy"
                         },
                         {
                             "id":  352,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Health",
                             "date":  "2026-10-12",
                             "description":  "Gym membership"
                         },
                         {
                             "id":  353,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Other Expense",
                             "date":  "2026-10-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  354,
                             "type":  "expense",
                             "amount":  80,
                             "category":  "Other Expense",
                             "date":  "2026-10-10",
                             "description":  "Clothing"
                         },
                         {
                             "id":  355,
                             "type":  "income",
                             "amount":  545,
                             "category":  "Family Support",
                             "date":  "2026-11-02",
                             "description":  "Monthly family support"
                         },
                         {
                             "id":  356,
                             "type":  "income",
                             "amount":  605,
                             "category":  "Scholarship",
                             "date":  "2026-11-05",
                             "description":  "Student scholarship"
                         },
                         {
                             "id":  357,
                             "type":  "income",
                             "amount":  400,
                             "category":  "Part-time Job",
                             "date":  "2026-11-22",
                             "description":  "Campus library shifts"
                         },
                         {
                             "id":  358,
                             "type":  "expense",
                             "amount":  570,
                             "category":  "Housing",
                             "date":  "2026-11-01",
                             "description":  "Monthly apartment rent"
                         },
                         {
                             "id":  359,
                             "type":  "expense",
                             "amount":  100,
                             "category":  "Food",
                             "date":  "2026-11-04",
                             "description":  "Weekly groceries"
                         },
                         {
                             "id":  360,
                             "type":  "expense",
                             "amount":  95,
                             "category":  "Food",
                             "date":  "2026-11-11",
                             "description":  "Cafeteria meals"
                         },
                         {
                             "id":  361,
                             "type":  "expense",
                             "amount":  120,
                             "category":  "Food",
                             "date":  "2026-11-18",
                             "description":  "Market shopping"
                         },
                         {
                             "id":  362,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Food",
                             "date":  "2026-11-25",
                             "description":  "Coffee and snacks"
                         },
                         {
                             "id":  363,
                             "type":  "expense",
                             "amount":  110,
                             "category":  "Transportation",
                             "date":  "2026-11-03",
                             "description":  "Student bus pass"
                         },
                         {
                             "id":  364,
                             "type":  "expense",
                             "amount":  40,
                             "category":  "Transportation",
                             "date":  "2026-11-16",
                             "description":  "City transport card"
                         },
                         {
                             "id":  365,
                             "type":  "expense",
                             "amount":  60,
                             "category":  "Education",
                             "date":  "2026-11-08",
                             "description":  "Course books"
                         },
                         {
                             "id":  366,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Education",
                             "date":  "2026-11-20",
                             "description":  "Printing and stationery"
                         },
                         {
                             "id":  367,
                             "type":  "expense",
                             "amount":  35,
                             "category":  "Entertainment",
                             "date":  "2026-11-14",
                             "description":  "Cinema ticket"
                         },
                         {
                             "id":  368,
                             "type":  "expense",
                             "amount":  75,
                             "category":  "Entertainment",
                             "date":  "2026-11-23",
                             "description":  "Dinner with friends"
                         },
                         {
                             "id":  369,
                             "type":  "expense",
                             "amount":  50,
                             "category":  "Other Expense",
                             "date":  "2026-11-27",
                             "description":  "Phone bill"
                         },
                         {
                             "id":  370,
                             "type":  "expense",
                             "amount":  130,
                             "category":  "Other Expense",
                             "date":  "2026-11-28",
                             "description":  "Gifts"
                         }
                     ],
    "monthlyBudgets":  {
                           "2025-01":  1100,
                           "2025-02":  1200,
                           "2025-03":  1250,
                           "2025-04":  1350,
                           "2025-05":  1100,
                           "2025-06":  1200,
                           "2025-07":  1250,
                           "2025-08":  1350,
                           "2025-09":  1100,
                           "2025-10":  1200,
                           "2025-11":  1250,
                           "2025-12":  1350,
                           "2026-01":  1150,
                           "2026-02":  1250,
                           "2026-03":  1350,
                           "2026-04":  1450,
                           "2026-05":  1150,
                           "2026-06":  1250,
                           "2026-07":  1350,
                           "2026-08":  1450,
                           "2026-09":  1150,
                           "2026-10":  1250,
                           "2026-11":  1350
                       }
}
;