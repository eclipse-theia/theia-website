/********************************************************************************
 * Copyright (C) 2022 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License v. 2.0 which is available at
 * http://www.eclipse.org/legal/epl-2.0.
 *
 * This Source Code may also be made available under the following Secondary
 * Licenses when the conditions for such availability set forth in the Eclipse
 * Public License v. 2.0 are satisfied: GNU General Public License, version 2
 * with the GNU Classpath Exception which is available at
 * https://www.gnu.org/software/classpath/license.html.
 *
 * SPDX-License-Identifier: EPL-2.0 OR GPL-2.0 WITH Classpath-exception-2.0
 ********************************************************************************/

import Nav from './Nav'
import React from 'react'
import { breakpoints } from '../utils/variables'
import styled from '@emotion/styled'
import Background from '../resources/background-image.png'

const StyledResources = styled.div`
.header {
    position: relative;
    background-image: url(${Background});
    background-size: cover;
    padding-bottom: 3rem;
    border-bottom: 10px solid #f8f8f8;
    @media(max-width: ${breakpoints.xmd}) {
        padding-top: 15rem;
    }
    &__logo-box {
        margin-bottom: 3rem;
    }
    &__logo {
        height: 3rem;
    }
}
heading-primary {
    margin-bottom: 1rem;
    font-size: 3.4rem;
}
.heading-secondary {
    font-size: 3rem;
    margin-bottom: 2rem;
}
.heading-tertiary {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}
.category {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
}
.category:not(:last-child) {
    border-bottom: 1px solid #ccc;
}
.frameworks {
    padding: 0.5rem 0;
}
.icon {
    display: inline-block;
    width: 2rem;
    height: 2rem;
    background-size: contain;
    background-repeat: no-repeat;
}
.module-listing {
    margin-left: 3rem
}
`

const communityReleases = [
    {
        name: 'Theia 1.79.x (2027-02) - planned',
        releasedate: 'February 25th, 2027',
        releasecandidatedate: 'January 28th, 2027',
        technologiesin: 'TBD',
        releaseanouncement: 'TBD',
        frameworks: []
    },
    {
        id: 'community-release-2026-11',
        name: 'Theia 1.77.x (2026-11) - released',
        releasedate: 'November 26th, 2026',
        releasecandidatedate: 'November 05th, 2026',
        technologiesin: 'December 15th, 2026',
        releaseanouncement: 'December 17th, 2026',
        announcementurl: 'https://eclipsesource.com/blogs/2026/12/17/the-eclipse-theia-community-release-2026-11/',
        npmVersion: '1.77.1',
        npmUrl: 'https://www.npmjs.com/package/@theia/core/v/1.77.1',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.8.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.8.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.7',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.7' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '3.0.0',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/3.0.0' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/2.1.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.5.0',
                modules: []
            },
            {
                title: 'Trace Viewer for VSCode',
                url: 'https://open-vsx.org/extension/eclipse-cdt/vscode-trace-extension',
                version: '0.8.0',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.74.x (2026-08) - published',
        releasedate: 'August 27th, 2026',
        releasecandidatedate: 'July 30th, 2026',
        technologiesin: 'September 7th, 2026',
        releaseanouncement: 'September 15th, 2026',
        announcementurl: 'https://eclipsesource.com/blogs/2026/09/15/the-eclipse-theia-community-release-2026-08/',
        npmVersion: '1.74.1',
        npmUrl: 'https://www.npmjs.com/package/@theia/core/v/1.74.1',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.8.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.8.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.6',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.6' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.9.1',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.9.1' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.10.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.3.1',
                modules: []
            },
            {
                title: 'Trace Viewer for VSCode',
                url: 'https://open-vsx.org/extension/eclipse-cdt/vscode-trace-extension',
                version: '0.8.0',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.71.x (2026-05) - published',
        releasedate: 'May 28th, 2026',
        releasecandidatedate: 'April 30th, 2026',
        technologiesin: 'June 4th, 2026',
        releaseanouncement: 'June 19th, 2026',
        announcementurl: 'https://eclipsesource.com/blogs/2026/06/19/the-eclipse-theia-community-release-2026-05/',
        npmVersion: '1.71.2',
        npmUrl: 'https://www.npmjs.com/package/@theia/core/v/1.71.2',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.7.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.7.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.5',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.5' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.8.0',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.8.0' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.9.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.2.4',
                modules: []
            },
            {
                title: 'Trace Viewer for VSCode',
                url: 'https://open-vsx.org/extension/eclipse-cdt/vscode-trace-extension',
                version: '0.8.0',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.68.x (2026-02) - published',
        releasedate: 'February 26th, 2026',
        releasecandidatedate: 'January 29th, 2026',
        technologiesin: 'March 5th, 2026',
        releaseanouncement: 'March 12th, 2026',
        announcementurl: 'https://eclipsesource.com/blogs/2026/03/26/the-eclipse-theia-community-release-2026-02/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.6.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.6.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.4',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.4' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.7.0',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.7.0' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.7.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.2.0',
                modules: []
            },
            {
                title: 'Trace Viewer for VSCode',
                url: 'https://open-vsx.org/extension/eclipse-cdt/vscode-trace-extension',
                version: '0.8.0',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.66.x (2025-11) - published',
        releasedate: 'November 27th, 2025',
        releasecandidatedate: 'October 30th, 2025',
        technologiesin: 'December 4th, 2025',
        releaseanouncement: 'December 11th, 2025',
        announcementurl: 'https://eclipsesource.com/blogs/2025/12/11/the-eclipse-theia-community-release-2025-11/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.5.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.5.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.3',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.3' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.5.0',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.5.0' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.5.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.1.0',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: 'TBD',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.64.x (2025-08) - published',
        releasedate: 'August 28th, 2025',
        releasecandidatedate: 'July 31th, 2025',
        technologiesin: 'September 4th, 2025',
        releaseanouncement: 'September 11th, 2025',
        announcementurl: 'https://eclipsesource.com/blogs/2025/09/11/the-eclipse-theia-community-release-2025-08/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.5.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.5.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.2',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.2' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.2.0',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.2.0' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.2.0' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '4.0.0',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: 'TBD',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.61.x (2025-05) - published',
        releasedate: 'May 28th, 2025',
        releasecandidatedate: 'April 29th, 2025',
        technologiesin: 'June 20th, 2025',
        releaseanouncement: 'June 13th, 2025',
        announcementurl: 'https://eclipsesource.com/blogs/2025/06/13/the-eclipse-theia-community-release-2025-05/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.4.0-theia1.60.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.4.0-theia1.60.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.2',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.2' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.0.5',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.0.5' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.0.10' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '3.5.0',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: '0.9.0',
                modules: [{ modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer/v/0.9.0' }]
            }
        ]
    },
    {
        name: 'Theia 1.58.x (2025-02) - published',
        releasedate: 'February 27th, 2025',
        releasecandidatedate: 'January 30th, 2025',
        technologiesin: 'March 6th, 2025',
        releaseanouncement: 'March 19th, 2025',
        announcementurl: 'https://eclipsesource.com/blogs/2025/03/19/the-eclipse-theia-community-release-2025-02/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.3.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.3.0' }
                ]
            },
            {
                title: 'Eclipse EMF cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.1',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.1' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.4.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '2.0.1',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/2.0.1' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.0.5' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '3.4.0',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: '0.7.3',
                modules: [
                    { modulename: 'theia-traceviewer extension', url: 'https://www.npmjs.com/package/theia-traceviewer/v/0.7.3' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.55.x (2024-11) - published',
        releasedate: 'November 27th, 2024',
        releasecandidatedate: 'October 30th, 2024',
        technologiesin: 'December 5th, 2024',
        releaseanouncement: 'December 12th, 2024',
        announcementurl: 'https://eclipsesource.com/blogs/2024/12/12/the-eclipse-theia-community-release-2024-11/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.3.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.3.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.1',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.1' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.3.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '1.0.4',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/1.0.4' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/1.0.3' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '3.3.0',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension/tree/v0.6.0',
                version: '0.6.0',
                modules: [
                    { modulename: 'theia-traceviewer extension', url: 'https://www.npmjs.com/package/theia-traceviewer/v/0.6.0' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.52.x (2024-08) - published',
        releasedate: 'August 29th, 2024',
        releasecandidatedate: 'July 25th, 2024',
        technologiesin: 'September 5th, 2024',
        releaseanouncement: 'September 12th, 2024',
        announcementurl: 'https://eclipsesource.com/blogs/2024/09/12/the-eclipse-theia-community-release-2024-08/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.2.1',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.2.1' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.3.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.108',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/0.0.108' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/0.0.32' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '3.1.3',
                modules: []
            },
            {
                title: 'Trace Viewer Extension for Theia Applications',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension/tree/v0.3.0',
                version: '0.3.0',
                modules: [
                    { modulename: 'theia-traceviewer extension', url: 'https://www.npmjs.com/package/theia-traceviewer/v/0.3.0' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.49.x (2024-05) - published',
        releasedate: 'May 30th, 2024',
        releasecandidatedate: 'April 25th, 2024',
        technologiesin: 'June 6th, 2024',
        releaseanouncement: 'June 13th, 2024',
        announcementurl: 'https://eclipsesource.com/blogs/2024/06/20/the-eclipse-theia-community-release-2024-05/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.1.0-theia1.45.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.1.0-theia1.45.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.2.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: 'TBD',
                modules: []
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '3.0.0',
                modules: []
            },
            {
                title: 'Theia Trace Extension',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: '0.2.4',
                modules: [
                    { modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer' },
                    { modulename: 'traceviewer-base', url: 'https://www.npmjs.com/package/traceviewer-base' },
                    { modulename: 'traceviewer-react-components', url: 'https://www.npmjs.com/package/traceviewer-react-components' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.45.x (2024-02) - published',
        releasedate: 'January 25th, 2024',
        releasecandidatedate: 'December 21th, 2023',
        technologiesin: 'February 1st, 2024',
        releaseanouncement: 'February 8th, 2024',
        announcementurl: 'https://eclipsesource.com/blogs/2024/02/08/the-eclipse-theia-community-release-2023-11/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.1.0-theia1.45.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.1.0-theia1.45.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.1.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.108',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/0.0.108' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/0.0.32' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '2.1.0',
                modules: []
            },
            {
                title: 'Theia Trace Extension',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: '20240229144356.c22cb2c.0',
                modules: [
                    { modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer' },
                    { modulename: 'traceviewer-base', url: 'https://www.npmjs.com/package/traceviewer-base' },
                    { modulename: 'traceviewer-react-components', url: 'https://www.npmjs.com/package/traceviewer-react-components' }
                ]
            }
        ]
    },

    {
        name: 'Theia 1.43.x (2023-11) - published',
        releasedate: 'November 30th, 2023',
        releasecandidatedate: 'October 26th, 2023',
        technologiesin: 'December 7th, 2023',
        releaseanouncement: 'December 14th, 2023',
        announcementurl: 'https://eclipsesource.com/blogs/2023/12/14/the-eclipse-theia-community-release-2023-11/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.0.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.0.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '1.0.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: 'TBD',
                modules: []
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '2.1.3',
                modules: []
            },
            {
                title: 'Theia Trace Extension',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: 'since 0.2.0-next.20231206220005.ff0943f.0',
                modules: [
                    { modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer' },
                    { modulename: 'traceviewer-base', url: 'https://www.npmjs.com/package/traceviewer-base' },
                    { modulename: 'traceviewer-react-components', url: 'https://www.npmjs.com/package/traceviewer-react-components' }
                ]
            }
        ]
    },

    {
        name: 'Theia 1.40.x (2023-08) - published',
        releasedate: 'August 31st, 2023',
        releasecandidatedate: 'July 27th, 2023',
        technologiesin: 'September 7th, 2023',
        releaseanouncement: 'September 14th, 2023',
        announcementurl: 'https://eclipsesource.com/blogs/2023/09/15/the-eclipse-theia-community-release-2023-08/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '2.0.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/2.0.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/modelserver-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-theia/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-client', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-client/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-markers-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-markers-theia/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '0.14.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.102',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/0.0.102' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/0.0.27' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '2.0.0',
                modules: []
            },
            {
                title: 'Theia Trace Extension',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: 'since 0.2.0-next.20230908184630.abe6fad.0',
                modules: [
                    { modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer' },
                    { modulename: 'traceviewer-base', url: 'https://www.npmjs.com/package/traceviewer-base' },
                    { modulename: 'traceviewer-react-components', url: 'https://www.npmjs.com/package/traceviewer-react-components' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.37.x (2023-05) - published',
        releasedate: 'May 25th, 2023',
        releasecandidatedate: 'April 27th, 2023',
        technologiesin: 'June 1st, 2023',
        releaseanouncement: 'June 12th, 2023',
        announcementurl: 'https://eclipsesource.com/blogs/2023/06/12/the-eclipse-theia-community-release-2023-05/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '1.0.0-theia1.34.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/1.0.0-theia1.34.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr03',
                modules: [
                    { modulename: '@eclipse-emfcloud/modelserver-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-theia/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-client', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-client/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-markers-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-markers-theia/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr03' },
                    { modulename: '@eclipse-emfcloud/modelserver-jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-jsonforms-property-view/v/0.8.0-theia-cr03' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '0.13.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.98',
                modules: []
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '1.2.0',
                modules: []
            },
            {
                title: 'Theia Trace Extension',
                url: 'https://github.com/eclipse-cdt-cloud/theia-trace-extension',
                version: 'since 0.2.0-next.20230613130240.a37bbf1.0',
                modules: [
                    { modulename: 'theia-traceviewer', url: 'https://www.npmjs.com/package/theia-traceviewer' },
                    { modulename: 'traceviewer-base', url: 'https://www.npmjs.com/package/traceviewer-base' },
                    { modulename: 'traceviewer-react-components', url: 'https://www.npmjs.com/package/traceviewer-react-components' }
                ]
            }
        ]
    },
    {
        name: 'Theia 1.34.x (2023-02) - published',
        releasedate: 'February 23rd, 2023',
        releasecandidatedate: 'January 26th, 2023',
        technologiesin: 'March 2nd, 2023',
        releaseanouncement: 'March 9th, 2023',
        announcementurl: 'https://eclipsesource.com/blogs/2023/03/09/the-eclipse-theia-community-release-2023-02/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '1.0.0-theia1.34.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/1.0.0-theia1.34.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr02',
                modules: [
                    { modulename: '@eclipse-emfcloud/modelserver-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-theia/v/0.8.0-theia-cr02' },
                    { modulename: '@eclipse-emfcloud/modelserver-client', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-client/v/0.8.0-theia-cr02' },
                    { modulename: '@eclipse-emfcloud/modelserver-markers-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-markers-theia/v/0.8.0-theia-cr02' },
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr02' },
                    { modulename: '@eclipse-emfcloud/modelserver-jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-jsonforms-property-view/v/0.8.0-theia-cr02' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '0.13.0',
                modules: []
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.93',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/0.0.95' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/0.0.19' }
                ]
            },
            {
                title: 'Langium',
                url: 'https://langium.org/',
                version: '1.1.0',
                modules: []
            }
        ]
    },
    {
        name: 'Theia 1.29.x (2022-09) - published',
        releasedate: 'September 29th, 2022',
        releasecandidatedate: 'August 25th, 2022',
        technologiesin: 'October 6th, 2022',
        releaseanouncement: 'October 18th, 2022',
        announcementurl: 'https://eclipsesource.com/blogs/2022/10/18/the-eclipse-theia-community-release-2022-09/',
        frameworks: [
            {
                title: 'Eclipse GLSP',
                url: 'https://www.eclipse.dev/glsp/',
                version: '1.0.0-theia1.27.0',
                modules: [
                    { modulename: '@eclipse-glsp/theia-integration', url: 'https://www.npmjs.com/package/@eclipse-glsp/theia-integration/v/1.0.0-theia1.27.0' }
                ]
            },
            {
                title: 'Eclipse EMF.cloud',
                url: 'https://www.eclipse.dev/emfcloud/',
                version: '0.8.0-theia-cr01',
                modules: [
                    { modulename: '@eclipse-emfcloud/modelserver-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-theia/v/0.8.0-theia-cr01' },
                    { modulename: '@eclipse-emfcloud/modelserver-client', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-client/v/0.8.0-theia-cr01' },
                    { modulename: '@eclipse-emfcloud/modelserver-markers-theia', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-markers-theia/v/0.8.0-theia-cr01' },
                    { modulename: '@eclipse-emfcloud/jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/jsonforms-property-view/v/0.8.0-theia-cr01' },
                    { modulename: '@eclipse-emfcloud/modelserver-jsonforms-property-view', url: 'https://www.npmjs.com/package/@eclipse-emfcloud/modelserver-jsonforms-property-view/v/0.8.0-theia-cr01' }
                ]
            },
            {
                title: 'Eclipse Sprotty',
                url: 'https://www.eclipse.dev/sprotty/',
                version: '0.12.0',
                modules: [
                    { modulename: 'sprotty-theia', url: 'https://www.npmjs.com/package/sprotty-theia/v/0.12.0' }
                ]
            },
            {
                title: 'Eclipse CDT Cloud Debug Adapter',
                url: 'https://projects.eclipse.org/projects/ecd.cdt-cloud',
                version: '0.0.93',
                modules: [
                    { modulename: 'cdt-gdb-vscode', url: 'https://open-vsx.org/extension/eclipse-cdt/cdt-gdb-vscode/0.0.93' },
                    { modulename: 'cdt-gdb-adapter', url: 'https://www.npmjs.com/package/cdt-gdb-adapter/v/0.0.16-next.20220930230402.c653a9a.0' }
                ]
            }
        ]
    }
]

const monthlyReleases = [
    {
        title: 'Eclipse Theia 1.77 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/11/19/eclipse-theia-1-77-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.76 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/10/08/eclipse-theia-1-76-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.75 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/09/10/eclipse-theia-1-75-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.74 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/08/11/eclipse-theia-1-74-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.73 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/07/07/eclipse-theia-1-73-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.72 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/06/15/eclipse-theia-1-72-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.71 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/05/21/eclipse-theia-1-71-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.70 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/04/16/eclipse-theia-1-70-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.69 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/03/10/eclipse-theia-1-69-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.68 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2026/02/12/eclipse-theia-1-68-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.67 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/12/18/eclipse-theia-1-67-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.66 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/11/13/eclipse-theia-1-66-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.65 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/10/16/eclipse-theia-1-65-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.64 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/08/13/eclipse-theia-1-64-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.63 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/07/10/eclipse-theia-1-63-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.62 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/06/17/eclipse-theia-1-62-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.61 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/05/15/eclipse-theia-1-61-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.60 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/04/10/eclipse-theia-1-60-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.59 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/03/07/eclipse-theia-1-59-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.58 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2025/02/06/eclipse-theia-1-58-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.57 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/12/20/eclipse-theia-1-57-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.56 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/12/06/eclipse-theia-1-56-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.55 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/11/07/eclipse-theia-1-54-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.54 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/10/09/eclipse-theia-1-54-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.53 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/09/09/eclipse-theia-1-53-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.52 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/08/06/eclipse-theia-1-52-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.51 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/07/04/eclipse-theia-1-51-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.50 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/06/21/eclipse-theia-1-50-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.49 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/05/08/eclipse-theia-1-49-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.48 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/04/09/eclipse-theia-1-47-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.47 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/03/07/eclipse-theia-1-47-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.46 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2024/02/09/eclipse-theia-1-46-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.45 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/12/29/eclipse-theia-1-45-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.44 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/12/05/eclipse-theia-1-44-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.43 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/11/02/eclipse-theia-1-43-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.42 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/10/06/eclipse-theia-1-42-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.41 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/09/05/eclipse-theia-1-41-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.40 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/08/01/eclipse-theia-1-40-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.39 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/07/06/eclipse-theia-1-39-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.38 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/06/05/eclipse-theia-1-38-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.37 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/05/08/eclipse-theia-1-37-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.36 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/04/12/eclipse-theia-1-36-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.35 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/03/02/eclipse-theia-1-35-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.34 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/02/02/eclipse-theia-1-34-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.33 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2023/01/13/eclipse-theia-1-33-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.32 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/12/07/eclipse-theia-1-32-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.31 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/11/14/eclipse-theia-1-31-1-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.30 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/10/13/eclipse-theia-1-30-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.29 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/09/09/eclipse-theia-1-29-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.28 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/08/09/eclipse-theia-1-28-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.27 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/07/11/eclipse-theia-1-27-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.26 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/06/10/eclipse-theia-1-26-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.25 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/05/09/eclipse-theia-1-25-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.24 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/04/14/eclipse-theia-1-24-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.23 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/03/01/eclipse-theia-1-23-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.22 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/02/07/eclipse-theia-1-22-release-news-and-noteworthy/',
    },
    {
        title: 'Eclipse Theia 1.21 Release: News and Noteworthy',
        url: 'https://eclipsesource.com/blogs/2022/01/12/eclipse-theia-1-21-release-news-and-noteworthy/',
    }
]

const Releases = () => (
    <StyledResources>
        <header className='header' role="banner">
            <div className="row">
                <Nav shouldRenderLogo={true} />
                <div className="header__text-box">
                    <h1 className="heading-primary">
                        Releases
                    </h1>
                    <p>Eclipse Theia follows a monthly release cycle. You can find all monthly releases including changelogs and breaking changes <a href="#monthlyreleases">here</a>.</p>
                    <br></br>
                    <p>In addition, Theia provides a "community release" every three month with extra focus on stability and compatibility.</p>
                    <p>The list below shows all community releases including the next one planned. In addition, you can find technologies that integrate with Theia, including the respective version that is supposed to be compatible with the community release.</p>
                    <p>This compatibility information is provided and ensured by the respective project and therefore not in scope for the Theia project team. If you find issues with a technology, please report them at the respective project. If you are interested in getting a technology listed, please open a PR to <a href="https://github.com/eclipse-theia/theia-website">this repo</a>.</p>
                    <p>For more information, please refer to <a href="https://eclipsesource.com/blogs/2022/08/16/introducing-the-eclipse-theia-community-release/">this article about the Theia community release.</a></p>

                </div>
            </div>
        </header>
        <div className='row' id='frameworks'>
            <h1 className='heading-primary'>Community Releases</h1>
        </div>
        {communityReleases.map(({ id, name, frameworks, releasedate, releasecandidatedate, technologiesin, releaseanouncement, announcementurl, npmVersion, npmUrl }, i) => {
            return (
                <section key={i} className="category row" id={id}>
                    <h2 className="heading-secondary">{name}</h2>
                    <p>Community Release Candidate: <b>{releasecandidatedate}</b></p>
                    <p>Community Release Available: <b>{releasedate}</b></p>
                    <p>Compatible Technologies Listed: <b>{technologiesin}</b></p>
                    {npmVersion && <p>Latest npm version: <b>{npmUrl ? <a href={npmUrl}>{npmVersion}</a> : npmVersion}</b></p>}
                    <p>{announcementurl ? <a href={announcementurl}>Community Release Announcement</a> : 'Community Release Announcement'}: <b>{releaseanouncement}</b></p>
                    {frameworks.length > 0 && <h3 className="heading-tertiary"><b>Compatible Technologies:</b></h3>}
                    {frameworks.map(
                        ({ title, url, version, icon, modules }, i) => {
                            return (
                                <div key={`${i}_${title}`} className="framework">
                                    <h4 className="heading-tertiary">
                                        <a href={url}>{title}, Version: {version}</a>
                                        {modules &&
                                            <ul className="module-listing">
                                                {modules.map(({ modulename, url }) => {
                                                    return <li><a href={url}>{modulename}</a></li>
                                                })}
                                            </ul>
                                        }
                                    </h4>
                                </div>)
                        }
                    )}
                </section>
            )
        }
        )}
        <div className='row'>
            <h1 className='heading-primary' id='monthlyreleases'>Monthly Releases</h1>
        </div>
        <div className='row'>
            {monthlyReleases.map(
                ({ title, url }, i) => {
                    return (
                        <div key={`${i}_${title}`} className="resource">
                            <div>
                                <h3 className="heading-secondary">
                                    <a href={url}>{title}</a>
                                </h3>
                            </div>
                        </div>)
                }
            )}
        </div>
    </StyledResources>
)
export default Releases
