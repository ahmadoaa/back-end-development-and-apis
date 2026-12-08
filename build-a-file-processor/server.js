// Starter file — add your code here
const fs = require("fs");
const fsPromises = require("fs/promises");
const crypto = require("crypto");
const os = require("os");
const path = require("path");

console.log(fs);

const data = fs.readFileSync("assets/poem.txt", {encoding: "utf8"});
console.log(data);

fs.readFile('assets/poem.txt', (data)=>{
    //console.log(data);
});

async function main(){
    const data = await fsPromises.readFile('assets/poem.txt', {
        encoding: 'utf8',
    });
    console.log(data);    
}

//main();

fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");

fs.appendFileSync("assets/output.txt", "\nSecond line");

const exists = fs.existsSync("assets/output.txt");
console.log(exists);

const entries = fs.readdirSync("assets");
console.log(entries);

const buf1 = Buffer.from("Hello, Node!");
console.log(buf1);
console.log(buf1.toString("hex"));
console.log(buf1.toString("base64"));

const buf = Buffer.alloc(8, 0xff);
console.log(buf);

const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");
console.log(decoded);

const hash = crypto.createHash("sha256").update("freeCodeCamp!").digest("hex");
console.log(hash);

const random = crypto.randomBytes(16).toString("hex");
console.log(random);

const id = crypto.randomUUID();
console.log(id);


console.log(os.platform());
console.log(os.arch());
console.log(os.hostname());

console.log(os.totalmem());
console.log(os.freemem());
console.log(os.uptime());

console.log(os.cpus().length);


const filePath = path.join(__dirname, "assets", "poem.txt");
console.log(filePath);

console.log(path.basename(filePath));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));


console.log(path.join("assets", '..','server.js'));
console.log(path.resolve('assets', '..', 'server.js'));

console.log(path.parse(filePath));

console.log(process.version);
console.log(process.platform);
console.log(process.env.NODE_ENV);

console.log(process.argv);
console.log(process.argv[2]);

process.stdout.write('Hello from stdout\n');
process.stderr.write('Hello from stderr\n');

const readable = fs.createReadStream('assets/poem.txt', { encoding: "utf8" });
const writable = fs.createWriteStream("assets/stream-output.txt");
readable.pipe(writable);