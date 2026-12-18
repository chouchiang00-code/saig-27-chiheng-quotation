/* 本地线性图标。所有路径均随应用分发。 */
window.chiIcon = function(name,size=18) {
  const paths = {
    shield:'<path d="M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6Z"/><path d="m8.5 12 2.4 2.4 4.8-5"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9c.1-3.4 5.5-3.4 5.5 0 0 2.3-2.9 2-2.9 4.7M12 17h.01"/>',
    undo:'<path d="M4 10h11a5 5 0 0 1 0 10h-4M9 5l-5 5 5 5"/>',
    edit:'<path d="m14.5 5.5 4 4m-15 11 4.8-.9 12-12a2.9 2.9 0 0 0-4.1-4.1l-12 12Z"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
    upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    right:'<path d="m10 6 6 6-6 6"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    plus:'<path d="M4 12h16M12 4v16"/>',
    layers:'<path d="m3 7 9-4 9 4-9 4Zm0 5 9 4 9-4M3 17l9 4 9-4"/>',
    checkfile:'<path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5m-11 6 3 3 5-6"/>',
    book:'<path d="M12 6c-3-2-6-2-10-2v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v14Z"/>',
    window:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M10 9v12"/>',
    sheet:'<path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8m-8 4h5"/>',
    calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 6h8v3H8Zm0 7h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1"/>',
    audit:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v3m0 3h.01"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    tag:'<path d="M3 3h9l9 9-9 9-9-9Z"/><circle cx="8" cy="8" r="1.3"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    circle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    warn:'<path d="M12 3 2 20h20ZM12 10v3m0 3.4h.01"/>',
    square:'<path d="M3 3h18v18H3ZM3 9h18m-11 0v12"/>',
    search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    refresh:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 0 5"/>',
    history:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 0 5m8-8v5l3 2"/>',
    fileplus:'<path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 14h8m-4-4v8"/>',
    sort:'<path d="M6 3v18m-4-4 4 4 4-4M18 21V3m-4 4 4-4 4 4"/>',
    left:'<path d="m14 6-6 6 6 6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>'
  };
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'')+'</svg>';
};
