import { Application } from "@hotwired/stimulus"
import FogHornController from "./fog_horn_controller.js"

const application = Application.start()
const filedAt = new Map()
const groups = []
let throwsSeen = 0
let filed = 0

const paint = () => {
  document.getElementById("seen").textContent = `Throws ${throwsSeen}.`
  document.getElementById("filed").textContent = `Filed ${filed}.`
  document.getElementById("groups").textContent = groups.length ? groups.join("\n\n") : "No group filed."
}

application.handleError = (error, message, detail) => {
  throwsSeen += 1
  const now = Date.now()
  const previous = filedAt.get(message) ?? -Infinity
  if (now - previous < 1000) {
    paint()
    return
  }
  filedAt.set(message, now)
  filed += 1
  const elementId = detail.element?.id ?? ""
  const index = Object.hasOwn(detail, "index") ? detail.index : "none"
  const block = [
    `group ${detail.identifier} # ${message}`,
    `element ${elementId}`,
    `index ${index}`,
    `error ${error instanceof Error ? error.message : String(error)}`,
    "group end"
  ].join("\n")
  groups.push(block)
  console.groupCollapsed(`${detail.identifier} # ${message}`)
  console.error(error)
  console.log(detail.element)
  console.groupEnd()
  paint()
}

application.register("fog-horn", FogHornController)
