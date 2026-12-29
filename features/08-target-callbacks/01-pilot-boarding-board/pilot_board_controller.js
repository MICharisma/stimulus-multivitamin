/*
 * pilot_board_controller.js — registered as "pilot-board"
 *
 * Teaches: target callbacks sit in a fixed place around connect() and
 * disconnect(). On the way in, each ship already on the board runs
 * shipTargetConnected before connect(). On the way out, disconnect()
 * runs first. Removing the identifier makes shipTargets empty inside
 * disconnect(), and shipTargetDisconnected still receives each ship
 * afterward. The transcript element is kept from its own callback so
 * that line can be written after the getters have gone empty.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["transcript", "ship"]
  static values = { watchName: String }

  initialize() {
    this.lines = []
    this.transcript = null
    this.record("initialize")
  }

  watchNameValueChanged(watchName) {
    this.record(`watchName ${watchName}`)
  }

  transcriptTargetConnected(transcript) {
    this.transcript = transcript
    this.record("transcript connected")
  }

  transcriptTargetDisconnected() {
    this.record("transcript disconnected")
  }

  // region: shiptargetconnected
  // focus: shipTargetConnected
  shipTargetConnected(ship) {
    this.record(`ship connected: ${ship.dataset.vesselName}`)
  }
  // endregion: shiptargetconnected

  // region: shiptargetdisconnected
  // focus: shipTargetDisconnected
  shipTargetDisconnected(ship) {
    this.record(`ship disconnected: ${ship.dataset.vesselName}`)
  }
  // endregion: shiptargetdisconnected

  // region: connect
  // focus: connect
  connect() {
    this.record("connect")
  }
  // endregion: connect

  // region: disconnect
  // focus: disconnect
  disconnect() {
    this.record(`disconnect ships=${this.shipTargets.length}`)
  }
  // endregion: disconnect

  // region: removeattribute
  // focus: removeAttribute
  takeDown() {
    this.element.removeAttribute("data-controller")
  }
  // endregion: removeattribute

  record(line) {
    this.lines.push(line)
    const transcript = this.transcript || (this.hasTranscriptTarget ? this.transcriptTarget : null)
    if (transcript) transcript.textContent = this.lines.join("\n")
  }
}
