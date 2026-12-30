import { Application } from "@hotwired/stimulus"
import PassGateController from "./pass_gate_controller.js"
import PassBellController from "./pass_bell_controller.js"
import AsyncInitController from "./async_init_controller.js"
import GateBookController from "./gate_book_controller.js"
import LateInitController from "./late_init_controller.js"
import LateNextController from "./late_next_controller.js"

const application = Application.start()
const defaultHandleError = application.handleError.bind(application)
const handled = []
const faults = []
const rejections = []
const onerrorLines = []
let mode = "record"
let loggerThrowsOnce = false
let stimulusShaped = 0
let browserShaped = 0

const paint = () => {
  document.getElementById("handled").textContent = handled.length ? handled.join("\n") : "No handled error."
  document.getElementById("faults").textContent = faults.length ? faults.join("\n") : "No fault."
  document.getElementById("rejections").textContent = rejections.length ? rejections.join("\n") : "No rejection."
  document.getElementById("onerror-lines").textContent = onerrorLines.length ? onerrorLines.join("\n") : "No onerror call."
  document.getElementById("shape-count").textContent = `Stimulus-shaped ${stimulusShaped}. Browser-shaped ${browserShaped}.`
}

application.logger = {
  log() {},
  warn() {},
  groupCollapsed() {},
  groupEnd() {},
  // region: logger-error
  // focus: throw
  error() {
    if (loggerThrowsOnce) {
      loggerThrowsOnce = false
      throw new Error("tape snapped")
    }
  // endregion: logger-error
  }
}

// region: application-handleerror
// focus: throw new Error("reporter jammed")
application.handleError = (error, message, detail) => {
  if (mode === "reporter-throws") {
    mode = "record"
    throw new Error("reporter jammed")
  }
// endregion: application-handleerror
  // region: application-handleerror-3
  // focus: "init-jam"
  if (mode === "init-jam" && message === "Error initializing controller") {
    mode = "record"
    throw new Error("init reporter jammed")
  }
  // endregion: application-handleerror-3
  if (mode === "use-default-once") {
    mode = "record"
    defaultHandleError(error, message, detail)
    return
  }
  const reported = error instanceof Error ? error.message : String(error)
  const messageField = error instanceof Error ? error.message : "undefined"
  const index = detail && Object.prototype.hasOwnProperty.call(detail, "index") ? detail.index : "none"
  handled.push(`${message} | index ${index} | reported ${reported}. message field ${messageField}.`)
  paint()
}

window.onerror = (message, source, lineno) => {
  const shaped = source === "" && lineno === 0 && String(message).startsWith("Error ")
  if (shaped) stimulusShaped += 1
  else browserShaped += 1
  onerrorLines.push(`onerror ${message} | ${source ? "page" : "empty"} | ${lineno}`)
  paint()
  return true
}
window.addEventListener("error", (event) => {
  const text = event.error && event.error.message ? event.error.message : event.message
  faults.push(text)
  paint()
})
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason
  rejections.push(reason instanceof Error ? reason.message : String(reason))
  paint()
})

document.getElementById("arm-reporter").addEventListener("click", () => {
  mode = "reporter-throws"
  document.getElementById("arm-note").textContent = "Reporter will throw."
})
document.getElementById("arm-logger").addEventListener("click", () => {
  mode = "use-default-once"
  loggerThrowsOnce = true
  document.getElementById("logger-note").textContent = "Logger will throw."
})
document.getElementById("file-late").addEventListener("click", () => {
  mode = "init-jam"
  document.getElementById("late-host").innerHTML = `
    <div id="late-first" data-controller="late-init">
      <p id="late-first-reading" data-late-init-target="reading">Late init waiting.</p>
    </div>
    <div id="late-next" data-controller="late-next">
      <p id="late-next-reading" data-late-next-target="reading">Late next waiting.</p>
    </div>
  `
})

let trimClicks = 0
document.getElementById("trim-async").addEventListener("click", () => {
  trimClicks += 1
  document.getElementById("trim-clicks").textContent = `Button clicks ${trimClicks}.`
})

application.register("pass-gate", PassGateController)
application.register("pass-bell", PassBellController)
application.register("async-init", AsyncInitController)
application.register("gate-book", GateBookController)
application.register("late-init", LateInitController)
application.register("late-next", LateNextController)
