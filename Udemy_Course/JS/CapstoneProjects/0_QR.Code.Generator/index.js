// ======================================================
// PROJECT SETUP
// ======================================================
// Create a new Node project.
//
// npm init
//
// During setup choose:
//
// type: module
//
// This enables ES Modules so we can
// use the modern import syntax.
//
// If forgotten, update package.json:
//
// {
//     "type": "module"
// }
//
// Install project dependencies.
//
// npm i inquirer qr-image

// ======================================================
// PROGRAM FLOW
// ======================================================

/*

User

    │

    ▼

Types URL

    │

    ▼

Inquirer

    │

    ▼

Returns Promise

    │

    ▼

.then()

    │

    ├──────────────┐
    ▼              ▼

Generate QR     Save URL

    │              │

    ▼              ▼

 qr.png        URL.txt
*/

// ======================================================
// QR CODE GENERATOR
// ======================================================

import fs from 'fs';
import inquirer from 'inquirer';
import qr from 'qr-image';
// 1. Use the inquirer npm package to get user input.
// Alt for #1:
// const answers = await inquirer.prompt([
//   {
//     type: 'input',
//     name: 'user_url',
//     message: "URL for QR Code: ",
//   }]);

inquirer
    .prompt([{
        message: "URL for QR Code: ",
        name: "user_url"
    }])
    .then((answers)=>{
        const inputUser = answers.user_url;

        // 2. Use the qr-image npm package to turn the user entered URL into a QR code image.
        var qrCode = qr.image(inputUser, {type: 'png'});
        qrCode.pipe(fs.createWriteStream('qr.png'));

        // 3. Create a txt file to save the user input using the native fs node module.
        fs.writeFile(
            "URL.txt",
            inputUser,
            (err) => {

                if (err) throw err;

                console.log("File has been saved!");

            }
        );
    })
    .catch((error)=>{
        if(error.isTtyError){
            console.log(error.message);
        }else{
            console.log(error.message);
        }
    });

