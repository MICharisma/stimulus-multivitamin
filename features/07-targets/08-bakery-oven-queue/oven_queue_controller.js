/*
 * oven_queue_controller.js — registered as "oven-queue"
 *
 * Teaches: loafTargets follows document order. Moving a loaf with
 * Element.before changes the next read. CSS order changes which loaf is
 * painted first and does not change loafTargets.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["loaf", "pullOrder", "visualNote"]

  connect() {
    this.render()
  }

  // region: element-before
  // focus: before(loaf)
  moveEarlier({ currentTarget }) {
    const loaf = currentTarget.closest("[data-oven-queue-target~='loaf']")
    loaf.previousElementSibling?.before(loaf)
    this.render()
  }
  // endregion: element-before

  // region: classlist
  // focus: "visual-front"
  showCiabattaFirst() {
    this.element.classList.add("visual-front")
    this.render()
    this.visualNoteTarget.textContent = `The rack paints Ciabatta first. Target order: ${[...this].join(", ")}.`
  }
  // endregion: classlist

  // region: spread
  // focus: [...this]
  render() {
    this.pullOrderTarget.textContent = `Pull order: ${[...this].join(", ")}.`
  }
  // endregion: spread

  // Walks loafTargets on every spread, so [...this] is always the
  // current pull order.
  // region: symbol-iterator
  // focus: Symbol.iterator
  *[Symbol.iterator]() {
    for (const { dataset } of this.loafTargets) yield dataset.loafName
  }
  // endregion: symbol-iterator
}
