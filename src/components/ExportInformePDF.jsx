import { jsPDF } from 'jspdf'

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => resolve(null)
    img.src = url
  })
}

function formatDate(d) {
  if (!d) return '-'
  const date = new Date(d)
  return date.toLocaleDateString('es-AR', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

function renderStars(val) {
  if (!val) return ''
  return '★'.repeat(val) + '☆'.repeat(5 - val)
}

export async function exportPDF(informe, perfil) {
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageW = 210
  const margin = 20
  const contentW = pageW - margin * 2
  let y = margin

  const gold = [212, 175, 55]
  const dark = [20, 20, 20]
  const gray = [100, 100, 100]
  const lightGray = [240, 240, 240]

  // Load logo
  const logoData = await loadImage(window.location.origin + '/logo.png')

  // Logo
  const logoSize = 16
  if (logoData) {
    pdf.addImage(logoData, 'PNG', margin, y, logoSize, logoSize)
  } else {
    pdf.setFillColor(...gold)
    pdf.roundedRect(margin, y, logoSize, logoSize, 3, 3, 'F')
    pdf.setTextColor(0, 0, 0)
    pdf.setFontSize(8)
    pdf.text('ST', margin + 4.5, y + 11)
    pdf.setFontSize(10)
  }

  // Title
  pdf.setTextColor(...dark)
  pdf.setFontSize(18)
  pdf.text('Secretaría Técnica', margin + logoSize + 8, y + 12)
  pdf.setFontSize(8)
  pdf.setTextColor(...gray)
  pdf.text('Informe profesional de scouting', margin + logoSize + 8, y + 19)

  // Separator
  y += 28
  pdf.setDrawColor(...gold)
  pdf.setLineWidth(0.5)
  pdf.line(margin, y, pageW - margin, y)
  y += 8

  // Player name
  pdf.setTextColor(...dark)
  pdf.setFontSize(16)
  const nombreCompleto = perfil?.nombre && perfil?.apellido
    ? `${perfil.nombre} ${perfil.apellido}`
    : 'Jugador'
  pdf.text(nombreCompleto, margin, y)
  if (perfil?.posicion) {
    pdf.setFontSize(10)
    pdf.setTextColor(...gold)
    pdf.text(perfil.posicion, margin + pdf.getTextWidth(nombreCompleto) + 6, y)
  }
  y += 10

  // Calification badge (stars)
  if (informe?.calificacionGeneral) {
    pdf.setFillColor(...gold)
    pdf.circle(pageW - margin - 12, y - 5, 12, 'F')
    pdf.setTextColor(0, 0, 0)
    pdf.setFontSize(8)
    pdf.text(String(informe.calificacionGeneral) + '★', pageW - margin - 17, y - 2)
    pdf.setTextColor(...gray)
    pdf.setFontSize(6)
    pdf.text('CALIF', pageW - margin - 24, y - 14)
  }
  y += 8

  // Info section
  const infoItems = [
    ['Edad', perfil?.edad ? `${perfil.edad} años` : '-'],
    ['Nacionalidad', perfil?.nacionalidad || '-'],
    ['Liga', perfil?.liga || '-'],
    ['Club actual', perfil?.clubActual || '-'],
    ['Altura', perfil?.altura ? `${perfil.altura} m` : '-'],
    ['Pierna hábil', perfil?.piernaHabil || '-'],
    ['Posición secundaria', perfil?.posicionSecundaria || '-'],
    ['Potencial general', perfil?.potencialGeneral || '-'],
    ['Estado seguimiento', perfil?.estadoSeguimiento || '-'],
  ]

  const cols = 2
  const rowH = 6
  const colW = contentW / cols

  pdf.setFillColor(...lightGray)
  pdf.roundedRect(margin, y, contentW, infoItems.length / cols * rowH + 4, 2, 2, 'F')
  y += 3

  infoItems.forEach(([label, val], i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const x = margin + col * colW + 4
    const yy = y + row * rowH
    pdf.setTextColor(...gray)
    pdf.setFontSize(7)
    pdf.text(label + ':', x, yy)
    pdf.setTextColor(...dark)
    pdf.setFontSize(9)
    pdf.text(val, x + pdf.getTextWidth(label + ':') + 2, yy)
  })

  y += Math.ceil(infoItems.length / cols) * rowH + 6

  // Report info
  if (informe) {
    pdf.setTextColor(...gray)
    pdf.setFontSize(8)
    const scoutName = informe.scout ? `${informe.scout.nombre} ${informe.scout.apellido}` : '-'
    pdf.text(`Scout: ${scoutName}`, margin, y)
    pdf.text(`Fecha: ${formatDate(informe.fechaInforme)}`, margin + 80, y)
    y += 8

    pdf.setDrawColor(...gold)
    pdf.setLineWidth(0.3)
    pdf.line(margin, y, pageW - margin, y)
    y += 6

    if (informe.descripcion) {
      pdf.setTextColor(...dark)
      pdf.setFontSize(11)
      pdf.text('Descripción técnica', margin, y)
      y += 5
      pdf.setTextColor(...gray)
      pdf.setFontSize(9)
      const lines = pdf.splitTextToSize(informe.descripcion, contentW)
      pdf.text(lines, margin, y)
      y += lines.length * 4 + 6
    }

    if (informe.observaciones) {
      pdf.setTextColor(...dark)
      pdf.setFontSize(11)
      pdf.text('Observaciones', margin, y)
      y += 5
      pdf.setTextColor(...gray)
      pdf.setFontSize(9)
      const lines = pdf.splitTextToSize(informe.observaciones, contentW)
      pdf.text(lines, margin, y)
      y += lines.length * 4 + 6
    }

    const starFields = [
      ['Técnica', informe.tecnica], ['Velocidad', informe.velocidad],
      ['Físico', informe.fisico], ['Inteligencia táctica', informe.inteligenciaTactica],
      ['Pegada', informe.pegada], ['Personalidad', informe.personalidad],
      ['Cual. defensivas', informe.caracteristicasDefensivas],
      ['Cual. ofensivas', informe.caracteristicasOfensivas],
      ['Regate', informe.regate], ['Pases', informe.pases],
      ['Remates', informe.remates], ['Juego aéreo', informe.juegoAereo],
      ['Marca', informe.marca], ['Presión', informe.presion],
      ['Toma decisiones', informe.tomaDecisiones], ['Lectura juego', informe.lecturaJuego],
      ['1 vs 1', informe.unoContraUno], ['Centros', informe.centros],
      ['Definición', informe.definicion],
    ]

    if (y > 220) { pdf.addPage(); y = margin }

    pdf.setTextColor(...dark)
    pdf.setFontSize(11)
    pdf.text('Calificaciones específicas', margin, y)
    y += 6

    const starCols = 3
    const starColW = contentW / starCols
    starFields.forEach(([label, val], i) => {
      const col = i % starCols
      const row = Math.floor(i / starCols)
      const x = margin + col * starColW
      const yy = y + row * 6
      pdf.setTextColor(...gray)
      pdf.setFontSize(7)
      pdf.text(label, x, yy)
      pdf.setTextColor(...gold)
      pdf.setFontSize(8)
      const stars = renderStars(val)
      pdf.text(stars || '-', x + starColW - 25, yy)
    })
    y += Math.ceil(starFields.length / starCols) * 6 + 6

    if (informe.potencial) {
      pdf.setTextColor(...dark)
      pdf.setFontSize(10)
      pdf.text(`Potencial: ${informe.potencial}`, margin, y)
      y += 6
    }
  }

  pdf.setDrawColor(...gold)
  pdf.setLineWidth(0.3)
  pdf.line(margin, 285, pageW - margin, 285)
  pdf.setTextColor(...gray)
  pdf.setFontSize(7)
  pdf.text('Secretaría Técnica — Plataforma profesional de scouting', margin, 291)

  pdf.save(`informe_${perfil?.nombre || 'jugador'}_${perfil?.apellido || ''}.pdf`)
}
