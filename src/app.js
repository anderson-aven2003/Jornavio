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
    //*: VALIDACION DE HORARIOS
    if (
        horaEntrada < 0 ||
        horaEntrada > 23 ||
        horaSalida < 0 ||
        horaSalida > 23
    ) {
        return 0;
    };

    //*: VALIDACION DE ENTRADA Y SALIDA IGUALES
    if (horaEntrada === horaSalida) {
        return 0;
    }

    //* CALCULO DE JORNADAS NORMALES Y NOCTURNAS
    let tiempoTranscurrido;

    if (horaEntrada > horaSalida) {
        tiempoTranscurrido = (24 - horaEntrada) + horaSalida;
    } else {
        tiempoTranscurrido = horaSalida - horaEntrada;
    }

    //* VALIDACION DEL TIEMPO DE DESCANSO
    if (horaDescanso < 0 ||
        horaDescanso > 2 ||
        horaDescanso > tiempoTranscurrido
    ) {
        return 0;
    };

    //* CALCULO DE HORAS EFECTIVAMENTES TRABAJADAS
    let resultado = tiempoTranscurrido - horaDescanso;

    return resultado;
};

function convertirMinutosAHoras(minutos){
    return minutos / 60;
};

function convertirHorasAMinutos(horas, minutos = 0) {
    const resultado = (horas * 60) + minutos

    return resultado
}

const horasExactas = convertirHorasAMinutos(8)

const horasTrabajadas = calcularHorasTrabajadas(22, 6, 1);
console.log(horasTrabajadas);
console.log(horasExactas);