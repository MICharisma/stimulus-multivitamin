/*
 * cannery_floor_controller.js — registered as "cannery-floor"
 *
 * Teaches: a shared ancestor hears the bubble and can
 * update itself without an outlet. The sibling
 * inspector is reached with an outlet, which returns
 * a value. Dispatch is already done before the outlet
 * is read, so a missing outlet does not swallow the
 * event the way an unguarded read before dispatch would.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static outlets = ["batch-inspector"]
  static targets = ["reading"]

  connect() {
    this.readingTarget.textContent = "Floor is waiting for a basket."
  }

  receive(event) {
    // region: customevent-detail
    // focus: event.detail.basket
    const heard = `Floor heard ${event.type}. ${event.detail.basket} ${event.detail.jars}.`
    // endregion: customevent-detail
    let returned = "not asked"
    let fault = "No fault."
    // region: batchinspectoroutlet
    // focus: batchInspectorOutlet
    try {
      returned = this.batchInspectorOutlet.accept(event.detail)
    } catch (error) {
      fault = `${error.name}: ${error.message}`
    }
    // endregion: batchinspectoroutlet
    this.readingTarget.textContent = `${heard} Inspector returned ${returned}. ${fault}`
  }

  dropOutlet() {
    // region: removeattribute
    // focus: removeAttribute
    this.element.removeAttribute("data-cannery-floor-batch-inspector-outlet")
    // endregion: removeattribute
    this.readingTarget.textContent = "Outlet attribute removed."
  }
}
