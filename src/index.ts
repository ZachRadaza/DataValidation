// Name: Zachary Juls Radaza

import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
import * as readline from 'readline';

interface Data{
    id: number;
    createdAt: Date;
}

interface RawData{
    id: number;
    payload: string;
}

interface FileGrade{
    fileName: string;
    passed: boolean;
}

main();

async function main(){
    //folder containing xlsv files, can be in project folder on any directory in computer
    //change to any desired directory with records
    let directory = "./data-records/";

    //SCRIPT

    console.log("DATA VALIDATOR: Checks if Record Created Date is sorted from Most Recent to Oldest");
    let files;

    do{
        //comment out if a quick test is wanted
        directory = await inputDirectory();

        //reads directory given
        try{
            files = fs.readdirSync(directory, { withFileTypes: true });
        } catch(err: any){
            files = null;
        }
    } while(!files);

    console.log(`\nReading ${directory}`);

    const filesGrades: FileGrade[] = [];
    for(let file of files){
        const passedIt = processData(file, directory);
        filesGrades.push({ fileName: file.name, passed: passedIt });
    }

    console.log(`\n All files in ${directory} read. Final Reports:`);
    for(let i = 0; i < filesGrades.length; i++){
        const grade = filesGrades[i];
        const status = grade?.passed ? "PASS" : "FAIL";
        console.log(`    ${i + 1}. ${grade!.fileName} = ${status}`);
    }
}
//helper functions
function readXLSX(filePath: string): any[]{
    try{
        //read file
        const workbook = XLSX.readFile(filePath);

        //make sure sheets exists
        if (workbook.SheetNames.length <= 0)
            throw new Error("No sheets found in the xslx file.");

        //take first sheet
        const sheetName = workbook.SheetNames[0]!;
        const sheet = workbook.Sheets[sheetName];

        if(!sheet) 
            throw new Error(`Sheet ${sheetName} does not exist`);

        //return json of sheet
        return XLSX.utils.sheet_to_json(sheet);

    } catch(err: any){
        console.error(`Error in reading XLSX file ${filePath} \n${err}`);
        return [];
    }
}

function convertToRecord(dataRaw: any): Data[]{
    const convertedList = dataRaw.map((item: RawData) => { 
        const { record } = JSON.parse(item.payload); 

        //makes into Data interface
        const recordConverted: Data = { 
            id: item.id, 
            createdAt: new Date(record.meta.createdAt)
        } 

        return recordConverted; 
    }); 

    //return ful converted list with Data
    return convertedList;
}

function validateData(data: Data[], readNum: number = 10): boolean{
    if(!data){
        console.log("No valid records passed");
        return false;
    }

    const failedData = new Set<Data>(); //set of data not in order
    let lastSuccessIndex = 0;
    let success: boolean = false;

    for(let i = 1; i < readNum; i++){
        const currentDate = data[i]?.createdAt.getTime();
        const lastDate = data[lastSuccessIndex]?.createdAt.getTime();

        //validate that current date is smaller than the last valid date
        if(currentDate! >= lastDate!){
            failedData.add(data[i]!);
        } else {
            lastSuccessIndex++;
        }
    }

    if(failedData.size !== 0){
        //print failed records
        console.log("Failed, Here are the Records that are Unordered:");

        let i = 0;
        for(let fdata of failedData){
            console.log(`  ${i + 1}. \n    Id: ${fdata.id}\n    Created At: ${fdata.createdAt}`);
            i++;
        }
    } else {
        console.log("Passed");
        success = true;
    }

    return success;
}

async function inputDirectory():Promise<string> {
    const read = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const directory = await new Promise<string>((resolve) => {
        read.question(
            "Please enter the full path to the folder you want to process (e.g., C:\\Users\\User\\Desktop\\ProjectFolder or /home/user/data): ",
            (dir) => {
                read.close();
                resolve(dir.trim());
            }
        );
    });

    return directory;
}

function processData(file: any, directory: string): boolean{
    const fullDir = path.join(directory, file.name);
    const fileType = path.extname(file.name);
    let pass: boolean = false;

    //validate file
    if(file.isFile() && fileType === ".xlsx"){
        console.log(`\nValidating Data: ${file.name}\n`)
        const data = convertToRecord(readXLSX(fullDir));
        if(data)
            pass = validateData(data);
    } else {
        console.log(`${file.name} is not a valid file, skipped`)
    }

    return pass;
}