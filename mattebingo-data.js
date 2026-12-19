// Mattebingo – uppgiftsbanker per kapitel.
// Varje uppgift: l = lektion, q = uppgift ({a/b} = staplat bråk), a = svar, d = typiska felsvar, s = kort lösning.
// Svaren inom ett kapitel måste ha olika värden (0,25 och {1/4} räknas som samma).
// Ändra aldrig ordningen i KAPITEL (spelkoden innehåller kapitlets nummer i listan).
var KAPITEL = [
  {id: '7-1', ak: 7, kap: 1, namn: 'Taluppfattning',
   lektioner: [['1.1', 'Naturliga tal'], ['1.2', 'Numeriska uttryck'], ['1.3', 'Hela tal'], ['1.4', 'Rationella tal'],
               ['1.5', 'Räkna med bråk'], ['1.6', 'Multiplikation och division'], ['1.7', 'Division med stora och små tal'],
               ['1.8', 'Avrundning och överslagsräkning']],
   uppg: [
    {l: '1.1', q: 'Vilket värde har siffran 6 i talet 4 683?', a: '600', d: ['6', '60'], s: '6 står på hundratalsplatsen. Den är värd 600.'},
    {l: '1.1', q: 'Skriv 5 000 + 40 + 9 som ett tal.', a: '5 049', d: ['549', '5 409'], s: '5 tusental, 0 hundratal, 4 tiotal och 9 ental: 5 049'},
    {l: '1.1', q: 'Vilket är det minsta primtalet som är större än 20?', a: '23', d: ['21', '27'], s: '21 = 3 · 7 och 22 = 2 · 11. 23 är bara delbart med 1 och 23.'},
    {l: '1.1', q: 'Hur många primtal finns det mellan 10 och 20?', a: '4', d: ['5', '3'], s: 'Primtalen är 11, 13, 17 och 19.'},
    {l: '1.1', q: 'Vilket tal har primfaktorerna 2 · 3 · 3 · 5?', a: '90', d: ['13', '30'], s: '2 · 3 · 3 · 5 = 6 · 15 = 90'},
    {l: '1.1', q: 'Dela upp 84 i primfaktorer. Vilken är den största primfaktorn?', a: '7', d: ['21', '42'], s: '84 = 2 · 2 · 3 · 7. Den största primfaktorn är 7.'},

    {l: '1.2', q: '2 + 6 · 4', a: '26', d: ['32', '24'], s: 'Multiplikation först: 6 · 4 = 24. Sedan 2 + 24 = 26'},
    {l: '1.2', q: '(9 − 3) · 7', a: '42', d: ['−12', '60'], s: 'Parentesen först: 9 − 3 = 6. Sedan 6 · 7 = 42'},
    {l: '1.2', q: '40 − 12 / 4', a: '37', d: ['7'], s: 'Division först: 12 / 4 = 3. Sedan 40 − 3 = 37'},
    {l: '1.2', q: 'Beräkna summan av 18 och 27.', a: '45', d: ['9', '486'], s: 'Summa = svaret på addition: 18 + 27 = 45'},
    {l: '1.2', q: 'Beräkna kvoten av 72 och 8.', a: '9', d: ['64', '80'], s: 'Kvot = svaret på division: 72 / 8 = 9'},
    {l: '1.2', q: '5 · (8 + 2) − 6', a: '44', d: ['36', '20'], s: 'Parentesen först: 8 + 2 = 10. Sedan 5 · 10 = 50 och 50 − 6 = 44'},

    {l: '1.3', q: '−4 + 9', a: '5', d: ['−13', '13'], s: 'Starta på −4 och gå 9 steg åt höger på tallinjen: 5'},
    {l: '1.3', q: '3 − 11', a: '−8', d: ['8', '14'], s: 'Starta på 3 och gå 11 steg åt vänster: −8'},
    {l: '1.3', q: '−6 − 5', a: '−11', d: ['−1', '1'], s: 'Starta på −6 och gå 5 steg till åt vänster: −11'},
    {l: '1.3', q: 'Temperaturen är −7 °C. Den stiger 10 grader. Hur många grader blir det?', a: '3', d: ['−17', '17'], s: '−7 + 10 = 3. Det blir 3 °C.'},
    {l: '1.3', q: 'Hur många grader är det från −4 °C till 6 °C?', a: '10', d: ['2'], s: 'Från −4 till 0 är 4 grader, från 0 till 6 är 6 grader: 4 + 6 = 10'},
    {l: '1.3', q: 'Vilket tal ligger mitt emellan −10 och 2 på tallinjen?', a: '−4', d: ['−6', '6'], s: 'Avståndet är 12. Halva är 6. −10 + 6 = −4'},

    {l: '1.4', q: 'Skriv {3/4} i decimalform.', a: '0,75', d: ['3,4', '0,34'], s: '{3/4} = {75/100} = 0,75'},
    {l: '1.4', q: 'Skriv 0,2 i bråkform i enklaste form.', a: '{1/5}', d: ['{1/2}', '{2/100}'], s: '0,2 = {2/10} = {1/5}'},
    {l: '1.4', q: 'Vilket tal är störst?<br>0,13 &nbsp; 0,5 &nbsp; 0,099 &nbsp; 0,45', a: '0,5', d: ['0,099', '0,13'], s: 'Jämför tiondelarna: 0,5 har 5 tiondelar, de andra har färre. Ett längre tal är inte större.'},
    {l: '1.4', q: 'Skriv 3 + 0,4 + 0,07 som ett tal.', a: '3,47', d: ['3,407'], s: '3 ental, 4 tiondelar och 7 hundradelar: 3,47'},
    {l: '1.4', q: 'Hur många tiondelar är 2,4?', a: '24', d: ['2,4', '240'], s: '1 hel = 10 tiondelar. 2 hela = 20 tiondelar. 20 + 4 = 24 tiondelar.'},
    {l: '1.4', q: 'Vilket tal ligger mitt emellan 0,4 och 0,5?', a: '0,45', d: ['0,9', '0,41'], s: '0,4 = 0,40 och 0,5 = 0,50. Mitt emellan ligger 0,45'},

    {l: '1.5', q: '{2/7} + {3/7}', a: '{5/7}', d: ['{5/14}'], s: 'Samma nämnare: addera täljarna. 2 + 3 = 5, nämnaren är kvar: {5/7}'},
    {l: '1.5', q: '{7/8} − {2/8}', a: '{5/8}', d: ['{9/8}'], s: 'Samma nämnare: subtrahera täljarna. 7 − 2 = 5: {5/8}'},
    {l: '1.5', q: 'Skriv {11/4} i blandad form.', a: '2{3/4}', d: ['2{1/4}', '3{3/4}'], s: '{8/4} = 2 hela. Kvar blir {3/4}. Alltså 2{3/4}'},
    {l: '1.5', q: 'Skriv 1{2/5} i bråkform.', a: '{7/5}', d: ['{3/5}', '{12/5}'], s: '1 hel = {5/5}. {5/5} + {2/5} = {7/5}'},
    {l: '1.5', q: 'Hur många femtedelar är 3 hela?', a: '15', d: ['8', '{3/5}'], s: '1 hel = 5 femtedelar. 3 hela = 3 · 5 = 15 femtedelar.'},
    {l: '1.5', q: '2{1/5} + 1{2/5}', a: '3{3/5}', d: ['3{3/10}'], s: 'Hela för sig: 2 + 1 = 3. Delar för sig: {1/5} + {2/5} = {3/5}. Svar 3{3/5}'},

    {l: '1.6', q: '3,5 · 10', a: '35', d: ['3,50', '30,5'], s: 'Gånger 10: siffrorna flyttar ett steg åt vänster. 3,5 · 10 = 35'},
    {l: '1.6', q: '48 / 100', a: '0,48', d: ['4,8', '4 800'], s: 'Delat med 100: siffrorna flyttar två steg åt höger. 0,48'},
    {l: '1.6', q: '0,07 · 1 000', a: '70', d: ['7', '700'], s: 'Gånger 1 000: tre steg åt vänster. 0,07 → 0,7 → 7 → 70'},
    {l: '1.6', q: '22 · 0,5', a: '11', d: ['44', '110'], s: 'Gånger 0,5 är samma som hälften: 22 / 2 = 11'},
    {l: '1.6', q: '6 / 0,5', a: '12', d: ['3'], s: 'Hur många halvor ryms i 6? 2 per hel, 6 · 2 = 12'},
    {l: '1.6', q: '25 · 13 · 4', a: '1 300', d: ['1 030', '130'], s: 'Räkna smart: 25 · 4 = 100. 100 · 13 = 1 300'},

    {l: '1.7', q: '{800/40}', a: '20', d: ['200', '2'], s: 'Förkorta med 10: {80/4} = 20'},
    {l: '1.7', q: '{5/0,1}', a: '50', d: ['0,5', '5'], s: 'Förläng med 10: {50/1} = 50'},
    {l: '1.7', q: '{2,4/0,3}', a: '8', d: ['0,8', '80'], s: 'Förläng med 10: {24/3} = 8'},
    {l: '1.7', q: '{7 200/90}', a: '80', d: ['800', '8 000'], s: 'Förkorta med 10: {720/9} = 80'},
    {l: '1.7', q: '{0,9/0,03}', a: '30', d: ['3', '300'], s: 'Förläng med 100: {90/3} = 30'},
    {l: '1.7', q: '{350/0,5}', a: '700', d: ['175', '70'], s: 'Förläng med 10: {3 500/5} = 700'},

    {l: '1.8', q: 'Avrunda 6,48 till heltal.', a: '6', d: ['7', '6,5'], s: 'Titta på tiondelssiffran 4: avrunda nedåt. 6,48 ≈ 6 (avrunda bara en gång).'},
    {l: '1.8', q: 'Avrunda 2,35 till tiondelar.', a: '2,4', d: ['2,3', '2'], s: 'Titta på hundradelssiffran 5: avrunda uppåt. 2,35 ≈ 2,4'},
    {l: '1.8', q: 'Avrunda 349 till hundratal.', a: '300', d: ['400', '350'], s: 'Titta på tiotalssiffran 4: avrunda nedåt. 349 ≈ 300'},
    {l: '1.8', q: 'Avrunda 8 765 till tusental.', a: '9 000', d: ['8 000', '8 800'], s: 'Titta på hundratalssiffran 7: avrunda uppåt. 8 765 ≈ 9 000'},
    {l: '1.8', q: 'Gör ett överslag:<br>49 · 21 ≈ ?', a: '1 000', d: ['100', '800'], s: '49 ≈ 50 och 21 ≈ 20. 50 · 20 = 1 000'},
    {l: '1.8', q: 'Gör ett överslag:<br>302 + 497 ≈ ?', a: '800', d: ['700', '900'], s: '302 ≈ 300 och 497 ≈ 500. 300 + 500 = 800'}
   ]}
];
