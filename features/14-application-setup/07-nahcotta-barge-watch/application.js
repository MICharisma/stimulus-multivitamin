import { Application } from "@hotwired/stimulus"
import OysterHoldController from "./oyster_hold_controller.js"
import BargeDeckController from "./barge_deck_controller.js"
import SkiffLineController from "./skiff_line_controller.js"

const barge = document.getElementById("barge")
// region: application-start
// focus: Application.start
const application = Application.start(barge)
application.register("oyster-hold", OysterHoldController)
application.register("barge-deck", BargeDeckController)
application.register("skiff-line", SkiffLineController)
// endregion: application-start

document.getElementById("unload-hold").addEventListener("click", () => {
  // region: application-unload
  // focus: application.unload
  const hold = document.getElementById("oyster-hold")
  application.unload("oyster-hold")
  const found = application.getControllerForElementAndIdentifier(hold, "oyster-hold")
  document.getElementById("unload-note").textContent =
    `Hold controller ${found === null ? "null" : "present"}.`
  // endregion: application-unload
})

// region: application-register
// focus: application.register
document.getElementById("register-hold").addEventListener("click", () => {
  application.register("oyster-hold", OysterHoldController)
})
// endregion: application-register

// region: application-stop
// focus: application.stop
document.getElementById("stop-watch").addEventListener("click", () => {
  application.stop()
  document.getElementById("watch-note").textContent = "Watch stopped."
})
// endregion: application-stop

// region: element-remove
// focus: .remove()
document.getElementById("cut-loose").addEventListener("click", () => {
  document.getElementById("oyster-hold").remove()
  const skiff = document.createElement("article")
  skiff.id = "skiff-line"
// endregion: element-remove
  skiff.className = "card"
  skiff.dataset.controller = "skiff-line"
  skiff.innerHTML = `
    <h2>Skiff line</h2>
    <p id="skiff-reading" class="reading" data-skiff-line-target="reading">Skiff is tied and not connected.</p>
  `
  barge.append(skiff)
  document.getElementById("cut-note").textContent = "Hold cut loose. Skiff tied. Watch has not started."
})

document.getElementById("start-watch").addEventListener("click", async () => {
  const before = document.getElementById("barge-deck").dataset.connections
  // region: application-start-6
  // focus: await application.start
  await application.start()
  const decks = application.controllers.filter((controller) => controller.identifier === "barge-deck").length
  // endregion: application-start-6
  document.getElementById("start-note").textContent =
    `Deck connections ${document.getElementById("barge-deck").dataset.connections}. Was ${before}. Deck controllers ${decks}.`
})
