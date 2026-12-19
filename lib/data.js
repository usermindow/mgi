import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
export const courses=[...fs.readFileSync('admission.html','utf8').matchAll(/<option value="[^"]+" data-description="[^"]*">([^<]+)/g)].map(m=>m[1].replaceAll('&amp;','&'))
export function db(){
 const path=process.env.MGI_DATA||'private'
 fs.mkdirSync(path,{recursive:true,mode:0o700})
 const connection=new DatabaseSync(path+'/records.sqlite')
 connection.exec("CREATE TABLE IF NOT EXISTS entries (id TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP, kind TEXT, details TEXT, status TEXT DEFAULT 'New', photo BLOB, mime TEXT)")
 return connection
}
