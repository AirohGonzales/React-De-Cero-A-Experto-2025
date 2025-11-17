
const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman',
}

const { key, name:ironmanName, age } = person;

console.log({ key, ironmanName, age });

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ( {name, age, key, rank = 'Sin rango'}: Hero ) => {
    return {
        keyName: key,
        user: {
            name,
            age,
        },
        rank: rank
    }
}

const { 
    rank, 
    keyName, 
    user,
    // user: {name} 
} = useContext(person);

const { name } = user;

console.log({rank, keyName, name});
// console.log(context);