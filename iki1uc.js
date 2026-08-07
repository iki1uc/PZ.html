export function IKI_ALLXALL(a, b){
    return {
        EVO: a + b,
        CORE: a * b,
        RAW: a - b,
        QI: a / (b || 1)
    };
}
