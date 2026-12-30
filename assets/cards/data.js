window.__INVITE_MODE__="preview";window.__INVITE_HOST__="browser";
window.__INVITE_DATA__={
 "version": 1,
 "lang": "en",
 "bride": {
  "name": "Ishita",
  "father": "Mr. Mahendra Singh Rathore",
  "mother": "Mrs. Kavita Rathore"
 },
 "groom": {
  "name": "Vihaan",
  "father": "Mr. Sanjay Agarwal",
  "mother": "Mrs. Rekha Agarwal"
 },
 "order": "groom-first",
 "blessing": "॥ श्री गणेशाय नमः ॥",
 "invitationLine": "",
 "closingLine": "With love, the Agarwal & Rathore families",
 "hashtag": "#VihaanWedsIshita",
 "wedding": {
  "date": "2027-02-20",
  "time": "21:15",
  "venue": "Lakshmi Vilas Bagh",
  "address": "Lake Pichola Road, Hanuman Ghat, Udaipur, Rajasthan 313001",
  "mapsUrl": "",
  "note": "Pheras at 9:15 pm"
 },
 "functions": [
  {
   "id": "mata-pujan",
   "name": "Mata Pujan",
   "date": "2027-02-17",
   "time": "10:00",
   "venue": "Agarwal Niwas",
   "address": "",
   "dressCode": "Traditional wear",
   "colors": [
    "#E8D9BE"
   ],
   "note": ""
  },
  {
   "id": "haldi",
   "name": "Haldi",
   "date": "2027-02-18",
   "time": "11:00",
   "venue": "Garden Lawns",
   "address": "",
   "dressCode": "Wear yellow",
   "colors": [
    "#F4C430"
   ],
   "note": ""
  },
  {
   "id": "mehendi",
   "name": "Mehendi",
   "date": "2027-02-18",
   "time": "16:00",
   "venue": "The Courtyard",
   "address": "",
   "dressCode": "Wear green",
   "colors": [
    "#4C9A50"
   ],
   "note": ""
  },
  {
   "id": "sangeet",
   "name": "Sangeet",
   "date": "2027-02-19",
   "time": "19:30",
   "venue": "Darbar Hall",
   "address": "",
   "dressCode": "Indo-western",
   "colors": [
    "#7B4FA0",
    "#E37FB1"
   ],
   "note": ""
  },
  {
   "id": "baraat",
   "name": "Baraat & Pheras",
   "date": "2027-02-20",
   "time": "19:00",
   "venue": "Lakeside Mandap",
   "address": "",
   "dressCode": "Festive",
   "colors": [
    "#B22234",
    "#D4AF37"
   ],
   "note": ""
  }
 ],
 "reception": {
  "enabled": true,
  "date": "2027-02-21",
  "time": "20:00",
  "venue": "Sheesh Mahal Lawns",
  "address": "Lake Pichola Road, Udaipur",
  "dressCode": "Black tie & sarees",
  "note": ""
 },
 "photos": [
  {
   "src": "../img/photo-1.webp",
   "caption": "Where it all began",
   "place": "Jaipur",
   "year": "2019"
  },
  {
   "src": "../img/photo-2.webp",
   "caption": "Our first trip together",
   "place": "Goa",
   "year": "2021"
  },
  {
   "src": "../img/photo-3.webp",
   "caption": "The proposal",
   "place": "Udaipur",
   "year": "2025"
  },
  {
   "src": "../img/photo-4.webp",
   "caption": "Roka day",
   "place": "Delhi",
   "year": "2026"
  }
 ],
 "music": {
  "style": "shehnai",
  "src": "",
  "title": "",
  "link": ""
 },
 "rsvp": {
  "name": "Agarwal family",
  "phone": "+91 00000 00000"
 }
};
(function(){try{var v=JSON.parse(window.name);if(!v||v.app!=="invitely")return;var d=window.__INVITE_DATA__;
if(v.bride)d.bride={name:String(v.bride).slice(0,24),father:"",mother:""};if(v.groom)d.groom={name:String(v.groom).slice(0,24),father:"",mother:""};
if(v.bride||v.groom){d.hashtag="";d.closingLine="";d.invitationLine=""}
if(/^\d{4}-\d\d-\d\d$/.test(v.date||"")){var by=Date.parse(v.date)-Date.parse(d.wedding.date);d.functions.concat([d.reception,d.wedding]).forEach(function(e){if(e&&e.date)e.date=new Date(Date.parse(e.date)+by).toISOString().slice(0,10)})}}catch(e){}})();
