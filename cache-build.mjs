import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const files=readdirSync('dist',{recursive:true}).filter(n=>/\.(css|js|html|webp|webm|woff2|ttf|svg)$/.test(n)&&n!=='sw.js').sort().map(n=>[n,createHash('sha256').update(readFileSync('dist/'+n)).digest('hex').slice(0,16)])
const release=Number(readFileSync('dist/playground.html','utf8').match(/release=(\d+)/)[1])
writeFileSync('dist/sw.js','const release='+release+',files='+JSON.stringify(files)+'\n'+readFileSync('cache-worker.js','utf8'))
