const test=require('node:test');const assert=require('node:assert/strict');const {validate,publicIPv4}=require('../utils/publicUrl');
test('rejects unsafe targets',()=>{for(const u of ['http://localhost','http://127.0.0.1','http://169.254.169.254','file:///etc/passwd','http://[::1]','https://user:pass@example.com','http://example.com:8080'])assert.throws(()=>validate(u));});
test('allows public websites',()=>{assert.equal(validate('https://example.com').hostname,'example.com');assert.equal(publicIPv4('8.8.8.8'),true);assert.equal(publicIPv4('192.168.1.1'),false);});
