# Data Validator for OSaaS

A **TypeScript + Node.js** console utility that validates data files (Excel `.xlsx`) to ensure records are sorted correctly by their **Created Date** from **most recent to oldest**. This program was built for OSaaS assesment and is designed for simplicity, readability, and reliability; hence the use of the console rather than a Graphical User Interface of sorts.


---

## How to Run

### 1. Install Dependencies

Make sure you have **Node.js (v18 or newer)** installed.

Then install project dependencies:

```bash
npm install

```

### 2. Project Scripts

#### Build Project

```bash
npm run build

```

#### Run Project

```bash
npm run start

```

#### Build and Run

```bash
npm run run

```

---

## Expected Output

When the program runs, it will prompt you for a folder path containing your Excel files, then process and validate each one.

```bash
DATA VALIDATOR: Checks if Record Created Date is sorted from Most Recent to Oldest
Please enter the full path to the folder you want to process (e.g., C:\Users\User\Desktop\ProjectFolder or /home/user/data): ./data-records

Reading ./data-records

Validating Data: mock_records_A.xlsx

Failed, Here are the Records Unordered:
  1. 
    Id: 4
    Created At: Mon Nov 03 2025 09:40:00 GMT-0800 (Pacific Standard Time)
  2. 
    Id: 5
    Created At: Mon Nov 03 2025 09:35:00 GMT-0800 (Pacific Standard Time)
  3. 
    Id: 6
    Created At: Mon Nov 03 2025 09:30:00 GMT-0800 (Pacific Standard Time)
  4. 
    Id: 7
    Created At: Mon Nov 03 2025 09:25:00 GMT-0800 (Pacific Standard Time)
  5. 
    Id: 10
    Created At: Mon Nov 03 2025 10:10:00 GMT-0800 (Pacific Standard Time)

Validating Data: mock_records_B.xlsx

Failed, Here are the Records Unordered:
  1. 
    Id: 23
    Created At: Mon Nov 03 2025 08:05:00 GMT-0800 (Pacific Standard Time)
  2. 
    Id: 22
    Created At: Mon Nov 03 2025 08:10:00 GMT-0800 (Pacific Standard Time)
  3. 
    Id: 21
    Created At: Mon Nov 03 2025 08:15:00 GMT-0800 (Pacific Standard Time)
  4. 
    Id: 20
    Created At: Mon Nov 03 2025 08:20:00 GMT-0800 (Pacific Standard Time)
  5. 
    Id: 19
    Created At: Mon Nov 03 2025 08:25:00 GMT-0800 (Pacific Standard Time)
  6. 
    Id: 18
    Created At: Mon Nov 03 2025 08:30:00 GMT-0800 (Pacific Standard Time)
  7. 
    Id: 17
    Created At: Mon Nov 03 2025 08:35:00 GMT-0800 (Pacific Standard Time)
  8. 
    Id: 16
    Created At: Mon Nov 03 2025 08:40:00 GMT-0800 (Pacific Standard Time)
  9. 
    Id: 15
    Created At: Mon Nov 03 2025 08:45:00 GMT-0800 (Pacific Standard Time)

Validating Data: mock_records_C.xlsx

Failed, Here are the Records Unordered:
  1. 
    Id: 15
    Created At: Mon Nov 03 2025 08:45:00 GMT-0800 (Pacific Standard Time)

 All files in ./data-records read. Final Reports:
    1. mock_records_A.xlsx = FAIL
    2. mock_records_B.xlsx = FAIL
    3. mock_records_C.xlsx = FAIL

```

---

## Dependencies

This project uses the following dependencies:

| Package | Version | Description |
|----------|----------|-------------|
| [typescript](https://www.npmjs.com/package/typescript) | ^5.9.3 | TypeScript compiler |
| [@types/node](https://www.npmjs.com/package/@types/node) | ^24.10.0 | Node.js type definitions |
| [xlsx](https://www.npmjs.com/package/xlsx) | ^0.18.5 | Reads and writes Excel (`.xlsx`) files |

## Author

Zachary Juls Radaza