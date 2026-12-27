// כתובת השרת: באתר שבאוויר הלקוח והשרת יושבים באותה כתובת, ובפיתוח מקומי השרת רץ על פורט 5000
export const SERVER_URL = import.meta.env.PROD ? '' : 'http://localhost:5000';
export const API_URL = `${SERVER_URL}/api`;
