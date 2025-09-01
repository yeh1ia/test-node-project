const os = require('os')

const user = os.uptime()


const CurrentOs = {
  name: os.type(),
  release: os.release(),
  totalmem: os.totalmem(),
  freemem: os.freemem(),
  host: os.hostname(),
  platform: os.platform(),
  cpu: os.cpus(),
  Network: os.networkInterfaces(),
  version: os.version()
}
console.log(CurrentOs)