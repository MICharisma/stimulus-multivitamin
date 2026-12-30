/*
 * gillnet_tally_controller.js — registered as "gillnet-tally"
 *
 * Teaches: overLimit is the base logical class. Subclasses inherit
 * the getter. The attribute they read uses their own identifier.
 * soakedClass exists only on a subclass that declares it. This
 * controller is also registered on its own, for the gillnet boat.
 */
import { Controller } from "@hotwired/stimulus"
import { report, textOf } from "../../../assets/readout.js"

export default class extends Controller {
  // region: static-classes
  // focus: static classes
  static classes = ["overLimit"]
  // endregion: static-classes
  static targets = ["boatName", "reading"]

  connect() {
    this.render()
  }

  markOverLimit() {
    // region: overlimitclass
    // focus: overLimitClass
    this.element.classList.add(this.overLimitClass)
    // endregion: overlimitclass
    this.render()
  }

  render() {
    report(
      this.readingTarget,
      `${textOf(this.boatNameTarget)} overLimitClass ${this.overLimitClass}.`,
      `hasOverLimitClass ${this.hasOverLimitClass}.`,
      `soakedClass in ${"soakedClass" in this}.`,
      `soakedClass ${this.soakedClass}.`,
      `Over the limit ${this.element.classList.contains(this.overLimitClass)}.`
    )
  }
}
