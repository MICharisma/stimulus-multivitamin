/*
 * empty_super_controller.js — registered as "empty-super"
 *
 * Teaches: frames as a bare Array has no shared default object. Each
 * read is a new []. Pushing a frame does not write an attribute, and
 * the next read is empty again. hasFramesValue stays false.
 */
import { Controller } from "@hotwired/stimulus"
import { report, rawAttribute, textOf, listOr } from "../../../assets/readout.js"

export default class extends Controller {
  static targets = ["hiveName", "reading"]
  // region: array
  // focus: Array
  static values = { frames: Array }
  // endregion: array

  connect() {
    this.render("Opened the package.")
  }

  dropPollenFrame() {
    // region: array-push-5
    // focus: framesValue.push
    this.framesValue.push("pollen")
    // endregion: array-push-5
    this.render("Dropped a pollen frame in memory.")
  }

  render(note) {
    report(
      this.readingTarget,
      `${textOf(this.hiveNameTarget)} frames ${listOr(this.framesValue, "(none)")}.`,
      `hasFramesValue ${this.hasFramesValue}.`,
      `Attribute ${rawAttribute(this, "frames")}.`,
      note
    )
  }
}
