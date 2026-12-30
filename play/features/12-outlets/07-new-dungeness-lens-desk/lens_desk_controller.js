/*
 * lens_desk_controller.js — registered as "lens-desk"
 *
 * Teaches: static outlets lists "lens-cabinet" and
 * "keeper--slate" as two different identifiers. The attributes
 * are data-lens-desk-lens-cabinet-outlet and
 * data-lens-desk-keeper--slate-outlet. The properties do not
 * collide: lensCabinetOutlet and keeperSlateOutlet.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  // region: static-outlets
  // focus: static outlets
  static outlets = ["lens-cabinet", "keeper--slate"]
  // endregion: static-outlets
  static targets = ["reading"]

  connect() {
    this.render("connected.")
  }

  advanceLens() {
    // region: lenscabinetoutlet
    // focus: lensCabinetOutlet
    const order = this.lensCabinetOutlet.advanceOrder()
    // endregion: lenscabinetoutlet
    this.render(`order ${order}.`)
  }

  signSlate() {
    // region: keeperslateoutlet
    // focus: keeperSlateOutlet
    const keeper = this.keeperSlateOutlet.signWatch()
    // endregion: keeperslateoutlet
    this.render(`signed by ${keeper}.`)
  }

  render(reason) {
    const cabinet = this.lensCabinetOutlet
    const slate = this.keeperSlateOutlet
    this.readingTarget.textContent = [
      `lensCabinetOutlet ${cabinet.element.id} order ${cabinet.orderValue}.`,
      `Legend ${cabinet.legendTarget.textContent.trim()}.`,
      `keeperSlateOutlet ${slate.element.id} keeper ${slate.keeperValue}.`,
      `Signed ${slate.signedValue}.`,
      `hasLensCabinetOutlet ${this.hasLensCabinetOutlet}.`,
      `hasKeeperSlateOutlet ${this.hasKeeperSlateOutlet}.`,
      reason
    ].join(" ")
  }
}
