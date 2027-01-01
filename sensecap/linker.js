// SPDX-License-Identifier: MIT
// PIM Mesh RC6. Fixed-layout static linker for ARM Thumb-2, followed by UF2 packaging.
// No port access or upload. Each group consists of unrelocated input sections.
'use strict';
const RC6Link = (() => {
  const layoutHash = 'b14e838db2ad8fa9c43f87f8625a6d4b688f6a2447b06bd40a4ee8bc6fd48acb';
  const expected = 'e4b6967872a5104ac52734d57c094b1885a617c2bebafef97275c3293aba51cc';
  const filename = 'PIM-Mesh-SenseCAP-P1-Pro-v1.19.0-pim1rc6.uf2';
  const check = (v) => { if (!v) throw Error('Contrôle d’intégrité refusé.'); };

  async function digest(bytes) {
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    return Array.from(hash, b => b.toString(16).padStart(2, '0')).join('');
  }

  function link(plan, inputs) {
    const {size,base,exidx,start,sections,relocations} = plan;
    check(base === 0x27000 && size > 0 && size <= 0xed000 - base);
    const image = new Uint8Array(size);
    const memory = new DataView(image.buffer);
    for (const [group,offset,length,location] of sections) {
      const file = inputs[group];
      check(offset >= 0 && length > 0 && offset + length <= file.length);
      image.set(file.subarray(offset, offset+length), location);
    }
    // The sole ARM unwind entry marks the CRT startup region as CANTUNWIND.
    memory.setUint32(exidx, (start - base - exidx) & 0x7fffffff, true);
    memory.setUint32(exidx+4, 1, true);
    for (const [offset,type,address] of relocations) {
      const raw = memory.getUint32(offset, true);
      if (type === 2 || type === 38) { // R_ARM_ABS32 and R_ARM_TARGET1
        memory.setUint32(offset, address + raw, true);
        continue;
      }
      check((type === 10 && raw === 0xfffef7ff) || (type === 30 && raw === 0xbffef7ff));
      if (!address) { // undefined weak call
        memory.setUint32(offset, 0x8000f3af, true);
        continue;
      }
      // R_ARM_THM_CALL and R_ARM_THM_JUMP24. PC = instruction address + 4.
      const delta = (address & ~1) - (base + offset + 4);
      check((address & 1) && !(delta & 1) && delta >= -16777216 && delta < 16777216);
      const sign = (delta >>> 24) & 1;
      const j1 = 1 ^ sign ^ ((delta >>> 23) & 1);
      const j2 = 1 ^ sign ^ ((delta >>> 22) & 1);
      memory.setUint16(offset, 0xf000 | sign << 10 | ((delta >>> 12) & 1023), true);
      memory.setUint16(offset+2, (type === 10 ? 0xd000 : 0x9000) | j1 << 13 | j2 << 11 | ((delta >>> 1) & 2047), true);
    }
    check(memory.getUint32(0,true) === 0x20040000);
    return image;
  }

  function pack(image) {
    const blocks = Math.ceil(image.length / 256);
    const bytes = new Uint8Array(blocks * 512);
    const view = new DataView(bytes.buffer);
    for (let i=0; i<blocks; ++i) {
      const start = i*512;
      const fields = [0x0a324655,0x9e5d5157,0x2000,0x27000+i*256,256,i,blocks,0xada52840];
      fields.forEach((v,j) => view.setUint32(start+j*4,v,true));
      bytes.fill(255,start+32,start+288);
      bytes.set(image.subarray(i*256,i*256+256),start+32);
      view.setUint32(start+508,0x0ab16f30,true);
    }
    return bytes;
  }

  async function create(read, update = () => {}) {
    async function checked(path,sha) {
      const bytes = await read(path);
      check(await digest(bytes) === sha);
      return bytes;
    }
    const plan = JSON.parse(new TextDecoder().decode(await checked('layout.json', layoutHash)));
    check(plan.sha === expected);
    const inputs = await Promise.all(plan.files.map(([name,sha]) => checked(name,sha)));
    update('Création et vérification de votre UF2…');
    const uf2 = pack(link(plan,inputs));
    check(await digest(uf2) === expected);
    return uf2;
  }
  return {create,link,pack,digest,filename,expected};
})();
if (typeof module !== 'undefined') module.exports = RC6Link;
