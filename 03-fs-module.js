// const { log } = require('console')
// const { readFileSync,writeFileSync } = require('fs')


// Method #1 
// const FirstFile = readFileSync('./content/subfolder/first.txt' , 'utf8')
// const SecondFile = readFileSync('./content/subfolder/second.txt' , 'utf8')
// writeFileSync('./content/subfolder/result.txt' , `Here is result ${FirstFile} ${SecondFile}` , {flag: 'a'})


// Method #2
const Fs = require('fs')
const FirstFile = Fs.readFileSync('./content/subfolder/first.txt' , 'utf8')
const SecondFile = Fs.readFileSync('./content/subfolder/second.txt' , 'utf8')
Fs.writeFileSync('./content/subfolder/result.txt' , `Here is result ${FirstFile} ${SecondFile}` , {flag: 'a'})





// Show Handling For Error
// readFile('./content/subfolder/test.txt' , (error , content) => {
//   if (error) {
//     console.log(error)
//     return
//   }
//   console.log(content)
// })