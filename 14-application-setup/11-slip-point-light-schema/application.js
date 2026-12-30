import { Application, defaultSchema } from "@hotwired/stimulus"
import KeeperLampController from "./keeper_lamp_controller.js"
import BareLampController from "./bare_lamp_controller.js"

const lightSchema = {
  ...defaultSchema,
  controllerAttribute: "data-light-controller",
  actionAttribute: "data-light-action",
  targetAttribute: "data-light-target",
  targetAttributeForScope: (identifier) => `data-light-${identifier}-target`,
  outletAttributeForScope: (identifier, outlet) => `data-light-${identifier}-${outlet}-outlet`,
  keyMappings: { ...defaultSchema.keyMappings, horn: "F8" }
}

const bareSchema = {
  ...defaultSchema,
  keyMappings: { horn: "F8" }
}

const light = Application.start(document.getElementById("slip-point"), lightSchema)
const bare = Application.start(document.getElementById("bare-board"), bareSchema)
light.register("keeper-lamp", KeeperLampController)
bare.register("bare-lamp", BareLampController)

window.addEventListener("error", (event) => {
  if (String(event.message).includes("unknown key filter")) {
    document.getElementById("bare-error").textContent = event.message
  }
})
