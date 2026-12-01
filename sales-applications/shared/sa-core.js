/* Sales Applications directions: shared core.
   Data, rules and overlays follow the FIN-26379 stories (and the pricing logic of Aya's prototype),
   so A, B and C only differ in page structure and in how services are added. */
(function () {
  'use strict';

  /* ---------- Icons: verbatim Heroicons v2 outline paths ---------- */
  const P = d => `<path stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
  const ICONS = {
    home: P('m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'),
    users: P('M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z'),
    card: P('M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z'),
    banknotes: P('M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z'),
    store: P('M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z'),
    tag: P('M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z'),
    key: P('M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z'),
    device: P('M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3'),
    arrows: P('M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5M21 16.5 16.5 21m0 0L12 16.5m4.5 4.5V7.5'),
    send: P('M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5'),
    book: P('M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25'),
    wallet: P('M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3'),
    user: P('M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z'),
    upload: P('M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5'),
    link: P('M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244'),
    shield: P('M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z'),
    flag: P('M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5'),
    chevron: P('m19.5 8.25-7.5 7.5-7.5-7.5'),
    right: P('m8.25 4.5 7.5 7.5-7.5 7.5'),
    left: P('M15.75 19.5 8.25 12l7.5-7.5'),
    arrowR: P('M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3'),
    x: P('M6 18 18 6M6 6l12 12'),
    search: P('m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'),
    plus: P('M12 4.5v15m7.5-7.5h-15'),
    menu: P('M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'),
    tick: P('m4.5 12.75 6 6 9-13.5'),
    xcircle: P('m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'),
    check: P('M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'),
    warn: P('M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z'),
    info: P('m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z'),
    clock: P('M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'),
    dots: P('M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z'),
    pencil: P('m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10'),
    trash: P('m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'),
    retry: P('M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99'),
    ext: P('M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25'),
    download: P('M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3'),
    doc: P('M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z'),
    eye: P('M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z') + P('M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'),
    globe: P('M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418'),
    tablet: P('M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-15a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 4.5v15a2.25 2.25 0 0 0 2.25 2.25Z'),
    photo: P('m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z'),
    pin: P('M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z') + P('M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z'),
    bolt: P('m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z'),
    help: P('M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'),
    bell: P('M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0')
  };
  ICONS.cog = P('M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z') + P('M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z');
  const icon = (n, cls = 'ic-16', sw = 1.5) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const round2 = v => Math.round(v * 100) / 100;
  const fmtN = v => (v === '' || v == null) ? '' : String(round2(Number(v)));

  /* ---------- Reference data ---------- */
  const ENTITIES = ['Individual Seller', 'Registered Business', 'Professional Business'];
  const OWNERS = ['Egyptian Owner', 'Foreign Owner'];
  /* Legal details the banks need on their onboarding sheets (Online and POS). Sales collect them on the application, under the
     same keys the Underwriting bank form reads (S.legal), so the case and the bank sheets are filled before Underwriting opens it. */
  const LEGAL_FORMS = ['Sole proprietorship', 'LLC', 'Joint stock company', 'Partnership', 'Other'];
  const LEGAL_AR = { 'Sole proprietorship': 'فردى', LLC: 'مسئولية محدودة', 'Joint stock company': 'مساهمة', Partnership: 'تضامن', Other: '' };
  const BANK_CITIES = ['CAIRO', 'GIZA', 'ALEXANDRIA', 'PORT SAID', 'ISMAILIA', 'BANHA', 'LUXOR', 'ASWAN', 'ARISH', 'SHARM ELSHEKH', 'HURGHADA', 'MARSA MATROH', 'TABA', 'RAAS ELBAR', 'TANTA', 'MANSOURA',
    'EL MAHALA', 'EL MENIA', 'BANI SWIEF', 'ASSUIT', 'SUHAG', 'SUEZ', 'EL FAYOUM', 'DOMYAT', 'SHEBEN EL KOUM', 'EL ZAGAZEG', 'KAFR ELSHEIKH', 'EL KHARGA', 'DAMANHOU'];
  const LEGAL_LBL = { ownerName: 'Owner full name', legalForm: 'Legal form', addr1: 'Business address', city: 'City', ownerIdNo: 'National ID number', taxNo: 'Tax card number', crNo: 'Commercial registration number' };
  const LEGAL_KEYS = Object.keys(LEGAL_LBL);
  const INDUSTRIES = ['Automotive', 'Education', 'Entertainment & Media', 'Fashion & Beauty', 'Financial Services', 'Food & Beverage',
    'Healthcare / Pharmacy', 'Insurance', 'Logistics & Delivery', 'Marketplace', 'Non-profit / NGO', 'Professional Services',
    'Real Estate', 'Retail & E-commerce', 'Technology / SaaS', 'Travel & Tourism'];
  const CHANNELS = ['Online', 'POS'];
  const SVC_NAMES = ['Card', 'Wallet', 'Valu', 'OCTO', 'Souhoola', 'Contact', 'Basata', 'Mogo', 'Tru', 'Forsa', 'Aman', 'Bank Installments', 'Instapay'];
  const SVC_HINT = { Card: 'Visa, Mastercard and Meeza', Wallet: 'Mobile wallets', Valu: 'Buy now, pay later', OCTO: 'Buy now, pay later', Souhoola: 'Consumer finance',
    Contact: 'Consumer finance', Basata: 'Cash collection', Mogo: 'Consumer finance', Tru: 'Buy now, pay later', Forsa: 'Consumer finance',
    Aman: 'Cash collection', 'Bank Installments': 'Card installments with banks', Instapay: 'Instant bank transfer' };
  const SERVICES = [].concat(...CHANNELS.map(ch => SVC_NAMES.map(n => ch + ' ' + n)));
  const BANKS = ['Bank Misr', 'National Bank of Egypt'];
  const chOf = id => id.split(' ')[0];
  const nmOf = id => id.slice(id.indexOf(' ') + 1);
  const label = id => `${nmOf(id)} (${chOf(id)})`;
  const isCard = id => nmOf(id) === 'Card';
  const needsBank = id => isCard(id) || nmOf(id) === 'Bank Installments';
  const multiBank = id => nmOf(id) === 'Bank Installments';
  /* Bank Installments: on each institution the salesperson picks the installment plans (tenors) to activate. Each bank offers its own. */
  const isInst = id => nmOf(id) === 'Bank Installments';
  const PLANS = { 'Bank Misr': [3, 6, 9, 12, 18, 24, 36], 'National Bank of Egypt': [3, 6, 9, 12, 18, 24] };
  const plansFor = bank => PLANS[bank] || [3, 6, 9, 12];
  const plansOf = line => (line.plans || []).filter(p => plansFor(line.bank).includes(p)).sort((a, b) => a - b);
  const plansLine = line => plansOf(line).length ? plansOf(line).join(', ') + ' months' : 'None chosen';
  const plansText = id => S.svc[id].lines.filter(l => l.bank).map(l => `${l.bank}: ${plansLine(l)}`).join(' · ');
  function plansHTML(id, li) {
    const line = S.svc[id].lines[li], k = esc(id).replace(/\W/g, '') + li;
    if (!line.bank) return `<div class="dgrp"><div class="grp-t"><b>Installment plans</b></div><p class="hint" style="margin:0">Choose the institution to see its installment plans.</p></div>`;
    const on = plansOf(line);
    return `<div class="dgrp"><fieldset class="opt-g plans"><legend><b>Installment plans</b> <span class="muted">· ${esc(line.bank)}</span></legend><div class="opt-l">${plansFor(line.bank).map(p => `<label class="cbx"><input type="checkbox" data-act-change="plan" data-id="${esc(id)}" data-li="${li}" value="${p}" ${on.includes(p) ? 'checked' : ''}>${p} months</label>`).join('')}</div>
      <div class="plans-a"><button type="button" class="link-btn" data-act="planAll" data-id="${esc(id)}" data-li="${li}">${on.length === plansFor(line.bank).length ? 'Clear all' : 'Select all'}</button><span class="hint">${on.length ? `${on.length} of ${plansFor(line.bank).length} plans selected` : 'Choose at least one plan to activate'}</span></div></fieldset></div>`;
  }
  const OPS = { Online: ['Pay Non-3DS', 'MOTO', 'Auth & Cap', 'Recurring', 'Virtual Cards'], POS: ['Auth & Cap'] };
  const CURRENCIES = ['EGP', 'USD', 'EUR', 'GBP'];

  /* Rate tiers: published (standard) rate, Sales Manager floor, Head of Sales floor, fixed fee (Aya's prototype values). */
  const LOCAL = { key: 'local', label: 'Local rates', hint: 'Covers every domestic rate', fee: 2, std: 1.75, mgr: 1.25, head: 0.75 };
  const DOMESTIC = [
    { key: 'national-onus', label: 'National on-us rate (Mastercard/Visa)', short: 'National on-us', fee: 2, std: 1.5, mgr: 1, head: 0.5 },
    { key: 'national-offus', label: 'National off-us rate (Mastercard/Visa)', short: 'National off-us', fee: 2, std: 2, mgr: 1.5, head: 1 },
    { key: 'meeza-onus', label: 'Meeza on-us rate', short: 'Meeza on-us', fee: 1.5, std: 1.2, mgr: 0.9, head: 0.6 },
    { key: 'meeza-offus', label: 'Meeza off-us rate', short: 'Meeza off-us', fee: 1.8, std: 1.4, mgr: 1.1, head: 0.8 }
  ];
  const INTL = c => ({ key: 'intl-' + c, label: 'International rate (' + c + ')', short: 'International ' + c, fee: 3, std: 2.5, mgr: 2, head: 1.5, cur: c });
  const SELLING = { key: 'selling', label: 'Selling rate', fee: 1.5, std: 1, mgr: 0.75, head: 0.5 };
  /* Wallet advanced rates: on-us (the wallet's own network) and off-us, each on its own, starting at the selling rate. */
  const WALLET_ADV = [
    { key: 'wallet-onus', label: 'Wallet on-us rate', short: 'Wallet on-us', fee: 1.5, std: 1, mgr: 0.75, head: 0.5 },
    { key: 'wallet-offus', label: 'Wallet off-us rate', short: 'Wallet off-us', fee: 1.5, std: 1, mgr: 0.75, head: 0.5 }
  ];
  const MODEL_F = { PF: 1, PSP: 1.1 };
  const BANK_F = {
    'National Bank of Egypt': { 'Retail & E-commerce': .96, 'Food & Beverage': 1.05, 'Healthcare / Pharmacy': .98, Education: .94, 'Travel & Tourism': 1.04, 'Professional Services': .97, 'Technology / SaaS': .95, 'Real Estate': 1.02, Automotive: 1, 'Fashion & Beauty': .99, 'Entertainment & Media': 1.03, 'Non-profit / NGO': .92, 'Financial Services': 1.06, Insurance: 1.01, Marketplace: .97, 'Logistics & Delivery': 1.02 },
    'Bank Misr': { 'Retail & E-commerce': 1.04, 'Food & Beverage': .95, 'Healthcare / Pharmacy': 1.02, Education: 1.05, 'Travel & Tourism': .97, 'Professional Services': 1.03, 'Technology / SaaS': 1.05, 'Real Estate': .98, Automotive: 1, 'Fashion & Beauty': 1.01, 'Entertainment & Media': .97, 'Non-profit / NGO': 1.06, 'Financial Services': .94, Insurance: .99, Marketplace: 1.03, 'Logistics & Delivery': .98 }
  };
  const bankF = (bank, act) => (BANK_F[bank] && BANK_F[bank][act]) || 1;
  const plainF = act => round2((bankF(BANKS[0], act) + bankF(BANKS[1], act)) / 2);

  /* Document rules (OR within a group, AND across groups), as in Document Rules. */
  const DOCS = {
    'National ID': { ar: 'بطاقة الرقم القومي', formats: 'PDF, JPG, PNG', size: 5, slots: ['Front side', 'Back side'] },
    'Bank Account Letter / IBAN proof': { ar: 'خطاب حساب بنكي / إثبات الآيبان', formats: 'PDF, JPG', size: 5 },
    'Commercial Registration (CR)': { ar: 'السجل التجاري', formats: 'PDF', size: 10 },
    'Tax Identification Card': { ar: 'البطاقة الضريبية', formats: 'PDF, JPG', size: 5 },
    "Owner's Passport": { ar: 'جواز سفر المالك', formats: 'PDF, JPG, PNG', size: 5 },
    "Owner's Residence Card": { ar: 'بطاقة إقامة المالك', formats: 'PDF, JPG, PNG', size: 5 },
    'BM PSP Agreement Annex': { ar: 'ملحق اتفاقية PSP - بنك مصر', formats: 'PDF', size: 10 },
    'Brand Authorization Letter': { ar: 'خطاب تفويض العلامة التجارية', formats: 'PDF', size: 5 },
    'Store Lease / Location Proof': { ar: 'عقد إيجار المتجر / إثبات الموقع', formats: 'PDF, JPG', size: 5 }
  };
  const DOC_RULES = [
    { name: 'Identity (universal)', docs: ['National ID'] },
    { name: 'Bank proof (universal)', docs: ['Bank Account Letter / IBAN proof'] },
    { name: 'Tax registration', docs: ['Tax Identification Card'], entities: ['Registered Business', 'Professional Business'] },
    { name: 'Commercial Registration', docs: ['Commercial Registration (CR)'], entities: ['Registered Business'] },
    { name: 'Foreign owner KYC', docs: ["Owner's Passport", "Owner's Residence Card"], owners: ['Foreign Owner'] },
    { name: 'Bank Misr PSP annex', docs: ['BM PSP Agreement Annex'], bankPsp: 'Bank Misr' },
    { name: 'Online services', docs: ['Brand Authorization Letter'], channel: 'Online' },
    { name: 'POS services', docs: ['Store Lease / Location Proof'], channel: 'POS' }
  ];
  const TAX_DOC = 'Tax Identification Card';
  const PAYOUT_BANKS = {
    'National Bank of Egypt': ['Main Branch', 'Nasr City', 'Heliopolis', 'Maadi', 'Dokki', 'Garden City', 'Ismailia', 'Marsa Matrouh', 'Damanhour', 'Mansoura', 'Suez', 'Damietta'],
    'Banque Misr': ['Main Branch', 'Zamalek', 'Dokki', 'New Cairo', 'Mohandessin', 'Aswan', 'Luxor', 'Beni Suef', 'Sharm El Sheikh', 'Port Said', 'Hurghada', 'Qena'],
    CIB: ['Smart Village', 'Mohandessin', 'Korba', 'Tanta', 'Fayoum', 'Sohag'], 'QNB Alahli': ['Downtown Cairo', 'Sheikh Zayed', 'Alexandria, Smouha'] };
  const WALLETS = ['Vodafone Cash', 'Orange Cash', 'e& Cash', 'WE Pay'];

  /* ---------- State ---------- */
  /* Prototype roles (FIN-29568 hierarchy). Approvers act only on rates of their own tier (FIN-28612). */
  const ROLES = {
    sales: { key: 'sales', name: 'Aya Muhammed', email: 'aya@kashier.io', init: 'AM', role: 'Salesperson' },
    manager: { key: 'manager', name: 'Nadia Salah', email: 'nadia@kashier.io', init: 'NS', role: 'Sales Manager', tier: 'Sales Manager' },
    uw: { key: 'uw', name: 'Rana Adel', email: 'rana@kashier.io', init: 'RA', role: 'Underwriting', tier: 'Underwriting' },   // set to the Cases user at start
    ops: { key: 'ops', name: 'Hany Fathy', email: 'hany@kashier.io', init: 'HF', role: 'Operations' },
    head: { key: 'head', name: 'Karim Zaki', email: 'karim@kashier.io', init: 'KZ', role: 'Head of Sales', tier: 'Head of Sales' }
  };
  let ME = ROLES.sales;
  const isApprover = () => !!ME.tier;
  /* Actions are stamped on the prototype's day (CLOCK) at the current time of day, so they sort after the demo events and waiting times agree. */
  const nowStr = () => { const n = new Date(), d = new Date(CLOCK); d.setHours(n.getHours(), n.getMinutes(), n.getSeconds()); return d.toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }); };
  function blankLine() { return { bank: '', adv: false, rates: {}, rule: null, custom: false }; }
  function blankState() {
    return {
      cases: {}, kyc: [], updates: [], terms: [], termReq: null, nextCase: 1, fixing: false, mid: '', comments: [], commentDraft: '', appId: '', submittedAt: '', submitComment: '', cancelComment: '',
      merchant: { name: 'Delta Pharma Group', email: 'nourhan@deltapharma.eg', phone: '+20 111 234 5678' },
      entity: 'Registered Business', industry: 'Healthcare / Pharmacy', activities: ['Healthcare / Pharmacy'], owner: '',
      svc: {}, order: [], terminals: '',
      websites: [''], docs: {}, storeImage: '', taxInvoice: false, legal: {}, legalSrc: {},
      payouts: [], primary: null, nextPayout: 1,
      reqContracts: {}, contracts: [], nextContract: 1,
      just: {}, visited: {}, step: 0, viewAs: 'sales', decisions: {}, watch: {}, submittedBy: '',
      log: [{ t: '09/01/2026, 10:12:04 AM', who: 'System', text: 'created the application from Zoho CRM record ZOHO-00002', ic: 'link' }]
    };
  }
  let S = blankState();
  let V = null;           // the variant: { key, render(), live: {}, onGoto(target) }
  const KEY = () => 'sa-dir-' + (V && V.key);
  /* ?app=APP-ID opens any application the Cases module knows (the demo ones too), not only the one saved by this page.
     It is read from and written back to that application. */
  let hostApp = null, hostRO = false;
  function save() { if (ext || hostApp) { if (window.UW && UW.saveState) UW.saveState(JSON.parse(JSON.stringify(S))); return; } try { localStorage.setItem(KEY(), JSON.stringify(S)); } catch (e) { } }
  function load() { try { const s = hostApp ? JSON.parse(JSON.stringify(UW.stateFor(hostApp) || null)) : JSON.parse(localStorage.getItem(KEY()) || 'null'); if (s && s.merchant) { S = Object.assign(blankState(), s); if (!s.cases) { S.cases = {}; if (s.status && s.status !== 'New') S.order.forEach(id => { S.cases[id] = { status: s.status, prev: s.prevStatus, cancelComment: s.cancelComment }; }); } delete S.status; } } catch (e) { } ME = ROLES[S.viewAs] || ROLES.sales; if (S.appId && !S.fixing) { const gone = S.order.filter(id => (S.cases[id] || {}).status === undefined); gone.forEach(id => { delete S.svc[id]; }); S.order = S.order.filter(id => !gone.includes(id)); } }
  const log = (text, ic = 'pencil', detail = '', id) => { S.log.unshift({ t: nowStr(), who: ME.name, text, ic, detail, id }); };

  /* ---------- Pricing ---------- */
  const acts = () => S.activities.slice();
  const isWallet = id => nmOf(id) === 'Wallet';
  /* A PSP service is priced in one of two ways: by the pricing rules, or by asking the bank for rates. In a rate request Sales gives the
     expected monthly volume and average ticket size; Underwriting gets the rates from the bank and enters them on the case. */
  const isReq = id => !!S.svc[id] && S.svc[id].model === 'PSP' && S.svc[id].rateMode === 'request';
  const reqOpen = id => isReq(id) && !S.svc[id].bankRates;
  const atBank = id => caseStatus(id) === 'Bank Submission' && !['uwOk', 'bankOk', 'config'].includes((S.cases[id] || {}).stage);
  const REQ0 = { volume: '', ticket: '', orders: '', minTicket: '', maxTicket: '' };
  const reqOf = id => Object.assign({}, REQ0, (S.svc[id] && S.svc[id].req) || {});
  const fmtNum = v => v === '' || v == null || isNaN(+v) ? 'Not set' : Number(v).toLocaleString('en-US');
  const fmtEGP = v => v === '' || v == null || isNaN(+v) ? 'Not set' : Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' EGP';
  /* Services with advanced rates: Card on PF (local rate or each domestic rate) and Wallet (selling rate or on-us and off-us). */
  const advOk = id => !!S.svc[id] && ((isCard(id) && S.svc[id].model === 'PF') || isWallet(id));
  function tiersFor(id, line) {
    if (!isCard(id)) return isWallet(id) && line.adv ? WALLET_ADV.slice() : [SELLING];
    const c = S.svc[id], cur = c.model === 'PSP' ? (c.currencies.length ? c.currencies : ['EGP']) : ['EGP'];
    if (c.model === 'PF' && !line.adv) return [LOCAL].concat(cur.map(INTL));
    if (c.model === 'PF') return DOMESTIC.map(t => Object.assign({}, t, { fee: LOCAL.fee, std: LOCAL.std, mgr: LOCAL.mgr, head: LOCAL.head })).concat(cur.map(INTL));
    return DOMESTIC.concat(cur.map(INTL));
  }
  /* Pricing rules: each bank publishes one rule per activity; services without a bank have one rule per activity. */
  function rulesFor(id) {
    const c = S.svc[id]; if (!c) return [];
    const out = [];
    acts().forEach(a => {
      if (needsBank(id)) BANKS.forEach(b => out.push({ id: b + '::' + a, bank: b, act: a, f: bankF(b, a) * (MODEL_F[c.model] || 1), bf: isCard(id) ? bankF(b, a) : 1 }));
      else out.push({ id: '::' + a, bank: '', act: a, f: plainF(a) * (MODEL_F[c.model] || 1), bf: 1 });
    });
    return out;
  }
  const ruleRate = (r, t) => ({ rate: round2(t.std * r.f), fee: round2(t.fee * r.bf) });
  function ruleCost(id, r) { // National Off-us on a 1,000 EGP payment
    const t = isCard(id) ? (S.svc[id].model === 'PF' ? LOCAL : DOMESTIC[1]) : SELLING;
    const v = ruleRate(r, t); return v.rate * 10 + v.fee;
  }
  function sortedRules(id) {
    const rs = rulesFor(id).map(r => Object.assign(r, { cost: ruleCost(id, r) })).sort((a, b) => a.cost - b.cost);
    if (rs.length > 1) rs.forEach(r => { r.best = Math.abs(r.cost - rs[0].cost) < 1e-9; });
    return rs;
  }
  /* The published pricing for one line: from its bank's best rule, or the best rule overall when no bank is set. */
  function publishedFactor(id, line) {
    const rs = sortedRules(id).filter(r => !line.bank || r.bank === line.bank);
    return rs[0] || { f: MODEL_F[S.svc[id].model] || 1, bf: 1 };
  }
  function pubFor(id, line, t) { const r = publishedFactor(id, line); return { std: round2(t.std * r.f), mgr: round2(t.mgr * r.f), head: round2(t.head * r.f), fee: round2(t.fee * r.bf) }; }
  const num = v => { const n = Number(v); return (v === '' || v == null || !isFinite(n) || n < 0) ? null : n; };
  function verdict(id, line, t) {
    const sel = line.rates[t.key] || {}, p = pubFor(id, line, t);
    const r = num(sel.rate), f = num(sel.fee);
    if (r === null || r <= 0 || f === null) return { tier: '', text: 'Enter the rate and flat fee', p };
    if (r < p.head) return { tier: 'head', text: 'Needs Head of Sales approval', p };
    if (r < p.mgr || r < p.std || f < p.fee) return { tier: r < p.mgr ? 'head' : 'manager', text: r < p.mgr ? 'Needs Head of Sales approval' : 'Needs Sales Manager approval', p };
    return { tier: 'auto', text: 'At or above published', p };
  }
  const pubText = p => `${fmtN(p.std)}% + ${fmtN(p.fee)} EGP`;
  const rateText = sel => `${fmtN(sel.rate)}% + ${fmtN(sel.fee)} EGP`;
  function verdictHTML(id, li, t, compact) {
    const line = S.svc[id].lines[li], v = verdict(id, line, t);
    const fk = { key: `${id}::${line.bank}::${t.key}`, sel: line.rates[t.key] }, d = decisionOf(fk);
    if (d && d.decision === 'rejected') return `<span class="flag h">${icon('xcircle', 'ic-14')}${compact ? 'Rejected' : `Rejected by ${esc(d.by)} (${esc(d.role)})${d.comment ? ': ' + linkCases(d.comment) : ''} Change this rate.`}</span>`;
    if (d && d.decision === 'approved') return `<span class="flag ok">${icon('check', 'ic-14')}${compact ? 'Approved' : `Approved by ${esc(d.by)} (${esc(d.role)})`}</span>`;
    if (!v.tier) return compact ? '' : `<span class="flag mute">Published ${pubText(v.p)}</span>`;
    if (v.tier === 'auto') return `<span class="flag ok">${icon('check', 'ic-14')}${compact ? 'OK' : 'At or above published'}</span>`;
    return `<span class="flag ${v.tier === 'head' ? 'h' : 'm'}">${icon('warn', 'ic-14')}${compact ? (v.tier === 'head' ? 'Head of Sales' : 'Sales Manager') : `Below published ${pubText(v.p)} · ${v.tier === 'head' ? 'Head of Sales' : 'Sales Manager'} approval`}</span>`;
  }
  function flagged() {
    const out = [];
    S.order.forEach(id => !isReq(id) && S.svc[id].lines.forEach((line, li) => tiersFor(id, line).forEach(t => {
      const v = verdict(id, line, t);
      if (v.tier === 'manager' || v.tier === 'head') out.push({ key: `${id}::${line.bank}::${t.key}`, id, li, line, t, approver: v.tier === 'head' ? 'Head of Sales' : 'Sales Manager', p: v.p, sel: line.rates[t.key] });
    })));
    return out;
  }
  /* Rate decisions (FIN-28612). A decision holds the rate it was made on; changing the rate voids it. */
  const sameRate = (d, f) => d && f.sel && String(d.rate) === String(f.sel.rate) && String(d.fee) === String(f.sel.fee);
  const decisionOf = f => { const d = S.decisions[f.key]; return sameRate(d, f) ? d : null; };
  const approvedOk = f => { const d = decisionOf(f); return !!d && d.decision === 'approved'; };
  const rejectedStill = f => { const d = decisionOf(f); return !!d && d.decision === 'rejected'; };
  /* Rates that still need an approver: below published and not already approved at this exact rate. */
  const needsApproval = () => flagged().filter(f => !approvedOk(f));
  const undecided = () => flagged().filter(f => !decisionOf(f));
  /* Cases: every service on a submitted application is its own case with its own status. The application has no status of its own. */
  const caseStatus = id => (S.cases[id] && S.cases[id].status) || 'New';
  const setCase = (id, status, extra) => { const prev = S.cases[id] && S.cases[id].status; const c = S.cases[id] = Object.assign(S.cases[id] || {}, extra || {}, { status }); if (!c.caseId) c.caseId = 'CASE-' + String(S.nextCase++).padStart(3, '0'); if (!(extra && extra.since) && prev !== status) c.since = new Date(CLOCK).toISOString(); if (prev !== status && status === 'Waiting Rate Approval') { c.approvers = tiersOf(id); emailApprovers(id, c.approvers, c.caseId); } };
  const submitted = () => !!S.appId;
  const hasRejectedCase = () => S.order.some(id => caseStatus(id) === 'Rejected');
  /* The application's status is derived from its cases: New, Has Rejected Cases, Has Pending Cases or Cases Completed. */
  const PENDING_CASE = ['Waiting Rate Approval', 'Underwriting Review', 'Bank Submission', 'Pending Review'];
  const APP_CHIP = { New: 'info', 'Has Pending Cases': 'warn', 'Has Rejected Cases': 'bad', 'Cases Completed': 'ok' };
  function appStatus() {
    if (!submitted()) return 'New';
    const st = S.order.map(caseStatus).concat(S.kyc.map(k => k.status), (S.terms || []).map(t => t.status));
    if (st.includes('Rejected')) return 'Has Rejected Cases';
    if (st.some(x => PENDING_CASE.includes(x))) return 'Has Pending Cases';
    return 'Cases Completed';
  }
  /* Waiting time of a pending case: how long it has been in its current stage, against a target for that stage. */
  const CLOCK = new Date('2026-10-21T12:00:00').getTime();   // the prototype's "now", so waiting times match on every page
  const WAIT_SLA = { 'Waiting Rate Approval': 48, 'Underwriting Review': 72, 'Bank Submission': 120 };   // target hours per stage
  const waitHours = id => { const c = S.cases[id]; return c && PENDING_CASE.includes(c.status) && c.since ? Math.max(0, (CLOCK - Date.parse(c.since)) / 36e5) : null; };
  const isLate = id => { const h = waitHours(id); return h != null && h > WAIT_SLA[S.cases[id].status]; };
  const fmtWait = h => h < 1 ? 'Under 1h' : h < 24 ? `${Math.floor(h)}h` : `${Math.floor(h / 24)}d ${Math.floor(h % 24)}h`;
  const waitPill = id => { const h = waitHours(id); return isApprover() && h != null ? `<span class="wait ${isLate(id) ? 'late' : ''}" title="Waiting in ${esc((uwStatus(S.cases[id].status, S.cases[id]) || {}).text || S.cases[id].status)}. Target: ${WAIT_SLA[S.cases[id].status] / 24} days.">${icon('clock', 'ic-14')}${fmtWait(h)}${isLate(id) ? ' · Late' : ''}</span>` : ''; };
  const appChip = () => `<span class="sc ${APP_CHIP[appStatus()]}">${esc(appStatus())}</span>`;
  const caseRoute = id => needsApproval().some(f => f.id === id) ? 'Waiting Rate Approval' : 'Underwriting Review';
  /* A case in rate approval moves on as soon as every one of ITS rates is decided; other cases are not affected. */
  function settleCases() {
    S.order.forEach(id => {
      if (caseStatus(id) !== 'Waiting Rate Approval') return;
      const fl = flagged().filter(f => f.id === id); if (fl.some(f => !decisionOf(f))) return;
      if (fl.some(rejectedStill)) { const d = decisionOf(fl.find(rejectedStill)); setCase(id, 'Rejected', { reject: { source: 'approver', by: d.by, role: d.role, comment: d.comment, at: d.at } }); S.log.unshift({ t: nowStr(), who: 'System', text: `returned the ${label(id)} case to the salesperson`, ic: 'arrows', detail: 'One or more rates were rejected.', id }); }
      else { setCase(id, 'Underwriting Review'); S.log.unshift({ t: nowStr(), who: 'System', text: `moved the ${label(id)} case to Underwriting Review`, ic: 'check', detail: 'Every requested rate was approved.', id }); }
    });
  }
  /* ---------- Rate approvals ----------
     A NEW service priced below the published rate: the service case itself waits in Waiting Rate Approval. The Sales Manager or Head of Sales
     decides its rates inside that case, and the same case then moves to Underwriting Review (or back to the salesperson on a rejection).
     An ACTIVE service whose rates change: the change is a Rate Approval Request case. Only the Sales Manager or Head of Sales decide it, and
     the new rates are applied to the service right away, with no Underwriting review. Each approver gets an email with a link to the case. */
  const personFor = tier => tier === 'Head of Sales' ? ROLES.head : ROLES.manager;
  const tiersOf = id => [...new Set(needsApproval().filter(f => f.id === id).map(f => f.approver))];
  function emailApprovers(key, tiers, caseId) {
    const at = nowStr();
    tiers.forEach(t => { const p = personFor(t); S.log.unshift({ t: at, who: 'System', text: `emailed the rate approval request to ${p.name} (${t})`, ic: 'send', detail: `${p.email} · ${caseId}`, id: key }); });
  }
  const canDecide = () => !hostRO && isApprover() && !isUW();
  const myRates = id => flagged().filter(f => f.id === id && f.approver === ME.tier && !decisionOf(f));
  const mineSvc = id => canDecide() && caseStatus(id) === 'Waiting Rate Approval' && myRates(id).length > 0;
  /* Rate-only changes of an active service. */
  const clone = o => JSON.parse(JSON.stringify(o));
  /* Run fn with a proposed setup in place of the live one, so tiers and published rates follow the proposed model and institution. */
  function withSvc(id, svc, fn) { const keep = S.svc[id]; S.svc[id] = svc; try { return fn(); } finally { S.svc[id] = keep; } }
  /* The live line a proposed line replaces: by institution for Bank Installments, by position otherwise. */
  const matchLine = (id, live, line, li) => multiBank(id) ? live.lines.find(x => x.bank === line.bank) || null : live.lines[li] || null;
  function patchSvc(svc, p) {
    if (p.type === 'svc') { Object.keys(svc).forEach(k => delete svc[k]); Object.assign(svc, clone(p.svc)); }
    else if (p.type === 'rate') { const l = svc.lines[p.li || 0]; if (l) { l.rates[p.key] = { rate: String(p.rate), fee: String(p.fee) }; l.custom = true; } }
    else if (p.type === 'ops') svc.ops = p.ops.slice(); else if (p.type === 'notes') svc.notes = p.notes; else if (p.type === 'cur' || p.type === 'currencies') svc.currencies = p.list.slice();
  }
  const updRates = u => (u.patches || []).filter(p => p.type === 'rate');
  const rateOnly = u => updRates(u).length > 0 && updRates(u).length === (u.patches || []).length;
  function updFlags(u) {
    const svc = S.svc[u.service]; if (!svc) return [];
    const sp = (u.patches || []).find(p => p.type === 'svc');
    if (sp) {   // a change of the whole setup: every new or changed rate, checked against the proposed setup
      const id = u.service, live = sp.was || svc;
      return withSvc(id, sp.svc, () => [].concat(...sp.svc.lines.map((line, li) => { const o = matchLine(id, live, line, li);
        return tiersFor(id, line).map(t => {
          const sel = line.rates[t.key] || {}, cur = (o && o.rates[t.key]) || {};
          if (sel.rate === '' || sel.rate == null || (o && String(sel.rate) === String(cur.rate) && String(sel.fee) === String(cur.fee))) return null;
          const v = verdict(id, line, t);
          return { p: sp, key: li + '::' + t.key, t, line, sel: { rate: sel.rate, fee: sel.fee }, cur, pub: v.p, approver: v.tier === 'head' ? 'Head of Sales' : v.tier === 'manager' ? 'Sales Manager' : null };
        }).filter(Boolean); })));
    }
    return updRates(u).map(p => {
      const line = svc.lines[p.li || 0]; if (!line) return null;
      const t = tiersFor(u.service, line).find(x => x.key === p.key); if (!t) return null;
      const v = verdict(u.service, Object.assign({}, line, { rates: { [p.key]: { rate: p.rate, fee: p.fee } } }), t);
      const tier = v.tier === 'head' ? 'Head of Sales' : v.tier === 'manager' ? 'Sales Manager' : null;
      return { p, key: (p.li || 0) + '::' + p.key, t, line, sel: { rate: p.rate, fee: p.fee }, cur: p.was || line.rates[p.key] || {}, pub: v.p, approver: tier || (rateOnly(u) ? 'Sales Manager' : null) };
    }).filter(Boolean);
  }
  const updNeeds = u => updFlags(u).filter(f => f.approver);
  const updTiers = u => [...new Set(updNeeds(u).map(f => f.approver))];
  const myUpdRates = u => canDecide() && u.status === 'Waiting Rate Approval' ? updNeeds(u).filter(f => f.approver === ME.tier && !(u.decisions || {})[f.key]) : [];
  function applyUpd(u) {
    const svc = S.svc[u.service]; if (!svc) return;
    (u.patches || []).forEach(p => { if (p.type === 'svc') p.was = clone(svc); else if (p.type === 'rate') p.was = Object.assign({}, (svc.lines[p.li || 0] || { rates: {} }).rates[p.key] || {}); patchSvc(svc, p); });
  }
  function decideUpd(u, f, decision, comment) {
    u.decisions = u.decisions || {}; u.decisions[f.key] = { decision, by: ME.name, role: ME.role, comment: comment || '', at: nowStr() };
    log(`${decision} ${f.t.label}${f.line.bank ? ' · ' + f.line.bank : ''}`, decision === 'approved' ? 'check' : 'xcircle', `Requested ${rateText(f.sel)} · Published ${pubText(f.pub)}${comment ? ' · Decision comment: ' + comment : ''}`, u.key);
    const need = updNeeds(u); if (need.some(x => !u.decisions[x.key])) return;
    const rej = need.find(x => u.decisions[x.key].decision === 'rejected'), since = new Date(CLOCK).toISOString();
    if (rej) { const d = u.decisions[rej.key]; u.status = 'Rejected'; u.reject = { source: 'approver', by: d.by, role: d.role, comment: d.comment, at: d.at }; u.since = since; S.log.unshift({ t: nowStr(), who: 'System', text: 'returned the request to the salesperson', ic: 'arrows', detail: 'A rate was rejected. The service keeps its current rates.', id: u.key }); }
    else if (rateOnly(u)) { applyUpd(u); u.status = 'Approved'; u.decision = { by: [...new Set(need.map(x => u.decisions[x.key].by))].join(', '), at: nowStr() }; u.since = since; S.log.unshift({ t: nowStr(), who: 'System', text: `applied the new rates to the ${label(u.service)} service`, ic: 'check', detail: 'Every rate was approved. A rate change needs no Underwriting review.', id: u.key }); }
    else { u.status = 'Underwriting Review'; u.since = since; S.log.unshift({ t: nowStr(), who: 'System', text: 'sent the update to the Underwriting team', ic: 'check', detail: 'Every rate was approved.', id: u.key }); }
  }
  function openUpdReject(u, f) {
    modal({ title: 'Reject this rate?', sub: `${esc(label(u.service))}${f.line.bank ? ' · ' + esc(f.line.bank) : ''}, ${f.t.label}: requested <b>${rateText(f.sel)}</b>, published ${pubText(f.pub)}.`,
      body: `<div class="fld"><label for="urc">Decision comment</label><textarea class="inp" id="urc" placeholder="Why is this rate rejected?"></textarea><span class="hint">The salesperson sees this when the request comes back to them.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-danger" data-y disabled>Reject rate</button>`,
      bind(api) { const x = api.el.querySelector('#urc'), y = api.el.querySelector('[data-y]'); x.oninput = () => { y.disabled = !x.value.trim(); }; api.el.querySelector('[data-n]').onclick = api.close; y.onclick = () => { decideUpd(u, f, 'rejected', x.value.trim()); api.close(); rerender(); toast('Rate rejected'); }; } });
  }
  function decide(f, decision, comment = '') {
    S.decisions[f.key] = { decision, by: ME.name, role: ME.role, comment, rate: f.sel.rate, fee: f.sel.fee, at: nowStr() };
    if (decision === 'rejected') delete S.just[f.key];
    if (false) S.log.unshift({ t: nowStr(), who: ME.name, text: `${decision} ${f.t.label}${f.line.bank ? ' · ' + f.line.bank : ''}`, ic: decision === 'approved' ? 'check' : 'xcircle', detail: `Requested ${rateText(f.sel)} · Published ${pubText(f.p)}${comment ? ' · Decision comment: ' + comment : ''}`, id: rq.key });
    log(`${decision} the rate ${f.t.label}: ${label(f.id)}${f.line.bank ? ' · ' + f.line.bank : ''}`, decision === 'approved' ? 'check' : 'xcircle', `Requested ${rateText(f.sel)} · Published ${pubText(f.p)}${comment ? ' · Decision comment: ' + comment : ''}`, f.id);
    settleCases();
  }
  function applyRule(id, li, rule, adv) {
    const c = S.svc[id], line = c.lines[li];
    if (advOk(id)) line.adv = !!adv;
    if (needsBank(id) && rule.bank) line.bank = rule.bank;
    line.rates = {};
    tiersFor(id, line).forEach(t => { const v = ruleRate(rule, t); line.rates[t.key] = { rate: String(v.rate), fee: String(v.fee) }; });
    line.rule = rule.id; line.custom = false; line.by = ME.name; line.at = nowStr();
    log(`added rates from service pricing: ${label(id)}${line.bank ? ' · ' + line.bank : ''}`, 'banknotes', `Rule: ${S.entity} · ${rule.act} · ${chOf(id)} · ${c.model} · ${nmOf(id)}`, id);
  }
  /* Rates applied from a rule follow the application's activities and model; manual rates stay. */
  function reprice(why) {
    let n = 0;
    S.order.forEach(id => S.svc[id].lines.forEach((line, li) => {
      if (!line.rule || line.custom) return;
      const rs = sortedRules(id).filter(r => !line.bank || r.bank === line.bank);
      if (!rs.length) return;
      const before = JSON.stringify(line.rates);
      tiersFor(id, line).forEach(t => { const v = ruleRate(rs[0], t); line.rates[t.key] = { rate: String(v.rate), fee: String(v.fee) }; });
      line.rule = rs[0].id;
      if (JSON.stringify(line.rates) !== before) n += tiersFor(id, line).length;
    }));
    if (n) toast(`${n} rates updated to the new ${why} pricing.`);
  }

  /* ---------- Validation ---------- */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
  const phoneOk = v => /^\+\d{1,3}[\s-]?\d[\d\s-]{6,}$/.test(String(v).trim());
  const urlOk = v => /^(?:https?:\/\/)?(?:www\.)?[\w-]+(?:\.[\w-]+)+(?:\/\S*)?$/i.test(String(v).trim());
  const hasCh = ch => S.order.some(id => chOf(id) === ch);
  function lineIssues(id, li) {
    const c = S.svc[id], line = c.lines[li], out = [];
    if (needsBank(id) && !line.bank) out.push('Choose the financial institution');
    if (isInst(id) && line.bank && !plansOf(line).length) out.push('Choose the installment plans');
    if (isReq(id)) return out;
    const missing = tiersFor(id, line).filter(t => { const s = line.rates[t.key] || {}; return num(s.rate) === null || num(s.rate) <= 0 || num(s.fee) === null; });
    if (missing.length) out.push(missing.length === 1 ? `Enter the ${missing[0].label.replace(/^\w+/, w => w === 'National' || w === 'Meeza' ? w : w.toLowerCase())}` : `Enter ${missing.length} rates`);
    return out;
  }
  function svcIssues(id) {
    const c = S.svc[id], out = [];
    if (!c.model) out.push('Choose the model');
    if (reqOpen(id)) { const r = reqOf(id); if (!(+r.volume > 0)) out.push('Enter the expected monthly volume'); if (!(+r.orders > 0 && Number.isInteger(+r.orders))) out.push('Enter the expected total number of orders per month (a whole number)'); if (!(+r.ticket > 0)) out.push('Enter the average ticket size'); if (!(+r.minTicket > 0)) out.push('Enter the minimum ticket size'); if (!(+r.maxTicket > 0)) out.push('Enter the maximum ticket size');
      if (+r.minTicket > 0 && +r.maxTicket > 0 && +r.minTicket > +r.maxTicket) out.push('The minimum ticket size must not be more than the maximum');
      else if (+r.ticket > 0 && +r.minTicket > 0 && +r.maxTicket > 0 && (+r.ticket < +r.minTicket || +r.ticket > +r.maxTicket)) out.push('The average ticket size must be between the minimum and maximum ticket size'); }
    c.lines.forEach((l, li) => lineIssues(id, li).forEach(m => out.push(c.lines.length > 1 && l.bank ? `${m} (${l.bank})` : m)));
    return out;
  }
  function svcState(id) {
    const iss = svcIssues(id), fl = needsApproval().filter(f => f.id === id && !rejectedStill(f));
    return { issues: iss, flags: fl, ready: !iss.length, rates: S.svc[id].lines.some(l => Object.keys(l.rates).some(k => l.rates[k].rate !== '' || l.rates[k].fee !== '')) };
  }
  function servicesIssues() {
    const out = [];
    const ids = S.adding ? newIds() : S.order;
    if (!ids.length) out.push({ m: S.adding ? 'Add at least one new service' : 'Add at least one service', target: 'services' });
    ids.forEach(id => svcIssues(id).forEach(m => out.push({ m: `${label(id)}: ${m.charAt(0).toLowerCase() + m.slice(1)}`, target: 'svc:' + id })));
    flagged().filter(f => rejectedStill(f) && caseStatus(f.id) === 'Rejected' && !S.adding).forEach(f => out.push({ m: `${label(f.id)}: change the rejected rate (${f.t.label})`, target: 'svc:' + f.id }));
    if (hasCh('POS') && !hasTermCase() && !stagedTerm()) out.push({ m: 'Request the POS terminals', target: 'terminals' });
    return out;
  }
  function requiredDocs() {
    const pspBanks = new Set(); S.order.forEach(id => { if (S.svc[id].model === 'PSP') S.svc[id].lines.forEach(l => l.bank && pspBanks.add(l.bank)); });
    const map = new Map();
    DOC_RULES.forEach(r => {
      if (r.entities && !r.entities.includes(S.entity)) return;
      if (r.owners && !r.owners.includes(S.owner)) return;
      if (r.bankPsp && !pspBanks.has(r.bankPsp)) return;
      if (r.channel && !hasCh(r.channel)) return;
      r.docs.forEach(d => { if (!map.has(d)) map.set(d, []); map.get(d).push(r.name); });
    });
    return map;
  }
  const slotsOf = n => DOCS[n].slots || ['File'];
  const docDone = n => { const st = S.docs[n] || {}; return slotsOf(n).every(s => st[s]); };
  function documentsIssues() {
    const out = [], req = requiredDocs();
    if (hasCh('Online')) { const f = S.websites.map(x => x.trim()).filter(Boolean); if (!f.length) out.push('Enter the merchant website or a social media link'); else if (f.some(x => !urlOk(x))) out.push('Fix the link that is not a valid website or social media link'); }
    if (hasCh('POS') && !S.storeImage) out.push('Upload the Store Image');
    if (S.taxInvoice && !docDone(TAX_DOC)) out.push('Upload the Tax Identification Card (needed for the tax invoice)');
    if (![...req.keys()].some(docDone)) out.push('Upload at least one document');
    ['ownerIdNo', 'taxNo', 'crNo'].forEach(k => { const e = legalErr(k); if (e) out.push(e); });
    return out;
  }
  function payoutIssues(p) {
    const out = [];
    if (p.id !== S.primary && !p.name.trim()) out.push('Payout Method Name');
    if (p.type === 'bank') {
      if (!p.bank) out.push('Bank Name'); if (!p.branch) out.push('Bank Branch Name');
      if (!/^[\p{L} .'-]+$/u.test(p.holder.trim())) out.push('Account Holder Name');
      if (!/^\d{8,20}$/.test(p.acct.trim())) out.push('Account Number');
    } else {
      if (!p.provider) out.push('Wallet Provider');
      if (!/^01\d{9}$/.test(p.mobile.trim())) out.push('Wallet Mobile Number');
      if (!/^[\p{L} .'-]+$/u.test(p.wholder.trim())) out.push('Wallet Holder Name');
    }
    return out;
  }
  function payoutsIssues() { const i = S.payouts.findIndex(p => payoutIssues(p).length); return i < 0 ? [] : [`Complete payout method ${i + 1}, or remove it`]; }
  /* One signed contract per PF method, named "<Method> - PF Contract" (a method on Online and POS shares one). */
  function requiredContracts() {
    const pf = S.order.filter(id => S.svc[id].model === 'PF');
    return [...new Set(pf.map(nmOf))].map(n => ({ label: `${n} - PF Contract`, text: `${n} on PF needs its own signed contract. It applies to ${pf.filter(id => nmOf(id) === n).map(chOf).join(' and ')}.` }));
  }
  function contractsIssues() {
    const miss = requiredContracts().filter(r => !S.reqContracts[r.label]), out = [];
    if (miss.length) out.push(`Upload the ${miss[0].label}${miss.length > 1 ? ` (+${miss.length - 1} more)` : ''}`);
    if (S.contracts.some(c => !c.label.trim() || !c.file)) out.push('Give every added contract a label and a file, or remove it');
    return out;
  }
  const justIssues = () => needsApproval().filter(f => !rejectedStill(f) && !(S.just[f.key] || '').trim());
  function checklist() {
    const m = S.merchant;
    const mIss = [!m.name.trim() && 'business name', !emailOk(m.email) && 'a valid email', !phoneOk(m.phone) && 'a phone with country code'].filter(Boolean);
    const lIss = ['ownerName', 'legalForm', 'city', 'addr1'].map(legalErr).filter(Boolean);
    const svc = servicesIssues(), docs = documentsIssues(), pay = payoutsIssues(), con = contractsIssues(), jus = justIssues();
    const all = [
      { k: 'merchant', label: 'Merchant details: business name, email and phone', done: !mIss.length, hint: mIss.length ? 'Enter ' + mIss.join(', ') : '', target: 'merchant' },
      { k: 'legal', label: 'Legal details: owner name, legal form, city and address', done: !lIss.length, hint: lIss[0] ? lIss[0] + (lIss.length > 1 ? ` (+${lIss.length - 1} more)` : '') : '', target: 'legal' },
      { k: 'type', label: 'Merchant type and industry', done: !!(S.entity && S.industry), hint: !S.entity ? 'Pick the merchant type' : !S.industry ? 'Pick the industry' : '', target: 'criteria' },
      { k: 'acts', label: 'At least one activity selected', done: S.activities.length > 0, target: 'criteria' },
      { k: 'svc1', label: 'At least one service selected', done: S.order.length > 0, target: 'services' },
      { k: 'pricing', label: 'Service setup: Services & Pricing', done: !svc.length, hint: svc[0] ? svc[0].m + (svc.length > 1 ? ` (+${svc.length - 1} more)` : '') : '', target: svc[0] ? svc[0].target : 'services' },
      { k: 'docs', label: 'Service setup: Documents', done: !docs.length && S.order.length > 0, hint: S.order.length ? (docs[0] ? docs[0] + (docs.length > 1 ? ` (+${docs.length - 1} more)` : '') : '') : 'Add a service first', target: 'documents' },
      { k: 'payout', label: 'Service setup: Payout Method', opt: true, done: !pay.length && S.order.length > 0, hint: pay[0] || '', target: 'payout' },
      { k: 'contracts', label: 'Service setup: Contracts', done: !con.length && S.order.length > 0, hint: S.order.length ? (con[0] || '') : 'Add a service first', target: 'contracts' },
      { k: 'just', label: 'Add a justification for every rate needing approval', done: !jus.length, hint: jus.length ? `${jus.length} rate${jus.length > 1 ? 's' : ''} below published need${jus.length > 1 ? '' : 's'} a justification` : '', target: 'justify' }
    ];
    if (!S.adding) return all;
    return all.filter(i => ['svc1', 'pricing', 'docs', 'payout', 'contracts', 'just'].includes(i.k)).map(i => i.k === 'svc1' ? Object.assign({}, i, { label: 'At least one new service selected', done: newIds().length > 0 }) : i);
  }
  const openItems = () => checklist().filter(i => !i.done);

  /* ---------- Overlays ---------- */
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function trap(el, e) {
    if (e.key !== 'Tab') return;
    const f = [...el.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  const unlock = () => { if (!document.querySelector('.drawer,.modal')) document.body.classList.remove('locked'); };
  function drawer({ size = '', title, sub = '', expand = false, render, onClose, beforeClose }) {
    const prev = document.activeElement;
    const scrim = document.createElement('div'); scrim.className = 'd-scrim';
    const d = document.createElement('div'); d.className = 'drawer ' + size + (hostRO && !isUW() ? ' ro-sales' : ''); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'dT');
    d.innerHTML = `<div class="dh"><div class="tt"><h2 id="dT">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${expand ? `<button type="button" class="icon-btn expand" data-exp aria-label="Expand to full screen" aria-pressed="false"><svg class="ic-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${P('M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15')}</svg></button>` : ''}<button type="button" class="icon-btn" data-x aria-label="Close">${icon('x', 'ic-20')}</button></div><div class="db"></div><div class="df"></div>`;
    document.body.append(scrim, d); document.body.classList.add('locked');
    const key = e => { if (document.querySelector('.modal')) return; const all = document.querySelectorAll('.drawer'); if (all[all.length - 1] !== d) return; if (e.key === 'Escape') api.close(); else trap(d, e); };
    const api = {
      el: d, body: d.querySelector('.db'), foot: d.querySelector('.df'),
      close(force) { if (force !== true && beforeClose && beforeClose(api) === false) return; scrim.remove(); d.remove(); document.removeEventListener('keydown', key); unlock(); onClose && onClose(); setTimeout(() => prev && prev.isConnected && prev.focus()); },
      setTitle(t, s) { d.querySelector('#dT').innerHTML = t; let p = d.querySelector('.dh p'); if (s && !p) { p = document.createElement('p'); d.querySelector('.dh .tt').append(p); } if (p) p.innerHTML = s || ''; }
    };
    document.addEventListener('keydown', key);
    scrim.onclick = () => api.close(); d.querySelector('[data-x]').onclick = () => api.close();
    const ex = d.querySelector('[data-exp]'); if (ex) ex.onclick = () => { const on = d.classList.toggle('full'); ex.setAttribute('aria-pressed', on); ex.setAttribute('aria-label', on ? 'Exit full screen' : 'Expand to full screen'); };
    render(api);
    if (!api.foot.innerHTML.trim()) api.foot.remove();
    setTimeout(() => (d.querySelector('[autofocus]') || d.querySelector('[data-x]')).focus());
    return api;
  }
  function modal({ title, sub = '', body = '', foot, role = 'dialog', bind }) {
    const prev = document.activeElement;
    const s = document.createElement('div'); s.className = 'm-scrim';
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', role); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'mT');
    m.innerHTML = `<div class="mh"><div class="tt"><h2 id="mT">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="icon-btn" data-x aria-label="Close">${icon('x', 'ic-20')}</button></div><div class="mb">${body}</div><div class="mf">${foot}</div>`;
    document.body.append(s, m); document.body.classList.add('locked');
    const k = e => { if (e.key === 'Escape') { e.stopPropagation(); api.close(); } else trap(m, e); };
    const api = { el: m, close() { s.remove(); m.remove(); document.removeEventListener('keydown', k, true); unlock(); setTimeout(() => prev && prev.isConnected && prev.focus()); } };
    document.addEventListener('keydown', k, true);
    s.onclick = api.close; m.querySelector('[data-x]').onclick = api.close;
    bind && bind(api);
    setTimeout(() => (m.querySelector('[autofocus]') || m.querySelector('.mb ' + 'textarea, .mb input') || m.querySelector('.mf .btn')).focus());
    return api;
  }
  function confirmBox({ title, body, ok, danger }) {
    return new Promise(res => {
      let done = false;
      const api = modal({ title, role: 'alertdialog', body: `<p style="margin:0;color:var(--cadet-base)">${body}</p>`,
        foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-y>${ok}</button>`,
        bind: a => { a.el.querySelector('[data-n]').onclick = () => { done = true; a.close(); res(false); }; a.el.querySelector('[data-y]').onclick = () => { done = true; a.close(); res(true); }; } });
      const c = api.close; api.close = () => { c(); if (!done) res(false); };
    });
  }
  let toastT;
  function toast(msg, undo) {
    document.querySelector('.toast')?.remove(); clearTimeout(toastT);
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
    t.innerHTML = icon('check', 'ic-20') + `<span>${msg}</span>` + (undo ? '<button type="button" class="link-btn">Undo</button>' : '');
    if (undo) t.querySelector('button').onclick = () => { t.remove(); undo(); };
    document.body.append(t); toastT = setTimeout(() => t.remove(), undo ? 6000 : 3600);
  }
  let popEl = null, popBtn = null;
  function closePop() { if (popEl) { popEl.remove(); popEl = null; popBtn && popBtn.setAttribute('aria-expanded', 'false'); document.removeEventListener('mousedown', popOutside); } }
  const popOutside = e => { if (popEl && !popEl.contains(e.target) && !popBtn.contains(e.target)) closePop(); };
  /* Anchored popover; on phones it becomes a bottom sheet. */
  function popover(btn, html, bind, { width = 360 } = {}) {
    if (popEl && popBtn === btn) return closePop();
    closePop(); popBtn = btn;
    popEl = document.createElement('div'); popEl.className = 'pop'; popEl.setAttribute('role', 'dialog');
    popEl.innerHTML = html; document.body.append(popEl);
    const r = btn.getBoundingClientRect(), rtl = document.dir === 'rtl', mob = innerWidth < 768;
    if (mob) { popEl.classList.add('sheet'); }
    else {
      popEl.style.width = width + 'px';
      let x = rtl ? r.right - width : r.left; x = Math.max(8, Math.min(x, innerWidth - width - 8));
      const below = innerHeight - r.bottom - 12, above = r.top - 12;
      if (below >= 300 || below >= above) { popEl.style.top = (r.bottom + 4) + 'px'; popEl.style.maxHeight = below + 'px'; }
      else { popEl.style.maxHeight = above + 'px'; popEl.style.top = Math.max(8, r.top - 4 - popEl.offsetHeight) + 'px'; }
      popEl.style.left = x + 'px';
    }
    btn.setAttribute('aria-expanded', 'true');
    popEl.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); btn.focus(); } });
    bind && bind(popEl);
    setTimeout(() => document.addEventListener('mousedown', popOutside));
    return popEl;
  }

  /* ---------- Pricing drawer (FIN-28414) ---------- */
  function pricingMissing(id) {
    const m = []; if (!S.entity) m.push('merchant type'); if (!S.svc[id].model) m.push('model'); if (!S.activities.length) m.push('an activity');
    return m.length ? 'Set the ' + m.join(', ') + ' first' : '';
  }
  function pricingBtnHTML(id, li, cls = 'btn btn-outline btn-sm') {
    const miss = pricingMissing(id);
    return `<button type="button" class="${cls}" data-act="pricing" data-id="${esc(id)}" data-li="${li}" ${miss ? `disabled title="${esc(miss)}" aria-describedby="pm-${esc(id).replace(/\W/g, '')}-${li}"` : ''}>View service pricing</button>${miss ? `<span class="sr-only" id="pm-${esc(id).replace(/\W/g, '')}-${li}">${esc(miss)}</span>` : ''}`;
  }
  function openPricing(id, li) {
    const c = S.svc[id], line = c.lines[li];
    let adv = advOk(id) ? !!line.adv : false;
    const usedBanks = c.lines.filter((l, i) => i !== li).map(l => l.bank).filter(Boolean);
    let sel = null, state = 'loading';
    const showBank = needsBank(id);
    drawer({ size: 'xl', expand: true, title: `Service pricing: ${label(id)}`, sub: 'Predefined pricing rules for this merchant\'s type, activities, channel, model and service.',
      render(api) {
        const tiers = () => { const probe = Object.assign({}, line, { adv }); return tiersFor(id, probe); };
        const draw = () => {
          const rs = sortedRules(id);
          if (sel === null) { const ap = line.rule && rs.find(r => r.id === line.rule && !usedBanks.includes(r.bank)); sel = ap ? ap.id : (rs.find(r => !usedBanks.includes(r.bank)) || {}).id || null; }
          const ts = tiers(), banks = new Set(rs.map(r => r.bank));
          if (state === 'loading') { api.body.innerHTML = `<div class="rscroll"><table class="rtbl"><tbody>${[1, 2, 3].map(() => `<tr><td colspan="4"><span class="skel-bar"></span></td></tr>`).join('')}</tbody></table></div>`; api.foot.innerHTML = foot(true); return; }
          if (!rs.length) { api.body.innerHTML = `<div class="empty-line">No published pricing rules match this application. You can still type rates manually.</div>`; api.foot.innerHTML = foot(true); bindFoot(); return; }
          const why = rs.length === 1 ? '' : `<div class="why"><p><b>Why these ${rs.length} pricing rules?</b> Each one is defined for <b>${esc(S.entity)}</b> · ${chOf(id)} · ${c.model} · ${nmOf(id)} and is for one of the application's activities (${S.activities.map(esc).join(', ')})${banks.size > 1 ? ', in both banks' : ''}. Rules for other activities are not shown.</p><a class="btn btn-outline btn-sm" href="#" target="_blank" rel="noopener">Open Pricing Rules ${icon('ext', 'ic-14')}</a></div>`;
          const advbar = advOk(id) ? `<div class="advbar"><p>${isWallet(id) ? (adv ? '<b>On-us and off-us rates.</b> Each wallet rate is shown on its own, starting at the selling rate.' : '<b>Selling rate.</b> One rate covers on-us and off-us wallet payments.') : adv ? '<b>Full rates.</b> Each domestic rate is shown on its own, starting at the local rate.' : '<b>Local rates and International rates.</b> The local rate covers every domestic rate.'}</p><label><button type="button" class="sw" role="switch" aria-checked="${adv}" data-adv aria-label="Switch to advanced rates"></button>Switch to advanced rates</label></div>` : '';
          const cell = (r, t) => { const v = ruleRate(r, t); return `<td class="rate num"><b>${fmtN(v.rate)}%</b> + ${fmtN(v.fee)} EGP</td>`; };
          if (rs.length === 1 && !showBank) {
            const r = rs[0]; sel = r.id;
            api.body.innerHTML = `<p class="hint" style="margin:0">${esc(S.entity)} · ${chOf(id)} · ${c.model} · ${nmOf(id)}</p><div class="rscroll"><table class="rtbl"><thead><tr><th>Rate type</th><th>Published pricing</th></tr></thead><tbody>${ts.map(t => `<tr><td>${t.label}</td>${cell(r, t)}</tr>`).join('')}</tbody></table></div>`;
          } else {
            api.body.innerHTML = why + advbar + `<div class="rscroll"><table class="rtbl"><thead><tr><th style="width:36px"><span class="sr-only">Select</span></th><th>Pricing rule</th>${showBank ? '<th>Bank</th>' : ''}${ts.map(t => `<th>${t.short || t.label}</th>`).join('')}</tr></thead><tbody>${rs.map(r => {
              const dis = usedBanks.includes(r.bank);
              return `<tr class="pick ${r.best ? 'best' : ''} ${sel === r.id ? 'on' : ''}" data-r="${esc(r.id)}" ${dis ? 'aria-disabled="true" style="opacity:.5;cursor:not-allowed"' : ''}><td><input type="radio" name="rule" value="${esc(r.id)}" ${sel === r.id ? 'checked' : ''} ${dis ? 'disabled' : ''} aria-label="${esc(r.act + (r.bank ? ' · ' + r.bank : ''))}"></td><td><div>${esc(S.entity)} · ${esc(r.act)} · ${chOf(id)} · ${c.model} · ${nmOf(id)}</div><div style="display:flex;gap:6px;margin-top:4px">${r.best ? '<span class="tag best">Best</span>' : ''}${line.rule === r.id ? '<span class="tag info">Applied</span>' : ''}${dis ? '<span class="tag">Already added</span>' : ''}</div></td>${showBank ? `<td>${esc(r.bank)}</td>` : ''}${ts.map(t => cell(r, t)).join('')}</tr>`;
            }).join('')}</tbody></table></div><div class="rcards">${rs.map(r => `<button type="button" class="rcard ${sel === r.id ? 'on' : ''}" data-r="${esc(r.id)}" ${usedBanks.includes(r.bank) ? 'disabled' : ''} aria-pressed="${sel === r.id}"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><b>${esc(r.act)}${r.bank ? ' · ' + esc(r.bank) : ''}</b>${r.best ? '<span class="tag best">Best</span>' : ''}${line.rule === r.id ? '<span class="tag info">Applied</span>' : ''}</div><div class="kv">${ts.map(t => { const v = ruleRate(r, t); return `<span>${t.short || t.label}</span><span class="num"><b>${fmtN(v.rate)}%</b> + ${fmtN(v.fee)} EGP</span>`; }).join('')}</div></button>`).join('')}</div>`;
          }
          api.foot.innerHTML = foot(!sel); bindFoot();
          api.body.querySelectorAll('[data-r]').forEach(tr => tr.onclick = () => { if (tr.getAttribute('aria-disabled') === 'true' || tr.disabled) return; sel = tr.dataset.r; draw(); });
          const a = api.body.querySelector('[data-adv]'); if (a) a.onclick = () => { adv = !adv; draw(); api.body.querySelector('[data-adv]').focus(); };
        };
        const foot = dis => `<span class="sp"></span><button type="button" class="btn btn-outline" data-close>Close</button><button type="button" class="btn btn-primary" data-add ${dis ? 'disabled' : ''}>Add rates</button>`;
        const bindFoot = () => {
          api.foot.querySelector('[data-close]').onclick = api.close;
          const add = api.foot.querySelector('[data-add]');
          add.onclick = async () => {
            const r = sortedRules(id).find(x => x.id === sel); if (!r) return;
            const has = Object.values(line.rates).some(v => v.rate !== '' || v.fee !== '');
            if (has && !(await confirmBox({ title: 'Replace existing rates?', body: `The rates already entered for ${label(id)}${line.bank ? ' · ' + esc(line.bank) : ''} will be replaced with the ones from this pricing rule.`, ok: 'Replace rates' }))) return;
            applyRule(id, li, r, adv); api.close(); rerender(); toast(`Rates added to ${label(id)}${r.bank ? ' · ' + r.bank : ''}`);
          };
        };
        draw();
        setTimeout(() => { state = 'ok'; if (api.el.isConnected) draw(); }, 350);
      } });
  }

  /* ---------- Justification modal (FIN-28503) ---------- */
  function openJustify(onSaved, onCancel) {
    const fl = needsApproval().filter(f => !rejectedStill(f)); if (!fl.length) { onSaved && onSaved(); return; }
    const draft = {}; fl.forEach(f => { draft[f.key] = S.just[f.key] || ''; });
    const body = fl.map((f, i) => `<div class="jrow"><div class="jhead"><span class="tag info">${chOf(f.id)}</span><b>${esc(nmOf(f.id))}${f.line.bank ? ' · ' + esc(f.line.bank) : ''}</b><span class="tag ${f.approver === 'Head of Sales' ? 'bad' : 'req'}" style="margin-inline-start:auto">${f.approver}</span></div><div class="jrate">${f.t.label}: <b>${rateText(f.sel)}</b> <span class="muted">· published ${pubText(f.p)}</span></div><label class="sr-only" for="j${i}">Justification for ${esc(label(f.id))} ${esc(f.t.label)}</label><textarea class="inp" id="j${i}" data-j="${esc(f.key)}" placeholder="Why does this merchant need this rate?">${esc(draft[f.key])}</textarea></div>`).join('');
    modal({ title: 'These rates need approval', sub: "Add a short justification for each one before continuing. It's what the Sales Manager or Head of Sales will see.", body,
      foot: `<span class="sp" data-left></span><button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-primary" data-y>Save &amp; Continue</button>`,
      bind(api) {
        const y = api.el.querySelector('[data-y]'), left = api.el.querySelector('[data-left]');
        const upd = () => { const n = fl.filter(f => !draft[f.key].trim()).length; y.disabled = n > 0; left.textContent = n ? `${n} left to justify` : ''; };
        api.el.querySelectorAll('[data-j]').forEach(t => t.oninput = () => { draft[t.dataset.j] = t.value; upd(); });
        api.el.querySelector('[data-n]').onclick = () => { api.close(); onCancel && onCancel(); };
        y.onclick = () => { S.justMeta = S.justMeta || {}; fl.forEach(f => { if (draft[f.key] !== (S.just[f.key] || '') || !S.justMeta[f.key]) S.justMeta[f.key] = { by: ME.name, at: nowStr() }; }); Object.assign(S.just, draft); log(`added justifications for ${fl.length} rate${fl.length > 1 ? 's' : ''} below published`, 'pencil'); api.close(); rerender(); onSaved && onSaved(); };
        upd();
      } });
  }
  /* Continue from Services & Pricing: the modal opens whenever a rate is below published (AC), pre-filled with saved text. */
  function continueFromServices(next) {
    if (servicesIssues().length) return false;
    if (needsApproval().length) openJustify(next); else next();
    return true;
  }

  /* ---------- Logs, cancel, submit ---------- */
  function openLogs() {
    drawer({ size: 'md', title: 'Activity Log', sub: `${esc(S.merchant.name)} · ${S.log.length} event${S.log.length === 1 ? '' : 's'}`,
      render(api) { api.body.innerHTML = `<ul class="log">${S.log.map(e => `<li><span class="li">${icon(e.ic || 'pencil', 'ic-16')}</span><div><div class="t num">${esc(e.t)}</div><div><b>${esc(e.who)}</b> ${esc(e.text)}</div>${e.detail ? `<div class="d">${esc(e.detail)}</div>` : ''}</div></li>`).join('')}</ul>`; } });
  }
  function openCancel(id) {
    modal({ title: 'Cancel Case', sub: `Are you sure you want to cancel the <b>${esc(label(id))}</b> case for <b>${esc(S.merchant.name)}</b>? No further onboarding action can be taken on it. The other cases are not affected.`,
      body: `<div class="fld"><label for="cc">Comment</label><textarea class="inp" id="cc" placeholder="Why is this case being canceled?"></textarea><span class="hint">Required. It's saved in the activity log.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Keep case</button><button type="button" class="btn btn-danger" data-y disabled>Cancel Case</button>`,
      bind(api) {
        const t = api.el.querySelector('#cc'), y = api.el.querySelector('[data-y]');
        t.oninput = () => { y.disabled = !t.value.trim(); };
        api.el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { const c = t.value.trim(); setCase(id, 'Canceled', { prev: caseStatus(id), cancelComment: c }); log(`canceled the ${label(id)} case`, 'x', 'Comment: ' + c, id); api.close(); rerender(); toast(`${label(id)} case canceled`); };
      } });
  }
  /* Reopen (FIN-28567): any time, back to the status the case was canceled from. The MID on the portal is untouched. */
  function openReopen(id) {
    const to = (S.cases[id] && S.cases[id].prev) || 'New';
    modal({ title: 'Reopen Case', sub: `Reopen the <b>${esc(label(id))}</b> case? It goes back to <b>${esc(to)}</b>${isEditable(to) ? ' and can be edited again' : ' and continues from where it stopped'}.`,
      body: `<div class="fld"><label for="rc">Comment <span class="opt">(optional)</span></label><textarea class="inp" id="rc" placeholder="Why is this case being reopened?"></textarea><span class="hint">Saved in the activity log.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Keep canceled</button><button type="button" class="btn btn-primary" data-y>Reopen Case</button>`,
      bind(api) {
        const t = api.el.querySelector('#rc');
        api.el.querySelector('[data-n]').onclick = api.close;
        api.el.querySelector('[data-y]').onclick = () => { const c = t.value.trim(); setCase(id, to, { prev: '', cancelComment: '' }); log(`reopened the ${label(id)} case (back to ${to})`, 'arrows', c ? 'Comment: ' + c : '', id); api.close(); scrollTo(0, 0); rerender(); toast(`${label(id)} case reopened`); };
      } });
  }
  function openReject(f) {
    modal({ title: 'Reject this rate?', sub: `${esc(label(f.id))}${f.line.bank ? ' · ' + esc(f.line.bank) : ''}, ${f.t.label}: requested <b>${rateText(f.sel)}</b>, published ${pubText(f.p)}.`,
      body: `<div class="fld"><label for="rc">Decision comment</label><textarea class="inp" id="rc" placeholder="What rate can we offer, and why?"></textarea><span class="hint">The salesperson sees this when the application comes back to them.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-danger" data-y disabled>Reject rate</button>`,
      bind(api) {
        const t = api.el.querySelector('#rc'), y = api.el.querySelector('[data-y]');
        t.oninput = () => { y.disabled = !t.value.trim(); };
        api.el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { decide(f, 'rejected', t.value.trim()); api.close(); rerender(); toast(`Rate rejected: ${label(f.id)}`); };
      } });
  }
  function openSubmit() {
    if (openItems().length) return;
    const add = !!S.adding, re = !add && hasRejectedCase();
    modal({ title: add ? 'Submit service request' : re ? 'Resubmit application' : 'Submit application', body: `<p class="hint" style="margin:0 0 12px">${add ? `${newIds().map(label).map(esc).join(', ')} ${newIds().length > 1 ? 'are submitted, each as its own case' : 'is submitted as its own case'}. The services already on the application are not affected.` : re ? 'Only the returned cases are resubmitted. The other cases are not affected.' : 'Each service becomes its own case with its own status.'}</p><div class="fld"><label for="sc">Comment <span class="opt">(optional)</span></label><textarea class="inp" id="sc" placeholder="Anything the reviewers should know?"></textarea><span class="hint">It is shown with the application to the approvers and the Onboarding team.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-primary" data-y>${re ? 'Resubmit' : 'Submit'}</button>`,
      bind(api) {
        api.el.querySelector('[data-n]').onclick = api.close;
        api.el.querySelector('[data-y]').onclick = () => {
          Object.keys(S.decisions).forEach(k => { if (S.decisions[k].decision === 'rejected') delete S.decisions[k]; });
          S.submitComment = api.el.querySelector('#sc').value.trim();
          if (!S.mid) S.mid = 'MID-' + String(Math.floor(10000 + Math.random() * 89999)) + '-' + String(Math.floor(100 + Math.random() * 899));
          if (!S.appId) S.appId = 'APP-' + String(Math.floor(10000000 + Math.random() * 89999999));
          S.submittedBy = ME.name;
          S.submittedAt = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
          const sent = S.order.filter(id => (add ? ['New'] : ['New', 'Rejected']).includes(caseStatus(id))); if (hasCh('POS')) flushTermReq();
          sent.forEach(id => setCase(id, caseRoute(id), { reject: null })); S.fixing = false;
          sent.forEach(id => log(`${re ? 'resubmitted' : 'submitted'} the ${label(id)} case`, 'send', `${S.cases[id].caseId} · ${S.cases[id].status}`, id));
          log(add ? 'requested new services' : re ? 'resubmitted the returned cases with revised rates' : 'submitted the application', 'send', `Application ID ${S.appId} · ${sent.length} case${sent.length === 1 ? '' : 's'}: ${sent.map(label).join(', ')}${S.submitComment ? ' · Comment: ' + S.submitComment : ''}`);
          if (!re && !add) { addKybCase(); addPayoutCase(); }
          if (add) { S.adding = false; delete S.addSnap; S.step = 0; }
          api.close(); scrollTo(0, 0); rerender(); toast(add ? `${sent.length} service${sent.length === 1 ? '' : 's'} requested` : re ? 'Application resubmitted' : S.payouts.length ? 'Application submitted. The merchant gets the payout confirmation link once Underwriting approves the payout method.' : 'Application submitted');
        };
      } });
  }

  /* ---------- Shared section renderers ---------- */
  const STATUS_CLS = { New: 'info', Rejected: 'bad', 'Waiting Rate Approval': 'warn', 'Underwriting Review': 'info', 'Bank Submission': 'ok', Canceled: 'neu', Live: 'ok', Approved: 'ok' };
  /* Once a case is submitted it shows the same status as in the Cases module (Underwriting's names), so both screens always agree. */
  const UW_SHOW = { 'Underwriting Review': ['Underwriting Review', 'warn'], 'UW Approved': ['UW Approved', 'ok'], 'Pending Sales Action': ['Pending Sales Action', 'warn'], 'Sent to Bank': ['Sent to Bank', 'info'],
    'Pending Onboarding Configurations': ['Pending Onboarding Configurations', 'info'], Active: ['Active', 'ok'], 'Rejected by Bank': ['Rejected by Bank', 'bad'] };
  function uwStatus(raw, x) {
    x = x || {};
    // Same rule as UW.ustatus in uw-core.js, kept here so pages without the Cases module show the same names.
    const u = raw === 'Live' ? 'Active' : raw === 'Approved' ? 'UW Approved' : raw === 'Rejected' ? (x.reject && x.reject.from === 'bank' && x.reject.final ? 'Rejected by Bank' : 'Pending Sales Action')
      : raw === 'Bank Submission' ? ({ uwOk: 'UW Approved', bankOk: 'Pending Onboarding Configurations', config: 'Pending Onboarding Configurations' }[x.stage] || 'Sent to Bank') : raw;
    if (!UW_SHOW[u]) return null;
    return { text: UW_SHOW[u][0], cls: UW_SHOW[u][1] };
  }
  const chipOf = (raw, x) => { const u = uwStatus(raw, x); return u ? `<span class="sc ${u.cls}">${esc(u.text)}</span>` : `<span class="sc ${STATUS_CLS[raw] || 'neu'}">${esc(raw)}</span>`; };
  const caseChip = id => chipOf(caseStatus(id), S.cases[id] || {});
  const isEditable = s => s === 'New' || s === 'Rejected';
  /* The form is open until the first submit, and again when the salesperson chooses to fix a returned case. */
  const isEdit = () => !submitted() || !!S.adding || (!!S.fixing && hasRejectedCase());
  /* Request new service (after the first submission): the same Service Setup step as the first time, for the new services only.
     The services already submitted are not shown or changed; submitting sends only the new ones, each as its own case. */
  const newIds = () => S.order.filter(id => caseStatus(id) === 'New');
  function startAdding() {
    S.addSnap = JSON.stringify({ svc: S.svc, order: S.order, docs: S.docs, reqContracts: S.reqContracts, contracts: S.contracts, just: S.just, terminals: S.terminals, termReq: S.termReq, websites: S.websites, storeImage: S.storeImage, logN: S.log.length });
    S.adding = true; S.step = 0;
  }
  function cancelAdding() {
    if (S.addSnap) { const o = JSON.parse(S.addSnap); ['svc', 'order', 'docs', 'reqContracts', 'contracts', 'just', 'terminals', 'termReq', 'websites', 'storeImage'].forEach(k => { S[k] = o[k]; }); S.log.splice(0, Math.max(0, S.log.length - o.logN)); }
    S.adding = false; delete S.addSnap; S.step = 0;
  }
  const whenStr = t => { const d = new Date(t); return isNaN(d) ? t : d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  /* Page header, as the agent portal on staging (document-types): no bar, no border. Breadcrumb, title and
     description on the start side, the profile on the end side, 32px before the content. The page action is
     its own end-aligned row at the start of the content (like Export CSV / Add Document Type there). */
  const chevR = '<svg class="ic-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + (window.AGENT_ICONS ? AGENT_ICONS['chevron-right'] : '') + '</svg>';
  function headTop() {
    const last = S.log.reduce((m, e) => !m || (Date.parse(e.t) || 0) > (Date.parse(m.t) || 0) ? e : m, null), title = S.adding ? 'Request New Service' : isEdit() ? 'Complete Onboarding Application' : 'Onboarding Application';
    return `<header class="hdr"><div class="hdr-l">
        <nav class="crumb" aria-label="Breadcrumb"><a href="#">My Applications</a>${chevR}<span aria-current="page">${S.adding ? esc(S.merchant.name) : isEdit() ? title : esc(S.merchant.name)}</span></nav>
        <h1>${title}</h1>
        <p class="desc">${S.adding ? 'Add the services this merchant needs, then the documents and contracts they require. Each new service is submitted as its own case; the services already on the application are not changed.' : isEdit() && submitted() ? 'One or more cases were returned to you. Change the rejected rates and resubmit. The other cases carry on unchanged.' : isEdit() ? 'Finish onboarding this lead into a live merchant. Capture their business criteria and services below. The required documents checklist updates automatically as you go, exactly like the merchant will see it.' : 'Everything about this merchant in one place. Open a case to see its full details and logs.'}</p>
        <div class="ph-meta">${isEdit() && submitted() && !S.adding ? appChip() : ''}${submitted() ? `<span class="mi"><b>${esc(S.appId)}</b></span>` : ''}<span class="mi">${icon('link', 'ic-14')}<span>Zoho CRM record <a href="#" target="_blank" rel="noopener">${esc(S.zoho || 'ZOHO-00002')} ${icon('ext', 'ic-14')}</a></span></span>${last ? `<span class="mi">${icon('clock', 'ic-14')}<span>Last activity ${esc(whenStr(last.t))} by ${esc(last.who)} · <button type="button" class="link-btn" data-act="logs">View logs</button></span></span>` : ''}</div>
      </div><button type="button" class="profile" aria-label="Account: ${ME.name}"><span class="pav">${ME.init}</span><span class="pdata"><span class="pname">${ME.name}</span><span class="pmail">${ME.email}</span></span>${icon('chevron', 'ic-16')}</button></header>`;
  }
  /* Page actions row: Watch / Unwatch for approvers (FIN-28612). Cancel and Reopen live on each case (FIN-28567, FIN-30327). */
  const headActions = () => isApprover() && !isUW() && submitted() && S.order.some(id => !['Live', 'Canceled'].includes(caseStatus(id))) ? `<button type="button" class="btn btn-outline" data-act="watch" aria-pressed="${!!S.watch[ME.key]}">${icon('bell', 'ic')}${S.watch[ME.key] ? 'Unwatch' : 'Watch'}</button>` : '';
  /* Returned to the salesperson: what was rejected, by whom, and why (FIN-28405 rejected rates). */
  function returnedBanner() {
    const cs = S.order.filter(id => caseStatus(id) === 'Rejected'); if (!cs.length || !S.fixing) return '';
    return `<div class="banner rj-banner">${icon('xcircle', 'ic-20')}<div><b>Returned to you: ${cs.length} case${cs.length > 1 ? 's' : ''}</b>
      <ul class="rj">${cs.map(id => { const r = (S.cases[id] || {}).reject || {}, uw = r.source === 'uw', rj = flagged().filter(f => f.id === id && rejectedStill(f));
        return `<li><b>${esc(label(id))}</b> · ${uw ? 'Rejected by the Underwriting team' : `Rejected by ${esc(r.by)} (${esc(r.role)})`}${r.comment ? `<br><span>${linkCases(r.comment)}</span>` : ''}
          ${uw ? ' <button type="button" class="link-btn" data-act="goto" data-t="documents">Go to documents</button>' : (rj.map(f => `<br><span class="num">${esc(f.t.label)}: ${rateText(f.sel)}</span> <button type="button" class="link-btn" data-act="goto" data-t="svc:${esc(f.id)}">Change rate</button>`).join('') || '<br><span>Every rejected rate is changed.</span>')}</li>`; }).join('')}</ul>
      <p>Resubmit when you are ready. Only the returned cases are sent again; changed rates that are still below published go back for approval.</p><button type="button" class="link-btn" data-act="stopFix">Back to the profile</button></div></div>`;
  }
  /* A new application, before its first submission: just the merchant's identity from the CRM lead. Active services and Cases appear after the first submit. */
  function draftHead() {
    return submitted() ? '' : profileHead(false);
  }
  /* o = { entity, owner } the checks run against: the application's, or the ones being edited in a KYC update. */
  const legalOf = (L, o) => ({ ind: o.entity === 'Individual Seller', foreign: o.owner === 'Foreign Owner', tax: o.entity !== 'Individual Seller', cr: o.entity === 'Registered Business', v: k => String((L || {})[k] || '').trim() });
  const idLabel = o => o.owner === 'Foreign Owner' ? 'Passport number' : 'National ID number';
  function legalCheck(k, L, o) {
    const x = legalOf(L, o), v = x.v(k);
    switch (k) {
      case 'ownerName': return !v ? 'Enter the owner full name' : !/^[A-Za-z .'-]+$/.test(v) || v.split(/\s+/).length < 2 ? 'Enter the full name in English, as on the ID' : '';
      case 'legalForm': return x.ind || v ? '' : 'Choose the legal form';
      case 'addr1': return !v ? 'Enter the business address' : !/^[A-Za-z0-9 .,'\/#()-]+$/.test(v) ? 'Write the address in English' : '';
      case 'city': return v ? '' : 'Choose the city';
      case 'ownerIdNo': return x.foreign ? (!v ? 'Enter the passport number' : !/^[A-Za-z0-9]{6,12}$/.test(v) ? 'Enter a valid passport number' : '') : !v ? 'Enter the national ID number' : !/^[23]\d{13}$/.test(v) ? 'Enter the 14-digit national ID number' : '';
      case 'taxNo': return !x.tax ? '' : !v ? 'Enter the tax card number' : !/^\d{9}$/.test(v.replace(/[\s-]/g, '')) ? 'Enter the 9-digit tax card number' : '';
      case 'crNo': return !x.cr ? '' : !v ? 'Enter the commercial registration number' : !/^\d{1,10}$/.test(v) ? 'Enter the registration number, digits only' : '';
    }
    return '';
  }
  const LG = () => S.legal || (S.legal = {});
  const appO = () => ({ entity: S.entity, owner: S.owner });
  const legalErr = k => legalCheck(k, LG(), appO());
  /* Errors show once the field was left, or as soon as a typed value is wrong. */
  const legalShow = k => (S.visited['lg_' + k] || String(LG()[k] || '').trim()) ? legalErr(k) : '';
  const srcHint = k => (S.legalSrc || {})[k] ? `<span class="hint lg-src">${icon('info', 'ic-14')}Read from the uploaded ${esc(S.legalSrc[k])}. Check it matches.</span>` : '';
  function legalInput(k, extra = '', label = LEGAL_LBL[k]) {
    const e = legalShow(k);
    return `<div class="fld"><label for="lg-${k}">${esc(label)}</label><input class="inp ${e ? 'err' : ''}" id="lg-${k}" data-path="legal.${k}" value="${esc(LG()[k] || '')}" ${extra}>${srcHint(k)}${fieldErr(e, e)}</div>`;
  }
  function legalFields(o = {}) {
    const L = LG(), ind = S.entity === 'Individual Seller', fe = legalShow('legalForm'), ce = legalShow('city');
    return `${o.bare ? '' : `<div class="lg-h"><span class="sub-h">Legal details</span><span class="hint">Sent to the bank with every service. Enter them in English, as on the merchant's documents.</span></div>`}
    <div class="grid3">${legalInput('ownerName', 'autocomplete="name" placeholder="e.g. Mohamed Ahmed Mahmoud"')}
      <div class="fld"><label for="lg-legalForm">Legal form</label>${ind ? `<input class="inp" id="lg-legalForm" value="Sole proprietorship" readonly aria-describedby="lgfH"><span class="hint" id="lgfH">Set by the merchant type.</span>`
        : `<select class="sel ${L.legalForm ? '' : 'is-empty'} ${fe ? 'err' : ''}" id="lg-legalForm" data-act-change="legal" data-k="legalForm"><option value="">Select legal form</option>${LEGAL_FORMS.filter(f => f !== 'Sole proprietorship' || S.entity === 'Professional Business').map(f => `<option ${L.legalForm === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select>${srcHint('legalForm')}${fieldErr(fe, fe)}`}</div>
      <div class="fld"><label for="lg-city">City</label><select class="sel ${L.city ? '' : 'is-empty'} ${ce ? 'err' : ''}" id="lg-city" data-act-change="legal" data-k="city"><option value="">Select city</option>${BANK_CITIES.map(c => `<option ${L.city === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select><span class="hint">From the banks' city list.</span>${fieldErr(ce, ce)}</div>
    </div>${legalInput('addr1', 'autocomplete="street-address" placeholder="e.g. 14 El Hegaz St, Heliopolis"')}`;
  }
  /* The registration numbers sit with the document they come from. */
  function docNo(n) {
    const k = n === TAX_DOC ? 'taxNo' : n === 'Commercial Registration (CR)' ? 'crNo' : n === (S.owner === 'Foreign Owner' ? "Owner's Passport" : 'National ID') ? 'ownerIdNo' : '';
    if (!k || legalCheck(k, {}, appO()) === '' && k !== 'ownerIdNo') return '';
    return `<div class="up-no">${legalInput(k, 'inputmode="' + (S.owner === 'Foreign Owner' && k === 'ownerIdNo' ? 'text' : 'numeric') + '" dir="ltr" autocomplete="off"', k === 'ownerIdNo' ? idLabel(appO()) : LEGAL_LBL[k])}</div>`;
  }
  /* Prototype stand-in for reading the uploaded document: fills the numbers it holds when they are still empty. */
  function readDoc(n) {
    const seed = [...(S.merchant.name || 'x')].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7), dg = (len, off) => String(seed * 7919 + off).replace(/\D/g, '').padEnd(len, '7').slice(0, len);
    const name = S.merchant.email && /^nourhan@/i.test(S.merchant.email) ? 'Nourhan Adel Mostafa' : ['Mohamed Ahmed Mahmoud', 'Ahmed Mohamed Kamel', 'Omar Hisham Ali', 'Sara Mahmoud Hassan'][seed % 4];
    const got = n === 'National ID' ? { ownerIdNo: '2' + dg(13, 1).replace(/^0/, '8'), ownerName: name } : n === "Owner's Passport" ? { ownerIdNo: 'A' + dg(8, 2), ownerName: name }
      : n === TAX_DOC ? { taxNo: dg(9, 3).replace(/^0/, '4') } : n === 'Commercial Registration (CR)' ? Object.assign({ crNo: dg(6, 4).replace(/^0/, '1') }, S.entity === 'Individual Seller' ? {} : { legalForm: 'LLC' }) : null;
    if (!got) return;
    const L = LG(), filled = Object.keys(got).filter(k => !String(L[k] || '').trim());
    if (!filled.length) return;
    S.legalSrc = S.legalSrc || {};
    filled.forEach(k => { L[k] = got[k]; S.legalSrc[k] = n; });
    toast(`Read from the ${n}: ${filled.map(k => (k === 'ownerIdNo' ? idLabel(appO()) : LEGAL_LBL[k]).toLowerCase()).join(', ')}. Check ${filled.length > 1 ? 'them' : 'it'} in Legal details.`);
  }
  /* The values of the bank onboarding sheets for a service, as the bank writes them. */
  function legalDl() {
    const L = LG(), x = legalOf(L, appO()), t = k => esc(x.v(k) || '—');
    return `<dt>Owner full name</dt><dd>${t('ownerName')}</dd><dt>Legal form</dt><dd>${x.ind ? 'Sole proprietorship' : t('legalForm')}</dd><dt>Business address</dt><dd>${t('addr1')}${x.v('city') ? ', ' + esc(x.v('city')) : ''}</dd>
      <dt>${idLabel(appO())}</dt><dd dir="ltr">${t('ownerIdNo')}</dd>${x.tax ? `<dt>Tax card number</dt><dd>${t('taxNo')}</dd>` : ''}${x.cr ? `<dt>Commercial registration number</dt><dd>${t('crNo')}</dd>` : ''}`;
  }
  /* Its own card on the submitted application: the merchant's official identity for the bank. Underwriting corrects it here. */
  function legalCard() {
    return `<section class="card sec prof-wide" id="legal-card"><div class="sub-hr"><h2 class="sub-h">Legal details</h2></div>
      <p class="hint" style="margin:0">Sent to the bank with every service, as on the merchant's documents.${isUW() ? ' Only Sales can change them, through a KYC update.' : ' To change them, use Edit application details.'}</p><dl class="dl dl-s">${legalDl()}</dl></section>`;
  }
  /* The bank's data sheet for a service, ready to send: one row with the bank's own column names. Available to Underwriting from UW Approved on. */
  const EXPORT_FROM = ['UW Approved', 'Sent to Bank', 'Pending Onboarding Configurations', 'Active', 'Rejected by Bank'];
  function exportSheet(id) {
    if (!window.BankSheet) { toast('The data sheet could not be built'); return; }
    const L = LG(), x = legalOf(L, appO()), c = S.cases[id] || {}, web = S.websites.map(w => w.trim()).filter(Boolean)[0] || '';
    const r = window.BankSheet.build({ channel: chOf(id), caseId: c.caseId, brand: S.merchant.name, ownerName: x.v('ownerName'), legalForm: x.v('legalForm'), ind: x.ind, tax: x.tax, cr: x.cr, taxNo: x.v('taxNo'), crNo: x.v('crNo'),
      ownerIdNo: x.v('ownerIdNo'), address: [x.v('addr1'), x.v('addr2')].filter(Boolean).join(' '), city: x.v('city'), gov: L.gov, mobile: S.merchant.phone, email: S.merchant.email, website: web });
    const a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = r.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    log(`exported the ${label(id)} data sheet`, 'download', r.name, id); save();
    toast(`${r.name} downloaded`);
  }
  /* Every change request shows each field's current value next to the requested one. */
  const chgTable = (ch, newH = 'Requested', isNew = false) => { const v = x => x == null || x === '' ? 'Not set' : x;
    return `<div class="rscroll" style="display:block"><table class="rtbl ro-svc chg-t"><thead><tr><th>Field</th>${isNew ? '' : '<th>Current</th>'}<th>${newH}</th></tr></thead><tbody>${ch.map(c => `<tr><td>${esc(c.label)}</td>${isNew ? '' : `<td><span class="chg-old">${esc(v(c.from))}</span></td>`}<td><span class="chg-new">${esc(v(c.to))}</span></td></tr>`).join('')}</tbody></table></div>`; };
  const chgLog = ch => ch.map(c => `${c.label}: ${c.from == null || c.from === '' ? 'Not set' : c.from} → ${c.to == null || c.to === '' ? 'Not set' : c.to}`).join('; ');
  function fieldErr(cond, msg) { return cond ? `<span class="ferr">${icon('warn', 'ic-14')}${msg}</span>` : ''; }
  function merchantFields(o = {}) {
    const m = S.merchant, t = S.visited.merchant;
    return `<div class="grid3">
      <div class="fld"><label for="mn">Business Name</label><input class="inp ${t && !m.name.trim() ? 'err' : ''}" id="mn" data-path="merchant.name" value="${esc(m.name)}" autocomplete="organization">${fieldErr(t && !m.name.trim(), 'Enter the business name')}</div>
      <div class="fld"><label for="me">Contact Email</label><input class="inp ${t && !emailOk(m.email) ? 'err' : ''}" id="me" type="email" data-path="merchant.email" value="${esc(m.email)}" autocomplete="email">${fieldErr(t && !emailOk(m.email), 'Enter a valid email, e.g. name@company.com')}</div>
      <div class="fld"><label for="mp">Contact Phone</label><input class="inp ${t && !phoneOk(m.phone) ? 'err' : ''}" id="mp" type="tel" dir="ltr" data-path="merchant.phone" value="${esc(m.phone)}" autocomplete="tel">${fieldErr(t && !phoneOk(m.phone), 'Include the country code, e.g. +20 100 123 4567')}</div>
    </div><p class="hint" style="margin:0">Pre-filled from the Zoho CRM lead.</p>${o.noLegal ? '' : legalFields()}`;
  }
  function criteriaFields({ compact = false } = {}) {
    return `<div class="${compact ? 'grid2' : 'crit'}">
      <div class="fld"><span class="lbl" id="etL">Merchant Type</span><div class="choice" role="radiogroup" aria-labelledby="etL">${ENTITIES.map(e => `<button type="button" role="radio" aria-checked="${S.entity === e}" data-act="entity" data-v="${esc(e)}">${e}</button>`).join('')}</div></div>
      <div class="fld"><span class="lbl" id="owL">Business Owner Nationality <span class="opt">(optional)</span></span><div class="choice" role="radiogroup" aria-labelledby="owL">${OWNERS.map(o => `<button type="button" role="radio" aria-checked="${S.owner === o}" data-act="owner" data-v="${esc(o)}">${o}</button>`).join('')}</div></div>
      <div class="fld"><label for="ind">Industry</label><select class="sel ${S.industry ? '' : 'is-empty'}" id="ind" data-act-change="industry"><option value="">Select industry</option>${INDUSTRIES.map(i => `<option ${S.industry === i ? 'selected' : ''}>${esc(i)}</option>`).join('')}</select><span class="hint">From Kashier industries.</span></div>
      <div class="fld"><span class="lbl" id="acL">Activities</span>
        <div class="ms"><button type="button" class="ms-btn" data-act="acts" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="acL acV"><span id="acV">${S.activities.length ? `${S.activities.length} selected` : '<span class="muted">Select activities</span>'}</span>${icon('chevron', 'ic')}</button></div>
        ${S.activities.length ? `<div class="pills">${S.activities.map((a, i) => `<span class="pill"><span class="n">${i + 1}</span>${esc(a)}<button type="button" data-act="rmAct" data-v="${esc(a)}" aria-label="Remove ${esc(a)}">${icon('x', 'ic-14')}</button></span>`).join('')}</div>` : fieldErr(true, 'Select at least one activity')}
        <span class="hint">Pricing rules are matched on these activities.</span></div>
    </div>`;
  }
  function openActivities(btn) {
    let q = '';
    const html = () => `<div class="pop-b"><input class="inp" type="search" placeholder="Search activities" aria-label="Search activities" data-q value="${esc(q)}"><div class="ms-list">${INDUSTRIES.filter(i => i.toLowerCase().includes(q.toLowerCase())).map(i => `<label><input type="checkbox" value="${esc(i)}" ${S.activities.includes(i) ? 'checked' : ''}>${esc(i)}</label>`).join('') || '<p class="hint" style="padding:8px;margin:0">No match</p>'}</div></div>`;
    popover(btn, html(), el => {
      const bind = () => {
        const qi = el.querySelector('[data-q]'); qi.oninput = () => { q = qi.value; el.innerHTML = html(); bind(); const n = el.querySelector('[data-q]'); n.focus(); n.setSelectionRange(q.length, q.length); };
        el.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = () => { setActivity(c.value, c.checked); });
      };
      bind(); el.querySelector('[data-q]').focus();
    }, { width: 320 });
  }
  function setActivity(a, on) {
    const before = S.activities.slice();
    if (on && !S.activities.includes(a)) S.activities.push(a);
    if (!on) S.activities = S.activities.filter(x => x !== a);
    if (before.join() !== S.activities.join()) { log(`changed Activities from ${before.join('; ') || 'none'} to ${S.activities.join('; ') || 'none'}`); reprice("activities'"); rerender({ keepPop: true }); }
  }

  function documentsSection() {
    const req = requiredDocs(), names = [...req.keys()], done = names.filter(docDone).length;
    const links = hasCh('Online') ? `<div class="fld"><span class="lbl">Merchant Website or Social Media Links</span><span class="hint" style="margin-top:-4px">For Online services. At least one; add as many as the merchant has.</span>
      ${S.websites.map((w, i) => `<div style="display:flex;gap:8px"><label class="sr-only" for="ws${i}">Link ${i + 1}</label><input class="inp ${w.trim() && !urlOk(w) ? 'err' : ''}" id="ws${i}" dir="ltr" data-web="${i}" value="${esc(w)}" placeholder="www.merchant.com">${i > 0 ? `<button type="button" class="icon-btn" data-act="rmLink" data-i="${i}" aria-label="Remove link ${i + 1}">${icon('x', 'ic')}</button>` : ''}</div>${fieldErr(w.trim() && !urlOk(w), 'Enter a valid website or social media link')}`).join('')}
      <button type="button" class="link-btn" data-act="addLink" style="align-self:flex-start">${icon('plus', 'ic')}Add another link</button></div>` : '';
    const store = hasCh('POS') ? `<div class="ups"><div class="up"><div class="tt"><b>Store Image${S.storeImage ? '<span class="tag ok">Uploaded</span>' : ''}</b><span class="m">The merchant's logo or store image. Required for POS activation · JPG, PNG · max 5 MB</span></div><div class="acts">${S.storeImage ? fileChip(S.storeImage, 'rmStore', {}) : `<button type="button" class="btn btn-outline btn-sm" data-act="upStore">${icon('upload', 'ic')}Upload</button>`}</div></div></div>` : '';
    const taxInList = req.has(TAX_DOC), taxUp = docDone(TAX_DOC);
    const rows = names.map(n => {
      const d = DOCS[n], st = S.docs[n] || {}, ok = docDone(n), taxReq = n === TAX_DOC && S.taxInvoice;
      return `<div class="up" id="doc-${n.replace(/\W/g, '')}"><div class="tt"><b>${esc(n)}<span class="ar">· <bdi lang="ar">${d.ar}</bdi></span>${ok ? '<span class="tag ok">Uploaded</span>' : taxReq ? '' : '<span class="opt">(optional)</span>'}</b><span class="m">Applies to: ${req.get(n).map(esc).join(', ')} · ${d.formats} · max ${d.size} MB</span>
${docNo(n)}
        ${n === TAX_DOC ? `<label class="cbx ${taxUp ? '' : 'dis'}" style="margin-top:6px"><input type="checkbox" data-act-change="tax" ${S.taxInvoice ? 'checked' : ''} ${taxUp || S.taxInvoice ? '' : 'disabled'}>The merchant needs a tax invoice${taxUp ? '' : ' <span class="hint">· Upload the tax ID first</span>'}</label>` : ''}</div>
        <div class="acts">${slotsOf(n).map(sl => st[sl] ? fileChip(st[sl], 'rmDoc', { n, sl }) : `<button type="button" class="btn btn-outline btn-sm" data-act="upDoc" data-n="${esc(n)}" data-sl="${esc(sl)}">${icon('upload', 'ic')}${sl === 'File' ? 'Upload' : esc(sl)}</button>`).join('')}</div></div>`;
    }).join('');
    return `${links}${store}<div class="fld"><span class="lbl">Documents</span><div class="counter">${done} of ${names.length} uploaded. ${S.taxInvoice ? 'The Tax Identification Card is required for the tax invoice; every other document is optional, but upload at least one to continue' : 'Every document is optional, but upload at least one to continue'}. Each is uploaded once, even when several services use it.</div><div class="ups">${rows}</div></div>${taxInList ? '' : ''}`;
  }
  const fileChip = (name, act, data) => `<span class="file">${icon('check', 'ic-14')}<span title="${esc(name)}">${esc(name)}</span><button type="button" data-act="${act}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')} aria-label="Remove ${esc(name)}">${icon('x', 'ic-14')}</button></span>`;

  /* Payout methods are entered once, by Sales, with the application, and can't be changed after it is submitted. On submission the merchant
     gets a link (email and SMS) to a Kashier page with the details, and confirms them with a one-time code sent to their phone. */
  const payLocked = () => submitted();
  const isPayCase = k => !!k && k.isNew && (k.part === 'payout' || (k.changes || []).every(c => /^(Payout method|Primary payout)/.test(c.label)));
  /* A payout method shown in full: every field on its own row, not one line of text. */
  const payDetailsHTML = (list, primary) => `<div class="pm-list">${(list || []).map((p, i) => { const prim = p.id === primary; return `<div class="pm"><div class="pm-h"><b>${prim ? 'Primary payout method' : esc(p.name || 'Payout method ' + (i + 1))}</b><span class="tag info">${p.type === 'bank' ? 'Bank Account' : 'E-Wallet'}</span>${prim ? '<span class="tag ok">Primary</span>' : ''}</div><dl class="dl dl-s">${(!prim && p.name ? `<dt>Method name</dt><dd>${esc(p.name)}</dd>` : '') + (p.type === 'bank' ? `<dt>Bank name</dt><dd>${esc(p.bank)}</dd><dt>Branch</dt><dd>${esc(p.branch)}</dd><dt>Account holder</dt><dd>${esc(p.holder)}</dd><dt>Account number</dt><dd dir="ltr" class="num">${esc(p.acct)}</dd>` : `<dt>Wallet provider</dt><dd>${esc(p.provider)}</dd><dt>Mobile number</dt><dd dir="ltr" class="num">${esc(p.mobile)}</dd><dt>Wallet holder</dt><dd>${esc(p.wholder)}</dd>`)}</dl></div>`; }).join('')}</div>`;
  const payFull = p => (p.type === 'bank' ? `Bank account · ${p.bank} · ${p.branch} · ${p.holder} · ${p.acct}` : `E-wallet · ${p.provider} · ${p.mobile} · ${p.wholder}`) + (p.id === S.primary ? ' (primary)' : '');
  /* On the first submission only: the payout methods go to Underwriting as one "Add payout method" case. */
  /* The business details as submitted, as "changes" with no earlier values. */
  function kybSnapshot() {
    const L = LG(), o = appO(), x = legalOf(L, o), rows = [['Business name', S.merchant.name], ['Merchant type', S.entity], ['Industry', S.industry], ['Activities', S.activities.join(', ')], ['Contact email', S.merchant.email], ['Contact phone', S.merchant.phone],
      ['Owner nationality', S.owner], ['Website / social media', S.websites.filter(w => w.trim()).join(', ')], ['Owner full name', x.v('ownerName')], ['Legal form', x.ind ? 'Sole proprietorship' : x.v('legalForm')], ['Business address', [x.v('addr1'), x.v('city')].filter(Boolean).join(', ')],
      [idLabel(o), x.v('ownerIdNo')]].concat(x.tax ? [['Tax card number', x.v('taxNo')]] : []).concat(x.cr ? [['Commercial registration number', x.v('crNo')]] : []);
    return rows.filter(r => r[1]).map(r => ({ label: r[0], from: '', to: r[1] }));
  }
  const kybProposal = () => ({ name: S.merchant.name, email: S.merchant.email, phone: S.merchant.phone, industry: S.industry, owner: S.owner, websites: S.websites.filter(w => w.trim()), storeImage: S.storeImage,
    payouts: JSON.parse(JSON.stringify(S.payouts)), primary: S.primary, nextPayout: S.nextPayout, legal: JSON.parse(JSON.stringify(LG())) });
  function addKybCase() {
    if (S.kyc.some(k => k.isNew && !isPayCase(k))) return;
    const n = S.kyc.reduce((m, x) => Math.max(m, x.n), 0) + 1;
    const k = { n, key: 'kyc:' + n, caseId: 'CASE-' + String(S.nextCase++).padStart(3, '0'), status: 'Underwriting Review', isNew: true, part: 'kyb', changes: kybSnapshot(), proposed: kybProposal(),
      by: ME.name, role: ME.role, at: nowStr(), since: new Date(CLOCK).toISOString() };
    S.kyc.push(k); log('submitted the business details for review', 'send', `${k.caseId} · Change KYB/KYC`, k.key);
  }
  function addPayoutCase() {
    if (!S.payouts.length || S.kyc.some(isPayCase)) return;
    const n = S.kyc.reduce((m, x) => Math.max(m, x.n), 0) + 1;
    const k = { n, key: 'kyc:' + n, caseId: 'CASE-' + String(S.nextCase++).padStart(3, '0'), status: 'Underwriting Review', isNew: true, part: 'payout', changes: S.payouts.map(p => ({ label: 'Payout method', from: '', to: payFull(p) })), payouts: JSON.parse(JSON.stringify(S.payouts)), primary: S.primary,
      proposed: null, by: ME.name, role: ME.role, at: nowStr(), since: new Date(CLOCK).toISOString() };
    S.kyc.push(k); log('submitted the payout method for review', 'send', chgLog(k.changes), k.key);
  }
  const PC = () => S.payoutConfirm || null;
  const payList = () => { const dl = r => `<dl class="dl dl-s">${r}</dl>`; return `<div class="pm-list">${S.payouts.map((p, i) => `<div class="pm"><div class="pm-h"><b>${p.id === S.primary ? 'Primary payout method' : esc(p.name || 'Payout method ' + (i + 1))}</b><span class="tag info">${p.type === 'bank' ? 'Bank Account' : 'E-Wallet'}</span>${p.id === S.primary ? '<span class="tag ok">Primary</span>' : ''}</div>${dl((p.id !== S.primary && p.name ? `<dt>Method name</dt><dd>${esc(p.name)}</dd>` : '') + (p.type === 'bank' ? `<dt>Bank name</dt><dd>${esc(p.bank)}</dd><dt>Branch</dt><dd>${esc(p.branch)}</dd><dt>Account holder</dt><dd>${esc(p.holder)}</dd><dt>Account number</dt><dd dir="ltr" class="num">${esc(p.acct)}</dd>` : `<dt>Wallet provider</dt><dd>${esc(p.provider)}</dd><dt>Mobile number</dt><dd dir="ltr" class="num">${esc(p.mobile)}</dd><dt>Wallet holder</dt><dd>${esc(p.wholder)}</dd>`))}</div>`).join('')}</div>`; };
  const maskPhone = ph => { const m = String(ph || '').trim().match(/^(\+\d{1,3})?.*?(\d{4})$/); return m ? (m[1] ? m[1] + ' ' : '') + '••• ' + m[2] : String(ph || ''); };
  function sendPayoutLink(resend, by) {
    if (!S.payouts.length) return;
    const tok = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 8);
    S.payoutConfirm = { status: 'pending', token: tok, otp: String(Math.floor(100000 + Math.random() * 900000)), sentAt: nowStr(), sentBy: by || ME.name, email: S.merchant.email, phone: S.merchant.phone, ids: S.payouts.map(p => p.id) };
    log(`${resend ? 'resent' : 'sent'} the payout confirmation link to the merchant${by ? ' automatically, as Underwriting approved the payout method' : ''}`, 'send', `Email ${S.merchant.email} · SMS ${S.merchant.phone}`);
  }
  const payLinkUrl = () => PC() ? `${SAD}payout-confirm.html?app=${encodeURIComponent(S.appId)}&t=${encodeURIComponent(PC().token)}` : '';
  const payTag = () => !S.payouts.length ? '' : !PC() ? '<span class="tag">Not confirmed</span>' : PC().status === 'confirmed' ? '<span class="tag ok">Confirmed by the merchant</span>' : '<span class="tag req">Waiting for the merchant</span>';
  function payConfirmHTML() {
    if (!S.payouts.length) return '';
    const c = PC(), sales = canEditApp();
    const txt = !c ? 'The confirmation link is sent to the merchant automatically once Underwriting approves the payout method.'
      : c.status === 'confirmed' ? `The merchant confirmed these details on ${esc(c.at)} with the one-time code sent to ${esc(maskPhone(c.phone))}.`
      : `A confirmation link was sent on ${esc(c.sentAt)} to ${esc(c.email)} and by SMS to ${esc(maskPhone(c.phone))}. The merchant opens it and confirms with a one-time code sent to their phone.`;
    const acts = c && c.status === 'confirmed' ? '' : `${sales ? `<button type="button" class="btn btn-outline btn-sm" data-act="sendPayLink">${icon('send', 'ic')}${c ? 'Resend link' : 'Send confirmation link'}</button>` : ''}${c ? `<a class="link-btn" href="${esc(payLinkUrl())}" target="_blank" rel="noopener">Open the merchant's page${icon('ext', 'ic-14')}</a>` : ''}`;
    return `<p class="hint" style="margin:0">${txt} Entered once by Sales; payout methods can't be changed after the application is submitted.</p>${acts ? `<div class="row-acts">${acts}</div>` : ''}`;
  }
  function payoutSection() {
    // Once submitted, the payout methods are fixed: the merchant confirms them as they were entered.
    if (payLocked()) return !S.payouts.length ? '<div class="empty-line">No payout method was added with the application. Payout methods are added only with the first submission.</div>' : `<div class="note">${icon('info', 'ic')}<p>Payout methods are entered once, with the application, and can't be changed after it is submitted. ${PC() && PC().status === 'confirmed' ? 'The merchant confirmed them.' : 'The merchant confirms them through the link sent to them.'}</p></div>${payList()}`;
    const items = S.payouts.map((p, i) => {
      const prim = p.id === S.primary, t = S.visited['p' + p.id];
      const err = (cond, m) => t && cond ? `<span class="ferr">${icon('warn', 'ic-14')}${m}</span>` : '';
      const f = (k, lbl, ph, extra = '') => `<div class="fld"><label for="p${p.id}${k}">${lbl}</label><input class="inp" id="p${p.id}${k}" data-pay="${p.id}" data-k="${k}" value="${esc(p[k])}" placeholder="${ph}" ${extra}></div>`;
      const s = (k, lbl, opts, ph) => `<div class="fld"><label for="p${p.id}${k}">${lbl}</label><select class="sel ${p[k] ? '' : 'is-empty'}" id="p${p.id}${k}" data-pay="${p.id}" data-k="${k}" data-act-change="pay"><option value="">${ph}</option>${opts.map(o => `<option ${p[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
      const body = p.type === 'bank'
        ? `<div class="grid2">${s('bank', 'Bank Name', Object.keys(PAYOUT_BANKS), 'Select bank…')}${s('branch', 'Bank Branch Name', p.bank ? PAYOUT_BANKS[p.bank] : [], p.bank ? 'Select branch…' : 'Select a bank first')}${f('holder', 'Account Holder Name', 'As it appears on the bank account')}<div>${f('acct', 'Account Number', 'e.g. 1002345678901', 'inputmode="numeric" dir="ltr"')}${err(p.acct && !/^\d{8,20}$/.test(p.acct.trim()), 'Enter the account number: 8 to 20 digits.')}</div></div>`
        : `<div class="grid2">${s('provider', 'Wallet Provider', WALLETS, 'Select provider…')}<div>${f('mobile', 'Wallet Mobile Number', 'e.g. 01012345678', 'inputmode="numeric" dir="ltr"')}${err(p.mobile && !/^01\d{9}$/.test(p.mobile.trim()), 'Enter the 11-digit wallet mobile number, e.g. 01012345678.')}</div>${f('wholder', 'Wallet Holder Name', 'Name registered on the wallet')}</div>`;
      return `<div class="item" id="pay-${p.id}"><div class="item-h"><b>Payout method ${i + 1}${!prim && p.name.trim() ? ': ' + esc(p.name) : ''}</b><span class="tag info">${p.type === 'bank' ? 'Bank Account' : 'E-Wallet'}</span>${prim ? '<span class="tag ok">Primary</span>' : ''}<span class="sp"></span>${!prim ? `<button type="button" class="btn btn-ghost btn-sm" data-act="primary" data-i="${p.id}">Make primary</button>` : ''}<button type="button" class="icon-btn" data-act="rmPay" data-i="${p.id}" aria-label="Remove payout method ${i + 1}">${icon('x', 'ic')}</button></div>
        ${!prim ? `<div class="fld"><label for="p${p.id}name">Payout Method Name</label><input class="inp" id="p${p.id}name" data-pay="${p.id}" data-k="name" value="${esc(p.name)}" placeholder="e.g. POS or Branch Korba"></div>` : ''}${body}</div>`;
    }).join('');
    return `<div class="items">${items || '<div class="empty-line">No payout methods added yet</div>'}</div><div class="row-acts"><button type="button" class="btn btn-outline btn-sm" data-act="addPay" data-t="bank">${icon('plus', 'ic')}Add bank account</button><button type="button" class="btn btn-outline btn-sm" data-act="addPay" data-t="wallet">${icon('plus', 'ic')}Add e-wallet</button></div>`;
  }
  function contractsSection() {
    const req = requiredContracts();
    const reqRows = req.map(r => `<div class="up"><div class="tt"><b>${esc(r.label)}${S.reqContracts[r.label] ? '<span class="tag ok">Uploaded</span>' : ''}</b><span class="m">${esc(r.text)}</span></div><div class="acts">${S.reqContracts[r.label] ? fileChip(S.reqContracts[r.label], 'rmReqC', { l: r.label }) : `<button type="button" class="btn btn-outline btn-sm" data-act="upReqC" data-l="${esc(r.label)}">${icon('upload', 'ic')}Upload</button>`}</div></div>`).join('');
    const opt = S.contracts.map((c, i) => `<div class="up"><div class="tt" style="min-width:220px"><label class="sr-only" for="ct${c.id}">Contract ${i + 1} label</label><input class="inp" id="ct${c.id}" data-con="${c.id}" value="${esc(c.label)}" placeholder="e.g. Kashier Merchant Agreement"></div><div class="acts">${c.file ? fileChip(c.file, 'rmConF', { i: c.id }) : `<button type="button" class="btn btn-outline btn-sm" data-act="upCon" data-i="${c.id}">${icon('upload', 'ic')}Upload</button>`}<button type="button" class="icon-btn" data-act="rmCon" data-i="${c.id}" aria-label="Remove contract ${i + 1}">${icon('x', 'ic')}</button></div></div>`).join('');
    return `${req.length ? `<div class="ups">${reqRows}</div>` : '<div class="note">' + icon('info', 'ic') + '<p>No contract is required for the services chosen so far.</p></div>'}
      <p class="hint" style="margin:0">${req.length ? 'Attach any other contracts already signed with this merchant.' : 'Attach any contracts already signed with this merchant.'} Give each one a label, then upload its file.</p>
      ${opt ? `<div class="ups">${opt}</div>` : '<div class="empty-line">No contracts added yet.</div>'}
      <button type="button" class="btn btn-outline btn-sm" data-act="addCon" style="align-self:flex-start">${icon('plus', 'ic')}Add contract</button>`;
  }
  function checklistHTML({ title = true } = {}) {
    const cl = checklist(), n = cl.filter(i => !i.done).length;
    return `${title ? `<h2 class="sub-h" style="font-size:16px">${n ? `Complete these ${n} to submit the application` : 'Ready to submit'}</h2>` : ''}<ul class="cl">${cl.map(i => `<li class="${i.done ? 'done' : ''}"><span class="ci">${i.done ? icon('tick', 'ic-14', 2.5) : ''}</span>${i.done ? `<span class="lb">${i.label}${i.opt ? ' <span class="opt">(optional)</span>' : ''}</span>` : `<button type="button" class="lb" data-act="goto" data-t="${esc(i.target)}">${i.label}${i.opt ? ' <span class="opt">(optional)</span>' : ''}${i.hint ? `<small>${esc(i.hint)}</small>` : ''}</button>`}</li>`).join('')}</ul>`;
  }

  /* Card options: currencies, advanced operations, notes (FIN-28405). */
  function cardOptions(id) {
    const c = S.svc[id];
    return `<div class="opts">
      <fieldset class="opt-g"><legend>Accepted currencies</legend><div class="opt-l">${CURRENCIES.map(cu => { const lock = c.model === 'PF'; const on = lock ? cu === 'EGP' : c.currencies.includes(cu); return `<label class="cbx ${lock ? 'dis' : ''}"><input type="checkbox" data-act-change="cur" data-id="${esc(id)}" value="${cu}" ${on ? 'checked' : ''} ${lock ? 'disabled' : ''}>${cu}</label>`; }).join('')}</div>${c.model === 'PF' ? '<span class="hint">PF settles in EGP only. Pick PSP for other currencies.</span>' : ''}</fieldset>
      <fieldset class="opt-g"><legend>Advanced operations</legend><div class="opt-l">${OPS[chOf(id)].map(o => `<label class="cbx"><input type="checkbox" data-act-change="op" data-id="${esc(id)}" value="${esc(o)}" ${c.ops.includes(o) ? 'checked' : ''}>${esc(o)}</label>`).join('')}</div></fieldset>
      <div class="fld opt-n"><label for="nt-${esc(id).replace(/\W/g, '')}">Notes <span class="opt">(optional)</span></label><textarea class="inp" id="nt-${esc(id).replace(/\W/g, '')}" data-note="${esc(id)}" placeholder="Any comment about this setup…">${esc(c.notes)}</textarea></div></div>`;
  }
  const optsSummary = id => { const c = S.svc[id]; const cur = c.model === 'PF' ? ['EGP'] : c.currencies; return `${cur.join(', ')} · ${c.ops.length ? c.ops.join(', ') : 'No advanced operations'}${c.notes.trim() ? ' · Note added' : ''}`; };
  const modelSelect = (id, cls = 'sel') => `<select class="${cls}" data-act-change="model" data-id="${esc(id)}" aria-label="Model for ${esc(label(id))}">${['PF', 'PSP'].map(m => `<option value="${m}" ${S.svc[id].model === m ? 'selected' : ''}>${m} - ${chOf(id)}</option>`).join('')}</select>`;
  function bankSelect(id, li, cls = 'sel') {
    const c = S.svc[id], line = c.lines[li], used = c.lines.filter((l, i) => i !== li).map(l => l.bank);
    return `<select class="${cls} ${line.bank ? '' : 'is-empty'}" data-act-change="bank" data-id="${esc(id)}" data-li="${li}" aria-label="Financial institution for ${esc(label(id))}"><option value="">Select institution</option>${BANKS.filter(b => !used.includes(b) || b === line.bank).map(b => `<option ${line.bank === b ? 'selected' : ''}>${b}</option>`).join('')}</select>`;
  }
  const canAddInst = id => multiBank(id) && S.svc[id].lines.every(l => l.bank) && S.svc[id].lines.length < BANKS.length;
  function moneyParts(id, li, t) {
    const line = S.svc[id].lines[li], s = line.rates[t.key] || { rate: '', fee: '' }, v = verdict(id, line, t);
    const w = v.tier === 'manager' || v.tier === 'head', k = `${esc(id)}|${li}|${t.key}`;
    const lid = (id + li + t.key).replace(/\W/g, '');
    return [`<span class="money ${w ? 'warn' : ''}"><input id="r${lid}" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${esc(s.rate)}" data-rate="${k}|rate" aria-label="${esc(label(id))} ${esc(t.label)} fee percent"><span class="u">%</span></span>`,
      `<span class="money ${w ? 'warn' : ''}"><input id="f${lid}" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${esc(s.fee)}" data-rate="${k}|fee" aria-label="${esc(label(id))} ${esc(t.label)} flat fee EGP"><span class="u">EGP</span></span>`];
  }
  const moneyInputs = (id, li, t) => moneyParts(id, li, t).join('');
  const sourceHTML = (id, li) => { const l = S.svc[id].lines[li]; if (l.custom) return `<span class="src">${icon('pencil', 'ic-14')}Custom pricing</span>`; if (l.rule) { const r = l.rule.split('::'); return `<span class="src">${icon('check', 'ic-14')}From pricing rule · ${esc(r[1])}${r[0] ? ' · ' + esc(r[0]) : ''}</span>`; } return ''; };
  function bestRule(id, li) { const used = S.svc[id].lines.filter((l, i) => i !== li).map(l => l.bank); const rs = sortedRules(id).filter(r => !used.includes(r.bank)); return rs[0] || null; }

  /* ---------- Service add / remove ---------- */
  function addService(id) {
    if (S.svc[id]) return;
    S.svc[id] = { model: 'PF', currencies: ['EGP'], ops: [], notes: '', lines: [blankLine()] };
    S.order.push(id); S.order.sort((a, b) => SERVICES.indexOf(a) - SERVICES.indexOf(b));
    log(`added service: ${nmOf(id)} (${chOf(id)})`, 'plus', '', id);
  }
  function removeService(id, { quiet = false } = {}) {
    const snap = JSON.stringify({ c: S.svc[id], just: S.just, terminals: S.terminals, termReq: S.termReq });
    delete S.svc[id]; delete S.cases[id]; S.order = S.order.filter(x => x !== id);
    Object.keys(S.just).forEach(k => { if (k.startsWith(id + '::')) delete S.just[k]; });
    if (!hasCh('POS') && !S.appId) { S.terminals = ''; S.termReq = null; }
    log(`removed service: ${nmOf(id)} (${chOf(id)})`, 'x', '', id);
    if (!quiet) toast(`${label(id)} removed and its values cleared`, () => { const o = JSON.parse(snap); S.svc[id] = o.c; S.order.push(id); S.order.sort((a, b) => SERVICES.indexOf(a) - SERVICES.indexOf(b)); S.just = o.just; S.terminals = o.terminals; S.termReq = o.termReq; rerender(); });
  }

  /* ---------- Read-only view (submitted / canceled) ---------- */
  /* Request a new service on a submitted application (FIN-30790): it becomes a new, independent case; existing cases stay read-only and unchanged. */
  function submitCase(id, fromSetup) {
    if (svcIssues(id).length) { toast('Finish the service setup first'); return false; }
    if (missingFor(id).length) { toast('Finish the documents and contracts this service needs first'); openServiceSetup(id); return false; }
    const go = () => { setupSnap = null; setCase(id, caseRoute(id)); log(`requested a new service: ${label(id)}`, 'send', `${S.cases[id].caseId} · ${caseRoute(id) === 'Waiting Rate Approval' ? 'rates need approval' : 'no approval needed'}`, id); rerender(); toast(`${label(id)} submitted as ${S.cases[id].caseId}`); };
    if (needsApproval().some(f => f.id === id && !rejectedStill(f))) openJustify(go, fromSetup ? () => openServiceSetup(id, setupSteps(id).length) : undefined); else go();
    return false;
  }
  const liveOf = id => (S.cases[id] && S.cases[id].liveSince) || S.liveSince || '';
  const banksOf = id => S.svc[id].lines.map(l => l.bank).filter(Boolean);
  const isBnplId = id => !!(window.UW && UW.BNPL ? UW.BNPL : ['Valu', 'OCTO', 'Souhoola', 'Contact', 'Mogo', 'Tru', 'Forsa']).includes(nmOf(id));
  function trackOf(id) {
    const st = caseStatus(id), fl = flagged().filter(f => f.id === id);
    const reviewed = fl.filter(f => decisionOf(f)).length, approvedN = fl.filter(approvedOk).length;
    if (st === 'Canceled' || st === 'New') return '';
    /* The steps are the case statuses of the Cases module, in order, so the tracker and the status chip always say the same thing. */
    // BNPL services are not sent to a bank: UW Approved is followed by Pending Onboarding Configurations.
    const steps = (fl.length ? ['Submitted', 'Rate Approval'] : ['Submitted']).concat(['Underwriting Review', 'UW Approved'], isBnplId(id) ? [] : ['Sent to Bank'], ['Pending Onboarding Configurations', 'Active']);
    const u = uwStatus(st, S.cases[id] || {}), now = u ? u.text : '';
    // Off the main path: returned to Sales stops at the step it was returned from; rejected by the bank stops at Sent to Bank.
    const r = (S.cases[id] || {}).reject || {}, off = now === 'Pending Sales Action' ? (r.from === 'bank' ? 'Sent to Bank' : r.source === 'approver' && fl.length ? 'Rate Approval' : 'Underwriting Review') : now === 'Rejected by Bank' ? 'Sent to Bank' : '';
    const cur = st === 'Waiting Rate Approval' ? 1 : now === 'Active' ? steps.length : steps.indexOf(off || now);
    const name = (t, k) => k === cur && off ? now : t;
    return `<ol class="track">${steps.map((t, k) => `<li class="${k < cur ? 'done' : k === cur ? (off ? 'now bad' : 'now') : ''}"><span class="d">${k < cur ? icon('tick', 'ic-14', 2.5) : k === cur && off ? icon('xcircle', 'ic-14') : k + 1}</span><b>${esc(name(t, k))}</b><span class="hint">${k === 0 ? esc(S.submittedAt) : t === 'Active' ? esc(liveOf(id)) : t === 'Rate Approval' && k <= cur ? (st === 'Waiting Rate Approval' ? `${approvedN} approved · ${fl.length - reviewed} to review` : 'All rates approved') : ''}</span></li>`).join('')}</ol>`;
  }
  /* Documents a new service needs. Only what the service itself triggers (its channel, or the Bank Misr PSP annex) is asked for, and
     anything already uploaded on the application, for any other service, is reused and never asked for again. */
  function serviceDocs(id) {
    const c = S.svc[id], out = [];
    DOC_RULES.forEach(r => {
      if (!r.channel && !r.bankPsp) return;   // universal documents belong to the application, not to one service
      if (r.entities && !r.entities.includes(S.entity)) return;
      if (r.owners && !r.owners.includes(S.owner)) return;
      if (r.channel && r.channel !== chOf(id)) return;
      if (r.bankPsp && !(c.model === 'PSP' && c.lines.some(l => l.bank === r.bankPsp))) return;
      r.docs.forEach(d => { if (!out.some(x => x.name === d)) out.push({ name: d, rule: r.name }); });
    });
    return out;
  }
  function serviceNeeds(id) {
    const items = serviceDocs(id).map(x => ({ kind: 'doc', name: x.name, rule: x.rule, done: docDone(x.name), file: S.docs[x.name] ? Object.values(S.docs[x.name]).filter(Boolean).join(', ') : '' }));
    if (chOf(id) === 'POS') items.push({ kind: 'store', name: 'Store image', rule: 'POS services', done: !!S.storeImage, file: S.storeImage });
    if (chOf(id) === 'Online') items.push({ kind: 'link', name: 'Website or social media link', rule: 'Online services', done: S.websites.some(x => x.trim() && urlOk(x)), file: S.websites.filter(x => x.trim()).join(', ') });
    return items;
  }
  /* A PF service needs its own signed "<Method> - PF Contract"; one already uploaded (Card on Online and POS share it) is reused. */
  function contractNeeds(id) {
    if (S.svc[id].model !== 'PF') return [];
    const label = `${nmOf(id)} - PF Contract`;
    return [{ kind: 'contract', name: label, rule: `${nmOf(id)} on PF`, done: !!S.reqContracts[label], file: S.reqContracts[label] || '' }];
  }
  const missingFor = id => serviceNeeds(id).concat(contractNeeds(id)).filter(x => !x.done);
  /* Setting up a service after the application was submitted is done in steps, and is added completely or not at all:
     1. Service and rates (the add-service drawer), 2. Documents, 3. Contracts (PF only). Cancelling at any step discards the request. */
  let setupSnap = null;
  function beginSetup() { setupSnap = JSON.stringify({ docs: S.docs, storeImage: S.storeImage, websites: S.websites, reqContracts: S.reqContracts, logN: S.log.length }); }
  function cancelSetup(id) {
    if (id && S.svc[id]) removeService(id, { quiet: true });
    if (setupSnap) { const o = JSON.parse(setupSnap); S.docs = o.docs; S.storeImage = o.storeImage; S.websites = o.websites; S.reqContracts = o.reqContracts; S.log.splice(0, Math.max(0, S.log.length - o.logN)); }
    setupSnap = null; rerender();
  }
  const setupSteps = id => ['Service and rates', 'Documents'].concat(!id || (S.svc[id] && S.svc[id].model === 'PF') ? ['Contracts'] : []);
  function stepperHTML(id, step, interactive) {
    const st = setupSteps(id);
    return `<ol class="wz" style="grid-template-columns:repeat(${st.length},minmax(0,1fr))" aria-label="Setup steps">${st.map((t, k) => { const inner = `<span class="d">${k + 1 < step ? icon('tick', 'ic-14', 2.5) : k + 1}</span><span>${t}</span>`; return `<li class="${k + 1 < step ? 'done' : k + 1 === step ? 'now' : ''}">${interactive ? `<button type="button" data-sd="goto" data-s="${k + 1}">${inner}</button>` : `<span class="wzb">${inner}</span>`}</li>`; }).join('')}</ol>`;
  }
  function openServiceSetup(id, start) {
    let api, linkErr = '', finished = false, step = start || 2;
    const itemHTML = x => `<div class="frow"><div class="fi"><b>${esc(x.name)}</b><span class="muted">Needed for ${esc(x.rule)}</span></div><div class="fa">${x.done ? `<span class="tag ok">${icon('check', 'ic-14')}Already uploaded</span>` : x.kind === 'link' ? `<input class="inp" id="sdLink" dir="ltr" placeholder="www.merchant.com" style="min-width:200px"><button type="button" class="btn btn-outline btn-sm" data-sd="link">Add link</button>` : `<button type="button" class="btn btn-outline btn-sm" data-sd="${x.kind}" data-n="${esc(x.name)}">${icon('upload', 'ic')}Upload</button>`}</div>${x.done && x.file ? `<div class="muted" style="flex-basis:100%;font-size:13px">${esc(x.file)}</div>` : ''}${x.kind === 'link' && !x.done && linkErr ? `<div style="flex-basis:100%"><span class="ferr">${icon('warn', 'ic-14')}${linkErr}</span></div>` : ''}</div>`;
    const draw = () => {
      const last = setupSteps(id).length; if (step > last) step = last;
      const items = step === 2 ? serviceNeeds(id) : contractNeeds(id), miss = items.filter(x => !x.done).length;
      const intro = step === 2
        ? (items.length ? 'Documents already uploaded on this application are reused for every service. Upload only what is still missing for this one.' : `${esc(label(id))} needs no documents beyond the ones already on the application.`)
        : (items.length ? 'Each PF method needs its own signed contract. A contract already uploaded for the same method is reused.' : `${esc(label(id))} needs no contract.`);
      api.setTitle(`Set up ${esc(label(id))}`, esc(S.merchant.name));
      api.body.innerHTML = `${stepperHTML(id, step, true)}<div class="note">${icon('info', 'ic')}<p>${intro}</p></div>${items.length ? `<div class="frows">${items.map(itemHTML).join('')}</div>` : ''}`;
      api.foot.innerHTML = `<button type="button" class="btn btn-ghost" data-sd="cancel">Cancel</button><span class="sp hint">${miss ? `${miss} still missing` : ''}</span><button type="button" class="btn btn-outline" data-sd="back">Back</button><button type="button" class="btn btn-primary" data-sd="${step < last ? 'next' : 'submit'}" ${miss ? 'disabled' : ''}>${step < last ? 'Next' : 'Submit request'}</button>`;
    };
    const goEdit = () => { finished = true; api.close(true); setTimeout(() => V.act && V.act.editSvc && V.act.editSvc({ id, flow: true })); };
    const discard = () => confirmBox({ title: 'Cancel this service request?', body: `${esc(label(id))} is not added, and the documents uploaded in this setup are discarded.`, ok: 'Cancel request', danger: true }).then(ok => { if (ok) { finished = true; api.close(true); cancelSetup(id); } });
    drawer({ size: 'md', title: `Set up ${esc(label(id))}`, sub: esc(S.merchant.name),
      beforeClose() { if (finished) return true; discard(); return false; },
      onClose() { rerender(); },
      render(a) {
        api = a; draw();
        a.body.addEventListener('click', e => {
          const b = e.target.closest('[data-sd]'); if (!b) return; const k = b.dataset.sd;
          if (k === 'goto') { const n = +b.dataset.s; if (n === 1) return goEdit(); step = n; draw(); return; }
          if (k === 'doc') { const f = fake(b.dataset.n) + '.pdf'; S.docs[b.dataset.n] = { File: f }; log(`uploaded document: ${b.dataset.n}`, 'upload', f, id); }
          else if (k === 'store') { S.storeImage = 'storefront.jpg'; log('uploaded Store Image', 'upload', 'storefront.jpg', id); }
          else if (k === 'contract') { const f = fake(b.dataset.n) + '-signed.pdf'; S.reqContracts[b.dataset.n] = f; log(`uploaded contract: ${b.dataset.n}`, 'upload', f, id); }
          else if (k === 'link') { const v = (a.body.querySelector('#sdLink').value || '').trim(); if (!urlOk(v)) { linkErr = 'Enter a valid website or social media link'; draw(); return; } linkErr = ''; S.websites = S.websites.filter(x => x.trim()).concat(v); log('added a website / social media link', 'link', v, id); }
          else return;
          draw();
        });
        a.foot.addEventListener('click', e => {
          const b = e.target.closest('[data-sd]'); if (!b || b.disabled) return; const k = b.dataset.sd;
          if (k === 'cancel') discard();
          else if (k === 'back') { if (step === 2) goEdit(); else { step -= 1; draw(); } }
          else if (k === 'next') { step += 1; draw(); }
          else if (k === 'submit') { finished = true; api.close(true); setTimeout(() => submitCase(id, true)); }
        });
      } });
  }
  /* Who rejected a case and why: the Sales Manager / Head of Sales (a rate) or the Underwriting team. */
  function rejectBox(id) {
    const r = (S.cases[id] || {}).reject || {}, uw = r.source === 'uw';
    return `<div class="rj-box">${icon('xcircle', 'ic-16')}<div><b>Rejected by ${uw ? 'the Underwriting team' : `${esc(r.by)} (${esc(r.role)})`}</b>${r.comment ? `<p>${linkCases(r.comment)}</p>` : ''}<p class="rj-h">${uw ? 'Fix what the Underwriting team asked for, then resubmit this case.' : 'Change the rejected rate, then resubmit this case.'}</p></div></div>`;
  }
  /* The bank is waiting for the merchant (recorded by the Underwriting team): what it asked for. */
  function waitBox(id) {
    const w = (S.cases[id] || {}).waiting; if (!w) return '';
    return `<div class="rj-box wt">${icon('clock', 'ic-16')}<div><b>Action needed: ${esc(w.bank)} is waiting for the merchant</b>${w.comment ? `<p>${esc(w.comment)}</p>` : ''}<p class="rj-h">Get this from the merchant and send it to the Underwriting team.</p></div></div>`;
  }
  /* A row in the profile's case list: ID, service and status. Opening it shows the whole case. */
  function caseRow(id) {
    const st = caseStatus(id), c = S.cases[id] || {}, svc = S.svc[id];
    const miss = draft0 => (draft0 ? missingFor(id) : []);
    const draft = st === 'New', missing = miss(draft), ready = draft && !svcIssues(id).length && !missing.length, rej = st === 'Rejected', cx = st === 'Canceled';
    const note = draft ? (svcIssues(id).length ? `Not submitted yet. ${esc(svcIssues(id)[0])}.` : missing.length ? `Not submitted yet. Still needed: ${missing.map(x => esc(x.name)).join(', ')}.` : 'Not submitted yet. It becomes its own case when you submit it.') : '';
    const view = `<button type="button" class="btn btn-outline btn-sm" data-act="openCase" data-id="${esc(id)}" aria-label="View case ${esc(c.caseId || label(id))}">View case${icon('right', 'ic mirror')}</button>`;
    const acts = draft ? `<button type="button" class="btn btn-outline btn-sm" data-act="editSvc" data-id="${esc(id)}">Edit setup</button><button type="button" class="btn btn-outline-danger btn-sm" data-act="rmSvc" data-id="${esc(id)}">Remove</button>${!svcIssues(id).length ? `<button type="button" class="btn btn-outline btn-sm" data-act="svcDocs" data-id="${esc(id)}">${missing.length ? `Continue setup (${missing.length})` : 'Review setup'}</button>` : ''}<button type="button" class="btn btn-primary btn-sm" data-act="submitCase" data-id="${esc(id)}" ${ready ? '' : 'disabled'}>Submit request</button>`
      : view;   // a submitted case in the list only opens; its actions are inside the case
    return `<div class="crow ${draft ? 'draft' : ''} ${cx ? 'cx' : ''}" id="case-${id.replace(/\W/g, '')}"><div class="crow-m"><div class="crow-t">${c.caseId ? `<span class="cid">${esc(c.caseId)}</span>` : ''}<span class="tag info">${chOf(id)}</span><b>${esc(nmOf(id))}</b>${draft ? '<span class="sc neu">Not submitted</span>' : caseChip(id)}${waitPill(id)}</div>
      ${note ? `<div class="crow-n">${note}</div>` : ''}${rej ? rejectBox(id) : ''}${st === 'Bank Submission' ? waitBox(id) : ''}</div><div class="crow-a">${acts}</div></div>`;
  }
  /* The merchant identity card: a submitted application (sub) or a new one from the CRM lead. */
  const kycOpen = () => S.kyc.some(k => !isPayCase(k) && ['Underwriting Review', 'Rejected'].includes(k.status));
  function profileHead(sub) {
    const initials = S.merchant.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    return `<section class="card prof-h"><span class="prof-av" aria-hidden="true">${esc(initials)}</span>
      ${sub && canEditApp() ? `<div class="prof-acts"><button type="button" class="btn btn-outline prof-edit" data-act="editGeneral" ${kycOpen() ? 'disabled title="A KYC update is already open in Cases"' : ''}>${icon('pencil', 'ic')}Edit</button><button type="button" class="btn btn-outline" data-act="reqSvc">${icon('plus', 'ic')}Request new service</button>${hasCh('POS') ? `<button type="button" class="btn btn-outline" data-act="termNew">${icon('device', 'ic')}Request POS terminals</button>` : ''}</div>` : ''}
      <div class="prof-id"><h2>${esc(S.merchant.name || 'New merchant')}${sub && S.mid ? ` <span class="mid" title="Account MID">${esc(S.mid)}</span>` : ''} ${appChip()}</h2><p>${esc(S.industry)} · ${esc(S.entity)}${S.owner ? ' · ' + esc(S.owner) : ''}</p>
        <div class="prof-meta"><span class="mi">${icon('user', 'ic-14')}<a href="mailto:${esc(S.merchant.email)}">${esc(S.merchant.email)}</a></span><span class="mi" dir="ltr">${esc(S.merchant.phone)}</span>${sub ? `<span class="mi">${icon('link', 'ic-14')}<span>${esc(S.appId)}</span></span><span class="mi">${icon('send', 'ic-14')}<span>Submitted ${esc(S.submittedAt)} by ${esc(S.submittedBy || 'Aya Muhammed')}</span></span>` : ''}</div></div></section>`;
  }
  /* Case detail: everything about one service request in one place, with its own activity log. */
  function caseLogHTML(id) {
    const ts = e => { const d = Date.parse(e.t); return isNaN(d) ? 0 : d; };
    const rows = S.log.map((e, i) => ({ e, i })).filter(x => x.e.id === id || !x.e.id).sort((a, b) => (ts(b.e) - ts(a.e)) || (a.i - b.i)).map(x => x.e);
    return `<ul class="log">${rows.map(e => `<li><span class="li">${icon(e.ic || 'pencil', 'ic-16')}</span><div><div class="t num">${esc(e.t)}</div><div><b>${esc(e.who)}</b> ${esc(e.text)}</div>${e.detail ? `<div class="d">${esc(e.detail)}</div>` : ''}</div></li>`).join('')}</ul>`;
  }
  function reqDetails(id) {
    const r = reqOf(id), svc = S.svc[id], br = svc.bankRates;
    return `<dl class="dl"><dt>Pricing</dt><dd>Rates requested from the bank</dd><dt>Financial institution</dt><dd>${esc(banksOf(id).join(', ') || 'Not chosen')}</dd><dt>Expected monthly volume</dt><dd class="num">${fmtEGP(r.volume)}</dd><dt>Expected orders per month</dt><dd class="num">${fmtNum(r.orders)}</dd><dt>Average ticket size</dt><dd class="num">${fmtEGP(r.ticket)}</dd><dt>Minimum ticket size</dt><dd class="num">${fmtEGP(r.minTicket)}</dd><dt>Maximum ticket size</dt><dd class="num">${fmtEGP(r.maxTicket)}</dd>${br ? `<dt>Bank rates</dt><dd>Received by email, entered on the service by ${esc(br.by)} on ${esc(br.at)}</dd>` : ''}</dl>${br && br.email ? `<div class="frows" style="margin-top:8px"><div class="frow"><div class="fi"><b>Bank's email</b><span class="muted">${esc(br.email)}</span></div><div class="fa"><button type="button" class="btn btn-outline btn-sm" data-act="viewFile" data-f="${esc(br.email)}" data-l="Bank's email">${icon('eye', 'ic')}View</button><button type="button" class="btn btn-outline btn-sm" data-act="dlFile" data-f="${esc(br.email)}">${icon('download', 'ic')}Download</button></div></div></div>` : ''}`;
  }
  let bankDraft = {};
  function bankRatesForm(id) {
    const svc = S.svc[id], can = uwCanAct();
    if (!isUW() || !atBank(id)) return `<p class="case-n">Requested from the bank. Once the case is sent to the bank, the bank replies by email with the rates and Underwriting enters them on the service.</p>`;
    const rows = svc.lines.map((l, li) => tiersFor(id, l).map(t => {
      const k = li + '|' + t.key, v = bankDraft[k] || {}, lid = (li + t.key).replace(/\W/g, '');
      return `<tr><td>${l.bank ? `<div class="hint">${esc(l.bank)}</div>` : ''}${esc(t.label)}</td><td><span class="money"><input id="br${lid}" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${esc(v.rate || '')}" data-br="${k}|rate" ${can ? '' : 'disabled'} aria-label="${esc(t.label)} fee percent offered by the bank"><span class="u">%</span></span></td><td><span class="money"><input id="bf${lid}" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${esc(v.fee || '')}" data-br="${k}|fee" ${can ? '' : 'disabled'} aria-label="${esc(t.label)} flat fee EGP offered by the bank"><span class="u">EGP</span></span></td></tr>`;
    }).join('')).join('');
    return `<p class="case-n">${esc(banksOf(id).join(', ') || 'The bank')} replies by email with the rates. Enter them here: they are saved on the PSP service and the case moves to Pending Onboarding Configurations.</p><div class="rscroll" style="display:block"><table class="rtbl"><thead><tr><th>Rate type</th><th>Rate</th><th>Flat fee</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${can ? `<div class="fld" style="margin-top:12px"><span class="sub-h" style="font-size:13px">Bank's email <span class="muted" style="font-weight:400">(optional)</span></span><div class="frow"><div class="fi"><b>${bankDraft.email ? esc(bankDraft.email) : 'No file attached'}</b><span class="muted">The email with the bank's rates, as .eml, .msg or PDF</span></div><div class="fa"><label class="btn btn-outline btn-sm">${icon('upload', 'ic')}${bankDraft.email ? 'Replace' : 'Attach'}<input type="file" class="sr-only" accept=".eml,.msg,.pdf,.png,.jpg" data-br-email></label></div></div></div>` : ''}
      <p class="hint" data-br-err role="alert"></p>${can ? `<div><button type="button" class="btn btn-primary btn-sm" data-cd="bankRates">${icon('check', 'ic')}Save bank rates</button></div>` : ''}`;
  }
  function saveBankRates(id) {
    const svc = S.svc[id], miss = [];
    svc.lines.forEach((l, li) => tiersFor(id, l).forEach(t => { const v = bankDraft[li + '|' + t.key] || {}; if (!(num(v.rate) > 0) || num(v.fee) === null) miss.push(t.label); }));
    if (miss.length) return `Enter the rate and flat fee for ${miss.length === 1 ? miss[0] : miss.length + ' rate types'}.`;
    svc.lines.forEach((l, li) => { l.rates = {}; tiersFor(id, l).forEach(t => { const v = bankDraft[li + '|' + t.key]; l.rates[t.key] = { rate: String(v.rate), fee: String(v.fee) }; }); l.custom = true; l.rule = null; });
    svc.bankRates = { by: ME.name, at: nowStr(), email: bankDraft.email || '' };
    log(`entered on the service the rates ${banksOf(id).join(', ') || 'the bank'} sent by email`, 'check', svc.lines.map(l => tiersFor(id, l).map(t => `${t.label}: ${rateText(l.rates[t.key])}`).join(' · ')).join(' · '), id);
    setCase(id, 'Bank Submission', { stage: 'config', since: new Date(CLOCK).toISOString() });
    bankDraft = {};
    return '';
  }
  /* Who wrote a rate's justification and when; older saves fall back to the rate request, then to the submission. */
  const justMeta = f => { const m = (S.justMeta || {})[f.key]; if (m) return m; return { by: S.submittedBy || ROLES.sales.name, at: S.submittedAt || '' }; };
  function caseRates(id, inRate) {
    const svc = S.svc[id], fl = flagged().filter(f => f.id === id), past = ['Underwriting Review', 'Bank Submission', 'Live'].includes(caseStatus(id));
    const rows = svc.lines.map(l => tiersFor(id, l).map(t => {
      const sel = l.rates[t.key] || {}, f = fl.find(x => x.key === `${id}::${l.bank}::${t.key}`), d = f && decisionOf(f), p = pubFor(id, l, t);
      const appr = !f ? '<span class="hint">No approval needed</span>'
        : d ? `<span class="sc ${d.decision === 'approved' ? 'ok' : 'bad'}">${d.decision}</span> <span class="hint">${esc(d.by)} (${esc(d.role)})${d.comment ? ' · ' + linkCases(d.comment) : ''}</span>`
        : past ? '<span class="sc ok">approved</span>'
        // the approver of this rate decides it right here, in the case
        : inRate && !hostRO && f.approver === ME.tier && caseStatus(id) === 'Waiting Rate Approval' ? `<span class="cd-ra"><button type="button" class="btn btn-outline-danger btn-sm" data-cd-rej="${esc(f.key)}">Reject</button><button type="button" class="btn btn-outline btn-sm" data-cd-ok="${esc(f.key)}">${icon('tick', 'ic', 2)}Approve</button></span>`
        : `<span class="sc warn">Pending</span> <span class="hint">${f.approver}</span>`;
      // The salesperson's reason for a rate below published, in its own column so the approver reads it next to the rate.
      const why = !f ? '<span class="muted">Not needed</span>' : S.just[f.key] ? `<div class="just"><span class="just-k"><b>${esc(justMeta(f).by)}</b> · ${esc(whenStr(justMeta(f).at))}</span>${esc(S.just[f.key])}</div>` : '<span class="muted">No justification given</span>';
      const gap = f && num(sel.rate) !== null && num(sel.rate) < p.std ? `<div class="hint">${fmtN(p.std - num(sel.rate))}% below published</div>` : '';
      // Underwriting reviews the rate the merchant will be charged, not how it compares with the published rate or who approved it.
      if (isUW()) return `<tr><td>${l.bank ? `<div class="hint">${esc(l.bank)}</div>` : ''}${esc(t.label)}</td><td class="num"><b>${fmtN(sel.rate)}% + ${fmtN(sel.fee)} EGP</b></td></tr>`;
      return `<tr><td>${l.bank ? `<div class="hint">${esc(l.bank)}</div>` : ''}${esc(t.label)}</td><td class="num"><b>${fmtN(sel.rate)}% + ${fmtN(sel.fee)} EGP</b>${gap}</td><td class="num">${pubText(p)}</td><td class="just-c">${why}</td><td>${appr}</td></tr>`;
    }).join('')).join('');
    return `<div class="rscroll" style="display:block"><table class="rtbl ro-svc"><thead><tr><th>Rate type</th><th>${isReq(id) ? 'Bank rate' : 'Requested' + (isUW() ? ' rate' : '')}</th>${isUW() ? '' : '<th>Published</th><th>Justification</th><th>Approval</th>'}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  let caseDr = null;
  /* One case drawer for every case and every role. The application opens it for its own cases; the Cases list opens it for a case of any
     application (openCaseIn). Each role gets only the actions it is allowed, all in the same place: the top row of the drawer.
       Salesperson, Sales Manager, Head of Sales  Cancel Case / Reopen Case; Review and resubmit when the case is returned to Sales
       Rate approvers                             Approve / Reject on their own rates, in Rates and approvals
       Underwriting                               the case status (the Cases module statuses); Approve / Reject on a KYC update in review */
  let ext = null;   // set while the Cases list has a case of another application open in this drawer
  const uwId = id => S.appId + '::' + id;
  /* The case as the Cases module sees it (status, assignee, documents), once it is with Underwriting. */
  function uwCase(id) {
    if (!window.UW || !window.Cases || !S.appId) return null;
    save(); if (!ext) Cases.actAs('appuw');
    try { return UW.get(uwId(id), true); } catch (e) { return null; } finally { if (!ext) Cases.actAs(null); }
  }
  function reloadS() { if (ext && !hostApp) { const s = UW.stateFor(S.appId); if (s) S = Object.assign(blankState(), JSON.parse(JSON.stringify(s))); } else load(); }
  const uwCanAct = () => isUW() && !hostRO && (!ext || ext.canAct);
  /* The case status is a button in the status's colour. It opens the moves allowed from the current status (UW.transitions), each as
     "transition name -> target status", with View workflow under them. A move that returns the case or records a rejection asks why first. */
  const stCls = st => (window.UW && UW.STATUS[st] ? UW.STATUS[st].sc : 'neu');
  const stChip = st => `<span class="sc ${stCls(st)}">${esc(st)}</span>`;
  const statusBtn = (c, disabled) => `<button type="button" class="stbtn ${stCls(c.ustatus)}" data-stbtn aria-haspopup="menu" aria-expanded="false" ${disabled ? 'disabled title="Only the assignee or an Underwriting Manager can change the status"' : ''}>${esc(c.ustatus)}${icon('chevron', 'ic-16')}</button>`;
  function statusMenu(btn, c, run) {
    const ts = UW.transitions(c);
    const html = `<div class="tmenu" role="menu" aria-label="Change the status of ${esc(c.caseId)}">${ts.length ? ts.map((t, i) => `<button type="button" role="menuitem" class="tm-row" data-ti="${i}"><span class="tm-n">${esc(t.name)}</span>${icon('arrowR', 'ic-16 tm-a mirror')}${stChip(t.to)}</button>`).join('') : `<p class="tm-none">${esc(UW.endNote(c))}</p>`}
      <hr class="tm-sep"><button type="button" role="menuitem" class="tm-row tm-plain" data-wf>View workflow</button></div>`;
    popover(btn, html, el => {
      el.addEventListener('keydown', e => { if (e.key === 'Escape') e.stopPropagation(); });
      el.querySelectorAll('[data-ti]').forEach(x => { x.onclick = () => { const t = ts[+x.dataset.ti]; closePop(); const f = UW.stepForm && UW.stepForm(c, t); if (f) stepModal(c, t, f, d => run(t, '', d)); else if (UW.needsComment(t)) moveComment(c, t, cm => run(t, cm)); else run(t, ''); }; });
      el.querySelector('[data-wf]').onclick = () => { closePop(); workflowDrawer(c); };
      const first = el.querySelector('.tm-row'); if (first) first.focus();
    }, { width: 360 });
  }
  function moveComment(c, t, done) {
    const lbl = t.to === 'Rejected by Bank' ? 'Rejection reason' : t.bank === 'missing' ? 'What the bank needs from the merchant' : 'Comment for Sales';
    modal({ title: `${esc(t.name)}?`, sub: `${esc(c.caseId)} moves from ${stChip(c.ustatus)} to ${stChip(t.to)}${t.to === 'Pending Sales Action' ? ' and returns to Sales' : ''}.`,
      body: `<div class="fld"><label for="mvc">${lbl}</label><textarea class="inp" id="mvc" placeholder="${t.to === 'Rejected by Bank' ? 'Why did the bank reject the merchant?' : 'What does Sales need to fix?'}"></textarea><span class="hint">Required. Sales sees it on the case.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-danger" data-y disabled>${esc(t.name)}</button>`,
      bind(api) {
        const x = api.el.querySelector('#mvc'), y = api.el.querySelector('[data-y]');
        x.oninput = () => { y.disabled = !x.value.trim(); };
        api.el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { api.close(); done(x.value.trim()); };
      } });
  }
  /* A bank step records what happened: the fields (and, for Configurations done, the checklist) must be complete before the move. */
  function stepModal(c, t, f, done) {
    const fld = x => `<div class="fld"><label for="sf-${x.k}">${esc(x.l)}${x.opt ? ' <span class="muted">(optional)</span>' : ''}</label>${x.area ? `<textarea class="inp" id="sf-${x.k}" data-sf="${x.k}" placeholder="${esc(x.ph || '')}"></textarea>`
      : `<input class="inp" id="sf-${x.k}" data-sf="${x.k}" type="${x.type || 'text'}" value="${esc(x.def || '')}" placeholder="${esc(x.ph || '')}" ${x.mono ? 'dir="ltr" inputmode="text" autocomplete="off"' : ''} aria-describedby="sf-${x.k}-h">`}${x.hint || x.err ? `<span class="hint" id="sf-${x.k}-h" data-sfh="${x.k}">${esc(x.hint || '')}</span>` : ''}</div>`;
    const checks = f.checks ? `<fieldset class="fld" style="border:0;padding:0;margin:0"><legend style="padding:0;margin-block-end:8px">Checklist <span class="muted">· every item is required</span></legend><div class="opt-l">${f.checks.map((x, i) => `<label class="cbx"><input type="checkbox" data-sc="${i}">${esc(x)}</label>`).join('')}</div></fieldset>` : '';
    modal({ title: `${esc(f.title)}?`, sub: `${esc(c.caseId)} moves from ${stChip(c.ustatus)} to ${stChip(t.to)}.`,
      body: `<div style="display:grid;gap:16px">${checks}${f.fields.map(fld).join('')}</div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-primary" data-y disabled>${esc(t.name)}</button>`,
      bind(api) {
        const el = api.el, y = el.querySelector('[data-y]'), val = k => (el.querySelector(`[data-sf="${k}"]`).value || '').trim();
        const bad = x => !x.opt && (!val(x.k) || (x.re && !new RegExp(x.re).test(val(x.k))));
        const check = () => {
          f.fields.forEach(x => { const h = el.querySelector(`[data-sfh="${x.k}"]`), inp = el.querySelector(`[data-sf="${x.k}"]`), wrong = !!val(x.k) && x.re && !new RegExp(x.re).test(val(x.k));
            inp.setAttribute('aria-invalid', wrong ? 'true' : 'false'); inp.classList.toggle('err', !!wrong); if (h) { h.textContent = wrong ? x.err : (x.hint || ''); h.classList.toggle('err-t', !!wrong); } });
          const allChecked = !f.checks || [...el.querySelectorAll('[data-sc]')].every(b => b.checked);
          y.disabled = !allChecked || f.fields.some(bad);
        };
        el.addEventListener('input', check); el.addEventListener('change', check); check();
        el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { const d = {}; f.fields.forEach(x => { d[x.k] = val(x.k); }); if (d.tid) d.tid = d.tid.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).join(', ');
          if (f.checks) d.checks = f.checks.slice(); api.close(); done(d); };
      } });
  }
  /* What the bank steps recorded on a service case: the submission, the bank approval (MID, TIDs) and the Operations checklist. */
  function bankRecHTML(c) {
    const s = c.bankSent, a = c.bankAnswer, g = c.config; if (!s && !a && !g) return '';
    const day = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
    const when = t => { const d = new Date(t); return isNaN(d) ? String(t || '').split(',')[0] : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); };
    const by = x => `<span class="muted">${esc(x.by)} · ${esc(when(x.at))}</span>`;
    return `<section class="cd-s"><h3 class="sub-h">Bank and onboarding</h3><dl class="dl">
      ${s ? `<dt>Sent to the bank</dt><dd>${esc(day(s.date) || when(s.at))}${s.ref ? ` · Reference <b dir="ltr">${esc(s.ref)}</b>` : ''}<br>${by(s)}${s.note ? `<br>${esc(s.note)}` : ''}</dd>` : ''}
      ${a && a.decision === 'Approved' ? `<dt>Bank approval</dt><dd>${a.ref ? `Reference <b dir="ltr">${esc(a.ref)}</b><br>` : ''}${by(a)}${a.note ? `<br>${esc(a.note)}` : ''}</dd><dt>Bank MID</dt><dd dir="ltr" style="text-align:start">${esc(a.mid || '—')}</dd><dt>${String(a.tid || '').indexOf(',') > -1 ? 'TIDs' : 'TID'}</dt><dd dir="ltr" style="text-align:start">${esc(a.tid || '—')}</dd>` : ''}
      ${g ? `<dt>Configurations</dt><dd><ul style="margin:0;padding-inline-start:18px">${(g.checks || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${by(g)}${g.note ? `<br>${esc(g.note)}` : ''}</dd>` : ''}</dl></section>`;
  }
  /* The whole workflow: every status and the moves out of it, the current one marked. */
  function workflowDrawer(c) {
    const f = UW.flowOf(c);
    drawer({ title: 'Case workflow', sub: esc(c.type === 'service' ? 'Service activation request' : c.caseType) + ' · ' + esc(c.caseId), render(api) {
      api.body.innerHTML = `<ol class="wf">${Object.keys(f).map(st => `<li class="${st === c.ustatus ? 'now' : ''}"><div class="wf-h">${stChip(st)}${st === c.ustatus ? '<span class="hint">Current status</span>' : ''}</div>
        ${f[st].length ? `<ul>${f[st].map(([n, to]) => `<li><span>${esc(n)}</span>${icon('arrowR', 'ic-16 mirror')}${stChip(to)}</li>`).join('')}</ul>` : `<p class="hint wf-end">${esc(UW.endNote({ ustatus: st, type: c.type, id: '' }) || '')}</p>`}</li>`).join('')}</ol>`;
    } });
  }
  /* Approve / Reject for a case in Underwriting Review, in the drawer's top row (the same moves as in the status menu). */
  const UW_OK = { name: 'Approve', to: 'UW Approved', bank: '' }, UW_REJ = { name: 'Reject', to: 'Pending Sales Action', bank: '' };
  const uwDecide = off => `<button type="button" class="btn btn-outline-danger btn-sm" data-cd-uwrej ${off ? 'disabled' : ''}>Reject</button><button type="button" class="btn btn-primary btn-sm" data-cd-uwok ${off ? 'disabled' : ''}>${icon('tick', 'ic', 2)}Approve</button>`;
  /* A move from the application's drawer: the Cases module records it, then the drawer shows the case again. */
  function uwMove(id, t, comment, data) {
    if (!ext) Cases.actAs('appuw');
    const c = UW.get(uwId(id), true), ok = c && UW.transition(c, t, comment, data);
    if (!ext) Cases.actAs(null);
    if (ok) { reloadS(); toast(`${c.caseId}: ${t.name}. Now ${t.to}.`); }
    rerender();
  }
  /* The files and links Underwriting checks, as the Cases module lists them. */
  function uwDocs(uc) {
    const items = UW.progress(uc).list.filter(x => (x.list && x.list.length) || (x.links && x.links.length)); if (!items.length) return '';
    const href = u => /^https?:\/\//i.test(u) ? u : 'https://' + u;
    return `<section class="cd-s"><h3 class="sub-h">Documents and links</h3><div class="frows">${items.map(x => (x.list || []).map(f => `<div class="frow"><div class="fi"><b>${esc(x.label)}</b><span class="muted">${esc(f)}</span></div><div class="fa"><button type="button" class="btn btn-outline btn-sm" data-cd-view="${esc(f)}" data-l="${esc(x.label)}">${icon('eye', 'ic')}View</button><button type="button" class="btn btn-outline btn-sm" data-cd-dl="${esc(f)}">${icon('download', 'ic')}Download</button></div></div>`).join('')
      + (x.links || []).map(u => `<div class="frow"><div class="fi"><b>${esc(x.label)}</b><span class="muted">${esc(u)}</span></div><div class="fa"><a class="btn btn-outline btn-sm" href="${esc(href(u))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(u)} in a new tab">Open${icon('ext', 'ic')}</a></div></div>`).join('')).join('')}</div></section>`;
  }
  function bindUw(b, id) {
    const ok = b.querySelector('[data-cd-uwok]'); if (ok) ok.onclick = () => uwMove(id, UW_OK, '');
    const rj = b.querySelector('[data-cd-uwrej]'); if (rj) rj.onclick = () => { const c = UW.get(uwId(id), true); if (c) moveComment(c, Object.assign({}, UW_REJ, { name: 'Reject' }), cm => uwMove(id, UW_REJ, cm)); };
    const sb = b.querySelector('[data-stbtn]'); if (sb) sb.onclick = () => { const c = UW.get(uwId(id), true); if (c) statusMenu(sb, c, (t, cm, d) => uwMove(id, t, cm, d)); };
    const as = b.querySelector('[data-cd-assign]'); if (as) as.onchange = () => { const c = UW.get(uwId(id), true); if (c && UW.assign(c, as.value)) toast('Reassigned to ' + as.value); rerender(); };
    b.querySelectorAll('[data-cd-view]').forEach(x => { x.onclick = () => drawer({ size: 'xl', title: esc(x.dataset.l), sub: esc(x.dataset.cdView), render(api) { api.body.innerHTML = `<div class="fprev fprev-lg">${icon('doc', 'ic-24')}<b>${esc(x.dataset.cdView)}</b><span class="hint">Preview of the uploaded file. The prototype does not store real files.</span></div>`; } }); });
    b.querySelectorAll('[data-cd-dl]').forEach(x => { x.onclick = () => toast('Downloading ' + x.dataset.cdDl); });
  }
  /* The Cases list opens a case of any application in this same drawer: the application's saved state is loaded for the time the drawer is
     open, every change is written back to that application, and the page's own state comes back when the drawer closes. */
  function openCaseIn(st, lid, o) {
    o = o || {}; if (ext || !st) return false;
    const prev = { S, ME };
    S = Object.assign(blankState(), JSON.parse(JSON.stringify(st))); ME = ROLES[o.role] || ROLES.uw;
    const isKyc = (S.kyc || []).some(k => k.key === lid), isUpd = (S.updates || []).some(u => u.key === lid), isTerm = (S.terms || []).some(t => t.key === lid);
    if (!isKyc && !isUpd && !isTerm && !S.svc[lid]) { S = prev.S; ME = prev.ME; return false; }
    ext = { canAct: o.canAct !== false, done() { S = prev.S; ME = prev.ME; ext = null; if (o.onClose) o.onClose(); } };
    if (isTerm) openTermCase(termByKey(lid)); else if (isKyc) openKycCase(kycById(lid)); else if (isUpd) openUpdCase(updById(lid)); else openCase(lid);
    return true;
  }
  const closedDr = () => { caseDr = null; if (ext) ext.done(); };
  /* Opened from the Cases list, the case links to its full application (same role, view only for an agent who can't act on it). */
  const appUrl = () => `${SAD}application.html?app=${encodeURIComponent(S.appId)}&as=${encodeURIComponent(ME.key)}${ext && !ext.canAct ? '&ro=1' : ''}`;
  /* The Application row of a case drawer always leads to the application: from another page it opens it; on the application itself it closes the drawer and shows the application. */
  const appLink = () => { const t = `${esc(S.appId)} · ${esc(S.merchant.name)}${icon('right', 'ic-14 mirror')}`;
    return ext ? `<a class="link-btn" style="padding:0" href="${esc(appUrl())}">${t}</a>` : `<button type="button" class="link-btn app-nav" style="padding:0" data-act="appNav">${t}</button>`; };
  function openCase(id) {
    const draw = () => {
      if (!S.svc[id]) { caseDr.api.close(true); return; }
      const st = caseStatus(id), c = S.cases[id] || {}, svc = S.svc[id], banks = banksOf(id), uc = uwCase(id), uwAct = isUW() && uc;
      const canPick = ext && window.Cases && Cases.user().canReassign;
      const note = st === 'Canceled' ? `Canceled. View only.${c.cancelComment ? ' Comment: ' + esc(c.cancelComment) : ''}`
        : st === 'Live' ? `The merchant went live with this service on ${esc(liveOf(id))}. View only.`
        : st === 'Waiting Rate Approval' ? `Waiting for the ${esc((c.approvers && c.approvers.length ? c.approvers : tiersOf(id)).join(' and the '))} to approve the rates. Once every rate is approved, this case moves to Underwriting Review. If a rate is rejected, it comes back to the salesperson.`
        : st === 'Rejected' ? 'Returned to the salesperson.' : uwAct && uc.ustatus === 'Pending Onboarding Configurations' ? (ME.key === 'ops' && uwCanAct() ? 'The bank approved. Set up the merchant, then mark the configurations done.' : 'With Operations. They set up the merchant and mark the configurations done.') : uwAct && uwCanAct() ? 'With Underwriting. Change the status as the case moves on.' : `Submitted on ${esc(S.submittedAt)}. View only.`;
      const allBtn = mineSvc(id) && myRates(id).length > 1 ? `<button type="button" class="btn btn-primary btn-sm" data-cd="sall">${icon('tick', 'ic', 2)}Approve all my rates (${myRates(id).length})</button>` : '';
      const act = st === 'Live' || isUW() ? (uwAct && uc.ustatus === 'Underwriting Review' ? uwDecide(!uwCanAct()) : '') : allBtn ? allBtn : st === 'Canceled' ? `<button type="button" class="btn btn-outline btn-sm" data-cd="reopen">${icon('arrows', 'ic')}Reopen Case</button>` : `<button type="button" class="btn btn-outline-danger btn-sm" data-cd="cancel">Cancel Case</button>`;
      caseDr.api.setTitle(`${esc(label(id))}`, `${esc(c.caseId || '')} · ${esc(S.merchant.name)}`);
      caseDr.api.body.innerHTML = `<div class="cd-top"><div class="cd-st">${uwAct ? statusBtn(uc, !uwCanAct()) : caseChip(id)}<span class="cid">${esc(c.caseId || '')}</span><span class="tag info">${chOf(id)}</span><span class="sp"></span>${act}${uwAct && ME.key !== 'ops' && EXPORT_FROM.includes(uc.ustatus) && !isBnplId(id) ? `<button type="button" class="btn btn-outline btn-sm" data-cd="export">${icon('download', 'ic')}Export data sheet</button>` : ''}</div><p class="case-n">${note}</p>${st === 'Bank Submission' ? waitBox(id) : ''}${st === 'Rejected' ? rejectBox(id) + (isUW() ? '' : '<div><button type="button" class="btn btn-primary btn-sm" data-cd="fix">Review and resubmit</button></div>') : ''}</div>
        <div class="cd-tabs" role="tablist" aria-label="Case sections"><button type="button" role="tab" aria-selected="${caseDr.tab === 'details'}" data-cdt="details">Details</button>${extraTabs(id, caseDr.tab)}<button type="button" role="tab" aria-selected="${caseDr.tab === 'log'}" data-cdt="log">Activity log<span class="c">${S.log.filter(e => e.id === id || !e.id).length}</span></button></div>
        ${caseDr.tab === 'cm' ? extraBody(id, caseDr.tab) : caseDr.tab === 'log' ? `<section class="cd-s">${caseLogHTML(id)}</section>` : `${trackOf(id) ? `<section class="cd-s"><h3 class="sub-h">Progress</h3>${trackOf(id)}</section>` : ''}
        ${bankRecHTML(c)}<section class="cd-s"><h3 class="sub-h">Service details</h3><dl class="dl"><dt>Case ID</dt><dd>${esc(c.caseId || '')}</dd><dt>Service</dt><dd>${esc(nmOf(id))} · ${esc(SVC_HINT[nmOf(id)])}</dd><dt>Channel</dt><dd>${chOf(id)}</dd><dt>Model</dt><dd>${esc(svc.model)}</dd>
          ${needsBank(id) ? `<dt>Financial institution</dt><dd>${banks.length ? banks.map(esc).join(', ') : 'Not chosen'}</dd>` : ''}
          ${isInst(id) ? `<dt>Installment plans</dt><dd>${svc.lines.filter(l => l.bank).map(l => `${esc(l.bank)}: ${esc(plansLine(l))}`).join('<br>') || 'Not chosen'}</dd>` : ''}${isCard(id) ? `<dt>Currencies and operations</dt><dd>${esc(optsSummary(id))}</dd>` : ''}${svc.notes && svc.notes.trim() ? `<dt>Notes</dt><dd>${esc(svc.notes)}</dd>` : ''}
          ${isApprover() && waitHours(id) != null ? `<dt>Waiting time</dt><dd>${fmtWait(waitHours(id))} in ${esc((uwStatus(st, c) || {}).text || st)}${isLate(id) ? ' · <b class="late-t">Late</b>' : ''}</dd>` : ''}<dt>Submitted</dt><dd>${esc(S.submittedAt)} by ${esc(S.submittedBy || 'Aya Muhammed')}</dd><dt>Application</dt><dd>${appLink()}</dd>${S.submitComment ? `<dt>Submit comment</dt><dd>${esc(S.submitComment)}</dd>` : ''}
          ${uc ? `<dt>Assigned to</dt><dd>${canPick ? `<select class="sel" data-cd-assign aria-label="Assigned to" style="max-width:240px">${Cases.TEAM.map(n => `<option ${n === uc.assignee ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>` : esc(uc.assignee || 'Not assigned')}</dd>` : ''}</dl></section>
        ${isReq(id) ? `<section class="cd-s"><h3 class="sub-h">Rate request</h3>${reqDetails(id)}</section>` : ''}<section class="cd-s"><h3 class="sub-h">${isReq(id) ? 'Bank rates' : isUW() ? 'Requested rates' : 'Rates and approvals'}</h3>${reqOpen(id) ? bankRatesForm(id) : caseRates(id, st === 'Waiting Rate Approval')}</section>`}`;
      caseDr.api.body.querySelectorAll('[data-cdt]').forEach(t => { t.onclick = () => { caseDr.tab = t.dataset.cdt; draw(); caseDr.api.body.scrollTop = 0; }; });
      const b = caseDr.api.body;
      const cb = b.querySelector('[data-cd=cancel]'), rb = b.querySelector('[data-cd=reopen]');
      if (cb) cb.onclick = () => openCancel(id); if (rb) rb.onclick = () => openReopen(id);
      const xb = b.querySelector('[data-cd=export]'); if (xb) xb.onclick = () => exportSheet(id);
      const sa = b.querySelector('[data-cd=sall]'); if (sa) sa.onclick = () => { const l = myRates(id); l.forEach(f => decide(f, 'approved')); rerender(); toast(`${l.length} rates approved`); };
      b.querySelectorAll('[data-cd-ok]').forEach(x => { x.onclick = () => { const f = flagged().find(y => y.key === x.dataset.cdOk); if (f) { decide(f, 'approved'); rerender(); toast(`Rate approved: ${label(f.id)}`); } }; });
      b.querySelectorAll('[data-cd-rej]').forEach(x => { x.onclick = () => { const f = flagged().find(y => y.key === x.dataset.cdRej); if (f) openReject(f); }; });
      const fb = b.querySelector('[data-cd=fix]'); if (fb) fb.onclick = () => { caseDr.api.close(true); S.fixing = true; rerender(); scrollTo(0, 0); };
      b.querySelectorAll('[data-br]').forEach(x => { x.oninput = () => { const [li, key, part] = x.dataset.br.split('|'), k = li + '|' + key; bankDraft[k] = bankDraft[k] || {}; bankDraft[k][part] = x.value.replace(',', '.'); }; });
      const em = b.querySelector('[data-br-email]'); if (em) em.onchange = () => { if (em.files[0]) { bankDraft.email = em.files[0].name; draw(); } };
      const sb = b.querySelector('[data-cd=bankRates]'); if (sb) sb.onclick = () => { const err = saveBankRates(id); if (err) { b.querySelector('[data-br-err]').textContent = err; return; } save(); rerender(); toast(`${c.caseId}: bank rates saved on the service. Now Pending Onboarding Configurations.`); };
      if (uc) bindUw(b, id);
    };
    bankDraft = {};
    caseDr = { draw, tab: 'details' };
    drawer({ size: 'case', title: esc(label(id)), sub: '', onClose: closedDr, render(api) { caseDr.api = api; draw(); } });
  }
  /* KYC cases: an edit of the merchant's general information is not applied directly. It becomes a case for the Underwriting team,
     related to the merchant KYC, and is applied only when Underwriting approves it. */
  function kycChanges(P) {
    const ch = [], add = (label, from, to) => { if (String(from) !== String(to)) ch.push({ label, from: String(from) || 'Not set', to: String(to) || 'Not set' }); };
    add('Business name', S.merchant.name, P.name); add('Contact email', S.merchant.email, P.email); add('Contact phone', S.merchant.phone, P.phone);
    add('Industry', S.industry, P.industry); add('Owner nationality', S.owner || 'Not set', P.owner || 'Not set');
    add('Website / social media', S.websites.filter(Boolean).join(', '), P.websites.join(', ')); add('Store image', S.storeImage, P.storeImage);
    const full = p => (p.name ? p.name + ': ' : '') + (p.type === 'bank' ? `Bank account · ${p.bank} · ${p.branch} · ${p.holder} · ${p.acct}` : `E-wallet · ${p.provider} · ${p.mobile} · ${p.wholder}`);
    const old = new Map(S.payouts.map(p => [p.id, p])), nw = new Map(P.payouts.map(p => [p.id, p]));
    P.payouts.forEach(p => { const o = old.get(p.id); if (!o) ch.push({ label: 'Payout method added', from: 'None', to: full(p) }); else if (full(o) !== full(p)) ch.push({ label: 'Payout method changed', from: full(o), to: full(p) }); });
    S.payouts.forEach(o => { if (!nw.has(o.id)) ch.push({ label: 'Payout method removed', from: full(o), to: 'None' }); });
    if (P.legal) LEGAL_KEYS.forEach(k => add(k === 'ownerIdNo' ? idLabel({ owner: P.owner }) : LEGAL_LBL[k], LG()[k] || '', P.legal[k] || ''));
    if (P.primary !== S.primary) { const a = old.get(S.primary), b = nw.get(P.primary); ch.push({ label: 'Primary payout method', from: a ? full(a) : 'None', to: b ? full(b) : 'None' }); }
    return ch;
  }
  const kycTitle = k => isPayCase(k) ? 'Add payout method' : 'Change KYB/KYC';
  const kycById = key => S.kyc.find(k => k.key === key);
  const kycChip = k => chipOf(k.status, k);
  const kycWaitH = k => k.status === 'Underwriting Review' && k.since ? Math.max(0, (CLOCK - Date.parse(k.since)) / 36e5) : null;
  const kycPill = k => { const h = kycWaitH(k); return isApprover() && h != null ? `<span class="wait ${h > WAIT_SLA['Underwriting Review'] ? 'late' : ''}">${icon('clock', 'ic-14')}${fmtWait(h)}${h > WAIT_SLA['Underwriting Review'] ? ' · Late' : ''}</span>` : ''; };
  function applyKyc(k) {
    const P = k.proposed;
    S.merchant.name = P.name; S.merchant.email = P.email; S.merchant.phone = P.phone; S.industry = P.industry; S.owner = P.owner;
    S.websites = P.websites.length ? P.websites.slice() : ['']; S.storeImage = P.storeImage; S.payouts = P.payouts.map(p => Object.assign({}, p)); S.primary = P.primary; S.nextPayout = Math.max(S.nextPayout, P.nextPayout);
    if (P.legal) { S.legal = Object.assign({}, LG(), P.legal); S.legalSrc = {}; }
  }
  // Operations works the case drawer the way Underwriting does; the Cases module offers it only Configurations done.
  const isUW = () => ME.key === 'uw' || ME.key === 'ops';
  /* Underwriting reviews and decides (status, approve, reject) but never edits the application's data or its active services. */
  const canEditApp = () => !isUW() && !hostRO;
  function kycApprove(k) { if (!k.isNew && k.proposed) applyKyc(k); k.status = 'Approved'; k.decision = { by: ME.name, at: nowStr() }; k.since = new Date(CLOCK).toISOString(); log('approved the KYC update', 'check', 'The changes are now on the application', k.key); if (isPayCase(k) && S.payouts.length && !PC()) { sendPayoutLink(false, 'System'); toast(`${k.caseId} approved. The payout confirmation link was sent to the merchant.`); } else toast(`${k.caseId} approved. The changes are applied.`); }
  function kycReject(k) {
    modal({ title: 'Reject this KYC update?', sub: `${esc(k.caseId)} · ${k.changes.length} requested change${k.changes.length === 1 ? '' : 's'}.`,
      body: `<div class="fld"><label for="krc">Decision comment</label><textarea class="inp" id="krc" placeholder="What does the salesperson need to fix?"></textarea><span class="hint">The salesperson sees this when the case comes back to them.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-danger" data-y disabled>Reject</button>`,
      bind(api) {
        const t = api.el.querySelector('#krc'), y = api.el.querySelector('[data-y]');
        t.oninput = () => { y.disabled = !t.value.trim(); };
        api.el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { const c = t.value.trim(); k.status = 'Rejected'; k.reject = { source: 'uw', by: ME.name, role: 'Underwriting', comment: c, at: nowStr() }; k.since = new Date(CLOCK).toISOString(); log('rejected the KYC update', 'xcircle', c, k.key); api.close(); rerender(); toast(`${k.caseId} rejected`); };
      } });
  }
  function kycCancel(k) {
    confirmBox({ title: 'Cancel this KYC update?', body: `${esc(k.caseId)} is canceled and none of its changes are applied.`, ok: 'Cancel update', danger: true }).then(ok => { if (!ok) return; k.status = 'Canceled'; log('canceled the KYC update', 'x', '', k.key); rerender(); toast(`${k.caseId} canceled`); });
  }
  function kycRejectBox(k) {
    const r = k.reject || {};
    return `<div class="rj-box">${icon('xcircle', 'ic-16')}<div><b>Rejected by the Underwriting team</b>${r.comment ? `<p>${linkCases(r.comment)}</p>` : ''}<p class="rj-h">Edit the details and resubmit, or cancel the update.</p></div></div>`;
  }
  /* POS terminals are not part of a POS method. They are requested on their own and follow their own flow as a separate type of case,
     reviewed by the Underwriting team. They are required when a POS method is requested for the first time on the application. */
  const TERM_TYPES = ['Smart POS', 'Mobile POS (mPOS)', 'Countertop POS'];
  const TERM_ACTIVE = ['Pending Review', 'Approved'];
  const termByKey = key => S.terms.find(t => t.key === key);
  const stagedTerm = () => S.termReq || (/^\d+$/.test(String(S.terminals).trim()) && +S.terminals >= 1 ? { qty: +S.terminals, type: '', note: '' } : null);
  const hasTermCase = () => S.terms.some(t => TERM_ACTIVE.includes(t.status));
  const needTermStep = id => chOf(id) === 'POS' && !hasTermCase();
  const termTotal = () => S.terms.filter(t => TERM_ACTIVE.includes(t.status)).reduce((n, t) => n + t.qty, 0);
  /* The same status names as every other case: Underwriting Review, UW Approved, Pending Sales Action. */
  const TERM_SHOW = { 'Pending Review': ['Underwriting Review', 'warn'], Approved: ['UW Approved', 'ok'], Rejected: ['Pending Sales Action', 'warn'], Canceled: ['Canceled', 'neu'] };
  const termChip = t => { const v = TERM_SHOW[t.status] || [t.status, 'neu']; return `<span class="sc ${v[1]}">${esc(v[0])}</span>`; };
  const termName = t => `POS terminals · ${t.qty}`;
  function createTermCase(req) {
    const n = S.terms.reduce((m, x) => Math.max(m, x.n), 0) + 1;
    const t = { n, key: 'term:' + n, caseId: 'CASE-' + String(S.nextCase++).padStart(3, '0'), status: 'Pending Review', qty: req.qty, type: req.type || '', locations: locsOf(req), note: req.note || '', by: ME.name, role: ME.role, at: nowStr(), since: new Date(CLOCK).toISOString() };
    S.terms.push(t); log(`requested ${t.qty} POS terminal${t.qty === 1 ? '' : 's'}`, 'device', [t.type].concat(locsOf(t), [t.note]).filter(Boolean).join(' · '), t.key);
    return t;
  }
  function flushTermReq() { const r = stagedTerm(); if (r && !hasTermCase()) createTermCase(r); S.termReq = null; S.terminals = ''; }
  /* The request form: number of terminals (required), terminal type, notes. */
  const locsOf = r => (r && r.locations ? r.locations : r && r.location ? [r.location] : []).filter(x => String(x || '').trim());
  /* A location is an address, or a Google Maps link (google.com/maps, maps.google.com, maps.app.goo.gl, goo.gl/maps), which then opens the map. */
  const MAP_RE = /^(https?:\/\/)?((www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)([\/?#]|$)/i;
  const isMapLink = x => MAP_RE.test(String(x || '').trim());
  const looksLikeUrl = x => /^(https?:\/\/|www\.)/i.test(String(x || '').trim());
  const mapHref = x => { const v = String(x).trim(); return /^https?:\/\//i.test(v) ? v : 'https://' + v; };
  const locHTML = x => isMapLink(x) ? `<a class="maplink" href="${esc(mapHref(x))}" target="_blank" rel="noopener noreferrer" title="${esc(String(x).trim())}">${icon('pin', 'ic-14')}Open in Google Maps${icon('ext', 'ic-14')}</a>` : esc(x);
  const badLocs = r => locsOf(r).filter(x => looksLikeUrl(x) && !isMapLink(x));
  const termFormHTML = (r, err, locErr) => `<div class="fld"><label for="tmQty">Number of terminals</label><input class="inp ${err ? 'err' : ''}" id="tmQty" data-tm="qty" inputmode="numeric" value="${esc(r.qty || '')}" placeholder="e.g. 2"><span class="hint">Whole number, 1 or more.</span>${err ? `<span class="ferr">${icon('warn', 'ic-14')}${err}</span>` : ''}</div>
    <div class="fld"><label for="tmType">Terminal type <span class="opt">(optional)</span></label><select class="sel ${r.type ? '' : 'is-empty'}" id="tmType" data-tm="type"><option value="">Select terminal type</option>${TERM_TYPES.map(x => `<option ${r.type === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
    <div class="fld"><span class="lbl" id="tmLocL">Locations <span class="opt">(optional)</span></span><span class="hint" style="margin-top:-4px">Where the terminals will be used or delivered: an address, or a Google Maps link. Add one per branch if needed.</span>
      ${(r.locations && r.locations.length ? r.locations : ['']).map((x, i) => `<div class="eweb"><label class="sr-only" for="tmLoc${i}">Location ${i + 1}</label><input class="inp" id="tmLoc${i}" data-tm="loc:${i}" value="${esc(x)}" placeholder="Address, or paste a Google Maps link">${(r.locations || []).length > 1 ? `<button type="button" class="icon-btn" data-tmloc="rm" data-i="${i}" aria-label="Remove location ${i + 1}">${icon('x', 'ic')}</button>` : ''}</div>`).join('')}
      ${locErr ? `<span class="ferr">${icon('warn', 'ic-14')}${locErr}</span>` : ''}<button type="button" class="link-btn" data-tmloc="add" style="align-self:flex-start">${icon('plus', 'ic')}Add another location</button></div>
    <div class="fld"><label for="tmNote">Notes <span class="opt">(optional)</span></label><textarea class="inp" id="tmNote" data-tm="note" placeholder="Anything Underwriting should know">${esc(r.note || '')}</textarea></div>`;
  const termReqOk = r => /^\d+$/.test(String(r.qty).trim()) && +r.qty >= 1;
  function openTermsRequest({ title, existing, label: btn, save }) {
    const R = { qty: existing ? existing.qty : '', type: existing ? existing.type || '' : '', locations: existing ? locsOf(existing).slice() : [], note: existing ? existing.note || '' : '' }; let api, tried = false;
    const draw = () => {
      api.body.innerHTML = `<div class="note">${icon('info', 'ic')}<p>Terminals are not part of the POS method. They are reviewed by the Underwriting team as a separate case, with their own status.</p></div>${termFormHTML(R, tried && !termReqOk(R) ? 'Enter the number of terminals (1 or more)' : '', tried && badLocs(R).length ? 'A link must be a Google Maps link. Otherwise, type the address.' : '')}`;
      api.foot.innerHTML = `<span class="sp"></span><button type="button" class="btn btn-outline" data-tm="cancel">Cancel</button><button type="button" class="btn btn-primary" data-tm="save">${btn}</button>`;
      api.foot.querySelector('[data-tm=cancel]').onclick = () => api.close();
      api.foot.querySelector('[data-tm=save]').onclick = () => { tried = true; if (!termReqOk(R) || badLocs(R).length) { draw(); return; } api.close(true); save({ qty: +R.qty, type: R.type, locations: locsOf(R).map(x => String(x).trim()), note: String(R.note || '').trim() }); };
    };
    drawer({ size: 'md', title, sub: esc(S.merchant.name),
      render(a) {
        api = a; draw();
        a.body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.tm; if (!k || e.target.tagName === 'SELECT') return; if (k.indexOf('loc:') === 0) { if (!R.locations.length) R.locations = ['']; R.locations[+k.slice(4)] = e.target.value; } else R[k] = e.target.value; });
        a.body.addEventListener('click', e => { const b = e.target.closest('[data-tmloc]'); if (!b) return; if (!R.locations.length) R.locations = ['']; if (b.dataset.tmloc === 'add') R.locations.push(''); else R.locations.splice(+b.dataset.i, 1); draw(); const n = a.body.querySelector(`#tmLoc${b.dataset.tmloc === 'add' ? R.locations.length - 1 : 0}`); n && n.focus(); });
        a.body.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.tm; if (k && e.target.tagName === 'SELECT') { R[k] = e.target.value; draw(); } });
      } });
  }
  /* In the application form (before the first submission): the staged request, required once a POS method is chosen. */
  function termsBlock() {
    if (!hasCh('POS') || hasTermCase()) return '';
    const r = stagedTerm();
    return `<div class="tblock ${r ? '' : 'miss'}" id="term"><div class="tb-t"><b>POS terminals</b><span class="tag ${r ? 'ok' : 'req'}">${r ? 'Requested' : 'Required'}</span></div>
      <p>${r ? `${r.qty} terminal${r.qty === 1 ? '' : 's'}${r.type ? ' · ' + esc(r.type) : ''}${locsOf(r).length ? ' · ' + locsOf(r).length + ' location' + (locsOf(r).length === 1 ? '' : 's') : ''}. They become their own case when the application is submitted.` : 'Terminals are requested separately from the POS methods. Request them to continue.'}</p>
      <div class="fa">${r ? `<button type="button" class="btn btn-outline btn-sm" data-act="termReq">Change</button><button type="button" class="btn btn-ghost btn-sm" data-act="termRm">Remove</button>` : `<button type="button" class="btn btn-primary btn-sm" data-act="termReq">${icon('plus', 'ic')}Request terminals</button>`}</div></div>`;
  }
  const termRejectBox = t => { const r = t.reject || {}; return `<div class="rj-box">${icon('xcircle', 'ic-16')}<div><b>Rejected by the Underwriting team</b>${r.comment ? `<p>${esc(r.comment)}</p>` : ''}<p class="rj-h">Change the request and resubmit, or cancel it.</p></div></div>`; };
  function termRow(t) {
    const uw = isUW(), rej = t.status === 'Rejected';
    const view = `<button type="button" class="btn btn-outline btn-sm" data-act="openTerm" data-id="${esc(t.key)}">View case${icon('right', 'ic mirror')}</button>`;
    const acts = rej && !uw ? `<button type="button" class="btn btn-primary btn-sm" data-act="termFix" data-id="${esc(t.key)}">Edit and resubmit</button>${view}` : view;
    return `<div class="crow ${t.status === 'Canceled' ? 'cx' : ''}"><div class="crow-m"><div class="crow-t"><span class="cid">${esc(t.caseId)}</span><span class="tag info">TERMINALS</span><b>${esc(termName(t))}</b>${termChip(t)}</div>${rej ? termRejectBox(t) : ''}</div><div class="crow-a">${acts}</div></div>`;
  }
  function termApprove(t) { t.status = 'Approved'; t.decision = { by: ME.name, at: nowStr() }; t.since = new Date(CLOCK).toISOString(); log('approved the terminals request', 'check', `${t.qty} terminal${t.qty === 1 ? '' : 's'} will be prepared for delivery`, t.key); toast(`${t.caseId} approved`); }
  function termReject(t) {
    modal({ title: 'Reject this terminals request?', sub: `${esc(t.caseId)} · ${esc(termName(t))}`,
      body: `<div class="fld"><label for="trc">Decision comment</label><textarea class="inp" id="trc" placeholder="What does the salesperson need to change?"></textarea><span class="hint">The salesperson sees this when the case comes back to them.</span></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-danger" data-y disabled>Reject</button>`,
      bind(api) {
        const x = api.el.querySelector('#trc'), y = api.el.querySelector('[data-y]');
        x.oninput = () => { y.disabled = !x.value.trim(); };
        api.el.querySelector('[data-n]').onclick = api.close;
        y.onclick = () => { const c = x.value.trim(); t.status = 'Rejected'; t.reject = { by: ME.name, role: 'Underwriting', comment: c, at: nowStr() }; t.since = new Date(CLOCK).toISOString(); log('rejected the terminals request', 'xcircle', c, t.key); api.close(); rerender(); toast(`${t.caseId} rejected`); };
      } });
  }
  function termCancel(t) { confirmBox({ title: 'Cancel this terminals request?', body: `${esc(t.caseId)} is canceled and no terminals are prepared.`, ok: 'Cancel request', danger: true }).then(ok => { if (!ok) return; t.status = 'Canceled'; log('canceled the terminals request', 'x', '', t.key); rerender(); toast(`${t.caseId} canceled`); }); }
  function termFix(t) { openTermsRequest({ title: 'Edit and resubmit the terminals request', existing: t, label: 'Resubmit for review', save: r => { Object.assign(t, r, { status: 'Pending Review', reject: null, since: new Date(CLOCK).toISOString() }); log('resubmitted the terminals request', 'send', `${t.qty} terminal${t.qty === 1 ? '' : 's'}`, t.key); rerender(); toast(`${t.caseId} resubmitted`); } }); }
  function openTermCase(t0) {
    const key = t0.key;
    const draw = () => {
      const t = termByKey(key); if (!t) { caseDr.api.close(true); return; }
      const uw = isUW(), act = uwCanAct(), open = t.status === 'Pending Review', rej = t.status === 'Rejected', tab = caseDr.tab;
      const note = open ? 'Waiting for the Underwriting team. This case has its own flow, separate from the POS methods.' : t.status === 'Approved' ? 'Approved by the Underwriting team. The terminals are prepared for delivery.' : t.status === 'Canceled' ? 'Canceled. No terminals are prepared.' : 'Returned to the salesperson.';
      const acts = open && act ? `<button type="button" class="btn btn-outline-danger btn-sm" data-cd="treject">Reject</button><button type="button" class="btn btn-primary btn-sm" data-cd="tapprove">${icon('tick', 'ic', 2)}Approve</button>` : (open || rej) && !uw ? '<button type="button" class="btn btn-outline-danger btn-sm" data-cd="tcancel">Cancel request</button>' : '';
      caseDr.api.setTitle('POS terminals request', `${esc(t.caseId)} · ${esc(S.merchant.name)}`);
      caseDr.api.body.innerHTML = `<div class="cd-top"><div class="cd-st">${termChip(t)}<span class="cid">${esc(t.caseId)}</span><span class="tag info">TERMINALS</span><span class="sp"></span>${acts}</div><p class="case-n">${note}</p>${rej ? termRejectBox(t) + (uw ? '' : '<div><button type="button" class="btn btn-primary btn-sm" data-cd="tfix">Edit and resubmit</button></div>') : ''}</div>
        <div class="cd-tabs" role="tablist" aria-label="Case sections"><button type="button" role="tab" aria-selected="${tab === 'details'}" data-cdt="details">Details</button>${extraTabs(key, tab)}<button type="button" role="tab" aria-selected="${tab === 'log'}" data-cdt="log">Activity log<span class="c">${S.log.filter(e => e.id === key || !e.id).length}</span></button></div>
        ${tab === 'cm' ? extraBody(key, tab) : tab === 'log' ? `<section class="cd-s">${caseLogHTML(key)}</section>` : `<section class="cd-s"><h3 class="sub-h">Request</h3><dl class="dl"><dt>Case ID</dt><dd>${esc(t.caseId)}</dd><dt>Type</dt><dd>POS terminals</dd><dt>Number of terminals</dt><dd>${t.qty}</dd><dt>Terminal type</dt><dd>${esc(t.type || 'Not set')}</dd><dt>Locations</dt><dd>${locsOf(t).length ? locsOf(t).map(locHTML).join('<br>') : 'Not set'}</dd>${t.note ? `<dt>Notes</dt><dd>${esc(t.note)}</dd>` : ''}<dt>Application</dt><dd>${appLink()}</dd><dt>Requested by</dt><dd>${esc(t.by)} (${esc(t.role)})</dd><dt>Requested on</dt><dd>${esc(whenStr(t.at))}</dd>${t.decision ? `<dt>Approved by</dt><dd>${esc(t.decision.by)} · ${esc(whenStr(t.decision.at))}</dd>` : ''}</dl></section>`}`;
      const b = caseDr.api.body;
      b.querySelectorAll('[data-cdt]').forEach(x => { x.onclick = () => { caseDr.tab = x.dataset.cdt; draw(); b.scrollTop = 0; }; });
      const on = (sel, fn) => { const x = b.querySelector(sel); if (x) x.onclick = fn; };
      on('[data-cd=tapprove]', () => { termApprove(t); rerender(); }); on('[data-cd=treject]', () => termReject(t)); on('[data-cd=tcancel]', () => termCancel(t));
      on('[data-cd=tfix]', () => { caseDr.api.close(true); termFix(t); });
    };
    caseDr = { draw, tab: 'details' };
    drawer({ size: 'case', title: 'POS terminals request', onClose: closedDr, render(api) { caseDr.api = api; draw(); } });
  }
  function kycRow(k) {
    const uw = isUW(), open = k.status === 'Underwriting Review', rej = k.status === 'Rejected';
    const view = `<button type="button" class="btn btn-outline btn-sm" data-act="openKyc" data-id="${esc(k.key)}">View case${icon('right', 'ic mirror')}</button>`;
    const acts = view;   // the list only opens the case; its actions are inside it
    return `<div class="crow ${k.status === 'Canceled' ? 'cx' : ''}"><div class="crow-m"><div class="crow-t"><span class="cid">${esc(k.caseId)}</span><span class="tag info">${isPayCase(k) ? 'Payout' : 'KYC'}</span><b>${kycTitle(k)}</b>${kycChip(k)}${kycPill(k)}</div>${rej ? kycRejectBox(k) : ''}</div><div class="crow-a">${acts}</div></div>`;
  }
  function openKycCase(k0) {
    const key = k0.key;
    const draw = () => {
      const k = kycById(key); if (!k) { caseDr.api.close(true); return; }
      const uw = isUW(), open = k.status === 'Underwriting Review', rej = k.status === 'Rejected', uc = uw ? uwCase(key) : null;
      const note = open ? 'Waiting for the Underwriting team. The changes are not on the application until they are approved.' : k.status === 'Approved' ? 'Approved by the Underwriting team. The changes are applied to the application.' : k.status === 'Canceled' ? 'Canceled. None of the changes were applied.' : 'Returned to the salesperson.';
      const acts = open && uw && uwCanAct() ? `<button type="button" class="btn btn-outline-danger btn-sm" data-cd="kreject">Reject</button><button type="button" class="btn btn-primary btn-sm" data-cd="kapprove">${icon('tick', 'ic', 2)}Approve</button>` : (open || rej) && !uw ? '<button type="button" class="btn btn-outline-danger btn-sm" data-cd="kcancel">Cancel update</button>' : '';
      caseDr.api.setTitle(kycTitle(k), `${esc(k.caseId)} · ${esc(S.merchant.name)}`);
      const tab = caseDr.tab;
      caseDr.api.body.innerHTML = `<div class="cd-top"><div class="cd-st">${uc ? statusBtn(uc, !uwCanAct()) : kycChip(k)}<span class="cid">${esc(k.caseId)}</span><span class="tag info">${isPayCase(k) ? 'Payout' : 'KYC'}</span>${kycPill(k)}<span class="sp"></span>${acts}</div><p class="case-n">${note}</p>${rej ? kycRejectBox(k) + (uw ? '' : '<div><button type="button" class="btn btn-primary btn-sm" data-cd="kfix">Edit and resubmit</button></div>') : ''}</div>
        <div class="cd-tabs" role="tablist" aria-label="Case sections"><button type="button" role="tab" aria-selected="${tab === 'details'}" data-cdt="details">Details</button>${extraTabs(key, tab)}<button type="button" role="tab" aria-selected="${tab === 'log'}" data-cdt="log">Activity log<span class="c">${S.log.filter(e => e.id === key || !e.id).length}</span></button></div>
        ${tab === 'cm' ? extraBody(key, tab) : tab === 'log' ? `<section class="cd-s">${caseLogHTML(key)}</section>` : `${isPayCase(k) ? `<section class="cd-s"><h3 class="sub-h">Payout method details</h3>${payDetailsHTML(k.payouts || S.payouts, k.payouts ? k.primary : S.primary)}</section>` : `<section class="cd-s"><h3 class="sub-h">${k.isNew ? 'Submitted details' : 'Requested changes'}</h3>${k.isNew ? '<p class="hint" style="margin:0">First submission of the application: there are no earlier values.</p>' : ''}${chgTable(k.changes, k.isNew ? 'Submitted' : 'Requested', k.isNew)}</section>`}${isPayCase(k) ? `<section class="cd-s"><h3 class="sub-h">Merchant confirmation ${payTag()}</h3>${payConfirmHTML()}</section>` : ''}
        <section class="cd-s"><h3 class="sub-h">Case details</h3><dl class="dl"><dt>Case ID</dt><dd>${esc(k.caseId)}</dd><dt>Type</dt><dd>${kycTitle(k)}</dd><dt>Application</dt><dd>${appLink()}</dd><dt>Requested by</dt><dd>${esc(k.by)} (${esc(k.role)})</dd><dt>Requested on</dt><dd>${esc(whenStr(k.at))}</dd>${k.decision ? `<dt>Approved by</dt><dd>${esc(k.decision.by)} · ${esc(whenStr(k.decision.at))}</dd>` : ''}</dl></section>`}`;
      const b = caseDr.api.body;
      b.querySelectorAll('[data-cdt]').forEach(t => { t.onclick = () => { caseDr.tab = t.dataset.cdt; draw(); b.scrollTop = 0; }; });
      const on = (sel, fn) => { const x = b.querySelector(sel); if (x) x.onclick = fn; };
      on('[data-cd=kapprove]', () => { kycApprove(k); rerender(); }); on('[data-cd=kreject]', () => kycReject(k)); on('[data-cd=kcancel]', () => kycCancel(k));
      on('[data-cd=kfix]', () => { caseDr.api.close(true); openEditGeneral(k); });
      if (uc) bindUw(b, key);
    };
    caseDr = { draw, tab: 'details' };
    drawer({ size: 'case', title: 'Merchant information update', onClose: closedDr, render(api) { caseDr.api = api; draw(); } });
  }
  /* Edit the general information of a submitted application: business info, website / social links, store image (POS) and payout methods.
     Pricing and the cases are not touched. Changes are made on a copy and only applied on Save. */
  /* ---------- Service updates ----------
     A live service is never changed in place. A Sales user edits it here, and the changes become a new pending case (Service Update) for the
     Underwriting team. They are applied to the service only when Underwriting approves the case. One open update per service at a time. */
  const updById = key => (S.updates || []).find(u => u.key === key);
  const updOpen = u => ['Waiting Rate Approval', 'Underwriting Review', 'Rejected'].includes(u.status);
  const openUpdOf = id => (S.updates || []).find(u => u.service === id && updOpen(u));
  const canEditLive = () => canEditApp();
  const rateTxt = r => r && r.rate !== '' && r.rate != null ? `${fmtN(r.rate)}% + ${fmtN(r.fee)} EGP` : 'Not set';
  /* Case IDs run across every application in the prototype, so a new case takes the next free number. */
  function nextCaseId() {
    let m = 0; const scan = st => { if (!st) return; Object.values(st.cases || {}).concat(st.kyc || [], st.updates || []).forEach(x => { const n = +String(x.caseId || '').replace(/\D/g, ''); if (n > m) m = n; }); };
    scan(S); try { scan(JSON.parse(localStorage.getItem('sa-dir-final') || 'null')); Object.values(JSON.parse(localStorage.getItem('kashierUwDemoApps') || '{}')).forEach(scan); } catch (e) { /* storage unavailable */ }
    return 'CASE-' + String(m + 1).padStart(3, '0');
  }
  /* Every field of a service that can change on a live service, compared one by one. Only rate changes on the same setup
     (same model, institutions, plans, options) stay a rate change; anything else sends the whole proposed setup as one patch. */
  const REQ_L = { volume: ['Expected monthly volume', 'egp'], orders: ['Expected orders per month', 'n'], ticket: ['Average ticket size', 'egp'], minTicket: ['Minimum ticket size', 'egp'], maxTicket: ['Maximum ticket size', 'egp'] };
  const listTxt = a => a && a.length ? a.slice().sort().join(', ') : 'None';
  const rateModeTxt = c => c.model === 'PSP' && c.rateMode === 'request' ? 'Requested from the bank' : 'Pricing rules';
  function diffSvc(id, a, b) {
    const changes = [], rateP = []; let structural = false;
    const add = (label, from, to) => { changes.push({ label, from, to }); structural = true; };
    if (a.model !== b.model) add('Model', `${a.model} - ${chOf(id)}`, `${b.model} - ${chOf(id)}`);
    if (rateModeTxt(a) !== rateModeTxt(b)) add('Rates', rateModeTxt(a), rateModeTxt(b));
    if (rateModeTxt(b) !== 'Pricing rules') { const ra = Object.assign({}, REQ0, a.req || {}), rb = Object.assign({}, REQ0, b.req || {}), f = (k, v) => REQ_L[k][1] === 'egp' ? fmtEGP(v) : fmtNum(v);
      Object.keys(REQ_L).forEach(k => { if (String(ra[k]) !== String(rb[k])) add(REQ_L[k][0], f(k, ra[k]), f(k, rb[k])); }); }
    if (multiBank(id)) {
      a.lines.forEach(l => { if (l.bank && !b.lines.some(x => x.bank === l.bank)) add('Institution removed', l.bank, 'Removed'); });
      b.lines.forEach(l => { if (l.bank && !a.lines.some(x => x.bank === l.bank)) add('Institution added', 'None', l.bank); });
    }
    b.lines.forEach((l, li) => {
      const o = matchLine(id, a, l, li), ai = o ? a.lines.indexOf(o) : -1, pre = needsBank(id) && l.bank ? l.bank + ' · ' : '';
      if (o && !multiBank(id) && needsBank(id) && o.bank !== l.bank) add('Financial institution', o.bank || 'None', l.bank || 'None');
      if (o && isInst(id) && plansLine(o) !== plansLine(l)) add(`Installment plans · ${l.bank}`, plansLine(o), plansLine(l));
      if (o && !!o.adv !== !!l.adv) add(pre + 'Advanced rates', o.adv ? 'On' : 'Off', l.adv ? 'On' : 'Off');
      const tb = withSvc(id, b, () => tiersFor(id, l));
      tb.forEach(t => {
        const nv = l.rates[t.key] || {}, ov = (o && o.rates[t.key]) || {}, set = v => v.rate !== '' && v.rate != null;
        if (!set(nv) && !set(ov)) return;
        if (set(nv) && set(ov) && +nv.rate === +ov.rate && +nv.fee === +ov.fee) return;
        changes.push({ label: pre + t.label, from: rateTxt(ov), to: set(nv) ? rateTxt(nv) : 'From the bank' });
        if (o && set(nv)) rateP.push({ type: 'rate', li: ai, key: t.key, rate: nv.rate, fee: nv.fee }); else structural = true;
      });
      if (o) withSvc(id, a, () => tiersFor(id, o)).forEach(t => { const v = o.rates[t.key]; if (!tb.some(x => x.key === t.key) && v && v.rate !== '' && v.rate != null) add(pre + t.label, rateTxt(v), 'Removed'); });
    });
    if (isCard(id)) {
      const cu = c => c.model === 'PF' ? ['EGP'] : (c.currencies || []);
      if (listTxt(cu(a)) !== listTxt(cu(b))) add('Accepted currencies', listTxt(cu(a)), listTxt(cu(b)));
      if (listTxt(a.ops) !== listTxt(b.ops)) add('Advanced operations', listTxt(a.ops), listTxt(b.ops));
    }
    if ((a.notes || '').trim() !== (b.notes || '').trim()) add('Notes', (a.notes || '').trim() || 'None', (b.notes || '').trim() || 'None');
    return { changes, patches: !changes.length ? [] : structural ? [{ type: 'svc', svc: clone(b) }] : rateP };
  }
  /* The setup a Sales user starts editing from: the live setup, with the changes of the open update on top. */
  function liveBase(id, prev) { const c = clone(S.svc[id]); ((prev && prev.patches) || []).forEach(p => patchSvc(c, p)); return c; }
  /* Create, update or cancel the Service Update / Rate Approval Request case of a live service. */
  function saveUpd(id, prev, r, comment) {
    const since = new Date(CLOCK).toISOString();
    let u = prev && updById(prev.key);
    if (!r.patches.length) {
      if (u) { u.status = 'Canceled'; u.since = since; log(`canceled the update of the ${label(id)} service`, 'x', 'All changes were undone', u.key); rerender(); toast(`${u.caseId} canceled. The service keeps its current setup.`); }
      return;
    }
    const had = !!u;
    if (u) { Object.assign(u, { patches: r.patches, changes: r.changes, comment, status: 'Underwriting Review', since, decisions: {}, commentBy: ME.name, commentAt: nowStr() }); delete u.reject; log(`resubmitted the ${rateOnly(u) ? 'rate change' : 'update'} of the ${label(id)} service`, 'send', chgLog(r.changes), u.key); }
    else {
      S.updates = S.updates || []; const n = S.updates.reduce((m, x) => Math.max(m, x.n || 0), 0) + 1;
      u = { n, key: 'upd:' + n, caseId: nextCaseId(), status: 'Underwriting Review', service: id, patches: r.patches, changes: r.changes, comment, commentBy: ME.name, commentAt: nowStr(), decisions: {}, by: ME.name, role: ME.role, at: nowStr(), since };
      S.updates.push(u); log(`requested ${rateOnly(u) ? 'a rate change' : 'an update'} of the ${label(id)} service`, 'send', chgLog(r.changes), u.key);
    }
    // Rates below the published rate (or any rate-only change) go to the approvers first.
    u.approvers = updTiers(u); if (u.approvers.length) { u.status = 'Waiting Rate Approval'; emailApprovers(u.key, u.approvers, u.caseId); }
    rerender(); toast(u.status === 'Waiting Rate Approval' ? `${u.caseId} ${had ? 'updated' : 'created'}. ${rateOnly(u) ? 'The new rates apply once the ' + u.approvers.join(' and the ') + (u.approvers.length > 1 ? ' approve them.' : ' approves them.') : 'It goes to the Underwriting team once the rates are approved.'}` : `${u.caseId} ${had ? 'updated' : 'created'}. The changes apply once the Underwriting team approves them.`);
  }
  /* Edit a live service: the full service setup (V.liveEditor, on the application page), or the short rates form elsewhere. */
  const editLive = (id, prev) => V.liveEditor ? V.liveEditor(id, prev) : openEditLive(id, prev);
  function openEditLive(id, prev) {
    const svc = S.svc[id], card = isCard(id), was = (prev && prev.patches) || [];
    const pr = (li, key) => was.find(x => x.type === 'rate' && (x.li || 0) === li && x.key === key);
    const opsNow = (was.find(x => x.type === 'ops') || {}).ops || svc.ops || [], notesNow = (was.find(x => x.type === 'notes') || {}).notes;
    const rows = svc.lines.map((l, li) => tiersFor(id, l).map(t => { const cur = l.rates[t.key] || {}, v = pr(li, t.key) || cur, k = li + '|' + t.key;
      return `<tr><td>${l.bank ? `<div class="hint">${esc(l.bank)}</div>` : ''}${esc(t.label)}</td><td class="num">${rateTxt(cur)}</td>
        <td><div class="eu-in"><label class="sr-only" for="eur-${k}">${esc(t.label)} rate</label><input class="inp num" id="eur-${k}" inputmode="decimal" data-eu="${k}" data-p="rate" value="${esc(v.rate == null ? '' : v.rate)}"><span>% +</span><label class="sr-only" for="euf-${k}">${esc(t.label)} fee</label><input class="inp num" id="euf-${k}" inputmode="decimal" data-eu="${k}" data-p="fee" value="${esc(v.fee == null ? '' : v.fee)}"><span>EGP</span></div></td></tr>`; }).join('')).join('');
    drawer({ size: 'xl', title: prev && prev.reject ? 'Edit and resubmit the update' : 'Edit active service', sub: `${esc(label(id))} · ${esc(S.merchant.name)}`, render(api) {
      api.body.innerHTML = `<div class="note">${icon('info', 'ic')}<p>The service stays live with its current setup. A change of <b>rates only</b> is a <b>Rate Approval Request</b>: the Sales Manager or Head of Sales approves it, and the new rates apply right away, with no Underwriting review. Any other change is a <b>Service Update</b> for the Underwriting team.${prev ? ` Your changes update the pending <b>${esc(prev.caseId)}</b> case.` : ''}</p></div>
        ${prev && prev.reject ? `<div class="rj-box">${icon('xcircle', 'ic-16')}<div><b>Rejected by the Underwriting team</b>${prev.reject.comment ? `<p>${linkCases(prev.reject.comment)}</p>` : ''}</div></div>` : ''}
        <section class="cd-s"><h3 class="sub-h">Rates</h3><div class="rscroll" style="display:block"><table class="rtbl eu-t"><thead><tr><th>Rate type</th><th>Current</th><th>New</th></tr></thead><tbody>${rows}</tbody></table></div></section>
        ${card ? `<section class="cd-s"><h3 class="sub-h">Advanced operations</h3><div class="opt-l">${OPS[chOf(id)].map(o => `<label class="cbx"><input type="checkbox" data-euop value="${esc(o)}" ${opsNow.includes(o) ? 'checked' : ''}>${esc(o)}</label>`).join('')}</div></section>` : ''}
        <section class="cd-s"><div class="fld"><label for="eun">Notes <span class="opt">(optional)</span></label><textarea class="inp" id="eun" placeholder="Any comment about this setup">${esc(notesNow != null ? notesNow : (svc.notes || ''))}</textarea></div>
        <div class="fld"><label for="euc">Why the change? <span class="opt">(optional)</span></label><textarea class="inp" id="euc" placeholder="Shown to the approvers and the Underwriting team as the justification">${esc((prev && prev.comment) || '')}</textarea></div></section>`;
      api.foot.innerHTML = `<span class="hint eu-h" id="euh">No changes yet.</span><span class="sp"></span><button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-primary" data-y disabled>${prev ? (prev.reject ? 'Resubmit update' : 'Save changes') : 'Submit update'}</button>`;
      const b = api.body, y = api.foot.querySelector('[data-y]'), h = api.foot.querySelector('#euh');
      const collect = () => {
        const patches = [], changes = []; let bad = false;
        svc.lines.forEach((l, li) => tiersFor(id, l).forEach(t => {
          const k = li + '|' + t.key, r = b.querySelector(`[data-eu="${k}"][data-p="rate"]`).value.trim().replace(',', '.'), f = b.querySelector(`[data-eu="${k}"][data-p="fee"]`).value.trim().replace(',', '.'), cur = l.rates[t.key] || {};
          if (r === '' || f === '' || isNaN(+r) || isNaN(+f) || +r < 0 || +f < 0) { bad = true; return; }
          if (+r !== +cur.rate || +f !== +cur.fee) { patches.push({ type: 'rate', li, key: t.key, rate: r, fee: f }); changes.push({ label: (l.bank ? l.bank + ' · ' : '') + t.label, from: rateTxt(cur), to: rateTxt({ rate: r, fee: f }) }); }
        }));
        if (card) { const ops = [...b.querySelectorAll('[data-euop]:checked')].map(x => x.value); if (ops.join('|') !== (svc.ops || []).join('|')) { patches.push({ type: 'ops', ops }); changes.push({ label: 'Advanced operations', from: (svc.ops || []).length ? svc.ops.join(', ') : 'None', to: ops.length ? ops.join(', ') : 'None' }); } }
        const nt = b.querySelector('#eun').value.trim(); if (nt !== (svc.notes || '').trim()) { patches.push({ type: 'notes', notes: nt }); changes.push({ label: 'Notes', from: svc.notes || 'None', to: nt || 'None' }); }
        return { patches, changes, bad };
      };
      const check = () => { const r = collect(); y.disabled = r.bad || (!r.patches.length && !prev); h.textContent = r.bad ? 'Enter a rate and a fee for every rate type.' : r.patches.length ? `${r.patches.length} change${r.patches.length > 1 ? 's' : ''} to submit.` : prev ? `No changes left. Saving cancels ${prev.caseId}.` : 'No changes yet.'; };
      b.addEventListener('input', check); b.addEventListener('change', check); check();
      api.foot.querySelector('[data-n]').onclick = () => api.close();
      y.onclick = () => {
        const r = collect(); if (r.bad || (!r.patches.length && !prev)) return;
        const comment = b.querySelector('#euc').value.trim(); api.close(); saveUpd(id, prev, r, comment);
      };
    } });
  }
  /* A rate-only change keeps the rate approval names: Waiting Rate Approval, Approved, Rejected. */
  const updChip = u => rateOnly(u) ? `<span class="sc ${{ 'Waiting Rate Approval': 'warn', Approved: 'ok', Rejected: 'bad', Canceled: 'neu' }[u.status] || 'neu'}">${esc(u.status)}</span>` : chipOf(u.status, u);
  function updRatesTable(u) {
    const meta = { by: u.commentBy || u.by, at: u.commentAt || u.at };
    const why = u.comment ? `<div class="just"><span class="just-k"><b>${esc(meta.by)}</b> · ${esc(whenStr(meta.at))}</span>${esc(u.comment)}</div>` : '<span class="muted">No justification given</span>';
    const rows = updNeeds(u).map(f => {
      const d = (u.decisions || {})[f.key], gap = num(f.sel.rate) < f.pub.std ? `<div class="hint">${fmtN(f.pub.std - num(f.sel.rate))}% below published</div>` : '';
      const appr = d ? `<span class="sc ${d.decision === 'approved' ? 'ok' : 'bad'}">${d.decision}</span> <span class="hint">${esc(d.by)} (${esc(d.role)})${d.comment ? ' · ' + linkCases(d.comment) : ''}</span>`
        : u.status === 'Waiting Rate Approval' && canDecide() && f.approver === ME.tier ? `<span class="cd-ra"><button type="button" class="btn btn-outline-danger btn-sm" data-ud-rej="${esc(f.key)}">Reject</button><button type="button" class="btn btn-outline btn-sm" data-ud-ok="${esc(f.key)}">${icon('tick', 'ic', 2)}Approve</button></span>`
        : u.status === 'Waiting Rate Approval' ? `<span class="sc warn">Pending</span> <span class="hint">${f.approver}</span>` : `<span class="hint">${f.approver}</span>`;
      return `<tr><td>${f.line.bank ? `<div class="hint">${esc(f.line.bank)}</div>` : ''}${esc(f.t.label)}</td><td class="num">${rateTxt(f.cur)}</td><td class="num"><b>${rateText(f.sel)}</b>${gap}</td><td class="num">${pubText(f.pub)}</td><td class="just-c">${why}</td><td>${appr}</td></tr>`;
    }).join('');
    return `<div class="rscroll" style="display:block"><table class="rtbl ro-svc"><thead><tr><th>Rate type</th><th>Current</th><th>Requested</th><th>Published</th><th>Justification</th><th>Approval</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function updRow(u) {
    const rej = u.status === 'Rejected';
    return `<div class="crow ${u.status === 'Canceled' ? 'cx' : ''}"><div class="crow-m"><div class="crow-t"><span class="cid">${esc(u.caseId)}</span><span class="tag info">${chOf(u.service)}</span><b>${esc(nmOf(u.service))}${rateOnly(u) ? ' rate approval' : ' · Service update'}</b>${updChip(u)}</div>${rej ? `<div class="crow-n">Returned by ${u.reject && u.reject.source === 'approver' ? esc(u.reject.by) + ' (' + esc(u.reject.role) + ')' : 'the Underwriting team'}${u.reject && u.reject.comment ? ': ' + linkCases(u.reject.comment) : ''}</div>` : ''}</div>
      <div class="crow-a"><button type="button" class="btn btn-outline btn-sm" data-act="openUpd" data-id="${esc(u.key)}">View case${icon('right', 'ic mirror')}</button></div></div>`;
  }
  /* The Service Update case: the same drawer as every other case, with each role's actions in its top row. */
  function openUpdCase(u0) {
    const key = u0.key;
    const draw = () => {
      const u = updById(key); if (!u) { caseDr.api.close(true); return; }
      const ro1 = rateOnly(u), wra = u.status === 'Waiting Rate Approval', uw = isUW(), open = u.status === 'Underwriting Review' || wra, rej = u.status === 'Rejected', uc = uw && !ro1 ? uwCase(key) : null, mine = myUpdRates(u);
      const note = wra ? `Waiting for the ${esc((u.approvers || updTiers(u)).join(' and the '))} to approve the rates. ${ro1 ? 'The new rates apply to the service as soon as every rate is approved. A rate change needs no Underwriting review.' : 'Once every rate is approved, the update goes to the Underwriting team.'}`
        : open ? 'Waiting for the Underwriting team. The service keeps its current setup until the update is approved.' : u.status === 'Approved' ? (ro1 ? 'Approved. The new rates are applied to the service.' : 'Approved by the Underwriting team. The changes are applied to the service.') : u.status === 'Canceled' ? 'Canceled. None of the changes were applied.' : 'Returned to the salesperson.';
      const acts = mine.length > 1 ? `<button type="button" class="btn btn-primary btn-sm" data-cd="uall">${icon('tick', 'ic', 2)}Approve all my rates (${mine.length})</button>` : uw ? (uc && uc.ustatus === 'Underwriting Review' ? uwDecide(!uwCanAct()) : '') : (open || rej) && !canDecide() ? '<button type="button" class="btn btn-outline-danger btn-sm" data-cd="ucancel">Cancel request</button>' : '';
      caseDr.api.setTitle(`${esc(label(u.service))} · ${ro1 ? 'Rate approval' : 'Service update'}`, `${esc(u.caseId)} · ${esc(S.merchant.name)}`);
      const tab = caseDr.tab;
      caseDr.api.body.innerHTML = `<div class="cd-top"><div class="cd-st">${uc ? statusBtn(uc, !uwCanAct()) : updChip(u)}${ro1 ? '' : `<span class="cid">${esc(u.caseId)}</span><span class="tag info">${chOf(u.service)}</span>`}<span class="sp"></span>${acts}</div><p class="case-n">${note}</p>${rej ? `<div class="rj-box">${icon('xcircle', 'ic-16')}<div><b>Rejected by ${u.reject && u.reject.source === 'approver' ? esc(u.reject.by) + ' (' + esc(u.reject.role) + ')' : 'the Underwriting team'}</b>${u.reject && u.reject.comment ? `<p>${linkCases(u.reject.comment)}</p>` : ''}<p class="rj-h">Edit the changes and resubmit, or cancel the update.</p></div></div>${uw ? '' : '<div><button type="button" class="btn btn-primary btn-sm" data-cd="ufix">Edit and resubmit</button></div>'}` : ''}</div>
        <div class="cd-tabs" role="tablist" aria-label="Case sections"><button type="button" role="tab" aria-selected="${tab === 'details'}" data-cdt="details">Details</button>${extraTabs(key, tab)}<button type="button" role="tab" aria-selected="${tab === 'log'}" data-cdt="log">Activity log<span class="c">${S.log.filter(e => e.id === key || !e.id).length}</span></button></div>
        ${tab === 'cm' ? extraBody(key, tab) : tab === 'log' ? `<section class="cd-s">${caseLogHTML(key)}</section>` : `${updNeeds(u).length ? `<section class="cd-s"><h3 class="sub-h">${wra ? 'Rates to approve' : 'Rates'}</h3>${updRatesTable(u)}</section>` : ''}${ro1 ? '' : `<section class="cd-s"><h3 class="sub-h">Requested changes</h3>${chgTable(u.changes)}</section>`}
        <section class="cd-s"><h3 class="sub-h">Case details</h3><dl class="dl"><dt>Case ID</dt><dd>${esc(u.caseId)}</dd><dt>Type</dt><dd>${ro1 ? 'Rate Approval Request' : 'Service Update'}</dd><dt>Service</dt><dd>${esc(label(u.service))}</dd>${u.approvers && u.approvers.length ? `<dt>Approvers</dt><dd>${u.approvers.map(t => `${esc(personFor(t).name)} (${esc(t)})`).join('<br>')}</dd>` : ''}<dt>Application</dt><dd>${appLink()}</dd><dt>Requested by</dt><dd>${esc(u.by)} (${esc(u.role)})</dd><dt>Requested on</dt><dd>${esc(whenStr(u.at))}</dd>${u.comment && !ro1 ? `<dt>Reason</dt><dd>${esc(u.comment)}</dd>` : ''}${uc ? `<dt>Assigned to</dt><dd>${esc(uc.assignee || 'Not assigned')}</dd>` : ''}${u.decision ? `<dt>Approved by</dt><dd>${esc(u.decision.by)} · ${esc(whenStr(u.decision.at))}</dd>` : ''}</dl></section>`}`;
      const b = caseDr.api.body;
      b.querySelectorAll('[data-cdt]').forEach(t => { t.onclick = () => { caseDr.tab = t.dataset.cdt; draw(); b.scrollTop = 0; }; });
      const on = (sel, fn) => { const x = b.querySelector(sel); if (x) x.onclick = fn; };
      on('[data-cd=ucancel]', () => confirmBox({ title: 'Cancel this service update?', body: `${esc(u.caseId)} is canceled and none of its changes are applied. The service keeps its current setup.`, ok: 'Cancel update', danger: true }).then(ok => { if (!ok) return; u.status = 'Canceled'; log(`canceled the update of the ${label(u.service)} service`, 'x', '', key); rerender(); toast(`${u.caseId} canceled`); }));
      on('[data-cd=ufix]', () => { caseDr.api.close(true); editLive(u.service, u); });
      on('[data-cd=uall]', () => { const l = myUpdRates(u); l.forEach(f => decideUpd(u, f, 'approved')); rerender(); toast(`${l.length} rates approved`); });
      b.querySelectorAll('[data-ud-ok]').forEach(x => { x.onclick = () => { const f = updNeeds(u).find(y => y.key === x.dataset.udOk); if (f) { decideUpd(u, f, 'approved'); rerender(); toast(`Rate approved: ${f.t.label}`); } }; });
      b.querySelectorAll('[data-ud-rej]').forEach(x => { x.onclick = () => { const f = updNeeds(u).find(y => y.key === x.dataset.udRej); if (f) openUpdReject(u, f); }; });
      if (uc) bindUw(b, key);
    };
    caseDr = { draw, tab: 'details' };
    drawer({ size: 'case', title: 'Service update', onClose: closedDr, render(api) { caseDr.api = api; draw(); } });
  }
  function openEditGeneral(k) {
    const clone = o => JSON.parse(JSON.stringify(o));
    const D = k ? clone(k.proposed) : { name: S.merchant.name, email: S.merchant.email, phone: S.merchant.phone, industry: S.industry, owner: S.owner, websites: S.websites.length ? S.websites.slice() : [''], storeImage: S.storeImage, payouts: clone(S.payouts), primary: S.primary, nextPayout: S.nextPayout, legal: clone(LG()) };
    if (!D.legal) D.legal = clone(LG());
    if (!D.websites.length) D.websites = [''];
    const lockPay = payLocked() && !(isPayCase(k) && k.status === 'Rejected');
    const orig = JSON.stringify(D); let tried = false, saved = false, api;
    const payIssues = p => {
      const o = {};
      if (p.id !== D.primary && !p.name.trim()) o.name = 'Enter the payout method name';
      if (p.type === 'bank') {
        if (!p.bank) o.bank = 'Choose the bank'; if (!p.branch) o.branch = 'Choose the branch';
        if (!/^[\p{L} .'-]+$/u.test(p.holder.trim())) o.holder = 'Enter the account holder name';
        if (!/^\d{8,20}$/.test(p.acct.trim())) o.acct = 'Enter the account number: 8 to 20 digits.';
      } else {
        if (!p.provider) o.provider = 'Choose the wallet provider';
        if (!/^01\d{9}$/.test(p.mobile.trim())) o.mobile = 'Enter the 11-digit wallet mobile number, e.g. 01012345678.';
        if (!/^[\p{L} .'-]+$/u.test(p.wholder.trim())) o.wholder = 'Enter the wallet holder name';
      }
      return o;
    };
    const errs = () => {
      const e = { pay: {}, web: {} };
      if (!D.name.trim()) e.name = 'Enter the business name';
      if (!emailOk(D.email)) e.email = 'Enter a valid email, e.g. name@company.com';
      if (!phoneOk(D.phone)) e.phone = 'Include the country code, e.g. +20 100 123 4567';
      const filled = D.websites.map(x => x.trim()).filter(Boolean);
      D.websites.forEach((w, i) => { if (w.trim() && !urlOk(w)) e.web[i] = 'Enter a valid website or social media link'; });
      if (hasCh('Online') && !filled.length) e.webAny = 'Online services need at least one website or social media link';
      if (!lockPay && !D.payouts.length) e.payAny = 'Add at least one payout method';
      e.legal = {}; LEGAL_KEYS.forEach(k => { const m = legalCheck(k, D.legal, { entity: S.entity, owner: D.owner }); if (m) e.legal[k] = m; });
      D.payouts.forEach(p => { const x = payIssues(p); if (Object.keys(x).length) e.pay[p.id] = x; });
      e.any = !!(e.name || e.email || e.phone || e.webAny || e.payAny || Object.keys(e.web).length || Object.keys(e.pay).length || Object.keys(e.legal).length);
      return e;
    };
    const E = () => tried ? errs() : { pay: {}, web: {}, legal: {} };
    const buildP = () => ({ name: D.name.trim(), email: D.email.trim(), phone: D.phone.trim(), industry: D.industry, owner: D.owner, websites: D.websites.map(x => x.trim()).filter(Boolean), storeImage: D.storeImage, payouts: D.payouts.map(p => Object.assign({}, p, { name: p.name.trim() })), primary: D.primary, nextPayout: D.nextPayout, legal: Object.fromEntries(Object.entries(D.legal).map(([k, v]) => [k, String(v == null ? '' : v).trim()])) });
    const summary = () => { const ch = kycChanges(buildP()); return ch.length ? chgTable(ch, 'New') : '<p class="hint" style="margin:0">No changes yet. Each field you change is listed here with its current value.</p>'; };
    const fe = m => m ? `<span class="ferr">${icon('warn', 'ic-14')}${m}</span>` : '';
    const input = (id, lbl, key, val, err, extra = '') => `<div class="fld"><label for="${id}">${lbl}</label><input class="inp ${err ? 'err' : ''}" id="${id}" data-e="${key}" value="${esc(val)}" ${extra}>${fe(err)}</div>`;
    const select = (id, lbl, key, val, opts, ph, err) => `<div class="fld"><label for="${id}">${lbl}</label><select class="sel ${val ? '' : 'is-empty'} ${err ? 'err' : ''}" id="${id}" data-e="${key}"><option value="">${ph}</option>${opts.map(o => `<option ${val === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>${fe(err)}</div>`;
    const html = () => {
      const e = E();
      const pay = D.payouts.map((p, i) => {
        const x = e.pay[p.id] || {}, prim = p.id === D.primary, k = f => `pay:${p.id}:${f}`;
        const body = p.type === 'bank'
          ? `<div class="grid2">${select(`ep${p.id}b`, 'Bank Name', k('bank'), p.bank, Object.keys(PAYOUT_BANKS), 'Select bank…', x.bank)}${select(`ep${p.id}br`, 'Bank Branch Name', k('branch'), p.branch, p.bank ? PAYOUT_BANKS[p.bank] : [], p.bank ? 'Select branch…' : 'Select a bank first', x.branch)}${input(`ep${p.id}h`, 'Account Holder Name', k('holder'), p.holder, x.holder)}${input(`ep${p.id}a`, 'Account Number', k('acct'), p.acct, x.acct, 'inputmode="numeric" dir="ltr"')}</div>`
          : `<div class="grid2">${select(`ep${p.id}pr`, 'Wallet Provider', k('provider'), p.provider, WALLETS, 'Select provider…', x.provider)}${input(`ep${p.id}m`, 'Wallet Mobile Number', k('mobile'), p.mobile, x.mobile, 'inputmode="numeric" dir="ltr"')}${input(`ep${p.id}w`, 'Wallet Holder Name', k('wholder'), p.wholder, x.wholder)}</div>`;
        return `<div class="item"><div class="item-h"><b>Payout method ${i + 1}</b><span class="tag info">${p.type === 'bank' ? 'Bank Account' : 'E-Wallet'}</span>${prim ? '<span class="tag ok">Primary</span>' : ''}<span class="sp"></span>${!prim ? `<button type="button" class="btn btn-ghost btn-sm" data-ea="primary" data-i="${p.id}">Make primary</button><button type="button" class="icon-btn" data-ea="rmPay" data-i="${p.id}" aria-label="Remove payout method ${i + 1}">${icon('trash', 'ic')}</button>` : ''}</div>
          ${!prim ? input(`ep${p.id}n`, 'Payout Method Name', k('name'), p.name, x.name) : ''}${body}</div>`;
      }).join('');
      return `<div class="note">${icon('info', 'ic')}<p>Changes are not applied right away. They are sent to the Underwriting team as a KYC case and take effect once approved.</p></div>
        <section class="cd-s"><h3 class="sub-h">Business information</h3><div class="grid2">${input('eName', 'Business Name', 'name', D.name, e.name)}${input('eEmail', 'Contact Email', 'email', D.email, e.email, 'type="email"')}${input('ePhone', 'Contact Phone', 'phone', D.phone, e.phone, 'type="tel" dir="ltr"')}${select('eInd', 'Industry', 'industry', D.industry, INDUSTRIES, 'Select industry', '')}${select('eOwn', 'Business Owner Nationality', 'owner', D.owner, OWNERS, 'Not set', '')}</div>
          <p class="hint" style="margin:0">Merchant type and activities decide the pricing rules, so they are not edited here.</p></section>
        <section class="cd-s"><h3 class="sub-h">Legal details</h3><p class="hint" style="margin:0">Sent to the bank. In English, as on the merchant's documents.</p><div class="grid2">${(() => { const o = { entity: S.entity, owner: D.owner }, x = legalOf(D.legal, o), L = D.legal;
          return input('eLon', 'Owner full name', 'legal:ownerName', L.ownerName || '', e.legal.ownerName) + (x.ind ? '' : select('eLlf', 'Legal form', 'legal:legalForm', L.legalForm || '', LEGAL_FORMS, 'Select legal form', e.legal.legalForm))
            + input('eLad', 'Business address', 'legal:addr1', L.addr1 || '', e.legal.addr1) + select('eLct', 'City', 'legal:city', L.city || '', BANK_CITIES, 'Select city', e.legal.city)
            + input('eLid', idLabel(o), 'legal:ownerIdNo', L.ownerIdNo || '', e.legal.ownerIdNo, 'dir="ltr"') + (x.tax ? input('eLtx', 'Tax card number', 'legal:taxNo', L.taxNo || '', e.legal.taxNo, 'dir="ltr" inputmode="numeric"') : '')
            + (x.cr ? input('eLcr', 'Commercial registration number', 'legal:crNo', L.crNo || '', e.legal.crNo, 'dir="ltr" inputmode="numeric"') : ''); })()}</div></section>
        <section class="cd-s"><h3 class="sub-h">Website and social media links</h3>${D.websites.map((w, i) => `<div class="eweb"><div class="fld" style="flex:1"><label class="sr-only" for="eW${i}">Link ${i + 1}</label><input class="inp ${e.web[i] ? 'err' : ''}" id="eW${i}" dir="ltr" data-e="web:${i}" value="${esc(w)}" placeholder="www.merchant.com">${fe(e.web[i])}</div>${D.websites.length > 1 ? `<button type="button" class="icon-btn" data-ea="rmLink" data-i="${i}" aria-label="Remove link ${i + 1}">${icon('x', 'ic')}</button>` : ''}</div>`).join('')}${fe(e.webAny)}<button type="button" class="link-btn" data-ea="addLink" style="align-self:flex-start">${icon('plus', 'ic')}Add another link</button></section>
        ${hasCh('POS') ? `<section class="cd-s"><h3 class="sub-h">Store image</h3><p class="hint" style="margin:0">Required for POS services. JPG, PNG · max 5 MB.</p><div class="st-row">${D.storeImage ? `<span class="muted">${esc(D.storeImage)}</span>` : ''}<button type="button" class="btn btn-outline btn-sm" data-ea="store">${icon('upload', 'ic')}${D.storeImage ? 'Replace image' : 'Upload image'}</button></div></section>` : ''}
        ${lockPay ? `<section class="cd-s"><h3 class="sub-h">Payout methods ${payTag()}</h3><p class="hint" style="margin:0">${S.payouts.length ? 'Added with the first submission. They can\'t be changed.' : 'No payout method was added with the application. Payout methods are added only with the first submission.'}</p>${S.payouts.length ? payList() : ''}</section>` : `<section class="cd-s"><h3 class="sub-h">Payout methods</h3>${fe(e.payAny)}<div class="items">${pay}</div><div class="row-acts"><button type="button" class="btn btn-outline btn-sm" data-ea="addPay" data-t="bank">${icon('plus', 'ic')}Add bank account</button><button type="button" class="btn btn-outline btn-sm" data-ea="addPay" data-t="wallet">${icon('plus', 'ic')}Add e-wallet</button></div></section>`}
        <section class="cd-s"><h3 class="sub-h">Your changes</h3><div data-sum>${summary()}</div></section>`;
    };
    const draw = () => {
      const keep = api.body.scrollTop; api.body.innerHTML = html(); api.body.scrollTop = keep;
      api.foot.innerHTML = `<span class="sp hint">${tried && errs().any ? 'Fix the highlighted fields to save.' : ''}</span><button type="button" class="btn btn-outline" data-ex="cancel">Cancel</button><button type="button" class="btn btn-primary" data-ex="save">${k ? 'Resubmit for review' : 'Send for review'}</button>`;
      api.foot.querySelector('[data-ex=cancel]').onclick = () => api.close();
      api.foot.querySelector('[data-ex=save]').onclick = save;
    };
    const setField = (key, val) => {
      if (key.startsWith('web:')) { D.websites[+key.slice(4)] = val; return; }
      if (key.startsWith('legal:')) { D.legal[key.slice(6)] = val; return; }
      if (key.startsWith('pay:')) { const [, id, f] = key.split(':'); const p = D.payouts.find(x => x.id === +id); p[f] = val; if (f === 'bank') p.branch = ''; return; }
      D[key] = val;
    };
    const save = () => {
      tried = true; if (errs().any) { draw(); const bad = api.body.querySelector('.err, .ferr'); bad && bad.scrollIntoView({ block: 'center' }); return; }
      const P = buildP();
      if (k && k.isNew && !isPayCase(k)) {
        saved = true; api.close(true); applyKyc({ proposed: P });
        Object.assign(k, { status: 'Underwriting Review', changes: kybSnapshot(), proposed: kybProposal(), reject: null, since: new Date(CLOCK).toISOString() });
        log('resubmitted the business details to Underwriting', 'send', `${k.caseId} · Change KYB/KYC`, k.key); rerender(); toast(`${k.caseId} sent back to Underwriting`); return;
      }
      const changes = kycChanges(P);
      saved = true; api.close(true);
      if (!changes.length) { toast('Nothing to send: the details are the same as the application'); return; }
      const iso = new Date(CLOCK).toISOString();
      if (k) { Object.assign(k, { status: 'Underwriting Review', changes, proposed: P, reject: null, since: iso }); log('resubmitted the KYC update to Underwriting', 'send', chgLog(changes), k.key); }
      else { const n = S.kyc.reduce((m, x) => Math.max(m, x.n), 0) + 1; k = { n, key: 'kyc:' + n, caseId: 'CASE-' + String(S.nextCase++).padStart(3, '0'), status: 'Underwriting Review', changes, proposed: P, by: ME.name, role: ME.role, at: nowStr(), since: iso }; S.kyc.push(k); log('sent a KYC update to Underwriting', 'send', chgLog(changes), k.key); }
      rerender(); toast(`Sent to Underwriting as ${k.caseId}`);
    };
    drawer({ size: 'xl', title: k ? (k.isNew ? 'Edit and resubmit the business details' : 'Edit and resubmit the KYC update') : 'Edit application details', sub: esc(S.merchant.name),
      beforeClose(a) {
        if (saved || JSON.stringify(D) === orig) return true;
        confirmBox({ title: 'Discard changes?', body: 'Your changes to the application details won\'t be saved.', ok: 'Discard', danger: true }).then(ok => { if (ok) a.close(true); });
        return false;
      },
      render(a) {
        api = a; draw();
        a.body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.e; if (k && e.target.tagName !== 'SELECT') { setField(k, e.target.value); const sm = a.body.querySelector('[data-sum]'); if (sm) sm.innerHTML = summary(); } });
        a.body.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.e; if (k && e.target.tagName === 'SELECT') { setField(k, e.target.value); draw(); } });
        a.body.addEventListener('click', e => {
          const b = e.target.closest('[data-ea]'); if (!b) return; const i = +b.dataset.i;
          switch (b.dataset.ea) {
            case 'addLink': D.websites.push(''); draw(); setTimeout(() => { const n = a.body.querySelector(`#eW${D.websites.length - 1}`); n && n.focus(); }); break;
            case 'rmLink': D.websites.splice(i, 1); draw(); break;
            case 'store': D.storeImage = 'storefront-updated.jpg'; draw(); break;
            case 'addPay': { const p = { id: D.nextPayout++, type: b.dataset.t, name: '', bank: '', branch: '', holder: '', acct: '', provider: '', mobile: '', wholder: '' }; D.payouts.push(p); if (D.primary == null) D.primary = p.id; draw(); break; }
            case 'rmPay': D.payouts = D.payouts.filter(p => p.id !== i); if (D.primary === i) D.primary = D.payouts[0] ? D.payouts[0].id : null; draw(); break;
            case 'primary': D.primary = i; draw(); break;
          }
        });
      } });
  }
  /* Comments (after the first submission only): a running conversation on the application between the salesperson, managers and the onboarding team. */
  /* CASE IDs written in a comment become links to that case: on this application its drawer opens; on another application the
     page moves there with the case open. An ID that matches no case stays plain text. */
  function findCase(cid) {
    const id = String(cid).toUpperCase(), inSt = st => { if (!st) return null;
      const svc = Object.keys(st.cases || {}).find(k => String((st.cases[k] || {}).caseId).toUpperCase() === id); if (svc) return svc;
      const x = (st.kyc || []).concat(st.updates || []).find(k => String(k.caseId).toUpperCase() === id); return x ? x.key : null; };
    const here = inSt(S); if (here) return { local: here };
    try {
      const all = [JSON.parse(localStorage.getItem('sa-dir-final') || 'null')].concat(Object.values(JSON.parse(localStorage.getItem('kashierUwDemoApps') || '{}')));
      for (const st of all) { const k = st && st.appId && st.appId !== S.appId ? inSt(st) : null; if (k) return { app: st.appId, key: k, biz: (st.merchant || {}).name || st.appId }; }
    } catch (e) { /* storage unavailable */ }
    return null;
  }
  const linkCases = t => esc(t).replace(/\bCASE-\d{1,6}\b/gi, m => { const f = findCase(m); return f ? `<button type="button" class="cm-case" data-act="caseRef" data-c="${esc(m.toUpperCase())}" title="${f.local ? 'Open this case' : 'Open this case on ' + esc(f.biz)}">${esc(m.toUpperCase())}</button>` : m; });
  function openCaseRef(cid) {
    const f = findCase(cid); if (!f) { toast(`${cid} was not found`); return; }
    if (f.local) { if (caseDr && caseDr.api) caseDr.api.close(true); setTimeout(() => openFromQuery(f.local)); return; }
    location.href = `${SAD}application.html?app=${encodeURIComponent(f.app)}&case=${encodeURIComponent(f.key)}&as=${encodeURIComponent(ME.key)}`;
  }
  /* ---------- Case comments and case documents ----------
     Every case has a Comments tab: anyone working on it can comment, and @mentioning a user or a group emails them a link to the case.
     Every case has a Documents tab for documents and contracts that the case needs later (for example after a change). Who can add them
     and who can view them is a permission of each role. The comments of every case are also shown in the application's Comments. */
  const PEOPLE = [
    { n: 'Aya Muhammed', r: 'Salesperson', e: 'aya@kashier.io' }, { n: 'Nour Hamdy', r: 'Salesperson', e: 'nour@kashier.io' },
    { n: 'Nadia Salah', r: 'Sales Manager', e: 'nadia@kashier.io' }, { n: 'Karim Zaki', r: 'Head of Sales', e: 'karim@kashier.io' },
    { n: 'Rana Adel', r: 'Underwriting Agent', e: 'rana@kashier.io' }, { n: 'Hany Fathy', r: 'Operations', e: 'hany@kashier.io' },
    { n: 'Omar Hassan', r: 'Underwriting Agent', e: 'omar@kashier.io' }, { n: 'Salma Nabil', r: 'Underwriting Agent', e: 'salma@kashier.io' },
    { n: 'Layla Samir', r: 'Underwriting Manager', e: 'laylas@kashier.io' }
  ];
  const GROUPS = [
    { n: 'Underwriting team', m: ['Rana Adel', 'Omar Hassan', 'Salma Nabil', 'Layla Samir'] }, { n: 'Operations team', m: ['Hany Fathy'] },
    { n: 'Sales team', m: ['Aya Muhammed', 'Nour Hamdy'] },
    { n: 'Sales managers', m: ['Nadia Salah', 'Karim Zaki'] }
  ];
  const MENTIONABLE = PEOPLE.map(p => ({ n: p.n, sub: p.r, g: false })).concat(GROUPS.map(g => ({ n: g.n, sub: g.m.length + ' people', g: true })));
  const caseCms = key => { S.caseComments = S.caseComments || {}; return S.caseComments[key] || (S.caseComments[key] = []); };
  const mentionsIn = text => MENTIONABLE.filter(x => text.indexOf('@' + x.n) > -1).map(x => x.n);
  const recipientsOf = names => [...new Set([].concat.apply([], names.map(n => { const g = GROUPS.find(x => x.n === n); return g ? g.m : [n]; })))].filter(n => n !== ME.name);
  const withMentions = html => MENTIONABLE.reduce((h, x) => h.split('@' + esc(x.n)).join(`<span class="mention">@${esc(x.n)}</span>`), html);
  /* The case a key belongs to: its case ID and a short name, for the application's Comments. */
  function caseOfKey(key) {
    if (S.svc[key] && S.cases[key]) return { id: S.cases[key].caseId, name: label(key) };
    const k = (S.kyc || []).find(x => x.key === key); if (k) return { id: k.caseId, name: kycTitle(k) };
    const u = (S.updates || []).find(x => x.key === key); if (u) return { id: u.caseId, name: label(u.service) + (rateOnly(u) ? ' rate approval' : ' · Service update') };
    const t = (S.terms || []).find(x => x.key === key); if (t) return { id: t.caseId, name: 'POS terminals' };
    return { id: '', name: '' };
  }
  function postCaseComment(key, text) {
    const mentions = mentionsIn(text), to = recipientsOf(mentions), at = nowStr(), ref = caseOfKey(key);
    caseCms(key).push({ id: Date.now(), who: ME.name, role: ME.role, init: ME.init, t: at, text, mentions });
    log('commented on the case', 'pencil', text, key);
    if (to.length) S.log.unshift({ t: at, who: 'System', text: `emailed ${to.length === 1 ? to[0] : to.length + ' people'} about a mention`, ic: 'send', detail: `${mentions.map(m => '@' + m).join(', ')} · ${ref.id} · ${to.map(n => (PEOPLE.find(p => p.n === n) || {}).e || n).join(', ')}`, id: key });
    return to;
  }
  function cmItem(c, ref) {
    return `<li class="cm"><span class="pav" aria-hidden="true">${esc(c.init || c.who.split(' ').map(w => w[0]).join('').slice(0, 2))}</span><div class="cm-b"><div class="cm-h"><b>${esc(c.who)}</b><span class="cm-t num">${esc(whenStr(c.t))}</span>${ref && ref.id ? `<span class="cm-on">on ${linkCases(ref.id)} <span class="muted">${esc(ref.name)}</span></span>` : ''}</div><p>${withMentions(linkCases(c.text))}</p>${c.mentions && c.mentions.length ? `<div class="cm-mail">${icon('send', 'ic-14')}Emailed ${esc(c.mentions.map(m => '@' + m).join(', '))}</div>` : ''}</div></li>`;
  }
  function caseCmHTML(key) {
    const list = caseCms(key).slice().reverse();
    return `<section class="cd-s"><div class="cm-new"><span class="pav" aria-hidden="true">${esc(ME.init)}</span><div class="cm-f ccm-f"><label class="sr-only" for="ccmText">Add a comment</label><textarea class="inp" id="ccmText" data-ccm="${esc(key)}" placeholder="Write a comment. Type @ to mention a user or a group." aria-describedby="ccmH"></textarea><div class="ccm-sug" hidden></div><div class="cm-a"><span class="hint" id="ccmH">Mentioned users and groups get an email with a link to this case.</span><span class="sp"></span><button type="button" class="btn btn-primary btn-sm" data-ccm-post="${esc(key)}" disabled>Post comment</button></div></div></div>
      ${list.length ? `<ul class="cm-list">${list.map(c => cmItem(c)).join('')}</ul>` : '<p class="hint" style="margin:0">No comments yet.</p>'}</section>`;
  }
  /* Documents and contracts added on a case. The permission of each role: view, add, or both. */
  const DOC_PERM = { sales: { view: true, add: true }, manager: { view: true, add: false }, head: { view: true, add: false }, uw: { view: true, add: true } };
  const docPerm = () => { const p = DOC_PERM[ME.key] || { view: true, add: false }; return { view: p.view, add: p.add && !hostRO }; };
  const caseDocs = key => { S.caseDocs = S.caseDocs || {}; return S.caseDocs[key] || (S.caseDocs[key] = []); };
  /* What a case needs: the documents of the application that apply to it, the documents its own service triggers (channel, Bank Misr PSP
     annex), its PF contract, and its website links. A KYC update needs the business documents, a payout method its bank letter, and a
     terminals request the POS documents. */
  const ruleOk = r => !(r.entities && !r.entities.includes(S.entity)) && !(r.owners && !r.owners.includes(S.owner));
  const universalDocs = () => [...new Set([].concat.apply([], DOC_RULES.filter(r => !r.channel && !r.bankPsp && ruleOk(r)).map(r => r.docs)))];
  function caseNeeds(key) {
    const k = (S.kyc || []).find(x => x.key === key), u = (S.updates || []).find(x => x.key === key), t = (S.terms || []).find(x => x.key === key);
    const sid = S.svc[key] ? key : u ? u.service : null;
    let docs = [], contract = null, links = [];
    if (sid) {
      docs = universalDocs().concat(serviceDocs(sid).map(d => d.name));
      if (S.svc[sid].model === 'PF') contract = `${nmOf(sid)} - PF Contract`;
      if (chOf(sid) === 'Online') links = (S.websites || []).filter(Boolean);
    } else if (k) docs = isPayCase(k) ? ['Bank Account Letter / IBAN proof'] : universalDocs();
    else if (t) docs = [...new Set([].concat.apply([], DOC_RULES.filter(r => r.channel === 'POS' && ruleOk(r)).map(r => r.docs)))];
    return { docs: [...new Set(docs)].filter(n => DOCS[n]), contract, links };
  }
  function caseDocsHTML(key) {
    const p = docPerm(), l = caseDocs(key), added = l.filter(d => d.kind === 'doc'), cons = l.filter(d => d.kind === 'contract'), need = caseNeeds(key);
    const href = u => /^https?:\/\//i.test(u) ? u : 'https://' + u;
    const fa = (file, lbl) => `<div class="fa"><button type="button" class="btn btn-outline btn-sm" data-cdoc-view="${esc(file)}" data-l="${esc(lbl)}">${icon('eye', 'ic')}View</button><button type="button" class="btn btn-outline btn-sm" data-cdoc-dl="${esc(file)}">${icon('download', 'ic')}Download</button></div>`;
    // A submitted case always has every document it needs, so there is no missing state: only uploaded files are listed.
    const reqDoc = n => { const st = S.docs[n] || {}, sl = slotsOf(n); return sl.map(x => st[x] ? `<div class="frow"><div class="fi"><b>${esc(sl.length > 1 ? n + ' · ' + x : n)}</b><span class="muted">${esc(st[x])} · required</span></div>${fa(st[x], n)}</div>` : '').join(''); };
    const addedRow = d => `<div class="frow"><div class="fi"><b>${esc(d.type)}</b><span class="muted">${esc(d.file)} · added on this case by ${esc(d.by)} · ${esc(whenStr(d.at))}${d.note ? ' · ' + esc(d.note) : ''}</span></div>${fa(d.file, d.type)}</div>`;
    const conFile = need.contract && (S.reqContracts || {})[need.contract];
    const head = (title, kind) => `<div class="sub-hr"><h3 class="sub-h">${title}</h3>${p.add && kind ? `<button type="button" class="btn btn-outline btn-sm" data-cdoc-add="${kind}" data-k="${esc(key)}">${icon('plus', 'ic')}Add ${kind === 'doc' ? 'document' : 'contract'}</button>` : ''}</div>`;
    if (!p.view) return `<section class="cd-s"><p class="hint" style="margin:0 0 12px">Your access: add only.</p><div class="cdoc-g">${head('Documents', 'doc')}<p class="hint" style="margin:0">${need.docs.length + added.length} on this case. Your permission does not include viewing them.</p></div><div class="cdoc-g">${head('Contracts', 'contract')}<p class="hint" style="margin:0">${(need.contract ? 1 : 0) + cons.length} on this case.</p></div></section>`;
    const docRows = need.docs.map(reqDoc).join('') + added.map(addedRow).join('');
    const conRows = (need.contract ? (conFile ? `<div class="frow"><div class="fi"><b>${esc(need.contract)}</b><span class="muted">${esc(conFile)} · required</span></div>${fa(conFile, need.contract)}</div>` : '') : '') + cons.map(addedRow).join('');
    return `<section class="cd-s"><p class="hint" style="margin:0 0 12px">Every document and contract this case needs, and any added on the case later. Your access: ${p.add ? 'view and add' : 'view only'}.</p>
      <div class="cdoc-g">${head('Documents', 'doc')}${docRows ? `<div class="frows">${docRows}</div>` : '<p class="hint" style="margin:0">No documents for this case.</p>'}</div>
      <div class="cdoc-g">${head('Contracts', 'contract')}${conRows ? `<div class="frows">${conRows}</div>` : '<p class="hint" style="margin:0">No contract is needed for this case.</p>'}</div>
      ${need.links.length ? `<div class="cdoc-g"><h3 class="sub-h">Links</h3><div class="frows">${need.links.map(u => `<div class="frow"><div class="fi"><b>Website or social media</b><span class="muted">${esc(u)}</span></div><div class="fa"><a class="btn btn-outline btn-sm" href="${esc(href(u))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(u)} in a new tab">Open${icon('ext', 'ic')}</a></div></div>`).join('')}</div></div>` : ''}</section>`;
  }
  const caseDocCount = key => { const n = caseNeeds(key); return n.docs.reduce((m, d) => m + slotsOf(d).length, 0) + (n.contract ? 1 : 0) + caseDocs(key).length; };
  function openAddCaseDoc(key, kind) {
    const types = Object.keys(DOCS).concat(['Other']);
    modal({ title: kind === 'doc' ? 'Add a document to this case' : 'Add a contract to this case', sub: `${esc(caseOfKey(key).id)} · ${esc(caseOfKey(key).name)}`,
      body: `${kind === 'doc' ? `<div class="fld"><label for="cdT">Document type</label><select class="sel" id="cdT"><option value="">Select document type</option>${types.map(t => `<option>${esc(t)}</option>`).join('')}</select></div>` : `<div class="fld"><label for="cdT">Contract name</label><input class="inp" id="cdT" placeholder="e.g. Bank Misr PSP Agreement Annex"></div>`}
        <div class="fld"><span class="lbl" id="cdFl">File</span><input type="file" id="cdF" class="sr-only" accept=".pdf,.jpg,.jpeg,.png" aria-labelledby="cdFl" tabindex="-1"><div class="ups"><div class="up cdu" data-cdu></div></div></div>`,
      foot: `<button type="button" class="btn btn-outline" data-n>Cancel</button><button type="button" class="btn btn-primary" data-y disabled>Add ${kind === 'doc' ? 'document' : 'contract'}</button>`,
      bind(api) {
        const T = api.el.querySelector('#cdT'), F = api.el.querySelector('#cdF'), U = api.el.querySelector('[data-cdu]'), y = api.el.querySelector('[data-y]');
        let file = '';
        // The same upload row as the application's documents: a hint and an Upload button, then the file as a removable chip with Replace.
        const drawU = () => {
          U.innerHTML = file ? `<div class="tt">${fileChip(file, '', {})}</div><div class="acts"><button type="button" class="btn btn-outline btn-sm" data-cdu-pick>${icon('upload', 'ic')}Replace</button></div>`
            : `<div class="tt"><b>No file uploaded</b><span class="m">PDF, JPG or PNG · max 10 MB</span></div><div class="acts"><button type="button" class="btn btn-outline btn-sm" data-cdu-pick>${icon('upload', 'ic')}Upload file</button></div>`;
          U.querySelector('[data-cdu-pick]').onclick = () => F.click();
          const rm = U.querySelector('.file button'); if (rm) { rm.removeAttribute('data-act'); rm.onclick = () => { file = ''; F.value = ''; drawU(); ok(); }; }
        };
        const ok = () => { y.disabled = !T.value.trim() || !file; };
        F.onchange = () => { if (F.files[0]) file = F.files[0].name; drawU(); ok(); };
        T.oninput = T.onchange = ok; api.el.querySelector('[data-n]').onclick = api.close; drawU();
        y.onclick = () => { const d = { kind, type: T.value.trim(), file, by: ME.name, at: nowStr() }; caseDocs(key).push(d); log(`added ${kind === 'doc' ? 'a document' : 'a contract'} to the case: ${d.type}`, 'plus', d.file + (d.note ? ' · ' + d.note : ''), key); api.close(); rerender(); toast(`${d.type} added to ${caseOfKey(key).id}`); };
      } });
  }
  /* The extra tabs of every case drawer: Documents (when the role may view or add) and Comments. */
  const extraTabs = (key, tab) => `<button type="button" role="tab" aria-selected="${tab === 'cm'}" data-cdt="cm">Comments<span class="c">${caseCms(key).length}</span></button>`;
  const extraBody = (key, tab) => caseCmHTML(key);
  function commentsSection() {
    if (!submitted()) return '';   // available only after the first submission
    const ts = t => { const d = Date.parse(t); return isNaN(d) ? 0 : d; };
    const all = S.comments.map(c => ({ c, ref: null })).concat([].concat.apply([], Object.keys(S.caseComments || {}).map(k => S.caseComments[k].map(c => ({ c, ref: caseOfKey(k) })))));
    const list = all.sort((a, b) => ts(b.c.t) - ts(a.c.t));
    return `<section class="card sec" id="s-comments"><div class="sec-h"><div class="tt"><h2>Comments <span class="cnt">${list.length}</span></h2><p>Notes about this application and the comments left on its cases, visible to everyone working on it.</p></div></div>
      <div class="cm-new"><span class="pav" aria-hidden="true">${esc(ME.init)}</span><div class="cm-f"><label class="sr-only" for="cmText">Add a comment</label><textarea class="inp" id="cmText" data-path="commentDraft" placeholder="Write a comment…" aria-describedby="cmH">${esc(S.commentDraft)}</textarea><div class="cm-a"><span class="hint" id="cmH">Type a case ID, like <span class="nowrap">${esc(Object.values(S.cases).map(c => c.caseId).filter(Boolean)[0] || 'CASE-001')}</span>, to link to that case.</span><button type="button" class="btn btn-primary btn-sm" data-act="postComment">Post comment</button></div></div></div>
      ${list.length ? `<ul class="cm-list">${list.map(x => cmItem(x.c, x.ref)).join('')}</ul>` : '<p class="hint" style="margin:0">No comments yet.</p>'}</section>`;
  }
  function readOnlyView() {
    const head = profileHead(true);
    const live = S.order.filter(id => caseStatus(id) === 'Live'), canceled = S.order.filter(id => caseStatus(id) === 'Canceled');
    const pending = S.order.filter(id => !['Live', 'Canceled', 'New'].includes(caseStatus(id))); if (isApprover()) pending.sort((a, b) => (waitHours(b) || 0) - (waitHours(a) || 0)); const kycPending = S.kyc.filter(k => ['Underwriting Review', 'Rejected'].includes(k.status)), kycDone = S.kyc.filter(k => !['Underwriting Review', 'Rejected'].includes(k.status)), updPending = (S.updates || []).filter(updOpen), updDone = (S.updates || []).filter(u => !updOpen(u)), termPending = (S.terms || []).filter(t => ['Pending Review', 'Rejected'].includes(t.status)), termDone = (S.terms || []).filter(t => !['Pending Review', 'Rejected'].includes(t.status)), pendingN = pending.filter(id => caseStatus(id) !== 'New').length + kycPending.length + updPending.length + termPending.length;
    // The cases an approver can decide come first.
    const mineFirst = (l, f) => l.filter(f).concat(l.filter(x => !f(x))); const pend = mineFirst(pending, mineSvc), updP = mineFirst(updPending, u => myUpdRates(u).length > 0);
    const allCanceled = S.order.length > 0 && !pending.length && !live.length && !S.kyc.some(k => k.status !== 'Canceled');
    const banner = allCanceled ? `<div class="banner">${icon('info', 'ic-20')}<div><b>Every case on this application is canceled</b><p>No onboarding action is open. Reopen a case below, or request a new service to continue.</p></div></div>` : '';
    /* Active services: the live cases. Just the service and its full log, no detail view. */
    const activeSvc = `<section class="card sec"><div class="sec-h"><div class="tt"><h2>Active services</h2><p>Services that are live for the merchant, by channel.</p></div></div>${live.length ? CHANNELS.map(ch => { const ids = live.filter(id => chOf(id) === ch); return ids.length ? `<div class="ch-g"><div class="ch-h"><span class="ch-ic" aria-hidden="true">${icon(ch === 'Online' ? 'globe' : 'tablet', 'ic-16')}</span><b>${ch}</b><span class="cnt">${ids.length}</span></div><div class="crows">${ids.map(id => `<div class="crow"><div class="crow-m"><div class="crow-t"><b>${esc(nmOf(id))}</b><span class="sc ok">Active</span></div></div><div class="crow-a">${canEditLive() ? `<button type="button" class="btn btn-outline btn-sm" data-act="editLive" data-id="${esc(id)}" aria-label="Edit ${esc(label(id))}">${icon('pencil', 'ic')}Edit service</button>` : ''}<button type="button" class="btn btn-outline btn-sm" data-act="svcLogs" data-id="${esc(id)}" aria-label="View logs for ${esc(label(id))}">View logs</button></div></div>`).join('')}</div></div>` : ''; }).join('') : '<p class="hint" style="margin:0">No active services yet. A service appears here once its case goes live.</p>'}</section>`;
    const noPend = !pending.length && !kycPending.length && !updPending.length && !termPending.length, noOther = !canceled.length && !kycDone.length && !updDone.length && !termDone.length;
    const casesMsg = !S.order.length && !S.kyc.length && !(S.terms || []).length ? 'No cases yet.' : noPend && noOther ? 'No pending cases. Every case is live.' : noPend ? 'No pending cases.' : '';
    const cases = `<section class="card sec"><div class="sec-h"><div class="tt"><h2>Cases <span class="cnt" title="Pending cases">${pendingN}</span></h2><p>Each pending request is its own case with its own status: services, rate approvals, KYC updates and terminals. Open one to see its details and activity log.</p></div></div>${casesMsg ? `<p class="hint" style="margin:0">${casesMsg}</p>` : ''}${pending.length + canceled.length + S.kyc.length + (S.updates || []).length + (S.terms || []).length ? `<div class="crows">${pend.map(caseRow).join('')}${updP.map(updRow).join('')}${kycPending.map(kycRow).join('')}${termPending.map(termRow).join('')}${canceled.map(caseRow).join('')}${updDone.map(updRow).join('')}${kycDone.map(kycRow).join('')}${termDone.map(termRow).join('')}</div>` : ''}</section>`;
    const docs = [...requiredDocs().keys()].filter(docDone);
    const dl = rows => `<dl class="dl dl-s">${rows}</dl>`;
    const frow = (lbl, file, thumb) => `<div class="frow"><div class="fi-w">${thumb ? `<span class="fthumb" aria-hidden="true">${icon('photo', 'ic-24')}</span>` : ''}<div class="fi"><b>${esc(lbl)}</b><span class="muted">${esc(file)}</span></div></div><div class="fa"><button type="button" class="btn btn-outline btn-sm" data-act="viewFile" data-f="${esc(file)}" data-l="${esc(lbl)}">${icon('eye', 'ic')}View</button><button type="button" class="btn btn-outline btn-sm" data-act="dlFile" data-f="${esc(file)}">${icon('download', 'ic')}Download</button></div></div>`;
    const docRows = docs.flatMap(d => Object.entries(S.docs[d]).map(([slot, f]) => frow(slotsOf(d).length > 1 ? `${d} · ${slot}` : d, f)));
    /* Contracts follow the services on the application: one "<Method> - PF Contract" per PF method, as uploaded when the services were chosen.
       A contract of a service that is no longer on the application is not shown. Contracts added manually are always shown. */
    const conRows = requiredContracts().filter(r => S.reqContracts[r.label]).map(r => frow(r.label, S.reqContracts[r.label])).concat(S.contracts.filter(c => c.file).map(c => frow(c.label || 'Contract', c.file)));
    const info = `<div class="prof-info">
      <section class="card sec prof-wide"><h2 class="sub-h">Business details</h2>${dl(`<dt>Business name</dt><dd>${esc(S.merchant.name)}</dd><dt>Merchant type</dt><dd>${esc(S.entity)}</dd><dt>Industry</dt><dd>${esc(S.industry)}</dd><dt>Activities</dt><dd>${S.activities.map(esc).join(', ')}</dd><dt>Owner nationality</dt><dd>${esc(S.owner || 'Not set')}</dd>${hasCh('POS') ? `<dt>POS terminals</dt><dd>${termTotal() ? termTotal() + ' requested' : 'Not requested'}</dd>` : ''}${S.websites.map(x => x.trim()).filter(Boolean).length ? `<dt>Website / social media</dt><dd class="wl">${S.websites.map(x => x.trim()).filter(Boolean).map(u => `<a href="${esc(/^https?:\/\//i.test(u) ? u : 'https://' + u)}" target="_blank" rel="noopener" dir="ltr">${esc(u)}${icon('ext', 'ic-14')}</a>`).join('')}</dd>` : ''}${hasCh('POS') && S.storeImage ? `<dt>Store image</dt><dd><div class="st-row"><span class="fa"><button type="button" class="btn btn-outline btn-sm" data-act="viewFile" data-f="${esc(S.storeImage)}" data-l="Store image">${icon('eye', 'ic')}View</button><button type="button" class="btn btn-outline btn-sm" data-act="dlFile" data-f="${esc(S.storeImage)}">${icon('download', 'ic')}Download</button></span></div></dd>` : ''}`)}</section>
      ${legalCard()}
      <section class="card sec prof-wide"><div class="sub-hr"><h2 class="sub-h">Documents</h2>${docRows.length ? `<button type="button" class="btn btn-outline btn-sm" data-act="dlAll" data-k="docs" data-n="${docRows.length}">${icon('download', 'ic')}Download all (${docRows.length})</button>` : ''}</div>${docRows.length ? `<div class="frows">${docRows.join('')}</div>` : '<p class="hint" style="margin:0">None uploaded.</p>'}</section>
      <section class="card sec prof-wide"><div class="sub-hr"><h2 class="sub-h">Contracts</h2>${conRows.length ? `<button type="button" class="btn btn-outline btn-sm" data-act="dlAll" data-k="contracts" data-n="${conRows.length}">${icon('download', 'ic')}Download all (${conRows.length})</button>` : ''}</div>${conRows.length ? `<div class="frows">${conRows.join('')}</div>` : '<p class="hint" style="margin:0">None attached.</p>'}</section>
      <section class="card sec prof-wide" id="payout-card"><div class="sub-hr"><h2 class="sub-h">Payout methods ${payTag()}</h2></div>${payConfirmHTML()}${S.payouts.length ? payList() : '<p class="hint" style="margin:0">None added.</p>'}</section></div>`;
    return `${head}${banner}<div class="prof-g"><div class="prof-main">${info}${commentsSection()}</div><aside class="prof-side">${activeSvc}${cases}</aside></div>`;
  }

  /* ---------- Presets (prototype only) ---------- */
  function submitDemo() { (() => { if (Object.keys(S.caseComments || {}).some(k => S.caseComments[k].length)) return; S.caseComments = { 'Online Wallet': [{ id: 1, who: 'Aya Muhammed', role: 'Salesperson', init: 'AM', t: '09/06/2026, 05:30:00 PM', text: '@Karim Zaki the merchant moves 600K EGP a month to us if we match 0.6%. Can you look at this one first?', mentions: ['Karim Zaki'] }], 'POS Card': [{ id: 2, who: 'Layla Hassan', role: 'Underwriting', init: 'LH', t: '09/08/2026, 11:20:00 AM', text: '@Sales team please upload the store lease for the Heliopolis branch. I added the request on this case.', mentions: ['Sales team'] }] }; })(); if (hasCh('POS') && !hasTermCase()) { const r = stagedTerm() || { qty: 3, type: 'Smart POS', note: '' }; const t = createTermCase(r); S.termReq = null; S.terminals = ''; t.by = 'Aya Muhammed'; t.role = 'Salesperson'; t.at = '09/06/2026, 05:20:02 PM'; if (S.log[0] && S.log[0].id === t.key) S.log[0].t = t.at; } setTimeout(() => { if (S.appId) { addKybCase(); addPayoutCase(); save(); rerender(); } }); if (!S.comments.length) S.comments = [{ id: 1, who: 'Aya Muhammed', role: 'Salesperson', init: 'AM', t: '09/06/2026, 05:22:00 PM', text: 'The merchant wants to go live before Black Friday. Rates are justified in the submission.' }, { id: 2, who: 'Nadia Salah', role: 'Sales Manager', init: 'NS', t: '09/07/2026, 10:05:00 AM', text: 'Approved the card rates. Waiting on the wallet decision from the Head of Sales.' }]; if (!S.mid) S.mid = (new URLSearchParams(location.search).get('mid')) || 'MID-10200-100'; S.log.forEach(e => { if (e.t.slice(0, 10) === nowStr().slice(0, 10)) e.t = '09/02/2026, 09:00:00 AM'; }); S.appId = 'APP-24081306'; S.submittedAt = '06 Sept 2026'; S.submittedBy = 'Aya Muhammed'; S.submitComment = 'Two rates below published, both justified. The merchant wants to go live before Black Friday.'; S.order.forEach(id => { setCase(id, caseRoute(id)); S.log.unshift({ t: '09/06/2026, 05:20:01 PM', who: 'Aya Muhammed', text: `submitted the ${label(id)} case`, ic: 'send', detail: `${S.cases[id].caseId} · ${S.cases[id].status}`, id }); }); S.log.unshift({ t: '09/06/2026, 05:20:00 PM', who: 'Aya Muhammed', text: 'submitted the application', ic: 'send', detail: 'Application ID APP-24081306' }); }
  function rejectDemo(target) {
    const fl = flagged(), wid = (fl.find(f => f.id === (target || 'Online Wallet')) || fl[0]).id, ws = fl.filter(f => f.id === wid), b = target ? null : fl.find(f => f.id !== wid);
    if (b) S.decisions[b.key] = { decision: 'approved', by: 'Nadia Salah', role: 'Sales Manager', comment: '', rate: b.sel.rate, fee: b.sel.fee, at: '09/07/2026, 10:02:00 AM' };
    ws.forEach((w, k) => { S.decisions[w.key] = { decision: 'rejected', by: 'Karim Zaki', role: 'Head of Sales', comment: wid === 'Online Wallet' ? '0.6% is below cost for this volume. 0.85% is the lowest we can offer.' : k === 0 ? 'This rate is below cost for this volume. Please quote a higher rate.' : 'Same reason as the first rate.', rate: w.sel.rate, fee: w.sel.fee, at: '09/07/2026, 11:40:00 AM' }; delete S.just[w.key]; });
    settleCases();
  }
  /* The Underwriting team returns a case after the rates were already approved (documents, KYC and so on). */
  function uwRejectDemo(id) {
    setCase(id, 'Rejected', { reject: { source: 'uw', by: 'Underwriting team', role: 'Underwriting', comment: 'Commercial Registration is expired. Upload a valid copy.', at: '09/10/2026, 02:30:00 PM' } });
    S.log.unshift({ t: '09/10/2026, 02:30:00 PM', who: 'Underwriting team', text: `rejected the ${label(id)} case`, ic: 'xcircle', detail: 'Commercial Registration is expired. Upload a valid copy.', id });
  }
  function preset(name) {
    const as = S.viewAs;
    S = blankState(); S.viewAs = as;
    if (name === 'waiting' || name === 'returned') { preset('ready'); submitDemo(); if (name === 'returned') rejectDemo(); return; }
    if (name === 'new') return;
    addService('Online Card'); applyRule('Online Card', 0, sortedRules('Online Card')[0], false);
    addService('Online Wallet'); S.svc['Online Wallet'].lines[0].rates.selling = { rate: '0.6', fee: '1.5' }; S.svc['Online Wallet'].lines[0].custom = true;
    addService('POS Card'); S.svc['POS Card'].lines[0].bank = 'National Bank of Egypt'; S.svc['POS Card'].lines[0].rates = { local: { rate: '1.8', fee: '2' } };
    addService('Online Bank Installments'); applyRule('Online Bank Installments', 0, sortedRules('Online Bank Installments').find(r => r.bank === 'Bank Misr'), false); S.svc['Online Bank Installments'].lines[0].plans = [3, 6, 12];
    S.terminals = name === 'ready' ? '3' : '';
    S.websites = ['www.deltapharma.eg'];
    S.docs['National ID'] = { 'Front side': 'national-id-front.jpg', 'Back side': 'national-id-back.jpg' };
    S.legal = { ownerName: 'Nourhan Adel Mostafa', ownerIdNo: '28703120101234' }; S.legalSrc = { ownerName: 'National ID', ownerIdNo: 'National ID' };
    if (name === 'ready') {
      Object.assign(S.legal, { legalForm: 'LLC', addr1: '14 El Hegaz St, Heliopolis', city: 'CAIRO', taxNo: '412378965', crNo: '184522' }); S.legalSrc = {};
      S.svc['POS Card'].lines[0].rates['intl-EGP'] = { rate: '2.7', fee: '3' };
      S.storeImage = 'storefront-heliopolis.jpg';
      S.docs['Commercial Registration (CR)'] = { File: 'cr-delta-pharma.pdf' };
      S.payouts = [{ id: 1, type: 'bank', name: '', bank: 'National Bank of Egypt', branch: 'Heliopolis', holder: 'Delta Pharma Group', acct: '1002345678901', provider: '', mobile: '', wholder: '' }]; S.primary = 1; S.nextPayout = 2;
      requiredContracts().forEach(r => { S.reqContracts[r.label] = r.label.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-signed.pdf'; });
      // The sample application is complete: every required document is uploaded.
      [...requiredDocs().keys()].forEach(n => { S.docs[n] = S.docs[n] || {}; slotsOf(n).forEach(sl => { if (!S.docs[n][sl]) S.docs[n][sl] = n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + (sl === 'File' ? '' : '-' + sl.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '.pdf'; }); });
      S.svc['Online Bank Installments'].lines[0].rates.selling = { rate: '0.9', fee: '1.5' }; S.svc['Online Bank Installments'].lines[0].custom = true;
      flagged().forEach(f => { S.just[f.key] = f.id === 'Online Wallet' ? 'Moving 600K EGP/month from a competitor that charges 0.6% on wallets.' : 'Large grocery baskets; installments drive their loyalty programme.'; S.justMeta = S.justMeta || {}; S.justMeta[f.key] = { by: 'Aya Muhammed', at: '09/06/2026, 05:18:00 PM' }; });
    }
    S.log.unshift({ t: nowStr(), who: ME.name, text: 'started the application', ic: 'pencil' });
  }

  /* ---------- Events ---------- */
  const setPath = (p, v) => { const ks = p.split('.'); let o = S; while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = v; };
  let rendering = false;
  function rerender(opts = {}) {
    if (!opts.keepPop) closePop();
    const ae = document.activeElement, fid = ae && ae.id, sel = ae && 'selectionStart' in ae ? [ae.selectionStart, ae.selectionEnd] : null;
    const sx = scrollX, sy = scrollY;
    save(); rendering = true;
    try {
      V.render();
      bindStatic(); V.afterRender && V.afterRender();
    } finally { rendering = false; }
    if (caseDr && caseDr.api && caseDr.api.el.isConnected) caseDr.draw();
    scrollTo(sx, sy);
    if (fid) { const n = document.getElementById(fid); if (n && n !== document.activeElement) { n.focus({ preventScroll: true }); if (sel && 'setSelectionRange' in n) try { n.setSelectionRange(sel[0], sel[1]); } catch (e) { } } }
    if (opts.keepPop && popEl && popBtn && !popBtn.isConnected) { const nb = document.querySelector(`[data-act="${popBtn.dataset.act}"]`); if (nb) { popBtn = nb; nb.setAttribute('aria-expanded', 'true'); } }
  }
  /* Typing updates only the live regions, so focus and caret stay put. */
  function soft() { save(); document.querySelectorAll('[data-live]').forEach(el => { const f = V.live && V.live[el.dataset.live]; if (f) el.innerHTML = f(el); }); }
  const fake = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ACT = {
    logs: () => openLogs(),
    viewFile: d => { drawer({ size: 'xl', title: esc(d.l), sub: esc(d.f), render(api) { api.body.innerHTML = `<div class="fprev fprev-lg">${icon('doc', 'ic-24')}<b>${esc(d.f)}</b><span class="hint">Preview of the uploaded file. The prototype does not store real files.</span></div>`; api.foot.innerHTML = `<span class="sp"></span><button type="button" class="btn btn-outline" data-n>Close</button><button type="button" class="btn btn-primary" data-y>${icon('download', 'ic')}Download</button>`; api.foot.querySelector('[data-n]').onclick = () => api.close(); api.foot.querySelector('[data-y]').onclick = () => toast(`Downloading ${d.f}`); } }); return false; },
    dlFile: d => { toast(`Downloading ${d.f}`); return false; },
    svcLogs: d => { const id = d.id; drawer({ size: 'md', title: 'Activity log', sub: `${esc(label(id))} · ${esc((S.cases[id] || {}).caseId || '')}`, render(api) { api.body.innerHTML = caseLogHTML(id); } }); return false; },
    dlAll: d => { const f = d.k === 'docs' ? 'documents' : 'contracts'; toast(`Downloading ${d.n} file${+d.n === 1 ? '' : 's'} as ${f}-${S.appId.toLowerCase()}.zip`); return false; },
    reqSvc: () => { if (!canEditApp() || !submitted()) return false; startAdding(); rerender(); scrollTo(0, 0); return false; },
    cancelAdd: () => { confirmBox({ title: 'Cancel this service request?', body: newIds().length ? `${newIds().map(label).map(esc).join(', ')} won't be requested.` : 'Nothing is requested.', ok: 'Cancel request', danger: true }).then(ok => { if (ok) { cancelAdding(); rerender(); scrollTo(0, 0); } }); return false; },
    sendPayLink: () => { if (!canEditApp() || !S.payouts.length) return false; const again = !!PC(); sendPayoutLink(again); rerender(); toast(again ? 'Link sent again to the merchant' : 'Confirmation link sent to the merchant'); return false; },
    editGeneral: () => { if (canEditApp()) openEditGeneral(); return false; },
    termReq: () => { openTermsRequest({ title: 'Request POS terminals', existing: stagedTerm(), label: 'Save request', save: r => { S.termReq = r; S.terminals = ''; log(`requested ${r.qty} POS terminal${r.qty === 1 ? '' : 's'}`, 'device'); rerender(); } }); return false; },
    termRm: () => { S.termReq = null; S.terminals = ''; },
    termNew: () => { openTermsRequest({ title: 'Request POS terminals', label: 'Send for review', save: r => { const t = createTermCase(r); rerender(); toast(`Sent to Underwriting as ${t.caseId}`); } }); return false; },
    planAll: d => { const l = S.svc[d.id].lines[+d.li], all = plansOf(l).length === plansFor(l.bank).length; l.plans = all ? [] : plansFor(l.bank).slice(); log(`${all ? 'cleared' : 'selected'} every installment plan of ${label(d.id)} · ${l.bank}`, 'pencil', '', d.id); },
    openTerm: d => { const t = termByKey(d.id); t && openTermCase(t); return false; },
    termApprove: d => { const t = termByKey(d.id); t && termApprove(t); },
    termReject: d => { const t = termByKey(d.id); t && termReject(t); return false; },
    termFix: d => { const t = termByKey(d.id); t && termFix(t); return false; },
    openKyc: d => { const k = kycById(d.id); k && openKycCase(k); return false; },
    openUpd: d => { const u = updById(d.id); u && openUpdCase(u); return false; },
    caseRef: d => { openCaseRef(d.c); return false; },
    appNav: () => { if (caseDr && caseDr.api) caseDr.api.close(true); try { const q = new URLSearchParams(location.search); q.delete('case'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '')); } catch (e) { /* no history */ } scrollTo(0, 0); return false; },
    editLive: d => { if (canEditLive() && S.svc[d.id]) editLive(d.id, openUpdOf(d.id)); return false; },
    kycApprove: d => { const k = kycById(d.id); k && kycApprove(k); },
    kycReject: d => { const k = kycById(d.id); k && kycReject(k); return false; },
    kycFix: d => { const k = kycById(d.id); k && openEditGeneral(k); return false; },
    postComment: () => { const t = (S.commentDraft || '').trim(); if (!t) { toast('Write a comment first'); return false; } S.comments.push({ id: S.comments.length + 1, who: ME.name, role: ME.role, init: ME.init, t: nowStr(), text: t }); S.commentDraft = ''; log('added a comment', 'pencil', t); },
    fix: () => { S.fixing = true; scrollTo(0, 0); },
    stopFix: () => { S.fixing = false; scrollTo(0, 0); },
    svcDocs: d => { openServiceSetup(d.id); return false; },
    submitCase: d => submitCase(d.id),
    openCase: d => { openCase(d.id); return false; },
    cancel: d => openCancel(d.id),
    reopen: d => openReopen(d.id),
    submit: () => openSubmit(),
    justify: () => openJustify(),
    entity: d => { if (S.entity !== d.v) { log(`changed Merchant Type from ${S.entity || 'none'} to ${d.v}`); S.entity = d.v; reprice('merchant type'); } },
    owner: d => { S.owner = S.owner === d.v ? '' : d.v; },
    acts: (d, el) => openActivities(el),
    rmAct: d => setActivity(d.v, false),
    pricing: d => openPricing(d.id, +d.li),
    addInst: d => { const c = S.svc[d.id]; const used = c.lines.map(l => l.bank); const nb = BANKS.find(b => !used.includes(b)); const l = blankLine(); l.bank = nb || ''; c.lines.push(l); log(`added institution: ${label(d.id)} · ${l.bank}`, 'plus'); },
    rmInst: d => { const c = S.svc[d.id]; const l = c.lines.splice(+d.li, 1)[0]; log(`removed institution: ${label(d.id)} · ${l.bank}`, 'x'); },
    rmSvc: d => removeService(d.id),
    addLink: () => { S.websites.push(''); setTimeout(() => document.getElementById('ws' + (S.websites.length - 1))?.focus()); },
    rmLink: d => S.websites.splice(+d.i, 1),
    upDoc: d => { S.docs[d.n] = S.docs[d.n] || {}; S.docs[d.n][d.sl] = fake(d.n) + (d.sl === 'File' ? '' : '-' + fake(d.sl)) + '.pdf'; log(`uploaded document: ${d.n}${d.sl === 'File' ? '' : ' (' + d.sl + ')'}`, 'upload'); readDoc(d.n); },
    rmDoc: d => { delete S.docs[d.n][d.sl]; if (d.n === TAX_DOC) S.taxInvoice = false; },
    upStore: () => { S.storeImage = 'storefront.jpg'; log('uploaded Store Image', 'upload'); },
    rmStore: () => { S.storeImage = ''; },
    addPay: d => { const p = { id: S.nextPayout++, type: d.t, name: '', bank: '', branch: '', holder: '', acct: '', provider: '', mobile: '', wholder: '' }; S.payouts.push(p); if (S.primary == null) S.primary = p.id; setTimeout(() => document.querySelector(`#pay-${p.id} input, #pay-${p.id} select`)?.focus()); },
    rmPay: d => { S.payouts = S.payouts.filter(p => p.id !== +d.i); if (S.primary === +d.i) S.primary = S.payouts[0] ? S.payouts[0].id : null; },
    primary: d => { S.primary = +d.i; },
    upReqC: d => { S.reqContracts[d.l] = fake(d.l) + '-signed.pdf'; log(`uploaded contract: ${d.l}`, 'upload'); },
    rmReqC: d => { delete S.reqContracts[d.l]; },
    addCon: () => { const c = { id: S.nextContract++, label: '', file: '' }; S.contracts.push(c); setTimeout(() => document.getElementById('ct' + c.id)?.focus()); },
    rmCon: d => { S.contracts = S.contracts.filter(c => c.id !== +d.i); },
    upCon: d => { const c = S.contracts.find(x => x.id === +d.i); c.file = (fake(c.label) || 'contract') + '.pdf'; },
    rmConF: d => { S.contracts.find(x => x.id === +d.i).file = ''; },
    goto: d => V.onGoto && V.onGoto(d.t),
    approve: d => { const f = flagged().find(x => x.key === d.k); if (f) { decide(f, 'approved'); toast(`Rate approved: ${label(f.id)}`); } },
    reject: d => { const f = flagged().find(x => x.key === d.k); if (f) openReject(f); return false; },
    watch: () => { S.watch[ME.key] = !S.watch[ME.key]; toast(S.watch[ME.key] ? 'Watching: you will be emailed about every change to this application' : 'Stopped watching this application'); }
  };
  const CHG = {
    legal: el => { LG()[el.dataset.k] = el.value; S.visited['lg_' + el.dataset.k] = true; if (S.legalSrc) delete S.legalSrc[el.dataset.k]; },
    industry: el => { const v = el.value; if (v && !S.activities.includes(v)) S.activities.unshift(v); log(`changed Industry from ${S.industry || 'none'} to ${v || 'none'}`); S.industry = v; reprice("activities'"); },
    model: el => { const c = S.svc[el.dataset.id]; c.model = el.value; if (el.value !== 'PSP') delete c.rateMode; if (el.value === 'PF') c.currencies = ['EGP']; c.lines.forEach(l => { if (!l.rule) l.rates = {}; }); log(`changed Model of ${label(el.dataset.id)} to ${el.value}`); reprice('model'); },
    plan: el => { const l = S.svc[el.dataset.id].lines[+el.dataset.li], p = +el.value; l.plans = el.checked ? [...new Set(plansOf(l).concat(p))] : plansOf(l).filter(x => x !== p); log(`${el.checked ? 'added' : 'removed'} the ${p}-month plan of ${label(el.dataset.id)}${l.bank ? ' · ' + l.bank : ''}`, 'pencil', '', el.dataset.id); },
    bank: el => { const c = S.svc[el.dataset.id], l = c.lines[+el.dataset.li]; l.bank = el.value; if (l.plans) l.plans = plansOf(l); if (l.rule) { l.rule = null; l.custom = Object.keys(l.rates).length > 0; } },
    cur: el => { const c = S.svc[el.dataset.id]; c.currencies = el.checked ? [...new Set(c.currencies.concat(el.value))] : c.currencies.filter(x => x !== el.value); if (!c.currencies.length) c.currencies = ['EGP']; },
    op: el => { const c = S.svc[el.dataset.id]; c.ops = el.checked ? c.ops.concat(el.value) : c.ops.filter(x => x !== el.value); },
    tax: el => { S.taxInvoice = el.checked; },
    pay: el => { const p = S.payouts.find(x => x.id === +el.dataset.pay); p[el.dataset.k] = el.value; if (el.dataset.k === 'bank') p.branch = ''; S.visited['p' + p.id] = true; }
  };
  let bound = false;
  function bindStatic() {
    if (bound) return; bound = true;
    const sugFor = ta => { const before = ta.value.slice(0, ta.selectionStart), m = /@([A-Za-z]*(?: [A-Za-z]*)?)$/.exec(before); return m ? { q: m[1].toLowerCase(), at: before.length - m[0].length } : null; };
    document.addEventListener('input', e => {
      const ta = e.target.closest && e.target.closest('textarea[data-ccm]'); if (!ta) return;
      const box = ta.parentNode.querySelector('.ccm-sug'), post = ta.closest('.cd-s').querySelector('[data-ccm-post]'); post.disabled = !ta.value.trim();
      const m = sugFor(ta), opts = m ? MENTIONABLE.filter(x => x.n.toLowerCase().startsWith(m.q) || x.n.toLowerCase().split(' ').some(w => w.startsWith(m.q))).slice(0, 6) : [];
      box.hidden = !opts.length;
      box.innerHTML = opts.map(x => `<button type="button" data-ccm-pick="${esc(x.n)}">${icon(x.g ? 'users' : 'user', 'ic-14')}<b>${esc(x.n)}</b><span class="muted">${esc(x.sub)}</span></button>`).join('');
    });
    document.addEventListener('click', e => {
      const pick = e.target.closest('[data-ccm-pick]');
      if (pick) { const box = pick.closest('.ccm-sug'), ta = box.parentNode.querySelector('textarea[data-ccm]'), m = sugFor(ta); if (m) { const v = ta.value, end = ta.selectionStart, ins = '@' + pick.dataset.ccmPick + ' '; ta.value = v.slice(0, m.at) + ins + v.slice(end); ta.focus(); ta.selectionStart = ta.selectionEnd = m.at + ins.length; } box.hidden = true; ta.dispatchEvent(new Event('input', { bubbles: true })); return; }
      const post = e.target.closest('[data-ccm-post]');
      if (post) { const ta = post.closest('.cd-s').querySelector('textarea[data-ccm]'), text = ta.value.trim(); if (!text) return; const to = postCaseComment(post.dataset.ccmPost, text); rerender(); toast(to.length ? `Comment posted. Emailed ${to.length === 1 ? to[0] : to.length + ' people'}.` : 'Comment posted'); return; }
      const add = e.target.closest('[data-cdoc-add]'); if (add) { openAddCaseDoc(add.dataset.k, add.dataset.cdocAdd); return; }
      const vw = e.target.closest('[data-cdoc-view]'); if (vw) { ACT.viewFile({ f: vw.dataset.cdocView, l: vw.dataset.l }); return; }
      const dl = e.target.closest('[data-cdoc-dl]'); if (dl) { toast('Downloading ' + dl.dataset.cdocDl); return; }
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b || b.disabled || !(b.closest('#page,.pop,.drawer[data-sa]') || (b.classList.contains('cm-case') || b.classList.contains('app-nav')))) return;
      const f = ACT[b.dataset.act] || (V.act && V.act[b.dataset.act]); if (!f) return;
      e.preventDefault();
      const keep = f(b.dataset, b);
      if (!['logs', 'cancel', 'reopen', 'submit', 'submitCase', 'svcDocs', 'openCase', 'termNew', 'termReq', 'openTerm', 'termReject', 'termFix', 'openKyc', 'openUpd', 'editLive', 'caseRef', 'sendPayLink', 'reqSvc', 'cancelAdd', 'kycReject', 'kycFix', 'editGeneral', 'dlAll', 'viewFile', 'dlFile', 'svcLogs', 'justify', 'acts', 'pricing', 'goto'].includes(b.dataset.act) && keep !== false) rerender();
    });
    document.addEventListener('change', e => {
      const el = e.target; const k = el.dataset && el.dataset.actChange; if (!k) return;
      const f = CHG[k] || (V.chg && V.chg[k]); if (!f) return; f(el); rerender();
    });
    document.addEventListener('input', e => {
      const el = e.target, d = el.dataset || {};
      if (d.path) { setPath(d.path, el.value); if (d.path.startsWith('legal.') && S.legalSrc && S.legalSrc[d.path.slice(6)]) { delete S.legalSrc[d.path.slice(6)]; const h = el.parentNode.querySelector('.lg-src'); h && h.remove(); } }
      else if (d.rate) { const [id, li, key, part] = d.rate.split('|'); const line = S.svc[id].lines[+li]; line.rates[key] = line.rates[key] || { rate: '', fee: '' }; line.rates[key][part] = el.value.replace(',', '.'); if (line.rule) line.custom = true; }
      else if (d.web != null) S.websites[+d.web] = el.value;
      else if (d.note) S.svc[d.note].notes = el.value;
      else if (d.pay) { const p = S.payouts.find(x => x.id === +d.pay); p[d.k] = el.value; }
      else if (d.con) { S.contracts.find(x => x.id === +d.con).label = el.value; }
      else if (d.term != null) S.terminals = el.value;
      else if (d.rq) { const [id, k] = d.rq.split('|'); S.svc[id].req = Object.assign({}, REQ0, S.svc[id].req, { [k]: el.value.replace(k === 'orders' ? /[^\d]/g : /[^\d.]/g, '') }); }
      else if (V.input && V.input(el)) { }
      else return;
      soft();
    });
    document.addEventListener('focusout', e => {
      const el = e.target, d = el.dataset || {};
      if (rendering || !el.isConnected) return;
      if (d.path && d.path.startsWith('merchant.')) { S.visited.merchant = true; setTimeout(() => rerender()); }
      else if (d.path && d.path.startsWith('legal.')) { S.visited['lg_' + d.path.slice(6)] = true; setTimeout(() => rerender()); }
      else if (d.rate || d.web != null || d.term != null || d.pay) { if (d.pay) S.visited['p' + d.pay] = true; setTimeout(() => { const a = document.activeElement; if (!a || !a.closest || !a.closest('.modal,.drawer:not([data-sa]),.pop')) rerender(); }); }
    });
  }

  /* ---------- Shell ---------- */
  /* Agent-portal navigation, grouped as on staging. My Applications sits under Merchants. */
  const IN_SA = /\/sales-applications\//.test(location.pathname), UP = IN_SA ? '../' : '', SAD = IN_SA ? '' : 'sales-applications/';
  const NAV = [['', [['home', 'Home']]],
    ['Merchants', [['user-group', 'My Applications', IN_SA, SAD + 'list.html'], ['inbox-stack', 'Cases', false, UP + 'cases.html'], ['building-storefront', 'Merchants'], ['briefcase', 'Business Industries'], ['document-text', 'Document Types'], ['clipboard-document-check', 'Document Rules']]],
    ['Payments', [['shopping-bag', 'Orders'], ['arrows-right-left', 'Transfers'], ['scale', 'Reconciliation']]],
    ['Settlements', [['calendar-days', 'Settlement Windows'], ['bolt', 'Instant Settlements'], ['arrow-path-rounded-square', 'Automated Settlement'], ['wallet', 'Accounts'], ['lock-closed', 'On-Hold'], ['sun', 'Vacations']]],
    ['Products', [['gift', 'Bundles'], ['banknotes', 'Lending'], ['rectangle-group', 'Kashier Services']]],
    ['Configuration', [['credit-card', 'BIN Management'], ['building-library', 'Financial Institutions'], ['receipt-percent', 'Pricing Rules'], ['rectangle-stack', 'PCC Templates']]],
    ['POS', [['device-tablet', 'Terminals'], ['queue-list', 'Kashier POS Batches'], ['inbox-stack', 'POS Bank Batches'], ['key', 'POS Key Exchanges']]],
    ['Team', [['users', 'User Management'], ['shield-check', 'Roles & Permissions']]]];
  const navIcon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${(window.AGENT_ICONS || {})[n] || ''}</svg>`;
  const navLink = ([i, l, cur, href]) => `<a href="${href || '#'}" class="nlink" ${cur || (href && location.pathname.endsWith(href.replace(/^(\.\.\/|sales-applications\/)/, '').replace(/^/, '/'))) ? 'aria-current="page"' : ''}>${navIcon(i)}<span>${esc(l)}</span></a>`;
  /* Prototype bar links: one list for every page, so order and labels never drift. */
  const PAGES = [['list.html', 'List', 'My Applications list'], ['application.html', 'Application', 'The chosen application form'], ['variant-a.html', 'A · Rail', 'Sections + sticky rail'], ['variant-b.html', 'B · Steps', 'Full-page steps'], ['variant-c.html', 'C · Blocks', 'Services first, inline blocks'], ['compare.html', 'Compare', 'A, B and C side by side'], ['audit.html', 'Audit', 'Audit of the current prototype']];
  function shell() {
    const qs = new URLSearchParams(location.search);
    const here = location.pathname.split('/').pop() || 'application.html';
    document.body.innerHTML = `<div class="proto" role="navigation" aria-label="Prototype controls"><b>Sales Applications</b>
      <span class="grp">${PAGES.map(([href, l, t]) => `<a href="${SAD}${href}" title="${t}" ${href === here ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</span>
      <span class="sp"></span>
      <span class="grp">${V.protoControls ? V.protoControls() : '<label class="lbl" for="preset">State</label><select id="preset"><option value="">Keep my changes</option><option value="new">New lead</option><option value="progress">In progress</option><option value="ready">Ready to submit</option><option value="waiting">Submitted · waiting approval</option><option value="returned">Returned · rate rejected</option></select><label class="lbl" for="viewAs">View as</label><select id="viewAs">' + Object.values(ROLES).map(r => `<option value="${r.key}" ${r.key === ME.key ? 'selected' : ''}>${r.role}</option>`).join('') + '</select>'}<button type="button" id="rtl" aria-pressed="${document.dir === 'rtl'}">RTL</button></span></div>
      <div class="app"><aside class="sidebar sidenav" id="sidebar" aria-label="Main"><a href="#" class="logo"><img src="${UP}img/Kashier-logo.svg" alt="Kashier"></a><nav class="routes">${NAV.map(([g, items], gi) => g ? `<div class="ngrp"><button type="button" class="ngrp-t" aria-expanded="true" aria-controls="ng${gi}">${g}<svg class="ic-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${(window.AGENT_ICONS || {})['chevron-down'] || ''}</svg></button><div class="ngrp-l" id="ng${gi}">${items.map(navLink).join('')}</div></div>` : items.map(navLink).join('')).join('')}</nav></aside>
      <div class="nav-scrim" id="navScrim"></div>
      <div class="main-col"><header class="mbar"><button class="icon-btn" id="navOpen" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false">${icon('menu', 'ic-24')}</button><img class="mlogo" src="${UP}img/Kashier-logo.svg" alt="Kashier"><span class="pav">${ME.init}</span></header>
      <main class="container" id="main"><div id="page"></div></main></div></div>`;
    const open = v => { document.getElementById('sidebar').classList.toggle('open', v); document.getElementById('navScrim').classList.toggle('show', v); document.getElementById('navOpen').setAttribute('aria-expanded', v); };
    document.getElementById('navOpen').onclick = () => open(true); document.getElementById('navScrim').onclick = () => open(false);
    document.querySelectorAll('.ngrp-t').forEach(b => b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
    if (V.bindProto) V.bindProto();
    if (document.getElementById('viewAs')) document.getElementById('viewAs').onchange = e => { S.viewAs = e.target.value; ME = ROLES[S.viewAs]; rerender(); toast(`Viewing as ${ME.role}`); };
    if (document.getElementById('preset')) document.getElementById('preset').onchange = e => { if (!e.target.value) return; preset(e.target.value); V.reset && V.reset(); e.target.value = ''; scrollTo(0, 0); rerender(); toast('Prototype state loaded'); };
    document.getElementById('rtl').onclick = e => { const r = document.dir !== 'rtl'; document.dir = r ? 'rtl' : 'ltr'; e.target.setAttribute('aria-pressed', r); };
    if (qs.get('state')) preset(qs.get('state'));
    /* Opening a submitted application from the list: ?state=ready&status=Underwriting%20Review */
    /* Opening a submitted application from the list: ?state=ready&cases=Online%20Card~Live|Online%20Wallet~Rejected (service~status per case) */
    if (qs.get('cases') || (qs.get('status') && qs.get('status') !== 'New')) {
      const only = (qs.get('cases') || '').split('|').filter(Boolean).map(x => x.split('~')[0]);
      if (only.length) S.order.slice().filter(id => !only.includes(id)).forEach(id => removeService(id, { quiet: true }));
      submitDemo();
      const want = {}; if (qs.get('status')) S.order.forEach(id => { want[id] = qs.get('status'); });
      const hrs = {}; (qs.get('cases') || '').split('|').filter(Boolean).forEach(x => { const [id, rest] = x.split('~'), [st, h] = String(rest).split('@'); if (S.svc[id]) { want[id] = st; if (h) hrs[id] = +h; } });
      const since = new Date((qs.get('since') || '2026-10-20') + 'T12:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      Object.keys(want).forEach(id => {
        const st = want[id];
        const kind = String(st).split(':')[1], st0 = String(st).split(':')[0];
        if (st0 === 'Rejected' && kind === 'uw') { flagged().filter(f => f.id === id && !decisionOf(f)).forEach(f => { S.decisions[f.key] = { decision: 'approved', by: f.approver === 'Head of Sales' ? 'Karim Zaki' : 'Nadia Salah', role: f.approver, comment: '', rate: f.sel.rate, fee: f.sel.fee, at: '09/07/2026, 10:02:00 AM' }; }); S.log.unshift({ t: '09/07/2026, 10:00:00 AM', who: 'System', text: `moved the ${label(id)} case to Underwriting Review`, ic: 'check', id }); uwRejectDemo(id); }
        else if (st0 === 'Rejected') { rejectDemo(id); }
        else {
          if (!['Waiting Rate Approval', 'New'].includes(st)) flagged().filter(f => f.id === id && !decisionOf(f)).forEach(f => { S.decisions[f.key] = { decision: 'approved', by: f.approver === 'Head of Sales' ? 'Karim Zaki' : 'Nadia Salah', role: f.approver, comment: '', rate: f.sel.rate, fee: f.sel.fee, at: '09/07/2026, 10:02:00 AM' }; });
          const hist = { 'Underwriting Review': 1, 'Bank Submission': 2, Live: 3, Canceled: 1 }[st] || 0;
          ['Underwriting Review', 'Bank Submission', 'Live'].slice(0, hist).forEach((x, k) => S.log.unshift({ t: `09/${String(7 + k * 2).padStart(2, '0')}/2026, 10:0${k}:00 AM`, who: 'System', text: `moved the ${label(id)} case to ${x}`, ic: 'check', id }));
          if (st === 'Canceled') S.log.unshift({ t: '09/12/2026, 03:15:00 PM', who: 'Aya Muhammed', text: `canceled the ${label(id)} case`, ic: 'x', detail: 'Comment: The merchant dropped this service.', id });
          setCase(id, st, st === 'Canceled' ? { prev: 'Underwriting Review', cancelComment: 'The merchant dropped this service.' } : st === 'Live' ? { liveSince: since } : hrs[id] != null ? { since: new Date(CLOCK - hrs[id] * 36e5).toISOString() } : {});
        }
      });
    }
    /* ?kyc=1 : sample application-details cases (changes to business details and payout methods), in different states. */
    if (qs.get('kyc')) {
      const mk = (status, mut, extra, hoursAgo) => {
        const P = { name: S.merchant.name, email: S.merchant.email, phone: S.merchant.phone, industry: S.industry, owner: S.owner, websites: S.websites.filter(Boolean), storeImage: S.storeImage, payouts: S.payouts.map(p => Object.assign({}, p)), primary: S.primary, nextPayout: S.nextPayout };
        mut(P);
        const n = S.kyc.reduce((m, x) => Math.max(m, x.n), 0) + 1;
        S.kyc.push(Object.assign({ n, key: 'kyc:' + n, caseId: 'CASE-' + String(S.nextCase++).padStart(3, '0'), status, changes: kycChanges(P), proposed: P, by: 'Aya Muhammed', role: 'Salesperson', at: '10/19/2026, 10:00:00 AM', since: new Date(CLOCK - hoursAgo * 36e5).toISOString() }, extra || {}));
      };
      mk('Underwriting Review', P => { P.email = 'finance@deltapharma.eg'; P.phone = '+20 100 555 0199'; }, null, 30);
      mk('Underwriting Review', P => { const p = P.payouts[0]; p.bank = 'CIB'; p.branch = 'Smart Village'; p.acct = '1003998877665'; }, null, 90);
      mk('Underwriting Review', P => { P.name = 'Delta Pharma Group LLC'; P.industry = 'Retail & E-commerce'; P.websites = ['www.deltapharma.eg', 'www.deltapharma.shop']; }, null, 8);
      mk('Rejected', P => { P.owner = 'Foreign Owner'; }, { reject: { source: 'uw', by: 'Underwriting team', role: 'Underwriting', comment: 'Owner nationality does not match the National ID on file.', at: '10/18/2026, 11:30:00 AM' } }, 60);
      mk('Approved', P => { P.websites = ['www.deltapharma.eg', 'www.deltapharma.com']; }, { decision: { by: 'Rana Adel', at: '10/17/2026, 09:10:00 AM' } }, 100);
    }
    /* Terminals are their own case: already approved in the sample applications opened from the list, unless ?terms=pending or ?terms=rejected is given. */
    (S.terms || []).forEach(t => {
      const m = qs.get('terms');
      if (m === 'rejected') { t.status = 'Rejected'; t.reject = { by: 'Rana Adel', role: 'Underwriting', comment: 'The branch address is missing. Add where the terminals are delivered.', at: '09/08/2026, 11:00:00 AM' }; }
      else if (m !== 'pending' && t.status === 'Pending Review' && (qs.get('cases') || qs.get('status'))) { t.status = 'Approved'; t.decision = { by: 'Rana Adel', at: '09/08/2026, 11:00:00 AM' }; }
    });
    if (qs.get('biz')) {
      const biz = qs.get('biz'), mail = qs.get('email') || '', contact = (qs.get('contact') || '').replace(/^Dr\.\s*/, ''), dom = mail.split('@')[1] || '';
      S.merchant = { name: biz, email: mail || S.merchant.email, phone: qs.get('phone') || S.merchant.phone };
      if (qs.get('ind')) { S.industry = qs.get('ind'); S.activities = [qs.get('ind')]; }
      if (qs.get('mid')) S.mid = qs.get('mid');
      if (dom) S.websites = ['www.' + dom];
      if (contact) S.legal = Object.assign({}, S.legal, { ownerName: contact });
      S.payouts.forEach(p => { if (p.type === 'bank') p.holder = biz; });
      S.log.forEach(e => { if (e.text) e.text = e.text.split('Delta Pharma Group').join(biz); });
    }
    // The Underwriting role is the person signed in to the Cases module, so both pages log the same name.
    if (window.Cases && Cases.uwSelf) { const u = Cases.uwSelf(); if (!u.ops) Object.assign(ROLES.uw, { name: u.name, init: u.initials, email: u.name.split(' ')[0].toLowerCase() + '@kashier.io' }); }
    if (qs.get('as') && ROLES[qs.get('as')]) { S.viewAs = qs.get('as'); ME = ROLES[S.viewAs]; const v = document.getElementById('viewAs'); if (v) v.value = S.viewAs; }
  }
  function mount(variant, variants) {
    const qs = new URLSearchParams(location.search);
    if (qs.get('app') && window.UW && UW.stateFor(qs.get('app'))) { hostApp = qs.get('app'); hostRO = qs.get('ro') === '1'; }
    V = variant; load(); shell(variants); rerender();
    if (qs.get('case')) openFromQuery(qs.get('case'));
  }
  /* ?case=ID opens that case's drawer as soon as the application is shown, as if the user had opened it from the cases section. */
  function openFromQuery(cid) {
    if (S.kyc.some(k => k.key === cid)) { openKycCase(kycById(cid)); return; }
    if (termByKey(cid)) { openTermCase(termByKey(cid)); return; }
    if (S.svc[cid] && S.cases[cid]) { openCase(cid); return; }
    const u = updById(cid); if (u) openUpdCase(u);
  }

  window.SA = {
    get S() { return S; }, reload: load, mount, navIcon, rerender, soft, toast, icon, esc, fmtN, label, chOf, nmOf, isCard, needsBank, multiBank,
    CHANNELS, SVC_NAMES, SVC_HINT, SERVICES, BANKS, advOk, isWallet, isReq, reqOpen, reqOf, fmtEGP, fmtNum, atBank, rateOnly, isInst, plansFor, plansOf, plansLine, plansText, plansHTML, tiersFor, verdict, verdictHTML, flagged, pubText, rateText, sortedRules, bestRule, applyRule, ruleRate,
    servicesIssues, svcIssues, svcState, lineIssues, documentsIssues, payoutsIssues, contractsIssues, checklist, openItems, hasCh,
    termsBlock, commentsSection, draftHead, appStatus, appChip, headTop, headActions, caseChip, caseStatus, hasRejectedCase, submitted, isEdit, canEditApp, newIds, startAdding, merchantFields, legalFields, criteriaFields, documentsSection, payoutSection, contractsSection, checklistHTML,
    cardOptions, optsSummary, modelSelect, bankSelect, canAddInst, moneyInputs, moneyParts, sourceHTML, pricingBtnHTML, pricingMissing, openPricing, openJustify, continueFromServices,
    openServiceSetup, beginSetup, diffSvc, liveBase, saveUpd, openUpdOf, clone, cancelSetup, stepperHTML, addService, removeService, readOnlyView, returnedBanner, popover, closePop, drawer, modal, confirmBox, log, openSubmit, openCaseIn, statusBtn, statusMenu, get ME() { return ME; }
  };
})();
