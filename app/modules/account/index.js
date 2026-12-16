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

import { Avatar, Button, Card, Col, Icon, List, Row, Typography } from 'antd';
import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import { osOpenUrl } from '../core/actions';

const DOCS_URL = 'https://docs.piolabs.com';

const BENEFITS = [
  {
    icon: 'message',
    title: 'Community',
    description: 'Ask questions and share your experience in the Community forum.',
    url: 'https://community.platformio.org/',
  },
  {
    icon: 'cloud-server',
    title: 'Remote development',
    description: 'Upload, monitor and test on devices connected to another computer.',
    url: `${DOCS_URL}/guides/remote-development`,
  },
  {
    icon: 'cloud-upload',
    title: 'Packages',
    description: 'Publish to the PlatformIO Registry and control who has access.',
    url: `${DOCS_URL}/reference/cli/pio-pkg/publish`,
  },
  {
    icon: 'team',
    title: 'Organizations and teams',
    description: 'Share private packages and manage permissions together.',
    url: `${DOCS_URL}/reference/cli/pio-org`,
  },
];

const COMMANDS = [
  { name: 'show', description: 'Show account details and subscriptions' },
  { name: 'update', description: 'Update your profile' },
  { name: 'password', description: 'Set or change your password' },
  { name: 'forgot', description: 'Reset a forgotten password' },
  {
    name: 'token',
    description: 'Create, list and revoke API tokens, for example for CI',
  },
  { name: 'logout', description: 'Sign out' },
  { name: 'destroy', description: 'Delete your account' },
];

class AccountIndex extends React.Component {
  static propTypes = {
    osOpenUrl: PropTypes.func.isRequired,
  };

  render() {
    return (
      <section className="page-container account-page">
        {this.renderHeader()}
        <h2>What you need an account for</h2>
        {this.renderBenefits()}
        <h2>Get started</h2>
        {this.renderGetStarted()}
        <h2>Manage your account</h2>
        {this.renderCommands()}
      </section>
    );
  }

  renderHeader() {
    return (
      <Row type="flex" align="middle" gutter={16} className="account-header">
        <Col>
          <Avatar size={56} icon="user" />
        </Col>
        <Col className="account-header-text">
          <h1>PlatformIO Account</h1>
          <div>
            Building, uploading, debugging and testing firmware do not require an
            account.
          </div>
        </Col>
        <Col>
          <Button
            icon="read"
            onClick={() =>
              this.props.osOpenUrl(`${DOCS_URL}/get-started/platformio-account`)
            }
          >
            Documentation
          </Button>
        </Col>
      </Row>
    );
  }

  renderBenefits() {
    return (
      <Row type="flex" gutter={16}>
        {BENEFITS.map(({ icon, title, description, url }) => (
          <Col key={title} xs={24} sm={12} lg={6} className="account-benefit">
            <Card hoverable onClick={() => this.props.osOpenUrl(url)}>
              <Card.Meta
                avatar={<Icon type={icon} />}
                title={title}
                description={description}
              />
            </Card>
          </Col>
        ))}
      </Row>
    );
  }

  renderGetStarted() {
    return (
      <Card className="account-get-started">
        <Row gutter={32}>
          <Col md={12}>
            <h3>New to PlatformIO?</h3>
            {this.renderCommand('pio account register')}
            <p>
              Create an account, then open the link in the confirmation email in the
              same browser.
            </p>
          </Col>
          <Col md={12}>
            <h3>Already have an account?</h3>
            {this.renderCommand('pio account login')}
            <p>Sign in on this computer.</p>
          </Col>
        </Row>
        <div className="account-terminal-hint">
          <Icon type="code" /> Run these commands in a terminal. In VSCode, open it with{' '}
          <b>Quick Access → Miscellaneous → PlatformIO Core CLI</b>.
        </div>
      </Card>
    );
  }

  renderCommands() {
    return (
      <List
        bordered
        dataSource={COMMANDS}
        renderItem={({ name, description }) => (
          <List.Item
            actions={[
              <a
                key="docs"
                onClick={() =>
                  this.props.osOpenUrl(`${DOCS_URL}/reference/cli/pio-account/${name}`)
                }
              >
                Details
              </a>,
            ]}
          >
            <Row className="account-command-row">
              <Col md={9} lg={7}>
                {this.renderCommand(`pio account ${name}`)}
              </Col>
              <Col md={15} lg={17}>
                {description}
              </Col>
            </Row>
          </List.Item>
        )}
      />
    );
  }

  renderCommand(command) {
    return (
      <Typography.Text className="account-command" copyable={{ text: command }}>
        {command}
      </Typography.Text>
    );
  }
}

// Redux

export default connect(null, { osOpenUrl })(AccountIndex);
