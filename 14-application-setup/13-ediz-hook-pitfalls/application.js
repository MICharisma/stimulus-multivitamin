import { Application } from "@hotwired/stimulus"
import EdizBellController from "./ediz_bell_controller.js"
import DayWatchController from "./day_watch_controller.js"
import DarkWatchController from "./dark_watch_controller.js"
import DoubleLampController from "./double_lamp_controller.js"
import RestartLampController from "./restart_lamp_controller.js"
import QuoteSlipController from "./quote_slip_controller.js"
import AfterSlipController from "./after_slip_controller.js"
import CaseLampController from "./case_lamp_controller.js"
import TideBellController from "./tide_bell_controller.js"

const application = Application.start()
application.register("ediz-bell", EdizBellController)
application.register("day-watch", DayWatchController)
application.register("tide-bell", TideBellController)

const doubleRoot = document.getElementById("double-root")
const firstDouble = Application.start(doubleRoot)
firstDouble.register("double-lamp", DoubleLampController)

const restartRoot = document.getElementById("restart-root")
const restart = Application.start(restartRoot)
restart.register("restart-lamp", RestartLampController)

document.getElementById("register-bell").addEventListener("click", () => {
  application.register("ediz-bell", EdizBellController)
})

document.getElementById("register-dark").addEventListener("click", () => {
  application.register("day-watch", DarkWatchController)
  const watch = document.getElementById("day-watch")
  const found = application.getControllerForElementAndIdentifier(watch, "day-watch")
  document.getElementById("dark-note").textContent =
    `Still the day watch: ${found instanceof DayWatchController}. Dark connected: ${found instanceof DarkWatchController}.`
})

document.getElementById("start-second").addEventListener("click", () => {
  const second = Application.start(doubleRoot)
  second.register("double-lamp", DoubleLampController)
  window.Stimulus = second
  document.getElementById("second-note").textContent = "Second application registered."
})

document.getElementById("start-same").addEventListener("click", async () => {
  const lamp = document.getElementById("restart-lamp")
  const before = lamp.dataset.connections
  await restart.start()
  const count = restart.controllers.filter((controller) => controller.identifier === "restart-lamp").length
  document.getElementById("restart-note").textContent =
    `Connections ${lamp.dataset.connections}. Was ${before}. Controllers ${count}.`
})

document.getElementById("register-quote").addEventListener("click", () => {
  const errors = []
  const onReject = (event) => errors.push(event.reason && event.reason.message ? event.reason.message : String(event.reason))
  window.addEventListener("unhandledrejection", onReject)
  const quoteRoot = document.getElementById("quote-root")
  const quoteApp = Application.start(quoteRoot)
  quoteApp.register('slip"hook', QuoteSlipController)
  quoteApp.register("after-slip", AfterSlipController)
  setTimeout(() => {
    window.removeEventListener("unhandledrejection", onReject)
    const listed = quoteApp.controllers.map((controller) => controller.identifier).join(" ")
    const after = quoteApp.getControllerForElementAndIdentifier(document.getElementById("after-slip"), "after-slip")
    document.getElementById("quote-reading").textContent =
      `Listed ${listed}. After slip connected: ${!!after}. ${errors[0] || "no error"}`
  }, 50)
})

document.getElementById("register-mixed-case").addEventListener("click", () => {
  application.register("Bell-Case", CaseLampController)
  queueMicrotask(() => {
    const lamp = document.getElementById("case-lamp")
    const mixed = application.getControllerForElementAndIdentifier(lamp, "Bell-Case")
    const lower = application.getControllerForElementAndIdentifier(lamp, "bell-case")
    document.getElementById("case-note").textContent =
      `Bell-Case found: ${mixed !== null}. bell-case found: ${lower !== null}.`
  })
})

document.getElementById("register-lower-case").addEventListener("click", () => {
  application.register("bell-case", CaseLampController)
})

document.getElementById("drop-token").addEventListener("click", () => {
  const bell = document.getElementById("tide-bell")
  const before = application.getControllerForElementAndIdentifier(bell, "tide-bell")
  bell.setAttribute("data-controller", "tide-bell")
  queueMicrotask(() => {
    const after = application.getControllerForElementAndIdentifier(bell, "tide-bell")
    document.getElementById("token-note").textContent =
      `Same bell ${before === after}. Connections ${bell.dataset.connections}.`
  })
})

document.getElementById("clear-token").addEventListener("click", () => {
  document.getElementById("tide-bell").setAttribute("data-controller", "")
})
