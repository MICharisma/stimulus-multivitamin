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

window.onerror = (message, source, lineno, colno, error) => {
  const sourceLabel = source ? "page" : "empty"
  propertyLines.push(`onerror ${message} | ${sourceLabel} | ${lineno} | ${colno} | ${error && error.message}`)
  paint()
  return true
}
window.addEventListener("error", (event) => {
  eventLines.push(`event ${event.message}`)
  paint()
})
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason
  rejectionLines.push(`rejection ${reason instanceof Error ? reason.message : String(reason)}`)
  paint()
})

const defaultHandleError = application.handleError.bind(application)
application.logger = {
  log() {},
  warn() {},
  groupCollapsed() {},
  groupEnd() {},
  error() {}
}
application.handleError = (error, message, detail) => {
  handled += 1
  paint()
  defaultHandleError(error, message, detail)
}

document.getElementById("strike-raw").addEventListener("click", () => {
  throw new Error("raw bell cracked")
})

application.register("horn-wire", HornWireController)
