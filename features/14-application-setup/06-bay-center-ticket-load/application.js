import { Application } from "@hotwired/stimulus"
import BuyerBoardController from "./buyer_board_controller.js"
import ScaleHouseController from "./scale_house_controller.js"
import IceHoldController from "./ice_hold_controller.js"
import ExtraSlipController from "./extra_slip_controller.js"

// region: definition
// focus: controllerConstructor
const buyer = { identifier: "buyer-board", controllerConstructor: BuyerBoardController }
const scale = { identifier: "scale-house", controllerConstructor: ScaleHouseController }
const ice = { identifier: "ice-hold", controllerConstructor: IceHoldController }
const extra = { identifier: "extra-slip", controllerConstructor: ExtraSlipController }
// endregion: definition

// region: application-load
// focus: load([buyer]
const application = Application.start(document.getElementById("ticket-floor"))
application.load([buyer, ice])
application.load([buyer], extra)
// endregion: application-load

const writeRoster = () => {
  document.getElementById("roster").textContent =
    application.controllers.map((controller) => controller.identifier).join(" ") || "none"
}

queueMicrotask(writeRoster)

document.getElementById("load-pair").addEventListener("click", () => {
  // region: application-load-3
  // focus: load(scale, extra)
  application.load(scale, extra)
  // endregion: application-load-3
  writeRoster()
})

document.getElementById("unload-scale").addEventListener("click", () => {
  // region: application-unload
  // focus: application.unload
  application.unload(["scale-house"], "buyer-board")
  // endregion: application-unload
  writeRoster()
})

document.getElementById("nest-list").addEventListener("click", () => {
  try {
    // region: application-load-5
    // focus: load([[extra]])
    application.load([[extra]])
    // endregion: application-load-5
    document.getElementById("nest-note").textContent = "Nested load did not throw."
  } catch (error) {
    document.getElementById("nest-note").textContent = `Nested load threw ${error.name}.`
  }
  writeRoster()
})
