const nombre = document.querySelector("#cardPlayerName")
const inputNombre = document.querySelector("#playerName")
const numero = document.querySelector("#cardNumber")
const inputNumero = document.querySelector("#playerNumber")
const posicion = document.querySelector("#cardPosition")
const inputPosicion = document.querySelector("#playerPosition")
const partido = document.querySelector("#cardGames")
const inputPartido = document.querySelector("#gamesPlayed")
const lanzados1 = document.querySelector("#launched1")
const anotados1 = document.querySelector("#scored1")
const lanzados2 = document.querySelector("#launched2")
const anotados2 = document.querySelector("#scored2")
const lanzados3 = document.querySelector("#launched3")
const anotados3 = document.querySelector("#scored3")
const puntosTotales = document.querySelector("#cardPoints")
const efectividad = document.querySelector("#cardEff")
const puntospartido = document.querySelector("#cardPPG")
const rango = document.querySelector("#cardRankText")
const calcularBtn = document.querySelector("#btnCalcular")
const bar1Fill = document.querySelector("#bar1Fill")
const bar2Fill = document.querySelector("#bar2Fill")
const bar3Fill = document.querySelector("#bar3Fill")
const bar1 = document.querySelector("#chartBar1")
const bar2 = document.querySelector("#chartBar2")
const bar3 = document.querySelector("#chartBar3")
const val1 = document.querySelector("#chartVal1")
const val2 = document.querySelector("#chartVal2")
const val3 = document.querySelector("#chartVal3")
const dominantShot = document.querySelector("#cardDominant")
const limpiarBtn = document.querySelector("#btnLimpiar")
const errorMsg = document.querySelector("#alertMsg")
const alertBox = document.querySelector("#alertBox")
const btnCargar = document.querySelector("#btnCargar")
const btnEquipo = document.querySelector("#btnEquipo")
const viewCargar = document.querySelector("#viewCargar")
const viewEquipo = document.querySelector("#viewEquipo")
const contenedor = document.querySelector("#teamCardsGrid")
const enequipo = document.querySelector("#teamCount")
const promEquipo = document.querySelector("#teamAvgPts")
const efectividadEquipo = document.querySelector("#teamAvgEff")
const ppgEquipo = document.querySelector("#teamAvgPPG")
const themeToggle = document.querySelector("#themeToggle")
const TEAM_KEY = "teamPlayers"

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode")

  if(document.body.classList.contains("light-mode")){
    localStorage.setItem("theme","light")
  } else {
    localStorage.setItem("theme","dark")
  }
})
function calcularTotalesLanzamientos(l1, l2, l3, a1, a2, a3){
  return {
    totalLanzados: l1 + l2 + l3,
    totalAnotados: a1 + a2 + a3
  }
}

function calcularPuntosPorTipo(a1, a2, a3){
  return {
    puntos1: a1 * 1,
    puntos2: a2 * 2,
    puntos3: a3 * 3
  }
}

function obtenerTiroDominante(p1, p2, p3){
  let mayor = Math.max(p1, p2, p3)
  if(mayor === 0) return "-"
  if(p1 === mayor) return "Tiro de 1 punto"
  if(p2 === mayor) return "Tiro de 2 puntos"
  return "Tiro de 3 puntos"
}

function getTeam() {
  return JSON.parse(localStorage.getItem(TEAM_KEY)) || []
}
function calcularPromedioPuntosEquipo(equipo) {
  if (equipo.length === 0) return 0
  let total = 0
  equipo.forEach(jugador => {
    total += parseFloat(jugador.puntos)
  })
  return total / equipo.length
}

function actualizarPromEquipo() {
  let equipo = getTeam()
  let promedio = calcularPromedioPuntosEquipo(equipo)
  promEquipo.textContent = promedio.toFixed(1)
}
function actualizarTeamCount() {
  let equipo = getTeam()
  enequipo.textContent = equipo.length
}
function saveTeam(team) {
  localStorage.setItem(TEAM_KEY, JSON.stringify(team))
}
function calcularPromediosEquipo(equipo) {
  if (equipo.length === 0) {
    return { promEf: 0, promPPG: 0 }
  }
  let totalEf = 0
  let totalPPG = 0

  equipo.forEach(jugador => {
    totalEf += parseFloat(jugador.efectividad)
    totalPPG += parseFloat(jugador.ppg)
  })

  return {
    promEf: totalEf / equipo.length,
    promPPG: totalPPG / equipo.length
  }
}

function actualizarStatsEquipo() {
  let equipo = getTeam()
  let promedios = calcularPromediosEquipo(equipo)
  let promEf = promedios.promEf
  let promPPG = promedios.promPPG
  efectividadEquipo.textContent = promEf.toFixed(1) + "%"
  ppgEquipo.textContent = promPPG.toFixed(1)
}
function renderTeam() {
  contenedor.innerHTML = ""

  let equipo = getTeam()

  equipo.forEach((jugador, index) => {

    let card = document.createElement("div")
    card.classList.add("team-card")

    card.innerHTML = `
      <h3>${jugador.nombre} #${jugador.numero}</h3>
      <p class="rank-text">${jugador.rango}</p>
      <p>${jugador.posicion}</p>
      <p>${jugador.partidos} partidos</p>
      <p>${jugador.puntos} pts</p>
      <p>${jugador.efectividad}% de efectividad</p>
      <p>${jugador.ppg} PPG</p>
      <p>especialidad: ${jugador.dominante}</p>
      <button class="delete-btn" data-index="${index}">Eliminar</button>
    `

    let rankElement = card.querySelector(".rank-text")
    rankElement.classList.add("team-rank")

    contenedor.appendChild(card)
    card.querySelector(".delete-btn").addEventListener("click", function(){
    eliminarJugador(parseInt(this.dataset.index))
})
  })
}



btnEquipo.addEventListener("click", function () {
  viewCargar.classList.remove("view--active")
  viewEquipo.classList.add("view--active")

  btnEquipo.classList.add("nav-toggle__btn--active")
  btnCargar.classList.remove("nav-toggle__btn--active")

  renderTeam()
  actualizarTeamCount()
  let equipo = getTeam()
  enequipo.textContent = equipo.length
  actualizarPromEquipo()
  actualizarStatsEquipo()
})

btnCargar.addEventListener("click", function () {
  viewEquipo.classList.remove("view--active")
  viewCargar.classList.add("view--active")

  btnCargar.classList.add("nav-toggle__btn--active")
  btnEquipo.classList.remove("nav-toggle__btn--active")
})
function camposCompletos(datos) {
  if (
    !datos.nombre ||
    !datos.numero ||
    !datos.posicion ||
    !datos.partidos ||
    !datos.l1 ||
    !datos.a1 ||
    !datos.l2 ||
    !datos.a2 ||
    !datos.l3 ||
    !datos.a3
  ) {
    return false
  }
  return true
}
function actualizarTexto(input, elemento, valorDefault, evento = "input", formatter = null) {
  input.addEventListener(evento, function () {
    let valor = input.value
    if (formatter) {
      valor = formatter(valor)
    }
    elemento.textContent = valor || valorDefault
  })
}
function validarTiros(anotados, lanzados) {
  if (anotados > lanzados) {
    return lanzados
  }
  return anotados
}
limpiarBtn.addEventListener("click", function () {
    inputNombre.value = ""
    inputNumero.value = ""
    inputPosicion.value = ""
    inputPartido.value = ""
    anotados1.value = ""
    lanzados1.value = ""
    anotados2.value = ""
    lanzados2.value = ""
    anotados3.value = ""
    lanzados3.value = ""
    nombre.textContent = "Jugador"
    numero.textContent = "00"
    posicion.textContent = "POS"
    partido.textContent = "0 partidos"
    puntosTotales.textContent = "0"
    efectividad.textContent = "0%"
    puntospartido.textContent = "0"
    rango.textContent = "Novato"
    dominantShot.textContent = "-"
    bar1Fill.style.width = "0%"
    bar2Fill.style.width = "0%"
    bar3Fill.style.width = "0%"
    val1.textContent = "0%"
    val2.textContent = "0%"
    val3.textContent = "0%"
    bar1.style.height = "0%"
    bar2.style.height = "0%"
    bar3.style.height = "0%"
    bar1.classList.remove("bar-dominante")
    bar2.classList.remove("bar-dominante")
    bar3.classList.remove("bar-dominante")
})
actualizarTexto(inputNombre, nombre, "Jugador")

actualizarTexto(inputNumero, numero, "00", "input", function (valor) {
  if (!valor) return "00"
  let numeroInt = parseInt(valor)
  if (numeroInt > 99) numeroInt = 99
  if (numeroInt < 0) numeroInt = 0
  inputNumero.value = numeroInt
  return numeroInt.toString().padStart(2, "0")
})

actualizarTexto(inputPosicion, posicion, "POS", "change")

actualizarTexto(inputPartido, partido, "0 partidos", "input", function (valor) {
  if (!valor) return "0 partidos"
  let numeroInt = parseInt(valor)
  if (numeroInt < 0) numeroInt = 0
  inputPartido.value = numeroInt
  if (numeroInt === 1) return "1 partido"
  return numeroInt + " partidos"
})

function calcularPuntosTotales(a1, a2, a3) {
  return (a1 * 1) + (a2 * 2) + (a3 * 3)
}

function calcularEfectividad(lanzados, anotados) {
  if (lanzados === 0) return 0
  let porcentaje = (anotados / lanzados) * 100
  if (porcentaje > 100) porcentaje = 100
  return porcentaje
}

function clasificarJugador(efectividadNum, puntosTotales) {
  if (puntosTotales > 50 && efectividadNum > 40) return "Triplista"
  if (puntosTotales > 30) return "Anotador"
  if (efectividadNum > 50) return "Efectivo"
  return "Novato"
}

function calcularPPG(puntosTotales, partidos) {
  if (partidos === 0) return 0
  return puntosTotales / partidos
}

function calcularDesgloseTiros(a1, a2, a3) {
  let puntos1 = a1 * 1
  let puntos2 = a2 * 2
  let puntos3 = a3 * 3
  let total = puntos1 + puntos2 + puntos3

  if (total === 0) {
    return { uno: 0, dos: 0, tres: 0 }
  }

  return {
    uno: (puntos1 / total) * 100,
    dos: (puntos2 / total) * 100,
    tres: (puntos3 / total) * 100
  }
}
function eliminarJugador(index) {
  let equipo = getTeam()
  equipo.splice(index, 1)
  saveTeam(equipo)
  renderTeam()
  enequipo.textContent = equipo.length
  actualizarPromEquipo()
  actualizarStatsEquipo()
}
function obtenerNumeroSeguro(valor){
  return parseInt(valor) || 0
}
function obtenerLanzamientos(v1,v2,v3){
  return {
    l1: obtenerNumeroSeguro(v1),
    l2: obtenerNumeroSeguro(v2),
    l3: obtenerNumeroSeguro(v3)
  }
}
function obtenerPartidos(valor){
  return obtenerNumeroSeguro(valor)
}
function obtenerAnotacionesValidas(a1,a2,a3,l1,l2,l3){
  return {
    a1: validarTiros(a1,l1),
    a2: validarTiros(a2,l2),
    a3: validarTiros(a3,l3)
  }
}
calcularBtn.addEventListener("click", function () {

    let datos = {
    nombre: inputNombre.value,
    numero: inputNumero.value,
    posicion: inputPosicion.value,
    partidos: inputPartido.value,

    l1: lanzados1.value,
    l2: lanzados2.value,
    l3: lanzados3.value,

    a1: anotados1.value,
    a2: anotados2.value,
    a3: anotados3.value
    }
  errorMsg.textContent = ""
  alertBox.classList.add("alert--hidden")

  if (!camposCompletos(datos)) {
  errorMsg.textContent = "⚠️ Completa todos los campos antes de cargar la tarjeta."
  alertBox.classList.remove("alert--hidden")
  return
}
  let lanzamientos = obtenerLanzamientos(datos.l1, datos.l2, datos.l3)
  let l1 = lanzamientos.l1
  let l2 = lanzamientos.l2
  let l3 = lanzamientos.l3

  let anotaciones = obtenerAnotacionesValidas(datos.a1, datos.a2, datos.a3, l1, l2, l3)
  let a1 = anotaciones.a1
  let a2 = anotaciones.a2
  let a3 = anotaciones.a3

  

  let puntos = calcularPuntosTotales(a1, a2, a3)
  puntosTotales.textContent = puntos

  let totales = calcularTotalesLanzamientos(l1,l2,l3,a1,a2,a3)
  let efectividadNum = calcularEfectividad(totales.totalLanzados, totales.totalAnotados)
  efectividad.textContent = efectividadNum.toFixed(1) + "%"

  let partidos = obtenerPartidos(datos.partidos)    
  let ppg = calcularPPG(puntos, partidos)
  puntospartido.textContent = ppg.toFixed(1)

  rango.textContent = clasificarJugador(efectividadNum, puntos)

  let desglose = calcularDesgloseTiros(a1, a2, a3)

  bar1Fill.style.width = desglose.uno + "%"
  bar2Fill.style.width = desglose.dos + "%"
  bar3Fill.style.width = desglose.tres + "%"
  
  val1.textContent = calcularEfectividad(l1,a1).toFixed(1) + "%"
  val2.textContent = calcularEfectividad(l2,a2).toFixed(1) + "%"
  val3.textContent = calcularEfectividad(l3,a3).toFixed(1) + "%"

  bar1.style.height = calcularEfectividad(l1,a1) + "%"
  bar2.style.height = calcularEfectividad(l2,a2) + "%"
  bar3.style.height = calcularEfectividad(l3,a3) + "%"

  let pts = calcularPuntosPorTipo(a1,a2,a3)
  dominantShot.textContent = obtenerTiroDominante(pts.puntos1, pts.puntos2, pts.puntos3)


  let nuevoJugador = {
  nombre: inputNombre.value,
  numero: inputNumero.value,
  posicion: inputPosicion.value,
  partidos: inputPartido.value,
  puntos: puntos,
  efectividad: efectividadNum.toFixed(1),
  ppg: ppg.toFixed(1),
  rango: clasificarJugador(efectividadNum, puntos),
  dominante: dominantShot.textContent
}

    let equipo = getTeam()
    equipo.push(nuevoJugador)
    saveTeam(equipo)
    actualizarTeamCount()
    actualizarPromEquipo()
    actualizarStatsEquipo()
})
actualizarTeamCount()
actualizarPromEquipo()
actualizarStatsEquipo()
if(localStorage.getItem("theme") === "light"){
  document.body.classList.add("light-mode")
}
