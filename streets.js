'use strict';
(() => {
  // ZIP32, uncompressed PNG files. Only internal XYZ keys enter the directory.
  const encoder = new TextEncoder();
  const crcTable = Uint32Array.from({length:256}, (_, n) => {
    for(let i=0;i<8;i++) n = (n>>>1) ^ ((n&1) ? 0xedb88320 : 0);
    return n;
  });
  function checksum(bytes) {
    let v = -1;
    for(const b of bytes) v = (v>>>8) ^ crcTable[(v^b)&255];
    return (v^-1)>>>0;
  }
  function zip(files) {
    const body=[], catalog=[];
    let offset=0, size=0;
    for(const [key,data] of files) {
      const name=encoder.encode(key);
      const local=new DataView(new ArrayBuffer(30)), central=new DataView(new ArrayBuffer(46));
      local.setUint32(0,0x04034b50,true);
      local.setUint16(4,20,true);
      local.setUint16(12,33,true);
      local.setUint32(14,checksum(data),true);
      local.setUint32(18,data.length,true);
      local.setUint32(22,data.length,true);
      local.setUint16(26,name.length,true);
      central.setUint32(0,0x02014b50,true);
      central.setUint16(4,20,true);
      new Uint8Array(central.buffer).set(new Uint8Array(local.buffer,4,26),6);
      central.setUint32(42,offset,true);
      body.push(local,name,data);
      catalog.push(central,name);
      size+=46+name.length;
      offset+=30+name.length+data.length;
    }
    const end=new DataView(new ArrayBuffer(22));
    end.setUint32(0,0x06054b50,true);
    end.setUint16(8,files.length,true);
    end.setUint16(10,files.length,true);
    end.setUint32(12,size,true);
    end.setUint32(16,offset,true);
    return new Blob([...body,...catalog,end],{type:'application/zip'});
  }

  // Match the T-Deck's RGB565 output and fast indexed PNG reader.
  function chunk(name,data) {
    const bytes=new Uint8Array(12+data.length);
    const view=new DataView(bytes.buffer);
    view.setUint32(0,data.length);
    bytes.set(encoder.encode(name),4);
    bytes.set(data,8);
    view.setUint32(8+data.length,checksum(bytes.subarray(4,8+data.length)));
    return bytes;
  }
  function box(colors) {
    let count=0;
    const min=[255,255,255],max=[0,0,0];
    for(const c of colors) {
      count+=c.n;
      for(let k=0;k<3;k++){
        min[k]=Math.min(min[k],c.rgb[k]);
        max[k]=Math.max(max[k],c.rgb[k]);
      }
    }
    const ranges=max.map((v,k)=>v-min[k]);
    const span=Math.max(...ranges);
    return {colors,count,axis:ranges.indexOf(span),score:span*Math.sqrt(count)};
  }
  async function indexed(image) {
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d',{alpha:false});
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,256,256);
    ctx.drawImage(image,0,0);
    const rgba=ctx.getImageData(0,0,256,256).data;
    const histogram=new Map(), codes=new Uint16Array(65536);
    for(let i=0;i<codes.length;i++) {
      const r=rgba[i*4]&248, g=rgba[i*4+1]&252, b=rgba[i*4+2]&248;
      const code=codes[i]=(r<<8)|(g<<3)|(b>>3);
      if(!histogram.has(code)) histogram.set(code,{rgb:[r+4,g+2,b+4],n:0,code});
      histogram.get(code).n++;
    }
    const boxes=[box([...histogram.values()])];
    while(boxes.length<256) {
      let best=0;
      for(let i=1;i<boxes.length;i++) if(boxes[i].score>boxes[best].score) best=i;
      const {colors,count,axis,score}=boxes[best];
      if(!score) break;
      colors.sort((a,b)=>a.rgb[axis]-b.rgb[axis]);
      let split=0,n=0;
      while(split<colors.length-1 && n<count/2) n+=colors[split++].n;
      boxes[best]=box(colors.slice(0,split));
      boxes.push(box(colors.slice(split)));
    }
    const table=new Uint8Array(65536), palette=new Uint8Array(3*boxes.length);
    boxes.forEach(({colors,count},i)=>{
      const sums=[0,0,0];
      for(const c of colors) {
        table[c.code]=i;
        for(let k=0;k<3;k++) sums[k]+=c.rgb[k]*c.n;
      }
      palette.set(sums.map(x=>Math.round(x/count)),3*i);
    });
    const pixels=new Uint8Array(257*256);
    for(let i=0;i<codes.length;i++) pixels[i+1+(i>>8)]=table[codes[i]];
    const stream=new Blob([pixels]).stream().pipeThrough(new CompressionStream('deflate'));
    const compressed=new Uint8Array(await new Response(stream).arrayBuffer());
    const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),
      chunk('IHDR',new Uint8Array([0,0,1,0,0,0,1,0,8,3,0,0,0])),
      chunk('PLTE',palette),chunk('IDAT',compressed),chunk('IEND',new Uint8Array())];
    return new Uint8Array(await new Blob(parts).arrayBuffer());
  }

  // Bounds in Web Mercator. Repeat around the date line, never across a pole.
  function plan(lat,lon,km) {
    const v=lat*Math.PI/180;
    const half=km/(2*40075.0167*Math.cos(v));
    const a=lon/360+.5, b=.5-Math.asinh(Math.tan(v))/(2*Math.PI);
    const keys=[];
    if(b-half<0 || b+half>1) throw Error();
    for(let z=11;z<=15;z++) {
      const n=2**z;
      // Keep at least one full viewport around the centre at each zoom.
      const margin=Math.max(half,0.65/n);
      for(let x=Math.floor((a-margin)*n);x<=Math.floor((a+margin)*n);x++)
        for(let y=Math.max(0,Math.floor((b-margin)*n));y<=Math.min(n-1,Math.floor((b+margin)*n));y++) {
          if(keys.length>=180) throw Error();
          keys.push([z,(x+n)%n,y].join('/')+'.png');
        }
    }
    return keys;
  }
  const form=document.querySelector('#local-atlas');
  if(!form) return;
  const {city,lat,lon,width}=form.elements;
  const status=form.querySelector('output'), save=form.querySelector('a');
  const stop=form.querySelector('[type=button]'), fields=form.querySelector('fieldset');
  let active, href;
  const number=input=>Number(input.value.trim().replace(',','.'));
  function update() {
    if(href) URL.revokeObjectURL(href);
    href=null;
    save.hidden=true;
    save.removeAttribute('href');
    try {
      const x=number(lat), y=number(lon);
      if(![lat,lon].every(e=>/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(e.value.trim())) ||
         Math.abs(x)>85 || Math.abs(y)>180) throw Error();
      const keys=plan(x,y,Number(width.value));
      status.value=keys.length+' PNG · Z11–15';
      return keys;
    } catch { status.value=form.dataset.invalid; }
  }
  city.onchange=()=>{
    if(city.value) [lat.value,lon.value]=city.value.split(' ');
    update();
  };
  lat.oninput=lon.oninput=()=>{city.value='';update();};
  width.onchange=update;
  stop.onclick=()=>active?.abort();
  form.onsubmit=async e=>{
    e.preventDefault();
    if(active) return;
    const keys=update();
    if(!keys) return;
    const ctrl=active=new AbortController();
    fields.disabled=true;
    stop.hidden=false;
    const files=[];
    try {
      for(const key of keys) {
        ctrl.signal.throwIfAborted();
        status.value=files.length+' / '+keys.length+' PNG';
        const response=await fetch('https://tiles.coalition.space/raster/styles/osm-bright/'+key,
          {credentials:'omit',signal:AbortSignal.any([ctrl.signal,AbortSignal.timeout(20000)])});
        if(!response.ok || !response.headers.get('content-type')?.startsWith('image/png')) throw Error();
        const raw=new Uint8Array(await response.arrayBuffer());
        if(raw.length<45 || raw.length>400000 || new DataView(raw.buffer).getUint32(0)!==0x89504e47) throw Error();
        const bitmap=await createImageBitmap(new Blob([raw],{type:'image/png'}));
        const ok=bitmap.width===256 && bitmap.height===256;
        try {
          if(!ok) throw Error();
          const png=raw[24]===8 && raw[25]===3 ? raw : await indexed(bitmap);
          files.push(['tiles/'+key,png]);
        } finally { bitmap.close(); }
      }
      ctrl.signal.throwIfAborted();
      files.push(['CREDITS.txt',encoder.encode('OSM Bright · Oxed https://download.tiles.coalition.space/\n© OpenStreetMap contributors · https://www.openstreetmap.org/copyright\nODbL 1.0 · https://opendatacommons.org/licenses/odbl/1-0/\nXYZ PNG · /tiles/{z}/{x}/{y}.png\n')]);
      const blob=zip(files);
      href=URL.createObjectURL(blob);
      save.href=href;
      save.download='PIM-Z11-15-'+keys.at(-1).replaceAll('/','-').replace('.png','.zip');
      save.hidden=false;
      status.value=keys.length+' PNG · '+(blob.size/1048576).toFixed(2)+' MiB';
    } catch {status.value=ctrl.signal.aborted?form.dataset.cancel:form.dataset.error;}
    finally {fields.disabled=false;stop.hidden=true;active=null;}
  };
  form.hidden=false;
  update();
})();
