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

const urls = {
  home: 'https://platformio.org',
  twitter: 'https://twitter.com/PlatformIO_Org',
  facebook: 'https://www.facebook.com/platformio',
  linkedin: 'https://www.linkedin.com/company/platformio',
  github: 'https://github.com/platformio/platformio-core',
  community: 'https://community.platformio.org',
};

const messages = {
  homeQuickButtonProjectExamples: 'Project Examples',
};

export default {
  name: 'platformio',
  title: 'PlatformIO',
  companyLogoSrc: require('./platformio_logo.png').default,
  showPIOVersions: true,
  footerQuickLinks: [
    { title: 'Get Started', url: 'https://docs.piolabs.com/get-started' },
    { title: 'Docs', url: 'https://docs.piolabs.com' },
    { title: 'Community', url: urls.community },
    { title: 'Blog', url: 'https://piolabs.com/blog/' },
    { title: 'Company', url: 'https://piolabs.com/company/about.html' },
  ],
  urls,
  messages,
};
