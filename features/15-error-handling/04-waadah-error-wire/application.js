import { Application } from "@hotwired/stimulus"
import HornWireController from "./horn_wire_controller.js"

const application = Application.start()
const propertyLines = []
const eventLines = []
const rejectionLines = []
let handled = 0

const paint = () => {
  document.getElementById("property-wire").textContent = propertyLines.length ? propertyLines.join("\n") : "No onerror call."
  document.getElementById("event-wire").textContent = eventLines.length ? eventLines.join("\n") : "No error event."
  document.getElementById("rejection-wire").textContent = rejectionLines.length ? rejectionLines.join("\n") : "No rejection."
  document.getElementById("handled-count").textContent = `Handled ${handled}.`
}

// region: window-onerror
// focus: window.onerror
window.onerror = (message, source, lineno, colno, error) => {
  const sourceLabel = source ? "page" : "empty"
  propertyLines.push(`onerror ${message} | ${sourceLabel} | ${lineno} | ${colno} | ${error && error.message}`)
  paint()
  return true
// endregion: window-onerror
}
window.addEventListener("error", (event) => {
  eventLines.push(`event ${event.message}`)
  paint()
})
// region: unhandledrejection
// focus: unhandledrejection
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason
  rejectionLines.push(`rejection ${reason instanceof Error ? reason.message : String(reason)}`)
  paint()
})
// endregion: unhandledrejection

const defaultHandleError = application.handleError.bind(application)
application.logger = {
  log() {},
  warn() {},
  groupCollapsed() {},
  groupEnd() {},
  error() {}
}
// region: application-handleerror
// focus: application.handleError
application.handleError = (error, message, detail) => {
  handled += 1
  paint()
  defaultHandleError(error, message, detail)
}
// endregion: application-handleerror

// region: addeventlistener
// focus: addEventListener
document.getElementById("strike-raw").addEventListener("click", () => {
  throw new Error("raw bell cracked")
})
// endregion: addeventlistener

application.register("horn-wire", HornWireController)
