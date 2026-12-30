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

const pageLogger = {
  log(message, detail) {
    if (message === "details:" && detail && detail.identifier) {
      writeLine(`detail ${detail.identifier}`)
    }
  },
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

const application = Application.start(document.getElementById("fog-station"))
application.logger = pageLogger
application.debug = new URLSearchParams(location.search).get("debug") !== "0"
application.register("fog-desk", FogDeskController)

document.getElementById("silence-tape").addEventListener("click", () => {
  application.debug = false
  document.getElementById("silence-note").textContent = "Tape silenced."
})

document.getElementById("break-logger").addEventListener("click", () => {
  application.logger = breakingLogger
  application.debug = true
  document.getElementById("break-note").textContent = "Logger will throw."
})
