console.log("This is a sample Node.js application.");

console.log(process.platform);
console.log(process.version);
console.log(process.arch);

// console.log("Current working directory:", process.cwd());
// console.log("Process ID:", process.pid);
// console.log("Node.js executable path:", process.execPath);

console.log("Environment Variables:", process.env);

process.on('exit', (code) => {
    console.log(`About to exit with code: ${code}`);
});

//console.log(process.env.USER)
