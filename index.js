const readline = require('readline-sync');

function showMenu() {
    console.log('\n=== ГЛАВНОЕ МЕНЮ ===');
    console.log('1. Приветствие');
    console.log('2. Калькулятор');
    console.log('3. Работа со строками');
    console.log('4. Работа с числами');
    console.log('0. Выход');
    console.log('====================');
}

function greeting() {
    console.log('\n--- Приветствие ---');
    const name = readline.question('Введите ваше имя: ');
    const age = readline.questionInt('Введите ваш возраст: ');
    
    console.log(`\nЗдравствуйте, ${name}!`);
    console.log(`Вам ${age} лет.`);
    
    readline.question('\nНажмите Enter для продолжения...');
}

function calculator() {
    console.log('\n--- Калькулятор ---');
    
    const num1 = readline.questionFloat('Введите первое число: ');
    const num2 = readline.questionFloat('Введите второе число: ');
    
    console.log('\nВыберите операцию:');
    console.log('1. Сложение (+)');
    console.log('2. Вычитание (-)');
    console.log('3. Умножение (*)');
    console.log('4. Деление (/)');
    
    const operation = readline.questionInt('Ваш выбор (1-4): ');
    
    let result;
    switch(operation) {
        case 1:
            result = num1 + num2;
            console.log(`\nРезультат: ${num1} + ${num2} = ${result}`);
            break;
        case 2:
            result = num1 - num2;
            console.log(`\nРезультат: ${num1} - ${num2} = ${result}`);
            break;
        case 3:
            result = num1 * num2;
            console.log(`\nРезультат: ${num1} * ${num2} = ${result}`);
            break;
        case 4:
            if (num2 !== 0) {
                result = num1 / num2;
                console.log(`\nРезультат: ${num1} / ${num2} = ${result}`);
            } else {
                console.log('\nОшибка: деление на ноль!');
            }
            break;
        default:
            console.log('\nНеверный выбор операции!');
    }
    
    readline.question('\nНажмите Enter для продолжения...');
}

function stringOperations() {
    console.log('\n--- Работа со строками ---');
    
    const text = readline.question('Введите строку: ');
    
    console.log('\nВыберите операцию:');
    console.log('1. Подсчитать количество символов');
    console.log('2. Перевести в верхний регистр');
    console.log('3. Перевести в нижний регистр');
    console.log('4. Развернуть строку');
    
    const operation = readline.questionInt('Ваш выбор (1-4): ');
    
    switch(operation) {
        case 1:
            console.log(`\nКоличество символов: ${text.length}`);
            break;
        case 2:
            console.log(`\nРезультат: ${text.toUpperCase()}`);
            break;
        case 3:
            console.log(`\nРезультат: ${text.toLowerCase()}`);
            break;
        case 4:
            console.log(`\nРезультат: ${text.split('').reverse().join('')}`);
            break;
        default:
            console.log('\nНеверный выбор операции!');
    }
    
    readline.question('\nНажмите Enter для продолжения...');
}

function numberOperations() {
    console.log('\n--- Работа с числами ---');
    
    const numbers = [];
    const count = readline.questionInt('Сколько чисел хотите ввести? ');
    
    for (let i = 0; i < count; i++) {
        const num = readline.questionFloat(`Введите число ${i + 1}: `);
        numbers.push(num);
    }
    
    console.log('\nВыберите операцию:');
    console.log('1. Найти сумму');
    console.log('2. Найти среднее арифметическое');
    console.log('3. Найти максимальное число');
    console.log('4. Найти минимальное число');
    
    const operation = readline.questionInt('Ваш выбор (1-4): ');
    
    switch(operation) {
        case 1:
            const sum = numbers.reduce((acc, val) => acc + val, 0);
            console.log(`\nСумма чисел: ${sum}`);
            break;
        case 2:
            const avg = numbers.reduce((acc, val) => acc + val, 0) / numbers.length;
            console.log(`\nСреднее арифметическое: ${avg}`);
            break;
        case 3:
            console.log(`\nМаксимальное число: ${Math.max(...numbers)}`);
            break;
        case 4:
            console.log(`\nМинимальное число: ${Math.min(...numbers)}`);
            break;
        default:
            console.log('\nНеверный выбор операции!');
    }
    
    readline.question('\nНажмите Enter для продолжения...');
}

function main() {
    console.log('Добро пожаловать в программу!');
    
    while (true) {
        showMenu();
        const choice = readline.questionInt('Выберите пункт меню: ');
        
        switch(choice) {
            case 1:
                greeting();
                break;
            case 2:
                calculator();
                break;
            case 3:
                stringOperations();
                break;
            case 4:
                numberOperations();
                break;
            case 0:
                console.log('\nСпасибо за использование программы! До свидания!');
                process.exit(0);
            default:
                console.log('\nНеверный выбор! Пожалуйста, выберите пункт из меню.');
                readline.question('\nНажмите Enter для продолжения...');
        }
    }
}

main();