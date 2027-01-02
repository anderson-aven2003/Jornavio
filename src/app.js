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
    if (!(entryDateTime instanceof Date) ||
        !(exitDateTime instanceof Date)) {
        return {
            success: false,
            error: "Fecha inválida"
        }
    };
    if (Number.isNaN(entryDateTime.getTime()) ||
        Number.isNaN(exitDateTime.getTime())) {
        return {
            success: false,
            error: "Fecha inválida"
        };
    };
    if (exitDateTime > entryDateTime) {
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

function calculateWorkedMinutes(elapsedMinutes, breakMinutes) {
    if (!Number.isInteger(breakMinutes) ||
        breakMinutes <= 0 ||
        elapsedMinutes < 0 ||
        !Number.isInteger(elapsedMinutes) ||
        breakMinutes >= elapsedMinutes
    ) {
        return {
            success: false,
            error: "Los minutos proporcionados son inválidos"
        }
    }
    const workedMinutes = elapsedMinutes - breakMinutes

    return {
        success: true,
        workedMinutes: workedMinutes
    }
};

console.log("??", elapsedMinutes);


console.log(workedMinutes);

// PRUEBA 1: Jornada de 48 horas con 90 minutos de descanso
const test1 = calculateWorkedMinutes(2880, 90);
console.log("Prueba 1:", test1);

// PRUEBA 2: Descanso negativo
const test2 = calculateWorkedMinutes(480, -30);
console.log("Prueba 2:", test2);

// PRUEBA 3: Descanso mayor al tiempo transcurrido
const test3 = calculateWorkedMinutes(480, 500);
console.log("Prueba 3:", test3);

// PRUEBA 4: Descanso decimal
const test4 = calculateWorkedMinutes(480, 30.5);
console.log("Prueba 4:", test4);

// PRUEBA 5: Tiempo transcurrido negativo
const test5 = calculateWorkedMinutes(-100, 30);
console.log("Prueba 5:", test5);

// PRUEBA 6: Tiempo transcurrido decimal
const test6 = calculateWorkedMinutes(480.5, 30);
console.log("Prueba 6:", test6);

// PRUEBA 7: Descanso igual al tiempo transcurrido
const test7 = calculateWorkedMinutes(480, 480);
console.log("Prueba 7:", test7);