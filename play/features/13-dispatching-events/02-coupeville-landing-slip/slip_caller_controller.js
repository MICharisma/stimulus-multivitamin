/*
 * slip_caller_controller.js — registered as "slip-caller"
 *
 * Teaches: the prefix option replaces the identifier.
 * A falsy prefix (false, "", null, 0) drops the colon
 * and the name. The string "false" is kept. Omitting
 * prefix uses this.identifier.
 */
import { Controller } from "@hotwired/stimulus"

// region: map
// focus: [false, false]
const prefixes = new Map([
  ["terminal", "terminal"],
  [false, false],
  ["empty", ""],
  ["word", "false"],
])
// endregion: map

export default class extends Controller {
  static targets = ["note"]

  land(event) {
    // region: prefix
    // focus: prefixes.has
    const { prefixKind } = event.params
    const options = prefixes.has(prefixKind) ? { prefix: prefixes.get(prefixKind) } : {}
    // endregion: prefix
    // region: dispatch
    // focus: dispatch
    const landed = this.dispatch("landed", options)
    this.noteTarget.textContent = `type ${landed.type}.`
    // endregion: dispatch
  }

  landFalsy() {
    // region: prefix-4
    // focus: [false, "", null, 0]
    const types = [false, "", null, 0].map((prefix) => {
      return this.dispatch("landed", { prefix }).type
    })
    this.noteTarget.textContent = `falsy types ${types.join(" ")}.`
    // endregion: prefix-4
  }
}
