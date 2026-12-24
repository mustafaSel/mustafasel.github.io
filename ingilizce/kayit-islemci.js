// AudioWorklet: mikrofondan gelen 128 örneklik blokları ana iş parçacığına yollar (PLAT.dinleyici kullanır).
class IyKayit extends AudioWorkletProcessor {
  process(girdi) { const k = girdi[0]?.[0]; if (k) this.port.postMessage(k.slice(0)); return true; }
}
registerProcessor('iy-kayit', IyKayit);
