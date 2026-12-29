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
const exitTime = convertHoursToMinutes(6);
const breakMinutes = convertHoursToMinutes(1, 30);
const workedMinutes = calculateWorkedMinutes(entryTime, exitTime, breakMinutes);
const hours = Math.floor(workedMinutes / 60);
const remainingMinutes = workedMinutes % 60;

console.log(workedMinutes);
console.log(`horas trabajadas: ${hours} horas y ${remainingMinutes} minutos`);
