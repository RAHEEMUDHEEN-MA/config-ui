import { Suspense, forwardRef } from 'react';

// project import
import Loader from './Loader';

// ==============================|| LOADABLE - LAZY LOADING ||============================== //

const Loadable = (Component) => forwardRef((props, ref) => (
  <Suspense fallback={<Loader />}>
    <Component {...props} ref={ref} />
  </Suspense>
));

export default Loadable;
