const ImageKit = require('@imagekit/nodejs');
const multer = require("multer");


const client = new ImageKit({
  privateKey: process.env.IK_PRIVATE_KEY,
  publicKey: process.env.IK_PUBLIC_KEY,
  urlEndpoint:process.env.IK_URL_ENDPOINT
   // This is the default and can be omitted
});
const upload = multer({
    storage:multer.memoryStorage()
})


// const response = await client.files.upload({
//   file: fs.createReadStream('path/to/file'),
//   fileName: 'file-name.jpg',
// });

// console.log(response);

const uploadFile = async(file,fileName)=>{
    const result = await client.upload({
        file:file,
        fileName:fileName
    })

}



module.exports = {
    uploadFile
}