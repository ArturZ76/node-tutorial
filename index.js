// const add = require('./modules/add'); -- old version
import add from './modules/add.js';
import superHero from './modules/potter.js';
import superVillain from './modules/voldemort.js';
import SuperWizard from './super-wizard.js';

// Zasada czystego kodu w Node.js mówi, 
// że moduły powinny tylko przygotowywać i eksportować dane, 
// a ich wyświetlaniem (console.log) zajmuje się plik główny (index.js).

console.log("Hello from Index.js");
console.log(superHero);    // Używamy zaimportowanej zmiennej
console.log(superVillain); // Używamy zaimportowanej zmiennej

console.log(SuperWizard.getName());

SuperWizard.setName("Hermiona");
console.log(SuperWizard.getName());


const sum = add(4, 6);
const sum2 = add(22, 1);
console.log(sum);
console.log(sum2);



