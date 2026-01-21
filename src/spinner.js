/**
 * spinner.js
 * Contains helper classes and logic specific to the application.
 */

import { $, widget, util } from './apex-utils.js';

/**
 * Wrapper for apex.widget.waitPopup and apex.util.showSpinner 
 * to manage named spinner instances (singleton-like per ID).
 * @class Spinner
 */
export class Spinner {
  constructor() {
    /** 
     * Registry to keep track of active spinner instances by ID.
     * @type {Object.<string, Object>} 
     */
    this.activePopups = {};
  }

  /**
   * Shows a specific or default spinner.
   * @param {Object}  [config={}] - Configuration object for the spinner.
   * @param {string}  [config.id="default"] - Unique ID to track this specific spinner instance.
   * @param {boolean} [config.modal=true] - If true, uses an overlay (waitPopup). If false, shows inline (showSpinner).
   * @param {string}  [config.content] - Text message to show (only used when modal = true).
   * @param {string|jQuery|Element} [config.container="body"] - Element where the spinner is centered (only used when modal = false).
   * @returns {void}
   */
  show(config = {}) {
    const {
      id = "default",
      modal = true,
      content,
      $container = $("body")
    } = config;

    // Safety check: Prevent duplicate spinners with the same ID
    if (this.activePopups[id]) {
      console.warn(`EDHU Spinner: Show request ignored, spinner with id '${id}' is already active.`);
      return; 
    }

    let spinnerInstance;

    if (modal) {
      // Use the modal waitPopup (blocks UI with overlay)      
      if (widget.waitPopup) {
        spinnerInstance = widget.waitPopup(content);
      }
    } else {
      // Use the non-modal showSpinner (inline spinner in a container)      
      if (util.showSpinner && $container && $container.length > 0) {
        spinnerInstance = util.showSpinner($container);
      }
    }

    if (spinnerInstance) {
        this.activePopups[id] = spinnerInstance;
    }
  }

  /**
   * Hides a specific spinner by ID.
   * @param {string} [id="default"] - The ID of the spinner to hide.
   * @returns {void}
   */
  hide(id = "default") {
    if (!this.activePopups[id]) {
      console.warn(`EDHU Spinner: Hide request ignored, no active spinner found for id '${id}'.`);
      return;
    }

    // Both apex.widget.waitPopup and jQuery objects support .remove()
    this.activePopups[id].remove();

    delete this.activePopups[id];
  }
  
  /**
   * Helper to clean up ALL active spinners at once.
   * Useful during page transitions or global error handlers.
   * @returns {void}
   */
  hideAll() {
    Object.keys(this.activePopups).forEach(id => {
      this.hide(id);
    });
  }
}