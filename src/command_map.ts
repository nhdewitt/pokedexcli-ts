import { PokeAPI, ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMap(s: State) {
    const url = s.nextLocationsURL || `${PokeAPI.baseURL}/location-area`;

    if (s.cache.get(url)) {
        const locations: ShallowLocations = s.cache.get(url);
        locations.results.forEach(location => {
            console.log(location.name);
        });
        s.nextLocationsURL = locations.next || undefined;
        s.prevLocationsURL = locations.previous || undefined;
    } else {
        try {
            const locations = await s.api.fetchLocations(s.nextLocationsURL);

            locations.results.forEach(location => {
                console.log(location.name);
            });
            s.nextLocationsURL = locations.next || undefined;
            s.prevLocationsURL = locations.previous || undefined;
            s.cache.add(url, locations);
        } catch (error) {
            console.error((error as Error).message);
        }
    }
}

export async function commandMapb(s: State) {
    if (!s.prevLocationsURL) { console.log("You're on the first page"); return; }

    const url = s.prevLocationsURL;
    
    if (s.cache.get(url)) {
        const locations: ShallowLocations = s.cache.get(url);
        locations.results.forEach(location => {
            console.log(location.name);
        });
        s.nextLocationsURL = locations.next || undefined;
        s.prevLocationsURL = locations.previous || undefined;
    } else {
        try {
            const locations = await s.api.fetchLocations(s.prevLocationsURL);

            locations.results.forEach(location => {
                console.log(location.name);
            });
            s.nextLocationsURL = locations.next || undefined;
            s.prevLocationsURL = locations.previous || undefined;
            s.cache.add(url, locations);
        } catch (error) {
            console.error((error as Error).message);
        }
    }
}