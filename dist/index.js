"use strict";
// Name: Zachary Juls Radaza
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const XLSX = __importStar(require("xlsx"));
const readline = __importStar(require("readline"));
main();
async function main() {
    //folder containing xlsv files, can be in project folder on any directory in computer
    //change to any desired directory with records
    let directory = "./data-records/";
    //SCRIPT
    console.log("DATA VALIDATOR: Checks if Record Created Date is sorted from Most Recent to Oldest");
    let files;
    do {
        //comment out if a quick test is wanted
        directory = await inputDirectory();
        //reads directory given
        try {
            files = fs_1.default.readdirSync(directory, { withFileTypes: true });
        }
        catch (err) {
            files = null;
        }
    } while (!files);
    console.log(`\nReading ${directory}`);
    const filesGrades = [];
    for (let file of files) {
        const passedIt = processData(file, directory);
        filesGrades.push({ fileName: file.name, passed: passedIt });
    }
    console.log(`\n All files in ${directory} read. Final Reports:`);
    for (let i = 0; i < filesGrades.length; i++) {
        const grade = filesGrades[i];
        const status = grade?.passed ? "PASS" : "FAIL";
        console.log(`    ${i + 1}. ${grade.fileName} = ${status}`);
    }
}
//helper functions
function readXLSX(filePath) {
    try {
        //read file
        const workbook = XLSX.readFile(filePath);
        //make sure sheets exists
        if (workbook.SheetNames.length <= 0)
            throw new Error("No sheets found in the xslx file.");
        //take first sheet
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        if (!sheet)
            throw new Error(`Sheet ${sheetName} does not exist`);
        //return json of sheet
        return XLSX.utils.sheet_to_json(sheet);
    }
    catch (err) {
        console.error(`Error in reading XLSX file ${filePath} \n${err}`);
        return [];
    }
}
function convertToRecord(dataRaw) {
    const convertedList = dataRaw.map((item) => {
        const { record } = JSON.parse(item.payload);
        //makes into Data interface
        const recordConverted = {
            id: item.id,
            createdAt: new Date(record.meta.createdAt)
        };
        return recordConverted;
    });
    //return ful converted list with Data
    return convertedList;
}
function validateData(data, readNum = 10) {
    if (!data) {
        console.log("No valid records passed");
        return false;
    }
    const failedData = new Set(); //set of data not in order
    let lastSuccessIndex = 0;
    let success = false;
    for (let i = 1; i < readNum; i++) {
        const currentDate = data[i]?.createdAt.getTime();
        const lastDate = data[lastSuccessIndex]?.createdAt.getTime();
        //validate that current date is smaller than the last valid date
        if (currentDate >= lastDate) {
            failedData.add(data[i]);
        }
        else {
            lastSuccessIndex++;
        }
    }
    if (failedData.size !== 0) {
        //print failed records
        console.log("Failed, Here are the Records that are Unordered:");
        let i = 0;
        for (let fdata of failedData) {
            console.log(`  ${i + 1}. \n    Id: ${fdata.id}\n    Created At: ${fdata.createdAt}`);
            i++;
        }
    }
    else {
        console.log("Passed");
        success = true;
    }
    return success;
}
async function inputDirectory() {
    const read = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    const directory = await new Promise((resolve) => {
        read.question("Please enter the full path to the folder you want to process (e.g., C:\\Users\\User\\Desktop\\ProjectFolder or /home/user/data): ", (dir) => {
            read.close();
            resolve(dir.trim());
        });
    });
    return directory;
}
function processData(file, directory) {
    const fullDir = path_1.default.join(directory, file.name);
    const fileType = path_1.default.extname(file.name);
    let pass = false;
    //validate file
    if (file.isFile() && fileType === ".xlsx") {
        console.log(`\nValidating Data: ${file.name}\n`);
        const data = convertToRecord(readXLSX(fullDir));
        if (data)
            pass = validateData(data);
    }
    else {
        console.log(`${file.name} is not a valid file, skipped`);
    }
    return pass;
}
//# sourceMappingURL=index.js.map