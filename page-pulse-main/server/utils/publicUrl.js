const dns = require('node:dns');
const net = require('node:net');
function publicIPv4(ip){if(net.isIP(ip)!==4)return false;const [a,b,c]=ip.split('.').map(Number);return !(a===0||a===10||a===127||a>=224||a===169&&b===254||a===172&&b>=16&&b<=31||a===192&&(b===168||b===0||b===2||b===88&&c===99)||a===100&&b>=64&&b<=127||a===198&&(b===18||b===19||b===51)||a===203&&b===0);}
function validate(raw){if(typeof raw!=='string'||raw.length>2048)throw Error('Invalid URL');const u=new URL(raw);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.port||u.hostname.includes(':')||!u.hostname.includes('.')||net.isIP(u.hostname)&&!publicIPv4(u.hostname))throw Error('Only public HTTP or HTTPS websites are supported.');return u;}
function lookup(host,opts,cb){dns.lookup(host,{family:4,all:true},(err,addresses)=>{if(err)return cb(err);if(!addresses.length||addresses.some(x=>!publicIPv4(x.address)))return cb(Error('Non-public address blocked'));return opts.all?cb(null,addresses):cb(null,addresses[0].address,4);});}
module.exports={validate,lookup,publicIPv4};
