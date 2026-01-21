/* eslint-disable no-undef */
/* global apex, $ */

import 'jquery';
import 'apex';
import { Spinner } from './spinner.js';
import './styles.scss';

const $ = window.apex?.jQuery || (() => { throw Error('apex.jQuery ontbreekt'); })();

const spinner = new Spinner();

export function render() {
  debugger;
  console.log(
    '<<< spinner geladen >>>',
    'affectedElements:  ' + this.affectedElements,
    'attribute01:       ' + this.action.attribute01,
    'attribute02:       ' + this.action.attribute02,
    'attribute03:       ' + this.action.attribute03
  );
}