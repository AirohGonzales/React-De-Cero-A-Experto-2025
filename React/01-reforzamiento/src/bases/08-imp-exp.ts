import { heroes, Owner, type Hero } from '../data/heroes.data'

const getHeroById = (id: number): Hero | undefined => {

    const hero = heroes.find( (hero) => {
        return hero.id === id;
    }) ;

    // if(!hero) {
    //     throw new Error(`No existe un heroe con el id ${ id }`);
    // }
    return hero;
}

// console.log(getHeroById(6));

export const getHeryByOwner = (id: Owner): Hero[] | undefined  => {

    const heroArray: Hero[] = heroes.filter( (hero) => {
        return hero.owner === id;
    });

     return heroArray;
}


