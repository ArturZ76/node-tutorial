// IIFE (Immediately Invoked Function Expression) to funkcja w JavaScript, która wywołuje się natychmiast po zdefiniowaniu
// Izolacja zmiennych (prywatność): Wszystko, co zadeklarujesz wewnątrz funkcji (const superHero), istnieje tylko w niej. 
// Nie wycieka na zewnątrz i nie psuje reszty aplikacji.

// Brak konfliktów nazw: Gdyby dwa różne pliki używały zmiennej o tej samej nazwie (np. const name = ...), 
// bez izolacji nadpisałyby się nawzajem i program by się wysypał. Dzięki IIFE każdy blok ma własne, bezpieczne „podwórko”

//Brak zaśmiecania pamięci: Funkcja wykonuje swoje zadanie i od razu znika 
// – nie zostaje zapisana w pamięci globalnej jako osobna nazwa funkcji do ponownego użycia.

(function(message){
    const superHero = 'Hary Potter';
    console.log(message, superHero);
})("Hello");

(function(message){
    const superVillain = 'Lord Voldemort';
    console.log(message, superVillain);
})("Hi!");