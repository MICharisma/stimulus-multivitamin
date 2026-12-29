import { Application } from "@hotwired/stimulus"
import WickLampController from "./wick_lamp_controller.js"
import LensCabinetController from "./lens_cabinet_controller.js"

const application = Application.start()
const tape = []
const onerrorTape = []
let errorEvents = 0

application.logger = {
  log() {},
  warn() {},
  groupCollapsed() {},
  groupEnd() {},
  // region: logger-error
  // focus: detail?.index
  error(format, message, error, detail) {
    const keys = detail ? Object.keys(detail).join(", ") : ""
    const elementId = detail?.element?.id ?? ""
    const targetId = detail?.event?.target?.id ?? ""
    const index = detail?.index ?? "none"
    const eventType = detail?.event?.type ?? "none"
  // endregion: logger-error
    tape.push(
      [
        `format ${format}`,
        `message ${message}`,
        `error ${error && error.message}`,
        `keys ${keys}`,
        `element ${elementId}`,
        `index ${index}`,
        `event ${eventType}`,
        `target ${targetId}`
      ].join("\n")
    )
    document.getElementById("lens-tape").textContent = tape.join("\n\n")
    document.getElementById("logger-count").textContent = `Logger lines ${tape.length}.`
  }
}

// region: window-onerror
// focus: window.onerror
window.onerror = (message, source, lineno, colno, error) => {
  onerrorTape.push(`onerror ${message} | ${source} | ${lineno} | ${colno} | ${error && error.message}`)
  document.getElementById("onerror-tape").textContent = onerrorTape.join("\n")
  return true
// endregion: window-onerror
}
// region: addeventlistener
// focus: "error"
window.addEventListener("error", () => {
  errorEvents += 1
  document.getElementById("event-note").textContent = `Error events ${errorEvents}.`
})
// endregion: addeventlistener

application.register("wick-lamp", WickLampController)
application.register("lens-cabinet", LensCabinetController)
