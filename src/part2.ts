import { count } from "node:console";
import * as R from "ramda";

const stringToArray = R.split("");

/* Question 2.1 */
const vowels: string[] = ['a', 'e', 'i', 'o', 'u'];

// the work flow is: first turn the string to an arret, filter only the vowels and return the legnth of the arrey of the vowles
export const countVowels: (s: string) => number = (s: string): number => stringToArray(s).filter(isItVowel).length;

// get an char (that is represented as an srring) and checks if it is part from the vowels
const isItVowel = ( char : string): boolean => vowels.includes(char.toLowerCase());


/* Question 2.2 */
// an arrey of all the letters and digits
const letters: string[] = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
const digits: string[] = ['0','1','2','3','4','5','6','7','8','9'];

export const isPalindrome = (text: string): boolean => R.equals(getOnlyLettersAndDigits(text),getReverseArray(getOnlyLettersAndDigits(text)));


// get an char (that is represented as an srring) and checks if it is part from the letters
const isItLetter = ( char : string): boolean => letters.includes(char.toLowerCase());

// get an char (that is represented as an srring) and checks if it is part from the digits
const isItDigit = (char: string): boolean =>digits.includes(char);

// get an char (that is represented as an srring) and checks if it is part from the letters or from the digits
const isLetterOrDigit = (char: string): boolean =>isItLetter(char) || isItDigit(char);

// if you are a letter then lowwer you
const normalizeChar = (char: string): string =>isItLetter(char) ? char.toLowerCase() : char;

// get the arrey and filer only the letters and digits and after trun all the letters to lower letters
const getOnlyLettersAndDigits = (s: string): string[] =>stringToArray(s).filter(isLetterOrDigit).map(normalizeChar);

// get an arrey and return the reverse of it 
const getReverseArray = (s:string[]): string[] => s.reduceRight((acc, cur) => acc.concat([cur]), [] as string[]);




/* Question 2.3 */
export type WordTree = {
    root: string;
    children: WordTree[];
}

// first we take the root then recursively process the children and build the sentence
export const treeToSentence = (t: WordTree): string =>  [t.root].concat(t.children.map(treeToSentence)).join(" ");
