import { Application, defaultSchema } from "@hotwired/stimulus"
import PierLampController from "./pier_lamp_controller.js"
import StreetClockController from "./street_clock_controller.js"
import ShedLampController from "./shed_lamp_controller.js"

const page = Application.start()
const dock = Application.start(document.getElementById("colman-dock"))
const shedSchema = { ...defaultSchema, controllerAttribute: "data-shed-controller" }
const shed = Application.start(document.getElementById("terminal-shed"), shedSchema)

page.register("street-clock", StreetClockController)
page.register("pier-lamp", PierLampController)
dock.register("pier-lamp", PierLampController)
shed.register("shed-lamp", ShedLampController)
