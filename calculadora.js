// Cálculo factura CFE México 2025 (aprox)
function calcularFacturaCFE(kwh) {
  if (kwh <= 150) return kwh * 0.98;
  if (kwh <= 300) return 150*0.98 + (kwh-150)*1.20;
  return 150*0.98 + 150*1.20 + (kwh-300)*3.51;
}

function update() {
  const consumo = parseInt(document.getElementById('consumption').value);
  const size = parseFloat(document.getElementById('size').value);
  const horasSol = parseFloat(document.getElementById('sun').value);

  // Actualizar valores visibles
  document.getElementById('val-consumption').textContent = consumo;
  document.getElementById('val-size').textContent = size.toFixed(1);
  document.getElementById('val-sun').textContent = horasSol.toFixed(1);

  // Cálculos
  const facturaActual = Math.round(calcularFacturaCFE(consumo));
  const panelesNecesarios = Math.ceil(consumo / (170 * size / 5)); // Adaptado a tamaño
  const potenciaTotal = (panelesNecesarios * 0.45).toFixed(1);
  const generacionAnual = potenciaTotal * horasSol * 365 * 0.78;
  const ahorroPorcentaje = Math.min(92, 60 + horasSol * 4);
  const facturaSolar = Math.round(facturaActual * (1 - ahorroPorcentaje/100)) + 80; // cargo fijo
  const ahorroAnual = (facturaActual - facturaSolar) * 12;
  const costoSistema = potenciaTotal * 15000;
  const retorno = (costoSistema / ahorroAnual).toFixed(1);
  const co2 = (generacionAnual * 0.527 / 1000).toFixed(1);

  // Actualizar UI
  document.getElementById('bill-current').textContent = facturaActual;
  document.getElementById('bill-solar').textContent = facturaSolar;
  document.getElementById('reduction-text').textContent = `Reducción del ${Math.round(ahorroPorcentaje)}%`;
  document.getElementById('yearly-savings').textContent = ahorroAnual.toLocaleString();
  document.getElementById('monthly-savings').textContent = Math.round(ahorroAnual/12);
  document.getElementById('panels').textContent = panelesNecesarios;
  document.getElementById('power').textContent = potenciaTotal + ' kW';
  document.getElementById('payback').textContent = retorno + ' años';
  document.getElementById('co2').textContent = co2 + ' ton';
  document.getElementById('progress-fill').style.width = `${ahorroPorcentaje}%`;
}

// Eventos para sliders
document.querySelectorAll('.slider').forEach(s => {
  s.addEventListener('input', () => {
    const inputId = s.id + '-input';
    document.getElementById(inputId).value = s.value;
    update();
  });
});

// Eventos para inputs numéricos (ingreso manual)
document.getElementById('consumption-input').addEventListener('input', () => {
  const value = parseInt(event.target.value);
  if (value >= 100 && value <= 2000) {
    document.getElementById('consumption').value = value;
    update();
  }
});

document.getElementById('size-input').addEventListener('input', () => {
  const value = parseFloat(event.target.value);
  if (value >= 1 && value <= 20) {
    document.getElementById('size').value = value;
    update();
  }
});

document.getElementById('sun-input').addEventListener('input', () => {
  const value = parseFloat(event.target.value);
  if (value >= 3 && value <= 8) {
    document.getElementById('sun').value = value;
    update();
  }
});

// Primera carga
update();