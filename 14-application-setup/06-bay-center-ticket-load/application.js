import { Application } from "@hotwired/stimulus"
import BuyerBoardController from "./buyer_board_controller.js"
import ScaleHouseController from "./scale_house_controller.js"
import IceHoldController from "./ice_hold_controller.js"
import ExtraSlipController from "./extra_slip_controller.js"

const buyer = { identifier: "buyer-board", controllerConstructor: BuyerBoardController }
const scale = { identifier: "scale-house", controllerConstructor: ScaleHouseController }
const ice = { identifier: "ice-hold", controllerConstructor: IceHoldController }
const extra = { identifier: "extra-slip", controllerConstructor: ExtraSlipController }

const application = Application.start(document.getElementById("ticket-floor"))
application.load([buyer, ice])
application.load([buyer], extra)

const writeRoster = () => {
  document.getElementById("roster").textContent =
    application.controllers.map((controller) => controller.identifier).join(" ") || "none"
}

queueMicrotask(writeRoster)

document.getElementById("load-pair").addEventListener("click", () => {
  application.load(scale, extra)
  writeRoster()
})

document.getElementById("unload-scale").addEventListener("click", () => {
  application.unload(["scale-house"], "buyer-board")
  writeRoster()
})

document.getElementById("nest-list").addEventListener("click", () => {
  try {
    application.load([[extra]])
    document.getElementById("nest-note").textContent = "Nested load did not throw."
  } catch (error) {
    document.getElementById("nest-note").textContent = `Nested load threw ${error.name}.`
  }
  writeRoster()
})
