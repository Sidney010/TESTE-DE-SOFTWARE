/******************************************************************************************************
 *  Objetivo: Arquivo responsável pela realização de TESTES UNITÁRIOS (UNIT TEST) do módulo referente
 *      a calculos matemáticos
 * Data: 24/02/2026
 * Autor DEV: Marcel
 * Autor TEST: Marcel 
 * Versão: 1.0
 * 
 *                              ---> "Back"
 *                            /
 *          Teste unitário  --
 *              "Jest"        \
 *                              ---> "Front"
 * 
 * ***************************************************************************************************/

//Import do aqruivo que será feito o teste unitário
const calculosMatematicos = require('../modulo/calculo.js')

//CENÁRIO DE TESTE 01: Validação das entradas de dados para saber se número válido
test('Validação de entrada de dados numéricos', function(){
    
    expect(calculosMatematicos.validarDados(5)).toBe(true)
    expect(calculosMatematicos.validarDados("6")).toBe(true)
    expect(calculosMatematicos.validarDados(6.6)).toBe(true)
    expect(calculosMatematicos.validarDados("6.6")).toBe(true)
    expect(calculosMatematicos.validarDados("6,6")).toBe(false)
    expect(calculosMatematicos.validarDados("6a")).toBe(false)
    expect(calculosMatematicos.validarDados("")).toBe(false)
    expect(calculosMatematicos.validarDados(null)).toBe(false)
    expect(calculosMatematicos.validarDados(undefined)).toBe(false)

})

//CENÁRIO DE TESTE 02: Validação da SOMA de dois números 
test('Validação da SOMA de dois números: ', function(){
    expect(calculosMatematicos.calcular(22, 30, 'somar')).toBe(52)
    expect(calculosMatematicos.calcular('22', '30', 'somar')).toBe(52)
    expect(calculosMatematicos.calcular(4.2, 3.5, 'somar')).toBe(7.7)
    expect(calculosMatematicos.calcular('4.2', '3.5', 'somar')).toBe(7.7)
    expect(calculosMatematicos.calcular(20, 30, 'soma')).toBe(false)
    expect(calculosMatematicos.calcular(20, 30, 'SoMaR')).toBe(50)
})

//CENÁRIO DE TESTE 02.1: Validação da SOMA de dois números utilizando o switch case
test('Validação da SOMA de dois números com switch: ', function(){
    expect(calculosMatematicos.calcularSwitch(22, 30, 'somar')).toBe(52)
    expect(calculosMatematicos.calcularSwitch('22', '30', 'somar')).toBe(52)
    expect(calculosMatematicos.calcularSwitch(4.2, 3.5, 'somar')).toBe(7.7)
    expect(calculosMatematicos.calcularSwitch('4.2', '3.5', 'somar')).toBe(7.7)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'soma')).toBe(false)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'SoMaR')).toBe(50)
})

//CENÁRIO DE TESTE 03: Validação da SUBTRAIR de dois números 
test('Validação da SUBTRAÇÃO de dois números: ', function(){
    expect(calculosMatematicos.calcular(22, 30, 'subtrair')).toBe(-8)
    expect(calculosMatematicos.calcular('22', '30', 'subtrair')).toBe(-8)
    expect(calculosMatematicos.calcular(4.2, 3.5, 'subtrair')).toBe(0.7)
    expect(calculosMatematicos.calcular('4.2', '3.5', 'subtrair')).toBe(0.7)
    expect(calculosMatematicos.calcular(20, 30, 'subtrai')).toBe(false)
    expect(calculosMatematicos.calcular(20, 30, 'SuBtRaIr')).toBe(-10)
})

//CENÁRIO DE TESTE 03.1: Validação da SUBTRAIR de dois números utilizando o switch case
test('Validação da SUBTRAÇÃO de dois números com switch: ', function(){
    expect(calculosMatematicos.calcularSwitch(22, 30, 'subtrair')).toBe(-8)
    expect(calculosMatematicos.calcularSwitch('22', '30', 'subtrair')).toBe(-8)
    expect(calculosMatematicos.calcularSwitch(4.2, 3.5, 'subtrair')).toBe(0.7)
    expect(calculosMatematicos.calcularSwitch('4.2', '3.5', 'subtrair')).toBe(0.7)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'subtrai')).toBe(false)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'SuBtRaIr')).toBe(-10)
})

//CENÁRIO DE TESTE 04: Validação da MULTIPLICAÇÃO de dois números 
test('Validação da MULTIPLICAÇÃO de dois números: ', function(){
    expect(calculosMatematicos.calcular(22, 30, 'multiplicar')).toBe(660)
    expect(calculosMatematicos.calcular('22', '30', 'multiplicar')).toBe(660)
    expect(calculosMatematicos.calcular(4.2, 3.5, 'multiplicar')).toBe(14.7)
    expect(calculosMatematicos.calcular('4.2', '3.5', 'multiplicar')).toBe(14.7)
    expect(calculosMatematicos.calcular(20, 30, 'multiplica')).toBe(false)
    expect(calculosMatematicos.calcular(20, 30, 'MultIplIcaR')).toBe(600)
})

//CENÁRIO DE TESTE 04.1: Validação da MULTIPLICAÇÃO de dois números utilizando o switch case
test('Validação da MULTIPLICAÇÃO de dois números com switch: ', function(){
    expect(calculosMatematicos.calcularSwitch(22, 30, 'multiplicar')).toBe(660)
    expect(calculosMatematicos.calcularSwitch('22', '30', 'multiplicar')).toBe(660)
    expect(calculosMatematicos.calcularSwitch(4.2, 3.5, 'multiplicar')).toBe(14.7)
    expect(calculosMatematicos.calcularSwitch('4.2', '3.5', 'multiplicar')).toBe(14.7)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'multiplica')).toBe(false)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'MultIplIcaR')).toBe(600)
})

//CENÁRIO DE TESTE 04: Validação da DIVIDIR de dois números 
test('Validação da DIVIDIR de dois números: ', function(){
    expect(calculosMatematicos.calcular(22, 30, 'dividir')).toBe(0.7)
    expect(calculosMatematicos.calcular('22', '30', 'dividir')).toBe(0.7)
    expect(calculosMatematicos.calcular(4.2, 3.5, 'dividir')).toBe(1.2)
    expect(calculosMatematicos.calcular('4.2', '3.5', 'dividir')).toBe(1.2)
    expect(calculosMatematicos.calcular(20, 30, 'dividi')).toBe(false)
    expect(calculosMatematicos.calcular(20, 30, 'DiViDiR')).toBe(0.6)
})

//CENÁRIO DE TESTE 04.1: Validação da DIVIDIR de dois números 
test('Validação da DIVIDIR de dois números com switch: ', function(){
    expect(calculosMatematicos.calcularSwitch(22, 30, 'dividir')).toBe(0.7)
    expect(calculosMatematicos.calcularSwitch('22', '30', 'dividir')).toBe(0.7)
    expect(calculosMatematicos.calcularSwitch(4.2, 3.5, 'dividir')).toBe(1.2)
    expect(calculosMatematicos.calcularSwitch('4.2', '3.5', 'dividir')).toBe(1.2)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'dividi')).toBe(false)
    expect(calculosMatematicos.calcularSwitch(20, 30, 'DiViDiR')).toBe(0.6)
})



