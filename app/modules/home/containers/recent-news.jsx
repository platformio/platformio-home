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

import * as workspaceSettings from '../../../workspace/settings';

import { Card, Carousel, Col, Divider, Icon, Row, Spin, Tooltip } from 'antd';

import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import jsonrpc from 'jsonrpc-lite';
import { loadLatestTweets } from '../actions';
import { osOpenUrl } from '../../core/actions';
import { selectLatestTweets } from '../selectors';

class RecentNews extends React.Component {
  static propTypes = {
    items: PropTypes.oneOfType([
      PropTypes.array,
      PropTypes.instanceOf(jsonrpc.JsonRpcError),
    ]),
    loadLatestTweets: PropTypes.func.isRequired,
    osOpenUrl: PropTypes.func.isRequired,
  };

  constructor() {
    super(...arguments);
    const linkedInUrl = workspaceSettings.getUrl('linkedin');
    this.props.loadLatestTweets(
      linkedInUrl.substring(linkedInUrl.lastIndexOf('/') + 1)
    );
  }

  onClickItem(e, item) {
    e.preventDefault();
    return this.props.osOpenUrl(item.permalink);
  }

  render() {
    return (
      <div className="recent-news">
        <Divider>
          <a onClick={() => this.props.osOpenUrl(workspaceSettings.getUrl('linkedin'))}>
            Recent News
          </a>
        </Divider>
        {this.renderCarousel()}
      </div>
    );
  }

  renderCarousel() {
    if (!this.props.items) {
      return (
        <div className="text-center">
          <Spin tip="Loading..." />
        </div>
      );
    } else if (this.props.items instanceof jsonrpc.JsonRpcError) {
      return (
        <div className="text-center">
          <Tooltip title={this.props.items.message}>
            An error occurred loading the latest news. Try again later.{' '}
            <Icon type="info-circle-o" />
          </Tooltip>
        </div>
      );
    }
    return (
      <Carousel className="block">
        {[...Array(Math.ceil(this.props.items.length / 3)).keys()].map((rowNum) => (
          <div key={rowNum}>
            <Row gutter={18}>
              <Col span={8}>{this.renderCard(rowNum * 3)}</Col>
              <Col span={8}>{this.renderCard(rowNum * 3 + 1)}</Col>
              <Col span={8}>{this.renderCard(rowNum * 3 + 2)}</Col>
            </Row>
          </div>
        ))}
      </Carousel>
    );
  }

  renderCard(itemIndex) {
    if (itemIndex >= this.props.items.length) {
      return null;
    }
    const item = this.props.items[itemIndex];
    let coverUrl = workspaceSettings.get('companyLogoSrc');
    if (item.content.thumbnail) {
      coverUrl = item.content?.thumbnail?.url;
    }
    const title = (
      <ul className="list-inline">
        {item.isPinned && (
          <li>
            <Icon type="pushpin" title="Pinned news" />
          </li>
        )}
        <li>{item.author}</li>
        <li>&bull;</li>
        <li>{item.timeFormatted}</li>
      </ul>
    );
    const cover = <div style={{ backgroundImage: `url(${coverUrl})` }} />;
    return (
      <Card hoverable cover={cover} onClick={(e) => this.onClickItem(e, item)}>
        <Card.Meta
          title={title}
          description={
            <span>
              {item.text.split(/\n+/).map((line, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </span>
          }
          style={{ color: 'red !important' }}
        />
      </Card>
    );
  }
}

// Redux

function mapStateToProps(state) {
  return {
    items: selectLatestTweets(state),
  };
}

export default connect(mapStateToProps, {
  loadLatestTweets,
  osOpenUrl,
})(RecentNews);
