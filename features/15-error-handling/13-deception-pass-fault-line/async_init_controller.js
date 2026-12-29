/*
 * async_init_controller.js — registered as "async-init"
 *
 * async initialize() rejects and connect() still runs.
 * async disconnect() rejects after the observers stop.
 */
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["reading"]

  async initialize() {
    // region: async
    // focus: throw
    throw new Error("async init tore")
    // endregion: async
  }

  connect() {
    this.readingTarget.textContent = "Async init connected."
  }

  trim() {
    this.readingTarget.textContent = "Async init trimmed."
  }

  pull() {
    this.element.removeAttribute("data-controller")
  }

  async disconnect() {
    // region: async-5
    // focus: throw
    throw new Error("async disconnect tore")
    // endregion: async-5
  }
}
