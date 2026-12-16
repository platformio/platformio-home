/**
 * Copyright (c) 2014-present PlatformIO <contact@platformio.org>
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import { osOpenUrl } from '../core/actions';

class AccountIndex extends React.Component {
  static propTypes = {
    osOpenUrl: PropTypes.func.isRequired,
  };

  render() {
    return (
      <section className="page-container">
        <h1>PlatformIO Account</h1>
        <p>
          Your account is now managed from the command line. In VSCode, open a terminal
          with <i>Quick Access → Miscellaneous → PlatformIO Core CLI</i>.
        </p>
        <ul>
          <li>
            <code>pio account login</code>: sign in
          </li>
          <li>
            <code>pio account register</code>: create an account (open the link in the
            confirmation email in the same browser)
          </li>
          <li>
            <code>pio account show</code>: account details and subscriptions
          </li>
          <li>
            <code>pio account logout</code>: sign out
          </li>
        </ul>
        <p>
          More commands:{' '}
          <a
            onClick={() =>
              this.props.osOpenUrl(
                'https://docs.piolabs.com/get-started/platformio-account'
              )
            }
          >
            PlatformIO Account docs
          </a>
        </p>
      </section>
    );
  }
}

// Redux

export default connect(null, { osOpenUrl })(AccountIndex);
