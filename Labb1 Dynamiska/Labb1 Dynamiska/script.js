console.log(y);
                                                                                                                
{
let x = 10;

var y = 20; 

const z = 30;

console.log(z);                              
console.log(x);
}
console.log(y);


/* Reflektion uppgift 2:
    1."Var" kan deklareras innanför ett block och ändå vara åtkomlig utanför blocket, eftersom att "var" har funktions-scope. 
      "Let" och "const" kan däremot inte vara åtkomliga utanför blocket eftersom att de har block-scope.
    2. Vid placering av "console.log(y);" innan blocket så får man ut "undefined" i konsolen, men vid "console.log(y)" efter blocket får man värdet 20. 
       Eftersom att "y" är deklarerad med "var". Med "let x" och "const z" går det inte att sätta "console.log(x,z)" utanför blocket eftersom att "let" och "const"
       är beroende av att allt sker inom blocket.  */

3 == '3';
console.log(3 == '3');

'3' === 3;
console.log('3' === 3);