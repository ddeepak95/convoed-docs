import {Redirect, useLocation} from '@docusaurus/router';

export default function IntroductionRedirect() {
  const {search, hash} = useLocation();
  return <Redirect to={{pathname: '/', search, hash}} />;
}
