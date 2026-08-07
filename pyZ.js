// pyZ.js — TMP⁴ + EVOCHAIN + ALLXALL

import { IKI_ALLXALL } from "./iki.js";

export function pyZ(x){

    const evo = IKI_ALLXALL(x, x);

    const state =
        x >= 80 ? "pyZ#" :
        x >= 40 ? "pyZ°" :
                  "pyZ*";

    return {
        MODUL: "pyZ",
        SYSTEM: "iki1uc",
        LAGE: "TMP⁴",
        STATE: state,

        TMP: {
            lage: "pyZ°",
            respo: "pyZ*",
            home: "pyZ#",
            ort: "pyZ#"
        },

        EVOCHAIN: {
            UPD: "pyZ*",
            UPG: "pyZ°",
            EVO: evo.EVO,
            REV: "pyZ*",
            GEN: "pyZ#",
            ROOT: "pyZ#"
        },

        CORE: evo.CORE,
        QI: evo.QI,
        RAW: evo.RAW,
        TMPv: evo.TMP
    };
}
