import { Application } from "@hotwired/stimulus"
import OfficeClockController from "./office_clock_controller.js"
import RangeBoardController from "./range_board_controller.js"
import RangeLampController from "./range_lamp_controller.js"

const page = Application.start()
const body = Application.start(document.body)
const board = Application.start(document.getElementById("range-board"))

page.register("office-clock", OfficeClockController)
body.register("office-clock", OfficeClockController)
board.register("range-board", RangeBoardController)
board.register("range-lamp", RangeLampController)

queueMicrotask(() => {
  const meta = document.getElementById("head-watch")
  const pageFound = page.getControllerForElementAndIdentifier(meta, "office-clock")
  const bodyFound = body.getControllerForElementAndIdentifier(meta, "office-clock")
  document.getElementById("root-note").textContent =
    `Page found the head watch: ${pageFound !== null}. Body found the head watch: ${bodyFound !== null}.`
})
