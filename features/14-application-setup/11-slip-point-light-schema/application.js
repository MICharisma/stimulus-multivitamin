import { Application, defaultSchema } from "@hotwired/stimulus"
import KeeperLampController from "./keeper_lamp_controller.js"
import BareLampController from "./bare_lamp_controller.js"

// region: defaultschema
// focus: defaultSchema
const lightSchema = {
  ...defaultSchema,
  controllerAttribute: "data-light-controller",
  actionAttribute: "data-light-action",
  targetAttribute: "data-light-target",
  targetAttributeForScope: (identifier) => `data-light-${identifier}-target`,
  outletAttributeForScope: (identifier, outlet) => `data-light-${identifier}-${outlet}-outlet`,
// endregion: defaultschema
  // region: keymappings
  // focus: ...defaultSchema.keyMappings
  keyMappings: { ...defaultSchema.keyMappings, horn: "F8" }
  // endregion: keymappings
}

// region: keymappings-3
// focus: horn: "F8"
const bareSchema = {
  ...defaultSchema,
  keyMappings: { horn: "F8" }
}
// endregion: keymappings-3

// region: application-start
// focus: Application.start
const light = Application.start(document.getElementById("slip-point"), lightSchema)
const bare = Application.start(document.getElementById("bare-board"), bareSchema)
light.register("keeper-lamp", KeeperLampController)
bare.register("bare-lamp", BareLampController)
// endregion: application-start

window.addEventListener("error", (event) => {
  if (String(event.message).includes("unknown key filter")) {
    document.getElementById("bare-error").textContent = event.message
  }
})
