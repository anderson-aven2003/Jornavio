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

function calcularSalarioDiario(salarioMensual, dias) {
    const resultado = salarioMensual / dias;
    return resultado
}

const salarioDiario = calcularSalarioDiario(4002.30, 30);

console.log(salarioDiario);

function calcularHorasTrabajadas(entrada, salida, descanso) {
    //*: VALIDACION DE HORARIOS
    if (
        entrada < 0 ||
        entrada > 1439 ||
        !Number.isInteger(entrada) ||
        salida < 0 ||
        salida > 1439 ||
        !Number.isInteger(salida)
    ) {
        return 0;
    };

    //*: VALIDACION DE ENTRADA Y SALIDA IGUALES
    if (entrada === salida) {
        return 0;
    }

    //*: CALCULO DE JORNADAS NORMALES Y NOCTURNAS
    let tiempoTranscurrido;

    if (entrada > salida) {
        tiempoTranscurrido = (1440 - entrada) + salida;
    } else {
        tiempoTranscurrido = salida - entrada;
    }

    //*: VALIDACION DEL TIEMPO DE DESCANSO
    if (descanso < 0 ||
        descanso > 120 ||
        descanso > tiempoTranscurrido ||
        !Number.isInteger(descanso)
    ) {
        return 0;
    };

    //*: CALCULO DE HORAS EFECTIVAMENTES TRABAJADAS
    let resultado = tiempoTranscurrido - descanso;

    return resultado;
};

//*: FUNCION PARA CONVERTIR MINUTOS A HORAS

function convertirMinutosAHoras(minutos) {
    return minutos / 60;
};

//*: FUNCION PARA CONVERTIR HORAS A MINUTOS
function convertirHorasAMinutos(horas, minutos = 0) {
    const resultado = (horas * 60) + minutos

    return resultado
}

const entrada = convertirHorasAMinutos(22);
const salida = convertirHorasAMinutos(6);
const descanso = convertirHorasAMinutos(1, 30);
const horasTrabajadas = calcularHorasTrabajadas(entrada, salida, descanso);
const horas = Math.floor(horasTrabajadas / 60)
const minutosRestantes = horasTrabajadas % 60;

console.log(horasTrabajadas);
console.log(`horas trabajadas: ${horas} horas y ${minutosRestantes} minutos`)
console.log(horasTrabajadas(22, 6, 60))
