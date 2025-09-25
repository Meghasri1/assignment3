let getDictionary = function (lang)
{
   
    let englishDictionary = function (number)
    {
        switch(number){
            case 1: return "one";
            case 2: return "two";
            case 3: return "three";
            default: return "unknown";
        }     
    }
   
    let frenchDictionary = function (number)
    {
        switch(number){
            case 1: return "un";
            case 2: return "deux";
            case 3: return "trois";
            default: return "inconnu";
        }
        
    }
    if(lang === 'E'){
        return englishDictionary;
    }else if(lang === 'F'){
        return frenchDictionary;
    }
}

// Call the getDictionay function in a way that allows us to use the binding names below as the corresponding dictionary function
let english = getDictionary('E'); 
let french = getDictionary('F');


// DO NOT change the lines below
console.log(english(1));
console.log(french(1));
console.log(english(2));
console.log(french(2));
console.log(english(3));
console.log(french(3));
