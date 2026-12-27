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

console.log("ESPACIO")

function calcularSalarioDiario(salarioMensual, dias) {
    const resultado = salarioMensual / dias;
    return resultado
}

const salarioDiario = calcularSalarioDiario(4002.30, 30);

console.log(salarioDiario);

function calcularHorasTrabajadas(horaEntrada, horaSalida, horaDescanso) {
    if (
        horaEntrada < 0 ||
        horaEntrada > 23 ||
        horaSalida < 0 ||
        horaSalida > 23
    ) {
        return 0;
    }

    let resultado = (horaSalida - horaEntrada) - horaDescanso;

    if (horaEntrada > horaSalida) {
        resultado = (24 - horaEntrada) + horaSalida - horaDescanso;
    } else if (horaEntrada === horaSalida) {
        resultado = 0;
    };
    return resultado;
}

const horasTrabajadas = calcularHorasTrabajadas(22, 6, 1);
console.log(horasTrabajadas);
console.log(calcularHorasTrabajadas(6, 17, 1));
console.log(calcularHorasTrabajadas(22, 6, 1));
console.log(calcularHorasTrabajadas(27, 17, 1));