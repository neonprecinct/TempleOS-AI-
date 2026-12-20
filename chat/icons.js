const data={
 panel:'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M9 3v18',
 plus:'M5 12h14M12 5v14',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',arrow:'M12 20V4m-7 7 7-7 7 7',
 stop:'M6 6h12v12H6z',x:'M6 6l12 12M6 18 18 6',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M2 9h3m-3 6h3M9 19v3m6-3v3m4-13h3m-3 6h3',
 dots:'M5 12h.1M12 12h.1M19 12h.1',chat:'M4 4h16q1 0 1 1v12q0 1-1 1H9l-6 3V5q0-1 1-1Z',
 settings:'M10 2h4l.7 2.5 2.2 1.3 2.4-.7 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.4-.7-2.2 1.3L14 22h-4l-.7-2.5-2.2-1.3-2.4.7-2-3.5 1.8-1.9v-3L2.7 8.6l2-3.5 2.4.7 2.2-1.3ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
 theme:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 tune:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 bulb:'M9 17h6c0-3 4-4 4-8A7 7 0 0 0 5 9c0 4 4 5 4 8Zm1 4h4',
 pen:'m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 book:'M12 6c-3-2-6-2-10-1v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14',
 copy:'M9 9h12v12H9zM15 5V3H3v12h2',
 retry:'M21 10a9 9 0 0 0-16-4L3 9m0-6v6h6m-6 5a9 9 0 0 0 16 4l2-3m0 6v-6h-6',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 trash:'M3 6h18M10 3h4M5 6l1 15h12l1-15M10 10v7m4-7v7',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2m1 0V7a5 5 0 1 1 10 0v3m-5 4v3',
 clip:'m9 14 7-7a2 2 0 0 1 3 3L9 20a4 4 0 0 1-6-6L14 3a5 5 0 0 1 7 7L10 21',
 box:'m12 2 10 5v10l-10 5-10-5V7zM2 7l10 5 10-5m-10 5v10'
};
export function icon(key){
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
 el.setAttribute('viewBox','0 0 24 24');el.setAttribute('aria-hidden','true');
 const path=document.createElementNS(el.namespaceURI,'path');
 path.setAttribute('d',data[key]);el.append(path);el.classList.add(key);return el;
}
for(const el of document.querySelectorAll('[data-i]'))el.replaceWith(icon(el.dataset.i));
