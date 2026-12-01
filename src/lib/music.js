// Trilha instrumental sintetizada em tempo real com Web Audio.
// Caixa de música delicada em valsa (3/4), composição original, sem arquivos de áudio
// (carrega instantaneamente). Só começa após o toque do visitante.

const BPM = 74
const BEAT = 60 / BPM

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12)

// Acordes: [baixo, terça, quinta] (oitavas graves/médias)
const CH = {
  C: { bass: 48, tones: [64, 67] },
  Am: { bass: 45, tones: [64, 69] },
  F: { bass: 41, tones: [65, 69] },
  G: { bass: 43, tones: [62, 67] },
  Em: { bass: 40, tones: [59, 67] },
}
const PROGRESSION = ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'C', 'C']

// Melodia: [nota MIDI, duração em tempos], 3 tempos por compasso
const MELODY = [
  [[76, 1], [79, 1], [84, 1]],
  [[81, 1], [84, 0.5], [83, 0.5], [81, 1]],
  [[81, 1], [79, 1], [77, 1]],
  [[86, 1], [83, 1], [79, 1]],
  [[76, 1], [79, 1], [84, 1]],
  [[83, 1], [79, 0.5], [83, 0.5], [88, 1]],
  [[84, 1], [81, 1], [77, 1]],
  [[79, 1], [83, 1], [86, 1]],
  [[84, 1.5], [83, 0.5], [81, 1]],
  [[81, 1], [84, 1], [81, 1]],
  [[79, 1], [76, 1], [79, 1]],
  [[86, 2], [83, 1]],
  [[84, 1], [81, 1], [84, 1]],
  [[83, 1], [86, 1], [83, 1]],
  [[84, 1], [88, 1], [84, 1]],
  [[84, 3]],
]

// volume geral (as notas são sintetizadas em nível baixo; o limitador protege contra estouro)
const MASTER_GAIN = 8

const BAR = BEAT * 3
const LOOP = BAR * PROGRESSION.length

function makeImpulse(ctx, seconds = 2.8, decay = 2.6) {
  const rate = ctx.sampleRate
  const length = Math.floor(rate * seconds)
  const buf = ctx.createBuffer(2, length, rate)
  for (let c = 0; c < 2; c++) {
    const data = buf.getChannelData(c)
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
    }
  }
  return buf
}

export function createMusic() {
  let ctx = null
  let master = null
  let bus = null
  let timer = null
  let nextLoopStart = 0
  let playing = false

  function ensure() {
    if (ctx) return
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0
    // compressor suave + limitador, para o volume ficar firme sem estourar
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -24
    comp.ratio.value = 4
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -4
    limiter.knee.value = 0
    limiter.ratio.value = 20
    limiter.attack.value = 0.002
    master.connect(comp)
    comp.connect(limiter)
    limiter.connect(ctx.destination)

    bus = ctx.createGain()
    const dry = ctx.createGain()
    dry.gain.value = 0.8
    const wet = ctx.createGain()
    wet.gain.value = 0.55
    const verb = ctx.createConvolver()
    verb.buffer = makeImpulse(ctx)
    bus.connect(dry)
    dry.connect(master)
    bus.connect(verb)
    verb.connect(wet)
    wet.connect(master)
  }

  // Timbre de caixa de música: fundamental + parciais agudos com decaimento rápido
  function bell(freq, t, dur, vol) {
    const partials = [
      [1, 1, dur],
      [2, 0.28, dur * 0.55],
      [4.02, 0.1, dur * 0.25],
      [6.3, 0.04, dur * 0.12],
    ]
    for (const [mult, amp, len] of partials) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = freq * mult
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(vol * amp, t + 0.004)
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(len, 0.2))
      o.connect(g)
      g.connect(bus)
      o.start(t)
      o.stop(t + Math.max(len, 0.2) + 0.05)
    }
  }

  function pad(freqs, t, dur, vol) {
    for (const f of freqs) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 900
      o.type = 'triangle'
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(vol, t + dur * 0.35)
      g.gain.linearRampToValueAtTime(0.0001, t + dur)
      o.connect(lp)
      lp.connect(g)
      g.connect(bus)
      o.start(t)
      o.stop(t + dur + 0.05)
    }
  }

  function scheduleLoop(start) {
    PROGRESSION.forEach((name, bar) => {
      const ch = CH[name]
      const t0 = start + bar * BAR
      // baixo suave no tempo 1
      bell(midi(ch.bass + 12), t0, 1.8, 0.1)
      // acompanhamento delicado nos tempos 2 e 3
      for (const beat of [1, 2]) {
        ch.tones.forEach((n, i) => bell(midi(n), t0 + beat * BEAT + i * 0.012, 1.1, 0.04))
      }
      // pad muito sutil
      pad([midi(ch.bass + 12), midi(ch.tones[0] - 12), midi(ch.tones[1] - 12)], t0, BAR * 1.05, 0.016)
      // melodia
      let off = 0
      for (const [note, beats] of MELODY[bar]) {
        const long = beats >= 2
        bell(midi(note), t0 + off * BEAT, long ? 2.6 : 1.5, 0.11)
        off += beats
      }
    })
  }

  function tick() {
    // agenda o próximo ciclo com folga para evitar falhas
    while (nextLoopStart < ctx.currentTime + LOOP * 0.5) {
      scheduleLoop(nextLoopStart)
      nextLoopStart += LOOP + 0.4
    }
  }

  async function play() {
    ensure()
    if (!ctx) return false
    if (ctx.state === 'suspended') await ctx.resume()
    if (playing) return true
    playing = true
    nextLoopStart = ctx.currentTime + 0.25
    tick()
    timer = setInterval(tick, 2000)
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(MASTER_GAIN, now + 1.6)
    return true
  }

  function stop() {
    if (!ctx || !playing) return
    playing = false
    clearInterval(timer)
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(0, now + 0.7)
    // Cancela o que já foi agendado recriando o contexto na próxima execução
    const old = ctx
    ctx = null
    setTimeout(() => old.close().catch(() => {}), 900)
  }

  function suspend() {
    if (ctx && playing && ctx.state === 'running') ctx.suspend().catch(() => {})
  }
  function resume() {
    if (ctx && playing && ctx.state === 'suspended') ctx.resume().catch(() => {})
  }

  return { play, stop, suspend, resume, isPlaying: () => playing }
}
