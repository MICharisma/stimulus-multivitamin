/*
 * hoop_log_controller.js — registered as "hoop-log"
 *
 * Teaches: assigning a value writes the attribute in that statement.
 * Zero writes "0" and does not remove the attribute. false writes
 * "false". null on a String writes the characters null. undefined is
 * the assignment that deletes the attribute. After a delete,
 * has[Name]Value is false and the getter returns the type default.
 */
import { Controller } from "@hotwired/stimulus"
import { report, rawAttribute } from "../../../assets/readout.js"

export default class extends Controller {
  static targets = ["reading"]
  static values = {
    hoopCount: Number,
    woodName: String,
    flagged: Boolean
  }

  connect() {
    this.render()
  }

  setHoopsToZero() {
    // region: hoopcountvalue
    // focus: = 0
    this.hoopCountValue = 0
    // endregion: hoopcountvalue
    this.render()
  }

  clearHoopCount() {
    // region: undefined
    // focus: undefined
    this.hoopCountValue = undefined
    // endregion: undefined
    this.render()
  }

  clearWoodName() {
    // region: woodnamevalue
    // focus: undefined
    this.woodNameValue = undefined
    // endregion: woodnamevalue
    this.render()
  }

  writeNullWood() {
    // region: null
    // focus: null
    this.woodNameValue = null
    // endregion: null
    this.render()
  }

  lowerFlag() {
    // region: flaggedvalue
    // focus: false
    this.flaggedValue = false
    // endregion: flaggedvalue
    this.render()
  }

  render() {
    report(this.readingTarget, [...this.lines()])
  }

  *lines() {
    yield* this.#field("Hoops", "hoopCount", this.hoopCountValue)
    yield* this.#field("Wood", "woodName", JSON.stringify(this.woodNameValue))
    yield* this.#field("Flagged", "flagged", this.flaggedValue)
  }

  *#field(label, name, shown) {
    const hasName = `has${name[0].toUpperCase()}${name.slice(1)}Value`
    yield `${label} ${shown}.`
    yield `${hasName} ${this[hasName]}.`
    yield `${label} attribute ${rawAttribute(this, name, "value", { quoted: true })}.`
  }
}
