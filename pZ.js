// pZ.js — pZ Achse · TMP⁴ · ALLXALL

import { IKI_ALLXALL } from "./iki1uc.js";

export function pZ(x){
    if(x >= 80) return "pZ#";   // grün
    if(x >= 40) return "pZ°";   // gelb
    return "pZ*";               // rot
}

export function pZ_SYSTEM(a, b){

    const marker = pZ(a);
    const evo = IKI_ALLXALL(a, b);

    return {
        MODUL: "pZ",
        MARKER: marker,
        FARBE: marker === "pZ#" ? "grün" :
               marker === "pZ°" ? "gelb" : "rot",

        TMP4: {
            lage: "pZ°",
            respo: "pZ*",
            home: "pZ#",
            ort: "pZ#"
        },

        IONAT: {
            achse: "Ursprung",
            marker: "pZ#",
            pfad: "im Pfad",
            rolle: "Gegen-Pool"
        },

        EVOCHAIN: {
            UPD: "pZ*",
            UPG: "pZ°",
            EVO: evo.EVO,
            REV: "pZ*",
            GEN: "pZ#",
            ROOT: "pZ#"
        },

        CORE: evo.CORE,
        RAW: evo.RAW,
        QI: evo.QI
    };
}
