import BlankLayout from "../layouts/BlankLayout";
import {
  Spinner,
  useBoolean
} from "@chakra-ui/react";
import AppRouter from './AppRouter';
import AuthRouter from './AuthRouter';
import { useSelector } from 'react-redux';
import ROUTES from '../constants/Routes';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, Route, Routes } from 'react-router';
import { getLoggedInUser } from '../redux/auth/AuthThunks'; 
import { PUBLIC_ROUTES } from '../constants/Routes';
import store from '../redux/store';
import { hasInitializedName } from "../redux/auth/AuthSelectors";
import AuthenticatedLayout from "../layouts/AuthenticatedLayout";
// import { hasInitializedName } from '../redux/auth/AuthSelectors';
// import store from '../redux/store';

const MainRouter = props => {
  //Update this as per your need for authontication logic and router flow.
  const isAuthenticated = useSelector(state => state.auth.id != null);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isUserRefreshing, setIsUserRefreshing] = useBoolean(true);

  useEffect(() => {
    if (!isUserRefreshing) {
      const pathName = location.pathname;
      if (isAuthenticated) {
      
        const isNameInitialized = hasInitializedName(store.getState());
        if (!isNameInitialized) {
          navigate(ROUTES.DASHBOARD_FIRST_LOGIN);
          return;
        }
        if (PUBLIC_ROUTES.includes(pathName) || pathName === ROUTES.DASHBOARD_FIRST_LOGIN) {
          // don't reload because we want to keep the redux state data
          navigate(ROUTES.DASHBOARD);
        }
      } else {
        if (!PUBLIC_ROUTES.includes(pathName)) {
          // perform full reload. Navigating results in persisting the old redux state
          navigate(ROUTES.LOGIN);
        }
      }
    }
  }, [isAuthenticated, isUserRefreshing]);

  useEffect(() => {
    // add userlookup for every call
    const refreshUser = async () => {
      try {
        console.log("Getting cur user");
        await dispatch(getLoggedInUser()).unwrap();
      } catch (err) {
        
      } finally {
        // prevents a flash of old url. It defers the internal function until
        // dom is updated. basically waits until navigate updates the dom
        requestAnimationFrame(() => {
          setIsUserRefreshing.off();
        });
      }
    }

    refreshUser();
  }, []);

  const renderUnAuthenticatedRoute = () => {
    return AuthRouter.map(r => (
      <Route key={`auth-${r.route}`} path={r.route} element={r.element} />
    ));
  }

  const renderAuthenticatedRoute = () => {
    return AppRouter.map(r => (
      <Route key={`app-${r.route}`} element={r.layout ? <r.layout /> : <AuthenticatedLayout />}>
        <Route path={r.route} element={r.element} />
      </Route>
    ))
  }

  const renderRoutes = () => {
    if (isAuthenticated) {
      return renderAuthenticatedRoute()
    }
  }

  if (isUserRefreshing) {
    return (
    <BlankLayout>
      <Spinner />
    </BlankLayout>
    );
  }

  return (
    <Routes>
      {renderUnAuthenticatedRoute()}
      {renderRoutes()}
      <Route path="*" />
    </Routes>
  )
};

export default MainRouter;
