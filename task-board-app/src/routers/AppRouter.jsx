import ROUTES from "../constants/Routes";
// import { ErrorComponent } from "../features/auth/components/ErrorComponent";
import { FirstLoginComponent } from "../components/app_core/FirstLoginComponent"
import { DashboardComponent } from "../components/app_core/DashboardComponent";
const AppRouter = [
    {
        route: ROUTES.DASHBOARD_FIRST_LOGIN,
        element: <FirstLoginComponent />
    },
    {
        route: ROUTES.DASHBOARD,
        element: <DashboardComponent />
    },
    // {
    //     route: "*",
    //     element: <ErrorComponent />
    // },
    // {
    //     route: ROUTES.ROOT_SCREEN,
    //     element: <AICore />,
    // },

];

export default AppRouter;
