import { Application, defaultSchema } from "@hotwired/stimulus"
import PierLampController from "./pier_lamp_controller.js"
import StreetClockController from "./street_clock_controller.js"
import ShedLampController from "./shed_lamp_controller.js"

// region: application-start
// focus: Application.start
const page = Application.start()
const dock = Application.start(document.getElementById("colman-dock"))
// endregion: application-start
// region: controllerattribute
// focus: controllerAttribute
const shedSchema = { ...defaultSchema, controllerAttribute: "data-shed-controller" }
const shed = Application.start(document.getElementById("terminal-shed"), shedSchema)
// endregion: controllerattribute

page.register("street-clock", StreetClockController)
// region: application-register
// focus: "pier-lamp"
page.register("pier-lamp", PierLampController)
dock.register("pier-lamp", PierLampController)
// endregion: application-register
// region: application-register-4
// focus: shed.register
shed.register("shed-lamp", ShedLampController)
// endregion: application-register-4
