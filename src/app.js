const salaryProfile = {
    dailySalary: 133.41,
    workdayHours: 8,
    monthlyBonus: 250,
    simpleOvertimeMultiplier: 1.5,
    doubleOvertimeMultiplier: 2
};

const hourlyRate = salaryProfile.dailySalary / salaryProfile.workdayHours;
const simpleOvertimeRate = hourlyRate * salaryProfile.simpleOvertimeMultiplier;
const doubleOvertimeRate = hourlyRate * salaryProfile.doubleOvertimeMultiplier;
const simpleOvertimeHours = 12;
const doubleOvertimeHours = 3;
const simpleOvertimePay = simpleOvertimeHours * simpleOvertimeRate;
const doubleOvertimePay = doubleOvertimeHours * doubleOvertimeRate;
const totalOvertimePay = simpleOvertimePay + doubleOvertimePay;

console.log(salaryProfile);
console.log(hourlyRate);
console.log(simpleOvertimeRate);
console.log(doubleOvertimeRate);
console.log(simpleOvertimePay);
console.log(doubleOvertimePay);
console.log(totalOvertimePay);

function calculateDailySalary(monthlySalary, days) {
    const calculatedDailySalary = monthlySalary / days;
    return calculatedDailySalary;
}

const dailySalary = calculateDailySalary(4002.30, 30);

console.log(dailySalary);

function calculateWorkedMinutes(entryTime, exitTime, breakMinutes) {
    //*: VALIDACION DE HORARIOS
    if (
        entryTime < 0 ||
        entryTime > 1439 ||
        !Number.isInteger(entryTime) ||
        exitTime < 0 ||
        exitTime > 1439 ||
        !Number.isInteger(exitTime)
    ) {
        return 0;
    };

    //*: VALIDACION DE ENTRADA Y SALIDA IGUALES
    if (entryTime === exitTime) {
        return 0;
    };

    //*: CALCULO DE JORNADAS NORMALES Y NOCTURNAS
    let elapsedMinutes;
    if (entryTime > exitTime) {
        elapsedMinutes = (1440 - entryTime) + exitTime;
    } else {
        elapsedMinutes = exitTime - entryTime;
    };

    //*: VALIDACION DEL TIEMPO DE DESCANSO
    if (breakMinutes < 0 ||
        breakMinutes > 120 ||
        breakMinutes > elapsedMinutes ||
        !Number.isInteger(breakMinutes)
    ) {
        return 0;
    };
    //*: CALCULO DE MINUTOS EFECTIVAMENTES TRABAJADAS
    const workedMinutes = elapsedMinutes - breakMinutes;
    return workedMinutes;
};

//*: FUNCION PARA CONVERTIR MINUTOS A HORAS

function convertMinutesToHours(minutes) {
    return minutes / 60;
};

//*: FUNCION PARA CONVERTIR HORAS A MINUTOS
function convertHoursToMinutes(hours, minutes = 0) {
    const totalMinutes = (hours * 60) + minutes;
    return totalMinutes;
}

const entryTime = convertHoursToMinutes(22);
const entryDateTime = new Date("2026-12-29T06:00:00-06:00");
const exitTime = convertHoursToMinutes(6);
const exitDateTime = new Date("2026-12-31T06:00:00-06:00");
const breakMinutes = convertHoursToMinutes(1, 30);
const workedMinutes = calculateWorkedMinutes(entryTime, exitTime, breakMinutes);
const hours = Math.floor(workedMinutes / 60);
const remainingMinutes = workedMinutes % 60;
const entryTimestamp = entryDateTime.getTime();
const exitTimestamp = exitDateTime.getTime();

function calculateElapsedMinutes(entryDateTime, exitDateTime) {
    if (Number.isNaN(entryDateTime.getTime()) ||
        Number.isNaN(exitDateTime.getTime())) {
            return{
                success: false,
                error: "fecha invàlida"
            };
    };
    if (entryDateTime < exitDateTime) {
        const elapsedMilliseconds = exitDateTime - entryDateTime;
        const elapsedMinutes = elapsedMilliseconds / 60000;
        return {
            success: true,
            elapsedMinutes: elapsedMinutes
        };
    } else {
        return {
            success: false,
            error: "La fecha de salida debe ser posterior a la entrada"
        };
    };

};

const elapsedMinutes = calculateElapsedMinutes(entryDateTime, exitDateTime);

console.log(elapsedMinutes);


console.log(workedMinutes);
// PRUEBAS DE LA FUNCIÓN calculateElapsedMinutes

// PRUEBA 1: Jornada de 48 horas
const test1 = calculateElapsedMinutes(
    new Date("2026-12-29T06:00:00-06:00"),
    new Date("2026-12-31T06:00:00-06:00")
);

// PRUEBA 2: Entrada y salida en el mismo instante
const test2 = calculateElapsedMinutes(
    new Date("2026-12-29T06:00:00-06:00"),
    new Date("2026-12-29T06:00:00-06:00")
);

// PRUEBA 3: Salida anterior a la entrada
const test3 = calculateElapsedMinutes(
    new Date("2026-12-31T06:00:00-06:00"),
    new Date("2026-12-29T06:00:00-06:00")
);

// PRUEBA 4: Fecha de entrada inválida
const test4 = calculateElapsedMinutes(
    new Date("fecha incorrecta"),
    new Date("2026-12-31T06:00:00-06:00")
);

console.log("Estado prueba 1:", test1.success);
console.log("Estado prueba 2:", test2.success);
console.log("Estado prueba 3:", test3.success);
console.log("Estado prueba 4:", test4.success);