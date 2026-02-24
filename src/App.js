import { useState } from "react";

const C = {
  1:{bg:"#dbeafe",tx:"#1e40af"},
  2:{bg:"#dcfce7",tx:"#166534"},
  3:{bg:"#fee2e2",tx:"#991b1b"},
  4:{bg:"#ede9fe",tx:"#5b21b6"},
  5:{bg:"#fef3c7",tx:"#92400e"},
};

const weeks = [
{w:1,ph:1,title:"Dashboard & Initial Setup",goal:"Navigate Xero confidently and configure a new file from scratch",body:[
{s:"1. The Dashboard",items:[
{h:"Overview",p:"The Xero dashboard is your command centre. Key panels: Bank Accounts (balances + items to reconcile), Invoices Owed to You, Bills to Pay, Account Watchlist, and Cash Flow Graph. Customise it via 'Edit layout' at the bottom of the page."},
{h:"Main Navigation",p:"Business (Invoices, Quotes, Bills, POs), Accounting (Bank Accounts, COA, Reports, Advanced), Payroll (Employees, Pay Runs, Leave, Settings), Contacts, Reports."},
]},
{s:"2. Organisation Settings",items:[
{h:"Settings → General Settings",p:"Configure: Organisation details (legal name, ABN, address), Financial settings (financial year end = 30 June AU, tax basis cash/accrual, lock dates), Invoice settings, Email settings, Currency (AUD)."},
{h:"GST & Tax Settings",p:"Settings → General Settings → Financial Settings. Set GST Basis (Cash or Accruals) and GST Period (Monthly/Quarterly/Annually — must match your ATO registration). Confirm ABN is entered.",au:"Most small businesses report GST quarterly. Check your BAS registration with the ATO. Financial year in AU runs 1 July – 30 June — set this in General Settings.",prac:"In your trial file: set up a fictitious Australian business with ABN 12 345 678 901, GST registered quarterly on a cash basis."},
{h:"Users & Roles",p:"Settings → Users → Invite a User. Roles: Advisor (full access), Standard AP (bills only), Standard AR (invoices only), Read Only, Invoice Only.",tip:"As a bookkeeper, you'll typically be added as Advisor. Use Xero HQ to manage all client files from one login."},
]},
{s:"3. Chart of Accounts",items:[
{h:"Accounting → Chart of Accounts",p:"The master list of all accounts. Each has: Code, Name, Type (Asset/Liability/Equity/Revenue/Expense), Tax Rate. Customise by adding, editing, or archiving accounts. Import via CSV for new clients.",prac:"Add: Code 612 'Subscriptions' (Expense, GST on Expenses) and Code 415 'Consulting Income' (Revenue, GST on Income). Archive 'Other Revenue' if unused."},
]},
{s:"4. Tracking Categories",items:[
{h:"Settings → General Settings → Tracking Categories",p:"Slice your P&L by dimension (e.g. Department, Location) without creating separate accounts. Up to 2 categories. Applied at transaction level on invoices, bills, and journals.",tip:"Set them up BEFORE entering transactions — retrofitting is time-consuming.",prac:"Create category 'Department' with options: Admin, Sales, Operations. Open a new invoice and confirm the Tracking field now appears."},
]},
],ckpt:"Navigate all main Xero menus. Set up a complete organisation from scratch (ABN, GST settings, financial year). Customise the Chart of Accounts. Invite users with correct roles. Create Tracking Categories. Test: set up a fresh trial file for a fictitious tradie business."},

{w:2,ph:1,title:"Bank Feeds & Reconciliation",goal:"Connect bank feeds, create rules, and reconcile transactions accurately",body:[
{s:"1. Bank Feeds",items:[
{h:"Accounting → Bank Accounts → Add Bank Account",p:"Bank feeds automatically import transactions from your client's bank into Xero — usually within 24 hours, eliminating manual data entry. Search for the bank, follow the authorisation process.",au:"Xero connects to 160+ Australian financial institutions. For unsupported banks, manually import a .CSV or .OFX statement file via 'Import a Statement'."},
]},
{s:"2. Bank Rules",items:[
{h:"Bank Accounts → [Account] → Manage Rules → Add Rule",p:"Bank rules auto-code recurring transactions. Set conditions (e.g. Description contains 'TELSTRA'), set action (code to 'Telephone & Internet', tax rate 'GST on Expenses'), optionally add Tracking Category and Contact.",tip:"Set 'Auto-accept' only for transactions you're 100% confident about (payroll, rent). For variable supplier bills, use 'Suggest' so you can review first.",prac:"Create rules for: (1) 'OFFICE WORKS' → Office Supplies, GST on Expenses. (2) 'PAYROLL' → Wages & Salaries, BAS Excluded. (3) 'ATO' → GST Liability, BAS Excluded."},
]},
{s:"3. Reconciling Transactions",items:[
{h:"Bank Accounts → [Account] → Reconcile X items",p:"Three reconciliation methods: (1) Match — link to an existing invoice or bill in Xero. (2) Create — directly code a transaction to an account. (3) Transfer — match a transfer between two Xero bank accounts. For multiple invoices in one payment, use Find & Match.",au:"When a customer pays multiple invoices together, use Find & Match — do NOT split the bank transaction. This preserves the audit trail correctly.",prac:"In the Demo Company, reconcile all outstanding bank transactions to zero. Use Find & Match for any payments covering multiple invoices."},
{h:"Cash Coding",p:"Accounting → Bank Accounts → [Account] → Cash Coding. Assign accounts and tax rates to many transactions at once in a spreadsheet-like view. Great for high-volume accounts."},
]},
{s:"4. Bank Reconciliation Report",items:[
{h:"Reports → Bank Reconciliation Summary",p:"Shows Statement balance, Xero balance, and Unreconciled items. The DIFFERENCE MUST BE ZERO. Run at end of every month and save — accountants require this at year-end. Investigate any differences: missing transactions, duplicates, or timing issues.",tip:"Run this report at month-end and screenshot it. Many accountants require it as year-end evidence."},
]},
],ckpt:"Reconcile a full month of transactions in the Demo Company. Run the Bank Reconciliation Summary and confirm the difference is $0. Be comfortable with Match, Create, Transfer, and Find & Match."},

{w:3,ph:2,title:"Accounts Receivable",goal:"Manage the full sales cycle from quote to payment in Xero",body:[
{s:"1. The Sales Cycle",items:[
{h:"Quote → Invoice → Payment → Reconcile",p:"Quote: Does NOT affect accounts. Invoice (Draft): Does NOT affect accounts. Invoice (Approved): NOW affects accounts. Payment allocated: Clears the debtor balance. Bank reconciled: Completes the cycle."},
]},
{s:"2. Creating Invoices",items:[
{h:"Business → Invoices → New Invoice",p:"Key fields: To (Contact), Date (affects GST period), Due Date, Invoice Number, Line Items (Description, Qty, Unit Price, Account, Tax Rate), Amounts are (Tax Exclusive/Inclusive/No Tax).",au:"Invoices over $82.50 incl. GST must show the GST amount separately — Xero does this automatically. Invoices must include your ABN.",prac:"Create an approved invoice for $1,100 incl. GST to 'ABC Pty Ltd' for 'Consulting Services – March 2025'. Account: Consulting Income, Tax: GST on Income. Email it using the default template."},
{h:"Repeating Invoices & Reminders",p:"Repeating: Business → Repeating Invoices → New (set frequency: Weekly/Monthly/Annually). Reminders: Settings → Email Settings → Invoice Reminders (set at 7 days before due, on due date, 7 days overdue, 14 days overdue)."},
]},
{s:"3. Credit Notes, Overpayments & Bad Debts",items:[
{h:"Credit Notes",p:"Open original invoice → Click Credit Note. Enter amount and reason. Approve and allocate to the original invoice. This reduces the debtor balance and adjusts your GST liability.",au:"Credit notes adjust your GST liability. Xero automatically reduces the BAS amount — always process them in the correct reporting period."},
{h:"Overpayments & Bad Debts",p:"Overpayment: Reconcile the full bank amount — Xero creates an overpayment automatically. Apply to a future invoice or refund it. Bad Debt: Add a credit note coded to 'Bad Debts' expense with GST on Income tax rate — this reduces your GST liability (you don't owe GST on uncollected money)."},
]},
{s:"4. Aged Receivables Report",items:[
{h:"Reports → Aged Receivables Summary",p:"Shows all outstanding invoices by age: Current, 1–30, 31–60, 61–90, 90+ days. Run at month-end and share with your client so they can chase overdue accounts. Drill down to see individual invoices.",prac:"In the Demo Company: Run Aged Receivables as at today. Identify the top 3 overdue debtors. For one, create a $100 credit note and allocate it to their oldest invoice."},
]},
],ckpt:"Complete the full AR cycle: Quote → Invoice → partial payment → credit note for balance. Run Aged Receivables and confirm the balance matches your transactions."},

{w:4,ph:2,title:"Accounts Payable",goal:"Manage the full purchase cycle from bill entry to payment",body:[
{s:"1. Entering Bills",items:[
{h:"Business → Bills to Pay → New Bill",p:"Key fields: From (supplier), Date (from supplier's invoice), Due date (payment terms), Reference (supplier's invoice number — critical for matching), Line items. Always attach the original supplier PDF to the bill — essential for ATO audits.",tip:"Use Hubdoc (included free with Xero) or Dext to capture and auto-enter bills via receipt scanning. Dramatically reduces manual data entry.",prac:"Enter a bill from 'Telstra' for $220 incl. GST dated 1/3/2025, due 21/3/2025, Account: Telephone & Internet. Enter another from 'Office Works' for $55 incl. GST for Office Supplies."},
]},
{s:"2. Batch Payments & ABA Files",items:[
{h:"Bills to Pay → Select bills → Batch Payment",p:"Set the payment date and bank account. Download the ABA file and upload to your bank's internet banking. After payment, email remittance advices to all suppliers at once.",au:"The ABA file (Australian Bankers' Association format) is the standard batch EFT format accepted by all major Australian banks via internet banking."},
]},
{s:"3. Supplier Credit Notes & Aged Payables",items:[
{h:"Supplier Credit Notes",p:"Business → Bills → New Credit Note (or open original bill → Credit Note). Enter the credit with the same account and tax coding as the original bill. Allocate to a future bill from the same supplier.",prac:"In the Demo Company: Find a bill from any supplier. Create a $50 credit note against it. Allocate it to reduce an outstanding balance. Run Aged Payables and confirm the net balance is correct."},
{h:"Reports → Aged Payables Summary",p:"Shows all outstanding bills by age and supplier. Use to prioritise payment runs — pay overdue suppliers first. Share monthly with your client for cash flow management."},
]},
],ckpt:"Enter 5 bills from different suppliers, pay them via batch payment, generate the ABA file, run the Aged Payables Summary. Confirm all paid bills are reconciled and AP balance is $0 for those suppliers."},

{w:5,ph:2,title:"Fixed Assets & Financial Reporting",goal:"Manage fixed assets with depreciation and read core financial reports",body:[
{s:"1. Fixed Asset Register",items:[
{h:"Accounting → Advanced → Fixed Assets → Settings → Asset Types",p:"Set up Asset Types before adding assets. Common types: Motor Vehicles (Diminishing Value 25%), Office Equipment (Straight Line 5 years), Computer Equipment (Diminishing Value 33.33%). Each maps to a depreciation expense account.",au:"The ATO allows both Diminishing Value and Prime Cost (= Straight Line in Xero) methods. For the current instant asset write-off threshold, check ato.gov.au."},
{h:"Adding & Running Depreciation",p:"Accounting → Fixed Assets → New Asset. Enter: Asset Name, Number, Type, Purchase Date, Purchase Price. Click Register to activate. Run depreciation at month-end: Fixed Assets → Run Depreciation — Xero posts the journal automatically.",prac:"Add: 'Ford Ranger – ABC123', purchased 1 July 2024, $55,000 incl. GST, Motor Vehicles type. Register it. Run 3 months of depreciation. Verify the journal entries were created in Accounting → Advanced → Manual Journals."},
]},
{s:"2. Financial Reports",items:[
{h:"Profit & Loss — Reports → Profit and Loss",p:"Revenue minus Expenses = Net Profit for a period. Features: Compare periods (month-on-month, year-on-year), Compare to budget (variance analysis), Filter by Tracking Category for departmental P&Ls, Save custom layouts.",tip:"Save custom report layouts using 'Save as Custom'. Saved reports appear under Reports → Custom Reports — speeds up month-end."},
{h:"Balance Sheet — Reports → Balance Sheet",p:"Assets = Liabilities + Equity at a point in time. Key checks: Retained Earnings reconciles year-to-year. GST payable/receivable matches your BAS. AR and AP control accounts match your Aged Reports.",au:"GST on the Balance Sheet: GST Payable (liability) = you owe ATO. GST Receivable (asset) = ATO owes you a refund. This must match your BAS calculation."},
{h:"Cash Flow & Budget",p:"Cash Flow Statement: Shows Operating, Investing, and Financing activities — key for cash-poor but profitable clients. Budget Manager: Accounting → Budget Manager → Add Budget. Import from Excel for faster entry.",prac:"In Demo Company: Run P&L for last 6 months vs previous 6 months. Identify 3 accounts with the largest variance. Run Balance Sheet and verify AR and AP control balances match the Aged Reports."},
]},
],ckpt:"Register a fixed asset, run depreciation, confirm the journal entries. Run all 3 financial statements. Verify Balance Sheet balances (AR, AP, GST) tie to their respective sub-reports."},

{w:6,ph:2,title:"Corrections, Journals & Conversion",goal:"Fix errors professionally and manage opening balances",body:[
{s:"1. Manual Journals",items:[
{h:"Accounting → Advanced → Manual Journals → New Journal",p:"Use for: Accruals (expenses incurred but not billed), Prepayments (allocating prepaid costs across periods), Year-end adjustments, Correcting miscoded reconciled transactions. Every journal must balance: Total Debits = Total Credits. Add a clear narration.",au:"Accruals with GST require careful coding. The GST component must be allocated correctly to ensure your BAS reflects the right amount. Always reverse accruals in the following month.",prac:"Create a prepayment journal: Insurance $1,200 paid in July, allocate $100/month for 12 months (Dr Insurance Expense $100, Cr Prepayments $100). Create a wages accrual of $3,500 at 31 March with a reversal on 1 April."},
]},
{s:"2. Correcting Miscoded Transactions",items:[
{h:"Three Correction Methods",p:"Method 1 (before reconciliation): Open the transaction, edit the account/tax code, save. Method 2 (after reconciliation): Create a manual journal — Dr Correct Account, Cr Wrong Account. Do NOT unreconcile. Method 3 — Find & Recode: Accounting → Advanced → Find & Recode. Bulk recode multiple transactions at once with a full audit trail.",tip:"Find & Recode is one of Xero's most powerful cleanup tools. Use it at year-end to fix systemic miscoding before the accountant reviews the file."},
]},
{s:"3. Conversion Balances (New Client Setup)",items:[
{h:"Accounting → Advanced → Conversion Balances",p:"When a client switches to Xero from MYOB/QuickBooks/spreadsheets, enter the trial balance as at the day BEFORE the Xero start date. The conversion balances must balance (Assets = Liabilities + Equity). Enter bank balance matching the actual statement. Enter outstanding invoices and bills individually.",prac:"In your trial file: Set conversion date to 1 July 2024. Enter: Cash $25,000, AR $8,500, Equipment $15,000, AP $4,200, GST Payable $1,800, Bank Loan $10,000, Equity $32,500. Verify the screen shows $0 difference before saving."},
]},
],ckpt:"Create and reverse an accrual journal. Use Find & Recode to fix a batch of miscoded transactions. Set up conversion balances for a new client with zero difference. Run the Balance Sheet and confirm it matches your input."},

{w:7,ph:3,title:"Payroll Setup",goal:"Configure Xero Payroll from scratch ready for processing pay runs",body:[
{s:"1. Payroll Settings & Pay Calendars",items:[
{h:"Payroll → Settings — Configure Before Adding Employees",p:"Work through: Organisation Details (ABN, payroll contact), Pay Calendars (weekly/fortnightly/monthly), Superannuation Funds, Pay Items (earnings/leave/allowances/deductions/super), Payroll Accounts (map payroll items to your COA)."},
{h:"Pay Calendars — Payroll → Settings → Pay Calendars → Add",p:"Set frequency: Weekly, Fortnightly, Monthly, or Four-weekly. Set the payment date (e.g. Thursday, last day of month). Xero auto-calculates all future pay period dates.",prac:"Create: (1) 'Fortnightly – Thursday' starting 3 July 2024. (2) 'Monthly – Last Day' starting 31 July 2024."},
]},
{s:"2. Super Funds",items:[
{h:"Payroll → Settings → Superannuation Funds → Add",p:"Search for the fund by name or ABN (Xero has a database of registered funds). Add your employer membership number. Common AU funds: Australian Super, REST, HESTA, Hostplus, Cbus, QSuper. For SMSFs: add manually with ABN, ESA, BSB/Account.",au:"Employers must use SuperStream for all super contributions. Xero integrates with SuperStream-compliant clearing houses. SGC rate is 11.5% in 2024–25, rising to 12% on 1 July 2025."},
]},
{s:"3. Pay Items",items:[
{h:"Payroll → Settings → Pay Items",p:"Types: Earnings (Ordinary Time, Overtime, Casual Loading — taxable by default), Leave (Annual, Personal/Carer's, Long Service — maps to Leave Types), Allowances (Car, Meal, Tool — may or may not be taxable), Deductions (Salary Sacrifice, Union Fees, Child Support — pre or post-tax), Superannuation (SGC, Salary Sacrifice Super, RESC), Reimbursements (not taxable).",au:"Salary sacrifice to super reduces taxable income. Code it as Deduction – Pre-tax and set it to reduce the super calculation base correctly. Incorrect setup is a common STP reporting error."},
]},
{s:"4. Setting Up Employees",items:[
{h:"Payroll → Employees → Add Employee — Complete All Tabs",p:"Details (legal name matching ATO records, DOB, gender, start date), Employment (type, pay calendar, pay template), Tax (TFN declaration: residency, TFN, tax offsets, HELP/HECS), Super (fund, membership, contribution %), Bank Accounts (BSB + account for EFT), Leave (opening balances, leave loading %, accrual rates).",au:"A completed TFN Declaration must be received before the first pay run. Without it, withhold tax at 47% (incl. Medicare). Submit the form to the ATO within 14 days.",prac:"Create: (1) Jane Smith, TFN 123456782, salary $65,000 p.a., fortnightly, Australian Super, no HELP, 17.5% leave loading. (2) Tom Jones, TFN 987654321, $28.50/hr casual, weekly, REST Super."},
]},
],ckpt:"Set up complete payroll configuration: 2 pay calendars, 3 super funds, at least 6 pay items, and 3 employees (full-time, part-time, casual) with all tabs completed. Verify payroll accounts map correctly to your COA."},

{w:8,ph:3,title:"Processing Payroll",goal:"Run pay runs, manage leave, and handle terminations correctly",body:[
{s:"1. Processing a Pay Run",items:[
{h:"Payroll → Pay Runs → New Pay Run",p:"Steps: (1) Select Pay Calendar and Pay Period. (2) Xero auto-populates all employees. (3) Review each employee: earnings, deductions, leave, tax, net pay. (4) Check PAYG Withholding (calculated from ATO tax tables). (5) Click Post Pay Run — creates journal entries and triggers STP. (6) Download ABA file to pay employees via bank.",tip:"Before posting, check the Pay Run Comparison — it shows differences from the previous run. Unusual tax or super? Investigate before posting."},
{h:"The Payroll Journal",p:"When you post a pay run, Xero automatically creates: Dr Wages & Salaries Expense (gross wages), Dr Superannuation Expense (SGC), Cr PAYG Withholding Payable (tax withheld), Cr Superannuation Payable (SGC), Cr Bank (net wages paid).",au:"PAYG Withholding must be paid to the ATO on time — monthly if annual withholding > $25,000, quarterly if less. Late payment attracts penalties and interest from the ATO."},
]},
{s:"2. Managing Leave",items:[
{h:"Australian Leave Entitlements",p:"Annual Leave: 4 weeks p.a. (plus 17.5% loading for many awards). Personal/Carer's Leave: 10 days p.a. Long Service Leave: varies by state (QLD: 8.67 weeks after 10 years). Parental Leave: 12 months unpaid under NES + government paid scheme. Compassionate Leave: 2 days per occasion."},
{h:"Processing Leave in a Pay Run",p:"In the pay run, click the employee → Add Leave. Select leave type, dates, and hours. Xero reduces the leave balance automatically. Annual leave loading is added automatically if configured in the pay item.",prac:"Process a fortnightly pay run for Jane Smith including 3 days annual leave. Process a weekly run for Tom Jones with 12 hours ordinary + 3 hours overtime. Verify PAYG withholding is calculated correctly for each."},
]},
{s:"3. Termination Pays",items:[
{h:"Payroll → Employees → [Employee] → Employment → Termination",p:"Enter termination date and reason. Xero calculates unused annual leave and leave loading entitlements. Process a final pay run including: remaining ordinary pay + unused leave payout. Check if a Genuine Redundancy Payment applies (different tax treatment). STP Final Event is automatically flagged.",au:"Unused annual leave paid on termination is taxed at the employee's marginal rate. Long service leave and genuine redundancy payments have special ATO tax treatment. Always check the ATO's 'Withholding for employees leaving' guidance."},
]},
],ckpt:"Process a complete pay cycle: all employees including one with leave. Verify the payroll journal. Check PAYG withholding against ATO tax tables. Process a termination pay. Confirm leave balances are updated correctly."},

{w:9,ph:3,title:"STP Phase 2 & Superannuation",goal:"Master Single Touch Payroll Phase 2 reporting and SuperStream payments",body:[
{s:"1. Single Touch Payroll (STP) Phase 2",items:[
{h:"What Is STP?",p:"Every time you post a pay run, Xero automatically sends an STP report to the ATO. This replaces old Payment Summary Annual Reports (Group Certificates). STP Phase 1 (July 2018): basic gross/tax/super data. STP Phase 2 (mandatory since Jan 2022): expanded data including income types, disaggregated earnings, and child support."},
{h:"STP Phase 2 Key Changes",p:"Disaggregated gross income: separate ordinary, overtime, leave, allowances (not just one 'gross' figure). Income type: flag each earnings type (SAL=salary, WSL=working holiday maker). Child support: reported directly to Child Support Agency via STP. Lump sum payments: classified correctly as A, B, D, or E.",au:"Xero is STP Phase 2 compliant. You must ensure all Pay Items are correctly classified (income type and category set in Pay Item settings) before the first pay run."},
{h:"Checking STP Submissions — Payroll → Single Touch Payroll → STP Submissions",p:"'Accepted' = received by ATO ✅. 'Pending' = hasn't reached ATO yet (wait 24–48 hours). 'Error' = must investigate and resubmit. Always check status after every pay run.",prac:"In Payroll → STP Submissions, review the history. Identify any errors. Research the error code on the ATO website and note how to correct it."},
]},
{s:"2. EOFY STP Finalisation",items:[
{h:"Payroll → Single Touch Payroll → Finalise Payroll Year",p:"After the last June pay run, before 14 July: Review all employees' YTD figures for accuracy. Select the financial year and all employees. Submit the finalisation declaration to the ATO. Employees then access their income statement via myGov — no more group certificates!",au:"Once finalised, employees' income statements are marked 'Tax Ready' in myGov. If you discover an error after finalisation, you can submit an amended finalisation."},
]},
{s:"3. Super Payment Due Dates & SuperStream",items:[
{h:"Payroll → Superannuation → [Pay Period] → Submit",p:"Xero connects to the SuperStream clearing house. After posting a pay run, review the super tab. Click Submit to send the payment instruction. Funds are debited from your bank and distributed to each employee's fund. Due dates: Q1 Jul–Sep = 28 Oct, Q2 Oct–Dec = 28 Jan, Q3 Jan–Mar = 28 Apr, Q4 Apr–Jun = 28 Jul.",au:"Late super payments lose their tax deductibility and attract the Super Guarantee Charge (SGC) — a penalty-laden charge payable to the ATO. Never miss a super deadline.",prac:"Set up salary sacrifice for Jane Smith: $200 extra super per fortnight. Process a pay run and verify it shows as a pre-tax deduction reducing her taxable gross. Check the STP submission includes RESC correctly."},
]},
],ckpt:"Process a full quarterly payroll cycle, confirm all STP submissions are Accepted, pay super through SuperStream, and complete the EOFY finalisation process."},

{w:10,ph:4,title:"GST Foundations",goal:"Master GST coding in Xero and understand the GST Audit Report",body:[
{s:"1. GST Tax Codes in Xero",items:[
{h:"Essential Tax Rates",p:"GST on Income (10%): taxable sales your business makes. GST on Expenses (10%): business expenses including GST. GST Free Income (0%): GST-free sales (basic food, exports, health). GST Free Expenses (0%): GST-free purchases (ASIC fees, some insurance). BAS Excluded (N/A): wages, super, loan repayments, ATO payments — NOT on BAS at all. Input Taxed (N/A): financial supplies (bank interest, residential rent).",au:"BAS Excluded is the most commonly misused code. Use it for: payroll, PAYG instalments, ATO payments, loan principal repayments. Using 'GST Free' instead of 'BAS Excluded' will distort your BAS."},
{h:"Common GST Coding Mistakes",p:"Bank fees → should be Input Taxed (not GST on Expenses). Wages → should be BAS Excluded (not GST Free Expenses). Superannuation → should be BAS Excluded (not GST on Expenses). Basic groceries → should be GST Free Expenses (not GST on Expenses). Export sales → should be GST Free Income (not GST on Income). Residential rent received → should be Input Taxed (not GST on Income)."},
]},
{s:"2. GST Reporting Basis",items:[
{h:"Cash vs Accruals GST",p:"Cash basis: GST reported when cash is received/paid — suits small businesses with uneven cash flow. Accruals basis: GST reported when invoice is raised/received — required for turnover > $10m. Most small businesses under $10m can choose either. Check the client's ATO registration.",au:"If a business is on cash basis GST, Xero MUST be set to 'Cash' in Financial Settings. Running a BAS on the wrong basis is a reportable error — the ATO takes this seriously."},
]},
{s:"3. GST Audit Report",items:[
{h:"Reports → Tax → GST Audit Report — Your Most Important Pre-BAS Check",p:"Shows every transaction affecting the BAS, grouped by tax rate. Check for wrong tax codes. Look for unusually large amounts. Verify the BAS Excluded section has wages, super, and loan repayments. The GST Collected and GST Paid totals roll directly into your BAS.",prac:"In the Demo Company: Run the GST Audit Report for the last quarter. Identify at least 2 transactions that look incorrectly coded. Confirm bank fees are coded as Input Taxed and all payroll items are in BAS Excluded."},
]},
{s:"4. Partial GST Claims (Private Use)",items:[
{h:"When a Purchase Is Partly Business, Partly Private",p:"Example: Mobile phone used 60% business, 40% personal. Bill = $220 incl. GST. Line 1: $132 (60%) → GST on Expenses (claim $12 GST). Line 2: $88 (40%) → BAS Excluded (no GST claim). Apply the same logic to motor vehicles based on logbook percentage.",au:"The ATO requires a vehicle logbook (12 consecutive weeks) to substantiate business use for cars. Without it, use the ATO cents-per-kilometre method — which doesn't involve GST claims on the vehicle."},
]},
],ckpt:"Recode incorrectly coded transactions in the Demo Company. Run the GST Audit Report and explain what each section means. Create 3 transactions with partial GST claims and verify they appear correctly in the report."},

{w:11,ph:4,title:"BAS & IAS Preparation and Lodgement",goal:"Prepare, review, and lodge BAS and IAS directly from Xero to the ATO",body:[
{s:"1. Understanding BAS Labels",items:[
{h:"Accounting → Reports → Tax → Activity Statement (BAS)",p:"G1: Total sales incl. GST (all income). G2: Export sales (GST Free Income – exports). G10: Capital purchases incl. GST (fixed asset purchases). G11: Non-capital purchases (all other GST expenses). 1A: GST on sales — what you owe ATO. 1B: GST on purchases — what ATO owes you. W1: Total wages paid (gross wages from payroll). W2: PAYG withholding (tax withheld from payroll). Label 9: Net BAS payable/refundable = 1A – 1B + W2 +/- other adjustments.",au:"Label 9 is the bottom line — what you pay the ATO or receive as a refund. If 1B > 1A, you get a GST refund. This commonly happens in capital-intensive periods."},
]},
{s:"2. Pre-BAS Checklist",items:[
{h:"Always Complete These Steps Before Lodging",p:"✅ All bank accounts reconciled to statement balance. ✅ All invoices and bills for the period entered and approved. ✅ GST Audit Report reviewed — no obvious miscoding. ✅ Payroll reconciled — W1 and W2 match your payroll reports. ✅ Super payable and PAYG payable correctly on the Balance Sheet. ✅ GST Reconciliation Report (Reports → GST Reconciliation) — Difference line must be $0.",prac:"In your trial file: Run the GST Reconciliation Report. Verify the Difference line is $0. If not, identify and correct the cause before touching the BAS screen."},
]},
{s:"3. Lodging the BAS from Xero",items:[
{h:"Accounting → Activity Statements → Lodge with ATO",p:"Xero connects directly to the ATO via SBR (Standard Business Reporting). Steps: (1) Select period. (2) Review all figures. (3) Click 'Lodge with ATO'. (4) Enter your registered BAS/Tax agent credentials. (5) ATO responds with acknowledgement number. (6) Xero marks BAS as 'Lodged' and creates the journal entry to clear GST accounts.",au:"To lodge from Xero on behalf of clients you must be a registered BAS Agent or Tax Agent with the TPB. BAS due dates: Q1 = 28 Oct, Q2 = 28 Feb, Q3 = 28 Apr, Q4 = 28 Jul. Registered agents often get a 1-month extension."},
{h:"IAS — Instalment Activity Statement",p:"Monthly PAYG Withholding statement for businesses withholding > $25,000/year. Labels: W1 (total wages), W2 (PAYG withheld). Verify using Payroll → PAYG Withholding Report. Lodge monthly — due 21st of the following month.",prac:"Prepare a BAS for Q3 (Jan–Mar) in your practice file. Complete the full pre-BAS checklist. Verify G1, 1A, G11, 1B, W1, W2 all match your underlying reports. Calculate Label 9 manually and confirm it matches Xero's calculation."},
]},
],ckpt:"Complete a full BAS preparation for one quarter: reconcile accounts, review GST Audit Report, verify W1/W2 match payroll, GST Reconciliation Report shows $0 difference, and be able to explain every BAS label to a client."},

{w:12,ph:5,title:"Xero Certification & Professional Workflow",goal:"Pass Xero Advisor Certification and establish your professional workflow",body:[
{s:"1. Xero Advisor Certification — learning.central.xero.com",items:[
{h:"Free, Recognised, CPD-Earning Credential",p:"3 Levels: Level 1 Foundation (setup, navigation, bank rec, basic invoicing/bills), Level 2 Intermediate (reporting, payroll, BAS, fixed assets, multicurrency), Level 3 Advanced (Xero HQ, app ecosystem, advisory workflows). Each level: self-paced modules + online assessment. Pass mark ~80%. Valid 12 months — annual recertification required. Earns CPD/CPE points with IPA, ICB, and CPA Australia.",tip:"Schedule 2 hours per level: 30 min reading, 45 min practice, 30 min assessment, 15 min reviewing wrong answers. Aim to pass all 3 levels this week."},
]},
{s:"2. Xero HQ & The App Ecosystem",items:[
{h:"Xero HQ — Practice Management for Bookkeepers",p:"Access all client Xero files from one login. Practice Dashboard: see unreconciled items, overdue BAS, payroll tasks across all clients. Queries: send coded questions to clients about transactions directly from the file. Apply for Xero Partner account at xero.com/au/accountants-bookkeepers/partners/ (free).",au:"To access Xero HQ, apply for a free Xero Partner account. You earn points and move up partner tiers as you add more clients on Xero."},
{h:"Top Xero Apps for Australian Bookkeepers",p:"Hubdoc (receipt/bill capture — included free with Xero), Dext (receipt capture + coding for high-volume practices), Deputy (rostering + timesheets → Xero payroll, great for hospitality/retail), Stripe/Square (payment processing → auto-reconcile), Float (cash flow forecasting for advisory clients), Fathom (KPI reporting and dashboards), Practice Ignition (engagement letters + automated billing for bookkeeping practices)."},
]},
{s:"3. Your Standard Month-End Workflow",items:[
{h:"The Bookkeeper's Monthly Routine (in order)",p:"1. Collect all source documents from client. 2. Enter any bills not yet in Xero (or process via Hubdoc/Dext). 3. Reconcile all bank accounts to statement balance. 4. Review Aged Receivables — flag overdue invoices to client. 5. Review Aged Payables — confirm bills due for payment. 6. Run depreciation (if using Fixed Asset Register). 7. Post accruals or prepayment journals. 8. Run payroll — confirm STP submissions Accepted. 9. Pay super (at quarter end). 10. Run Bank Reconciliation Summary — confirm $0 difference. 11. Run P&L and Balance Sheet — review for anomalies. 12. Prepare BAS (quarter end) — run pre-BAS checklist first. 13. Set a lock date for the closed period.",tip:"Set lock dates in Settings → General Settings → Financial Settings → Lock Dates. Lock the period after BAS lodgement. To make a correction, adjust the lock date, make the change, then re-lock."},
{h:"Your Next Steps as a Professional",p:"Download your PDF certificate from your Xero Learning profile. Add your Xero digital badge to LinkedIn (Xero provides a direct share link). Apply to become a Xero Partner for Xero HQ access. Consider ICB (Institute of Certified Bookkeepers) certification for further AU recognition.",au:"To legally lodge BAS on behalf of clients you must be a registered BAS Agent with the TPB. Requirements: relevant qualifications, 1,400 hours of experience, and membership of IPA, ICB, CPA, or CA ANZ. Visit tpb.gov.au."},
]},
],ckpt:"🎉 Course Complete! You should now: pass all 3 levels of Xero Advisor Certification, confidently set up a client file from scratch, process payroll end-to-end with STP Phase 2, and prepare and lodge BAS/IAS. Next step: apply these skills on a real client file under supervision, and work toward your BAS Agent registration with the TPB."},
];

export default function App() {
  const [done, setDone] = useState([]);
  const [open, setOpen] = useState([]);
  const [phase, setPhase] = useState(0);

  const toggleOpen = w => setOpen(p => p.includes(w) ? p.filter(x=>x!==w) : [...p,w]);
  const toggleDone = w => setDone(p => p.includes(w) ? p.filter(x=>x!==w) : [...p,w]);
  const pct = Math.round(done.length/12*100);
  const filtered = phase===0 ? weeks : weeks.filter(w=>w.ph===phase);
  const phases = [{id:0,l:"All"},{id:1,l:"📘 Orientation"},{id:2,l:"📗 Core Accounting"},{id:3,l:"📙 Payroll"},{id:4,l:"📕 BAS & GST"},{id:5,l:"🏆 Certification"}];

  return (
    <div style={{fontFamily:"system-ui,sans-serif",background:"#f1f5f9",minHeight:"100vh"}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#1e40af,#0ea5e9)",color:"#fff",padding:"24px 16px 18px"}}>
        <div style={{maxWidth:800,margin:"0 auto"}}>
          <div style={{fontWeight:800,fontSize:18,marginBottom:4}}>📊 Xero Full Course – Bookkeeper/Accountant Track 🇦🇺</div>
          <div style={{fontSize:13,opacity:.85,marginBottom:12}}>12 Weeks · 60 Hours · Payroll & BAS Focused · Click any week to expand</div>
          <div style={{background:"rgba(255,255,255,.25)",borderRadius:20,height:8}}>
            <div style={{background:"#fff",borderRadius:20,height:8,width:pct+"%",transition:"width .4s"}}/>
          </div>
          <div style={{fontSize:12,marginTop:5,opacity:.9}}>{done.length} of 12 weeks completed ({pct}%)</div>
        </div>
      </div>
      {/* Phase Nav */}
      <div style={{background:"#fff",borderBottom:"1px solid #e2e8f0",padding:"0 12px",display:"flex",flexWrap:"wrap"}}>
        {phases.map(p=>(
          <button key={p.id} onClick={()=>setPhase(p.id)} style={{border:"none",background:"none",padding:"9px 10px",cursor:"pointer",fontSize:12,fontWeight:600,color:phase===p.id?"#1e40af":"#64748b",borderBottom:phase===p.id?"3px solid #0ea5e9":"3px solid transparent"}}>
            {p.l}
          </button>
        ))}
      </div>
      {/* Weeks */}
      <div style={{maxWidth:800,margin:"0 auto",padding:"16px 12px 48px"}}>
        {filtered.map(wk=>{
          const isOpen=open.includes(wk.w), isDone=done.includes(wk.w), pc=C[wk.ph];
          return (
            <div key={wk.w} style={{background:"#fff",borderRadius:10,boxShadow:"0 1px 3px rgba(0,0,0,.08)",marginBottom:12,overflow:"hidden"}}>
              <div onClick={()=>toggleOpen(wk.w)} style={{display:"flex",alignItems:"center",gap:10,padding:"13px 16px",cursor:"pointer"}}>
                <div style={{background:isDone?"#22c55e":pc.tx,color:"#fff",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12,flexShrink:0}}>
                  {isDone?"✓":"W"+wk.w}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:14,color:"#1e293b"}}>{wk.title}</div>
                  <div style={{fontSize:11,color:"#64748b",marginTop:1}}>Goal: {wk.goal}</div>
                </div>
                <span style={{background:pc.bg,color:pc.tx,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:20,marginRight:4,whiteSpace:"nowrap"}}>{wk.ph===1?"Phase 1":wk.ph===2?"Phase 2":wk.ph===3?"Phase 3":wk.ph===4?"Phase 4":"Phase 5"}</span>
                <span style={{color:"#94a3b8",fontSize:14}}>{isOpen?"▲":"▼"}</span>
              </div>
              {isOpen && (
                <div style={{padding:"0 16px 16px",borderTop:"1px solid #f1f5f9"}}>
                  {wk.body.map((sec,si)=>(
                    <div key={si}>
                      <div style={{fontWeight:700,fontSize:11,color:pc.tx,textTransform:"uppercase",letterSpacing:.8,borderBottom:`2px solid ${pc.bg}`,paddingBottom:5,margin:"16px 0 10px"}}>{sec.s}</div>
                      {sec.items.map((item,ii)=>(
                        <div key={ii} style={{background:"#f8fafc",borderLeft:"4px solid #38bdf8",borderRadius:"0 8px 8px 0",padding:"11px 13px",marginBottom:9}}>
                          <div style={{fontWeight:700,color:"#0f172a",fontSize:13,marginBottom:5}}>{item.h}</div>
                          <div style={{fontSize:12,color:"#475569",lineHeight:1.7}}>{item.p}</div>
                          {item.tip && <div style={{background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:7,padding:"8px 11px",marginTop:7}}><strong style={{color:"#1d4ed8",fontSize:11}}>💡 Xero Tip</strong><div style={{fontSize:12,color:"#1e3a5f",marginTop:3}}>{item.tip}</div></div>}
                          {item.au && <div style={{background:"#fffbeb",border:"1px solid #fcd34d",borderRadius:7,padding:"8px 11px",marginTop:7}}><strong style={{color:"#92400e",fontSize:11}}>🇦🇺 Australian Note</strong><div style={{fontSize:12,color:"#78350f",marginTop:3}}>{item.au}</div></div>}
                          {item.prac && <div style={{background:"#f0fdf4",border:"1px solid #86efac",borderRadius:7,padding:"8px 11px",marginTop:7}}><strong style={{color:"#166534",fontSize:11}}>🛠 Practice Task</strong><div style={{fontSize:12,color:"#14532d",marginTop:3}}>{item.prac}</div></div>}
                        </div>
                      ))}
                    </div>
                  ))}
                  <div style={{background:`linear-gradient(135deg,${pc.tx},#0ea5e9)`,borderRadius:9,padding:"13px 15px",marginTop:14,color:"#fff"}}>
                    <div style={{fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:.8,opacity:.85}}>✅ Week {wk.w} Checkpoint</div>
                    <div style={{fontSize:13,marginTop:5,lineHeight:1.6}}>{wk.ckpt}</div>
                  </div>
                  <button onClick={(e)=>{e.stopPropagation();toggleDone(wk.w);}} style={{marginTop:10,width:"100%",padding:"9px",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer",border:`2px solid ${isDone?"#86efac":"#e2e8f0"}`,background:isDone?"#f0fdf4":"#f8fafc",color:isDone?"#15803d":"#64748b"}}>
                    {isDone?"✅ Week Marked Complete — Click to Undo":"○ Mark Week as Complete"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}