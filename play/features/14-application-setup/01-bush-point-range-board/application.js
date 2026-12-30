import { Application } from "@hotwired/stimulus"
import OfficeClockController from "./office_clock_controller.js"
import RangeBoardController from "./range_board_controller.js"
import RangeLampController from "./range_lamp_controller.js"

// region: application-start
// focus: document.body
const page = Application.start()
const body = Application.start(document.body)
const board = Application.start(document.getElementById("range-board"))
// endregion: application-start

// region: application-register
// focus: body.register
page.register("office-clock", OfficeClockController)
body.register("office-clock", OfficeClockController)
board.register("range-board", RangeBoardController)
board.register("range-lamp", RangeLampController)
// endregion: application-register

// region: getcontrollerforelementandidentifier
// focus: getControllerForElementAndIdentifier
queueMicrotask(() => {
  const meta = document.getElementById("head-watch")
  const pageFound = page.getControllerForElementAndIdentifier(meta, "office-clock")
  const bodyFound = body.getControllerForElementAndIdentifier(meta, "office-clock")
  document.getElementById("root-note").textContent =
    `Page found the head watch: ${pageFound !== null}. Body found the head watch: ${bodyFound !== null}.`
})
// endregion: getcontrollerforelementandidentifier
