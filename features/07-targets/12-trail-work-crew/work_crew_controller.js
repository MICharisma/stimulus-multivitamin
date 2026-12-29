/*
 * work_crew_controller.js — registered as "work-crew"
 *
 * Teaches: scope is decided when volunteerTargets is read. Owen starts
 * on the trail day. Appending his element into the nested saw crew, which
 * is also a work-crew, drops him from the trail day's list on the next
 * read. The trail-day controller does not reconnect. Move earlier
 * changes document order inside the crew that contains the button.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  // region: static-targets
  // focus: volunteer
  static targets = ["volunteer", "roll", "status"]
  // endregion: static-targets

  connect() {
    this.readRoll()
  }

  readRoll() {
    // region: volunteertargets
    // focus: volunteerTargets
    const names = this.volunteerTargets.map((volunteer) => volunteer.dataset.volunteerName)
    this.statusTarget.textContent = `${this.element.dataset.crewName}: ${names.join(", ")}.`
    // endregion: volunteertargets
  }

  moveEarlier(event) {
    // region: insertbefore
    // focus: insertBefore
    const volunteer = event.currentTarget.closest("[data-work-crew-target~='volunteer']")
    const previous = volunteer.previousElementSibling
    if (!previous) return
    volunteer.parentElement.insertBefore(volunteer, previous)
    this.readRoll()
    // endregion: insertbefore
  }

  // region: element-append
  // focus: sawRoll.append
  sendOwenToSawCrew() {
    const owen = this.volunteerTargets.find((volunteer) => volunteer.dataset.volunteerName === "Owen")
    const sawRoll = this.element.querySelector('[data-crew-name="Saw crew"] [data-work-crew-target~="roll"]')
    sawRoll.append(owen)
    this.readRoll()
  }
  // endregion: element-append
}
