import React from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type LayoutType from '@theme/DocItem/Layout';
import type { WrapperProps } from '@docusaurus/types';
import GiscusComments from '@site/src/components/GiscusComments';

export default function DocItemLayoutWrapper(
  props: WrapperProps<typeof LayoutType>,
): React.JSX.Element {
  return (
    <>
      <Layout {...props} />
      <GiscusComments />
    </>
  );
}
