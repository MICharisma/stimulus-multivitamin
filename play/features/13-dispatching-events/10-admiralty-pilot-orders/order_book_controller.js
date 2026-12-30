/*
 * order_book_controller.js — registered as "order-book"
 *
 * Teaches: @document runs after ancestors and before
 * @window, for a bubbling event.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["line"]

  connect() {
    this.lineTarget.textContent = "Book is quiet."
  }

  hear(event) {
    // region: document
    // focus: tape.push
    event.detail.tape.push("book")
    this.lineTarget.textContent = `Book heard ${event.detail.vessel}.`
    // endregion: document
  }

  clear() {
    this.lineTarget.textContent = "Book is quiet."
  }
}
