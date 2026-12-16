const perfilSalarial = {
    salarioDiario: 133.41,
    horasJornada: 8,
    bonificacionMensual: 250,
    horasExtraSimple: 1.5,
    horasExtraDoble: 2
};

const valorHora = perfilSalarial.salarioDiario / perfilSalarial.horasJornada;
const valorHoraExtraSimple = valorHora * perfilSalarial.horasExtraSimple;
const valorHoraExtraDoble = valorHora * perfilSalarial.horasExtraDoble;
const cantidadHorasSimples = 12;
const cantidadHorasDobles = 3;
const pagoHorasSimples = cantidadHorasSimples * valorHoraExtraSimple;
const pagoHorasDobles = cantidadHorasDobles * valorHoraExtraDoble;
const totalHorasExtras = pagoHorasSimples + pagoHorasDobles;

console.log(perfilSalarial);
console.log(valorHora);
console.log(valorHoraExtraSimple);
console.log(valorHoraExtraDoble);
console.log(pagoHorasSimples);
console.log(pagoHorasDobles);
console.log(totalHorasExtras);