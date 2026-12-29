import { Application } from "@hotwired/stimulus"
import FogDeskController from "./fog_desk_controller.js"

const tape = document.getElementById("debug-tape")

function writeLine(line) {
  if (tape.dataset.live !== "yes") {
    tape.textContent = ""
    tape.dataset.live = "yes"
  }
  tape.textContent = tape.textContent ? `${tape.textContent}\n${line}` : line
}

// region: logger
// focus: pageLogger
const pageLogger = {
  log(message, detail) {
    if (message === "details:" && detail && detail.identifier) {
      writeLine(`detail ${detail.identifier}`)
    }
  },
// endregion: logger
  warn() {},
  error(_format, message) {
    writeLine(`reported ${message}`)
  },
  groupCollapsed(title) {
    writeLine(title)
  },
  groupEnd() {}
}

const breakingLogger = {
  log(message, detail) {
    pageLogger.log(message, detail)
  },
  warn() {},
  error(_format, message) {
    writeLine(`reported ${message}`)
  },
  groupCollapsed(title) {
    writeLine(title)
    if (String(title).endsWith("#breakHorn")) {
      throw new Error("logger collapsed")
    }
  },
  groupEnd() {}
}

// region: application-debug
// focus: URLSearchParams
const application = Application.start(document.getElementById("fog-station"))
application.logger = pageLogger
application.debug = new URLSearchParams(location.search).get("debug") !== "0"
application.register("fog-desk", FogDeskController)
// endregion: application-debug

document.getElementById("silence-tape").addEventListener("click", () => {
  // region: application-debug-3
  // focus: debug = false
  application.debug = false
  // endregion: application-debug-3
  document.getElementById("silence-note").textContent = "Tape silenced."
})

document.getElementById("break-logger").addEventListener("click", () => {
  // region: application-logger
  // focus: breakingLogger
  application.logger = breakingLogger
  application.debug = true
  // endregion: application-logger
  document.getElementById("break-note").textContent = "Logger will throw."
})
