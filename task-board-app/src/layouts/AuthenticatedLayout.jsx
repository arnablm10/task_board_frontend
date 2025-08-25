import { useDispatch } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { logoutUser } from '../redux/auth/AuthThunks';
import { Button } from '@chakra-ui/react';
import ROUTES from '../constants/Routes';

const styles = {
  htmlBodyRoot: {
    margin: 0,
    padding: 0,
    height: '100%',
    width: '100%',
    fontFamily: 'sans-serif',
  },
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw', // Ensures full viewport width
  },
  topbar: {
    backgroundColor: '#333',
    color: '#fff',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoutBtn: {
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '8px 17px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: "10px"
  },
  contentWrapper: {
    display: 'flex',
    flex: 1,
    width: '100%',
  },
  sidebar: {
    width: '200px',
    backgroundColor: '#f2f2f2',
    padding: '20px',
  },
  mainContent: {
    flex: 1,
    padding: '20px',
    backgroundColor: '#fafafa',
  },
  listItem: {
    marginBottom: '10px',
    cursor: 'pointer',
  },
};

const AuthenticatedLayout = () => {
  // Ensure full height at root level — only needed once per app
  Object.assign(document.body.style, styles.htmlBodyRoot);
  Object.assign(document.documentElement.style, styles.htmlBodyRoot);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
        await dispatch(logoutUser()).unwrap();
    } catch (err) {

    } finally {
        dispatch({ type: 'RESET_STORE' });
        navigate(ROUTES.LOGIN);
    }
  };

  return (
    <div style={styles.appContainer}>
      <div style={styles.topbar}>
        <span> Task Board App</span>
        <Button style={styles.logoutBtn} onClick={handleLogout} _hover={{opacity: 0.8}}>
          Logout
        </Button>
      </div>

      <div style={styles.contentWrapper}>
        <div style={styles.sidebar}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={styles.listItem} onClick={() => navigate(ROUTES.DASHBOARD)}>Dashboard</li>
            <li style={styles.listItem}>Profile</li>
          </ul>
        </div>

        <div style={styles.mainContent}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthenticatedLayout;
